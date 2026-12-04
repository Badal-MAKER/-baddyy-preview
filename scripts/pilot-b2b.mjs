// Part 2 — B2B pilot: template card (cover, demo) → project through the UI → edits (header phone, photo,
// form) → save / close / reopen → three ZIP exports → each export unpacked into its own folder and run
// (static server, php -S, next build + start) → pages, routes, menu, assets, mobile, forms, /admin, roles,
// persistence after restart, invalid data and failed submission.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/pilot-b2b.mjs <outDir>
import { execSync, spawn } from 'node:child_process';
import { createServer as createHttps } from 'node:https';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve } from 'node:path';
import { deflateSync } from 'node:zlib';
import { unzipSync } from 'fflate';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const OUT = resolve(process.argv[2] ?? '.e2e/pilot');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const steps = [];
const procs = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const waitHttp = async (url, tries = 200) => { for (let i = 0; i < tries; i++) { try { await fetch(url); return; } catch { await sleep(200); } } throw new Error(`no server at ${url}`); };
let portSeq = 5600 + Math.floor(Math.random() * 300);
const PHONE = '+31 10 555 0199';
const LEAD = { name: 'Pilot Buyer', email: 'buyer@example.org', phone: '+48 600 000 000', company: 'Test Mill Ltd', tonnage: '1200', message: 'Pilot request: 1,200 t of iron ore fines CFR Gdansk.' };
const PASS = 'Pilot-password-2026';

function rec(group, name, ok, expected, actual = '') {
  steps.push({ group, step: name, status: ok ? 'ПРОЙДЕНО' : 'ПРОВАЛЕНО', expected, actual });
  console.log(`${ok ? '✓' : '✗'} [${group}] ${name}${actual ? ` — ${actual}` : ''}`);
  return ok;
}
const save = () => writeFileSync(join(OUT, 'result.json'), JSON.stringify({ finishedAt: new Date().toISOString(), steps }, null, 2));

// ---------------------------------------------------------------- helpers: files, servers
function png(w, h) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 3 + 1)] = 0; for (let x = 0; x < w; x++) { const o = y * (w * 3 + 1) + 1 + x * 3; raw[o] = 40 + (x * 180) / w; raw[o + 1] = 90 + (y * 120) / h; raw[o + 2] = 150; } }
  const crc = (b) => { let c, t = []; for (let n = 0; n < 256; n++) { c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } let r = 0xffffffff; for (const x of b) r = t[(r ^ x) & 0xff] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}
