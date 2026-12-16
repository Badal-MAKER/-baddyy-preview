/**
 * Next.js export. Structure is always checked; with RUN_NEXT_BUILD=1 the exported project is
 * really installed, built with `next build`, started, and its pages, lead API and /admin are exercised.
 */
import { execSync, spawn, type ChildProcess } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createRequire } from 'node:module';
import { afterAll, describe, expect, it } from 'vitest';
import { templateById } from '../src/core';
import { exportNext } from '../src/export/next';
import { writeFileMap } from './helpers/fs';

const site = (() => {
  const s = templateById('b2b-commodities')!.build();
  s.meta.baseUrl = 'https://www.example.com';
  s.admin.enabled = true;
  s.admin.preset = 'catalog';
  return s;
})();
const result = exportNext(site, { badge: false, admin: true });

describe('Next.js export (structure)', () => {
  it('contains the App Router project, core renderer, SEO routes and /admin', () => {
    const f = result.files;
    for (const p of ['package.json', 'tsconfig.json', 'next.config.ts', 'app/globals.css', 'app/(site)/[[...slug]]/page.tsx', 'app/(site)/[[...slug]]/layout.tsx', 'app/sitemap.ts', 'app/robots.ts', 'app/api/lead/route.ts', 'app/(admin)/admin/page.tsx', 'app/(admin)/admin/actions.ts', 'app/(admin)/admin/leads.csv/route.ts', 'lib/core/schema.ts', 'lib/core/render/page.ts', 'lib/core/sections/library.ts', 'lib/core/sections/library2.ts', 'lib/react.tsx', 'content/site.json', 'public/site.js']) {
      expect(f.has(p), p).toBe(true);
    }
    expect(String(f.get('app/robots.ts'))).toContain("'/admin'");
    expect(result.secrets[0]!.value).toMatch(/^[a-f0-9]{32}$/);
    expect(String(f.get('lib/config.ts'))).not.toContain(result.secrets[0]!.value);
  });
  it('every relative import inside the copied core resolves to a shipped file (Part 4: demo.ts was missing)', () => {
    const f = result.files;
    const missing: string[] = [];
    for (const [path, src] of f) {
      if (!path.startsWith('lib/core/') || !path.endsWith('.ts')) continue;
      for (const m of String(src).matchAll(/from '(\.{1,2}\/[^']+)'/g)) {
        const parts = [...path.split('/').slice(0, -1)];
        for (const seg of m[1]!.split('/')) { if (seg === '..') parts.pop(); else if (seg !== '.') parts.push(seg); }
        const target = parts.join('/');
        if (!f.has(`${target}.ts`) && !f.has(`${target}/index.ts`) && !f.has(target)) missing.push(`${path} → ${m[1]}`);
      }
    }
    expect(missing).toEqual([]);
  });
  it('omits /admin when not entitled', () => {
    const r = exportNext(site, { badge: true, admin: false });
    expect([...r.files.keys()].some((k) => k.includes('(admin)'))).toBe(false);
    expect(String(r.files.get('lib/config.ts'))).toContain('"badge": true');
  });
});

const RUN = process.env.RUN_NEXT_BUILD === '1';
const dir = resolve('.e2e/next');
const port = 19300 + Math.floor(Math.random() * 300);
const base = `http://127.0.0.1:${port}`;
let server: ChildProcess | undefined;

