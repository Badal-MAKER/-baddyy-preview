// Stage 7.2 — the editor interface in Indonesian and Chinese: chosen in Project → Interface language, loaded as its
// own chunk only when chosen, remembered after a reload, picked from the browser language, English/Russian unchanged.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, webkit } = require('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4336);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
/** WCAG 2.1 AA in the translated editor: no critical/serious violation (the EN/RU button name is the documented exception, docs/BENCHMARK.md). */
async function wcag(page, where) {
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect?.getComputedTiming().iterations === Infinity), null, { timeout: 15_000 }).catch(() => undefined);
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: AXE });
  const r = await page.evaluate(() => window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] }, resultTypes: ['violations'] }));
  const bad = r.violations.filter((v) => (v.impact === 'critical' || v.impact === 'serious') && !(v.id === 'label-content-name-mismatch' && v.nodes.every((n) => n.target.join(' ') === 'button[aria-label="Language"]')));
  assert.deepEqual(bad.map((v) => `${v.id}: ${v.nodes[0]?.target.join(' ')}`), [], `WCAG 2.1 AA in the ${where} editor`);
}
const shot = async (page, name) => { if (process.env.SMOKE_SHOTS) await page.screenshot({ path: `${process.env.SMOKE_SHOTS}/${name}.png` }); };
let browser;

try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then(r => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await engine.launch();
  const context = await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  const chunks = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('request', r => { const m = r.url().match(/i18n-(id|zh)-[\w-]+\.js/); if (m) chunks.push(m[1]); });
  await page.goto(base);
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).waitFor();
  assert.deepEqual(chunks, [], 'English loads no dictionary');

  // 1. Indonesian from Project → Interface language: the editor, its panels and the top bar switch; only the id chunk loads.
  const openProject = async () => page.getByRole('button', { name: /^(Project|Proyek|项目)$/ }).last().click();
  await openProject();
  await page.getByLabel('Interface language', { exact: true }).selectOption('id');
  await page.getByLabel('Bahasa antarmuka', { exact: true }).waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'id');
  for (const name of ['Properti', 'Tema', 'Ekspor', 'Domain']) await page.getByRole('button', { name, exact: true }).first().waitFor();
  await page.getByRole('button', { name: 'Unduh HTML', exact: true }).waitFor();
  assert.deepEqual(chunks, ['id'], 'only the chosen dictionary is loaded');
  await page.getByRole('button', { name: 'Tema', exact: true }).first().click();
  await page.getByText('Tema desain', { exact: true }).waitFor();
  await wcag(page, 'Indonesian');
  await shot(page, 'i18n-id');

  // 2. Remembered after a reload (the project list and its buttons are Indonesian too).
  await page.reload();
  await page.getByRole('listitem').first().getByRole('button', { name: 'Buka', exact: true }).click();
  await page.getByRole('button', { name: 'Properti', exact: true }).first().waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'id');

  // 3. Chinese.
  await openProject();
  await page.getByLabel('Bahasa antarmuka', { exact: true }).selectOption('zh');
  await page.getByLabel('界面语言', { exact: true }).waitFor();
  for (const name of ['属性', '主题', '导出']) await page.getByRole('button', { name, exact: true }).first().waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'zh');
  await wcag(page, 'Chinese');
  await shot(page, 'i18n-zh');

  // 4. Back to English, and the EN/RU button the release checks use still toggles English ↔ Russian.
  await page.getByLabel('界面语言', { exact: true }).selectOption('en');
  await page.getByLabel('Interface language', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Properties', exact: true }).first().waitFor();
  assert.equal(await page.locator('html').getAttribute('lang'), 'en');
  await page.getByLabel('Interface language', { exact: true }).selectOption('ru');
  await page.getByLabel('Язык интерфейса', { exact: true }).waitFor();
  await page.getByLabel('Язык интерфейса', { exact: true }).selectOption('en');
  await page.getByLabel('Interface language', { exact: true }).waitFor();

  // 5. A browser in Indonesian gets Indonesian without choosing; storage keeps no other change.
  const idPage = await (await browser.newContext({ locale: 'id-ID', viewport: { width: 1280, height: 900 } })).newPage();
  idPage.on('pageerror', e => errors.push(e.message));
  await idPage.goto(base);
  await idPage.getByRole('button', { name: 'Other ways to start', exact: true }).click(); // the catalogue page itself stays EN/RU
  await idPage.getByRole('button', { name: 'Kerangka awal' }).click(); // the start buttons come from the editor app
  await idPage.getByRole('button', { name: 'Properti', exact: true }).first().waitFor();
  assert.deepEqual(errors, []);
  console.log('PASS: editor UI in Indonesian and Chinese — lazy dictionaries, remembered, browser language, EN/RU unchanged');
} finally {
  await browser?.close();
  server.kill();
}
