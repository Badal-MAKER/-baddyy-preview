import { promises as fs, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Master Plan 1C (archive): the active leads.json stays bounded, older leads move to archive files
// in the same data directory, and nothing is lost on overflow, write failures or concurrent submissions.
type Lead = {
  id: string; form: string; data: Record<string, string>; createdAt: string; status: string;
  key?: string; notify?: { email: string; telegram: string; webhook: string } | null;
};
type RequestWithCookies = Request & { cookies: { get: (name: string) => { value: string } | undefined } };
type LeadsModule = {
  readAllLeads: () => Promise<Lead[]>;
  updateLead: (id: string, change: (lead: Lead) => Lead | null) => Promise<boolean>;
  leadsActiveMax: () => number;
};

function moduleUrl(source: string) {
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  return 'data:text/javascript;base64,' + Buffer.from(js).toString('base64');
}
const asset = (file: string) => readFileSync('src/export/assets/next/' + file, 'utf8');
const off = { email: 'off', telegram: 'off', webhook: 'off' };

describe('Next.js lead archive (1C)', () => {
  let dir: string;
  let file: string;
  let post: (request: RequestWithCookies) => Promise<Response>;
  let csv: () => Promise<Response>;
  let leads: LeadsModule;

  beforeEach(async () => {
    dir = await fs.mkdtemp(join(tmpdir(), 'baddy-next-archive-'));
    file = join(dir, 'leads.json');
    vi.stubEnv('WB_DATA_DIR', dir);
    vi.stubEnv('WB_LEADS_ACTIVE_MAX', '10');
    await fs.writeFile(join(dir, 'content.json'), JSON.stringify({
      meta: { name: 'Fixture', defaultLocale: 'en' },
      forms: [{ id: 'contact', fields: [{ name: 'name', label: { en: 'Name' }, type: 'text', required: true, maxLength: 100 }] }],
      integrations: { gaId: '', gtmId: '', webhookUrl: '' },
    }));
    const content = moduleUrl(asset('content.ts')
      .replace("import 'server-only';", '')
      .replace("import { cache } from 'react';", 'const cache = x => x;')
      .replace("import { parseSite, type Site } from './core/schema';", 'const parseSite = site => ({ ok: true, site });')
      .replace("import { CONFIG } from './config';", 'const CONFIG = { backupsKeep: 20 };')
      + '\n// ' + dir);
    const leadsUrl = moduleUrl(asset('leads.ts')
      .replace("import 'server-only';", '')
      .replace("from './content'", 'from ' + JSON.stringify(content)));
    const route = moduleUrl(asset('lead-route.ts')
      .replace("import { NextResponse, type NextRequest } from 'next/server';", 'const NextResponse = Response;')
      .replace("from '@/lib/content'", 'from ' + JSON.stringify(content))
      .replace("from '@/lib/leads'", 'from ' + JSON.stringify(leadsUrl))
      .replace("import { rateLimit } from '@/lib/auth';", 'const rateLimit = () => true;'));
    const csvRoute = moduleUrl(asset('admin-csv.ts')
      .replace("import { currentUser } from '@/lib/auth';", 'const currentUser = async () => ({ login: "owner" });')
      .replace("from '@/lib/content'", 'from ' + JSON.stringify(content))
      .replace("from '@/lib/leads'", 'from ' + JSON.stringify(leadsUrl)));
    post = (await import(route) as { POST: typeof post }).POST;
    csv = (await import(csvRoute) as { GET: typeof csv }).GET;
    leads = await import(leadsUrl) as LeadsModule;
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await fs.rm(dir, { recursive: true, force: true });
  });

  function request(key: string): RequestWithCookies {
    const token = 'fixture-csrf-token';
    const req = new Request('https://example.test/api/lead', {
      method: 'POST',
      headers: { cookie: 'wb_csrf=' + token, 'x-csrf-token': token },
      body: new URLSearchParams({ _form: 'contact', _ts: String(Math.floor(Date.now() / 1000) - 10), name: key, _key: key }),
    });
    return Object.assign(req, { cookies: { get: (n: string) => n === 'wb_csrf' ? { value: token } : undefined } });
  }
  async function seed(count: number): Promise<Lead[]> {
    // Newest first, as stored by the route.
    const items = Array.from({ length: count }, (_, i): Lead => ({
      id: 'old-' + i, form: 'contact', data: { name: 'existing-' + i },
      createdAt: new Date(Date.now() - (i + 1) * 60_000).toISOString(), status: 'new', key: 'existing-key-' + i, notify: off,
    }));
    await fs.writeFile(file, JSON.stringify(items));
    return items;
  }
  const active = async () => JSON.parse(await fs.readFile(file, 'utf8')) as Lead[];
  const archives = async () => (await fs.readdir(dir)).filter((n) => /^leads-archive-.+\.json$/.test(n)).sort();
  const ids = (list: Lead[]) => list.map((l) => l.id);

  it('keeps the production threshold above the 20,000 retained by 1C and reads it from WB_LEADS_ACTIVE_MAX', () => {
    expect(leads.leadsActiveMax()).toBe(10);
    vi.stubEnv('WB_LEADS_ACTIVE_MAX', '');
    expect(leads.leadsActiveMax()).toBe(25_000);
    vi.stubEnv('WB_LEADS_ACTIVE_MAX', 'junk');
    expect(leads.leadsActiveMax()).toBe(25_000);
  });

  it.each(['0', '-5', 'NaN', '1.5', '1', '2', '9', '1e400'])('falls back to 25,000 for an invalid or too small WB_LEADS_ACTIVE_MAX=%s', (value) => {
    // Below 10 every overflow would write an archive file for almost every lead.
    vi.stubEnv('WB_LEADS_ACTIVE_MAX', value);
    expect(leads.leadsActiveMax()).toBe(25_000);
  });

  it('moves the oldest leads to an archive on overflow without losing or duplicating any lead', async () => {
    const before = await seed(10);
    expect(await (await post(request('new-key-0001'))).json()).toEqual({ ok: true });
    const now = await active();
    expect(now.length).toBeLessThanOrEqual(10);
    expect(now[0]).toMatchObject({ key: 'new-key-0001', notify: off });
    const files = await archives();
    expect(files).toHaveLength(1);
    const archived = JSON.parse(await fs.readFile(join(dir, files[0]!), 'utf8')) as Lead[];
    expect([...ids(now), ...ids(archived)]).toEqual([now[0]!.id, ...ids(before)]);
    const all = await leads.readAllLeads();
    expect(ids(all)).toEqual([now[0]!.id, ...ids(before)]);
  });

  it('serves archived leads to the admin CSV export', async () => {
    await seed(10);
    await post(request('new-key-0002'));
    const text = await (await csv()).text();
    expect(text.split('\r\n')).toHaveLength(12); // header + 11 leads
    expect(text).toContain('existing-9');
    expect(text).toContain('new-key-0002');
  });

  it('fails closed if the archive write fails: active bytes unchanged, no archive, retry succeeds', async () => {
    await seed(10);
    const original = await fs.readFile(file);
    const failure = Object.assign(new Error('simulated archive failure'), { code: 'ENOSPC' });
    vi.spyOn(fs, 'rename').mockRejectedValueOnce(failure);
    await expect(post(request('retry-key-0001'))).rejects.toBe(failure);
    expect((await fs.readFile(file)).equals(original)).toBe(true);
    expect(await archives()).toEqual([]);
    expect(await (await post(request('retry-key-0001'))).json()).toEqual({ ok: true });
    const all = await leads.readAllLeads();
    expect(all).toHaveLength(11);
    expect(new Set(ids(all)).size).toBe(11);
  });

  it('loses nothing if the active write fails after the archive is written; readers see each lead once', async () => {
    const before = await seed(10);
    const realRename = fs.rename.bind(fs);
    const failure = Object.assign(new Error('simulated active write failure'), { code: 'EIO' });
    vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
      if (String(to) === file) throw failure;
      return realRename(from, to);
    });
    await expect(post(request('crash-key-0001'))).rejects.toBe(failure);
    vi.mocked(fs.rename).mockRestore();
    expect(ids(await leads.readAllLeads())).toEqual(ids(before));
    expect(await (await post(request('crash-key-0001'))).json()).toEqual({ ok: true });
    const all = await leads.readAllLeads();
    expect(all).toHaveLength(11);
    expect(new Set(ids(all)).size).toBe(11);
    expect(all[0]?.key).toBe('crash-key-0001');
  });

  it('keeps every lead exactly once under concurrent submissions that cross the threshold', async () => {
    await seed(9);
    const keys = Array.from({ length: 25 }, (_, i) => 'parallel-key-' + String(i).padStart(3, '0'));
    const replies = await Promise.all([...keys, keys[0]!].map(async (key) => await (await post(request(key))).json() as { ok: boolean; duplicate?: boolean }));
    expect(replies.every((r) => r.ok)).toBe(true);
    expect(replies.filter((r) => r.duplicate)).toHaveLength(1);
    expect((await active()).length).toBeLessThanOrEqual(10);
    expect((await archives()).length).toBeGreaterThan(0);
    const all = await leads.readAllLeads();
    expect(all).toHaveLength(9 + 25);
    expect(new Set(ids(all)).size).toBe(all.length);
    for (const key of keys) expect(all.filter((l) => l.key === key)).toHaveLength(1);
  });

  it('updates and deletes archived leads in place (admin status and delete)', async () => {
    await seed(10);
    await post(request('new-key-0003'));
    const [name] = await archives();
    const archived = JSON.parse(await fs.readFile(join(dir, name!), 'utf8')) as Lead[];
    const target = archived[0]!.id;
    const gone = archived[1]!.id;
    expect(await leads.updateLead(target, (l) => ({ ...l, status: 'done' }))).toBe(true);
    expect(await leads.updateLead(gone, () => null)).toBe(true);
    expect(await leads.updateLead('missing-id', (l) => l)).toBe(false);
    const all = await leads.readAllLeads();
    expect(all.find((l) => l.id === target)?.status).toBe('done');
    expect(all.some((l) => l.id === gone)).toBe(false);
    expect(all).toHaveLength(10);
  });
});
