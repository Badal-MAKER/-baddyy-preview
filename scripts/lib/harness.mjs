// Shared test harness for the release scenarios: results, studio server, exported-site runners.
import { execSync, spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { cpSync, existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve } from 'node:path';
import { deflateSync } from 'node:zlib';
import { unzipSync } from 'fflate';

const require = createRequire(import.meta.url);
export const { chromium, devices } = require('/opt/node-tools/node_modules/playwright');
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
export const procs = [];
let portSeq = 6100 + Math.floor(Math.random() * 600);
/** Ports browsers and fetch refuse (WHATWG "bad ports") inside the range used here — skipped (found 29.11.2026: 6665 failed). */
const BAD_PORTS = new Set([6566, 6665, 6666, 6667, 6668, 6669, 6679, 6697]);
export const nextPort = () => { while (BAD_PORTS.has(portSeq)) portSeq++; return portSeq++; };

export function results(out) {
  const steps = [];
  return {
    steps,
    rec(group, name, ok, expected, actual = '', env = '') {
      steps.push({ group, step: name, status: ok ? 'ПРОЙДЕНО' : 'ПРОВАЛЕНО', expected, actual: String(actual), env });
      console.log(`${ok ? '✓' : '✗'} [${group}] ${name}${actual ? ` — ${String(actual).slice(0, 220)}` : ''}`);
      return ok;
    },
    save() { writeFileSync(join(out, 'result.json'), JSON.stringify({ finishedAt: new Date().toISOString(), steps }, null, 2)); },
  };
}

export async function waitHttp(url, tries = 200) { for (let i = 0; i < tries; i++) { try { await fetch(url); return; } catch { await sleep(200); } } throw new Error(`no server at ${url}`); }
export async function waitDown(url) { for (let i = 0; i < 100; i++) { try { await fetch(url); await sleep(200); } catch { return; } } throw new Error(`still up: ${url}`); }

/** `vite preview` of a built folder. */
export async function studioServer(outDir = 'dist') {
  const port = nextPort();
  const p = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort', '--outDir', outDir], { stdio: 'ignore' });
  procs.push(p);
  const url = `http://localhost:${port}/`;
  await waitHttp(url);
  return { url, stop: () => p.kill() };
}

export function png(w, h) {
  const raw = Buffer.alloc((w * 3 + 1) * h);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * (w * 3 + 1) + 1 + x * 3; raw[o] = 200 - (x * 120) / w; raw[o + 1] = 80 + (y * 100) / h; raw[o + 2] = 60; }
  const table = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; table[n] = c >>> 0; }
  const crc = (b) => { let r = 0xffffffff; for (const x of b) r = table[(r ^ x) & 0xff] ^ (r >>> 8); return (r ^ 0xffffffff) >>> 0; };
  const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

export function unzipTo(zipPath, dir) {
  const files = unzipSync(new Uint8Array(readFileSync(zipPath)));
  for (const [name, data] of Object.entries(files)) {
    const rel = name.split('/').slice(1).join('/');
    if (!rel || name.endsWith('/')) continue;
    mkdirSync(dirname(join(dir, rel)), { recursive: true });
    writeFileSync(join(dir, rel), data);
  }
  return Object.keys(files).length;
}

