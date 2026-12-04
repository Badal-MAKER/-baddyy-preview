// Wave 3, brief B2B-2 (ArcVanta, b2b-automation-integrator): checks the generic run cannot see.
//  · studio demo: the three hero tabs switch photo/description/link inside the demo (no site JS there);
//  · every export (HTML static, PHP php -S, Next build + start): tabs by click/touch and by keyboard (arrow keys),
//    one H1, desktop 42/58 grid, phone order heading → description → photo → tabs, annotations hidden at 390 px;
//  · path "tab → solution → request": tab 2 → its link → /solutions#line-control → "Discuss the project" →
//    the form has solution = Line control; a failed send (server 500) keeps every field; a real send is
//    confirmed by the server and the owner sees solution + description in /admin (HTML: the mailto body carries them);
//  · snapshots of / and /solutions at 390, 768, 1280 (full page) into <out>/shots.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/w3-arcvanta.mjs docs/evidence/catalog-w3/b2b/b2b-automation-integrator/extra
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, procs, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const ID = 'b2b-automation-integrator';
const OUT = resolve(process.argv[2] ?? `.e2e/w3-${ID}`);
const WORK = resolve('.e2e/w3-arcvanta-work');
const ZIPS = join(WORK, 'zips');
const EMAIL = 'owner@arcvanta.test';
const tokens = {};
rmSync(OUT, { recursive: true, force: true }); rmSync(WORK, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true }); mkdirSync(join(WORK, 'zips'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright); сайты из распакованных ZIP без сервисов Baddyy (HTML — статический сервер, PHP — php -S, Next — next build + start); студия — тестовая сборка';
const PASS = 'W3-arcvanta-pass!';
const DESC = 'W3 check: add an inline vision station to line L2, 40 parts per minute';
const TABS = [['quality-control', 'Inline machine-vision inspection'], ['line-control', 'One view of the whole line'], ['modernisation', 'Retrofit instead of replacement']];

/** Visible tab state inside a page or frame: which description and photo are shown. */
async function tabState(scope) {
  return scope.locator('.wb-tabs').first().evaluate((root) => {
    const vis = (el) => !!el && getComputedStyle(el).display !== 'none';
    const texts = [...root.querySelectorAll('.wb-tab-text')].map((el, i) => (vis(el) ? i : -1)).filter((i) => i >= 0);
    const media = [...root.querySelectorAll('.wb-tab-media')].map((el, i) => (vis(el) ? i : -1)).filter((i) => i >= 0);
    const shown = root.querySelector('.wb-tab-text:not([style*="none"])');
    const active = [...root.querySelectorAll('.wb-tab-text')].find(vis);
    return { texts, media, title: active?.querySelector('p')?.textContent?.trim() ?? '', href: active?.querySelector('a')?.getAttribute('href') ?? '', _: !!shown };
  });
}

async function adminLeads(browser, base, kind, token) {
  const adm = kind === 'php' ? '/admin/' : '/admin';
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  await page.goto(base + adm);
  await page.getByLabel('Setup token').fill(token);
  await page.getByLabel(/^Login|^Логин/).fill('owner');
  await page.getByLabel(/^Password/).fill(PASS);
  await page.locator('button', { hasText: /Create administrator|Создать администратора/ }).first().click();
  await page.getByText('owner · admin').first().waitFor({ timeout: 15000 }).catch(() => {});
  await page.goto(`${base}${adm}?p=leads`);
  await page.locator('h1').first().waitFor();
  const html = await page.content();
  await ctx.close();
  return html;
}

const browser = await chromium.launch();
try {
  // ---------------------------------------------------------------- studio: demo tabs + export tokens
  const st = await studioServer('dist');
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('dialog', (d) => d.accept());
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: /^B2B \d/ }).click();
  const card = page.locator('#templates li').filter({ hasText: 'B2B · Automation integrator' });
  await card.getByRole('button', { name: 'View demo', exact: true }).click();
  const dlg = page.getByRole('dialog', { name: 'Demo: B2B · Automation integrator' });
  const demo = dlg.frameLocator('iframe');
  await demo.locator('h1').first().waitFor();
  const demoStates = [];
  for (let i = 0; i < 3; i++) { await demo.locator(`label[data-tab="${i}"]`).click(); await sleep(150); demoStates.push(await tabState(demo)); }
  const demoOk = demoStates.every((s, i) => s.texts.join() === String(i) && s.media.join() === String(i) && s.href.endsWith(`#${TABS[i][0]}`));
  R.rec('Студия', 'Демо: три вкладки переключают фото, описание и ссылку на решение (без скриптов сайта)', demoOk, 'вкладка i → фото i, текст i, ссылка #решение', demoStates.map((s) => `${s.texts}/${s.media} ${s.href}`).join(' · '), ENV);
  await dlg.locator('iframe').screenshot({ path: join(OUT, 'shots', `${ID}-demo-tab2.png`) });
  // Project from the demo, /admin on, site e-mail, three exports (setup tokens for the /admin check).
  await dlg.getByRole('button', { name: 'Use template', exact: true }).click();
  await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
  const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
  await panel('Data');
  await page.getByLabel(/Include \/admin/).check();
  await panel('SEO');
  await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
  await page.getByLabel('E-mail').fill(EMAIL);
  await sleep(800);
  await panel('Export');
  for (const [i, kind] of ['html', 'php', 'next'].entries()) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    await dl.saveAs(join(ZIPS, `${ID}-${kind}.zip`));
    if (kind !== 'html') {
      const prev = tokens.php ?? '';
      await page.waitForFunction((pv) => { const c = document.querySelector('code'); return !!c && c.textContent.trim().length > 10 && c.textContent.trim() !== pv; }, prev, { timeout: 20000 });
      tokens[kind] = (await page.locator('code').first().textContent())?.trim();
    }
    await sleep(400);
  }
  R.rec('Студия', 'Проект из демо, /admin, e-mail сайта, экспорт HTML / PHP / Next.js', !!tokens.php && !!tokens.next, '3 ZIP, 2 токена', `токены: ${Object.keys(tokens).join(', ')}`, ENV);
  await ctx.close(); st.stop();

  // ---------------------------------------------------------------- exports
  for (const kind of ['html', 'php', 'next']) {
    const label = kind === 'next' ? 'Next.js' : kind.toUpperCase();
    const dir = join(WORK, kind);
    unzipTo(join(ZIPS, `${ID}-${kind}.zip`), dir);
    let base;
    if (kind === 'html') base = staticServer(dir);
    else if (kind === 'php') base = await runPhp(dir);
    else { const n = await runNext(dir, join(WORK, 'next-build.log')); if (!n.ok) { R.rec(label, 'Сборка', false, 'next build', 'не удалась', ENV); continue; } base = n.url; }
    const url = (p) => base + (p === '/' ? '/' : kind === 'next' ? p : `${p}/`);
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 }, hasTouch: true });
    const p = await c2.newPage();
    const jsErr = [];
    p.on('pageerror', (e) => jsErr.push(e.message));
    await p.goto(url('/'));
    // Tabs by touch (tap) and by keyboard.
    const tapStates = [];
    for (const i of [1, 2, 0]) { await p.locator(`label[data-tab="${i}"]`).tap(); await sleep(150); tapStates.push(await tabState(p)); }
    const tapOk = [1, 2, 0].every((i, k) => tapStates[k].texts.join() === String(i) && tapStates[k].media.join() === String(i));
    R.rec(label, 'Вкладки касанием: каждая переключает фото, описание и ссылку', tapOk, '1, 2, 0', tapStates.map((s) => `${s.texts}/${s.media}`).join(' · '), ENV);
    await p.locator('input.wb-tab-input').first().focus();
    const keyStates = [];
    for (let k = 0; k < 3; k++) { await p.keyboard.press('ArrowRight'); await sleep(150); keyStates.push(await tabState(p)); }
    const focusRing = await p.evaluate(() => getComputedStyle(document.querySelector('.wb-tabs label[data-tab="0"]')).outlineStyle);
    const keyOk = keyStates.map((s) => s.texts.join()).join() === '1,2,0';
    R.rec(label, 'Вкладки с клавиатуры: Tab на группу, стрелки переключают по кругу; фокус виден', keyOk && focusRing !== 'none', '1,2,0 и контур фокуса', `${keyStates.map((s) => s.texts.join()).join(',')}; контур: ${focusRing}`, ENV);
    // Layout: 42/58 on desktop, one H1.
    const layout = await p.evaluate(() => {
      const g = document.querySelector('.wb-tabs-grid'); const cols = getComputedStyle(g).gridTemplateColumns.split(' ').map(parseFloat);
      return { ratio: Math.round((cols[0] / (cols[0] + cols[1])) * 100), h1: document.querySelectorAll('h1').length };
    });
    R.rec(label, 'Десктоп 1280: первый экран 42/58, один H1', Math.abs(layout.ratio - 42) <= 2 && layout.h1 === 1, '≈ 42 %, 1 H1', `${layout.ratio} %, H1: ${layout.h1}`, ENV);
    // Path: tab 2 → solution → request.
    await p.locator('label[data-tab="1"]').click();
    await p.locator('.wb-tab-text[data-tab="1"] a').click();
    await p.waitForLoadState();
    // Smooth scrolling: give the jump to the anchor up to 3 s to finish before measuring.
    await p.waitForFunction(() => Math.abs(document.getElementById('line-control')?.getBoundingClientRect().top ?? 9999) < 200, null, { timeout: 3000 }).catch(() => {});
    const atAnchor = await p.evaluate(() => ({ hash: location.hash, path: location.pathname, top: Math.round(document.getElementById('line-control')?.getBoundingClientRect().top ?? 9999) }));
    await p.locator('#line-control a', { hasText: 'Discuss the project' }).click();
    await p.waitForLoadState();
    await sleep(300);
    const sol = await p.locator('form[data-wb-form] select[name="solution"]').inputValue();
    R.rec(label, 'Путь: вкладка «Управление линией» → /solutions#line-control → «Обсудить проект» → в заявке выбрано решение', atAnchor.hash === '#line-control' && Math.abs(atAnchor.top) < 200 && sol === 'Line control', '#line-control у верха окна; solution = Line control', `${atAnchor.path}${atAnchor.hash} (top ${atAnchor.top}); solution = ${sol}`, ENV);
    const form = p.locator('form[data-wb-form]').first();
    await form.locator('select[name="industry"]').selectOption('Food and beverage');
    await form.locator('input[name="line_type"]').fill('Bottling, 4 filling lines');
    await form.locator('textarea[name="message"]').fill(DESC);
    await form.locator('input[name="deadline"]').fill('Q2 2027');
    await form.locator('input[name="email"]').fill('engineer@example.org');
    await form.locator('input[type="checkbox"]').check();
    const values = async () => form.evaluate((f) => Object.fromEntries(['solution', 'industry', 'line_type', 'message', 'deadline', 'email'].map((n) => [n, f.elements.namedItem(n).value])));
    const before = await values();
    if (kind === 'html') {
      const mail = [];
      p.on('request', (r) => { if (r.url().startsWith('mailto:')) mail.push(r.url()); });
      p.on('framenavigated', (f) => { if (f.url().startsWith('mailto:')) mail.push(f.url()); });
      await form.locator('[type=submit]').click();
      await sleep(800);
      const body = decodeURIComponent((mail[0] ?? '').split('body=')[1] ?? '');
      const okMail = /solution: Line control/.test(body) && body.includes(DESC) && mail[0].startsWith(`mailto:${encodeURIComponent(EMAIL)}`);
      R.rec(label, 'Заявка: письмо на e-mail сайта содержит выбранное решение и описание задачи (ложного «успеха» нет)', okMail, 'solution: Line control + описание', body.replace(/\n/g, ' | ').slice(0, 160) || 'mailto не перехвачен', ENV);
    } else {
      await sleep(3500);
      await p.route('**/*', (r) => (r.request().method() === 'POST' ? r.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' }) : r.continue()));
      await form.locator('[type=submit]').click();
      await form.locator('.wb-form-status[data-state="error"]').waitFor({ timeout: 15000 }).catch(() => {});
      await p.unroute('**/*');
      const after = await values();
      const err = (await form.locator('.wb-form-status').textContent())?.trim() ?? '';
      const kept = JSON.stringify(after) === JSON.stringify(before);
      R.rec(label, 'Ошибка отправки (сервер 500): показана ошибка, все поля сохранены', /Could not|Не удалось/.test(err) && kept, 'ошибка + поля как были', `${err.slice(0, 50)}; поля сохранены: ${kept}`, ENV);
      await form.locator('[type=submit]').click();
      await form.locator('.wb-form-status[data-state="ok"]').waitFor({ timeout: 20000 }).catch(() => {});
      const ok = (await form.locator('.wb-form-status').textContent())?.trim() ?? '';
      R.rec(label, 'Успех показан только после подтверждения сервера', /Thank you/.test(ok), '«Thank you…»', ok.slice(0, 80), ENV);
      const leads = await adminLeads(browser, base, kind, tokens[kind]);
      const got = leads.includes('Line control') && leads.includes(DESC) && leads.includes('engineer@example.org');
      R.rec(label, 'Получатель (/admin → Заявки): видны выбранное решение, описание задачи и рабочий e-mail', got, 'Line control + описание + e-mail', `решение: ${leads.includes('Line control')}; описание: ${leads.includes(DESC)}; e-mail: ${leads.includes('engineer@example.org')}`, ENV);
    }
    // Phone: order and hidden annotations.
    const c3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const m = await c3.newPage();
    await m.goto(url('/'));
    const order = await m.evaluate(() => {
      const y = (el) => (el ? el.getBoundingClientRect().top + scrollY : -1);
      const root = document.querySelector('.wb-tabs');
      return { h1: y(root.querySelector('h1')), desc: y(root.querySelector('h1').parentElement.querySelector('p:last-child')), photo: y(root.querySelector('.wb-tab-media img')), tabs: y(root.querySelector('label[data-tab="0"]')),
        notes: [...root.querySelectorAll('.wb-tab-media ul')].every((u) => getComputedStyle(u).display === 'none'), overflow: document.documentElement.scrollWidth > innerWidth + 1 };
    });
    const orderOk = order.h1 < order.desc && order.desc < order.photo && order.photo < order.tabs && order.notes && !order.overflow;
    R.rec(label, 'Телефон 390: заголовок → описание → фото → вкладки; аннотации на фото скрыты; без переполнения', orderOk, 'по возрастанию, скрыты', JSON.stringify(order), ENV);
    for (const w of [390, 768, 1280]) {
      const c4 = await browser.newContext({ viewport: { width: w, height: 900 } });
      const q = await c4.newPage();
      for (const path of ['/', '/solutions']) {
        await q.goto(url(path));
        await q.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } window.scrollTo(0, 0); });
        await q.waitForLoadState('networkidle');
        await q.screenshot({ path: join(OUT, 'shots', `${ID}-${kind}-${path === '/' ? 'home' : 'solutions'}-${w}.png`), fullPage: true });
      }
      await c4.close();
    }
    R.rec(label, 'Без ошибок JS', jsErr.length === 0, '0', jsErr.slice(0, 2).join(' | '), ENV);
    await c3.close(); await c2.close();
    R.save();
    stopAll(); procs.length = 0;
  }
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
