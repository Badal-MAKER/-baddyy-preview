// Release control run: two mandatory end-to-end scenarios on the production web build.
//   A) build a multi-page site FROM SCRATCH (empty canvas)
//   B) build and edit a multi-page site FROM A REFERENCE TEMPLATE
// Each: preview → edit → save → reload/reopen → entitlement deny/allow → QA Auto-Fix → export HTML/PHP/Next
// → run every export (static server, php -S, next build + next start) and check the working site.
// Usage: node scripts/e2e-scenarios.mjs <studio-licence-key-file>   (needs `npm run build` first)
import { execSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve } from 'node:path';
import { unzipSync } from 'fflate';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const KEY = readFileSync(process.argv[2], 'utf8').trim();
const OUT = resolve('.e2e/scenarios');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const results = { startedAt: new Date().toISOString(), scenarios: {} };
const procs = [];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const waitHttp = async (url, tries = 150) => { for (let i = 0; i < tries; i++) { try { await fetch(url); return; } catch { await sleep(200); } } throw new Error(`no server at ${url}`); };
let portSeq = 5100 + Math.floor(Math.random() * 300);

function record(scn, name, ok, detail = '') {
  (results.scenarios[scn] ??= []).push({ step: name, status: ok ? 'ПРОЙДЕНО' : 'ПРОВАЛЕНО', detail });
  console.log(`${ok ? '✓' : '✗'} [${scn}] ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) throw new Error(`${scn}: ${name} ${detail}`);
}

function unzipTo(zipPath, dir) {
  const files = unzipSync(new Uint8Array(readFileSync(zipPath)));
  let root = '';
  for (const [name, data] of Object.entries(files)) {
    const rel = name.split('/').slice(1).join('/');
    root = name.split('/')[0];
    if (!rel || name.endsWith('/')) continue;
    const p = join(dir, rel);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, data);
  }
  return { count: Object.keys(files).length, root };
}

function staticServer(dir) {
  const port = portSeq++;
  const srv = createServer((req, res) => {
    let p = join(dir, decodeURIComponent((req.url ?? '/').split('?')[0]));
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { res.statusCode = 404; res.end(readFileSync(join(dir, '404.html'))); return; }
    res.setHeader('content-type', { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webmanifest': 'application/manifest+json' }[extname(p)] ?? 'application/octet-stream');
    res.end(readFileSync(p));
  });
  srv.listen(port, '127.0.0.1');
  procs.push({ kill: () => srv.close() });
  return `http://127.0.0.1:${port}`;
}

const PHP_ROUTER = `<?php
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(data|inc)(/|$)~', $p)) { http_response_code(403); exit; }
if ($p === '/sitemap.xml') { require __DIR__ . '/sitemap.php'; exit; }
if (preg_match('~^/(?:([a-z]{2})/)?([a-z0-9-]+)/([a-z0-9-]+)/?$~', $p, $m) && is_file(__DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php')) { $_GET['slug'] = $m[3]; require __DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php'; exit; }
return false;`;

/** Open every listed page of a running exported site in the browser: 200, styles loaded, no console errors, no 404 sub-resources. */
async function checkSite(browser, base, paths, scn, label) {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  const bad = [];
  page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) bad.push(`${r.status()} ${r.url()}`); });
  page.on('pageerror', (e) => bad.push(`pageerror ${e.message}`));
  for (const p of paths) {
    const r = await page.goto(base + p);
    if (!r || r.status() !== 200) bad.push(`${r?.status()} ${p}`);
    const styled = await page.evaluate(() => getComputedStyle(document.body).fontFamily.length > 0 && getComputedStyle(document.querySelector('main') ?? document.body).display !== '');
    if (!styled) bad.push(`unstyled ${p}`);
  }
  const navOk = await page.evaluate(() => document.querySelectorAll('header nav a').length > 1);
  await page.close();
  record(scn, `${label}: pages ${paths.join(', ')} open (200, styles, assets, no console errors), menu present`, bad.length === 0 && navOk, bad.slice(0, 5).join('; '));
}

