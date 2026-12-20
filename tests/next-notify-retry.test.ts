import { promises as fs, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import ts from 'typescript';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

// Stage 5.1: e-mail of the Next.js export through Resend (keys only from the server environment) and
// "Retry sending" — only channels marked "Not delivered" are sent again, delivered ones never twice.
type State = 'ok' | 'failed' | 'off';
type Notify = { email: State; telegram: State; webhook: State };
type Lead = { id: string; form: string; data: Record<string, string>; createdAt: string; status: string; notify?: Notify | null };
type Site = { meta: { name: string; defaultLocale: string }; forms: { id: string; notifyEmail?: string; fields: unknown[] }[]; integrations: { gaId: string; gtmId: string; webhookUrl: string } };
type LeadsModule = {
  RESEND_API: string;
  resendConfig: (env?: Record<string, string | undefined>) => { key: string; from: string } | null;
  notifyLead: (site: Site, lead: Lead) => Promise<Notify>;
  retryNotify: (site: Site, lead: Lead) => Promise<Partial<Notify> | null>;
};

const moduleUrl = (source: string) => 'data:text/javascript;base64,' + Buffer.from(ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText).toString('base64');
const asset = (file: string) => readFileSync('src/export/assets/next/' + file, 'utf8');
const KEY = 're_TestKey_0123456789abcdef';
const TG = '123456:ABCDEFGHIJKLMNOPQRSTUVWX';

const site: Site = {
  meta: { name: 'Fixture Co', defaultLocale: 'en' },
  forms: [{ id: 'contact', notifyEmail: 'owner@example.com', fields: [{ name: 'name', label: { en: 'Name' }, type: 'text' }] }],
  integrations: { gaId: '', gtmId: '', webhookUrl: '' },
};
const lead = (notify: Notify | null = null): Lead => ({ id: 'lead-1', form: 'contact', data: { name: 'Kay\r\nBcc: x@evil.test', _raw: '{}' }, createdAt: '2026-12-20T10:00:00.000Z', status: 'new', notify });

describe('Next.js e-mail through Resend and notification retry (5.1)', () => {
  let dir: string;
  let leads: LeadsModule;
  let calls: { url: string; init: RequestInit }[];
  let reply: (url: string) => Response | Promise<Response>;

  beforeEach(async () => {
    dir = await fs.mkdtemp(join(tmpdir(), 'baddy-next-notify-'));
    vi.stubEnv('WB_DATA_DIR', dir);
    const content = moduleUrl(asset('content.ts')
      .replace("import 'server-only';", '')
      .replace("import { cache } from 'react';", 'const cache = x => x;')
      .replace("import { parseSite, type Site } from './core/schema';", 'const parseSite = site => ({ ok: true, site });')
      .replace("import { CONFIG } from './config';", 'const CONFIG = { backupsKeep: 20 };')
      + '\n// ' + dir);
    leads = await import(moduleUrl(asset('leads.ts').replace("import 'server-only';", '').replace("from './content'", 'from ' + JSON.stringify(content)) + '\n// ' + dir)) as LeadsModule;
    calls = [];
    reply = () => new Response('{"id":"x"}', { status: 200 });
    vi.stubGlobal('fetch', vi.fn(async (url: string, init: RequestInit) => { calls.push({ url: String(url), init }); return reply(String(url)); }));
  });
  afterEach(async () => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    await fs.rm(dir, { recursive: true, force: true });
  });

  it('reads the mail settings only from the server environment and rejects unsafe values', () => {
    expect(leads.resendConfig({})).toBeNull();
    expect(leads.resendConfig({ RESEND_API_KEY: KEY })).toBeNull();
    expect(leads.resendConfig({ RESEND_FROM: 'site@mail.example.com' })).toBeNull();
    expect(leads.resendConfig({ RESEND_API_KEY: KEY, RESEND_FROM: 'site@mail.example.com' })).toEqual({ key: KEY, from: 'site@mail.example.com' });
    expect(leads.resendConfig({ RESEND_API_KEY: KEY, RESEND_FROM: 'Fixture Co <site@mail.example.com>' })?.from).toBe('Fixture Co <site@mail.example.com>');
    for (const from of ['not-an-address', 'a@b.co\r\nBcc: x@evil.test', 'Name <a@b.co>, c@d.co', '<>']) expect(leads.resendConfig({ RESEND_API_KEY: KEY, RESEND_FROM: from })).toBeNull();
    for (const key of ['short', 'with space key 1234', '']) expect(leads.resendConfig({ RESEND_API_KEY: key, RESEND_FROM: 'a@b.co' })).toBeNull();
    expect(leads.RESEND_API).toBe('https://api.resend.com/emails');
    for (const file of ['leads.ts', 'admin-actions.ts', 'admin-page.tsx']) expect(asset(file)).not.toMatch(/re_[A-Za-z0-9]{8,}/);
  });

  it('without RESEND_API_KEY / RESEND_FROM the e-mail is honestly "failed" and nothing is sent', async () => {
    expect(await leads.notifyLead(site, lead())).toEqual({ email: 'failed', telegram: 'off', webhook: 'off' });
    expect(calls).toEqual([]);
    const noEmail = { ...site, forms: [{ ...site.forms[0]!, notifyEmail: '' }] };
    expect(await leads.notifyLead(noEmail, lead())).toEqual({ email: 'off', telegram: 'off', webhook: 'off' });
  });

  it('sends the lead to Resend with the key only in the Authorization header', async () => {
    vi.stubEnv('RESEND_API_KEY', KEY);
    vi.stubEnv('RESEND_FROM', 'Fixture Co <site@mail.example.com>');
    expect(await leads.notifyLead(site, lead())).toEqual({ email: 'ok', telegram: 'off', webhook: 'off' });
    expect(calls).toHaveLength(1);
    const { url, init } = calls[0]!;
    expect(url).toBe('https://api.resend.com/emails');
    expect(init.method).toBe('POST');
    expect(init.redirect).toBe('error');
    expect((init.headers as Record<string, string>).Authorization).toBe(`Bearer ${KEY}`);
    const body = JSON.parse(String(init.body));
    expect(body).toMatchObject({ from: 'Fixture Co <site@mail.example.com>', to: ['owner@example.com'], subject: 'New request: Fixture Co' });
    expect(body.text).toContain('Name: Kay Bcc: x@evil.test');
    expect(body.text).not.toContain('_raw');
    expect(String(init.body)).not.toContain(KEY);
    for (const status of [401, 422, 500]) { reply = () => new Response('{}', { status }); expect((await leads.notifyLead(site, lead())).email).toBe('failed'); }
    reply = () => { throw new TypeError('offline'); };
    expect((await leads.notifyLead(site, lead())).email).toBe('failed');
  });

  it('a retry sends only the channels marked "failed"; delivered ones are never sent twice', async () => {
    await fs.writeFile(join(dir, 'integrations.json'), JSON.stringify({ telegramToken: TG, telegramChat: '42' }));
    vi.stubEnv('RESEND_API_KEY', KEY);
    vi.stubEnv('RESEND_FROM', 'site@mail.example.com');
    expect(await leads.retryNotify(site, lead({ email: 'failed', telegram: 'ok', webhook: 'off' }))).toEqual({ email: 'ok' });
    expect(calls.map((c) => c.url)).toEqual(['https://api.resend.com/emails']);
    calls = [];
    expect(await leads.retryNotify(site, lead({ email: 'ok', telegram: 'failed', webhook: 'off' }))).toEqual({ telegram: 'ok' });
    expect(calls.map((c) => new URL(c.url).host)).toEqual(['api.telegram.org']);
    calls = [];
    reply = () => new Response('{}', { status: 500 });
    expect(await leads.retryNotify(site, lead({ email: 'failed', telegram: 'failed', webhook: 'off' }))).toEqual({ email: 'failed', telegram: 'failed' });
    calls = [];
    for (const n of [null, { email: 'ok', telegram: 'ok', webhook: 'off' } as Notify, { email: 'off', telegram: 'off', webhook: 'off' } as Notify]) expect(await leads.retryNotify(site, lead(n))).toBeNull();
    expect(calls).toEqual([]);
  });

  it('the admin action and page wire the retry: rate limit, log, only for failed leads', () => {
    const actions = asset('admin-actions.ts');
    expect(actions).toMatch(/export async function retryLeadNotify[\s\S]*?rateLimit\(`retry:\$\{u\.login\}`, 30, 3_600_000\)[\s\S]*?retryNotify\([\s\S]*?log\(u\.login, 'lead notify retry'/);
    expect(asset('admin-page.tsx')).toMatch(/notifySummary\(l\.notify\) === 'failed' \? <form action=\{A\.retryLeadNotify\}>/);
  });
});
