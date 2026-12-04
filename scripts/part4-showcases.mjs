// Part 4.6 — acceptance of the three showcase templates through the UI and from the unpacked ZIPs.
// For each showcase: template from the catalogue → /admin on, site e-mail and domain → three exports
// (+ HTML with an external HTTPS handler) → every site at 390/768/1280 → the main visitor path by
// clicking (Corvane: product → "Request a price"; Sprintvale: "See plans" → Pro; Emberfold on a
// phone: "Choose your bundle" → a bundle) → the form opens with the choice filled in → submit →
// where the request arrives: HTML mailto (recipient) or the external handler; PHP/Next /admin.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part4-showcases.mjs <out>
import { execSync } from 'node:child_process';
import { createServer as createHttps } from 'node:https';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { checkSite, chromium, devices, nextPort, procs, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part4-showcases');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright); студия 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер; сайты из распакованных ZIP';
const PASS = 'Part4-acceptance-pass!';
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;

const SHOWCASES = [
  {
    id: 'corvane', card: 'B2B · Commodity trading', name: 'Corvane Trading', email: 'sales@corvane-showcase.test',
    paths: ['/', '/products', '/products/steel-billets', '/contact'],
    expect: { '/products/steel-billets': ['Typical specification', 'Delivery terms', 'Request a price'], '/contact': ['Price request', 'Quantity, t'] },
    field: 'product', value: 'Steel billets',
    /** Main path: catalogue → product page → "Request a price". */
    async path(p, base, kind) {
      await p.goto(base + (kind === 'next' ? '/products' : '/products/'));
      await p.getByRole('link', { name: 'Steel billets', exact: true }).first().click();
      await p.getByRole('heading', { level: 1, name: 'Steel billets' }).waitFor();
      await p.getByRole('link', { name: 'Request a price' }).first().click();
    },
    extra: { company: 'Showcase Steel BV', quantity: '5000', delivery: 'CFR Rotterdam' },
    marker: 'Showcase Steel BV',
  },
  {
    id: 'sprintvale', card: 'SaaS · Product', name: 'Sprintvale', email: 'hello@sprintvale-showcase.test',
    paths: ['/', '/pricing', '/contact'],
    expect: { '/': ['See plans', 'Book a demo'], '/pricing': ['Request a Pro trial', 'Contact sales'] },
    field: 'topic', value: 'Pro',
    async path(p, base) {
      await p.goto(base + '/');
      await p.getByRole('link', { name: 'See plans' }).first().click();
      await p.getByRole('heading', { level: 1, name: 'Simple, transparent pricing' }).waitFor();
      await p.getByRole('link', { name: 'Request a Pro trial' }).first().click();
    },
    extra: { company: 'Showcase Labs', team: '12' },
    marker: 'Showcase Labs',
  },
  {
    id: 'emberfold', card: 'Shop · Single-product brand', name: 'Emberfold Cookware', email: 'orders@emberfold-showcase.test',
    paths: ['/', '/shop', '/order', '/contact'],
    expect: { '/': ['Choose your bundle', 'Request the pair', 'No online payment here'], '/order': ['Order request', 'Delivery address', 'No payment is taken on this site'] },
    field: 'bundle', value: 'Kitchen pair — €149',
    phone: true,
    /** On a phone: hero "Choose your bundle" → bundles → "Request the pair". */
    async path(p, base) {
      await p.goto(base + '/');
      await p.getByRole('link', { name: 'Choose your bundle' }).first().click();
      await p.getByRole('heading', { name: 'Choose your bundle' }).waitFor();
      await p.getByRole('link', { name: 'Request the pair' }).first().click();
    },
    extra: { address: 'Rua das Flores 1, 4050 Porto' },
    marker: 'Rua das Flores 1',
    leadsLabel: 'Orders',
  },
];

function mockHandler() {
  execSync(`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${join(OUT, 'mock.key')} -out ${join(OUT, 'mock.crt')} -days 1 -subj /CN=127.0.0.1 2>/dev/null`);
  const state = { received: [] };
  const port = nextPort();
  const srv = createHttps({ key: readFileSync(join(OUT, 'mock.key')), cert: readFileSync(join(OUT, 'mock.crt')) }, (req, res) => {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', 'accept, x-requested-with, x-csrf-token');
    if (req.method === 'OPTIONS') { res.end(); return; }
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => { state.received.push(body); res.setHeader('content-type', 'application/json'); res.end('{"ok":true}'); });
  });
  srv.listen(port, '127.0.0.1');
  // Not in `procs`: it must outlive the per-showcase stopAll().
  return { url: `https://127.0.0.1:${port}/f/showcase`, state, close: () => srv.close() };
}

