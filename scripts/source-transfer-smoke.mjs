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
  // Подтверждения (например, «QA нашёл ошибок…») показывает workspaceDialog, как в main, а не window.confirm.
  const pending = page.waitForEvent('download');
  await action();
  const approval = page.locator('.baddyy-action-dialog[open]');
  await Promise.race([pending, approval.waitFor().catch(() => {})]);
  if (await approval.isVisible()) await approval.getByRole('button', { name: 'Continue' }).click();
  const file = await pending;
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
  // Интерфейс main: дополнительные способы начать скрыты за «Other ways to start».
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  await page.getByRole('button', { name: 'Project', exact: true }).click();
  await page.evaluate(() => { window.rejectProjectWrites = true; });
  await page.getByRole('textbox', { name: 'Site name' }).fill('Unsaved recovery test');
  await page.getByRole('alert').filter({hasText:'Browser storage is full'}).waitFor();
  const recovery = await download(page, () => page.getByRole('button', { name: 'Download recovery copy' }).click());
  assert.match(recovery.name, /[.]recovery[.]json$/);
  assert.equal(JSON.parse(recovery.bytes).projectState.contentData.meta.name, 'Unsaved recovery test');
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const saveJSON = page.getByRole('button', { name: 'Save site.json' });
  const saveZIP = page.getByRole('button', { name: 'Export ZIP', exact: true });

  const unexpected = [];
  const observe = file => unexpected.push(file.suggestedFilename());
  page.on('download', observe);
  await saveZIP.click();
  await page.getByText('Export stopped.', { exact: false }).waitFor();
  await saveJSON.click();
  await page.getByRole('button', { name: 'Not saved — retry' }).waitFor();
  const saveTransfer = page.getByRole('button', { name: 'Download .baddyy.json' });
  await saveTransfer.click();
  await page.getByRole('button', { name: 'Not saved — retry' }).waitFor();
  await page.getByRole('button', { name: 'Download HTML' }).last().click();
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
  // Как в main: удаление подтверждается в диалоге, импорт — «Import project» в «Other ways to start».
  const removal = page.getByRole('dialog', { name: 'Delete project?', exact: true });
  await removal.getByRole('button', { name: 'Delete', exact: true }).click();
  await removal.waitFor({ state: 'hidden' });
  const tools = page.getByRole('button', { name: 'Other ways to start', exact: true });
  if (await tools.getAttribute('aria-expanded') === 'false') await tools.click();
  const chooser = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Import project', exact: true }).click();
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
  // A background tab runs its timers but checks for elements slowly: bring each tab to the front before acting in it,
  // or the 3.5 s "Export stopped" notice can come and go unseen (CI run #65, chromium).
  await page.bringToFront();
  await page.getByRole('button', { name: 'Save site.json' }).click();
  await page.getByText('Export stopped.', { exact: false }).waitFor();
  assert.deepEqual(unexpected, []);
  await otherTab.bringToFront();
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
  // Страницы демо выбираются в списке «Preview page», как в демо FIELD STANDARD / PRISM BEAUTY.
  const pageList = dialog.getByLabel('Preview page');
  const contact = await pageList.locator('option').evaluateAll(options => options.find(option => /^Contact/.test(option.textContent))?.value);
  assert.ok(contact);
  await pageList.selectOption(contact);
  await frame.locator('main').waitFor();
  assert.match(await dialog.locator('footer strong').textContent(), /^Contact/);
  assert.equal(await templatePage.evaluate(() => history.length), historyLength);
  await templatePage.goBack();
  await dialog.waitFor({ state: 'hidden' });
  await templatePage.waitForFunction(() => document.activeElement?.getAttribute('aria-label') === 'View demo: MERIDIAN COMMODITIES');
  assert.equal(new URL(templatePage.url()).searchParams.get('q'), 'meridian commodities');
  await templatePage.goto(base + '?view=templates&niche=events&q=SOIR%C3%89E');
  const soiree = templatePage.locator('.baddyy-template-card').filter({
    has: templatePage.getByRole('heading', {name:'SOIRÉE // ATELIER', exact:true}),
  });
  await soiree.getByRole('img', {name:'Homepage preview of SOIRÉE // ATELIER', exact:true}).evaluate(image => image.decode());
  await templatePage.goto(base + '?view=templates&niche=b2b&q=ARCLINE');
  const arcline = templatePage.locator('.baddyy-template-card').filter({
    has: templatePage.getByRole('heading', {name:/ARCLINE/i}),
  });
  await arcline.getByText('13 pages', {exact:true}).waitFor();
  await arcline.getByRole('button', {name:/View demo:/}).click();
  const arclineDemo = templatePage.getByRole('dialog', {name:/Demo: ARCLINE/i});
  const arclinePages = arclineDemo.getByLabel('Preview page');
  const arclineFrame = arclineDemo.frameLocator('iframe');
  assert.equal(await arclinePages.locator('option').count(), 13);
  await arclineFrame.locator('.view').waitFor();
  const arclineHistory = await templatePage.evaluate(() => history.length);
  await arclinePages.selectOption('products');
  await arclineFrame.getByRole('heading', {name:'Wire & cable', exact:true}).waitFor();
  await arclinePages.selectOption('tools');
  await arclineFrame.getByRole('heading', {name:'Engineering calculators', exact:true}).waitFor();
  await arclineDemo.getByRole('button', {name:'Desktop 1280', exact:true}).click();
  await arclineFrame.locator('nav.nav').getByRole('link', {name:'Catalogue', exact:true}).click();
  await arclineFrame.getByRole('heading', {name:'Wire & cable', exact:true}).waitFor();
  await arclinePages.locator('option[value="products"]:checked').waitFor({state:'attached'});
  assert.equal(await templatePage.evaluate(() => history.length), arclineHistory);
  await templatePage.goto(base + '?view=templates&niche=ecommerce&q=SPRINT');
  assert.equal(await templatePage.getByRole('searchbox', { name: 'Search' }).inputValue(), 'SPRINT');
  await templatePage.getByRole('button', {name: 'Use template: SPRINT', exact: true}).click();
  // Как в main: после выбора шаблона — окно выбора режима редактора.
  await templatePage.getByRole('button', { name: 'Choose Simple start', exact: true }).click();
  // Phone layout: the header has no Export button, the panels live in the Settings sheet.
  await templatePage.getByRole('navigation', { name: 'Editor' }).getByRole('button', { name: 'Settings', exact: true }).click();
  await templatePage.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
  const html = await download(templatePage, () => templatePage.getByRole('button', { name: 'Download HTML' }).last().click());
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