describe.runIf(RUN)('Next.js export (real build)', () => {
  // npx starts next-server as a child: stop the whole process group, or the server outlives the test and holds its port.
  const stop = () => { try { if (server?.pid) process.kill(-server.pid); } catch { /* already stopped */ } };
  afterAll(stop);

  it('npm install + next build succeed', () => {
    writeFileMap(dir, result.files, ['node_modules']);
    // node_modules is kept between runs (inside the project, exactly like a user's checkout).
    if (!existsSync(join(dir, 'node_modules/next/package.json'))) execSync('npm install --no-audit --no-fund --loglevel=error', { cwd: dir, stdio: 'inherit', timeout: 600_000 });
    execSync('npx next build', { cwd: dir, stdio: 'inherit', timeout: 600_000, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } });
    expect(existsSync(join(dir, '.next/BUILD_ID'))).toBe(true);
  }, 900_000);

  it('serves pages, SEO routes, lead API and admin', async () => {
    server = spawn('npx', ['next', 'start', '-p', String(port), '-H', '127.0.0.1'], { cwd: dir, stdio: 'ignore', detached: true, env: { ...process.env, NODE_ENV: 'production', WB_INSECURE_COOKIES: '1', WB_TRUST_PROXY: '1' } });
    for (let i = 0; i < 100; i++) { try { await fetch(base + '/'); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    const home = await (await fetch(base + '/')).text();
    expect(home).toContain('<h1');
    expect(home).toContain('rel="canonical" href="https://www.example.com"');
    expect(home).toContain('application/ld+json');
    expect((await fetch(base + '/ru/about')).status).toBe(200);
    expect((await fetch(base + '/products/iron-ore-fines')).status).toBe(200);
    expect((await fetch(base + '/nope')).status).toBe(404);
    expect(await (await fetch(base + '/robots.txt')).text()).toContain('Disallow: /admin');
    expect(await (await fetch(base + '/sitemap.xml')).text()).toContain('https://www.example.com/products/iron-ore-fines');

    const tok = await fetch(base + '/api/lead');
    const { token } = (await tok.json()) as { token: string };
    const cookie = (tok.headers.get('set-cookie') ?? '').split(';')[0]!;
    const body = new URLSearchParams({ _form: 'contact', _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', name: 'Ann', email: 'ann@example.com', company: 'Ann Steel BV', product: 'Steel billets', quantity: '5000', delivery: 'CFR Rotterdam', message: 'Hello', consent: 'on' });
    const post = (headers: Record<string, string>) => fetch(base + '/api/lead', { method: 'POST', body, headers: { 'content-type': 'application/x-www-form-urlencoded', ...headers } });
    expect((await post({ cookie, 'x-csrf-token': token })).status).toBe(200);
    expect((await post({ cookie, 'x-csrf-token': 'bad' })).status).toBe(403);

    // 20 parallel leads from different clients must all be stored (audit: 19 of 20 were lost)
    const parallel = await Promise.all(Array.from({ length: 20 }, (_, i) => post({ cookie, 'x-csrf-token': token, 'x-forwarded-for': `10.0.0.${i + 1}` })));
    expect(parallel.every((r) => r.status === 200)).toBe(true);
    const stored = JSON.parse(readFileSync(join(dir, 'data/leads.json'), 'utf8')) as unknown[];
    expect(stored.length).toBe(21);

    // Lead contract v1: a retry with the same _key is acknowledged without a second lead; every lead gets a notification status.
    const keyed = new URLSearchParams(body); keyed.set('_key', 'next-retry-0001'); keyed.set('_raw', '{"qty":5000}');
    const postKeyed = () => fetch(base + '/api/lead', { method: 'POST', body: keyed, headers: { 'content-type': 'application/x-www-form-urlencoded', cookie, 'x-csrf-token': token, 'x-forwarded-for': '10.0.1.1' } });
    expect(await (await postKeyed()).json()).toEqual({ ok: true });
    expect(await (await postKeyed()).json()).toEqual({ ok: true, duplicate: true });
    const after = JSON.parse(readFileSync(join(dir, 'data/leads.json'), 'utf8')) as { key?: string; notify?: unknown; data: Record<string, string> }[];
    expect(after.length).toBe(22);
    expect(after.filter((l) => l.key === 'next-retry-0001')).toHaveLength(1);
    expect(after.find((l) => l.key === 'next-retry-0001')!.data._raw).toBe('{"qty":5000}');
    expect(after.every((l) => JSON.stringify(l.notify) === JSON.stringify({ email: 'off', telegram: 'off', webhook: 'off' }))).toBe(true);


    const admin = await fetch(base + '/admin');
    expect(admin.status).toBe(200);
    const html = await admin.text();
    expect(html).toContain('Setup token');
    expect(html).toContain('noindex');

    // /admin shows the notification column and hides service fields; the CSV puts _raw last.
    // Playwright is installed outside the project (as in CI), so it is resolved with require.
    const { chromium } = createRequire(import.meta.url)('playwright') as { chromium: { launch(): Promise<{ newPage(): Promise<{ goto(u: string): Promise<unknown>; fill(s: string, v: string): Promise<void>; locator(s: string): { first(): { click(): Promise<void> } }; waitForLoadState(s: 'networkidle'): Promise<void>; content(): Promise<string>; evaluate<T>(f: () => Promise<T>): Promise<T> }>; close(): Promise<void> }> } };
    const browser = await chromium.launch();
    try {
      const page = await browser.newPage();
      await page.goto(base + '/admin');
      await page.fill('#token', result.secrets[0]!.value);
      await page.fill('input[name=login]', 'owner');
      await page.fill('input[name=password]', 'correct horse battery staple');
      await page.locator('form button').first().click();
      await page.waitForLoadState('networkidle');
      await page.goto(base + '/admin?p=leads');
      const leadsHtml = await page.content();
      expect(leadsHtml).toContain('Notification');
      expect(leadsHtml).toContain('Not set up');
      expect(leadsHtml).not.toContain('{"qty":5000}');
      const csv = await page.evaluate(async () => (await fetch('/admin/leads.csv')).text());
      const head = csv.split('\r\n')[0]!;
      expect(head).toMatch(/^\uFEFF?date,form,status,notification,/);
      expect(head.endsWith('_raw')).toBe(true);
      expect(csv).toContain(',off,');
    } finally { await browser.close(); }
  }, 120_000);

  it('content saved by /admin is served immediately and after a server restart', async () => {
    const seed = JSON.parse(readFileSync(join(dir, 'content/site.json'), 'utf8'));
    const hero = seed.pages[0].sections.find((x: { type: string }) => x.type === 'hero');
    hero.props.heading.en = 'Edited in admin and kept';
    writeFileSync(join(dir, 'data/content.json'), JSON.stringify(seed)); // exactly what saveSite() writes
    expect(await (await fetch(base + '/')).text()).toContain('Edited in admin and kept');
    stop();
    await new Promise((r) => setTimeout(r, 800));
    server = spawn('npx', ['next', 'start', '-p', String(port), '-H', '127.0.0.1'], { cwd: dir, stdio: 'ignore', detached: true, env: { ...process.env, NODE_ENV: 'production', WB_INSECURE_COOKIES: '1' } });
    for (let i = 0; i < 100; i++) { try { await fetch(base + '/'); break; } catch { await new Promise((r) => setTimeout(r, 200)); } }
    expect(await (await fetch(base + '/')).text()).toContain('Edited in admin and kept');
  }, 120_000);
});
