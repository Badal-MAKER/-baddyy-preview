// Part 6.2 / 6.3 / 6.4 (UI) — the plans screen and paid access in real builds.
// RELEASE build (no test flags; licence keys verified with a throw-away test key pair):
//   no SANDBOX panel / "(test)" prices; Free/keys/Lifetime copy; Terms and Privacy open; a paid export is
//   locked; a 1-month key activates OFFLINE and unlocks it; status shows the date and "does not renew";
//   an expired key is refused; after the key ends Free applies — projects above the Free limit still open,
//   edit and export HTML; creating another project asks to upgrade.
// TEST build (VITE_BILLING_SANDBOX=1): test purchase → renews → auto-renew off → "active until …
//   Auto-renew is off" → expired → Free.
//   node scripts/part6-paywall.mjs <out> <release-dist> <sandbox-dist> <keys-dir>
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, results, sleep, stopAll, studioServer } from './lib/harness.mjs';

const [OUT_ARG, REL = 'dist', SBX = '.e2e/dist-sbx', KEYS] = process.argv.slice(2);
const OUT = resolve(OUT_ARG ?? '.e2e/part6-paywall');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const key = (name) => readFileSync(join(KEYS, name), 'utf8').trim();
const ENV_REL = 'Chromium (Playwright) 1440×900; релизная веб-сборка без тестовых флагов, VITE_LICENSE_PUBLIC_KEY = одноразовая тестовая пара (значение не раскрывается)';
const ENV_SBX = 'Chromium (Playwright) 1440×900; тестовая сборка VITE_BILLING_SANDBOX=1 (тестовый адаптер)';
const browser = await chromium.launch();
const errors = [];

async function open(dist) {
  const st = await studioServer(dist);
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('dialog', (d) => d.accept());
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  return { st, ctx, page };
}
const plans = (page) => page.getByRole('dialog', { name: 'webstudio Baddyy plans' });
const status = async (page) => (await plans(page).getByTestId('plan-status').innerText()).trim();
const openPlans = async (page) => { await page.getByRole('button', { name: 'Plans', exact: true }).first().click(); await plans(page).waitFor(); };
const closePlans = async (page) => { await page.keyboard.press('Escape'); await plans(page).waitFor({ state: 'detached' }).catch(() => {}); };
const exportButtons = async (page) => { await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click(); return page.getByRole('button', { name: /Export ZIP|Unlock/ }).allInnerTexts(); };

