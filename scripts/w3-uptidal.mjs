// Wave 3, brief SaaS-1 (Uptidal, saas-status-monitoring): checks the generic run cannot see.
//  · studio demo (before a project exists): period switch and service filter work inside the demo;
//  · every export (HTML static, PHP php -S, Next build + start): period 7/30 by tap and keyboard updates history
//    and summary; service filter updates the incidents, empty state for a service without incidents; the
//    incident link opens /status/api-delay (stages Detected / Fixing / Resolved as text) and leads back to /status;
//    pricing → access form with the plan selected; failed send (500) keeps fields; confirmed success; the owner
//    sees plan, scenario and e-mail in /admin (HTML: the mailto body carries them); phone 390: state → history →
//    incidents, no horizontal scroll; snapshots of / and /status at 390, 768, 1280.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/w3-uptidal.mjs docs/evidence/catalog-w3/saas/saas-status-monitoring/extra
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, procs, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const ID = 'saas-status-monitoring';
const OUT = resolve(process.argv[2] ?? `.e2e/w3-${ID}`);
const WORK = resolve('.e2e/w3-uptidal-work');
const ZIPS = join(WORK, 'zips');
const EMAIL = 'owner@uptidal.test';
const tokens = {};
rmSync(OUT, { recursive: true, force: true }); rmSync(WORK, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true }); mkdirSync(join(WORK, 'zips'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright); сайты из распакованных ZIP без сервисов Baddyy (HTML — статический сервер, PHP — php -S, Next — next build + start); студия — тестовая сборка';
const PASS = 'W3-uptidal-pass!';
const NOTE = 'W3 check: 14 services across two regions';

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


/** Visible board state: which period block is shown, its uptime text, visible incidents and empty state. */
async function board(scope) {
  return scope.locator('.wb-status').first().evaluate((root) => {
    const vis = (el) => !!el && getComputedStyle(el).display !== 'none';
    const per = [...root.querySelectorAll('.wb-st-period')].map((el, i) => (vis(el) ? i : -1)).filter((i) => i >= 0);
    const shown = root.querySelector(`.wb-st-period[data-per="${per[0]}"]`);
    return {
      per: per.join(), uptime: shown?.querySelector('.text-3xl')?.textContent?.trim() ?? '', summary: shown?.querySelector('p:last-child')?.textContent?.trim() ?? '', bars: shown?.querySelectorAll('ol li').length ?? 0,
      inc: [...root.querySelectorAll('.wb-st-inc')].filter(vis).length, empty: [...root.querySelectorAll('.wb-st-empty')].some(vis),
    };
  });
}
async function exercise(scope, label, where) {
  const b0 = await board(scope);
  await scope.locator('label[data-per-label="0"]').first().click(); await sleep(150);
  const b7 = await board(scope);
  await scope.locator('label[data-per-label="1"]').first().click(); await sleep(150);
  const b30 = await board(scope);
  R.rec(label, `${where}: переключатель «7 / 30 дней» обновляет историю и сводку`, b0.per === '1' && b7.per === '0' && b7.bars === 7 && /99[.,]996/.test(b7.uptime) && b30.per === '1' && b30.bars === 30 && /99[.,]98/.test(b30.uptime), '30 д → 7 д (7 столбцов, 99.996%) → 30 д (30, 99.98%)', `${b0.per}→${b7.per} (${b7.bars}, ${b7.uptime}) → ${b30.per} (${b30.bars}, ${b30.uptime}); сводка: ${b7.summary.slice(0, 40)}…`, ENV);
  const f = {};
  for (const [k, sel] of [['api', '0'], ['app', '1'], ['page', '2'], ['all', 'all']]) { await scope.locator(`label[data-svc-label="${sel}"]`).first().click(); await sleep(150); f[k] = await board(scope); }
  const ok = f.api.inc === 2 && !f.api.empty && f.app.inc === 0 && f.app.empty && f.page.inc === 1 && f.all.inc === 3 && !f.all.empty;
  R.rec(label, `${where}: фильтр по сервису обновляет инциденты; у «App» — пустое состояние`, ok, 'API 2 · App 0 + пусто · Status page 1 · All 3', `API ${f.api.inc} · App ${f.app.inc}${f.app.empty ? ' + пусто' : ''} · Status page ${f.page.inc} · All ${f.all.inc}`, ENV);
}

const browser = await chromium.launch();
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
  await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: /^SaaS \/ IT \d/ }).click();
  const card = page.locator('#templates li').filter({ hasText: 'SaaS · Uptime & status page' });
  await card.getByRole('button', { name: 'View demo', exact: true }).click();
  const dlg = page.getByRole('dialog', { name: 'Demo: SaaS · Uptime & status page' });
  const demo = dlg.frameLocator('iframe');
  await demo.locator('h1').first().waitFor();
  await exercise(demo, 'Студия', 'Демо до создания проекта');
  await dlg.locator('iframe').screenshot({ path: join(OUT, 'shots', `${ID}-demo-home.png`) });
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
    const h1 = await p.locator('h1').allTextContents();
    R.rec(label, 'Главная: один H1 из двух строк (белая + лавандовая), кнопки «Request access» и «View demo», панель с пометкой «Demonstration data»', h1.length === 1 && /Know what.s down/.test(h1[0]) && /Show what.s fixed/.test(h1[0]) && (await p.getByText('Demonstration data').count()) > 0 && (await p.locator('main a[href^="/access"]').count()) > 0, '1 H1, обе строки, пометка', `${h1.join(' | ')}`, ENV);
    await exercise(p, label, 'Главная');
    // Keyboard: Tab reaches the period radios; arrow keys switch.
    await p.locator('.wb-status input.wb-per-1').focus();
    await p.keyboard.press('ArrowLeft'); await sleep(150);
    const kb = await board(p);
    await p.keyboard.press('ArrowRight'); await sleep(150);
    const kb2 = await board(p);
    const ring = await p.evaluate(() => getComputedStyle(document.querySelector('.wb-status label[data-per-label="1"]')).outlineStyle);
    R.rec(label, 'Клавиатура: стрелки переключают период, фокус виден', kb.per === '0' && kb2.per === '1' && ring !== 'none', '0 затем 1, контур', `${kb.per} → ${kb2.per}; контур: ${ring}`, ENV);
    // /status → incident → back.
    await p.goto(url('/status'));
    await exercise(p, label, '/status');
    const svcs = await p.locator('.wb-status ul li').allTextContents();
    R.rec(label, '/status: сервисы API, App, Status page с состоянием (иконка + «Operational») и доступностью', svcs.length === 3 && svcs.every((t) => /Operational/.test(t) && /%/.test(t)), '3 сервиса, текст + %', svcs.map((t) => t.replace(/\s+/g, ' ').trim()).join(' | '), ENV);
    await p.locator('label[data-svc-label="all"]').first().click();
    await p.locator('.wb-st-inc a[href*="/status/api-delay"]').first().click();
    await p.waitForLoadState();
    const inc = await p.evaluate(() => ({ path: location.pathname, h1: document.querySelectorAll('h1').length, h2: [...document.querySelectorAll('main h2')].map((x) => x.textContent.trim()), back: [...document.querySelectorAll('main a')].find((a) => /^←/.test(a.textContent.trim()))?.getAttribute('href') ?? '' }));
    const stagesOk = ['Detected', 'Fixing', 'Resolved'].every((w) => inc.h2.some((t) => t.startsWith(w) && /UTC/.test(t)));
    R.rec(label, 'Панель → инцидент /status/api-delay: этапы «Detected / Fixing / Resolved» с временем UTC текстом; ссылка обратно на /status', /\/status\/api-delay\/?$/.test(inc.path) && inc.h1 === 1 && stagesOk && /^\/status\/?$/.test(inc.back), 'этапы + назад /status', `${inc.path}; H2: ${inc.h2.join(' · ')}; назад: ${inc.back}`, ENV);
    await p.locator(`main a[href="${inc.back}"]`).first().click();
    await p.waitForLoadState();
    R.rec(label, 'Со страницы инцидента — обратно к статусу', /\/status\/?$/.test(new URL(p.url()).pathname) && (await p.locator('.wb-status').count()) === 1, '/status', new URL(p.url()).pathname, ENV);
    const direct = await (await fetch(url('/status/api-delay'))).status;
    R.rec(label, 'Прямая ссылка на инцидент отвечает 200', direct === 200, '200', String(direct), ENV);
    // Pricing → access with the plan selected; error keeps fields; success; recipient.
    await p.goto(url('/pricing'));
    await p.locator('main a', { hasText: 'Request Team access' }).click();
    await p.waitForLoadState(); await sleep(300);
    const form = p.locator('form[data-wb-form]').first();
    const planSel = await form.locator('select[name="plan"]').inputValue();
    R.rec(label, 'Тарифы → «Request Team access» → в заявке выбран тариф Team', planSel === 'Team', 'plan = Team', `plan = ${planSel}`, ENV);
    await form.locator('input[name="email"]').fill('ops@example.org');
    await form.locator('select[name="services"]').selectOption('6–20');
    await form.locator('select[name="scenario"]').selectOption('Public status page');
    await form.locator('textarea[name="message"]').fill(NOTE);
    await form.locator('input[type="checkbox"]').check();
    const values = async () => form.evaluate((f) => Object.fromEntries(['email', 'services', 'scenario', 'plan', 'message'].map((n) => [n, f.elements.namedItem(n).value])));
    const before = await values();
    if (kind === 'html') {
      const mail = [];
      p.on('request', (r) => { if (r.url().startsWith('mailto:')) mail.push(r.url()); });
      p.on('framenavigated', (fr) => { if (fr.url().startsWith('mailto:')) mail.push(fr.url()); });
      await form.locator('[type=submit]').click();
      await sleep(800);
      const body = decodeURIComponent((mail[0] ?? '').split('body=')[1] ?? '');
      const okMail = /plan: Team/.test(body) && /scenario: Public status page/.test(body) && body.includes('ops@example.org') && (mail[0] ?? '').startsWith(`mailto:${encodeURIComponent(EMAIL)}`);
      R.rec(label, 'Заявка: письмо на e-mail сайта содержит тариф, сценарий и рабочий e-mail (ложного «успеха» нет)', okMail, 'plan: Team + scenario + e-mail', body.replace(/\n/g, ' | ').slice(0, 160) || 'mailto не перехвачен', ENV);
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
      const got = leads.includes('Team') && leads.includes('Public status page') && leads.includes('ops@example.org') && leads.includes(NOTE);
      R.rec(label, 'Получатель (/admin → Заявки): тариф, сценарий, рабочий e-mail и комментарий', got, 'всё на месте', `Team: ${leads.includes('Team')}; сценарий: ${leads.includes('Public status page')}; e-mail: ${leads.includes('ops@example.org')}; комментарий: ${leads.includes(NOTE)}`, ENV);
    }
    // Phone: order and no horizontal scroll.
    const c3 = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
    const m = await c3.newPage();
    await m.goto(url('/status'));
    const order = await m.evaluate(() => {
      const y = (el) => (el ? el.getBoundingClientRect().top + scrollY : -1);
      const root = document.querySelector('.wb-status');
      const visible = [...root.querySelectorAll('.wb-st-period')].find((el) => getComputedStyle(el).display !== 'none');
      const chart = visible.querySelector('ol');
      return { state: y(root.querySelector('.wb-st-body > div:nth-child(2)')), history: y(visible), incidents: y(root.querySelector('.wb-st-inc')), chartW: Math.round(chart.getBoundingClientRect().width), vw: innerWidth, overflow: document.documentElement.scrollWidth > innerWidth + 1 };
    });
    await m.locator('label[data-per-label="0"]').first().tap(); await sleep(150);
    const tap = await board(m);
    R.rec(label, 'Телефон 390: общее состояние → история → инциденты; график помещается; без горизонтальной прокрутки; касание переключает период', order.state < order.history && order.history < order.incidents && order.chartW <= order.vw && !order.overflow && tap.per === '0', 'по возрастанию, без переполнения', JSON.stringify(order) + `; tap → ${tap.per}`, ENV);
    for (const w of [390, 768, 1280]) {
      const c4 = await browser.newContext({ viewport: { width: w, height: 900 } });
      const q = await c4.newPage();
      for (const path of ['/', '/status']) {
        await q.goto(url(path));
        await q.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 50)); } window.scrollTo(0, 0); });
        await q.waitForLoadState('networkidle');
        await q.screenshot({ path: join(OUT, 'shots', `${ID}-${kind}-${path === '/' ? 'home' : 'status'}-${w}.png`), fullPage: true });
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
