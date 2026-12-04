// Part 3 — both creation paths through the UI only (no code, no manual site.json edits), then every
// export run from its unpacked ZIP:
//   A) from scratch: Home / Services / Portfolio / Contact, menu, photo, form, block moved between
//      columns, page URL change (links follow), page deletion (links reported and fixed);
//   B) from a template (SaaS · Sprintvale);
//   C) import of an old project's site.json (built by code b67d2fb) as an editable project.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part3-paths.mjs <out>
import { mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, checkSite, png, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, submitForm, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part3-paths');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const OLD = resolve('docs/evidence/part3/old-project-b67d2fb.site.json');
const browser = await chromium.launch();
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер';

const st = await studioServer('dist');
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
const page = await ctx.newPage();
page.setDefaultTimeout(30000);
const uiErrors = [];
page.on('pageerror', (e) => uiErrors.push(e.message));
let promptAnswer = 'Page';
page.on('dialog', (d) => d.accept(d.type() === 'prompt' ? promptAnswer : undefined));
const frame = page.frameLocator('iframe[title="Canvas"]');
const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
const settle = () => sleep(700);
const setStudio = async () => { await page.getByRole('button', { name: 'Plans', exact: true }).click(); await page.getByRole('button', { name: 'studio_monthly', exact: true }).click(); await page.keyboard.press('Escape'); };
async function addSection(label) {
  await page.getByRole('button', { name: '+ Add section' }).click();
  await page.getByRole('dialog', { name: 'Section library' }).getByRole('button', { name: new RegExp(`^${label}`) }).click();
  await settle();
}
async function addPage(name) { promptAnswer = name; await page.getByRole('button', { name: '+ Page' }).click(); await settle(); }
const goPage = (slug) => page.getByRole('button', { name: new RegExp(`/${slug}$`) }).first().click().then(settle);
async function editText(locator, text) {
  await settle();
  await locator.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type(text);
  await page.keyboard.press('Escape');
  await settle();
}
async function exportAll(prefix) {
  await panel('Export');
  const zips = {};
  for (const [i, kind] of ['html', 'php', 'next'].entries()) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    zips[kind] = join(OUT, `${prefix}-${kind}.zip`);
    await dl.saveAs(zips[kind]);
    await sleep(400);
  }
  return zips;
}
async function qaReady(g) {
  await panel('SEO');
  await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
  await page.getByLabel('E-mail').fill('hello@part3-studio.test');
  await panel('QA');
  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
  const ready = await page.getByText('Ready: 0 errors').isVisible();
  R.rec(g, 'QA → Auto-Fix → повторная проверка: 0 ошибок', ready, '«Ready: 0 errors»', ready ? 'Ready: 0 errors' : 'есть ошибки', ENV);
}
async function reopen(name) {
  await sleep(1500);
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await setStudio(); // the test adapter keeps the plan in memory only
  await page.getByRole('listitem').filter({ hasText: name }).first().getByRole('button', { name: 'Open' }).click();
  await frame.locator('body').waitFor();
  await settle();
}
/** Run all three exports from their unpacked ZIPs and check the user scenario. */
async function runExports(id, g, zips, paths, expectText, extra) {
  for (const kind of ['html', 'php', 'next']) {
    const G = `${g} · ${kind.toUpperCase()}`;
    const dir = join(OUT, 'run', `${id}-${kind}`);
    const n = unzipTo(zips[kind], dir);
    R.rec(G, 'ZIP создан и распакован в отдельный каталог', n > 10 && statSync(zips[kind]).size > 1000, '>10 файлов', `${n} файлов, ${Math.round(statSync(zips[kind]).size / 1024)} КБ`);
    let base;
    if (kind === 'html') base = staticServer(dir);
    else if (kind === 'php') base = await runPhp(dir);
    else {
      const r = await runNext(dir, join(OUT, `${id}-next-build.log`));
      R.rec(G, '`next build` + `next start` из распакованного ZIP', r.ok, 'BUILD_ID и сервер', r.how);
      if (!r.ok) continue;
      base = r.url;
    }
    const res = await checkSite(browser, base, paths, { slash: kind !== 'next', shots: join(OUT, 'shots'), label: `${id}-${kind}`, expect: expectText });
    R.rec(G, `Страницы ${paths.join(', ')} по прямой ссылке на 390/768/1280: 200, стили, изображения, один H1, без переполнения, меню, ожидаемые тексты`, res.issues.length === 0, 'без замечаний', res.issues.slice(0, 6).join('; ') || 'ок');
    R.rec(G, 'Только локальный хост (нет зависимости от Baddyy)', res.hosts.every((h) => h.startsWith('127.0.0.1')), '127.0.0.1', res.hosts.join(', '));
    if (extra) await extra(G, kind, base);
  }
}