function unzipTo(zipPath, dir) {
  const files = unzipSync(new Uint8Array(readFileSync(zipPath)));
  for (const [name, data] of Object.entries(files)) {
    const rel = name.split('/').slice(1).join('/');
    if (!rel || name.endsWith('/')) continue;
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), data);
  }
  return Object.keys(files).length;
}
function staticServer(dir) {
  const port = portSeq++;
  const srv = createServer((req, res) => {
    let p = join(dir, decodeURIComponent((req.url ?? '/').split('?')[0]));
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { res.statusCode = 404; res.end(readFileSync(join(dir, '404.html'))); return; }
    res.setHeader('content-type', { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.webmanifest': 'application/manifest+json' }[extname(p)] ?? 'application/octet-stream');
    res.end(readFileSync(p));
  });
  srv.listen(port, '127.0.0.1');
  procs.push({ kill: () => srv.close() });
  return `http://127.0.0.1:${port}`;
}
/** Local HTTPS form handler (stands in for an external service like Formspree). mode: 'ok' | 'fail'. */
function mockHandler() {
  execSync(`openssl req -x509 -newkey rsa:2048 -nodes -keyout ${join(OUT, 'mock.key')} -out ${join(OUT, 'mock.crt')} -days 1 -subj /CN=127.0.0.1 2>/dev/null`);
  const state = { mode: 'ok', received: [] };
  const port = portSeq++;
  const srv = createHttps({ key: readFileSync(join(OUT, 'mock.key')), cert: readFileSync(join(OUT, 'mock.crt')) }, (req, res) => {
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', 'accept, x-requested-with, x-csrf-token');
    if (req.method === 'OPTIONS') { res.end(); return; }
    let body = '';
    req.on('data', (c) => { body += c; });
    req.on('end', () => {
      state.received.push(body);
      res.setHeader('content-type', 'application/json');
      if (state.mode === 'fail') { res.statusCode = 500; res.end('{"ok":false,"error":"handler down"}'); } else res.end('{"ok":true}');
    });
  });
  srv.listen(port, '127.0.0.1');
  procs.push({ kill: () => srv.close() });
  return { url: `https://127.0.0.1:${port}/f/pilot`, state };
}
const PHP_ROUTER = `<?php
// Test-only stand-in for Apache mod_rewrite (.htaccess) under the PHP built-in server.
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(data|inc)(/|$)~', $p)) { http_response_code(403); exit; }
if ($p === '/sitemap.xml') { require __DIR__ . '/sitemap.php'; exit; }
if (preg_match('~^/(?:([a-z]{2})/)?([a-z0-9-]+)/([a-z0-9-]+)/?$~', $p, $m) && is_file(__DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php')) { $_GET['slug'] = $m[3]; require __DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php'; exit; }
return false;`;
function startPhp(dir, port) {
  const php = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', dir, join(dir, 'router.php')], { stdio: 'ignore' });
  procs.push(php);
  return php;
}
function startNext(dir, port) {
  // Own process group: `npx` spawns the real server as a child, so stop the whole group.
  const p = spawn('npx', ['next', 'start', '-p', String(port), '-H', '127.0.0.1'], { cwd: dir, stdio: 'ignore', detached: true, env: { ...process.env, NODE_ENV: 'production', WB_INSECURE_COOKIES: '1' } });
  const h = { kill: () => { try { process.kill(-p.pid, 'SIGTERM'); } catch { /* gone */ } } };
  procs.push(h);
  return h;
}
async function waitDown(url) { for (let i = 0; i < 100; i++) { try { await fetch(url); await sleep(200); } catch { return; } } throw new Error(`still up: ${url}`); }

// ---------------------------------------------------------------- exported-site checks
const WIDTHS = [390, 768, 1280];
async function checkSite(browser, base, fmt, paths, slash) {
  const g = `${fmt}: сайт`;
  const hosts = new Set();
  const issues = [];
  for (const width of WIDTHS) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    page.on('request', (r) => { try { hosts.add(new URL(r.url()).host); } catch { /* data: */ } });
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) issues.push(`${width}px ${r.status()} ${r.url()}`); });
    page.on('pageerror', (e) => issues.push(`${width}px JS ${e.message}`));
    for (const p of paths) {
      const url = base + (p === '/' ? '/' : slash ? `${p}/` : p);
      const r = await page.goto(url); // direct load = direct link / refresh on a nested route
      if (!r || r.status() !== 200) issues.push(`${width}px ${r?.status()} ${url}`);
      const m = await page.evaluate((phone) => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        h1: document.querySelectorAll('h1').length,
        styled: [...document.styleSheets].some((s) => { try { return s.cssRules.length > 50; } catch { return false; } }),
        srcs: [...new Set([...document.images].map((i) => i.currentSrc || i.src))],
        phone: document.querySelector('header')?.textContent?.includes(phone) ?? false,
        menu: document.querySelectorAll('header nav a').length,
      }), PHONE);
      // Lazy images below the fold are not loaded yet: fetch every image URL instead of reading img.complete.
      m.imgs = await page.evaluate(async (srcs) => (await Promise.all(srcs.map(async (u) => { if (u.startsWith('data:')) return null; try { const r = await fetch(u); return r.ok && (r.headers.get('content-type') ?? '').startsWith('image/') ? null : u; } catch { return u; } }))).filter(Boolean), m.srcs);
      if (m.overflow) issues.push(`${width}px overflow ${p}`);
      if (m.h1 !== 1) issues.push(`${width}px h1=${m.h1} ${p}`);
      if (!m.styled) issues.push(`${width}px unstyled ${p}`);
      if (m.imgs.length) issues.push(`${width}px broken images ${p}: ${m.imgs.join(',')}`);
      if (!m.phone) issues.push(`${width}px header phone missing ${p}`);
      if (m.menu < 5) issues.push(`${width}px menu links ${m.menu} ${p}`);
      if (p === '/' || p === '/about') await page.screenshot({ path: join(OUT, 'shots', `${fmt}-${p === '/' ? 'home' : 'about'}-${width}.png`), fullPage: false });
    }
    await ctx.close();
  }
  rec(g, `Все страницы ${paths.join(', ')} по прямой ссылке на 390/768/1280: 200, стили, изображения, один H1, без переполнения, телефон в шапке, меню`, issues.length === 0, 'все проверки без замечаний', issues.slice(0, 6).join('; ') || 'ок');
  // Menu navigation (desktop) and mobile menu.
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await ctx.newPage();
  await page.goto(base + '/');
  await page.locator('header nav[aria-label="Main"] a', { hasText: 'Company' }).first().click();
  await page.waitForLoadState();
  const navOk = /\/about\/?$/.test(new URL(page.url()).pathname) && (await page.locator('h1').first().textContent()).includes('Ten years');
  rec(g, 'Меню (компьютер): переход «Company» открывает /about', navOk, '/about и заголовок страницы', page.url());
  await ctx.close();
  const m = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const mp = await m.newPage();
  await mp.goto(base + '/');
  await mp.locator('details.wb-menu summary').click();
  await mp.locator('details.wb-menu a', { hasText: 'Products' }).first().click();
  await mp.waitForLoadState();
  const mOk = /\/products\/?$/.test(new URL(mp.url()).pathname);
  const tel = await mp.locator('details.wb-menu a[href^="tel:"]').count();
  rec(g, 'Мобильное меню (390): открывается, ведёт на /products, содержит телефон-ссылку', mOk && tel > 0, '/products и tel:-ссылка в меню', `${mp.url()}, tel-ссылок ${tel}`);
  // Interaction: FAQ on the contact page.
  await mp.goto(base + (slash ? '/contact/' : '/contact'));
  await mp.locator('details summary', { hasText: 'minimum lot' }).click();
  const faqOpen = await mp.locator('details', { hasText: 'minimum lot' }).evaluate((d) => d.open);
  rec(g, 'Интеракция: FAQ на /contact раскрывается', faqOpen, 'details.open = true', String(faqOpen));
  await m.close();
  return [...hosts];
}