/** Fill the visible empty fields with test data; a select keeps a value that is already chosen. */
async function fillKeep(p, extra) {
  const form = p.locator('form[data-wb-form]').first();
  for (const el of await form.locator('input:not([type=hidden]):not([name=website]), textarea, select').all()) {
    const name = (await el.getAttribute('name')) ?? '';
    const type = (await el.getAttribute('type')) ?? (await el.evaluate((n) => n.tagName.toLowerCase()));
    if (type === 'checkbox') { await el.check(); continue; }
    if (type === 'select') { if (!(await el.inputValue())) { const o = await el.locator('option').nth(1).getAttribute('value'); if (o) await el.selectOption(o); } continue; }
    if (await el.inputValue()) continue;
    await el.fill(extra[name] ?? (type === 'email' ? 'visitor@example.org' : type === 'tel' ? '+10000000000' : name === 'message' ? 'Part 4 acceptance' : `Test ${name}`));
  }
}

/** The main path in an exported site: returns { url, prefilled, mailto } before submitting. */
async function walk(browser, s, base, kind) {
  // ignoreHTTPSErrors: the test HTTPS handler uses a self-signed certificate.
  const ctx = await browser.newContext({ ...(s.phone ? devices['iPhone 13'] : { viewport: { width: 1280, height: 900 } }), ignoreHTTPSErrors: true });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  await s.path(p, base, kind);
  await p.locator('form[data-wb-form]').first().waitFor();
  await sleep(300);
  const prefilled = await p.locator(`form[data-wb-form] [name="${s.field}"]`).first().inputValue();
  const mailto = await p.locator('form[data-wb-form]').first().getAttribute('data-wb-mailto');
  return { ctx, p, url: p.url(), prefilled, mailto, errors };
}

async function submit(p, extra) {
  await fillKeep(p, extra);
  await sleep(3500); // anti-spam time trap: humans need > 3 s
  await p.locator('form[data-wb-form] [type="submit"]').first().click();
  await p.locator('form[data-wb-form] .wb-form-status').filter({ hasText: /Thank|Спасибо|Could not|Не удалось/ }).first().waitFor({ timeout: 20000 });
  return (await p.locator('form[data-wb-form] .wb-form-status').first().textContent())?.trim() ?? '';
}

/** Owner setup with the one-time token, then the leads/orders list. */
async function adminLeads(browser, base, kind, token) {
  const adm = kind === 'php' ? '/admin/' : '/admin';
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(base + adm);
  await page.getByLabel('Setup token').fill(token);
  await page.getByLabel(/^Login|^Логин/).fill('owner');
  await page.getByLabel(/^Password/).fill(PASS);
  await page.locator('button', { hasText: /Create administrator|Создать администратора/ }).first().click();
  await page.getByText('owner · admin').first().waitFor({ timeout: 15000 }).catch(() => {});
  await page.goto(`${base}${adm}?p=leads`);
  await page.locator('h1').first().waitFor();
  const html = await page.content();
  const nav = await page.locator('nav.side, nav').first().innerText().catch(() => '');
  return { ctx, page, html, nav };
}

