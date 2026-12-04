// Part 5.3 — every niche through the UI: the chip shows its own three variants (distinct names,
// "Variant N of 3"); every card's demo shows all its pages (page tabs, phone width) and closes without
// creating a project; a project is created from every card (first card from the demo's button, the
// others from the card) and opens in the editor with the template's H1 and all its pages.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part5-catalog.mjs <out>
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, results, sleep, stopAll, studioServer } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part5-catalog');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1';
const NICHES = { b2b: 'B2B', saas: 'SaaS / IT', ecommerce: 'E-commerce', realestate: 'Real estate', agency: 'Agency / services', horeca: 'HoReCa', medical: 'Medical', landing: 'Landing page', education: 'Education', media: 'Media / knowledge base', events: 'Events', portfolio: 'Portfolio', linkinbio: 'Link in bio' };
const COVERAGE = JSON.parse(readFileSync(process.env.COVERAGE ?? 'docs/evidence/part5/catalogue-coverage.json', 'utf8')).rows; // COVERAGE=<file from COVERAGE_OUT> for the current catalogue
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

const browser = await chromium.launch();
const st = await studioServer('dist');
const uiErrors = [];
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  page.setDefaultTimeout(30000);
  page.on('pageerror', (e) => uiErrors.push(e.message));
  page.on('dialog', (d) => d.accept());
  const frame = page.frameLocator('iframe[title="Canvas"]');
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  // 39 projects: above the Free limit, so the test plan Studio is selected (test adapter, memory only).
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
  await page.keyboard.press('Escape');
  let created = 0;
  for (const [id, label] of Object.entries(NICHES)) {
    if (only && !only.includes(id)) continue;
    const G = `Ниша: ${label}`;
    const tpls = COVERAGE.filter((r) => r.category === id);
    const chip = () => page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: new RegExp(`^${esc(label)} \\d`) }).click();
    await chip();
    await sleep(300);
    const cards = page.locator('#templates li');
    const names = (await cards.locator('[aria-label^="Use template:"]').evaluateAll((els) => els.map((e) => e.getAttribute('aria-label').replace('Use template: ', ''))));
    const N = tpls.length; // 3, or 6 after the catalogue x2 expansion
    const variants = await cards.getByText(/^Variant \d+ of \d+$/).allTextContents();
    R.rec(G, `Подбор вариантов: ${N} карточек ниши, разные названия, «Variant k of ${N}»`, names.length === N && new Set(names).size === N && variants.join() === tpls.map((_, i) => `Variant ${i + 1} of ${N}`).join() && names.every((n) => tpls.some((t) => t.name === n)), `${N} разных шаблонов ниши`, names.join(' | '), ENV);
    for (const [k, name] of names.entries()) {
      const tpl = tpls.find((t) => t.name === name);
      // ---- demo
      if ((await page.getByRole('heading', { name: 'webstudio Baddyy' }).count()) === 0) { await page.getByRole('button', { name: 'Projects', exact: true }).click(); await chip(); }
      await page.locator('#templates li').nth(k).getByRole('button', { name: 'View demo', exact: true }).click();
      const dlg = page.getByRole('dialog', { name: `Demo: ${name}` });
      await dlg.waitFor();
      const demoFrame = dlg.frameLocator('iframe');
      await demoFrame.locator('h1').first().waitFor();
      const h1 = (await demoFrame.locator('h1').first().textContent())?.trim() ?? '';
      const tabs = dlg.getByRole('group', { name: 'Demo page' }).getByRole('button');
      const tabCount = await tabs.count();
      let pagesOk = true;
      for (let i = 1; i < tabCount; i++) {
        await tabs.nth(i).click();
        await sleep(250);
        if ((await demoFrame.locator('h1').count()) !== 1) pagesOk = false;
      }
      await tabs.nth(0).click();
      await dlg.getByRole('group', { name: 'Width' }).getByRole('button', { name: 'Phone' }).click();
      await sleep(300);
      const phone = await dlg.locator('iframe').evaluate((f) => f.getBoundingClientRect().width > 0 && f.style.width === '390px');
      if (k === 0) await page.screenshot({ path: join(OUT, 'shots', `${id}-demo.png`) });
      R.rec(G, `«${name}»: демо показывает все страницы (${tpl?.pages}), на каждой один H1; ширина телефона 390`, tabCount === tpl?.pages && pagesOk && phone, `${tpl?.pages} вкладок, по одному H1, 390 px`, `${tabCount} вкладок; H1 «${h1}»; телефон: ${phone}`, ENV);
      // ---- create the project (first card: from the demo's own button)
      if (k === 0) await dlg.getByRole('button', { name: 'Use template', exact: true }).click();
      else {
        await dlg.getByRole('button', { name: 'Close', exact: true }).last().click();
        await page.locator('#templates li').nth(k).getByRole('button', { name: `Use template: ${name}`, exact: true }).click();
      }
      await frame.locator('h1').first().waitFor();
      const edH1 = (await frame.locator('h1').first().textContent())?.trim() ?? '';
      const pageButtons = await page.getByRole('button', { name: /\/[a-z0-9-]+$/ }).count();
      R.rec(G, `«${name}»: проект создан ${k === 0 ? 'из демо' : 'из карточки'}; в редакторе H1 шаблона и все страницы`, edH1 === h1 && pageButtons === tpl.pages - 1, `H1 «${h1}», страниц ${tpl.pages}`, `H1 «${edH1}», страниц ${pageButtons + 1}`, ENV);
      if (k === 0) await page.screenshot({ path: join(OUT, 'shots', `${id}-editor.png`) });
      created++;
      await page.getByRole('button', { name: 'Projects', exact: true }).click();
      await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
      await chip();
    }
    R.save();
  }
  const listed = await page.getByRole('button', { name: 'Open', exact: true }).count();
  R.rec('Итог', `Создано проектов из карточек: ${created}; все в списке «Мои проекты»`, listed >= created && created > 0, `${created}`, `в списке: ${listed}`, ENV);
  R.rec('Редактор', 'Нет ошибок JS за весь сценарий', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '), ENV);
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); await browser.close();
}
const failed = R.steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