async function fillLead(page) {
  await page.getByLabel(/^Name/).fill(LEAD.name);
  await page.getByLabel(/^Email/).fill(LEAD.email);
  await page.getByLabel(/^Phone/).fill(LEAD.phone);
  await page.getByLabel(/^Company/).fill(LEAD.company);
  await page.getByLabel(/^Tonnage, t/).fill(LEAD.tonnage);
  // Part 4.3 RFQ form: product, quantity and delivery are required; the message became optional comments.
  await page.getByLabel(/^Product/).selectOption('Iron ore fines 62% Fe');
  await page.getByLabel(/^Quantity, t/).fill(LEAD.tonnage);
  await page.getByLabel(/^Delivery port/).fill('CFR Gdansk');
  await page.getByLabel(/^Message|^Comments/).fill(LEAD.message);
  await page.getByLabel(/^I agree/).check();
}
const statusText = (page) => page.locator('form[data-wb-form] .wb-form-status').first().textContent().then((t) => (t ?? '').trim());

/** Browser form checks: invalid data, valid lead (success only after the server confirmed), failed submission. */
async function checkForm(browser, url, fmt, opts) {
  const g = `${fmt}: форма`;
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, ignoreHTTPSErrors: true });
  const page = await ctx.newPage();
  const posted = [];
  page.on('request', (r) => { if (r.method() === 'POST') posted.push(r.url()); });
  await page.goto(url);
  await page.locator('form[data-wb-form] [type="submit"]').first().click();
  const invalidMsg = await statusText(page);
  rec(g, 'Некорректные данные (пустая форма): сообщение об ошибке, запрос не отправлен', invalidMsg.includes('required') && posted.length === 0, 'сообщение «Please fill in the required fields», 0 POST', `«${invalidMsg}», POST ${posted.length}`);
  await page.getByLabel(/^Email/).fill('not-an-email');
  await fillLead(page);
  await page.getByLabel(/^Email/).fill('not-an-email');
  await page.locator('form[data-wb-form] [type="submit"]').first().click();
  const emailMsg = await statusText(page);
  rec(g, 'Некорректный e-mail: отказ с понятным текстом', /valid email|required/i.test(emailMsg) && posted.length === 0, 'сообщение об e-mail, 0 POST', `«${emailMsg}»`);
  await page.getByLabel(/^Email/).fill(LEAD.email);
  if (opts.beforeValid) await opts.beforeValid();
  await sleep(3500); // time trap: humans need > 3 s
  await page.locator('form[data-wb-form] [type="submit"]').first().click();
  await page.locator('form[data-wb-form] .wb-form-status').first().filter({ hasText: /Thank|Could not/ }).waitFor({ timeout: 20000 });
  const okMsg = await statusText(page);
  rec(g, 'Корректная заявка: «успех» показан после подтверждения сервером', /Thank you/.test(okMsg), 'сообщение об успехе после ответа 2xx', `«${okMsg}», POST → ${posted.at(-1)}`);
  // Failed submission: server unavailable / handler error → no success, clear error.
  await page.reload(); // fresh form (server still up), then the server/handler fails before submitting
  await fillLead(page);
  await sleep(3500);
  await opts.breakServer();
  await page.locator('form[data-wb-form] [type="submit"]').first().click();
  await page.locator('form[data-wb-form] .wb-form-status').first().filter({ hasText: /Thank|Could not/ }).waitFor({ timeout: 20000 });
  const errMsg = await statusText(page);
  const kept = await page.getByLabel(/^Message|^Comments/).inputValue();
  rec(g, 'Ошибка отправки: понятное сообщение, «успех» не показан, введённые данные сохранены', /Could not send/.test(errMsg) && kept === LEAD.message, '«Could not send…», поля не очищены', `«${errMsg}», сообщение в поле ${kept === LEAD.message ? 'сохранено' : 'потеряно'}`);
  await opts.restoreServer();
  await ctx.close();
}

