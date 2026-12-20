// Stage 4 — Universal Business Data, end to end in the browser (run after npm run build):
// a project's company data is carried into a NEW project made from another template; the source stays unchanged.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4327);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
let browser;
const EMAIL = 'halo@kopisenja.id';
const NAME = 'Kopi Senja';
const shot = async (page, name) => { if (process.env.SMOKE_SHOTS) await page.screenshot({ path: `${process.env.SMOKE_SHOTS}/${name}.png` }); };

try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then(r => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await engine.launch();
  const page = await (await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base);

  // 1. The source project: the starter skeleton with the owner's company data.
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  await page.getByRole('button', { name: 'Project', exact: true }).click();
  await page.getByRole('textbox', { name: 'Site name' }).fill(NAME);
  await page.getByRole('button', { name: 'SEO', exact: true }).click();
  await page.getByLabel('E-mail', { exact: true }).fill(EMAIL);
  const social = page.getByLabel('Social and company profiles', { exact: true });
  await social.fill('https://www.instagram.com/kopisenja\njavascript:alert(1)');
  await social.blur();
  await page.getByText('Only links starting with https:// were kept').waitFor();
  assert.equal(await social.inputValue(), 'https://www.instagram.com/kopisenja');
  await page.getByText('saved', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Projects', exact: true }).first().click();

  // 2. Another template from the catalogue, carrying the company data of that project.
  await page.getByRole('button', { name: /^All \d+ templates$/ }).click();
  const use = page.getByRole('button', { name: /^Use template: / }).first();
  await use.waitFor();
  await use.click();
  const dialog = page.locator('dialog.baddyy-workspace-dialog[open]');
  await dialog.waitFor();
  const from = dialog.getByRole('combobox', { name: 'Take from project' });
  await from.selectOption({ label: NAME });
  await shot(page, 'carry-dialog');
  await dialog.getByRole('button', { name: 'Choose Simple start' }).click();

  // 3. The new project says what moved and has the data; the source project is still there, unchanged.
  const report = page.locator('[data-transfer-report]');
  await report.waitFor({ timeout: 60000 });
  const text = await report.innerText();
  await shot(page, 'carry-report');
  assert.match(text, /Company data carried into the new project/);
  assert.match(text, /Carried over: name, e-mail, social profiles\./);
  assert.match(text, /Texts, photos and pages come from the new template\./);
  await page.getByRole('button', { name: 'SEO', exact: true }).click();
  assert.equal(await page.getByLabel('E-mail', { exact: true }).inputValue(), EMAIL);
  assert.equal(await page.getByLabel('Social and company profiles', { exact: true }).inputValue(), 'https://www.instagram.com/kopisenja');
  // The starter skeleton's demo organisation name and demo phone are not company data: not carried.
  assert.notEqual(await page.getByLabel('Organisation', { exact: true }).inputValue(), 'New site');
  assert.notEqual(await page.getByLabel('Phone', { exact: true }).inputValue(), '+1 555 010 0000');
  await page.getByRole('button', { name: 'Got it' }).click();
  assert.equal(await report.count(), 0);
  await page.getByRole('button', { name: 'Projects', exact: true }).first().click();
  const list = page.getByRole('heading', { name: /My projects/ });
  await list.waitFor();
  assert.equal(await page.getByText(NAME, { exact: true }).count() >= 2, true, 'both projects are listed');
  assert.deepEqual(errors, []);
  console.log('PASS: company data carried into a new project from another template; report shown; source project kept');
} finally {
  await browser?.close();
  server.kill();
}
