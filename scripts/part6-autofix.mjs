// Part 6.1 (UI) — a project with known SEO defects: import → QA → Auto-Fix + re-check → export →
// the fixes are in the files, the visible content is unchanged, a second Auto-Fix changes nothing.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part6-autofix.mjs <out>
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, results, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part6-autofix');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Pro через тестовый адаптер';
const G = 'QA → Auto-Fix';
const DEFECTS = resolve('docs/evidence/part6/seo-defects.site.json');
const browser = await chromium.launch();
const st = await studioServer(process.env.DIST ?? 'dist');
const uiErrors = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('pageerror', (e) => uiErrors.push(e.message));
  page.on('dialog', (d) => d.accept());
  const frame = page.frameLocator('iframe[title="Canvas"]');
  const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
  const canvasLines = async () => (await frame.locator('body').innerText()).split('\n').map((x) => x.trim()).filter((x) => x.length > 2 && !x.startsWith('⚑')).sort();
  await page.goto(st.url);
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'pro_monthly', exact: true }).click(); // Auto-Fix is a Pro feature
  await page.keyboard.press('Escape');
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: 'Import site.json', exact: true }).click()]);
  await fc.setFiles(DEFECTS);
  await frame.locator('h1').first().waitFor();
  const before = await canvasLines();

  await panel('QA');
  await page.getByRole('button', { name: 'Run audit', exact: true }).click();
  const findings = page.locator('section, div').filter({ hasText: /^Findings · score/ }).first();
  await page.getByText(/^Findings · score/).first().waitFor();
  const errorsBefore = await page.locator('span', { hasText: /^error$/ }).count();
  const rulesText = await page.locator('main, aside, div').filter({ hasText: /Broken internal link/ }).count();
  R.rec(G, 'Аудит находит заложенные дефекты (битая ссылка, длина title, контраст; предупреждения: описание, alt, перевод title)', errorsBefore >= 4 && rulesText > 0, '≥ 4 ошибок, в том числе «Broken internal link»', `ошибок: ${errorsBefore}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'audit-before.png') });
  void findings;

  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
  const ready = await page.getByText('Ready: 0 errors').isVisible();
  const rounds = await page.locator('ol li').allInnerTexts();
  R.rec(G, 'Auto-Fix + перепроверка: 0 ошибок; раунды видны', ready && rounds.length >= 2, 'Ready: 0 errors, ≥ 2 раунда', rounds.join(' / ').slice(0, 220), ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'autofix-ready.png') });
  const after = await canvasLines();
  const lost = before.filter((l) => !after.includes(l));
  R.rec(G, 'Видимое содержимое страницы не изменилось (меняются только title, описание, alt, ссылка, цвета темы)', lost.length === 0, 'все строки холста на месте', lost.slice(0, 3).join(' | ') || `${before.length} строк`, ENV);

  await panel('Export');
  const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).first().click()]);
  const zip = join(OUT, 'fixed-html.zip');
  await dl.saveAs(zip);
  unzipTo(zip, join(OUT, 'run'));
  const home = readFileSync(join(OUT, 'run', 'index.html'), 'utf8');
  const title = /<title>([^<]*)<\/title>/.exec(home)?.[1] ?? '';
  const desc = /<meta name="description" content="([^"]*)"/.exec(home)?.[1] ?? '';
  const noBroken = !home.includes('/no-such-page');
  const imgs = [...home.matchAll(/<img [^>]*>/g)].map((m) => m[0]);
  const altOk = imgs.every((i) => /alt="[^"]+"/.test(i) || /aria-hidden="true"/.test(i));
  R.rec(G, 'Исправления в экспорте HTML: title, описание ≥ 50 символов, у изображений alt, битой ссылки нет', title.length >= 10 && desc.length >= 50 && noBroken && altOk, 'все четыре', `title «${title}»; описание ${desc.length} симв.; alt: ${altOk}; битая ссылка: ${!noBroken}`, ENV);

  await panel('QA');
  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
  const rounds2 = await page.locator('ol li').allInnerTexts();
  const again = await canvasLines();
  R.rec(G, 'Повторный Auto-Fix ничего не меняет', rounds2.length === 1 && !/fixed|исправлено/i.test(rounds2[0] ?? '') && JSON.stringify(again) === JSON.stringify(after), 'один раунд без исправлений, холст тот же', rounds2.join(' / '), ENV);
  R.rec('Редактор', 'Нет ошибок JS за весь сценарий', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '), ENV);
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
