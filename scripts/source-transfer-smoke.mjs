// Run after npm run build. Playwright must be available via NODE_PATH or locally.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4319);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
let browser;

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
  assert.deepEqual(unexpected, []);
  page.off('download', observe);

  await page.evaluate(() => { window.rejectProjectWrites = false; });
  const json = await download(page, () => saveJSON.click());
  const original = JSON.parse(json.bytes);
  assert.ok(original.pages.length);
  const zip = await download(page, () => saveZIP.click());
  assert.equal(zip.bytes.readUInt32LE(), 0x04034b50);

  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.getByRole('heading', { name: 'My projects', exact: false }).waitFor();
  await page.getByRole('button', { name: 'Delete', exact: true }).click();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Import site.json or ZIP' }).click();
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
  console.log('PASS: storage failure blocks ZIP and JSON, retry downloads both, ZIP import restores pages, and a stale tab cannot overwrite the saved project');
} finally {
  await browser?.close();
  server.kill();
}
