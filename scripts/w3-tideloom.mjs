// Wave 3, brief E-commerce-1 (Tide & Loom, shop-bedding-sets): checks the generic run cannot see.
//  · studio demo before a project: the set builder recalculates inside the demo (site script runs there);
//  · every export (HTML static, PHP php -S, Next build + start): fabric card → builder with that fabric → size →
//    contents → running list with sizes in cm and demo total; unavailable combinations explained and impossible to
//    add; size guide and back keeps the choice; cart keeps whole sets after reload, edit without a duplicate,
//    remove; catalogue filter by fabric × type with empty state; percale set page → builder; order request with
//    every set, city and contact; a failed send (500) keeps fields and cart; success only after the server
//    confirms; the owner sees all pieces in /admin (HTML: in the mailto body); phone 390 layout;
//    snapshots of /, /build-set and /cart at 390, 768, 1280.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/w3-tideloom.mjs docs/evidence/catalog-w3/ecommerce/shop-bedding-sets/extra
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, procs, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const ID = 'shop-bedding-sets';
const OUT = resolve(process.argv[2] ?? `.e2e/w3-${ID}`);
const WORK = resolve('.e2e/w3-tideloom-work');
const ZIPS = join(WORK, 'zips');
const EMAIL = 'owner@tideloom.test';
const tokens = {};
rmSync(OUT, { recursive: true, force: true }); rmSync(WORK, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true }); mkdirSync(join(WORK, 'zips'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright); сайты из распакованных ZIP без сервисов Baddyy (HTML — статический сервер, PHP — php -S, Next — next build + start); студия — тестовая сборка';
const PASS = 'W3-tideloom-pass!';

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



async function summary(p) {
  return p.locator('form[data-wb-shop="builder"]').evaluate((f) => ({
    lines: [...f.querySelectorAll('.wb-shop-summary li')].map((x) => x.textContent.trim()),
    total: f.querySelector('.wb-shop-total')?.textContent?.trim() ?? '', disabled: f.querySelector('.wb-shop-add').disabled,
    msg: f.querySelector('.wb-shop-msg')?.hidden ? '' : (f.querySelector('.wb-shop-msg')?.textContent?.trim() ?? ''), button: f.querySelector('.wb-shop-add').textContent.trim(),
    size: f.querySelector('input[name$="-size"]:checked')?.value ?? '', fabric: f.querySelector('input[name$="-fabric"]:checked')?.value ?? '', color: f.querySelector('input[name$="-color"]:checked')?.value ?? '',
  }));
}
const pick = async (p, group, value) => { await p.locator(`form[data-wb-shop="builder"] label:not([hidden]) > input[name$="-${group}"][value="${value}"]`).check(); await sleep(120); };
const qty = async (p, key, n) => { await p.locator(`form[data-wb-shop="builder"] input[name="qty-${key}"]`).fill(String(n)); await sleep(120); };
const cartSets = async (p) => p.locator('.wb-shop-set').evaluateAll((els) => els.map((e) => e.innerText.replace(/\s+/g, ' ').trim()));

const browser = await chromium.launch();
let cartSnapshot = null;
try {
  // ---------------------------------------------------------------- studio: demo before a project + export tokens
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
  await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: /^E-commerce \d/ }).click();
  const card = page.locator('#templates li').filter({ hasText: 'E-commerce · Bedding set builder' });
  await card.getByRole('button', { name: 'View demo', exact: true }).click();
  const dlg = page.getByRole('dialog', { name: 'Demo: E-commerce · Bedding set builder' });
  await dlg.frameLocator('iframe').locator('h1').first().waitFor();
  await dlg.getByRole('group', { name: 'Demo page' }).getByRole('button', { name: '/build-set', exact: true }).click();
  const demo = dlg.frameLocator('iframe');
  await demo.locator('form[data-wb-shop="builder"]').waitFor();
  await demo.locator('input[name$="-size"][value="king"]').check(); await demo.locator('input[name$="-fabric"][value="linen"]').check(); await sleep(150);
  await demo.locator('input[name$="-color"][value="Oat"]').check(); await sleep(200);
  const dtotal = (await demo.locator('.wb-shop-total').textContent().catch(() => ''))?.trim();
  R.rec('Студия', 'Демо до создания проекта: сборка пересчитывает состав и демо-сумму', /256/.test(dtotal ?? ''), 'Demo total: €256 (лён, кинг, 1+1+2)', dtotal || 'нет итога', ENV);
  await dlg.locator('iframe').screenshot({ path: join(OUT, 'shots', `${ID}-demo-build.png`) });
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

  for (const kind of ['html', 'php', 'next']) {
    const label = kind === 'next' ? 'Next.js' : kind.toUpperCase();
    const dir = join(WORK, kind);
    unzipTo(join(ZIPS, `${ID}-${kind}.zip`), dir);
    let base;
    if (kind === 'html') base = staticServer(dir);
    else if (kind === 'php') base = await runPhp(dir);
    else { const n = await runNext(dir, join(WORK, 'next-build.log')); if (!n.ok) { R.rec(label, 'Сборка', false, 'next build', 'не удалась', ENV); continue; } base = n.url; }
    const url = (p) => base + (p === '/' ? '/' : kind === 'next' ? p : `${p}/`);
    const c2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const p = await c2.newPage();
    const jsErr = [];
    p.on('pageerror', (e) => jsErr.push(e.message));
    // Fabric card → builder with the fabric selected.
    await p.goto(url('/'));
    await p.locator('main a[href*="fabric=linen"]').first().click();
    await p.waitForLoadState(); await sleep(300);
    let s0 = await summary(p);
    R.rec(label, 'Карточка ткани «Linen» → сборка с выбранной тканью', s0.fabric === 'linen', 'fabric = linen', `fabric = ${s0.fabric}; ${new URL(p.url()).pathname}${new URL(p.url()).search}`, ENV);
    await pick(p, 'size', 'king'); await pick(p, 'color', 'Oat');
    s0 = await summary(p);
    const okList = s0.lines.length === 3 && s0.lines.some((l) => /Fitted sheet × 1 — 160 × 200 × 35 cm/.test(l)) && s0.lines.some((l) => /Duvet cover × 1 — 200 × 220 cm/.test(l)) && s0.lines.some((l) => /Pillowcases × 2 — 50 × 70 cm/.test(l)) && /€256/.test(s0.total) && !s0.disabled;
    R.rec(label, 'Размер «King» + цвет → перечень с размерами в см и демо-суммой', okList, '3 позиции с см, €256', `${s0.lines.join(' | ')}; ${s0.total}`, ENV);
    await qty(p, 'pillow', 4);
    const s4 = await summary(p);
    R.rec(label, 'Изменение состава пересчитывает сумму', /€314/.test(s4.total), '4 наволочки → €314', s4.total, ENV);
    await qty(p, 'pillow', 2);
    // Unavailable combinations.
    await pick(p, 'size', 'superking');
    const su = await summary(p);
    await qty(p, 'duvet', 0);
    const su2 = await summary(p);
    await qty(p, 'duvet', 1); await pick(p, 'fabric', 'sateen'); await pick(p, 'color', 'Ivory'); await pick(p, 'size', 'single');
    const ss = await summary(p);
    const before = (await p.evaluate(() => localStorage.getItem('wb-shop-cart'))) ?? '[]';
    await p.locator('.wb-shop-add').click({ force: true }).catch(() => {});
    const after = (await p.evaluate(() => localStorage.getItem('wb-shop-cart'))) ?? '[]';
    R.rec(label, 'Недоступные сочетания объясняются до добавления и не добавляются', su.disabled && /out of stock/.test(su.msg) && !su2.disabled && ss.disabled && /not made for 90 × 200/.test(ss.msg) && before === after, 'лён + super king + пододеяльник → блок; без пододеяльника → можно; сатин + single → блок; корзина не изменилась', `linen/superking: ${su.disabled ? 'блок' : '—'} «${su.msg.slice(0, 40)}…»; без пододеяльника: ${su2.disabled ? 'блок' : 'можно'}; sateen/single: ${ss.disabled ? 'блок' : '—'}; корзина та же: ${before === after}`, ENV);
    // Back to a valid choice, size guide round trip keeps it.
    await pick(p, 'fabric', 'linen'); await pick(p, 'color', 'Oat'); await pick(p, 'size', 'king');
    await p.locator('main a[href*="size-guide"]').first().click(); await p.waitForLoadState();
    const guide = await p.locator('main').innerText();
    await p.locator('main a[href*="build-set"]').last().click(); await p.waitForLoadState(); await sleep(300);
    const back = await summary(p);
    R.rec(label, 'Гид по размерам (матрас, борт простыни, пододеяльник, наволочки) → обратно в сборку: выбор сохранён', /pocket 35 cm/.test(guide) && back.size === 'king' && back.fabric === 'linen' && back.color === 'Oat', 'king / linen / Oat', `${back.size} / ${back.fabric} / ${back.color}`, ENV);
    // Add → cart → reload → edit without duplicate → second set → remove.
    await p.locator('.wb-shop-add').click(); await sleep(200);
    await p.goto(url('/cart')); await sleep(300);
    let sets = await cartSets(p);
    await p.reload(); await sleep(300);
    const afterReload = await cartSets(p);
    const okCart = sets.length === 1 && /Linen, Oat — King/.test(sets[0]) && /Fitted sheet — Linen, Oat — 160 × 200 × 35 cm — 1 pcs/.test(sets[0]) && /Pillowcases — Linen, Oat — 50 × 70 cm — 2 pcs/.test(sets[0]) && afterReload.length === 1;
    R.rec(label, 'Корзина: комплект целиком (ткань, цвет, размер, кол-во каждого изделия); после перезагрузки на месте', okCart, '1 комплект, 3 позиции', `${sets[0]?.slice(0, 150)}…; после перезагрузки: ${afterReload.length}`, ENV);
    await p.locator('.wb-shop-set a', { hasText: 'Edit this set' }).click(); await p.waitForLoadState(); await sleep(300);
    const ed = await summary(p);
    await qty(p, 'pillow', 4);
    await p.locator('.wb-shop-add').click(); await sleep(200);
    await p.goto(url('/cart')); await sleep(300);
    sets = await cartSets(p);
    R.rec(label, 'Правка комплекта из корзины: «Update set in cart», без дубликата', /Update set/.test(ed.button) && ed.size === 'king' && sets.length === 1 && /Pillowcases — Linen, Oat — 50 × 70 cm — 4 pcs/.test(sets[0]), '1 комплект, 4 наволочки', `кнопка: ${ed.button}; комплектов: ${sets.length}`, ENV);
    await p.goto(base + (kind === 'next' ? '/build-set' : '/build-set/') + '?fabric=percale'); await sleep(300);
    await pick(p, 'size', 'double'); await pick(p, 'color', 'White');
    await p.locator('.wb-shop-add').click(); await sleep(200);
    await p.goto(url('/cart')); await sleep(300);
    const two = (await cartSets(p)).length;
    await p.locator('.wb-shop-set').nth(1).locator('.wb-shop-remove').click(); await sleep(200);
    const one = (await cartSets(p)).length;
    R.rec(label, 'Второй комплект добавляется отдельно; «Remove» удаляет комплект', two === 2 && one === 1, '2 → 1', `${two} → ${one}`, ENV);
    cartSnapshot = await p.evaluate(() => localStorage.getItem('wb-shop-cart'));
    // Catalogue filter + percale set page.
    await p.goto(url('/bedding')); await sleep(200);
    const vis = async () => p.locator('.wb-cat-item').evaluateAll((els) => els.filter((e) => getComputedStyle(e).display !== 'none').length);
    const emptyVis = async () => p.locator('.wb-cat-empty').evaluateAll((els) => els.some((e) => getComputedStyle(e).display !== 'none'));
    const all = await vis();
    await p.locator('label[data-c="f-1"]').click(); const lin = await vis();
    await p.locator('label[data-c="t-2"]').click(); const linDuvet = await vis(); const emp = await emptyVis();
    await p.locator('label[data-c="f-0"]').click(); const perDuvet = await vis();
    R.rec(label, 'Каталог: фильтр по ткани и типу; пустое состояние для сочетания без позиций', all === 6 && lin === 2 && linDuvet === 0 && emp && perDuvet === 1, '6 → лён 2 → лён+пододеяльник 0 (пусто) → перкаль+пододеяльник 1', `${all} → ${lin} → ${linDuvet}${emp ? ' (пусто)' : ''} → ${perDuvet}`, ENV);
    await p.locator('label[data-c="f-all"]').click(); await p.locator('label[data-c="t-all"]').click();
    await p.locator('.wb-cat-item a[href*="/bedding/percale-set"]').click(); await p.waitForLoadState();
    const pd = await p.evaluate(() => ({ h1: document.querySelector('h1')?.textContent?.trim(), cta: [...document.querySelectorAll('main a')].find((a) => /Build this set/.test(a.textContent))?.getAttribute('href') }));
    R.rec(label, 'Комплект из перкаля: подробная карточка → «Build this set» ведёт в сборку с перкалем', /Percale bedding set/.test(pd.h1 ?? '') && /fabric=percale/.test(pd.cta ?? ''), 'H1 + /build-set?fabric=percale', `${pd.h1}; ${pd.cta}`, ENV);
    // Order request.
    await p.goto(url('/order')); await sleep(300);
    const form = p.locator('form[data-wb-form]').first();
    const cartText = await form.locator('textarea[name="cart"]').inputValue();
    R.rec(label, 'Заявка: поле «Sets from your cart» заполнено всем составом (только чтение)', /Linen, Oat — King/.test(cartText) && /Fitted sheet × 1/.test(cartText) && /Pillowcases × 4/.test(cartText) && (await form.locator('textarea[name="cart"]').getAttribute('readonly')) !== null, 'комплект и позиции', cartText.replace(/\n/g, ' | ').slice(0, 160), ENV);
    await form.locator('input[name="name"]').fill('W3 Tide buyer');
    await form.locator('input[name="email"]').fill('buyer@example.org');
    await form.locator('input[name="city"]').fill('Bristol');
    await form.locator('input[type="checkbox"]').check();
    const vals = async () => form.evaluate((f) => ['cart', 'name', 'email', 'city'].map((n) => f.elements.namedItem(n).value).join('|'));
    const v0 = await vals();
    if (kind === 'html') {
      const mail = [];
      p.on('request', (r) => { if (r.url().startsWith('mailto:')) mail.push(r.url()); });
      p.on('framenavigated', (fr) => { if (fr.url().startsWith('mailto:')) mail.push(fr.url()); });
      await form.locator('[type=submit]').click(); await sleep(800);
      const body = decodeURIComponent((mail[0] ?? '').split('body=')[1] ?? '');
      R.rec(label, 'Получатель (письмо на e-mail сайта): все позиции, город и контакт; корзина не очищена без подтверждения', /Fitted sheet × 1/.test(body) && /Duvet cover × 1/.test(body) && /Pillowcases × 4/.test(body) && /city: Bristol/.test(body) && body.includes('buyer@example.org') && (await p.evaluate(() => localStorage.getItem('wb-shop-cart'))) !== '[]', 'всё в письме', body.replace(/\n/g, ' | ').slice(0, 200) || 'mailto не перехвачен', ENV);
    } else {
      await sleep(3500);
      await p.route('**/*', (r) => (r.request().method() === 'POST' ? r.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' }) : r.continue()));
      await form.locator('[type=submit]').click();
      await form.locator('.wb-form-status[data-state="error"]').waitFor({ timeout: 15000 }).catch(() => {});
      await p.unroute('**/*');
      const kept = (await vals()) === v0 && (await p.evaluate(() => localStorage.getItem('wb-shop-cart'))) === cartSnapshot;
      R.rec(label, 'Сбой отправки (500): ошибка показана, поля и корзина сохранены', kept && /Could not/.test((await form.locator('.wb-form-status').textContent()) ?? ''), 'поля и корзина как были', `сохранено: ${kept}`, ENV);
      await form.locator('[type=submit]').click();
      await form.locator('.wb-form-status[data-state="ok"]').waitFor({ timeout: 20000 }).catch(() => {});
      const ok = (await form.locator('.wb-form-status').textContent())?.trim() ?? '';
      const cleared = (await p.evaluate(() => localStorage.getItem('wb-shop-cart'))) === '[]';
      R.rec(label, 'Успех только после подтверждения сервера; затем корзина очищена', /Thank you/.test(ok) && cleared, '«Thank you…» + корзина пуста', `${ok.slice(0, 50)}; корзина пуста: ${cleared}`, ENV);
      const leads = await adminLeads(browser, base, kind, tokens[kind]);
      const got = ['Linen, Oat — King', 'Fitted sheet × 1', 'Duvet cover × 1', 'Pillowcases × 4', 'Bristol', 'buyer@example.org'].every((t) => leads.includes(t));
      R.rec(label, 'Получатель (/admin → Заявки): все позиции комплекта, город и контакт', got, 'всё на месте', got ? 'да' : 'не всё', ENV);
    }
    // Phone layout.
    const c3 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const m = await c3.newPage();
    await m.goto(url('/'));
    const lay = await m.evaluate(() => {
      const hero = document.querySelector('.wb-hero'); const img = hero.querySelector('img'); const h1 = hero.querySelector('h1');
      const cards = [...document.querySelectorAll('main section')[1].querySelectorAll('li')].map((li) => Math.round(li.getBoundingClientRect().left));
      return { panelBelow: h1.getBoundingClientRect().top > img.getBoundingClientRect().bottom - 1, oneColumn: new Set(cards).size === 1, overflow: document.documentElement.scrollWidth > innerWidth + 1, menu: !!document.querySelector('header details, header button, header summary') };
    });
    R.rec(label, 'Телефон 390: панель с заголовком под фото, карточки в один столбец, меню в шапке, без горизонтальной прокрутки', lay.panelBelow && lay.oneColumn && lay.menu && !lay.overflow, 'всё да', JSON.stringify(lay), ENV);
    for (const w of [390, 768, 1280]) {
      const c4 = await browser.newContext({ viewport: { width: w, height: 900 } });
      await c4.addInitScript((v) => { try { localStorage.setItem('wb-shop-cart', v); localStorage.setItem('wb-shop-selection', JSON.stringify({ size: 'king', fabric: 'linen', color: 'Oat', qty: { sheet: 1, duvet: 1, pillow: 2 } })); } catch (e) { void e; } }, cartSnapshot ?? '[]');
      const q = await c4.newPage();
      for (const path of ['/', '/build-set', '/cart']) {
        await q.goto(url(path));
        await q.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } window.scrollTo(0, 0); });
        await q.waitForLoadState('networkidle');
        await q.screenshot({ path: join(OUT, 'shots', `${ID}-${kind}-${path === '/' ? 'home' : path.slice(1)}-${w}.png`), fullPage: true });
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
