// Part 4.2 — demo data through the UI: label in the template demo and on the canvas, marker in
// Structure, QA warning, "These are my data" clears one section, the HTML export never shows labels.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part4-demo.mjs <out>
import { mkdirSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, results, sleep, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part4-demo');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер';
const G = 'Демоданные';
const browser = await chromium.launch();
const st = await studioServer('dist');
const uiErrors = [];
try {
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true })).newPage();
  page.setDefaultTimeout(30000);
  page.on('pageerror', (e) => uiErrors.push(e.message));
  page.on('dialog', (d) => d.accept());
  const frame = page.frameLocator('iframe[title="Canvas"]');
  await page.goto(st.url);
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: /^View demo: SaaS · Product/ }).first().click();
  const demo = page.frameLocator('iframe[title="Template demo"]');
  await demo.locator('.wb-demo-label').first().waitFor();
  const demoLabels = await demo.locator('.wb-demo-label').allInnerTexts();
  R.rec(G, 'Демо шаблона в каталоге: вымышленные цифры, отзывы и клиенты подписаны', demoLabels.length === 3, '3 метки (логотипы, цифры, отзывы)', demoLabels.join(' | '), ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'catalogue-demo.png') });
  await page.keyboard.press('Escape');

  await page.getByRole('button', { name: /^Use template: SaaS · Product/ }).click();
  await frame.locator('.wb-demo-label').first().waitFor();
  const canvasLabels = await frame.locator('.wb-demo-label').count();
  const marked = await page.getByRole('button', { name: /⚑ demo/ }).count();
  R.rec(G, 'Холст: метки видны; в «Структуре» секции помечены «⚑ demo»', canvasLabels === 3 && marked === 3, '3 метки, 3 пометки', `метки: ${canvasLabels}; пометки: ${marked}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'canvas-labels.png') });

  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'QA', exact: true }).click();
  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
  const qaWarn = await page.getByText(/Demo (figures|reviews|client names) in section/).count();
  R.rec(G, 'QA: предупреждение по каждой демо-секции (не ошибка, экспорт не блокирует)', qaWarn === 3, '3 предупреждения demo-content', String(qaWarn), ENV);

  await page.getByRole('button', { name: /⚑ demo/ }).filter({ hasText: 'Stats' }).click();
  const note = page.getByRole('note', { name: 'Demo data' });
  await note.waitFor();
  await page.screenshot({ path: join(OUT, 'shots', 'inspector-note.png') });
  await note.getByRole('button', { name: 'These are my data' }).click();
  await sleep(600);
  const left = await frame.locator('.wb-demo-label').count();
  const leftMarked = await page.getByRole('button', { name: /⚑ demo/ }).count();
  R.rec(G, '«Это мои данные» снимает пометку только с выбранной секции', left === 2 && leftMarked === 2, '2 метки и 2 пометки', `метки: ${left}; пометки: ${leftMarked}`, ENV);

  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
  const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export ZIP' }).first().click()]);
  const zip = join(OUT, 'sprintvale-html.zip');
  await dl.saveAs(zip);
  const dir = join(OUT, 'run');
  unzipTo(zip, dir);
  const html = readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => readFileSync(join(dir, String(f)), 'utf8'));
  const leak = html.filter((h) => h.includes('wb-demo-label') || h.includes('Demo figures')).length;
  R.rec(G, 'HTML-экспорт: меток демоданных нет', leak === 0 && html.length > 3, '0 файлов с меткой', `${leak} из ${html.length}`, ENV);
  R.rec('Редактор', 'Нет ошибок JS за весь сценарий', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '), ENV);
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally { R.save(); stopAll(); await browser.close(); }
const failed = R.steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
