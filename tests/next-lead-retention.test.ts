import { promises as fs, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Lead = {
  id: string; form: string; data: Record<string, string>; createdAt: string; status: string;
  key?: string; notify?: { email: string; telegram: string; webhook: string } | null;
};
type RequestWithCookies = Request & { cookies: { get: (name: string) => { value: string } | undefined } };

// Transpile the shipped runtime, not a copy of its persistence logic.
function moduleUrl(source: string) {
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  return 'data:text/javascript;base64,' + Buffer.from(js).toString('base64');
}
const asset = (file: string) => readFileSync('src/export/assets/next/' + file, 'utf8');
const off = { email: 'off', telegram: 'off', webhook: 'off' };

describe('Next.js lead retention and storage failure', () => {
  let dir: string;
  let file: string;
  let post: (request: RequestWithCookies) => Promise<Response>;
  let csv: () => Promise<Response>;

  beforeEach(async () => {
    dir = await fs.mkdtemp(join(tmpdir(), 'baddy-next-leads-'));
    file = join(dir, 'leads.json');
    vi.stubEnv('WB_DATA_DIR', dir);
    // No Next server or external integrations needed. All lead file I/O, notifications
    // (with channels off), locking and CSV generation run the actual shipped code.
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
    const leads = moduleUrl(asset('leads.ts')
      .replace("import 'server-only';", '')
      .replace("from './content'", 'from ' + JSON.stringify(content)));
    const route = moduleUrl(asset('lead-route.ts')
      .replace("import { NextResponse, type NextRequest } from 'next/server';", 'const NextResponse = Response;')
      .replace("from '@/lib/content'", 'from ' + JSON.stringify(content))
      .replace("from '@/lib/leads'", 'from ' + JSON.stringify(leads))
      .replace("import { rateLimit } from '@/lib/auth';", 'const rateLimit = () => true;'));
    const csvRoute = moduleUrl(asset('admin-csv.ts')
      .replace("import { currentUser } from '@/lib/auth';", 'const currentUser = async () => ({ login: "owner" });')
      .replace("from '@/lib/content'", 'from ' + JSON.stringify(content))
      .replace("from '@/lib/leads'", 'from ' + JSON.stringify(leads)));
    post = (await import(route) as { POST: typeof post }).POST;
    csv = (await import(csvRoute) as { GET: typeof csv }).GET;
  });

  afterEach(async () => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    await fs.rm(dir, { recursive: true, force: true });
  });

  function request(key: string, name = key): RequestWithCookies {
    const token = 'fixture-csrf-token';
    const req = new Request('https://example.test/api/lead', {
      method: 'POST',
      headers: { cookie: 'wb_csrf=' + token, 'x-csrf-token': token },
      body: new URLSearchParams({ _form: 'contact', _ts: String(Math.floor(Date.now() / 1000) - 10), name, _key: key }),
    });
    return Object.assign(req, { cookies: { get: (n: string) => n === 'wb_csrf' ? { value: token } : undefined } });
  }

  async function seed(count: number): Promise<Lead[]> {
    const items = Array.from({ length: count }, (_, i): Lead => ({
      id: 'old-' + i, form: 'contact', data: { name: 'existing-' + i },
      createdAt: new Date().toISOString(), status: i === count - 1 ? 'paid' : 'new',
      key: 'existing-key-' + i, notify: off,
    }));
    await fs.writeFile(file, JSON.stringify(items));
    return items;
  }
  async function stored(): Promise<Lead[]> {
    return JSON.parse(await fs.readFile(file, 'utf8')) as Lead[];
  }

  it('retains every existing lead beyond 20,000 and exports all rows to CSV', async () => {
    const before = await seed(20_001);
    expect(await (await post(request('new-key-0001'))).json()).toEqual({ ok: true });
    const after = await stored();
    expect(after).toHaveLength(20_002);
    expect(after.slice(1)).toEqual(before);
    expect(after[0]?.notify).toEqual(off);
    const response = await csv();
    expect(response.status).toBe(200);
    const text = await response.text();
    expect(text.split('\r\n')).toHaveLength(20_003); // header + all records
    expect(text).toContain('existing-20000');
    expect(text).toContain('new-key-0001');
  });

  it('serializes concurrent distinct submissions and deduplicates concurrent retries within one server process', async () => {
    const before = await seed(20_000);
    const keys = ['parallel-key-001', 'parallel-key-002', 'parallel-key-003', 'parallel-key-001'];
    const replies = await Promise.all(keys.map(async key => {
      const response = await post(request(key));
      expect(response.status).toBe(200);
      return await response.json() as { ok: boolean; duplicate?: boolean };
    }));
    expect(replies.every(r => r.ok)).toBe(true);
    expect(replies.filter(r => r.duplicate)).toHaveLength(1);
    const after = await stored();
    expect(after).toHaveLength(before.length + 3);
    expect(after.slice(3)).toEqual(before);
    expect(new Set(after.map(l => l.id)).size).toBe(after.length);
    for (const key of new Set(keys)) {
      expect(after.filter(l => l.key === key)).toHaveLength(1);
      expect(after.find(l => l.key === key)?.notify).toEqual(off);
    }
    expect(await (await post(request('existing-key-19999'))).json()).toEqual({ ok: true, duplicate: true });
    expect(await stored()).toEqual(after);
  });

  it.each(['writeFile', 'rename'] as const)('fails closed on %s failure before acceptance, preserves bytes, and permits retry', async operation => {
    const before = await seed(20_000);
    const original = await fs.readFile(file);
    const failure = Object.assign(new Error('simulated failed persistence'), { code: 'ENOSPC' });
    vi.spyOn(fs, operation).mockRejectedValueOnce(failure);

    await expect(post(request('retry-key-0001'))).rejects.toBe(failure);
    expect((await fs.readFile(file)).equals(original)).toBe(true);
    expect(await (await post(request('retry-key-0001'))).json()).toEqual({ ok: true });
    const after = await stored();
    expect(after).toHaveLength(before.length + 1);
    expect(after.slice(1)).toEqual(before);
    expect(after[0]?.key).toBe('retry-key-0001');
  });

  it('keeps the new and existing leads if the follow-up notification status write fails', async () => {
    const before = await seed(20_000);
    const realRename = fs.rename.bind(fs);
    const failure = Object.assign(new Error('simulated status persistence failure'), { code: 'EIO' });
    let leadWrites = 0;
    vi.spyOn(fs, 'rename').mockImplementation(async (from, to) => {
      if (String(to) === file && ++leadWrites === 2) throw failure;
      return realRename(from, to);
    });
    await expect(post(request('status-key-0001'))).rejects.toBe(failure);
    const after = await stored();
    expect(after).toHaveLength(before.length + 1);
    expect(after.slice(1)).toEqual(before);
    expect(after[0]).toMatchObject({ key: 'status-key-0001', notify: null });
    // The retry acknowledges the already-persisted request, not a second lead.
    expect(await (await post(request('status-key-0001'))).json()).toEqual({ ok: true, duplicate: true });
    expect(await stored()).toEqual(after);
  });
});
