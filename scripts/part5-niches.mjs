// Part 5.4 — one finished site per niche in all three formats, main functions checked from the
// unpacked ZIPs: every page at 390/768/1280, a collection item page, quiz (steps, estimate, submit),
// knowledge-base search, schedule filter, the main form and where its request arrives
// (HTML: visitor's mail app to the site e-mail; PHP / Next: /admin leads).
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part5-niches.mjs <out>   (ONLY=b2b,media to limit)
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { checkSite, chromium, procs, results, runNext, runPhp, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part5-niches');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright); студия 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1, тариф Studio через тестовый адаптер; сайты из распакованных ZIP (HTML — статический сервер, PHP — php -S, Next — next build + start)';
const PASS = 'Part5-acceptance-pass!';
const COVERAGE = JSON.parse(readFileSync('docs/evidence/part5/catalogue-coverage.json', 'utf8')).rows;
/** One representative per niche — where possible one not used in Parts 2–4, with interactive sections. */
const PICK = { b2b: 'b2b-logistics', saas: 'saas-analytics', ecommerce: 'shop-catalogue-search', realestate: 'realestate-development', agency: 'agency-performance', horeca: 'horeca-hotel', medical: 'medical-dental', landing: 'landing-webinar', education: 'education-language', media: 'media-help-centre', events: 'events-race', portfolio: 'portfolio-photographer', linkinbio: 'linkinbio-musician' };
const only = process.env.ONLY ? process.env.ONLY.split(',') : null;

/** Site paths from the unpacked HTML export: '/' + every top-level page folder of the default language. */
function sitePaths(dir) {
  const out = ['/'];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (!statSync(p).isDirectory() || ['assets', 'ru', 'admin', 'api', 'data', 'inc'].includes(f)) continue;
    if (existsSync(join(p, 'index.html'))) out.push(`/${f}`);
  }
  return out;
}

