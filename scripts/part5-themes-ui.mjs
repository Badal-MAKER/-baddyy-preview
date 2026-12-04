// Part 5.5 (UI) — every theme and every layout switched in the editor on a real template, then save,
// reload, reopen and export: texts, links, images and form fields are the same as before the switching.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part5-themes-ui.mjs <out>
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, results, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part5-themes-ui');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер';
const TEMPLATE = 'Agency · Performance marketing';
const G = 'Темы и раскладки (UI)';

/** Facts of an unpacked HTML export: per page — text lines, link targets, images, form fields. */
function exportFacts(dir) {
  const out = {};
  const walk = (d, rel) => {
    for (const f of readdirSync(d)) {
      const p = join(d, f);
      if (statSync(p).isDirectory()) { if (!['assets'].includes(f)) walk(p, `${rel}${f}/`); continue; }
      if (f !== 'index.html') continue;
      const html = readFileSync(p, 'utf8').replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
      const main = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
      out[`/${rel}`] = {
        lines: [...new Set(main.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, '\n').split('\n').map((x) => x.trim()).filter((x) => x.length > 3))],
        links: [...new Set([...main.matchAll(/<a [^>]*href="([^"#][^"]*)"/g)].map((m) => m[1]))].sort(),
        images: [...new Set([...main.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => m[1]))].sort(),
        fields: [...new Set([...main.matchAll(/<(?:input|textarea|select) [^>]*name="([^"]+)"/g)].map((m) => m[1]))].sort(),
      };
    }
  };
  walk(dir, '');
  return out;
}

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
  const setStudio = async () => { await page.getByRole('button', { name: 'Plans', exact: true }).click(); await page.getByRole('button', { name: 'studio_monthly', exact: true }).click(); await page.keyboard.press('Escape'); };
  const exportHtml = async (name) => {
    await panel('Export');
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).first().click()]);
    const zip = join(OUT, `${name}.zip`);
    await dl.saveAs(zip);
    const dir = join(OUT, 'run', name);
    unzipTo(zip, dir);
    return dir;
  };
  await page.goto(st.url);
  await setStudio();
  await page.getByRole('button', { name: `Use template: ${TEMPLATE}`, exact: true }).click();
  await frame.locator('h1').first().waitFor();
  await panel('SEO');
  await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
  await page.getByLabel('E-mail').fill('owner@themes.test');
  await sleep(800);
  const before = exportFacts(await exportHtml('before'));

  // ---- 15 themes
  await panel('Theme');
  const presets = page.locator('button').filter({ has: page.locator('span.rounded-full') });
  const n = await presets.count();
  const seen = new Set();
  const h1 = await frame.locator('h1').first().textContent();
  let textKept = true;
  for (let i = 0; i < n; i++) {
    await presets.nth(i).click();
    await sleep(250);
    const v = await frame.locator('html').evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--wb-primary').trim() || getComputedStyle(document.body).getPropertyValue('--wb-primary').trim());
    seen.add(v);
    if ((await frame.locator('h1').first().textContent()) !== h1) textKept = false;
    if (i === 0 || i === n - 1) await page.screenshot({ path: join(OUT, 'shots', `theme-${i + 1}.png`) });
  }
  R.rec(G, `Все темы (${n}) применяются из панели «Тема»: у каждой свой основной цвет на холсте, тексты не меняются`, n === 15 && seen.size === 15 && textKept, '15 тем, 15 разных --wb-primary, H1 тот же', `${n} тем, цветов ${seen.size}, H1 сохранён: ${textKept}`, ENV);
  const themeName = (await presets.nth(n - 1).innerText()).trim();

  // ---- every layout of every section on the home page (and header / footer)
  const sectionNames = [];
  let switched = 0;
  const lost = [];
  // Rows of the editor's section list (header, page sections, footer).
  const sectionRows = () => page.locator('p', { hasText: /^Sections$/ }).locator('xpath=following-sibling::ul[1]/li/button');
  const rowCount = await sectionRows().count();
  for (let i = 0; i < rowCount; i++) {
    const row = sectionRows().nth(i);
    const label = (await row.innerText()).split('\n')[0];
    await row.click();
    const select = page.getByLabel('Layout variant');
    if (!(await select.count())) continue;
    sectionNames.push(label);
    const original = await select.inputValue();
    const baseline = (await frame.locator('body').innerText()).split('\n').map((x) => x.trim()).filter((x) => x.length > 3 && !/^(⚑|\d+$)/.test(x));
    const options = await select.locator('option').evaluateAll((os) => os.map((o) => o.value));
    for (const o of [...options, original]) {
      await select.selectOption(o);
      await sleep(250);
      switched++;
      // textContent: collapsed accordions and CSS upper-case labels are still the same content.
      const now = (await frame.locator('body').evaluate((b) => b.textContent ?? '')).replace(/\s+/g, ' ').toLowerCase();
      const missing = baseline.filter((l) => !now.includes(l.replace(/\s+/g, ' ').toLowerCase()));
      if (missing.length) lost.push(`${label}/${o}: ${missing.slice(0, 2).join(' | ')}`);
    }
    // Leave every section on its last layout, so the export below differs from the original.
    await select.selectOption(options.at(-1));
    await sleep(150);
  }
  R.rec(G, `Раскладки: ${sectionNames.length} секций, ${switched} переключений через «Вариант раскладки» — тексты на холсте не теряются`, sectionNames.length >= 8 && lost.length === 0, 'каждый вариант каждой секции, без потерь', lost.slice(0, 3).join('; ') || `${sectionNames.join(', ')}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'last-layouts.png') });

  // ---- save, reload, reopen
  await sleep(1500);
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await setStudio();
  await page.getByRole('listitem').filter({ hasText: 'Brevant' }).first().getByRole('button', { name: 'Open' }).click();
  await frame.locator('h1').first().waitFor();
  await panel('Theme');
  const selected = await page.locator('button.ring-2').filter({ has: page.locator('span.rounded-full') }).first().innerText().catch(() => '');
  const rowHero = page.getByRole('button', { name: /^Hero/ }).first();
  await rowHero.click();
  const heroVariant = await page.getByLabel('Layout variant').inputValue();
  R.rec(G, 'После сохранения, перезагрузки и повторного открытия: выбранная тема и раскладки на месте', selected.trim() === themeName && heroVariant !== 'split', `тема «${themeName}», hero не в исходной раскладке`, `тема «${selected.trim()}», hero: ${heroVariant}`, ENV);

  // ---- export after switching: same texts, links, images and form fields
  const after = exportFacts(await exportHtml('after'));
  const diffs = [];
  for (const [path, b] of Object.entries(before)) {
    const a = after[path];
    if (!a) { diffs.push(`${path}: нет страницы`); continue; }
    for (const k of ['links', 'images', 'fields']) { const miss = b[k].filter((x) => !a[k].includes(x)); if (miss.length) diffs.push(`${path} ${k}: ${miss.slice(0, 2).join(', ')}`); }
    const text = a.lines.join('\n');
    const missLines = b.lines.filter((l) => !text.includes(l) && !/^\d+$/.test(l));
    if (missLines.length) diffs.push(`${path} текст: ${missLines.slice(0, 2).join(' | ')}`);
  }
  R.rec(G, 'Экспорт HTML после смены темы и всех раскладок: те же тексты, ссылки, изображения и поля форм, что до переключений', diffs.length === 0, 'без расхождений', diffs.slice(0, 4).join('; ') || `страниц: ${Object.keys(before).length}`, ENV);
  const base = staticServer(join(OUT, 'run', 'after'));
  const p = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await p.goto(base + '/');
  await p.screenshot({ path: join(OUT, 'shots', 'after-export-390.png'), fullPage: true });
  R.rec('Редактор', 'Нет ошибок JS за весь сценарий', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '), ENV);
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