const browser = await chromium.launch();
const mock = mockHandler();
try {
  for (const s of SHOWCASES) {
    if (only && !only.includes(s.id)) continue;
    const G = s.name;
    // ---------------------------------------------------------------- studio
    const st = await studioServer('dist');
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    const uiErrors = [];
    page.on('pageerror', (e) => uiErrors.push(e.message));
    page.on('dialog', (d) => d.accept());
    const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
    await page.goto(st.url);
    await page.getByRole('button', { name: 'Plans', exact: true }).click();
    await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: new RegExp(`^Use template: ${s.card}`) }).click();
    await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    await panel('Data');
    await page.getByLabel(/Include \/admin/).check();
    await panel('SEO');
    await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
    await page.getByLabel('E-mail').fill(s.email);
    await sleep(800);
    await panel('QA');
    await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
    await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
    const ready = await page.getByText('Ready: 0 errors').isVisible();
    R.rec(G, 'Студия: шаблон из каталога, /admin включён, домен и e-mail; QA → 0 ошибок', ready, 'Ready: 0 errors', ready ? 'Ready: 0 errors' : 'есть ошибки', ENV);
    await page.screenshot({ path: join(OUT, 'shots', `${s.id}-studio.png`) });
    await panel('Export');
    const zips = {};
    const tokens = {};
    for (const [i, kind] of ['html', 'php', 'next'].entries()) {
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
      zips[kind] = join(OUT, `${s.id}-${kind}.zip`);
      await dl.saveAs(zips[kind]);
      if (kind !== 'html') {
        const prev = tokens.php ?? '';
        await page.waitForFunction((pv) => { const c = document.querySelector('code'); return !!c && c.textContent.trim().length > 10 && c.textContent.trim() !== pv; }, prev, { timeout: 20000 });
        tokens[kind] = (await page.locator('code').first().textContent())?.trim();
      }
      await sleep(400);
    }
    await panel('Data');
    // Every form of the site (Emberfold has Help + Order), each in its own collapsible block.
    for (const d of await page.locator('details').filter({ has: page.getByLabel('Endpoint for HTML export') }).all()) {
      await d.evaluate((el) => { el.open = true; });
      const ep = d.getByLabel('Endpoint for HTML export');
      await ep.fill(mock.url);
      await ep.press('Tab');
      await sleep(500);
    }
    await panel('Export');
    const [dl2] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(0).click()]);
    zips.htmlEndpoint = join(OUT, `${s.id}-html-endpoint.zip`);
    await dl2.saveAs(zips.htmlEndpoint);
    R.rec(G, 'Студия: экспорт HTML, HTML с внешним обработчиком, PHP, Next; токены /admin показаны; без ошибок JS', !!tokens.php && !!tokens.next && uiErrors.length === 0, '4 ZIP, 2 токена, 0 ошибок JS', `${Object.keys(zips).length} ZIP; ошибки JS: ${uiErrors.length}`, ENV);
    await ctx.close();
    st.stop();

    // ---------------------------------------------------------------- exported sites
    for (const kind of ['html', 'htmlEndpoint', 'php', 'next']) {
      const label = { html: 'HTML (mailto)', htmlEndpoint: 'HTML + обработчик', php: 'PHP', next: 'Next.js' }[kind];
      const dir = join(OUT, 'run', `${s.id}-${kind}`);
      unzipTo(zips[kind], dir);
      let base;
      if (kind === 'html' || kind === 'htmlEndpoint') base = staticServer(dir);
      else if (kind === 'php') base = await runPhp(dir);
      else { const n = await runNext(dir, join(OUT, `${s.id}-next-build.log`)); if (!n.ok) { R.rec(G, `${label}: сборка`, false, 'next build', `см. ${s.id}-next-build.log`, ENV); continue; } base = n.url; }
      const run = kind === 'htmlEndpoint' ? 'html' : kind;
      if (kind !== 'htmlEndpoint') {
        const res = await checkSite(browser, base, s.paths, { slash: run !== 'next', shots: join(OUT, 'shots'), label: `${s.id}-${run}`, expect: s.expect });
        R.rec(G, `${label}: страницы ${s.paths.join(', ')} — 200, один H1, стили, изображения, меню, без переполнения на 390/768/1280; тексты действий на месте`, res.issues.length === 0, 'без замечаний', res.issues.slice(0, 5).join('; ') || 'ок', ENV);
        const ext = res.hosts.filter((h) => !h.startsWith('127.0.0.1'));
        R.rec(G, `${label}: сайт не обращается к внешним хостам и к Baddyy`, ext.length === 0, 'только 127.0.0.1', ext.join(', ') || 'только 127.0.0.1', ENV);
      }
      const w = await walk(browser, s, base, run);
      await w.p.screenshot({ path: join(OUT, 'shots', `${s.id}-${kind}-form${s.phone ? '-phone' : ''}.png`) });
      R.rec(G, `${label}: главный путь ${s.phone ? 'на телефоне (iPhone 13) ' : ''}кликами открывает форму с выбранным «${s.value}»`, w.prefilled === s.value && w.errors.length === 0, `${s.field} = ${s.value}`, `${w.url.replace(base, '')} → ${s.field} = «${w.prefilled}»${w.errors.length ? `; JS: ${w.errors[0]}` : ''}`, ENV);
      if (kind === 'html') {
        R.rec(G, `${label}: без обработчика заявка уходит в почтовую программу посетителя на e-mail сайта; ложного «успеха» нет`, w.mailto === s.email, `data-wb-mailto = ${s.email}`, `mailto = ${w.mailto}`, ENV);
      } else {
        const before = mock.state.received.length;
        const status = await submit(w.p, s.extra);
        if (kind === 'htmlEndpoint') {
          const body = mock.state.received.slice(before).join('\n');
          R.rec(G, `${label}: заявка дошла до внешнего HTTPS-обработчика со всеми полями`, /Thank|Спасибо/.test(status) && body.includes(s.value) && body.includes(s.marker), `в теле: ${s.field}=${s.value} и ${s.marker}`, `${status}; тело: ${body.slice(0, 160)}`, ENV);
        } else {
          const a = await adminLeads(browser, base, run, tokens[run]);
          await a.page.screenshot({ path: join(OUT, 'shots', `${s.id}-${run}-admin.png`), fullPage: true });
          const ok = /Thank|Спасибо/.test(status) && a.html.includes(s.marker) && a.html.includes(s.value.replace('&', '&amp;'));
          R.rec(G, `${label}: заявка сохранена и видна владельцу в /admin («${s.leadsLabel ?? 'Leads'}») с выбранным вариантом`, ok && (!s.leadsLabel || a.nav.includes(s.leadsLabel)), `${s.marker} и ${s.value} в списке`, `${status.slice(0, 60)}; в /admin: ${a.html.includes(s.marker) ? 'найдена' : 'нет'}; раздел: ${s.leadsLabel ? (a.nav.includes(s.leadsLabel) ? s.leadsLabel : 'нет') : '—'}`, ENV);
          await a.ctx.close();
        }
      }
      await w.ctx.close();
      R.save();
    }
    stopAll();
    procs.length = 0;
  }
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save();
  stopAll();
  mock.close();
  await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
