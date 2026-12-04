// Part 3 — mobile UI: clean release build (no Netlify panel, no sandbox, plans dialog on narrow screens)
// and the phone editor (touch editing, photo, undo/redo, save failure + retry, device widths).
//   npx vite build --outDir .e2e/dist-release && VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part3-mobile.mjs <out>
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, devices, png, results, sleep, stopAll, studioServer } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part3-mobile');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const browser = await chromium.launch();
const SE = { viewport: { width: 375, height: 667 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, userAgent: devices['iPhone SE'].userAgent };
const IPHONE = { ...devices['iPhone 13'], deviceScaleFactor: 1 };

try {
  // ---------------------------------------------------------------- A. clean release build
  const relDir = '.e2e/dist-release';
  const assets = readdirSync(join(relDir, 'assets')).filter((f) => f.endsWith('.js'));
  const bundle = assets.map((f) => readFileSync(join(relDir, 'assets', f), 'utf8')).join('\n') + readFileSync(join(relDir, 'index.html'), 'utf8');
  R.rec('Релизная сборка', 'В сборке нет панели «Make public» и скриптов Netlify', !/Make public|netlify-drawer|netlify\.app\/drawer/i.test(bundle), 'строки отсутствуют', `проверено файлов: ${assets.length + 1}`, 'vite build без флагов');
  const rel = await studioServer(relDir);
  for (const [name, dev] of [['iPhone SE 375×667', SE], ['iPhone 13 390×844', IPHONE]]) {
    const ctx = await browser.newContext({ ...dev, locale: 'en-US' });
    const page = await ctx.newPage();
    await page.goto(rel.url);
    await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
    const g = `Релиз · ${name}`;
    const head = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth + 1, makePublic: document.body.innerText.includes('Make public') }));
    R.rec(g, 'Главный экран без горизонтального переполнения и без панели Make public', !head.overflow && !head.makePublic, 'нет переполнения, нет Make public', JSON.stringify(head), name);
    await page.getByRole('button', { name: 'Plans', exact: true }).tap();
    const dlg = page.getByRole('dialog').first();
    await dlg.waitFor();
    const txt = await dlg.innerText();
    R.rec(g, 'Окно тарифов: нет панели SANDBOX и цен «(test)» в релизной сборке', !/sandbox/i.test(txt) && !txt.includes('(test)'), 'нет «Sandbox», нет «(test)»', `${txt.length} символов текста`, name);
    await page.screenshot({ path: join(OUT, 'shots', `release-plans-top-${dev.viewport.width}.png`) });
    // Every button of the dialog can be scrolled into view and is fully visible (not covered, not cut off).
    const buttons = dlg.getByRole('button');
    const n = await buttons.count();
    const unreachable = [];
    for (let i = 0; i < n; i++) {
      const b = buttons.nth(i);
      await b.scrollIntoViewIfNeeded();
      const box = await b.boundingBox();
      const vh = dev.viewport.height;
      const top = box ? await page.evaluate(([x, y]) => { const el = document.elementFromPoint(x, y); return el?.closest('button')?.textContent?.trim().slice(0, 30) ?? el?.tagName; }, [box.x + box.width / 2, box.y + box.height / 2]) : null;
      const label = (await b.textContent())?.trim().slice(0, 30);
      if (!box || box.y < 0 || box.y + box.height > vh + 1 || top !== label) unreachable.push(`${label} (${box ? Math.round(box.y) : '–'}, сверху: ${top})`);
    }
    await page.screenshot({ path: join(OUT, 'shots', `release-plans-bottom-${dev.viewport.width}.png`) });
    R.rec(g, 'Окно тарифов прокручивается; каждая кнопка доступна и не перекрыта', unreachable.length === 0, `${n} кнопок доступны`, unreachable.join('; ') || `${n} кнопок`, name);
    await dlg.getByRole('button', { name: 'Close' }).first().tap();
    const closedX = (await page.getByRole('dialog').count()) === 0;
    await page.getByRole('button', { name: 'Plans', exact: true }).tap();
    await page.getByRole('dialog').first().waitFor();
    await page.keyboard.press('Escape');
    const closedEsc = (await page.getByRole('dialog').count()) === 0;
    R.rec(g, 'Окно тарифов закрывается крестиком и клавишей Escape', closedX && closedEsc, 'оба способа закрывают', `✕: ${closedX}, Esc: ${closedEsc}`, name);
    await ctx.close();
  }
  rel.stop();
  R.save();

  // ---------------------------------------------------------------- B. phone editor (test build: sandbox plan switcher)
  const st = await studioServer('dist');
  const ctx = await browser.newContext({ ...IPHONE, locale: 'en-US' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('dialog', (d) => d.accept());
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  const G = 'Телефон · iPhone 13 (эмуляция, касания)';
  // Plans dialog of the test build on a small phone (the owner's screenshots came from this build).
  {
    const sctx = await browser.newContext({ ...SE, locale: 'en-US' });
    const sp = await sctx.newPage();
    await sp.goto(st.url);
    await sp.getByRole('button', { name: 'Plans', exact: true }).tap();
    const d = sp.getByRole('dialog').first();
    await d.waitFor();
    const last = d.getByRole('button').last();
    await last.scrollIntoViewIfNeeded();
    const box = await last.boundingBox();
    await sp.screenshot({ path: join(OUT, 'shots', 'test-build-plans-bottom-375.png') });
    await d.getByRole('button', { name: 'Close' }).first().tap();
    R.rec('Тестовая сборка · iPhone SE 375×667', 'Окно тарифов (с панелью SANDBOX) прокручивается до последней кнопки и закрывается', !!box && box.y + box.height <= 667 + 1 && (await sp.getByRole('dialog').count()) === 0, 'последняя кнопка видна, окно закрыто', box ? `низ кнопки ${Math.round(box.y + box.height)} из 667` : 'нет', 'VITE_BILLING_SANDBOX=1');
    await sctx.close();
  }
  const fold = await page.evaluate(() => { const b = [...document.querySelectorAll('button')].filter((x) => /Choose a template|Create from scratch/.test(x.textContent ?? '')); return b.map((x) => Math.round(x.getBoundingClientRect().bottom)); });
  R.rec(G, 'Главный экран: «Выбрать шаблон» и «Создать с нуля» видны без прокрутки', fold.length === 2 && fold.every((y) => y <= 844), 'обе кнопки в первом экране', `низ кнопок: ${fold.join(', ')} из 844`);
  await page.screenshot({ path: join(OUT, 'shots', 'phone-start.png') });
  await page.getByRole('button', { name: /^Choose a template/ }).tap();
  await sleep(900);
  const tplTop = await page.locator('#templates').evaluate((el) => Math.round(el.getBoundingClientRect().top));
  R.rec(G, '«Выбрать шаблон» прокручивает к каталогу', tplTop >= 0 && tplTop < 300, 'каталог вверху экрана', `top=${tplTop}`);
  await page.evaluate(() => scrollTo(0, 0));
  await page.getByRole('button', { name: /^Create from scratch/ }).tap();
  await page.getByRole('button', { name: 'Structure' }).waitFor();
  const ed = await page.evaluate(() => ({ overflow: document.documentElement.scrollWidth > innerWidth + 1, back: (() => { const b = document.querySelector('button[aria-label="Projects"]'); const r = b?.getBoundingClientRect(); return !!r && r.top >= 0 && r.bottom <= innerHeight; })() }));
  R.rec(G, 'Редактор на телефоне: шапка без переполнения, «← Проекты» видна, вкладки снизу', !ed.overflow && ed.back && (await page.getByRole('button', { name: 'Canvas' }).isVisible()), 'нет переполнения; кнопка и вкладки видны', JSON.stringify(ed));
  const phoneCanvas = await page.locator('iframe[title="Canvas"]').evaluate((f) => f.style.width);
  const switchVisible = await page.getByRole('group', { name: 'Device' }).isVisible();
  R.rec(G, 'На телефоне холст открывается в ширине телефона (390 px), переключатель ширины доступен', phoneCanvas === '390px' && switchVisible, '390px и видимый переключатель', `${phoneCanvas}, переключатель: ${switchVisible}`);
  await page.getByRole('button', { name: 'Structure' }).tap();
  await page.getByRole('button', { name: '+ Add section' }).tap();
  await page.getByRole('dialog', { name: 'Section library' }).getByRole('button', { name: /^Hero/ }).tap();
  await page.getByRole('button', { name: 'Canvas' }).tap();
  const frame = page.frameLocator('iframe[title="Canvas"]');
  await frame.locator('h1').first().waitFor();
  await sleep(700);
  await frame.locator('h1').first().tap();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Tapped heading');
  await page.keyboard.press('Escape');
  await frame.locator('h1', { hasText: 'Tapped heading' }).first().waitFor();
  R.rec(G, 'Заголовок отредактирован касанием прямо на холсте', true, 'текст обновлён', 'Tapped heading');
  // A hero added to an empty canvas has no buttons (its placeholder links would lead nowhere); the
  // Columns & blocks section brings a button pointing to Home.
  await page.getByRole('button', { name: 'Structure' }).tap();
  await page.getByRole('button', { name: '+ Add section' }).tap();
  await page.getByRole('dialog', { name: 'Section library' }).getByRole('button', { name: /^Columns & blocks/ }).tap();
  await page.getByRole('button', { name: 'Canvas' }).tap();
  await frame.locator('[data-wb-column] a').first().waitFor();
  await sleep(700);
  await frame.locator('[data-wb-column] a').first().tap();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Book a call');
  await page.keyboard.press('Escape');
  await frame.locator('[data-wb-column] a', { hasText: 'Book a call' }).first().waitFor();
  R.rec(G, 'Текст кнопки отредактирован касанием', true, 'кнопка «Book a call»', '');
  writeFileSync(join(OUT, 'photo.png'), png(900, 600));
  await page.getByRole('button', { name: 'Panels' }).tap();
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Properties', exact: true }).tap();
  // Select the hero in Structure first (the last added section is selected).
  await page.getByRole('button', { name: 'Structure' }).tap();
  await page.getByRole('button', { name: /^Hero/ }).first().tap();
  await page.getByRole('button', { name: 'Panels' }).tap();
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: 'Upload', exact: true }).first().tap()]);
  await fc.setFiles(join(OUT, 'photo.png'));
  await sleep(1500);
  await page.getByRole('button', { name: 'Canvas' }).tap();
  const src = await frame.locator('section.wb-hero img').first().getAttribute('src');
  R.rec(G, 'Фото заменено касанием («Загрузить» в панели свойств)', (src ?? '').startsWith('data:image/png'), 'src = загруженный PNG', (src ?? '').slice(0, 30));
  await page.screenshot({ path: join(OUT, 'shots', 'phone-editor.png') });
  // Undo / redo by touch: photo, then the button text (the section was added in between).
  await page.getByRole('button', { name: 'Undo' }).tap();
  await sleep(500);
  const afterUndo = await frame.locator('section.wb-hero img').first().getAttribute('src');
  await page.getByRole('button', { name: 'Undo' }).tap();
  await sleep(500);
  const ctaUndo = await frame.locator('[data-wb-column] a').first().textContent();
  await page.getByRole('button', { name: 'Redo' }).tap();
  await page.getByRole('button', { name: 'Redo' }).tap();
  await sleep(500);
  const ctaRedo = await frame.locator('[data-wb-column] a').first().textContent();
  const srcRedo = await frame.locator('section.wb-hero img').first().getAttribute('src');
  R.rec(G, 'Отменить / Повторить касанием: фото и текст кнопки откатываются и возвращаются', afterUndo !== src && ctaUndo?.trim() !== 'Book a call' && ctaRedo?.trim() === 'Book a call' && srcRedo === src, 'откат и возврат', `после отмены: кнопка «${ctaUndo?.trim()}»; после повтора: «${ctaRedo?.trim()}»`);
  // Save failure → clear state, content kept → retry → saved → survives reload.
  await page.evaluate(() => { const w = window; w.__put = IDBObjectStore.prototype.put; IDBObjectStore.prototype.put = function () { throw new DOMException('Simulated quota error', 'QuotaExceededError'); }; });
  await sleep(700);
  await frame.locator('h1').first().tap();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Edited while storage fails');
  await page.keyboard.press('Escape');
  const retry = page.getByRole('button', { name: /Not saved — retry/ });
  await retry.waitFor({ timeout: 10000 });
  const kept = await frame.locator('h1', { hasText: 'Edited while storage fails' }).count();
  await page.screenshot({ path: join(OUT, 'shots', 'phone-save-failed.png') });
  R.rec(G, 'Сбой записи в хранилище: «Не сохранено — повторить», правка остаётся в редакторе', kept > 0, 'кнопка повтора, текст на холсте', `текст на месте: ${kept > 0}`);
  await page.evaluate(() => { IDBObjectStore.prototype.put = window.__put; });
  await retry.tap();
  await page.getByText('saved', { exact: true }).waitFor({ timeout: 10000 });
  await page.reload();
  await page.getByRole('listitem').filter({ hasText: 'My website' }).first().getByRole('button', { name: 'Open' }).tap();
  await frame.locator('h1').first().waitFor();
  const persisted = await frame.locator('h1', { hasText: 'Edited while storage fails' }).count();
  R.rec(G, '«Повторить» сохраняет; после перезагрузки правка на месте', persisted > 0, 'текст после перезагрузки', persisted ? 'сохранён' : 'потерян');
  R.rec(G, 'Нет ошибок JS', errors.length === 0, '0', errors.slice(0, 2).join(' | '));
  await ctx.close();

  // Device widths in the desktop editor re-lay the page (phone 1 column, desktop 3 columns).
  const dctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  const dp = await dctx.newPage();
  dp.on('dialog', (d) => d.accept());
  await dp.goto(st.url);
  // A separate browser context has its own storage: start a fresh project here.
  await dp.getByRole('button', { name: /^Create from scratch/ }).click();
  const df = dp.frameLocator('iframe[title="Canvas"]');
  await dp.getByRole('button', { name: '+ Add section' }).click();
  await dp.getByRole('dialog', { name: 'Section library' }).getByRole('button', { name: /^Hero/ }).click();
  await df.locator('h1').first().waitFor();
  await dp.getByRole('button', { name: '+ Add section' }).click();
  await dp.getByRole('dialog', { name: 'Section library' }).getByRole('button', { name: /^Features/ }).click();
  const cols = {};
  for (const w of [390, 768, 1280]) {
    await dp.getByRole('button', { name: new RegExp(`${w}px$`) }).click();
    await sleep(800);
    const iw = await dp.locator('iframe[title="Canvas"]').evaluate((f) => f.style.width);
    cols[w] = { iframe: iw, columns: await df.locator('main section ul').last().evaluate((u) => getComputedStyle(u).gridTemplateColumns.split(' ').length) };
    await dp.screenshot({ path: join(OUT, 'shots', `device-${w}.png`) });
  }
  R.rec('Редактор · режимы ширины', 'Телефон / Планшет / Компьютер перестраивают раскладку (колонки преимуществ)', cols[390].columns === 1 && cols[1280].columns === 3 && cols[390].iframe === '390px', '390 → 1 колонка, 1280 → 3', JSON.stringify(cols), 'Chromium 1440×900');
  await dctx.close();
  st.stop();
} catch (e) {
  R.rec('СБОЙ СЦЕНАРИЯ', String(e.message).split('\n')[0], false, 'без исключений', String(e.stack).split('\n').slice(0, 4).join(' | '));
} finally {
  R.save();
  stopAll();
  await browser.close();
  const failed = R.steps.filter((s) => s.status !== 'ПРОЙДЕНО').length;
  console.log(`\n${R.steps.length - failed}/${R.steps.length} passed`);
  process.exit(failed ? 1 : 0);
}