try {
  // ======================================================================= RELEASE build
  {
    const G = 'Релизная сборка (ключи)';
    const { st, ctx, page } = await open(resolve(REL));
    await openPlans(page);
    const dlg = plans(page);
    const all = await dlg.innerText();
    R.rec(G, 'Нет панели SANDBOX и цен «(test)»', !/Sandbox|\(test\)|Test build/i.test(all), 'ни одного упоминания', /Sandbox|\(test\)/i.test(all) ? 'найдено' : 'нет', ENV_REL);
    const freeText = await dlg.getByText('Free, no time limit.', { exact: true }).count();
    R.rec(G, 'Free: «бесплатно, без ограничения по времени», без текста о ключе', freeText === 1 && !/new key|новый ключ/i.test(all), 'одна строка без ключа', `строк: ${freeText}`, ENV_REL);
    const keyText = /Key for 1 month, paid on the website\. Does not renew/.test(all) && /Perpetual key, one-time payment/.test(all) && !/App Store|Google Play|store shows/.test(all);
    R.rec(G, 'Подписки описаны как ключи на срок без автопродления, Lifetime — бессрочный ключ; без упоминаний магазинов приложений', keyText, 'тексты ключей, без App Store / Google Play', keyText ? 'ок' : all.slice(0, 200), ENV_REL);
    R.rec(G, 'Текущий тариф: «Free plan»', (await status(page)).includes('Free plan'), 'Free plan', await status(page), ENV_REL);
    await page.screenshot({ path: join(OUT, 'shots', 'release-plans.png') });
    for (const doc of ['Terms of Use', 'Privacy Policy']) {
      await dlg.getByRole('button', { name: doc, exact: true }).click();
      const d = page.getByRole('dialog', { name: doc });
      await d.waitFor();
      const len = (await d.innerText()).length;
      R.rec(G, `«${doc}» открывается из экрана тарифов и закрывается`, len > 500, 'текст документа', `${len} символов`, ENV_REL);
      await d.getByRole('button', { name: 'Close' }).last().click();
    }
    await closePlans(page);

    // A project from a template, then the paid export is locked on Free.
    await page.getByRole('button', { name: /^Use template: B2B · Commodity trading/ }).click();
    await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    const lockedBtns = await exportButtons(page);
    R.rec(G, 'Free: экспорт PHP и Next закрыт (кнопка «Unlock»), HTML доступен', lockedBtns[0].includes('Export ZIP') && lockedBtns[1].includes('Unlock') && lockedBtns[2].includes('Unlock'), 'HTML — Export ZIP; PHP, Next — Unlock', lockedBtns.join(' | '), ENV_REL);
    await page.getByRole('button', { name: /Unlock/ }).first().click();
    await plans(page).waitFor();
    R.rec(G, 'Нажатие на закрытый экспорт открывает тарифы с названием функции', (await plans(page).innerText()).includes('To unlock'), 'To unlock: …', '', ENV_REL);

    // Expired key refused; 1-month key activated with the network OFF (offline verification).
    await plans(page).getByRole('button', { name: 'Enter a licence key' }).click();
    const lic = page.getByRole('dialog', { name: /Licence activation/ });
    await lic.getByRole('textbox').fill(key('pro-expired.txt'));
    await lic.getByRole('alert').waitFor();
    const expiredMsg = await lic.getByRole('alert').innerText();
    R.rec(G, 'Просроченный ключ отклоняется с понятной причиной', /expired/i.test(expiredMsg), 'The key has expired…', expiredMsg, ENV_REL);
    await ctx.setOffline(true);
    await lic.getByRole('textbox').fill(key('pro-month.txt'));
    await lic.getByText('Pro — monthly', { exact: false }).first().waitFor();
    await lic.getByRole('button', { name: 'Activate' }).click();
    await lic.waitFor({ state: 'detached' });
    const s1 = await status(page);
    R.rec(G, 'Ключ Pro на месяц активирован без сети; статус: дата окончания и «ключ не продлевается»', /^Current plan: Pro — monthly Pro is active until .+\. The key does not renew automatically\.$/.test(s1.replace(/\s+/g, ' ')), 'Pro is active until … The key does not renew automatically.', s1, ENV_REL);
    await page.screenshot({ path: join(OUT, 'shots', 'release-key-active.png') });
    await closePlans(page);
    const unlocked = await exportButtons(page);
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(1).click()]);
    R.rec(G, 'Без сети: PHP-экспорт открыт и выполняется (ZIP скачан)', unlocked[1].includes('Export ZIP') && !!(await dl.path()), 'ZIP PHP', dl.suggestedFilename(), ENV_REL);
    await ctx.setOffline(false);

    // Two more projects: three in total (above the Free limit of 2).
    for (const card of ['SaaS · Product', 'Services · Agency']) {
      await page.getByRole('button', { name: 'Projects', exact: true }).click();
      await page.getByRole('button', { name: new RegExp(`^Use template: ${card.replace(/[·]/g, '.')}`) }).click();
      await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    }
    await sleep(1500);
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
    // The key period is over: move the clock past its expiry and restart the app.
    await page.clock.install({ time: new Date(Date.now() + 40 * 864e5) });
    await page.reload();
    await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
    await sleep(800);
    const count = (await page.getByText(/My projects/).first().innerText()).replace(/\s+/g, ' ');
    await openPlans(page);
    const s2 = await status(page);
    await page.screenshot({ path: join(OUT, 'shots', 'release-after-expiry.png') });
    await closePlans(page);
    R.rec(G, 'После окончания ключа: Free («Free plan»), проекты на месте (3 из лимита 2)', /Free plan|has ended/.test(s2) && /\(3\/2\)/.test(count), 'Free, «My projects (3/2)»', `${s2} · ${count}`, ENV_REL);
    await page.getByRole('listitem').filter({ hasText: 'Sprintvale' }).first().getByRole('button', { name: 'Open' }).click();
    const h1 = page.frameLocator('iframe[title="Canvas"]').locator('h1').first();
    await h1.waitFor();
    await h1.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('Edited on Free after expiry'); await page.keyboard.press('Escape');
    await sleep(600);
    const btns = await exportButtons(page);
    const [dl2] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).first().click()]);
    R.rec(G, 'На Free проект сверх лимита открывается, правится и экспортируется в HTML; PHP и Next снова закрыты', (await h1.innerText()) === 'Edited on Free after expiry' && btns[1].includes('Unlock') && !!(await dl2.path()), 'правка, HTML-ZIP, PHP — Unlock', `${await h1.innerText()} · ${btns.join(' | ')}`, ENV_REL);
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
    await page.getByRole('button', { name: /^Use template: Medical/ }).first().click();
    await plans(page).waitFor({ timeout: 5000 }).catch(() => {});
    const limitShown = (await plans(page).count()) > 0;
    R.rec(G, 'Новый (четвёртый) проект на Free не создаётся — открываются тарифы с причиной', limitShown, 'окно тарифов', String(limitShown), ENV_REL);
    await ctx.close();
    st.stop();
  }

  // ======================================================================= TEST build (sandbox adapter)
  {
    const G = 'Тестовая сборка (адаптер)';
    const { st, ctx, page } = await open(resolve(SBX));
    await openPlans(page);
    const all = await plans(page).innerText();
    R.rec(G, 'Тестовая сборка явно помечена: «покупки только имитируются», цены «(test)»', /Test build/.test(all) && /\(test\)/.test(all), 'пометки есть', '', ENV_SBX);
    await plans(page).locator('div.rounded-xl', { hasText: 'Pro — monthly' }).first().getByRole('button', { name: 'Test purchase' }).click();
    await sleep(500);
    if (!(await plans(page).count())) await openPlans(page);
    const s1 = await status(page);
    R.rec(G, 'Тестовая покупка Pro: «активен, следующее продление …»', /Pro is active, renews on/.test(s1), 'renews on …', s1, ENV_SBX);
    await plans(page).getByRole('button', { name: 'auto-renew off' }).click();
    await sleep(400);
    const s2 = await status(page);
    R.rec(G, 'Автопродление отключено: «Pro активен до [дата]. Автопродление отключено»', /Pro is active until .+\. Auto-renew is off\./.test(s2), 'Pro is active until … Auto-renew is off.', s2, ENV_SBX);
    await page.screenshot({ path: join(OUT, 'shots', 'sandbox-renew-off.png') });
    await closePlans(page);
    await page.getByRole('button', { name: /^Use template: SaaS · Product/ }).click();
    await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    const b1 = await exportButtons(page);
    R.rec(G, 'До окончания периода платный экспорт доступен', b1[1].includes('Export ZIP'), 'PHP — Export ZIP', b1.join(' | '), ENV_SBX);
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
    await openPlans(page);
    await plans(page).getByRole('button', { name: 'expired pro' }).click();
    await sleep(400);
    const s3 = await status(page);
    await closePlans(page);
    await page.getByRole('listitem').filter({ hasText: 'Sprintvale' }).first().getByRole('button', { name: 'Open' }).click();
    await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    const b2 = await exportButtons(page);
    R.rec(G, 'Истечение: Free, платный экспорт закрыт, проект открыт', /has ended — Free applies/.test(s3) && b2[1].includes('Unlock') && (await page.frameLocator('iframe[title="Canvas"]').locator('h1').count()) === 1, 'has ended — Free applies; PHP — Unlock', `${s3} · ${b2.join(' | ')}`, ENV_SBX);
    await ctx.close();
    st.stop();
  }
  R.rec('Приложение', 'Нет ошибок JS в обеих сборках', errors.length === 0, '0', errors.slice(0, 3).join(' | '), 'обе сборки');
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), '');
} finally {
  R.save(); stopAll(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