async function fillVisible(scope, marker) {
  for (const el of await scope.locator('input:not([type=hidden]):not([type=radio]):not([name=website]), textarea, select').all()) {
    if (!(await el.isVisible())) continue;
    const name = (await el.getAttribute('name')) ?? '';
    const type = (await el.getAttribute('type')) ?? (await el.evaluate((n) => n.tagName.toLowerCase()));
    if (type === 'checkbox') { await el.check(); continue; }
    if (type === 'select') { if (!(await el.inputValue())) { const o = await el.locator('option').nth(1).getAttribute('value'); if (o) await el.selectOption(o); } continue; }
    if (await el.inputValue()) continue;
    await el.fill(name === 'name' ? marker : type === 'email' ? 'visitor@example.org' : type === 'tel' ? '+10000000000' : type === 'number' ? '2' : type === 'date' ? '2027-06-12' : `${marker} ${name}`);
  }
}
const status = async (form) => form.locator('.wb-form-status').filter({ hasText: /Thank|Спасибо|Could not|Не удалось|received|получен/ }).first().waitFor({ timeout: 20000 }).then(() => form.locator('.wb-form-status').first().textContent()).catch(() => '');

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
  for (const [cat, id] of Object.entries(PICK)) {
    if (only && !only.includes(cat)) continue;
    const tpl = COVERAGE.find((r) => r.id === id);
    const G = `${cat}: ${tpl.name}`;
    const email = `owner@${id}.test`;
    const marker = `P5 ${id}`;
    // ---------------------------------------------------------------- studio: /admin on, e-mail, three exports
    const st = await studioServer('dist');
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
    const page = await ctx.newPage();
    page.setDefaultTimeout(30000);
    const uiErrors = [];
    page.on('pageerror', (e) => uiErrors.push(e.message));
    page.on('dialog', (d) => d.accept());
    const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
    await page.goto(st.url);
    await page.getByRole('button', { name: 'Plans', exact: true }).click();
    await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: `Use template: ${tpl.name}`, exact: true }).click();
    await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    await panel('Data');
    await page.getByLabel(/Include \/admin/).check();
    await panel('SEO');
    await page.getByLabel('Domain (canonical)').fill('https://www.example.com');
    await page.getByLabel('E-mail').fill(email);
    await sleep(800);
    await panel('Export');
    const zips = {};
    const tokens = {};
    for (const [i, kind] of ['html', 'php', 'next'].entries()) {
      const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
      zips[kind] = join(OUT, `${id}-${kind}.zip`);
      await dl.saveAs(zips[kind]);
      if (kind !== 'html') {
        const prev = tokens.php ?? '';
        await page.waitForFunction((pv) => { const c = document.querySelector('code'); return !!c && c.textContent.trim().length > 10 && c.textContent.trim() !== pv; }, prev, { timeout: 20000 });
        tokens[kind] = (await page.locator('code').first().textContent())?.trim();
      }
      await sleep(400);
    }
    R.rec(G, 'Студия: шаблон из каталога, /admin, e-mail; экспорт HTML, PHP, Next; без ошибок JS', !!tokens.php && !!tokens.next && uiErrors.length === 0, '3 ZIP, 2 токена', `ZIP: 3; ошибки JS: ${uiErrors.length}`, ENV);
    await ctx.close();
    st.stop();

    // ---------------------------------------------------------------- exported sites
    const htmlDir = join(OUT, 'run', `${id}-html`);
    unzipTo(zips.html, htmlDir);
    const paths = sitePaths(htmlDir);
    for (const kind of ['html', 'php', 'next']) {
      const label = kind === 'next' ? 'Next.js' : kind.toUpperCase();
      const dir = kind === 'html' ? htmlDir : join(OUT, 'run', `${id}-${kind}`);
      if (kind !== 'html') unzipTo(zips[kind], dir);
      let base;
      if (kind === 'html') base = staticServer(dir);
      else if (kind === 'php') base = await runPhp(dir);
      else { const n = await runNext(dir, join(OUT, `${id}-next-build.log`)); if (!n.ok) { R.rec(G, `${label}: сборка`, false, 'next build', `см. ${id}-next-build.log`, ENV); continue; } base = n.url; }
      const url = (p) => base + (p === '/' ? '/' : kind === 'next' ? p : `${p}/`);
      const res = await checkSite(browser, base, paths, { slash: kind !== 'next', shots: join(OUT, 'shots'), label: `${id}-${kind}` });
      const ext = res.hosts.filter((h) => !h.startsWith('127.0.0.1'));
      R.rec(G, `${label}: страницы ${paths.join(', ')} — 200, один H1, стили, изображения, меню, без переполнения на 390/768/1280; только локальный хост`, res.issues.length === 0 && ext.length === 0, 'без замечаний', [...res.issues.slice(0, 4), ...ext].join('; ') || 'ок', ENV);

      const ctx2 = await browser.newContext({ viewport: { width: 1280, height: 900 } });
      const p = await ctx2.newPage();
      const jsErr = [];
      p.on('pageerror', (e) => jsErr.push(e.message));
      // A collection item page reached by clicking from its listing.
      let item = 'нет коллекций';
      for (const path of paths) {
        await p.goto(url(path));
        // Any link in the page body to a two-segment path that is not a page: /<collection>/<slug>.
        const hrefs = await p.locator('main a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')));
        const target = hrefs.find((h) => /^\/(?!ru\/)[a-z0-9-]+\/[a-z0-9-]+\/?$/.test(h));
        const a = target ? p.locator(`main a[href="${target}"]`).first() : p.locator('main a[href="/__none__"]');
        if (await a.count()) {
          await a.click();
          await p.waitForLoadState();
          item = `${p.url().replace(base, '')}: H1 ${await p.locator('h1').count()}`;
          R.rec(G, `${label}: карточка коллекции открывается кликом из списка`, (await p.locator('h1').count()) === 1 && !/404|not found/i.test(await p.title()), 'страница карточки с одним H1', item, ENV);
          break;
        }
      }
      // Interactive sections wherever they are.
      let leadsExpected = 0;
      for (const path of paths) {
        await p.goto(url(path));
        if (await p.locator('.wb-search [data-wb-search-input]').count()) {
          const box = p.locator('.wb-search').first();
          const first = (await box.locator('.wb-search-results a').first().textContent().catch(() => ''))?.trim().split(/\s+/)[0] ?? '';
          await box.locator('[data-wb-search-input]').fill(first);
          await sleep(300);
          const hits = await box.locator('.wb-search-results li:visible, .wb-search-results a:visible').count();
          await box.locator('[data-wb-search-input]').fill('zzqxv');
          await sleep(300);
          const emptyShown = await box.locator('.wb-search-empty').isVisible();
          R.rec(G, `${label}: поиск по базе (${path}) — находит по слову из статьи, на бессмыслицу показывает «ничего не найдено»`, hits > 0 && emptyShown, '> 0 результатов и пустое состояние', `«${first}» → ${hits}; пусто: ${emptyShown}`, ENV);
        }
        if (await p.locator('.wb-filter [data-filter]').count() > 1) {
          const bar = p.locator('.wb-filter').first();
          const total = await p.locator('.wb-filter-item').count();
          await bar.locator('[data-filter]').nth(1).click();
          const visible = await p.locator('.wb-filter-item:visible').count();
          await bar.locator('[data-filter]').first().click();
          const back = await p.locator('.wb-filter-item:visible').count();
          R.rec(G, `${label}: фильтр расписания (${path}) — показывает часть занятий и снова все`, visible > 0 && visible < total && back === total, `0 < видимых < ${total}, затем ${total}`, `${visible} из ${total}, затем ${back}`, ENV);
        }
        const quiz = p.locator('form[data-wb-quiz]').first();
        if (await quiz.count()) {
          const steps = await quiz.locator('.wb-quiz-step').count();
          let walked = 0;
          for (let i = 0; i < steps; i++) {
            const step = quiz.locator('.wb-quiz-step').nth(i);
            const radio = step.locator('input[type=radio]');
            if (await radio.count()) { await step.locator('label').filter({ has: radio.first() }).first().click().catch(async () => radio.first().check({ force: true })); }
            if (i < steps - 1) { await quiz.locator('.wb-quiz-step').nth(i).locator('.wb-quiz-next').click(); walked++; }
          }
          const estimate = (await quiz.locator('.wb-quiz-estimate').textContent().catch(() => ''))?.trim() ?? '';
          await fillVisible(quiz.locator('.wb-quiz-step').nth(steps - 1), marker);
          if (kind === 'html') {
            const to = await quiz.getAttribute('data-wb-mailto');
            R.rec(G, `${label}: квиз (${path}) — ${steps} шага кликами, расчёт; заявка уходит на e-mail сайта`, walked === steps - 1 && to === email, `шаги пройдены, mailto ${email}`, `шагов ${walked + 1}/${steps}; оценка «${estimate}»; mailto ${to}`, ENV);
          } else {
            await sleep(3500);
            await quiz.locator('[type=submit]').first().click();
            const st2 = await status(quiz);
            leadsExpected++;
            R.rec(G, `${label}: квиз (${path}) — ${steps} шага кликами, расчёт, отправка подтверждена сервером`, walked === steps - 1 && /Thank|Спасибо|received|получен/i.test(st2), 'шаги пройдены, «спасибо» после ответа сервера', `шагов ${walked + 1}/${steps}; оценка «${estimate}»; ${st2?.trim().slice(0, 60)}`, ENV);
          }
        }
      }
      // The main form: the first plain lead form of the site.
      let formPath = '';
      for (const path of [...paths].reverse()) { await p.goto(url(path)); if (await p.locator('form[data-wb-form]:not([data-wb-quiz])').count()) { formPath = path; break; } }
      if (formPath) {
        const form = p.locator('form[data-wb-form]:not([data-wb-quiz])').first();
        await form.scrollIntoViewIfNeeded();
        await fillVisible(form, marker);
        if (kind === 'html') {
          const to = await form.getAttribute('data-wb-mailto');
          R.rec(G, `${label}: форма (${formPath}) — заявка уходит в почтовую программу на e-mail сайта, ложного «успеха» нет`, to === email, `mailto ${email}`, `mailto ${to}`, ENV);
        } else {
          await sleep(3500);
          await form.locator('[type=submit]').first().click();
          const st2 = await status(form);
          leadsExpected++;
          R.rec(G, `${label}: форма (${formPath}) — отправка подтверждена сервером`, /Thank|Спасибо|received|получен/i.test(st2), '«спасибо» после ответа сервера', st2?.trim().slice(0, 80), ENV);
        }
      } else R.rec(G, `${label}: форма`, false, 'на сайте есть форма заявки', 'формы нет', ENV);
      if (kind !== 'html' && leadsExpected) {
        const html = await adminLeads(browser, base, kind, tokens[kind]);
        const found = (html.match(new RegExp(marker, 'g')) ?? []).length;
        R.rec(G, `${label}: заявки видны владельцу в /admin`, found >= leadsExpected, `${leadsExpected} заявк(и) с меткой «${marker}»`, `упоминаний метки: ${found}`, ENV);
      }
      R.rec(G, `${label}: без ошибок JS на сайте`, jsErr.length === 0, '0', jsErr.slice(0, 2).join(' | '), ENV);
      await ctx2.close();
      R.save();
    }
    stopAll();
    procs.length = 0;
  }
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
