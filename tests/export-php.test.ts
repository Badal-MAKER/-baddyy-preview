/** Integration: export a site to PHP, lint every file, run it on `php -S`, submit a form, set up /admin. */
import { execFileSync, spawn, type ChildProcess } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { templateById } from '../src/core';
import '../src/catalogue';
import { exportPhp } from '../src/export/php';
import { writeFileMap } from './helpers/fs';

const hasPhp = (() => { try { execFileSync('php', ['-v']); return true; } catch { return false; } })();
const dir = resolve('.e2e/php');
const port = 18700 + Math.floor(Math.random() * 200);
const base = `http://127.0.0.1:${port}`;
let server: ChildProcess | undefined;
let token = '';

/** php -S has no mod_rewrite: a tiny router emulates the .htaccess rules for the test. */
const ROUTER = `<?php
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(data|inc)(/|$)~', $p)) { http_response_code(403); exit; }
if ($p === '/sitemap.xml') { require __DIR__ . '/sitemap.php'; exit; }
if (preg_match('~^/(?:(ru)/)?(news|products)/([a-z0-9-]+)/?$~', $p, $m)) { $_GET['slug'] = $m[3]; require __DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php'; exit; }
return false;`;

describe.runIf(hasPhp)('PHP export (integration)', () => {
  beforeAll(async () => {
    const site = templateById('b2b-commodities')!.build();
    site.meta.baseUrl = 'https://www.example.com';
    site.admin.enabled = true;
    const r = exportPhp(site, { badge: false, admin: true });
    token = r.secrets[0]!.value;
    writeFileMap(dir, r.files);
    writeFileSync(join(dir, 'router.php'), ROUTER);
    server = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', dir, join(dir, 'router.php')], { stdio: 'ignore' });
    for (let i = 0; i < 50; i++) { try { await fetch(base + '/'); break; } catch { await new Promise((r) => setTimeout(r, 100)); } }
  });
  afterAll(() => { server?.kill(); });

  it('every PHP file passes php -l', () => {
    const files = execFileSync('find', [dir, '-name', '*.php']).toString().trim().split('\n');
    expect(files.length).toBeGreaterThan(10);
    for (const f of files) expect(execFileSync('php', ['-l', f]).toString()).toContain('No syntax errors');
  });

  it('serves pages, localised pages, dynamic items, sitemap and protects data/', async () => {
    const home = await fetch(base + '/');
    expect(home.status).toBe(200);
    const html = await home.text();
    expect(html).toContain('<h1');
    expect(html).not.toContain('<?');
    expect((await fetch(base + '/ru/about/')).status).toBe(200);
    const item = await fetch(base + '/products/iron-ore-fines/');
    expect(item.status).toBe(200);
    expect(await item.text()).toContain('Iron ore fines 62% Fe');
    expect((await fetch(base + '/products/does-not-exist/')).status).toBe(404);
    // Language switch on a dynamic item page points to the same item in the other language (was /ru/products/item/ → 404)
    const itemHtml = await (await fetch(base + '/products/iron-ore-fines/')).text();
    expect(itemHtml).toContain('href="/ru/products/iron-ore-fines/"');
    const ld = /<script type="application\/ld\+json">([^<]+)<\/script>/.exec(itemHtml);
    expect(JSON.parse(ld![1]!)).toMatchObject({ '@type': 'Product', name: 'Iron ore fines 62% Fe' }); // audit F-SEO-5
    // Item action (Part 4.3): "Request a price" opens the contact form with the product pre-selected, per language.
    expect(itemHtml).toContain('href="/contact/?product=Iron%20ore%20fines%2062%25%20Fe">Request a price</a>');
    const ruItem = await (await fetch(base + '/ru/products/iron-ore-fines/')).text();
    expect(ruItem).toContain('href="/ru/contact/?product=Iron%20ore%20fines%2062%25%20Fe">Запросить цену</a>');
    expect((await fetch(base + '/ru/products/iron-ore-fines/')).status).toBe(200);
    const sm = await (await fetch(base + '/sitemap.xml')).text();
    expect(sm).toContain('https://www.example.com/products/iron-ore-fines/');
    expect((await fetch(base + '/data/config.php')).status).toBe(403);
  });

  it('accepts a valid lead and rejects spam / missing CSRF', async () => {
    const page = await fetch(base + '/contact/');
    const cookie = (page.headers.get('set-cookie') ?? '').split(';')[0]!;
    const html = await page.text();
    const csrf = /name="_csrf" value="([a-f0-9]+)"/.exec(html)![1]!;
    const form = (extra: Record<string, string>) => {
      const fd = new URLSearchParams({ _csrf: csrf, _form: 'contact', _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', name: 'Ann', email: 'ann@example.com', company: 'Ann Steel BV', product: 'Steel billets', quantity: '5000', delivery: 'CFR Rotterdam', message: 'Need 5,000 t of billets', consent: 'on', ...extra });
      return fetch(base + '/api/form.php', { method: 'POST', body: fd, headers: { cookie, 'content-type': 'application/x-www-form-urlencoded' } });
    };
    expect((await form({})).status).toBe(200);
    // Same-origin request from a browser on a non-default port (audit regression: port was ignored → 403)
    const withOrigin = await fetch(base + '/api/form.php', { method: 'POST', body: new URLSearchParams({ _csrf: csrf, _form: 'contact', _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', name: 'Bo', email: 'bo@example.com', company: 'Bo Metals', product: 'Granular urea 46% N', quantity: '1000', delivery: 'FOB Riga', message: 'Port test', consent: 'on' }), headers: { cookie, origin: base, 'content-type': 'application/x-www-form-urlencoded' } });
    expect(withOrigin.status).toBe(200);
    const foreign = await fetch(base + '/api/form.php', { method: 'POST', body: new URLSearchParams({ _csrf: csrf }), headers: { cookie, origin: 'https://evil.example', 'content-type': 'application/x-www-form-urlencoded' } });
    expect(foreign.status).toBe(403);
    expect((await form({ _csrf: 'bad' })).status).toBe(403);
    expect((await form({ _ts: String(Math.floor(Date.now() / 1000)) })).status).toBe(422); // too fast
    expect((await form({ email: 'not-an-email' })).status).toBe(422);
    expect((await form({ product: 'Gold' })).status).toBe(422); // not an allowed option
    expect(existsSync(join(dir, 'data/site.sqlite'))).toBe(true);
  });

  it('admin: setup with token, login, leads, CSV, roles, integrations, log', async () => {
    let cookie = '';
    const req = async (path: string, body?: Record<string, string>) => {
      const r = await fetch(base + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { cookie, ...(body ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) }, body: body ? new URLSearchParams(body) : undefined });
      const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0]!;
      return r;
    };
    const csrfOf = async (path: string) => /name="_csrf" value="([a-f0-9]+)"/.exec(await (await req(path)).text())![1]!;
    let csrf = await csrfOf('/admin/');
    expect((await req('/admin/?p=setup', { _csrf: csrf, token: 'wrong', login: 'owner', password: 'correct horse battery' })).status).toBe(200);
    const ok = await req('/admin/?p=setup', { _csrf: csrf, token, login: 'owner', password: 'correct horse battery' });
    expect(ok.status).toBe(303);
    const dash = await (await req('/admin/?p=dashboard')).text();
    expect(dash).toContain('owner');
    const leads = await (await req('/admin/?p=leads')).text();
    expect(leads).toContain('ann@example.com');
    const csv = await (await req('/admin/?p=leads_csv')).text();
    expect(csv).toContain('ann@example.com');
    csrf = await csrfOf('/admin/?p=users');
    expect((await req('/admin/?p=users', { _csrf: csrf, action: 'add', login: 'editor1', password: 'another long password', role: 'editor' })).status).toBe(303);
    csrf = await csrfOf('/admin/?p=integrations');
    expect((await req('/admin/?p=integrations', { _csrf: csrf, gaId: 'G-ABC1234', gtmId: '', webhookUrl: '', telegramToken: '', telegramChat: '' })).status).toBe(303);
    expect(await (await fetch(base + '/')).text()).toContain('gtag/js?id=G-ABC1234');
    // Shared header text edited once in /admin appears on every page (was page-scoped)
    const texts = await (await req('/admin/?p=pages')).text();
    const headerKey = /name="t\[(layout\.[^\]]+\.logoText\.en)\]"/.exec(texts)![1]!;
    csrf = await csrfOf('/admin/?p=pages');
    expect((await req('/admin/?p=pages', { _csrf: csrf, page: '', [`t[${headerKey}]`]: 'Renamed Brand' })).status).toBe(303);
    expect(await (await fetch(base + '/about/')).text()).toContain('Renamed Brand');
    expect(await (await fetch(base + '/contact/')).text()).toContain('Renamed Brand');
    expect(await (await fetch(base + '/ru/contact/')).text()).not.toContain('Renamed Brand'); // other language keeps its own text
    // Image URLs from /admin are restricted to site paths / https (javascript: is dropped)
    csrf = await csrfOf('/admin/?p=collections&c=products&edit=');
    await req('/admin/?p=item_save', { _csrf: csrf, collection: 'products', id: '', slug: 'xss-item', f_title_en: 'XSS item', f_title_ru: 'XSS', f_summary_en: 's', f_summary_ru: 's', f_image_src: 'javascript:alert(1)', f_image_alt: 'x', status: 'published' });
    expect(await (await fetch(base + '/products/xss-item/')).text()).not.toContain('javascript:');
    const log = await (await req('/admin/?p=log')).text();
    expect(log).toContain('integrations');
    expect(log).toContain('user add');
    // editor cannot open admin-only sections
    cookie = '';
    csrf = await csrfOf('/admin/');
    expect((await req('/admin/?p=login', { _csrf: csrf, login: 'editor1', password: 'another long password' })).status).toBe(303);
    expect((await req('/admin/?p=users')).status).toBe(403);
    expect((await req('/admin/?p=pages')).status).toBe(200);
    expect(readFileSync(join(dir, 'robots.txt'), 'utf8')).toContain('Disallow: /admin');
  });
});

/** Step 1 of the lead plan: the property templates' own request form reaches the PHP lead pipeline and /admin. */
describe.runIf(hasPhp)('PHP export: property request form → api/form.php → /admin', () => {
  for (const id of ['common-hours', 'dockline'] as const) {
    describe(id, () => {
      const pdir = resolve(`.e2e/php-${id}`);
      const pport = 19000 + (id === 'dockline' ? 200 : 0) + Math.floor(Math.random() * 200);
      const pbase = `http://127.0.0.1:${pport}`;
      let pserver: ChildProcess | undefined;
      let setupToken = '';
      beforeAll(async () => {
        const site = templateById(id)!.build();
        site.meta.baseUrl = 'https://www.example.com';
        site.admin.enabled = true;
        const r = exportPhp(site, { badge: false, admin: true });
        setupToken = r.secrets[0]!.value;
        writeFileMap(pdir, r.files);
        writeFileSync(join(pdir, 'router.php'), ROUTER);
        pserver = spawn('php', ['-S', `127.0.0.1:${pport}`, '-t', pdir, join(pdir, 'router.php')], { stdio: 'ignore' });
        for (let i = 0; i < 50; i++) { try { await (await fetch(pbase + '/')).arrayBuffer(); break; } catch { await new Promise((r) => setTimeout(r, 100)); } }
      });
      afterAll(() => { pserver?.kill(); });

      it('marks the request form for the pipeline and hides the demo switches', async () => {
        const html = await (await fetch(pbase + '/request/')).text();
        expect(html).toContain('data-pr-lead="property-request"');
        expect(html).toContain('data-pr-action="/api/form.php"');
        expect(html).toMatch(/name="_csrf" value="[a-f0-9]+"/);
        expect(html).not.toContain('<?');
        expect(html).not.toContain('name="simulate"');
        expect(JSON.parse(readFileSync(join(pdir, 'data/forms.json'), 'utf8')).map((f: { id: string }) => f.id)).toContain('property-request');
      });

      it('stores the request (multipart, as the browser sends it) and shows it in /admin', async () => {
        const page = await fetch(pbase + '/request/');
        const cookie = (page.headers.get('set-cookie') ?? '').split(';')[0]!;
        const csrf = /name="_csrf" value="([a-f0-9]+)"/.exec(await page.text())![1]!;
        const send = (extra: Record<string, string>) => {
          const fd = new FormData();
          const fields: Record<string, string> = { name: 'Dana Demo', company: 'Demo Logistics', email: `dana-${id}@example.com`, notes: 'Weekday mornings',
            details: 'Selected listing\nEstimate: $1,000', _form: 'property-request', _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', _csrf: csrf, ...extra };
          for (const [k, v] of Object.entries(fields)) fd.append(k, v);
          return fetch(pbase + '/api/form.php', { method: 'POST', body: fd, headers: { cookie, Accept: 'application/json', origin: pbase } });
        };
        const ok = await send({});
        expect(ok.status).toBe(200);
        expect(await ok.json()).toEqual({ ok: true });
        for (const [extra, code] of [[{ email: '' }, 422], [{ _csrf: 'bad' }, 403]] as const) {
          const r = await send(extra);
          expect(r.status).toBe(code);
          await r.text();
        }

        let admin = '';
        const req = async (path: string, body?: Record<string, string>) => {
          const r = await fetch(pbase + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { cookie: admin, ...(body ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) }, body: body ? new URLSearchParams(body) : undefined });
          const sc = r.headers.get('set-cookie'); if (sc) admin = sc.split(';')[0]!;
          return { status: r.status, text: await r.text() };
        };
        const token = /name="_csrf" value="([a-f0-9]+)"/.exec((await req('/admin/')).text)![1]!;
        expect((await req('/admin/?p=setup', { _csrf: token, token: setupToken, login: 'owner', password: 'correct horse battery' })).status).toBe(303);
        const leads = (await req('/admin/?p=leads')).text;
        expect(leads).toContain(`dana-${id}@example.com`);
        expect(leads).toContain('property-request');
        expect(leads).toContain('Demo Logistics');
        const csv = (await req('/admin/?p=leads_csv')).text;
        expect(csv).toContain('Weekday mornings');
        expect((csv.match(new RegExp(`dana-${id}@example.com`, 'g')) ?? []).length).toBe(1); // rejected attempts are not stored
      });
    });
  }
});

/** Step 2: VOLUME STUDIO and the B2B project templates send their request forms through lib lead-client.js. */
describe.runIf(hasPhp)('PHP export: template request forms (lead-client) → api/form.php → /admin', () => {
  for (const [id, formId] of [['volume-studio', 'volume-request'], ['fieldstand-exhibits', 'project-request'], ['gridform-energy', 'project-request']] as const) {
    describe(id, () => {
      const pdir = resolve(`.e2e/php-${id}`);
      const pport = 19400 + Math.floor(Math.random() * 400);
      const pbase = `http://127.0.0.1:${pport}`;
      let pserver: ChildProcess | undefined;
      let setupToken = '';
      let requestPath = '';
      beforeAll(async () => {
        const site = templateById(id)!.build();
        site.meta.baseUrl = 'https://www.example.com';
        site.admin.enabled = true;
        const r = exportPhp(site, { badge: false, admin: true });
        setupToken = r.secrets[0]!.value;
        for (const [path, body] of r.files) {
          if (typeof body === 'string' && body.includes(`data-lead="${formId}"`) && /^(?!ru\/)[^/]+\/index\.php$/.test(path)) { requestPath = '/' + path.replace('index.php', ''); break; }
        }
        writeFileMap(pdir, r.files);
        writeFileSync(join(pdir, 'router.php'), ROUTER);
        pserver = spawn('php', ['-S', `127.0.0.1:${pport}`, '-t', pdir, join(pdir, 'router.php')], { stdio: 'ignore' });
        for (let i = 0; i < 50; i++) { try { await (await fetch(pbase + '/')).arrayBuffer(); break; } catch { await new Promise((r) => setTimeout(r, 100)); } }
      });
      afterAll(() => { pserver?.kill(); });

      it('marks the request form and stores a request shown in /admin', async () => {
        expect(requestPath).not.toBe('');
        const page = await fetch(pbase + requestPath);
        const html = await page.text();
        expect(html).toContain('data-lead-action="/api/form.php"');
        expect(html).not.toMatch(/name="(simulate|fail)"/);
        const cookie = (page.headers.get('set-cookie') ?? '').split(';')[0]!;
        const csrf = /name="_csrf" value="([a-f0-9]+)"/.exec(html)![1]!;
        const fd = new FormData();
        for (const [k, v] of Object.entries({ name: 'Lee Lead', company: 'Lead Co', email: `lee-${id}@example.com`, notes: 'Call after 10', details: 'Summary line',
          _form: formId, _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', _csrf: csrf })) fd.append(k, v);
        const ok = await fetch(pbase + '/api/form.php', { method: 'POST', body: fd, headers: { cookie, Accept: 'application/json', origin: pbase } });
        expect(ok.status).toBe(200);
        expect(await ok.json()).toEqual({ ok: true });
        let admin = '';
        const req = async (path: string, body?: Record<string, string>) => {
          const r = await fetch(pbase + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { cookie: admin, ...(body ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) }, body: body ? new URLSearchParams(body) : undefined });
          const sc = r.headers.get('set-cookie'); if (sc) admin = sc.split(';')[0]!;
          return { status: r.status, text: await r.text() }; // bodies are always read: php -S stops right after the test
        };
        const token = /name="_csrf" value="([a-f0-9]+)"/.exec((await req('/admin/')).text)![1]!;
        expect((await req('/admin/?p=setup', { _csrf: token, token: setupToken, login: 'owner', password: 'correct horse battery' })).status).toBe(303);
        const leads = (await req('/admin/?p=leads')).text;
        expect(leads).toContain(`lee-${id}@example.com`);
        expect(leads).toContain(formId);
      });
    });
  }
});