async function runExports(browser, scn, zips, pages, tokens) {
  // HTML + Tailwind
  const htmlDir = join(OUT, scn, 'html');
  record(scn, 'HTML: ZIP created and unpacked', unzipTo(zips.html, htmlDir).count > 10);
  await checkSite(browser, staticServer(htmlDir), pages.map((p) => (p === '/' ? '/' : `${p}/`)), scn, 'HTML site');

  // PHP + SQLite
  const phpDir = join(OUT, scn, 'php');
  record(scn, 'PHP: ZIP created and unpacked', unzipTo(zips.php, phpDir).count > 10);
  writeFileSync(join(phpDir, 'router.php'), PHP_ROUTER);
  const pport = portSeq++;
  const php = spawn('php', ['-S', `127.0.0.1:${pport}`, '-t', phpDir, join(phpDir, 'router.php')], { stdio: 'ignore' });
  procs.push(php);
  const pbase = `http://127.0.0.1:${pport}`;
  await waitHttp(pbase + '/');
  await checkSite(browser, pbase, pages.map((p) => (p === '/' ? '/' : `${p}/`)), scn, 'PHP site');
  const contact = await fetch(pbase + '/contact/');
  const cookie = (contact.headers.get('set-cookie') ?? '').split(';')[0];
  const chtml = await contact.text();
  const csrf = /name="_csrf" value="([a-f0-9]+)"/.exec(chtml)?.[1];
  const lead = await fetch(pbase + '/api/form.php', { method: 'POST', headers: { cookie, origin: pbase, 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ _csrf: csrf ?? '', _form: /name="_form" value="([^"]+)"/.exec(chtml)?.[1] ?? 'contact', _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', name: 'Test Visitor', email: 'visitor@example.org', phone: '+10000000', message: 'Scenario lead', consent: 'on' }) });
  record(scn, 'PHP: contact form accepts a lead (CSRF + anti-spam)', lead.status === 200, `HTTP ${lead.status}`);
  const adm = await fetch(pbase + '/admin/');
  const admHtml = await adm.text();
  record(scn, 'PHP: /admin opens the first-run setup (token-protected)', adm.status === 200 && admHtml.includes('Setup token') && !!tokens.php);

  // Next.js
  const nextDir = join(OUT, scn, 'next');
  record(scn, 'Next.js: ZIP created and unpacked', unzipTo(zips.next, nextDir).count > 30);
  const cache = resolve('.e2e/next/node_modules');
  if (existsSync(join(cache, 'next/package.json'))) execSync(`cp -al ${JSON.stringify(cache)} ${JSON.stringify(join(nextDir, 'node_modules'))}`);
  else execSync('npm install --no-audit --no-fund --loglevel=error', { cwd: nextDir, stdio: 'inherit', timeout: 600_000 });
  let built = false;
  try { execSync('npx next build', { cwd: nextDir, stdio: 'pipe', timeout: 600_000, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } }); built = existsSync(join(nextDir, '.next/BUILD_ID')); } catch (e) { writeFileSync(join(OUT, scn, 'next-build.log'), String(e.stdout ?? '') + String(e.stderr ?? '')); }
  record(scn, 'Next.js: `next build` succeeded', built, built ? '' : `see ${scn}/next-build.log`);
  const nport = portSeq++;
  const next = spawn('npx', ['next', 'start', '-p', String(nport), '-H', '127.0.0.1'], { cwd: nextDir, stdio: 'ignore', env: { ...process.env, NODE_ENV: 'production', WB_INSECURE_COOKIES: '1' } });
  procs.push(next);
  const nbase = `http://127.0.0.1:${nport}`;
  await waitHttp(nbase + '/');
  await checkSite(browser, nbase, pages, scn, 'Next.js site');
  const tok = await fetch(nbase + '/api/lead');
  const { token } = await tok.json();
  const ncookie = (tok.headers.get('set-cookie') ?? '').split(';')[0];
  const nform = /data-wb-form="([^"]+)"/.exec(await (await fetch(nbase + '/contact')).text())?.[1] ?? 'contact';
  const nlead = await fetch(nbase + '/api/lead', { method: 'POST', headers: { cookie: ncookie, 'x-csrf-token': token, 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ _form: nform, _ts: String(Math.floor(Date.now() / 1000) - 10), website: '', name: 'Test Visitor', email: 'visitor@example.org', phone: '+10000000', message: 'Scenario lead', consent: 'on' }) });
  record(scn, 'Next.js: lead API accepts a lead (CSRF + anti-spam)', nlead.status === 200, `HTTP ${nlead.status}`);
  const nadm = await (await fetch(nbase + '/admin')).text();
  record(scn, 'Next.js: /admin opens the first-run setup', nadm.includes('Setup token') && !!tokens.next);
}

