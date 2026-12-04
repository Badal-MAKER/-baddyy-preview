// Part 4.1 — a test copy of an old project with withdrawn template material, through the UI only:
// import → the user's own edit → export is restricted with a reason and the list of places → QA
// reports it → "Replace with neutral text" → export works in all three formats from the unpacked ZIP,
// the user's edit and the rest of the content are kept, the withdrawn text is gone.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part4-withdrawn.mjs <out>
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, checkSite, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part4-withdrawn');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const OLD = resolve('docs/evidence/part4/old-project-9539f89.site.json');
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер';
const G = 'Спорный материал';
const WITHDRAWN = ['Northline Trade', 'Jakarta', 'Yerevan', 'Джакарт', 'Ереван', 'Arman Petrosyan', 'Арман Петросян', 'Dewi Santoso', 'Speak Up', 'regional sulfur trader', '#0D7A70', '#0d7a70'];

const browser = await chromium.launch();
const st = await studioServer('dist');
const uiErrors = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('pageerror', (e) => uiErrors.push(e.message));
  page.on('dialog', (d) => d.accept());
  const frame = page.frameLocator('iframe[title="Canvas"]');
  const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
  await page.goto(st.url);
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
  await page.keyboard.press('Escape');

  // 1. Import the old project and make the user's own edit.
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: 'Import site.json', exact: true }).click()]);
  await fc.setFiles(OLD);
  const h1 = frame.locator('h1').first();
  await h1.waitFor();
  R.rec(G, 'Копия старого проекта (код 9539f89, шаблон Northline Trade) импортирована и открыта для правки', (await h1.textContent()) === 'Reliable supply of metals and bulk commodities', 'H1 старого шаблона', await h1.textContent(), ENV);
  await h1.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('Our own headline after import'); await page.keyboard.press('Escape');
  await sleep(800);

  // 2. Export is restricted with a reason and the list of places.
  await panel('Export');
  const alert = page.getByRole('alert', { name: 'Export restricted' });
  await alert.waitFor();
  const text = await alert.innerText();
  const disabled = await page.getByRole('button', { name: 'Export ZIP' }).first().isDisabled();
  R.rec(G, 'Экспорт ограничен: понятная причина и кнопки экспорта недоступны', /withdrawn template material/.test(text) && /real trading company/.test(text) && /real brands|Northline/.test(text) && disabled, 'сообщение «Export restricted …», причина (факты реальной компании), кнопки экспорта отключены', `${text.split('\n').slice(0, 3).join(' / ')}; disabled=${disabled}`, ENV);
  const where = await alert.getByRole('button', { name: /Show all/ }).click().then(() => alert.innerText());
  const listed = ['Northline Trade', 'Arman Petrosyan', 'offices in Jakarta and Yerevan', 'Speak Up', '#0D7A70 #128C7E #B5E23B'].filter((m) => where.includes(m));
  R.rec(G, 'Перечислены места: название, люди, офисы, «Speak Up», палитра — с указанием страницы и секции', listed.length === 5 && /Page \/about › \d+\. team/.test(where), '5 типов совпадений и путь «Page /about › N. team › …»', `${listed.join(', ')}; ${(where.match(/Where \((\d+)\)/) ?? [])[1]} мест`, ENV);
  await alert.screenshot({ path: join(OUT, 'shots', 'restricted-notice.png') });
  await page.screenshot({ path: join(OUT, 'shots', 'restricted-panel.png') });

  // 3. "Go to" opens the section that holds the material.
  await alert.locator('li').filter({ hasText: 'Arman Petrosyan' }).first().getByRole('button', { name: 'Go to' }).click();
  await sleep(600);
  const onTeam = await frame.getByText('Arman Petrosyan').first().isVisible();
  R.rec(G, '«Перейти» открывает страницу и секцию с материалом', onTeam, 'на холсте страница /about с «Arman Petrosyan»', String(onTeam), ENV);

  // 4. QA reports it as an error that needs the user's decision.
  await panel('QA');
  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
  const qaAlert = await page.getByRole('alert', { name: 'Export restricted' }).isVisible();
  const qaRights = await page.getByText('rights', { exact: true }).count();
  R.rec(G, 'QA: ошибка категории rights, Auto-Fix её не трогает молча, показан тот же блок с заменой', qaAlert && qaRights > 0, 'блок «Export restricted» и замечания rights', `блок: ${qaAlert}; замечаний rights: ${qaRights}`, ENV);

  // 5. Replace with neutral text → export available again.
  await panel('Export');
  await page.getByRole('alert', { name: 'Export restricted' }).getByRole('button', { name: 'Replace with neutral text' }).click();
  await sleep(800);
  const gone = (await page.getByRole('alert', { name: 'Export restricted' }).count()) === 0;
  const enabled = await page.getByRole('button', { name: 'Export ZIP' }).first().isEnabled();
  R.rec(G, 'Замена нейтральным текстом снимает ограничение', gone && enabled, 'блок исчез, кнопки экспорта активны', `блок исчез: ${gone}; кнопки: ${enabled}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'after-replace-panel.png') });

  // 6. Undo is one step and brings the restriction back; redo again.
  await page.keyboard.press('Control+z'); await sleep(500);
  const back = (await page.getByRole('alert', { name: 'Export restricted' }).count()) === 1;
  await page.keyboard.press('Control+Shift+z'); await sleep(500);
  const again = (await page.getByRole('alert', { name: 'Export restricted' }).count()) === 0;
  R.rec(G, 'Замена — один шаг отмены (Ctrl+Z возвращает, Ctrl+Shift+Z повторяет)', back && again, 'ограничение вернулось и снова снято', `undo: ${back}; redo: ${again}`, ENV);

  // 7. Export in all three formats from the unpacked ZIPs.
  const zips = {};
  for (const [i, kind] of ['html', 'php', 'next'].entries()) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    zips[kind] = join(OUT, `old-${kind}.zip`);
    await dl.saveAs(zips[kind]);
    await sleep(400);
  }
  const paths = ['/', '/about', '/products', '/news', '/contact'];
  const expect = { '/': ['Our own headline after import', 'Granular sulfur', 'End-to-end physical trading'], '/about': ['Team member', 'Tell the story of your company here.', 'Leadership'], '/products': ['Metallurgical alumina', 'Copper cathodes'] };
  for (const kind of ['html', 'php', 'next']) {
    const dir = join(OUT, 'run', kind);
    unzipTo(zips[kind], dir);
    const files = [];
    const scan = (d) => { for (const f of readdirSync(d)) { const p = join(d, f); if (f === 'node_modules' || f === '.next') continue; if (statSync(p).isDirectory()) scan(p); else if (/\.(html|php|json|ts|tsx|css|txt|xml|webmanifest|svg)$/.test(f)) files.push(p); } };
    scan(dir);
    const leaked = WITHDRAWN.filter((w) => files.some((f) => readFileSync(f, 'utf8').includes(w)));
    R.rec(G, `${kind.toUpperCase()}: в файлах экспорта нет снятого материала`, leaked.length === 0, 'ни одного совпадения', leaked.join(', ') || `0 совпадений в ${files.length} файлах`, ENV);
    let base;
    if (kind === 'html') base = staticServer(dir);
    else if (kind === 'php') base = await runPhp(dir);
    else { const n = await runNext(dir, join(OUT, 'next-build.log')); if (!n.ok) { R.rec(G, 'NEXT: сборка', false, 'next build', 'см. next-build.log', ENV); continue; } base = n.url; }
    const res = await checkSite(browser, base, paths, { slash: kind === 'html', shots: join(OUT, 'shots'), label: `old-${kind}`, expect });
    R.rec(G, `${kind.toUpperCase()}: сайт запускается из ZIP; правка пользователя, продукция, страницы и меню сохранены; 390/768/1280`, res.issues.length === 0, 'без замечаний', res.issues.slice(0, 5).join('; ') || 'ок', ENV);
  }
  R.rec('Редактор', 'Нет ошибок JS за весь сценарий', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '), ENV);
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save();
  stopAll();
  await browser.close();
}
const failed = R.steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
