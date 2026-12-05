#!/usr/bin/env node
/**
 * Builds the public HTML export example from the PRISM BEAUTY template, exactly as a user gets it on Free:
 * catalogue → "Use template" → Simple start → Export → Export ZIP.
 *
 *   npm run build && node scripts/build-prism-example.mjs
 *
 * Writes
 *   public/examples/baddyy-prism-beauty.zip   the downloaded archive, unchanged;
 *   public/examples/prism-beauty-html/        the archive's site files (what its README says to upload),
 *                                             with root-relative addresses moved under this folder so the
 *                                             example also runs on the Baddyy site itself.
 * Then crawls every page of the online copy: each local link and resource must exist, no page may throw.
 * Playwright is taken from the local or global node_modules.
 */
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, rmSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { unzipSync } from 'fflate';

const root = resolve(import.meta.dirname, '..');
const examples = join(root, 'public/examples');
const zipPath = join(examples, 'baddyy-prism-beauty.zip');
const base = '/examples/prism-beauty-html/';
const site = join(root, 'public', base);
const require = createRequire(import.meta.url);
let playwright;
try { playwright = require('playwright'); }
catch { playwright = require(join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright')); }

const port = 4300 + Math.floor(Math.random() * 500);
const preview = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'],
  { cwd: root, stdio: ['ignore', 'pipe', 'inherit'] });
const browser = await playwright.chromium.launch();
try {
  for (let i = 0; ; i++) {
    try { if ((await fetch(`http://127.0.0.1:${port}/`)).ok) break; } catch { /* starting */ }
    if (i > 100) throw new Error('vite preview did not start');
    await new Promise((done) => setTimeout(done, 200));
  }
  const context = await browser.newContext({ acceptDownloads: true, locale: 'en-US', viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  await page.goto(`http://127.0.0.1:${port}/?view=templates&niche=ecommerce&q=PRISM`);
  await page.getByRole('button', { name: 'Use template: PRISM BEAUTY', exact: true }).click();
  await page.getByRole('button', { name: 'Choose Simple start', exact: true }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const pending = page.waitForEvent('download', { timeout: 120000 });
  await page.getByRole('button', { name: 'Export ZIP', exact: true }).click();
  // The editor asks before exporting while its QA audit reports findings; the example is exported as is.
  const approval = page.locator('.baddyy-action-dialog[open]');
  await Promise.race([pending, approval.waitFor({ timeout: 15000 }).catch(() => {})]);
  if (await approval.isVisible()) await approval.getByRole('button', { name: 'Continue' }).click();
  const download = await pending;
  mkdirSync(examples, { recursive: true });
  await download.saveAs(zipPath);
  console.log(`Exported ${download.suggestedFilename()} → public/examples/baddyy-prism-beauty.zip (${statSync(zipPath).size} bytes)`);

  rmSync(site, { recursive: true, force: true });
  const files = unzipSync(readFileSync(zipPath));
  let pages = 0;
  for (const [name, bytes] of Object.entries(files)) {
    if (name.endsWith('/')) continue;
    const path = name.split('/').slice(1).join('/');
    // Only the files the archive's README says to upload; .htaccess is Apache-only.
    if (/^(src\/|package\.json$|README\.md$|\.htaccess$)/.test(path)) continue;
    let body = bytes;
    if (extname(path) === '.html') {
      pages += path.endsWith('index.html') ? 1 : 0;
      // Root-relative addresses ("/", "/finder/", "/assets/…") in attributes and inline data point at the domain root.
      body = Buffer.from(Buffer.from(bytes).toString('utf8').replace(/(href=")\/(?=")|(["'(])\/(?=[a-z0-9])/gi, (_, home, quote) => (home || quote) + base));
    }
    const target = join(site, path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, body);
  }
  console.log(`Online copy: public${base} (${pages} pages)`);

  // Crawl the online copy as GitHub Pages serves it.
  const publicDir = join(root, 'public');
  const server = createServer((request, response) => {
    let path = decodeURIComponent(new URL(request.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = resolve(publicDir, '.' + path);
    if (!file.startsWith(publicDir + sep) || !existsSync(file) || statSync(file).isDirectory()) return response.writeHead(404).end();
    const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml', '.txt': 'text/plain' };
    response.writeHead(200, { 'Content-Type': types[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  const crawler = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const queue = [base, base + 'ru/'];
  const seen = new Set(queue);
  const problems = [];
  while (queue.length) {
    const path = queue.shift();
    const tab = await crawler.newPage();
    tab.on('pageerror', (error) => problems.push(`${path}: ${error.message}`));
    tab.on('response', (reply) => { if (reply.status() >= 400 && reply.url().startsWith(origin)) problems.push(`${path}: ${reply.status()} ${reply.url().slice(origin.length)}`); });
    const reply = await tab.goto(origin + path, { waitUntil: 'load' });
    if (!reply?.ok()) problems.push(`${path}: ${reply?.status()}`);
    for (const href of await tab.locator('a[href]').evaluateAll((links) => links.map((link) => link.href))) {
      const url = new URL(href);
      if (url.origin !== origin) continue;
      if (!url.pathname.startsWith(base)) { problems.push(`${path}: link outside the example ${url.pathname}`); continue; }
      if (!seen.has(url.pathname)) { seen.add(url.pathname); queue.push(url.pathname); }
    }
    await tab.close();
  }
  server.close();
  if (problems.length) throw new Error('Online copy has problems:\n' + [...new Set(problems)].join('\n'));
  console.log(`Crawled ${seen.size} pages of the online copy: links, resources and scripts OK`);
} finally {
  await browser.close();
  preview.kill();
}