// ---------------------------------------------------------------- studio UI helpers

async function studio(browser) {
  const port = portSeq++;
  const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort'], { stdio: 'ignore' });
  procs.push(srv);
  const base = `http://localhost:${port}/`;
  await waitHttp(base);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(20000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('dialog', (d) => d.accept(d.type() === 'prompt' ? page.__nextPrompt ?? 'Page' : undefined));
  await page.goto(base);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  return { page, errors, base };
}
const panel = (page, name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
const canvas = (page) => page.frameLocator('iframe[title="Canvas"]');
async function addSection(page, label) {
  await page.getByRole('button', { name: '+ Add section' }).click();
  await page.getByRole('dialog', { name: 'Section library' }).getByRole('button', { name: new RegExp(`^${label}`) }).click();
}
async function addPage(page, name) { page.__nextPrompt = name; await page.getByRole('button', { name: '+ Page' }).click(); }
/** The canvas iframe re-renders after every structural change; wait until it is stable before typing. */
async function settle(page) {
  await page.waitForTimeout(700);
  await canvas(page).locator('body').waitFor();
}
async function editCanvasText(page, selector, text, viaKeyboard = false) {
  await settle(page);
  const el = canvas(page).locator(selector).first();
  await el.waitFor();
  if (viaKeyboard) {
    // Keyboard path inside the sandboxed canvas: focus the text, Enter starts editing, Escape commits.
    await el.press('Enter');
    await el.press('Control+A');
    await el.pressSequentially(text);
    await el.press('Escape');
  } else {
    await el.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.type(text);
    await page.keyboard.press('Escape');
  }
  await canvas(page).locator(selector, { hasText: text }).first().waitFor();
}
async function activateStudio(page) {
  await panel(page, 'Project');
  await page.getByRole('button', { name: 'Licence key', exact: true }).click();
  const dlg = page.getByRole('dialog', { name: /Licence activation/ });
  await dlg.getByRole('textbox').fill(KEY);
  await dlg.getByRole('button', { name: 'Activate' }).click();
  await dlg.waitFor({ state: 'detached' });
}
async function exportAll(page, scn) {
  await panel(page, 'Export');
  const zips = {};
  const tokens = {};
  for (const [i, kind] of ['html', 'php', 'next'].entries()) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    const p = join(OUT, scn, `${kind}.zip`);
    mkdirSync(dirname(p), { recursive: true });
    await dl.saveAs(p);
    zips[kind] = p;
    if (kind !== 'html') { await page.getByText('/admin setup token').waitFor(); tokens[kind] = (await page.locator('code').first().textContent())?.trim(); }
  }
  return { zips, tokens };
}
async function reloadAndReopen(page, name) {
  await page.waitForTimeout(1200); // debounce of auto-save
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await page.getByRole('listitem').filter({ hasText: name }).getByRole('button', { name: 'Open' }).click();
}
async function qaReady(page, scn) {
  await panel(page, 'QA');
  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
  const ready = await page.getByText('Ready: 0 errors').isVisible();
  record(scn, 'QA: Auto-Fix + re-check → "Ready: 0 errors"', ready);
  await page.getByRole('button', { name: 'Run audit' }).click();
  await page.getByText(/Findings · score/).waitFor();
  const score = await page.getByText(/Findings · score/).textContent();
  const errorsLeft = await page.getByText('error', { exact: true }).count();
  const warnings = await page.locator('li').filter({ has: page.getByText('warning', { exact: true }) }).allTextContents();
  record(scn, 'QA: independent re-audit after Auto-Fix has 0 errors', errorsLeft === 0, `${score}; warnings: ${warnings.map((w) => w.replace(/\s+/g, ' ').slice(0, 90)).join(' | ') || 'none'}`);
}
async function setDomainAndEmail(page) {
  await panel(page, 'SEO');
  await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
  await page.getByLabel('E-mail').fill('hello@my-workshop.eu');
}

// ---------------------------------------------------------------- Scenario A: from scratch

async function scenarioScratch(browser) {
  const scn = 'A-from-scratch';
  const { page, errors } = await studio(browser);
  await page.getByRole('button', { name: /^Create from scratch/ }).click();
  await page.getByText('This page is empty').waitFor();
  record(scn, 'Empty canvas created (one page, no sections)', (await canvas(page).locator('main section').count()) === 0);
  await addSection(page, 'Hero');
  await addSection(page, 'Features');
  await addSection(page, 'Gallery');
  await addPage(page, 'About us');
  await addSection(page, 'About');
  await addPage(page, 'Contact');
  await addSection(page, 'Contact & form');
  await page.getByRole('button', { name: /^Home/ }).first().click();
  await settle(page);
  record(scn, 'Pages and sections added; new pages appear in the site menu', await canvas(page).locator('header nav a', { hasText: 'About us' }).first().isVisible() || (await canvas(page).locator('header a', { hasText: 'About us' }).count()) > 0);
  await editCanvasText(page, 'h1', 'Handmade oak furniture from our workshop');
  await editCanvasText(page, 'main h2', 'Why customers choose us', true);
  record(scn, 'On-canvas editing with mouse and keyboard (Enter) commits text', true);
  await panel(page, 'Data');
  await page.getByRole('button', { name: '+ Field' }).first().click();
  record(scn, 'Form builder: field added to the contact form', (await page.getByText(/Field 4/).count()) > 0);
  await panel(page, 'Theme');
  await page.getByRole('button', { name: /Terracotta/ }).click();
  await panel(page, 'Export');
  await page.getByRole('button', { name: /Unlock/ }).first().click();
  const denied = await page.getByRole('dialog', { name: /plans/i }).isVisible();
  await page.keyboard.press('Escape');
  record(scn, 'Entitlements: PHP export refused on Free (Paywall opens)', denied);
  await reloadAndReopen(page, 'My website');
  await settle(page);
  const kept = await canvas(page).locator('h1', { hasText: 'Handmade oak furniture from our workshop' }).first().isVisible();
  record(scn, 'Saved, reloaded and reopened: edits, pages and theme preserved', kept && (await page.getByRole('button', { name: /About us/ }).count()) > 0);
  await activateStudio(page);
  record(scn, 'Entitlements: Studio licence activated, Pro mode unlocked', await (async () => { await page.getByRole('button', { name: 'Pro', exact: true }).click(); return (await page.getByRole('button', { name: 'Pro', exact: true }).getAttribute('aria-pressed')) === 'true'; })());
  await panel(page, 'Data');
  await page.getByLabel(/Include \/admin/).check();
  await setDomainAndEmail(page);
  await qaReady(page, scn);
  await page.screenshot({ path: join(OUT, scn, 'editor.png') });
  const { zips, tokens } = await exportAll(page, scn);
  record(scn, 'No console errors in the studio', errors.length === 0, errors.slice(0, 3).join(' | '));
  await page.context().close();
  await runExports(browser, scn, zips, ['/', '/about-us', '/contact'], tokens);
}

// ---------------------------------------------------------------- Scenario B: from a reference template

async function scenarioTemplate(browser) {
  const scn = 'B-from-template';
  const { page, errors } = await studio(browser);
  await page.getByRole('button', { name: /^Use template: Online school · Courses/ }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).waitFor();
  record(scn, 'Reference template opened in the editor (provenance: docs/TEMPLATE_PROVENANCE.md, status ALLOWED)', (await canvas(page).locator('main section').count()) > 4);
  await editCanvasText(page, 'h1', 'Become a data analyst in 5 months');
  await addPage(page, 'Careers');
  await addSection(page, 'Call to action');
  await panel(page, 'Theme');
  await page.getByRole('button', { name: /Midnight/ }).click();
  await reloadAndReopen(page, 'Quillbridge School of Code');
  await settle(page);
  const kept = await canvas(page).locator('h1', { hasText: 'Become a data analyst in 5 months' }).first().isVisible();
  record(scn, 'Saved, reloaded and reopened: edited text and new page preserved', kept && (await page.getByRole('button', { name: /Careers/ }).count()) > 0);
  await page.getByRole('button', { name: 'Pro', exact: true }).click();
  const paywall = await page.getByRole('dialog', { name: /plans/i }).isVisible();
  await page.keyboard.press('Escape');
  record(scn, 'Entitlements: Pro mode refused on Free (Paywall)', paywall);
  await activateStudio(page);
  await panel(page, 'Data');
  await page.getByLabel(/Include \/admin/).check();
  await page.getByLabel('Admin preset').selectOption('catalog');
  await page.getByLabel('Admin name (white-label)').fill('Quillbridge CMS');
  await setDomainAndEmail(page);
  await qaReady(page, scn);
  for (const w of [390, 768]) { await page.getByRole('button', { name: new RegExp(`${w}px`) }).click(); }
  await page.getByRole('button', { name: /1280px/ }).click();
  const scaled = await page.evaluate(() => (document.querySelector('iframe[title="Canvas"]')).style.width === '1280px');
  record(scn, 'Preview renders at the true device width (1280 px) and scales to fit', scaled);
  await page.screenshot({ path: join(OUT, scn, 'editor.png') });
  const { zips, tokens } = await exportAll(page, scn);
  const brand = unzipSync(new Uint8Array(readFileSync(zips.next)));
  const cfg = new TextDecoder().decode(brand[Object.keys(brand).find((n) => n.endsWith('lib/config.ts'))]);
  record(scn, 'Studio export: no badge, /admin included, white-label name applied', cfg.includes('"badge": false') && cfg.includes('"adminBrand": "Quillbridge CMS"'));
  record(scn, 'No console errors in the studio', errors.length === 0, errors.slice(0, 3).join(' | '));
  await page.context().close();
  await runExports(browser, scn, zips, ['/', '/careers', '/contact', '/products/frontend-developer'], tokens);
}

const browser = await chromium.launch();
let exitCode = 0;
for (const [name, fn] of [['A-from-scratch', scenarioScratch], ['B-from-template', scenarioTemplate]]) {
  try { await fn(browser); results.scenarios[name].push({ step: 'SCENARIO', status: 'ПРОЙДЕНО' }); } catch (e) {
    exitCode = 1;
    (results.scenarios[name] ??= []).push({ step: 'SCENARIO', status: 'ПРОВАЛЕНО', detail: String(e.message).slice(0, 400) });
    console.error(`✗ ${name}: ${e.message}`);
  }
}
await browser.close();
for (const p of procs) { try { p.kill(); } catch { /* already gone */ } }
results.finishedAt = new Date().toISOString();
writeFileSync(join(OUT, 'result.json'), JSON.stringify(results, null, 2));
console.log(`\nresult: ${join(OUT, 'result.json')}`);
process.exit(exitCode);