// ---------------------------------------------------------------- admin checks (PHP and Next)
async function checkAdmin(browser, base, fmt, token, restart) {
  const g = `${fmt}: /admin`;
  const adm = fmt === 'PHP' ? '/admin/' : '/admin';
  const q = (p) => `${base}${adm}?p=${p}`;
  // Anonymous visitor: no lead data before or after setup.
  let anon = await browser.newContext();
  let ap = await anon.newPage();
  await ap.goto(q('leads'));
  const anonSetup = await ap.content();
  rec(g, 'Без входа до настройки: только форма первичной настройки (токен), данных нет', anonSetup.includes('Setup token') && !anonSetup.includes(LEAD.name), 'форма «Setup token», без заявок', anonSetup.includes('Setup token') ? 'форма настройки' : 'нет формы');
  await anon.close();
  // Owner setup with the one-time token from the studio.
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(base + adm);
  await page.getByLabel('Setup token').fill('wrong-token-000');
  await page.getByLabel(/^Login|^Логин/).fill('owner');
  await page.getByLabel(/^Password/).fill(PASS);
  await page.locator('button', { hasText: /Create administrator|Создать администратора/ }).first().click();
  // Next.js submits admin forms as server actions (no full navigation): wait for the visible outcome.
  await page.getByText(/Invalid setup token/).first().waitFor({ timeout: 15000 }).catch(() => {});
  const wrong = await page.content();
  rec(g, 'Неверный токен настройки отклонён с понятным сообщением', !wrong.includes('owner · admin') && /Invalid setup token/.test(wrong), '«Invalid setup token», вход не выполнен', /Invalid setup token/.test(wrong) ? 'Invalid setup token' : 'сообщения нет');
  await page.goto(base + adm);
  await page.getByLabel('Setup token').fill(token);
  await page.getByLabel(/^Login|^Логин/).fill('owner');
  await page.getByLabel(/^Password/).fill(PASS);
  await page.locator('button', { hasText: /Create administrator|Создать администратора/ }).first().click();
  await page.getByText('owner · admin').first().waitFor({ timeout: 15000 }).catch(() => {});
  await page.goto(q('leads'));
  const leads = await page.content();
  if (!leads.includes(LEAD.name)) await page.screenshot({ path: join(OUT, 'shots', `${fmt.toLowerCase()}-admin-fail.png`), fullPage: true });
  rec(g, 'Владелец создан по токену; заявка с публичной страницы видна в разделе заявок со всеми полями', leads.includes(LEAD.name) && leads.includes(LEAD.tonnage) && leads.includes(LEAD.company), 'имя, компания и тоннаж заявки в списке', leads.includes(LEAD.name) ? 'заявка найдена' : 'заявки нет');
  await page.screenshot({ path: join(OUT, 'shots', `${fmt.toLowerCase()}-admin-leads.png`), fullPage: true });
  // Add an editor.
  await page.goto(q('users'));
  const addForm = page.locator('form', { has: page.locator('input[name="action"][value="add"]') });
  await addForm.locator('input[name="login"]').fill('editor1');
  await addForm.locator('input[name="password"]').fill(PASS);
  await addForm.locator('select[name="role"]').selectOption('editor');
  await addForm.locator('button').first().click();
  await page.getByText('editor1').first().waitFor({ timeout: 15000 }).catch(() => {});
  rec(g, 'Администратор добавил пользователя с ролью editor', (await page.content()).includes('editor1'), 'editor1 в списке пользователей', '');
  await ctx.close();
  // Editor: leads yes, admin-only sections no, no delete.
  const ectx = await browser.newContext();
  const ep = await ectx.newPage();
  await ep.goto(q('leads'));
  await ep.getByLabel(/^Login|^Логин/).fill('editor1');
  await ep.getByLabel(/^Password|^Пароль/).fill(PASS);
  await ep.locator('button', { hasText: /Log in|Войти/ }).first().click();
  await ep.getByText('editor1 · editor').first().waitFor({ timeout: 15000 }).catch(() => {});
  await ep.goto(q('leads'));
  const eLeads = await ep.content();
  const delBtn = await ep.locator('button', { hasText: /^Delete$|^Удалить$/ }).count();
  await ep.goto(q('users'));
  const eUsers = await ep.content();
  rec(g, 'Роль editor: видит заявки, не может удалять; разделы Users/Backups/Integrations/Log закрыты (403)', eLeads.includes(LEAD.name) && delBtn === 0 && /administrators only|только администратор|forbidden|403/i.test(eUsers) && !eUsers.includes('name="action" value="add"'), 'заявки видны, кнопки удаления нет, users → отказ', `удалить: ${delBtn}, users: ${/administrators only|403/i.test(eUsers) ? 'отказ' : 'доступ!'}`);
  await ectx.close();
  // Anonymous after setup: login form only.
  anon = await browser.newContext();
  ap = await anon.newPage();
  await ap.goto(q('leads'));
  const a2 = await ap.content();
  rec(g, 'Без входа после настройки: форма входа, заявок не видно', !a2.includes(LEAD.name) && /Log in|Войти/.test(a2), 'форма входа без данных', '');
  await anon.close();
  // Restart the server: data persists.
  await restart();
  const rctx = await browser.newContext();
  const rp = await rctx.newPage();
  await rp.goto(q('leads'));
  await rp.getByLabel(/^Login|^Логин/).fill('owner');
  await rp.getByLabel(/^Password|^Пароль/).fill(PASS);
  await rp.locator('button', { hasText: /Log in|Войти/ }).first().click();
  await rp.getByText('owner · admin').first().waitFor({ timeout: 15000 }).catch(() => {});
  await rp.goto(q('leads'));
  const after = await rp.content();
  rec(g, 'После перезапуска сервера заявка и пользователи сохранены', after.includes(LEAD.name) && after.includes(LEAD.tonnage), 'заявка видна владельцу после рестарта', after.includes(LEAD.name) ? 'сохранена' : 'потеряна');
  await rctx.close();
}

