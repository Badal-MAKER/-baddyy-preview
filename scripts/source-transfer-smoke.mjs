// Run after npm run build. Playwright must be available via NODE_PATH or locally.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { verifyShop } from './lib/verify-sprint.mjs';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4319);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
let browser;
let scratch;

async function download(page, action) {
  const [file] = await Promise.all([page.waitForEvent('download'), action()]);
  return { name: file.suggestedFilename(), bytes: await readFile(await file.path()) };
}

try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then(r => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await engine.launch();
  const context = await browser.newContext({ locale: 'en-US', acceptDownloads: true });
  await context.addInitScript(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (value, key) {
      if (window.rejectProjectWrites && typeof key === 'string' && key.startsWith('project-')) {
        throw new DOMException('Test write refused', 'QuotaExceededError');
      }
      return put.call(this, value, key);
    };
  });
  const page = await context.newPage();
  page.on('dialog', dialog => void dialog.accept());
  await page.goto(base);
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const saveJSON = page.getByRole('button', { name: 'Save site.json' });
  const saveZIP = page.getByRole('button', { name: 'Export ZIP', exact: true });

  const unexpected = [];
  const observe = file => unexpected.push(file.suggestedFilename());
  page.on('download', observe);
  await page.evaluate(() => { window.rejectProjectWrites = true; });
  await saveZIP.click();
  await page.getByText('Export stopped.', { exact: false }).waitFor();
  await saveJSON.click();
  await page.getByRole('button', { name: 'Not saved — retry' }).waitFor();
  const saveTransfer = page.getByRole('button', { name: 'Download .baddyy.json' });
  await saveTransfer.click();
  await page.getByRole('button', { name: 'Not saved — retry' }).waitFor();
  await page.getByRole('button', { name: 'Download HTML' }).click();
  await page.getByRole('button', { name: 'Not saved — retry' }).waitFor();
  assert.deepEqual(unexpected, []);
  page.off('download', observe);

  await page.evaluate(() => { window.rejectProjectWrites = false; });
  const json = await download(page, () => saveJSON.click());
  const original = JSON.parse(json.bytes);
  const transfer = await download(page, () => saveTransfer.click());
  assert.match(transfer.name, /[.]baddyy[.]json$/);
  assert.deepEqual(JSON.parse(transfer.bytes).snapshots.main.data.pages, original.pages);
  assert.ok(original.pages.length);
  const zip = await download(page, () => saveZIP.click());
  assert.equal(zip.bytes.readUInt32LE(), 0x04034b50);

  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.getByRole('heading', { name: 'My projects', exact: false }).waitFor();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Import site.json, ZIP, or .baddyy.json' }).click();
  await (await chooser).setFiles({ name: zip.name, mimeType: 'application/zip', buffer: zip.bytes });
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const imported = await download(page, () => page.getByRole('button', { name: 'Save site.json' }).click());
  const copy = JSON.parse(imported.bytes);
  assert.notEqual(copy.id, original.id);
  assert.deepEqual(copy.pages, original.pages);
  const otherTab = await context.newPage();
  await otherTab.goto(base);
  await otherTab.getByRole('button', { name: 'Open', exact: true }).click();
  await otherTab.getByRole('button', { name: 'Project', exact: true }).click();
  await otherTab.getByRole('textbox', { name: 'Site name' }).fill('Saved in the second tab');
  await otherTab.getByText('saved', { exact: true }).waitFor();
  page.on('download', observe);
  await page.getByRole('button', { name: 'Save site.json' }).click();
  await page.getByText('Export stopped.', { exact: false }).waitFor();
  assert.deepEqual(unexpected, []);
  await otherTab.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const newest = await download(otherTab, () => otherTab.getByRole('button', { name: 'Save site.json' }).click());
  assert.equal(JSON.parse(newest.bytes).meta.name, 'Saved in the second tab');
  const templateContext = await browser.newContext({ locale: 'en-US', viewport: { width: 390, height: 844 }, acceptDownloads: true });
  const templatePage = await templateContext.newPage();
  await templatePage.goto(base + '?view=templates&niche=b2b&q=meridian%20commodities');
  const example = templatePage.getByRole('button', { name: 'View demo: MERIDIAN COMMODITIES', exact: true });
  await example.click();
  const dialog = templatePage.getByRole('dialog', { name: 'Demo: MERIDIAN COMMODITIES' });
  await dialog.waitFor();
  assert.equal(new URL(templatePage.url()).searchParams.get('demo'), 'template:b2b-meridian-commodities');
  const frame = dialog.frameLocator('iframe');
  await frame.locator('main').waitFor();
  const historyLength = await templatePage.evaluate(() => history.length);
  await dialog.getByRole('button', { name: '/contact', exact: true }).click();
  await frame.locator('main').waitFor();
  assert.equal(await templatePage.evaluate(() => history.length), historyLength);
  await templatePage.goBack();
  await dialog.waitFor({ state: 'hidden' });
  await templatePage.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'View demo: MERIDIAN COMMODITIES');
  assert.equal(new URL(templatePage.url()).searchParams.get('q'), 'meridian commodities');
  await templatePage.goto(base + '?view=templates&niche=ecommerce&q=SPRINT');
  assert.equal(await templatePage.getByRole('searchbox', { name: 'Search' }).inputValue(), 'SPRINT');
  await templatePage.getByRole('button', {name: 'Use template: SPRINT', exact: true}).click();
  await templatePage.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const html = await download(templatePage, () => templatePage.getByRole('button', { name: 'Download HTML' }).click());
  assert.equal(html.name, 'SPRINT.html');
  assert.match(html.bytes.toString('utf8'), /^<!doctype html>/);
  scratch = await mkdtemp(join(tmpdir(), 'source-sprint-'));
  const location = join(scratch, html.name);
  await writeFile(location, html.bytes);
  const exported = await templateContext.newPage();
  const failures = [];
  const onlineRequests = [];
  exported.on('pageerror', error => failures.push(error.message));
  exported.on('request', request => {
    if (/^https?:/.test(request.url())) onlineRequests.push(request.url());
  });
  await exported.route(/^https?:/, route => route.abort());
  await exported.goto(pathToFileURL(location).href);
  const shop = await exported.locator('iframe[title="Website"]').count()
    ? exported.frameLocator('iframe[title="Website"]') : exported;
  await verifyShop(shop);
  assert.deepEqual(onlineRequests, []);
  assert.deepEqual(failures, []);
  console.log('PASS: SPRINT downloaded through the editor and opened from file:// with working checkout');
  console.log('PASS: storage failure blocks ZIP and JSON, retry downloads both, ZIP import restores pages, and a stale tab cannot overwrite the saved project');
} finally {
  await browser?.close();
  server.kill();
  if (scratch) await rm(scratch, { recursive: true, force: true });
}