try {
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await setStudio();

  // ================================================================ A. From scratch
  const A = 'С нуля';
  await page.getByRole('button', { name: /^Create from scratch/ }).click();
  await page.getByText('This page is empty').waitFor();
  R.rec(A, '«Создать с нуля» открывает пустой проект с одной страницей', (await page.getByRole('button', { name: /\/$/ }).count()) >= 1 && (await frame.locator('main section').count()) === 0, '1 страница, 0 секций', '', ENV);
  await addSection('Hero');
  await addSection('Columns & blocks');
  await editText(frame.locator('h1').first(), 'Handmade furniture studio');
  for (const p of ['Services', 'Portfolio', 'Contact']) await addPage(p);
  await goPage('services'); await addSection('Services');
  await goPage('portfolio'); await addSection('Gallery');
  await goPage('contact'); await addSection('Contact & form');
  await goPage('');
  const navTexts = await frame.locator('header nav[aria-label="Main"] a').allTextContents();
  R.rec(A, 'Страницы «Услуги / Портфолио / Контакты» добавлены через «+ Страница» и появились в меню', ['Services', 'Portfolio', 'Contact'].every((t) => navTexts.includes(t)), 'пункты меню', navTexts.join(' · '), ENV);

  // Columns: photo into the image block, button → /portfolio, heading moved to column 2.
  await page.getByRole('button', { name: /^Columns & blocks/ }).first().click();
  await panel('Properties');
  writeFileSync(join(OUT, 'photo.png'), png(1000, 700));
  const col2 = page.getByRole('group', { name: 'Column 2' });
  await col2.locator('summary', { hasText: 'Image' }).click();
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), col2.getByRole('button', { name: 'Upload', exact: true }).click()]);
  await fc.setFiles(join(OUT, 'photo.png'));
  await sleep(1500);
  const imgSrc = await frame.locator('[data-wb-column="2"] img').first().getAttribute('src');
  R.rec(A, 'Фото загружено в блок «Фото» колонки 2', (imgSrc ?? '').startsWith('data:image/png'), 'загруженный PNG', (imgSrc ?? '').slice(0, 30), ENV);
  const col1 = page.getByRole('group', { name: 'Column 1' });
  await col1.locator('summary', { hasText: 'Button' }).click();
  await col1.getByLabel('Destination').fill('/portfolio');
  await col1.getByLabel('Label').fill('See our work');
  await settle();
  await col1.locator('summary', { hasText: 'Heading' }).getByRole('button', { name: 'To the right column' }).click();
  await settle();
  const headInCol2 = await frame.locator('[data-wb-column="2"] h2, [data-wb-column="2"] h3').count();
  const headInCol1 = await frame.locator('[data-wb-column="1"] h2, [data-wb-column="1"] h3').count();
  R.rec(A, 'Блок «Заголовок» перенесён из колонки 1 в колонку 2 (позиции сетки в инспекторе)', headInCol2 === 1 && headInCol1 === 0, 'заголовок только в колонке 2', `колонка 1: ${headInCol1}, колонка 2: ${headInCol2}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'A-editor-columns.png') });

  // Form: an extra field.
  await panel('Data');
  await page.getByRole('button', { name: '+ Field' }).first().click();
  const fs = page.locator('fieldset').filter({ hasText: /^Field/ }).last();
  await fs.getByLabel('Label').fill('Budget');
  await fs.getByLabel('Name in the lead (latin)').fill('budget');
  // Menu: rename "Services" → "What we do" and move "Contact" above "Portfolio".
  await page.getByRole('button', { name: /Site menu/ }).first().click(); // Structure → "Site menu" opens the menu editor
  const menuItem = (href) => page.getByRole('listitem').filter({ has: page.locator(`input[aria-label="Item URL"][value="${href}"]`) });
  await menuItem('/services').getByLabel('Item label').fill('What we do');
  await menuItem('/contact').getByRole('button', { name: 'Up' }).click();
  await settle();
  await goPage('');
  const nav2 = await frame.locator('header nav[aria-label="Main"] a').allTextContents();
  R.rec(A, 'Меню: пункт переименован и переставлен через «Меню сайта»', nav2.join('|') === 'Home|What we do|Contact|Portfolio', 'Home · What we do · Contact · Portfolio', nav2.join(' · '), ENV);

  // URL change: /portfolio → /work, links follow.
  await goPage('portfolio');
  await page.getByRole('button', { name: 'Change URL' }).click();
  const urlDlg = page.getByRole('dialog', { name: /Page address/ });
  await urlDlg.getByLabel('URL').fill('Work');
  await urlDlg.getByRole('button', { name: 'Apply' }).click();
  const toast = await page.getByText(/Links updated: \d+/).first().textContent();
  await goPage('');
  const navHref = await frame.locator('header nav[aria-label="Main"] a', { hasText: 'Portfolio' }).first().getAttribute('href');
  const btnHref = await frame.locator('[data-wb-column="1"] a', { hasText: 'See our work' }).first().getAttribute('href');
  R.rec(A, 'URL «Портфолио» изменён на /work: меню и кнопка на главной обновлены автоматически', /\/work\/?$/.test(navHref ?? '') && /\/work\/?$/.test(btnHref ?? ''), 'href /work у меню и кнопки', `${toast?.trim()}; меню ${navHref}; кнопка ${btnHref}`, ENV);

  // Page deletion with a link pointing to it.
  await addPage('Temp');
  await goPage('');
  await page.getByRole('button', { name: /^Columns & blocks/ }).first().click();
  await panel('Properties');
  const c2 = page.getByRole('group', { name: 'Column 2' });
  await page.getByRole('group', { name: 'Add a block to column 2' }).getByRole('button', { name: '+ Link' }).click();
  await c2.locator('summary', { hasText: 'Link' }).last().click();
  await c2.getByLabel('Destination').last().fill('/temp');
  await c2.getByLabel('Label').last().fill('Temporary page');
  await settle();
  await goPage('temp');
  await page.getByRole('button', { name: 'Delete page' }).click();
  const del = page.getByRole('dialog', { name: /Delete page \/temp/ });
  const listed = await del.getByRole('list', { name: 'Affected links' }).innerText();
  await page.screenshot({ path: join(OUT, 'shots', 'A-delete-dialog.png') });
  await del.getByRole('button', { name: 'Delete and point links to Home' }).click();
  await settle();
  const tempLink = await frame.locator('[data-wb-column="2"] a', { hasText: 'Temporary page' }).first().getAttribute('href');
  const pagesNow = await page.getByRole('button', { name: /\/temp$/ }).count();
  R.rec(A, 'Удаление страницы: окно перечисляет ссылки на неё; после «направить на главную» ссылка ведёт на /', listed.includes('Temporary page') && pagesNow === 0 && /^(\/|\.\/|#?)$|\/index\.html$|^\/[a-z]{2}\/?$/.test(tempLink ?? 'x') , 'ссылка в списке, страница удалена, href главной', `список: «${listed.replace(/\s+/g, ' ').slice(0, 80)}»; href ${tempLink}`, ENV);

  // Beginner / Pro, theme, layout.
  const before = await frame.locator('body').innerText();
  await page.getByRole('button', { name: 'Pro', exact: true }).click();
  await settle();
  await page.getByRole('button', { name: 'Beginner', exact: true }).click();
  await settle();
  const afterModes = await frame.locator('body').innerText();
  R.rec(A, 'Переключение «Новичок → Профи → Новичок» не меняет содержимое', before === afterModes, 'текст страницы тот же', before === afterModes ? 'без изменений' : 'изменился', ENV);
  await panel('Theme');
  await page.getByRole('button', { name: /Sage Care/ }).click();
  await page.getByRole('button', { name: /^Columns & blocks/ }).first().click();
  await panel('Properties');
  await page.getByLabel('Layout variant').selectOption('wide-left');
  await settle();
  const afterTheme = await frame.locator('body').innerText();
  const spans = await frame.locator('[data-wb-column="1"].md\\:col-span-2').count();
  R.rec(A, 'Смена темы и раскладки секции не теряет тексты; раскладка «широкая слева» применена', afterTheme === afterModes && spans === 1, 'те же тексты; колонка 1 шире', `тексты ${afterTheme === afterModes ? 'те же' : 'изменились'}; col-span: ${spans}`, ENV);
  await qaReady(A);
  // Save → reopen → compare.
  await reopen('My website');
  const pagesList = await page.getByRole('button', { name: /\/(services|work|contact|portfolio|temp)$/ }).allTextContents();
  const nav3 = await frame.locator('header nav[aria-label="Main"] a').allTextContents();
  const keep = {
    pages: pagesList.map((t) => t.split('/').pop()).join(','),
    nav: nav3.join('|'),
    headingCol2: await frame.locator('[data-wb-column="2"] h2, [data-wb-column="2"] h3').count(),
    photo: ((await frame.locator('[data-wb-column="2"] img').first().getAttribute('src')) ?? '').startsWith('data:image/png'),
    wide: await frame.locator('[data-wb-column="1"].md\\:col-span-2').count(),
    h1: await frame.locator('h1').first().textContent(),
  };
  await goPage('contact');
  keep.budget = await frame.locator('label', { hasText: 'Budget' }).count();
  R.rec(A, 'После сохранения и повторного открытия: страницы, URL /work, меню, блоки в колонках, фото, раскладка, поле формы, заголовок на месте', keep.pages === 'services,work,contact' && keep.nav === 'Home|What we do|Contact|Portfolio' && keep.headingCol2 === 1 && keep.photo && keep.wide === 1 && keep.budget === 1 && keep.h1 === 'Handmade furniture studio', 'все правки сохранены', JSON.stringify(keep), ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'A-reopened.png') });
  const zA = await exportAll('A');
  await runExports('A', A, zA, ['/', '/services', '/work', '/contact'], { '/': ['Handmade furniture studio', 'A heading for this column', 'See our work'], '/contact': ['Budget'] }, async (G, kind, base) => {
    const p = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await p.goto(base + '/');
    const placed = await p.evaluate(() => ({ col2Heading: !!document.querySelector('[data-wb-column="2"] h2, [data-wb-column="2"] h3'), col1Heading: !!document.querySelector('[data-wb-column="1"] h2, [data-wb-column="1"] h3'), workHref: document.querySelector('[data-wb-column="1"] a')?.getAttribute('href'), nav: [...document.querySelectorAll('header nav[aria-label="Main"] a')].map((a) => a.textContent.trim()).join('|') }));
    R.rec(G, 'Размещение блоков, порядок меню и ссылка на /work совпадают с редактором', placed.col2Heading && !placed.col1Heading && /\/work\/?$/.test(placed.workHref ?? '') && placed.nav === 'Home|What we do|Contact|Portfolio', 'как в редакторе', JSON.stringify(placed));
    await p.locator('header nav[aria-label="Main"] a', { hasText: 'Portfolio' }).first().click();
    await p.waitForLoadState();
    R.rec(G, 'Переход по меню на /work', /\/work\/?$/.test(new URL(p.url()).pathname), '/work', p.url());
    await p.goto(base + (kind === 'next' ? '/contact' : '/contact/'));
    if (kind === 'html') {
      const mailto = await p.locator('form[data-wb-form]').first().getAttribute('data-wb-mailto');
      R.rec(G, 'Форма без внешнего обработчика передаёт заявку в почту (mailto на e-mail сайта)', mailto === 'hello@part3-studio.test', 'data-wb-mailto', String(mailto));
    } else {
      const msg = await submitForm(p);
      R.rec(G, 'Форма (с полем Budget) отправлена, «успех» после ответа сервера', /Thank|Спасибо/.test(msg), 'сообщение об успехе', msg);
    }
    await p.close();
  });
  R.save();

  // ================================================================ B. From a template
  const B = 'Из шаблона';
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.getByRole('button', { name: /^SaaS/ }).first().click();
  await page.getByRole('button', { name: /^Use template: SaaS · Product/ }).click();
  await frame.locator('h1').first().waitFor();
  await editText(frame.locator('h1').first(), 'Plan sprints without the busywork');
  await page.getByRole('button', { name: /^Features/ }).first().click();
  await panel('Properties');
  await page.getByLabel('Layout variant').selectOption('bento');
  await page.getByRole('button', { name: 'Pro', exact: true }).click();
  await settle();
  await page.getByRole('button', { name: 'Beginner', exact: true }).click();
  await settle();
  await qaReady(B);
  await reopen('Sprintvale');
  const tKeep = { h1: await frame.locator('h1').first().textContent(), bento: await frame.locator('main section ul li.lg\\:row-span-2').count() };
  R.rec(B, 'Шаблон: правка, смена раскладки и режимов сохранены после повторного открытия', tKeep.h1 === 'Plan sprints without the busywork' && tKeep.bento >= 1, 'заголовок и bento', JSON.stringify(tKeep), ENV);
  const zB = await exportAll('B');
  await runExports('B', B, zB, ['/', '/pricing', '/news', '/contact'], { '/': ['Plan sprints without the busywork'] }, async (G, kind, base) => {
    if (kind === 'html') return;
    const p = await browser.newPage();
    await p.goto(base + (kind === 'next' ? '/contact' : '/contact/'));
    const msg = await submitForm(p);
    R.rec(G, 'Форма шаблона отправлена, «успех» после ответа сервера', /Thank|Спасибо/.test(msg), 'сообщение об успехе', msg);
    await p.close();
  });
  R.save();

  // ================================================================ C. Import an old project's site.json
  const C = 'Импорт старого проекта';
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  const [ic] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: 'Import site.json', exact: true }).click()]);
  await ic.setFiles(OLD);
  await frame.locator('h1').first().waitFor();
  const oldH1 = await frame.locator('h1').first().textContent();
  R.rec(C, 'site.json, сохранённый кодом b67d2fb, открылся как редактируемый проект', oldH1 === 'Edited before the upgrade', 'заголовок старого проекта', oldH1 ?? '', ENV);
  await editText(frame.locator('h1').first(), 'Edited after the upgrade');
  await reopen('Old Oakwren project');
  const oldAfter = await frame.locator('h1').first().textContent();
  const phoneShown = await frame.locator('.wb-header-phone').count();
  R.rec(C, 'Правка старого проекта сохранена; шапка старого проекта не изменилась (нет телефона)', oldAfter === 'Edited after the upgrade' && phoneShown === 0, 'новый заголовок, без телефона в шапке', `${oldAfter}; телефон: ${phoneShown}`, ENV);
  await panel('Export');
  const [dlo] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(0).click()]);
  const oz = join(OUT, 'C-html.zip');
  await dlo.saveAs(oz);
  const odir = join(OUT, 'run', 'C-html');
  unzipTo(oz, odir);
  const ores = await checkSite(browser, staticServer(odir), ['/', '/about', '/news', '/contact'], { slash: true, shots: join(OUT, 'shots'), label: 'C-html', expect: { '/': ['Edited after the upgrade'] } });
  R.rec(C, 'Экспорт HTML старого проекта запускается из ZIP: страницы, меню, без переполнения', ores.issues.length === 0, 'без замечаний', ores.issues.slice(0, 5).join('; ') || 'ок', ENV);
  R.rec('Редактор', 'Нет ошибок JS за весь сценарий', uiErrors.length === 0, '0', uiErrors.slice(0, 3).join(' | '), ENV);
} catch (e) {
  await page.screenshot({ path: join(OUT, 'shots', 'failure.png') }).catch(() => {});
  R.rec('СБОЙ СЦЕНАРИЯ', String(e.message).split('\n')[0], false, 'без исключений', String(e.stack).split('\n').slice(0, 4).join(' | '));
} finally {
  R.save();
  stopAll();
  await browser.close();
  const failed = R.steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
  console.log(`\n${R.steps.length - failed}/${R.steps.length} passed`);
  process.exit(failed ? 1 : 0);
}
