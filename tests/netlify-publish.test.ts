import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
import { prepareExportFiles } from '../src/export';
import { unzipToMap } from '../src/export/zip';
import { cleanToken, NETLIFY_API, NETLIFY_KEY, netlifyDeployZip, NetlifyError, netlifyErrorText, netlifyPublish, parseNetlifySite, type NetlifyErrorCode } from '../src/publish';

const TOKEN = 'nfp_TestToken1234567890abcdef';
type Call = { url: string; method: string; headers: Record<string, string>; body: unknown };

/** A scripted Netlify API: each request takes the next response; every request is recorded. */
function api(responses: (Response | Error)[]) {
  const calls: Call[] = [];
  const http = async (url: string, init: RequestInit = {}) => {
    calls.push({ url, method: init.method ?? 'GET', headers: init.headers as Record<string, string>, body: init.body });
    const next = responses.shift();
    if (!next) throw new Error('unexpected request');
    if (next instanceof Error) throw next;
    return next;
  };
  return { http, calls };
}
const json = (v: unknown, status = 200) => new Response(JSON.stringify(v), { status, headers: { 'Content-Type': 'application/json' } });
const SITE = { id: 'site-1', url: 'http://calm-otter-1.netlify.app', ssl_url: 'https://calm-otter-1.netlify.app', admin_url: 'https://app.netlify.com/sites/calm-otter-1' };
const zip = new Uint8Array([80, 75, 5, 6]);
const noSleep = async () => undefined;