export function staticServer(dir) {
  const port = nextPort();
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

export const PHP_ROUTER = `<?php
// Test-only stand-in for Apache mod_rewrite (.htaccess) under the PHP built-in server.
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(data|inc)(/|$)~', $p)) { http_response_code(403); exit; }
if ($p === '/sitemap.xml') { require __DIR__ . '/sitemap.php'; exit; }
if (preg_match('~^/(?:([a-z]{2})/)?([a-z0-9-]+)/([a-z0-9-]+)/?$~', $p, $m) && is_file(__DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php')) { $_GET['slug'] = $m[3]; require __DIR__ . ($m[1] ? '/' . $m[1] : '') . '/' . $m[2] . '/item.php'; exit; }
return false;`;

export async function runPhp(dir) {
  writeFileSync(join(dir, 'router.php'), PHP_ROUTER);
  const port = nextPort();
  const p = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', dir, join(dir, 'router.php')], { stdio: 'ignore' });
  procs.push(p);
  const url = `http://127.0.0.1:${port}`;
  await waitHttp(url + '/');
  return url;
}

export async function runNext(dir, log) {
  const cache = resolve('.e2e/next/node_modules');
  let how = 'npm install';
  if (existsSync(join(cache, 'next/package.json'))) { cpSync(cache, join(dir, 'node_modules'), { recursive: true, verbatimSymlinks: true }); how = 'node_modules из кэша прошлой npm install тех же версий'; }
  else execSync('npm install --no-audit --no-fund --loglevel=error', { cwd: dir, stdio: 'inherit', timeout: 900_000 });
  try { execSync('npx next build', { cwd: dir, stdio: 'pipe', timeout: 900_000, env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' } }); } catch (e) { writeFileSync(log, String(e.stdout ?? '') + String(e.stderr ?? '')); return { ok: false, how }; }
  const port = nextPort();
  const p = spawn('npx', ['next', 'start', '-p', String(port), '-H', '127.0.0.1'], { cwd: dir, stdio: 'ignore', detached: true, env: { ...process.env, NODE_ENV: 'production', WB_INSECURE_COOKIES: '1' } });
  procs.push({ kill: () => { try { process.kill(-p.pid, 'SIGTERM'); } catch { /* gone */ } } });
  const url = `http://127.0.0.1:${port}`;
  await waitHttp(url + '/');
  return { ok: existsSync(join(dir, '.next/BUILD_ID')), how, url };
}

/** Exported site at three widths: direct load of every path, 200, styles, images, one H1, no overflow, menu. */
export async function checkSite(browser, base, paths, { slash, shots, label, expect = {} }) {
  const issues = [];
  const hosts = new Set();
  for (const width of [390, 768, 1280]) {
    const ctx = await browser.newContext({ viewport: { width, height: 900 } });
    const page = await ctx.newPage();
    page.on('request', (r) => { try { hosts.add(new URL(r.url()).host); } catch { /* data: */ } });
    page.on('response', (r) => { if (r.status() >= 400 && !r.url().includes('favicon')) issues.push(`${width}px ${r.status()} ${r.url()}`); });
    page.on('pageerror', (e) => issues.push(`${width}px JS ${e.message}`));
    for (const p of paths) {
      const url = base + (p === '/' ? '/' : slash ? `${p}/` : p);
      const r = await page.goto(url);
      if (!r || r.status() !== 200) issues.push(`${width}px ${r?.status()} ${url}`);
      const m = await page.evaluate(() => ({
        overflow: document.documentElement.scrollWidth > innerWidth + 1,
        h1: document.querySelectorAll('h1').length,
        styled: [...document.styleSheets].some((s) => { try { return s.cssRules.length > 50; } catch { return false; } }),
        srcs: [...new Set([...document.images].map((i) => i.currentSrc || i.src))],
        menu: document.querySelectorAll('header nav a').length,
        hasHeader: !!document.querySelector('header'),
        footerNav: [...document.querySelectorAll('footer nav a')].map((a) => a.getAttribute('href')),
        body: document.body.innerText,
      }));
      m.broken = await page.evaluate(async (srcs) => (await Promise.all(srcs.map(async (u) => { if (u.startsWith('data:')) return null; try { const r = await fetch(u); return r.ok && (r.headers.get('content-type') ?? '').startsWith('image/') ? null : u; } catch { return u; } }))).filter(Boolean), m.srcs);
      if (m.overflow) issues.push(`${width}px overflow ${p}`);
      if (m.h1 !== 1) issues.push(`${width}px h1=${m.h1} ${p}`);
      if (!m.styled) issues.push(`${width}px unstyled ${p}`);
      if (m.broken.length) issues.push(`${width}px broken images ${p}: ${m.broken.join(',')}`);
      // Sites without a header by design (link in bio) navigate through the footer: it must lead home and on.
      // A one-page site (e.g. a plain link-in-bio) has nothing to navigate to: the menu rule applies from two pages up.
      if (paths.length > 1 && (m.hasHeader ? m.menu < 3 : m.footerNav.length < 2 || !m.footerNav.some((h) => /^\/(\?|#|$)/.test(h ?? '')))) issues.push(`${width}px menu links ${m.hasHeader ? m.menu : `footer ${m.footerNav.length}`} ${p}`);
      for (const t of expect[p] ?? []) if (!m.body.includes(t)) issues.push(`${width}px missing text "${t}" on ${p}`);
      if (shots) await page.screenshot({ path: join(shots, `${label}-${p === '/' ? 'home' : p.slice(1).replace(/\//g, '_')}-${width}.png`) });
    }
    await ctx.close();
  }
  return { issues, hosts: [...hosts] };
}

/** Fill every visible required field of the first lead form with plausible test data and submit it. */
export async function submitForm(page) {
  const form = page.locator('form[data-wb-form]').first();
  for (const el of await form.locator('input:not([type=hidden]):not([name=website]), textarea, select').all()) {
    const type = (await el.getAttribute('type')) ?? (await el.evaluate((n) => n.tagName.toLowerCase()));
    const name = (await el.getAttribute('name')) ?? '';
    if (type === 'checkbox') { await el.check(); continue; }
    if (type === 'radio') continue;
    if (type === 'select') { const o = await el.locator('option').nth(1).getAttribute('value').catch(() => null); if (o) await el.selectOption(o); continue; }
    await el.fill(type === 'email' ? 'visitor@example.org' : type === 'tel' ? '+10000000000' : name === 'message' ? 'Part 3 scenario message' : `Test ${name}`);
  }
  await sleep(3500); // time trap: humans need > 3 s
  await form.locator('[type="submit"]').first().click();
  await form.locator('.wb-form-status').filter({ hasText: /Thank|Спасибо|Could not|Не удалось/ }).first().waitFor({ timeout: 20000 });
  return (await form.locator('.wb-form-status').first().textContent())?.trim() ?? '';
}

export function stopAll() { for (const p of procs) { try { p.kill(); } catch { /* already stopped */ } } }
