// Part 3 — template gallery: every niche chip shows only that niche's variants; every card has a real-render
// cover, "View demo" (no project created) and "Use template"; one demo per niche opens and closes.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part3-gallery.mjs <out>
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, results, sleep, stopAll, studioServer } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part3-gallery');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const NICHES = { b2b: 'B2B', saas: 'SaaS / IT', ecommerce: 'E-commerce', realestate: 'Real estate', agency: 'Agency / services', horeca: 'HoReCa', medical: 'Medical', landing: 'Landing page', education: 'Education', media: 'Media / knowledge base', events: 'Events', portfolio: 'Portfolio', linkinbio: 'Link in bio' };
const browser = await chromium.launch();
const st = await studioServer('dist');
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  const all = await page.locator('#templates li').count();
  R.rec('Каталог', 'Фильтр «Все» показывает все шаблоны', all >= 39, '≥ 39 карточек', String(all));
  let demos = 0;
  for (const [id, label] of Object.entries(NICHES)) {
    await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: new RegExp(`^${label.replace(/[/]/g, '\\/')} \\d`) }).click();
    await sleep(300);
    const cards = page.locator('#templates li');
    const n = await cards.count();
    const heads = await page.locator('#templates h3').allTextContents();
    const covers = await cards.locator('iframe').count().catch(() => 0);
    const hasButtons = (await cards.getByRole('button', { name: 'View demo', exact: true }).count()) === n && (await cards.getByRole('button', { name: /^Use template:/ }).count()) === n;
    const pages = await cards.filter({ hasText: 'Pages:' }).count();
    await cards.first().scrollIntoViewIfNeeded();
    await sleep(1500); // covers render when the browser is idle
    const coverH1 = await cards.first().frameLocator('iframe').locator('h1').count();
    R.rec('Каталог', `Ниша ${label}: только её варианты, у каждой карточки демо, «Использовать», состав страниц; обложка из рендера`, n >= 3 && heads.length === 1 && heads[0].startsWith(label) && hasButtons && pages === n && coverH1 === 1, '≥ 3 карточек одной ниши (после расширения ×2 — 6 в 10 нишах), кнопки, страницы, H1 в обложке', `${n} карточек, заголовок «${heads.join('|')}», обложек ${covers}, страниц ${pages}`);
    await cards.first().getByRole('button', { name: 'View demo', exact: true }).click();
    const dlg = page.getByRole('dialog', { name: /^Demo:/ });
    await dlg.waitFor();
    await dlg.frameLocator('iframe').locator('h1').first().waitFor();
    if (id === 'b2b' || id === 'linkinbio') await page.screenshot({ path: join(OUT, 'shots', `demo-${id}.png`) });
    await dlg.getByRole('button', { name: 'Close', exact: true }).last().click();
    if ((await page.getByRole('dialog').count()) === 0) demos++;
  }
  const projects = await page.locator('main h2', { hasText: 'My projects' }).count();
  R.rec('Каталог', 'Демо открывается и закрывается в каждой из 13 ниш; демо не создаёт проектов', demos === 13 && projects === 0, '13 демо, 0 проектов', `${demos} демо, блок «Мои проекты»: ${projects}`);
  await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: /^HoReCa \d/ }).click();
  await page.screenshot({ path: join(OUT, 'shots', 'gallery-horeca.png') });
} catch (e) {
  R.rec('СБОЙ СЦЕНАРИЯ', String(e.message).split('\n')[0], false, 'без исключений', String(e.stack).split('\n').slice(0, 3).join(' | '));
} finally {
  R.save(); stopAll(); await browser.close();
  const failed = R.steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
  console.log(`\n${R.steps.length - failed}/${R.steps.length} passed`);
  process.exit(failed ? 1 : 0);
}