describe('Stage 4.2 — Netlify one-click publish', () => {
  it('creates a site in the user account, uploads the ZIP and waits until the deploy is live', async () => {
    const { http, calls } = api([json(SITE, 201), json({ id: 'd1', state: 'uploaded' }), json({ id: 'd1', state: 'processing' }), json({ id: 'd1', state: 'ready', deploy_ssl_url: 'https://d1--calm-otter-1.netlify.app' })]);
    const states: string[] = [];
    const r = await netlifyPublish(zip, `  ${TOKEN}\n`, { http, sleep: noSleep, onState: (s) => states.push(s) });
    expect(r).toEqual({ siteId: 'site-1', url: 'https://calm-otter-1.netlify.app', adminUrl: SITE.admin_url, deployId: 'd1', deployUrl: 'https://d1--calm-otter-1.netlify.app' });
    expect(calls.map((c) => `${c.method} ${c.url.replace(NETLIFY_API, '')}`)).toEqual(['POST /sites', 'POST /sites/site-1/deploys', 'GET /sites/site-1/deploys/d1', 'GET /sites/site-1/deploys/d1']);
    expect(calls.every((c) => c.url.startsWith('https://api.netlify.com/api/v1/') && c.headers.Authorization === `Bearer ${TOKEN}`)).toBe(true);
    expect(calls[1]!.headers['Content-Type']).toBe('application/zip');
    expect(calls[1]!.body).toBe(zip);
    expect(states).toEqual(['creating-site', 'uploading', 'processing', 'ready']);
  });

  it('updates the remembered site instead of creating a new one', async () => {
    const { http, calls } = api([json(SITE), json({ id: 'd2', state: 'ready' })]);
    const r = await netlifyPublish(zip, TOKEN, { http, siteId: 'site-1', sleep: noSleep });
    expect(calls.map((c) => `${c.method} ${c.url.replace(NETLIFY_API, '')}`)).toEqual(['GET /sites/site-1', 'POST /sites/site-1/deploys']);
    expect(r.url).toBe('https://calm-otter-1.netlify.app');
  });

  it.each<[string, (Response | Error)[], NetlifyErrorCode, string | undefined]>([
    ['deleted remembered site', [json({}, 404)], 'site-missing', 'site-1'],
    ['revoked token', [json({}, 401)], 'unauthorized', undefined],
    ['no access', [json({}, 403)], 'forbidden', 'site-1'],
    ['rate limit', [json({}, 429)], 'rate-limit', undefined],
    ['archive too large', [json(SITE), json({}, 413)], 'too-large', undefined],
    ['server error', [json({}, 500)], 'server', undefined],
    ['offline / CORS refused', [new TypeError('Failed to fetch')], 'network', undefined],
    ['deploy failed', [json(SITE), json({ id: 'd', state: 'error', error_message: 'bad zip' })], 'deploy-failed', undefined],
  ])('reports %s honestly', async (_name, responses, code, siteId) => {
    const { http } = api(responses);
    const err = await netlifyPublish(zip, TOKEN, { http, siteId, sleep: noSleep }).catch((e: unknown) => e);
    expect(err).toBeInstanceOf(NetlifyError);
    expect((err as NetlifyError).code).toBe(code);
    for (const ru of [true, false]) expect(netlifyErrorText(err, ru)).not.toContain(TOKEN);
    expect(JSON.stringify(err) + String(err) + (err as Error).stack).not.toContain(TOKEN);
  });

  it('gives up after the time limit and says the deploy is still processing', async () => {
    const { http } = api([json(SITE), ...Array.from({ length: 5 }, () => json({ id: 'd', state: 'processing' }))]);
    const err = await netlifyPublish(zip, TOKEN, { http, sleep: noSleep, pollMs: 1000, timeoutMs: 3000 }).catch((e: unknown) => e);
    expect((err as NetlifyError).code).toBe('timeout');
  });

  it('rejects a malformed token or site id before any request', async () => {
    for (const bad of ['', 'short', 'two words here and more', `${TOKEN}\u0000`, 'x'.repeat(600)]) expect(() => cleanToken(bad)).toThrow(NetlifyError);
    expect(cleanToken(`Bearer ${TOKEN}`)).toBe(TOKEN);
    const { http, calls } = api([]);
    await expect(netlifyPublish(zip, 'bad token', { http })).rejects.toMatchObject({ code: 'token' });
    await expect(netlifyPublish(zip, TOKEN, { http, siteId: '../accounts' })).rejects.toMatchObject({ code: 'site-missing' });
    expect(calls).toEqual([]);
  });

  it('every error code has an EN and RU message', () => {
    const codes: NetlifyErrorCode[] = ['token', 'unauthorized', 'forbidden', 'site-missing', 'too-large', 'rate-limit', 'network', 'server', 'deploy-failed', 'timeout', 'no-index'];
    for (const c of codes) {
      const ru = netlifyErrorText(new NetlifyError(c), true);
      const en = netlifyErrorText(new NetlifyError(c), false);
      expect(ru).toMatch(/[а-я]/);
      expect(en).toMatch(/^[\x20-\x7e’—]+$/);
    }
  });

  it('deploys exactly the public site of the checked HTML export, at the archive root', () => {
    const t = TEMPLATES.find((x) => x.id === 'b2b-meridian-commodities')!;
    const r = prepareExportFiles(t.build({ locales: ['en', 'ru'] }), 'html', { badge: true, admin: false } as never, { language: 'en', qaErrors: 0 });
    const out = unzipToMap(netlifyDeployZip(r.files));
    const expected = [...r.files.keys()].filter((p) => !['README.md', 'export-report.json', 'package.json', '.htaccess'].includes(p)).sort();
    expect([...out.keys()].sort()).toEqual(expected);
    expect(out.has('index.html') && out.has('404.html') && out.has('THIRD_PARTY_NOTICES.txt')).toBe(true);
    for (const p of expected) {
      const v = r.files.get(p)!;
      expect(Buffer.from(out.get(p)!).equals(Buffer.from(typeof v === 'string' ? new TextEncoder().encode(v) : v))).toBe(true);
    }
    expect(() => netlifyDeployZip(new Map([['about/index.html', '<p>']]))).toThrow(NetlifyError);
  });

  it('remembers only the site link, never a secret, and forgets it with the project', () => {
    expect(NETLIFY_KEY('p1')).toBe('netlify-p1');
    expect(parseNetlifySite(JSON.stringify({ siteId: 'site-1', url: 'https://a.netlify.app', adminUrl: 'https://app.netlify.com/sites/a' }))).toEqual({ siteId: 'site-1', url: 'https://a.netlify.app', adminUrl: 'https://app.netlify.com/sites/a' });
    for (const bad of [null, '', '{', '{"siteId":"../x","url":"https://a"}', '{"siteId":"s","url":"javascript:alert(1)"}']) expect(parseNetlifySite(bad)).toBeNull();
    expect(parseNetlifySite('{"siteId":"s","url":"https://a.netlify.app","adminUrl":"javascript:x"}')?.adminUrl).toBe('');
    const store = readFileSync('src/app/store.ts', 'utf8');
    expect(store).toContain("netlify: (id: string) => `netlify-${id}`");
    expect(store).toMatch(/deleteProject[\s\S]*?storage\.remove\(KEY\.netlify\(id\)\)/);
    const panels = readFileSync('src/app/Panels.tsx', 'utf8');
    const writes = panels.match(/storage\.set\([^;]*;/g) ?? [];
    expect(writes.length).toBeGreaterThan(0);
    for (const w of writes) expect(w).not.toMatch(/token/i);
    expect(panels).toMatch(/setNetlifyToken\(''\)/);
  });
});
