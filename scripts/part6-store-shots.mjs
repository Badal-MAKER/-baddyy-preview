// Part 6.6 — store screenshots from the RELEASE web build at iPhone 6.9" size (1320×2868), RU and EN:
//   1) choosing a template by category, 2) a multi-page site from scratch, 3) ZIP export for your own hosting.
// Real app screens only (no mock-ups). These come from the WEB build (it shows the licence-key button, which
// the iOS/Android builds do not have): drafts for layout and captions; final store screenshots are taken from
// the device builds.
//   npx vite build && node scripts/part6-store-shots.mjs <out>
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, sleep, stopAll, studioServer } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/store-shots');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const L = {
  en: { scratch: /^Create from scratch/, structure: 'Structure', page: '+ Page', pages: ['Services', 'Portfolio', 'Contact'], panels: 'Panels', export: 'Export', chip: /^HoReCa \d/, templates: /Choose a template/, canvas: 'Canvas' },
  ru: { scratch: /^Создать с нуля/, structure: 'Структура', page: '+ Страница', pages: ['Услуги', 'Портфолио', 'Контакты'], panels: 'Панели', export: 'Экспорт', chip: /^HoReCa \d/, templates: /Выбрать шаблон/, canvas: 'Холст' },
};
const browser = await chromium.launch();
const st = await studioServer(process.env.DIST ?? 'dist');
try {
  for (const lang of ['ru', 'en']) {
    const t = L[lang];
    const ctx = await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: lang === 'ru' ? 'ru-RU' : 'en-US' });
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    let names = [...t.pages];
    page.on('dialog', (d) => d.accept(d.type() === 'prompt' ? names.shift() : undefined));
    await page.goto(st.url);
    await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
    // 1) template by category
    await page.getByRole('button', { name: t.templates }).first().tap();
    await page.getByRole('group').getByRole('button', { name: t.chip }).tap();
    await sleep(500);
    await page.evaluate(() => { const el = document.querySelector('#templates'); if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 70); });
    await sleep(2500); // covers render when idle
    await page.screenshot({ path: join(OUT, `${lang}-1-templates.png`) });
    // 2) multi-page site from scratch
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.getByRole('button', { name: t.scratch }).first().tap();
    await page.getByRole('button', { name: t.structure }).waitFor();
    await page.getByRole('button', { name: t.structure }).tap();
    for (let i = 0; i < 3; i++) { await page.getByRole('button', { name: t.page }).tap(); await sleep(400); }
    await sleep(600);
    await page.screenshot({ path: join(OUT, `${lang}-2-pages.png`) });
    // 3) ZIP export
    await page.getByRole('button', { name: t.panels }).tap();
    await page.getByRole('navigation', { name: lang === 'ru' ? 'Панели' : 'Panels' }).getByRole('button', { name: t.export, exact: true }).tap().catch(async () => {
      await page.getByRole('navigation').getByRole('button', { name: t.export, exact: true }).first().tap();
    });
    await sleep(800);
    await page.screenshot({ path: join(OUT, `${lang}-3-export.png`) });
    await ctx.close();
    names = [];
  }
} finally {
  stopAll();
  await browser.close();
}
console.log('done');
