// Catalogue ×2 — acceptance of one category through the UI, for EVERY template of the category (old and new):
//   card in the niche (6 cards, "Variant k of 6") → demo (every page tab, one H1) → "Use template" →
//   edit the H1 on the canvas → /admin, domain, e-mail → save, reload, reopen → edit kept → QA Auto-Fix →
//   export HTML, PHP, Next → every ZIP unpacked and run without the editor (static server / php -S /
//   next build + start): direct load of every page at 390/768/1280, styles, images, one H1, menu, no overflow,
//   every internal link of every page answers 200, no editor attributes or test flags in the files,
//   the collection item action opens its form pre-filled, the main form: HTML → mailto the site e-mail,
//   PHP / Next → server confirmation and the lead in /admin.
// New templates also get demo / editor / export snapshots at 390, 768 and 1280.
// Writes results.json/.md and matrix.json/.md (template × format) to <out>; full-size shots to .e2e/x2-work-<cat>/shots.
//   VITE_BILLING_SANDBOX=1 npx vite build && COVERAGE_OUT=.e2e/coverage.json npx vitest run tests/catalogue-coverage.test.ts
//   CAT=b2b node scripts/x2-category.mjs docs/evidence/catalog-x2/b2b
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve, extname } from 'node:path';
import { checkSite, chromium, procs, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const CAT = process.env.CAT ?? 'b2b';
const OUT = resolve(process.argv[2] ?? `.e2e/x2-${CAT}`);
const WORK = resolve(`.e2e/x2-work-${CAT}`); // ZIPs and unpacked sites (big, not evidence)
rmSync(OUT, { recursive: true, force: true }); rmSync(WORK, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const SHOTS = join(WORK, 'shots'); // full-size PNGs; contact sheets for the evidence: scripts/x2-contact-sheets.py
mkdirSync(SHOTS, { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright); студия 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер; сайты из распакованных ZIP (HTML — статический сервер, PHP — php -S, Next — next build + start)';
const NICHES = { b2b: 'B2B', saas: 'SaaS / IT', ecommerce: 'E-commerce', realestate: 'Real estate', agency: 'Agency / services', horeca: 'HoReCa', medical: 'Medical', landing: 'Landing page', education: 'Education', media: 'Media / knowledge base', events: 'Events', portfolio: 'Portfolio', linkinbio: 'Link in bio' };
const INV = JSON.parse(readFileSync('docs/evidence/catalog-x2/inventory-before.json', 'utf8')).byCategory[CAT].map((r) => r.id);
// Card order and page counts from the live catalogue: COVERAGE_OUT=.e2e/coverage.json npx vitest run tests/catalogue-coverage.test.ts
const LIST = JSON.parse(readFileSync(process.env.COVERAGE ?? '.e2e/coverage.json', 'utf8')).rows.filter((r) => r.category === CAT);
const ONLY = process.env.ONLY ? process.env.ONLY.split(',') : null;
const PASS = 'X2-acceptance-pass!';
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');
const matrix = [];
const WIDTHS = [390, 768, 1280];
/** Test flags that must never reach an export (any file), editor attributes that must never reach a served page,
 * and service files that must not be shipped. Shared CSS keeps a harmless [data-wb-field] cursor rule and the
 * Next export ships the renderer sources: both are expected, the rendered HTML is what is checked. */
const FORBIDDEN_ANY = [/VITE_BILLING_SANDBOX/, /studio_monthly|sandbox plan/i, /X2 edit draft/];
const FORBIDDEN_HTML = [/\sdata-wb-field="/, /\sdata-wb-section="/, /contenteditable/i, /localhost:5173/];
const FORBIDDEN_FILES = /(^|\/)(\.env|\.env\.local|\.e2e\/.*|node_modules\/.*|tsconfig\.tsbuildinfo|.*\.map)$/;

function sitePaths(dir) {
  const out = ['/'];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (!statSync(p).isDirectory() || ['assets', 'ru', 'admin', 'api', 'data', 'inc'].includes(f)) continue;
    if (existsSync(join(p, 'index.html'))) out.push(`/${f}`);
  }
  return out;
}
function walk(dir, base = dir, out = []) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (f === 'node_modules' || f === '.next') continue;
    if (statSync(p).isDirectory()) walk(p, base, out); else out.push(p.slice(base.length + 1));
  }
  return out;
}
function scanExport(dir) {
  const bad = [];
  for (const f of walk(dir)) {
    if (FORBIDDEN_FILES.test(f)) bad.push(`file ${f}`);
    if (!['.html', '.php', '.js', '.css', '.json', '.ts', '.tsx', '.txt', '.xml', '.webmanifest'].includes(extname(f))) continue;
    const s = readFileSync(join(dir, f), 'utf8');
    for (const re of FORBIDDEN_ANY) if (re.test(s)) bad.push(`${f}: ${re}`);
    if (f.endsWith('.html')) for (const re of FORBIDDEN_HTML) if (re.test(s)) bad.push(`${f}: ${re}`);
  }
  return bad;
}
async function fillVisible(scope, marker) {
  for (const el of await scope.locator('input:not([type=hidden]):not([type=radio]):not([name=website]), textarea, select').all()) {
    if (!(await el.isVisible())) continue;
    if (await el.evaluate((n) => n.readOnly)) continue; // filled by the site from earlier steps (e.g. a cart)
    const name = (await el.getAttribute('name')) ?? '';
    const type = (await el.getAttribute('type')) ?? (await el.evaluate((n) => n.tagName.toLowerCase()));
    if (type === 'checkbox') { await el.check(); continue; }
    if (type === 'select') { if (!(await el.inputValue())) { const o = await el.locator('option').nth(1).getAttribute('value'); if (o) await el.selectOption(o); } continue; }
    if (await el.inputValue()) continue;
    await el.fill(name === 'name' ? marker : type === 'email' ? 'visitor@example.org' : type === 'tel' ? '+10000000000' : type === 'number' ? '2' : type === 'date' ? '2027-06-12' : `${marker} ${name}`);
  }
}
const formStatus = async (form) => form.locator('.wb-form-status').filter({ hasText: /Thank|Спасибо|Could not|Не удалось|received|получен/ }).first().waitFor({ timeout: 20000 }).then(() => form.locator('.wb-form-status').first().textContent()).catch(() => '');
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
  for (const [k, tpl] of LIST.entries()) {
    if (ONLY && !ONLY.includes(tpl.id)) continue;
    const isNew = !INV.includes(tpl.id);
    const G = `${tpl.id} (${isNew ? 'новый' : 'прежний'})`;
    const row = { id: tpl.id, name: tpl.name, new: isNew, demo: '—', create: '—', editSaveReopen: '—', qa: '—', html: '—', php: '—', next: '—' };
    matrix.push(row);
    const marker = `X2 ${tpl.id}`;
    const email = `owner@${tpl.id}.test`;
    const edited = `Edited heading ${tpl.id}`;
    // ---------------------------------------------------------------- studio (own server per template: stopAll() below also stops it)
    const st = await studioServer('dist');
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    const uiErrors = [];
    page.on('pageerror', (e) => uiErrors.push(e.message));
    page.on('dialog', (d) => d.accept());
    const frame = page.frameLocator('iframe[title="Canvas"]');
    const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
    const setStudio = async () => { await page.getByRole('button', { name: 'Plans', exact: true }).click(); await page.getByRole('button', { name: 'studio_monthly', exact: true }).click(); await page.keyboard.press('Escape'); };
    await page.goto(st.url);
    await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
    await setStudio();
    await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: new RegExp(`^${esc(NICHES[CAT])} \\d`) }).click();
    await sleep(300);
    const cards = page.locator('#templates li');
    const names = await cards.locator('[aria-label^="Use template:"]').evaluateAll((els) => els.map((e) => e.getAttribute('aria-label').replace('Use template: ', '')));
    const variant = (await cards.nth(k).getByText(/^Variant \d+ of \d+$/).textContent())?.trim();
    // Covers render lazily when the card is on screen: scroll to it and give the cover up to 8 s.
    await cards.nth(k).scrollIntoViewIfNeeded();
    await cards.nth(k).locator('iframe').first().waitFor({ timeout: 8000 }).catch(() => {});
    const cardPages = (await cards.nth(k).innerText());
    R.rec(G, `Карточка в нише «${NICHES[CAT]}»: ${LIST.length} карточек, своё название, «Variant ${k + 1} of ${LIST.length}», рендер и состав страниц`, names.length === LIST.length && names[k] === tpl.name && variant === `Variant ${k + 1} of ${LIST.length}` && (await cards.nth(k).locator('iframe').count()) > 0, `${LIST.length} карточек; «${tpl.name}»`, `${names.length} карточек; «${names[k]}»; ${variant}; ${cardPages.split('\n').filter(Boolean).slice(-3).join(' · ').slice(0, 120)}`, ENV);
    if (isNew) await cards.nth(k).screenshot({ path: join(SHOTS, `${tpl.id}-card.png`) });
    // ---- demo
    await cards.nth(k).getByRole('button', { name: 'View demo', exact: true }).click();
    const dlg = page.getByRole('dialog', { name: `Demo: ${tpl.name}` });
    await dlg.waitFor();
    const demoFrame = dlg.frameLocator('iframe');
    await demoFrame.locator('h1').first().waitFor();
    const h1 = (await demoFrame.locator('h1').first().textContent())?.trim() ?? '';
    const tabs = dlg.getByRole('group', { name: 'Demo page' }).getByRole('button');
    const tabCount = await tabs.count();
    let pagesOk = true;
    for (let i = 0; i < tabCount; i++) {
      await tabs.nth(i).click();
      await sleep(250);
      if ((await demoFrame.locator('h1').count()) !== 1) pagesOk = false;
    }
    await tabs.nth(0).click();
    if (isNew) for (const w of WIDTHS) {
      await dlg.getByRole('group', { name: 'Width' }).getByRole('button', { name: new RegExp(`${w}$`) }).click();
      await sleep(500);
      await dlg.locator('iframe').screenshot({ path: join(SHOTS, `${tpl.id}-demo-${w}.png`) });
    }
    const demoOk = tabCount === tpl.pages && pagesOk;
    row.demo = demoOk ? 'OK' : 'FAIL';
    R.rec(G, `Демо: ${tpl.pages} вкладок страниц, на каждой один H1`, demoOk, `${tpl.pages} вкладок`, `${tabCount} вкладок; H1 «${h1}»`, ENV);
    // ---- create from the demo's button
    await dlg.getByRole('button', { name: 'Use template', exact: true }).click();
    await frame.locator('h1').first().waitFor();
    const edH1 = (await frame.locator('h1').first().textContent())?.trim() ?? '';
    const pageButtons = await page.getByRole('button', { name: /\/[a-z0-9-]+$/ }).count();
    const createOk = edH1 === h1 && pageButtons === tpl.pages - 1;
    row.create = createOk ? 'OK' : 'FAIL';
    R.rec(G, '«Использовать шаблон» из демо: проект открыт в редакторе с H1 шаблона и всеми страницами', createOk, `H1 «${h1}», страниц ${tpl.pages}`, `H1 «${edH1}», страниц ${pageButtons + 1}`, ENV);
    // ---- edit, settings, save, reload, reopen
    await sleep(700);
    const el = frame.locator('h1').first();
    await el.click();
    await page.keyboard.press('Control+A');
    await page.keyboard.type(edited);
    await page.keyboard.press('Escape');
    await sleep(500);
    await panel('Data');
    const admin = page.getByLabel(/Include \/admin/);
    if (await admin.count()) await admin.check();
    await panel('SEO');
    await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
    await page.getByLabel('E-mail').fill(email);
    await sleep(1500); // auto-save debounce
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
    await page.reload();
    await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
    await setStudio();
    await page.getByRole('button', { name: 'Open', exact: true }).first().click();
    await frame.locator('h1').first().waitFor();
    await sleep(700);
    const kept = (await frame.locator('h1').first().textContent())?.trim();
    await panel('SEO');
    const keptEmail = await page.getByLabel('E-mail').inputValue();
    // A two-line H1 (e.g. status board) holds two editable fields: the edit lands in the clicked one.
    const saveOk = (kept === edited || (kept ?? '').includes(edited)) && keptEmail === email;
    row.editSaveReopen = saveOk ? 'OK' : 'FAIL';
    R.rec(G, 'Правка H1 на холсте → сохранение → перезагрузка → повторное открытие: правка и e-mail на месте', saveOk, `H1 «${edited}», ${email}`, `H1 «${kept}», ${keptEmail}`, ENV);
    if (isNew) for (const w of WIDTHS) {
      await page.getByRole('button', { name: new RegExp(`^(Phone|Tablet|Desktop) ${w}px$`) }).click();
      await sleep(600);
      await page.locator('iframe[title="Canvas"]').screenshot({ path: join(SHOTS, `${tpl.id}-editor-${w}.png`) });
    }
    // ---- QA
    await panel('QA');
    await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
    await page.getByText(/Ready: 0 errors|Needs your input/).first().waitFor();
    const ready = await page.getByText('Ready: 0 errors').isVisible();
    row.qa = ready ? 'OK' : 'FAIL';
    R.rec(G, 'QA → Auto-Fix → повторная проверка: 0 ошибок', ready, 'Ready: 0 errors', ready ? 'Ready: 0 errors' : 'есть ошибки', ENV);
    // ---- exports
    await panel('Export');
    const zips = {}; const tokens = {};
    for (const [i, kind] of ['html', 'php', 'next'].entries()) {
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
      zips[kind] = join(WORK, `${tpl.id}-${kind}.zip`);
      await dl.saveAs(zips[kind]);
      if (kind !== 'html') {
        const prev = tokens.php ?? '';
        await page.waitForFunction((pv) => { const c = document.querySelector('code'); return !!c && c.textContent.trim().length > 10 && c.textContent.trim() !== pv; }, prev, { timeout: 20000 });
        tokens[kind] = (await page.locator('code').first().textContent())?.trim();
      }
      await sleep(400);
    }
    R.rec(G, 'Экспорт HTML, PHP, Next.js из редактора; без ошибок JS в студии', !!tokens.php && !!tokens.next && uiErrors.length === 0, '3 ZIP', `ZIP: ${Object.keys(zips).length}; ошибки JS: ${uiErrors.slice(0, 2).join(' | ') || 0}`, ENV);
    await ctx.close();
    st.stop();

    // ---------------------------------------------------------------- exported sites, without the editor
    const htmlDir = join(WORK, `${tpl.id}-html`);
    unzipTo(zips.html, htmlDir);
    const paths = sitePaths(htmlDir);
    for (const kind of ['html', 'php', 'next']) {
      const label = kind === 'next' ? 'Next.js' : kind.toUpperCase();
      const dir = kind === 'html' ? htmlDir : join(WORK, `${tpl.id}-${kind}`);
      if (kind !== 'html') unzipTo(zips[kind], dir);
      const fails = [];
      const bad = scanExport(dir);
      R.rec(G, `${label}: в файлах экспорта нет атрибутов редактора, тестовых флагов и служебных файлов`, bad.length === 0, 'чисто', bad.slice(0, 4).join('; ') || 'чисто', ENV);
      if (bad.length) fails.push('files');
      let base;
      if (kind === 'html') base = staticServer(dir);
      else if (kind === 'php') base = await runPhp(dir);
      else { const n = await runNext(dir, join(WORK, `${tpl.id}-next-build.log`)); if (!n.ok) { R.rec(G, `${label}: сборка`, false, 'next build', 'сборка не удалась', ENV); row[kind] = 'FAIL build'; continue; } base = n.url; }
      const url = (p) => base + (p === '/' ? '/' : kind === 'next' ? p : `${p}/`);
      const res = await checkSite(browser, base, paths, { slash: kind !== 'next', shots: isNew ? join(SHOTS) : undefined, label: `${tpl.id}-export-${kind}`, expect: { '/': [edited] } });
      const ext = res.hosts.filter((h) => !h.startsWith('127.0.0.1'));
      R.rec(G, `${label}: страницы ${paths.join(', ')} напрямую — 200, один H1, стили, изображения, меню, без переполнения на 390/768/1280; правка H1 в экспорте; только локальный хост`, res.issues.length === 0 && ext.length === 0, 'без замечаний', [...res.issues.slice(0, 4), ...ext].join('; ') || 'ок', ENV);
      if (res.issues.length || ext.length) fails.push('pages');

      const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const p = await ctx2.newPage();
      const jsErr = [];
      p.on('pageerror', (e) => jsErr.push(e.message));
      // Every internal link of every page (both languages' home) answers 200 and is not an editor/test URL.
      const links = new Set();
      for (const path of [...paths, '/ru']) {
        const r = await p.goto(url(path));
        if (!r || r.status() !== 200) continue;
        for (const h of await p.locator('a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')))) links.add(h.split('#')[0] || '/');
      }
      const broken = [];
      for (const h of links) {
        const r = await fetch(base + h, { redirect: 'follow' }).catch(() => null);
        if (!r || r.status !== 200) { broken.push(`${h} → ${r?.status ?? 'нет ответа'}`); continue; }
        if ((r.headers.get('content-type') ?? '').includes('html')) { const body = await r.text(); for (const re of [...FORBIDDEN_HTML, ...FORBIDDEN_ANY]) if (re.test(body)) broken.push(`${h}: ${re}`); }
      }
      R.rec(G, `${label}: все внутренние ссылки (${links.size}) отвечают 200; в отданном HTML нет атрибутов редактора и тестовых флагов`, broken.length === 0 && (links.size > 0 || paths.length === 1), '0 битых', broken.slice(0, 5).join('; ') || `${links.size} ок`, ENV);
      if (broken.length) fails.push('links');
      // Collection item action → its form, pre-filled.
      for (const path of paths) {
        await p.goto(url(path));
        const hrefs = await p.locator('main a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
        const target = hrefs.find((h) => /^\/(?!ru\/)[a-z0-9-]+\/[a-z0-9-]+\/?$/.test(h));
        if (!target) continue;
        await p.locator(`main a[href="${target}"]`).first().click();
        await p.waitForLoadState();
        const okItem = (await p.locator('h1').count()) === 1;
        const action = p.locator('main a[href*="?"]').first();
        if (await action.count()) {
          const href = await action.getAttribute('href');
          await action.click();
          await p.waitForLoadState();
          await sleep(300);
          // Every parameter of the action link must arrive in the form field of the same name (e.g. article + qty).
          const want = [...new URL(href, 'http://x').searchParams.entries()];
          // The action leads to a lead form (fields named like the parameters) or to an interactive section
          // (e.g. a set builder) where the parameter selects a radio option of the same group.
          const got = await p.evaluate((w) => w.map(([k, v]) => {
            const field = document.querySelector(`form[data-wb-form] [name="${k}"]`);
            if (field && 'value' in field) return field.value;
            const radio = [...document.querySelectorAll(`input[type="radio"][name$="-${k}"]`)].find((r) => r.checked);
            return radio ? radio.value : (v && document.querySelector(`input[type="radio"][name$="-${k}"][value="${v}"]`) ? '(not selected)' : null);
          }), want);
          const allIn = want.length > 0 && want.every(([, v], i) => got[i] === v);
          R.rec(G, `${label}: карточка коллекции → действие «${href.split('?')[0]}» открывает форму; в поля переданы ${want.map(([k]) => k).join(' + ')}`, okItem && allIn, want.map(([k, v]) => `${k}=${v}`).join(', '), `${target} → ${href}; в форме: ${got.join(' | ')}`, ENV);
          if (!(okItem && allIn)) fails.push('item-action');
        } else {
          R.rec(G, `${label}: карточка коллекции открывается кликом из списка`, okItem, 'один H1', target, ENV);
          if (!okItem) fails.push('item');
        }
        break;
      }
      // Search: finds an item by a word of its title (article number first), shows the empty state for nonsense.
      for (const path of paths) {
        await p.goto(url(path));
        if (!(await p.locator('.wb-search [data-wb-search-input]').count())) continue;
        const box = p.locator('.wb-search').first();
        const idx = JSON.parse((await box.locator('script[data-wb-search-index]').textContent()) ?? '[]');
        const word = (idx[0]?.t ?? '').split(/[\s·]+/)[0] ?? '';
        await box.locator('[data-wb-search-input]').fill(word);
        await sleep(300);
        const hits = await box.locator('.wb-search-results li:visible, .wb-search-results a:visible').count();
        await box.locator('[data-wb-search-input]').fill('zzqxv');
        await sleep(300);
        const emptyShown = await box.locator('.wb-search-empty').isVisible();
        R.rec(G, `${label}: поиск (${path}) — «${word}» находит позицию, бессмыслица → «ничего не найдено»`, hits > 0 && emptyShown, '> 0 и пустое состояние', `${hits}; пусто: ${emptyShown}`, ENV);
        if (!(hits > 0 && emptyShown)) fails.push('search');
        break;
      }
      // Main form.
      let formPath = '';
      for (const path of [...paths].reverse()) { await p.goto(url(path)); if (await p.locator('form[data-wb-form]:not([data-wb-quiz])').count()) { formPath = path; break; } }
      let leadsExpected = 0;
      if (formPath) {
        const form = p.locator('form[data-wb-form]:not([data-wb-quiz])').first();
        await form.scrollIntoViewIfNeeded();
        const submitText = (await form.locator('[type=submit]').first().textContent())?.trim();
        // Validation: an empty submit must not send anything or show success.
        let posts = 0;
        const countPost = (r) => { if (r.method() === 'POST') posts++; };
        p.on('request', countPost);
        await form.locator('[type=submit]').first().click();
        await sleep(600);
        const invalid = await form.evaluate((f) => !f.checkValidity());
        const falseOk = /Thank|Спасибо|received|получен/i.test((await form.locator('.wb-form-status').first().textContent().catch(() => '')) ?? '');
        p.off('request', countPost);
        R.rec(G, `${label}: форма (${formPath}) — пустая отправка блокируется валидацией: запрос не уходит, «успеха» нет`, invalid && posts === 0 && !falseOk, 'невалидна, 0 POST', `невалидна: ${invalid}; POST: ${posts}; «успех»: ${falseOk}`, ENV);
        if (!(invalid && posts === 0 && !falseOk)) fails.push('validation');
        await fillVisible(form, marker);
        // A required read-only field (e.g. the cart of an order request) comes from earlier steps of the site; with
        // nothing collected the request must stay blocked. Sending is then checked by the template's own scenario.
        const needsPrior = await form.evaluate((f) => [...f.querySelectorAll('[readonly][required]')].some((x) => !x.value));
        if (needsPrior) {
          let sent = 0;
          const count = (r) => { if (r.method() === 'POST' || r.url().startsWith('mailto:')) sent++; };
          p.on('request', count);
          await form.locator('[type=submit]').first().click(); await sleep(800);
          p.off('request', count);
          // site.js validates required fields itself (read-only ones too — the browser skips those): error state, field marked invalid.
          const blocked = await form.evaluate((f) => f.querySelector('.wb-form-status')?.getAttribute('data-state') === 'error' && [...f.querySelectorAll('[readonly][required]')].every((x) => x.value || x.getAttribute('aria-invalid') === 'true'));
          R.rec(G, `${label}: форма (${formPath}) — без данных из предыдущих шагов (пустая корзина) отправка заблокирована; отправку с данными проверяет сценарий шаблона`, blocked && sent === 0, 'заблокировано, 0 отправок', `заблокировано: ${blocked}; отправок: ${sent}`, ENV);
          if (!(blocked && sent === 0)) fails.push('form');
        } else if (kind !== 'html') {
          // Submission error: the server answers 500 once → the visitor sees an error, never success.
          await sleep(3500);
          await p.route('**/*', (r) => (r.request().method() === 'POST' ? r.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' }) : r.continue()));
          await form.locator('[type=submit]').first().click();
          const se = await formStatus(form);
          await p.unroute('**/*');
          const errShown = /Could not|Не удалось|error|ошибк/i.test(se) && !/Thank|Спасибо/i.test(se);
          R.rec(G, `${label}: форма (${formPath}) — ошибка сервера (500) показывается как ошибка, без ложного «успеха»`, errShown, 'сообщение об ошибке', se?.trim().slice(0, 80), ENV);
          if (!errShown) fails.push('error-state');
          await p.reload(); await p.waitForLoadState();
          await fillVisible(p.locator('form[data-wb-form]:not([data-wb-quiz])').first(), marker);
        }
        if (needsPrior) { /* sending with collected data: template scenario */ } else if (kind === 'html') {
          const to = await form.getAttribute('data-wb-mailto');
          R.rec(G, `${label}: форма «${submitText}» (${formPath}) — заявка уходит в почтовую программу на e-mail сайта, ложного «успеха» нет`, to === email, `mailto ${email}`, `mailto ${to}`, ENV);
          if (to !== email) fails.push('form');
        } else {
          await sleep(3500);
          await form.locator('[type=submit]').first().click();
          const s2 = await formStatus(form);
          leadsExpected++;
          const ok = /Thank|Спасибо|received|получен/i.test(s2);
          R.rec(G, `${label}: форма «${submitText}» (${formPath}) — отправка подтверждена сервером`, ok, '«спасибо» после ответа сервера', s2?.trim().slice(0, 80), ENV);
          if (!ok) fails.push('form');
        }
      } else if (CAT !== 'linkinbio') { R.rec(G, `${label}: форма`, false, 'форма заявки', 'нет', ENV); fails.push('form'); }
      if (kind !== 'html' && leadsExpected) {
        const html = await adminLeads(browser, base, kind, tokens[kind]);
        const found = (html.match(new RegExp(marker, 'g')) ?? []).length;
        R.rec(G, `${label}: заявка видна владельцу в /admin`, found >= leadsExpected, `метка «${marker}»`, `упоминаний: ${found}`, ENV);
        if (found < leadsExpected) fails.push('admin');
      }
      R.rec(G, `${label}: без ошибок JS на сайте`, jsErr.length === 0, '0', jsErr.slice(0, 2).join(' | '), ENV);
      if (jsErr.length) fails.push('js');
      row[kind] = fails.length ? `FAIL ${fails.join(',')}` : 'OK';
      await ctx2.close();
      R.save();
    }
    stopAll(); procs.length = 0;
    rmSync(join(WORK, `${tpl.id}-next`), { recursive: true, force: true });
  }
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); await browser.close();
}
writeFileSync(join(OUT, 'matrix.json'), JSON.stringify({ category: CAT, rows: matrix }, null, 1));
const cols = ['demo', 'create', 'editSaveReopen', 'qa', 'html', 'php', 'next'];
writeFileSync(join(OUT, 'matrix.md'), `# Матрица «шаблон × формат» — ${CAT}\n\n| Шаблон | Новый | Демо | Создание | Правка→сохранение→открытие | QA | HTML | PHP | Next.js |\n|---|---|${cols.map(() => '---').join('|')}|\n${matrix.map((r) => `| ${r.id} — ${r.name} | ${r.new ? 'да' : 'нет'} | ${cols.map((c) => r[c]).join(' | ')} |`).join('\n')}\n`);
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