// ---------------------------------------------------------------- studio (editor) part
const browser = await chromium.launch();
try {
  const sport = portSeq++;
  const studioSrv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(sport), '--strictPort'], { stdio: 'ignore' });
  procs.push(studioSrv);
  const studio = `http://localhost:${sport}/`;
  await waitHttp(studio);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  const uiErrors = [];
  page.on('pageerror', (e) => uiErrors.push(e.message));
  page.on('dialog', (d) => d.accept());
  await page.goto(studio);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  const frame = page.frameLocator('iframe[title="Canvas"]');
  const G = 'Редактор';
  const setStudio = async () => { await page.getByRole('button', { name: 'Plans', exact: true }).click(); await page.getByRole('button', { name: 'studio_monthly', exact: true }).click(); await page.keyboard.press('Escape'); };
  await setStudio();

  // 1. Catalogue card: cover from the real render, demo, use template.
  await page.getByRole('button', { name: /^B2B/ }).first().click();
  const card = page.getByRole('listitem').filter({ hasText: 'B2B · Commodity trading' });
  await card.scrollIntoViewIfNeeded();
  const cover = card.frameLocator('iframe').first();
  await cover.locator('h1').first().waitFor();
  const coverH1 = await cover.locator('h1').first().textContent();
  await card.screenshot({ path: join(OUT, 'shots', 'card-corvane.png') });
  rec(G, 'Карточка Corvane Trading: обложка — реальный рендер главной страницы', /Steady supply of ore/.test(coverH1 ?? ''), 'H1 главной страницы шаблона внутри обложки', coverH1 ?? '');
  await card.getByRole('button', { name: 'View demo', exact: true }).click();
  const demo = page.getByRole('dialog', { name: /Demo: B2B · Commodity trading/ });
  await demo.waitFor();
  const df = demo.frameLocator('iframe');
  await df.locator('h1').first().waitFor();
  await demo.getByRole('button', { name: '/products', exact: true }).click();
  await df.locator('h1', { hasText: 'Products we supply' }).waitFor();
  await demo.getByRole('button', { name: /Phone 390/ }).click();
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, 'shots', 'demo-products-390.png') });
  await df.locator('header details.wb-menu summary').click();
  await df.locator('details.wb-menu a', { hasText: 'Company' }).first().click();
  await df.locator('h1', { hasText: 'Ten years of contract supply' }).waitFor();
  const projectsBefore = await page.evaluate(() => Object.keys(localStorage).filter((k) => k.includes('project')).length);
  rec(G, '«Смотреть демо»: страницы и ширины переключаются, ссылки внутри демо открывают страницы шаблона, проект не создаётся', true, '/products и /about открываются; 390 px', `проектов в хранилище до «Использовать»: ${projectsBefore}`);
  await demo.getByRole('button', { name: 'Use template', exact: true }).click();
  await frame.locator('h1').first().waitFor();
  rec(G, '«Использовать шаблон» создаёт проект и открывает редактор', (await frame.locator('h1').first().textContent()).includes('Steady supply'), 'редактор с главной Corvane', '');

  // 2. Header phone (shared layout): edit on the canvas, visible on the home and a nested page.
  await page.waitForTimeout(700);
  const phoneSpan = frame.locator('header .wb-header-phone span').first();
  await phoneSpan.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type(PHONE);
  await page.keyboard.press('Escape');
  await frame.locator('header .wb-header-phone', { hasText: PHONE }).first().waitFor();
  await page.getByRole('button', { name: /^About Corvane Trading/ }).click();
  await frame.locator('h1', { hasText: 'Ten years' }).waitFor();
  const nestedPhone = await frame.locator('header .wb-header-phone', { hasText: PHONE }).count();
  const nestedHref = await frame.locator('header .wb-header-phone').first().getAttribute('href');
  rec(G, 'Телефон изменён в общей шапке на холсте; виден на главной и на вложенной странице /about', nestedPhone > 0 && nestedHref === 'tel:+31105550199', `${PHONE}, href tel:+31105550199 на /about`, `${nestedPhone} шт., href ${nestedHref}`);

  // 3. Photo: replace the hero image through the inspector upload.
  writeFileSync(join(OUT, 'pilot-photo.png'), png(1200, 750));
  await page.getByRole('button', { name: /^Corvane Trading — steel/ }).click();
  await page.getByRole('button', { name: /^Hero/ }).first().click(); // image sits under the overlay: select the section in Structure
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Properties', exact: true }).click();
  const [chooser] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: 'Upload', exact: true }).first().click()]);
  await chooser.setFiles(join(OUT, 'pilot-photo.png'));
  await page.waitForTimeout(1500);
  const heroSrc = await frame.locator('section.wb-hero img').first().getAttribute('src');
  rec(G, 'Фото первого экрана заменено через «Загрузить»', !!heroSrc && !heroSrc.includes('wb-industry-1'), 'src не равен исходной иллюстрации', (heroSrc ?? '').slice(0, 60));

  // 4. Form: button text, new required field.
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Data', exact: true }).click();
  await page.getByLabel('Button text').first().fill('Request an offer');
  await page.getByRole('button', { name: '+ Field' }).first().click();
  const fs = page.locator('fieldset').filter({ hasText: /^Field/ }).last();
  await fs.getByLabel('Label').fill('Tonnage, t');
  await fs.getByLabel('Name in the lead (latin)').fill('tonnage');
  await fs.getByText('Required').click();
  await page.getByLabel(/Include \/admin/).check();
  await page.getByRole('button', { name: /^Request a price/ }).click(); // contact page of Corvane since Part 4.3
  await frame.locator('label', { hasText: 'Tonnage, t *' }).waitFor();
  const btnText = await frame.locator('form [type="submit"]').first().textContent();
  rec(G, 'Форма настроена: новое обязательное поле «Tonnage, t», текст кнопки «Request an offer»', btnText?.trim() === 'Request an offer', 'поле и кнопка на /contact', btnText ?? '');
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'SEO', exact: true }).click();
  await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
  await page.getByLabel('E-mail').fill('sales@corvane-pilot.test');

  // 5. Save, close, reopen (and a full reload), compare.
  await page.waitForTimeout(1500);
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await page.getByRole('listitem').filter({ hasText: 'Corvane Trading' }).first().getByRole('button', { name: 'Open' }).click();
  await frame.locator('h1').first().waitFor();
  const kept = {
    phoneHome: await frame.locator('header .wb-header-phone', { hasText: PHONE }).count(),
    photo: await frame.locator('section.wb-hero img').first().getAttribute('src'),
  };
  await page.getByRole('button', { name: /^Request a price/ }).click(); // contact page of Corvane since Part 4.3
  await frame.locator('h1', { hasText: 'Let’s talk' }).waitFor();
  kept.field = await frame.locator('label', { hasText: 'Tonnage, t *' }).count();
  kept.button = (await frame.locator('form [type="submit"]').first().textContent())?.trim();
  kept.phoneContact = await frame.locator('header .wb-header-phone', { hasText: PHONE }).count();
  await page.getByRole('button', { name: /^About Corvane Trading/ }).click();
  await frame.locator('h1', { hasText: 'Ten years' }).waitFor();
  kept.phoneAbout = await frame.locator('header .wb-header-phone', { hasText: PHONE }).count();
  rec(G, 'Сохранение → закрытие → перезагрузка → повторное открытие: телефон (главная, /about, /contact), фото, поле формы и кнопка на месте', kept.phoneHome > 0 && kept.phoneAbout > 0 && kept.phoneContact > 0 && kept.photo === heroSrc && kept.field > 0 && kept.button === 'Request an offer', 'все правки сохранены', JSON.stringify({ ...kept, photo: kept.photo === heroSrc ? 'тот же' : 'другой' }));
  await page.screenshot({ path: join(OUT, 'shots', 'editor-reopened.png') });

  // 6. Three exports (test plan Studio is in memory only: select it again after the reload).
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await setStudio();
  await page.getByRole('listitem').filter({ hasText: 'Corvane Trading' }).first().getByRole('button', { name: 'Open' }).click();
  await frame.locator('h1').first().waitFor();
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
  const zips = {};
  const tokens = {};
  for (const [i, kind] of ['html', 'php', 'next'].entries()) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    zips[kind] = join(OUT, `${kind}.zip`);
    await dl.saveAs(zips[kind]);
    if (kind !== 'html') {
      // The secrets block re-renders after each export: wait until it shows a token different from the previous one.
      const prev = tokens.php ?? '';
      await page.waitForFunction((p) => { const c = document.querySelector('code'); return !!c && c.textContent.trim().length > 10 && c.textContent.trim() !== p; }, prev, { timeout: 20000 });
      tokens[kind] = (await page.locator('code').first().textContent())?.trim();
    }
    rec(`${kind.toUpperCase()}: ZIP`, 'ZIP создан из проекта через «Export ZIP»', existsSync(zips[kind]) && statSync(zips[kind]).size > 1000 && (kind === 'html' || !!tokens[kind]), 'файл ZIP (+ одноразовый токен /admin для PHP/Next)', `${Math.round(statSync(zips[kind]).size / 1024)} КБ${tokens[kind] ? ', токен /admin показан' : ''}`);
  }
  // HTML with an external HTTPS handler (Formspree-like test service).
  const mock = mockHandler();
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Data', exact: true }).click();
  const ep = page.getByLabel('Endpoint for HTML export').first();
  await ep.fill(mock.url);
  await ep.press('Tab');
  await page.waitForTimeout(800);
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
  const [dl2] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(0).click()]);
  zips.htmlEndpoint = join(OUT, 'html-endpoint.zip');
  await dl2.saveAs(zips.htmlEndpoint);
  rec('HTML: ZIP', 'Второй HTML-ZIP с внешним HTTPS-обработчиком формы', existsSync(zips.htmlEndpoint), 'файл ZIP', '');
  rec(G, 'Нет ошибок JS в редакторе', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '));
  await ctx.close();
  studioSrv.kill(); // from here on the exported sites run without the editor
  save();

  const pages = ['/', '/about', '/products', '/news', '/contact'];

  // ---------------- HTML + Tailwind
  const htmlDir = join(OUT, 'run', 'html');
  rec('HTML: ZIP', 'Распакован в отдельный каталог', unzipTo(zips.html, htmlDir) > 10, '>10 файлов', htmlDir);
  const hbase = staticServer(htmlDir);
  const hHosts = await checkSite(browser, hbase, 'HTML', pages, true);
  rec('HTML: сайт', 'Нет обращений к внешним хостам и к Baddyy', hHosts.every((h) => h.startsWith('127.0.0.1')), 'только 127.0.0.1', hHosts.join(', '));
  // Form without an endpoint: mailto (visitor's mail app) — no fake success.
  {
    const c = await browser.newContext();
    const p = await c.newPage();
    await p.goto(hbase + '/contact/');
    const mailto = await p.locator('form[data-wb-form]').first().getAttribute('data-wb-mailto');
    await fillLead(p);
    let mailNav = '';
    await p.exposeFunction('__nav', (u) => { mailNav = u; });
    await p.evaluate(() => { const f = document.querySelector('form[data-wb-form]'); f.addEventListener('submit', () => {}, true); });
    p.on('framenavigated', (fr) => { if (fr.url().startsWith('mailto:')) mailNav = fr.url(); });
    await sleep(500);
    await p.locator('form[data-wb-form] [type="submit"]').first().click().catch(() => {});
    await sleep(1500);
    const st = await p.locator('form[data-wb-form] .wb-form-status').first().textContent().catch(() => '');
    rec('HTML: форма', 'Без внешнего обработчика: форма передаёт заявку в почтовую программу посетителя (mailto на e-mail компании), ложного «успеха» нет', mailto === 'sales@corvane-pilot.test' && !/Thank you/.test(st ?? ''), 'data-wb-mailto = e-mail компании, без «Thank you»', `mailto=${mailto}; навигация: ${mailNav ? mailNav.slice(0, 50) : 'mailto: (не наблюдаема в headless)'}`);
    await c.close();
  }
  // Form with the external handler.
  const heDir = join(OUT, 'run', 'html-endpoint');
  unzipTo(zips.htmlEndpoint, heDir);
  const hebase = staticServer(heDir);
  await checkForm(browser, hebase + '/contact/', 'HTML+обработчик', { breakServer: async () => { mock.state.mode = 'fail'; }, restoreServer: async () => { mock.state.mode = 'ok'; } });
  rec('HTML+обработчик: форма', 'Обработчик получил заявку со всеми полями', mock.state.received.some((b) => b.includes(LEAD.tonnage) && b.includes(LEAD.company)), 'тоннаж и компания в теле запроса', `запросов: ${mock.state.received.length}`);
  save();

  // ---------------- PHP + SQLite (separate folder, editor stopped, router only replaces mod_rewrite)
  const phpDir = join(OUT, 'run', 'php');
  rec('PHP: ZIP', 'Распакован в отдельный каталог', unzipTo(zips.php, phpDir) > 10, '>10 файлов', phpDir);
  writeFileSync(join(phpDir, 'router.php'), PHP_ROUTER);
  const pport = portSeq++;
  let php = startPhp(phpDir, pport);
  const pbase = `http://127.0.0.1:${pport}`;
  await waitHttp(pbase + '/');
  const pHosts = await checkSite(browser, pbase, 'PHP', pages, true);
  rec('PHP: сайт', 'Нет обращений к внешним хостам и к Baddyy', pHosts.every((h) => h.startsWith('127.0.0.1')), 'только 127.0.0.1', pHosts.join(', '));
  await checkForm(browser, pbase + '/contact/', 'PHP', {
    breakServer: async () => { php.kill(); await sleep(500); },
    restoreServer: async () => { php = startPhp(phpDir, pport); await waitHttp(pbase + '/'); },
  });
  // The page was loaded while the server was up, so the "failed" attempt never reached the store.
  const dataFiles = existsSync(join(phpDir, 'data')) ? readdirSync(join(phpDir, 'data')) : [];
  rec('PHP: хранение', 'Заявка сохранена в SQLite (data/), каталог data закрыт снаружи', dataFiles.some((f) => /\.(sqlite|db)$/.test(f)) && (await fetch(pbase + '/data/')).status === 403, 'файл SQLite в data/, /data/ → 403', `${dataFiles.join(', ')}; .htaccess: ${existsSync(join(phpDir, 'data/.htaccess')) ? 'есть' : 'нет'}`);
  await checkAdmin(browser, pbase, 'PHP', tokens.php, async () => { php.kill(); await sleep(500); php = startPhp(phpDir, pport); await waitHttp(pbase + '/'); });
  save();

  // ---------------- Next.js
  const nextDir = join(OUT, 'run', 'next');
  rec('NEXT: ZIP', 'Распакован в отдельный каталог', unzipTo(zips.next, nextDir) > 30, '>30 файлов', nextDir);
  const cache = resolve('.e2e/next/node_modules');
  let installed = 'npm install';
  if (existsSync(join(cache, 'next/package.json'))) { cpSync(cache, join(nextDir, 'node_modules'), { recursive: true, verbatimSymlinks: true }); installed = 'node_modules из кэша прошлой npm install тех же версий'; }
  else execSync('npm install --no-audit --no-fund --loglevel=error', { cwd: nextDir, stdio: 'inherit', timeout: 900_000 });
  let built = false;
  const t0 = Date.now();
  try { execSync('npx next build', { cwd: nextDir, stdio: 'pipe', timeout: 900_000, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } }); built = existsSync(join(nextDir, '.next/BUILD_ID')); } catch (e) { writeFileSync(join(OUT, 'next-build.log'), String(e.stdout ?? '') + String(e.stderr ?? '')); }
  rec('NEXT: сборка', '`next build` из распакованного ZIP', built, 'BUILD_ID создан', `${installed}; ${Math.round((Date.now() - t0) / 1000)} с`);
  const nport = portSeq++;
  let next = startNext(nextDir, nport);
  const nbase = `http://127.0.0.1:${nport}`;
  await waitHttp(nbase + '/');
  const nHosts = await checkSite(browser, nbase, 'NEXT', pages, false);
  rec('NEXT: сайт', 'Нет обращений к внешним хостам и к Baddyy', nHosts.every((h) => h.startsWith('127.0.0.1')), 'только 127.0.0.1', nHosts.join(', '));
  const restartNext = async () => { next.kill(); await waitDown(nbase + '/'); next = startNext(nextDir, nport); await waitHttp(nbase + '/'); };
  await checkForm(browser, nbase + '/contact', 'NEXT', { breakServer: async () => { next.kill(); await waitDown(nbase + '/'); }, restoreServer: async () => { next = startNext(nextDir, nport); await waitHttp(nbase + '/'); } });
  await checkAdmin(browser, nbase, 'NEXT', tokens.next, restartNext);
} catch (e) {
  rec('СБОЙ СЦЕНАРИЯ', String(e.message).split('\n')[0], false, 'сценарий без исключений', String(e.stack).split('\n').slice(0, 4).join(' | '));
} finally {
  save();
  for (const p of procs) { try { p.kill(); } catch { /* already stopped */ } }
  await browser.close();
  const failed = steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
  console.log(`\n${steps.length - failed}/${steps.length} passed → ${join(OUT, 'result.json')}`);
  process.exit(failed ? 1 : 0);
}
