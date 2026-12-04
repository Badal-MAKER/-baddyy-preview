// Part 6.5 — Web update over the previous build: the same URL (origin) first serves the OLD build, the
// user saves a project with an uploaded image (and, if the old build can verify it, activates a licence
// key); then the NEW build is deployed to the same URL and the page reloaded. Checked: the project opens
// and can be edited, the image is still there, the plan status is kept.
//   node scripts/part6-update.mjs <out> <old-dist> <new-dist> <key-file|-> <label>
import { spawn } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, nextPort, png, results, sleep, waitDown, waitHttp } from './lib/harness.mjs';

const [OUT_ARG, OLD, NEW, KEY = '-', LABEL = 'update'] = process.argv.slice(2);
const OUT = resolve(OUT_ARG);
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const G = `Обновление Web: ${LABEL}`;
const ENV = 'Chromium (Playwright) 1440×900; один и тот же адрес http://localhost:<порт>, сборка подменяется как при новой выкладке (Netlify/хостинг); данные — IndexedDB браузера';
const port = nextPort();
const serve = async (dir) => {
  const p = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort', '--outDir', dir], { stdio: 'ignore' });
  await waitHttp(`http://localhost:${port}/`);
  return p;
};
const img = join(OUT, 'photo.png');
import('node:fs').then((fs) => fs.writeFileSync(img, png(640, 400)));
const browser = await chromium.launch();
let srv;
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('dialog', (d) => d.accept());
  const frame = page.frameLocator('iframe[title="Canvas"]');
  const plansStatus = async () => {
    await page.getByRole('button', { name: 'Plans', exact: true }).first().click();
    const dlg = page.getByRole('dialog', { name: 'webstudio Baddyy plans' });
    await dlg.waitFor();
    const t = (await dlg.locator('p').first().innerText()).replace(/\s+/g, ' ');
    await page.keyboard.press('Escape');
    return t;
  };

  // ---- OLD build
  srv = await serve(resolve(OLD));
  await page.goto(`http://localhost:${port}/`);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  let keyActive = false;
  if (KEY !== '-') {
    await page.getByRole('button', { name: 'Plans', exact: true }).first().click();
    await page.getByRole('button', { name: 'Enter a licence key' }).click();
    const lic = page.getByRole('dialog', { name: /Licence activation/ });
    await lic.getByRole('textbox').fill(readFileSync(KEY, 'utf8').trim());
    await lic.getByRole('button', { name: 'Activate' }).click();
    await lic.waitFor({ state: 'detached', timeout: 10000 }).then(() => { keyActive = true; }).catch(() => {});
    await page.keyboard.press('Escape');
  }
  const oldStatus = await plansStatus();
  await page.getByRole('button', { name: /^Use template: Services · Agency/ }).click();
  const h1 = frame.locator('h1').first();
  await h1.waitFor();
  await h1.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('Saved in the previous build'); await page.keyboard.press('Escape');
  // Upload a photo into the hero (an attachment stored inside the project).
  await page.getByRole('button', { name: /^Hero/ }).first().click();
  const [fc] = await Promise.all([page.waitForEvent('filechooser'), page.getByRole('button', { name: /Upload/ }).first().click()]);
  await fc.setFiles(img);
  await sleep(1500);
  const oldImg = await frame.locator('section img').first().getAttribute('src');
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await sleep(800);
  R.rec(G, 'Старая сборка: проект с загруженным фото сохранён; статус тарифа', oldImg?.startsWith('data:image/png') && (KEY === '-' || keyActive), 'фото (data:image/png) в hero; ключ активирован, если указан', `${oldStatus}; фото: ${oldImg?.slice(0, 22)}; ключ: ${KEY === '-' ? 'не применялся' : keyActive}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'old.png') });

  // ---- deploy the NEW build to the same URL
  srv.kill();
  await waitDown(`http://localhost:${port}/`);
  srv = await serve(resolve(NEW));
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  const newStatus = await plansStatus();
  await page.getByRole('listitem').filter({ hasText: 'Oakwren' }).first().getByRole('button', { name: 'Open' }).click();
  await h1.waitFor();
  const text = await h1.innerText();
  const src = await frame.locator('section img').first().getAttribute('src');
  await h1.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('Edited after the update'); await page.keyboard.press('Escape');
  await sleep(1200);
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await page.getByRole('listitem').filter({ hasText: 'Oakwren' }).first().getByRole('button', { name: 'Open' }).click();
  await h1.waitFor();
  const after = await h1.innerText();
  const statusKept = KEY === '-' ? /Free/.test(newStatus) : newStatus.includes(oldStatus.split('Current plan: ')[1]?.split(' ')[0] ?? '§');
  R.rec(G, 'Новая сборка на том же адресе: проект открывается, фото на месте, правка после обновления сохраняется, статус тарифа прежний', text === 'Saved in the previous build' && src === oldImg && after === 'Edited after the update' && statusKept, 'текст, то же фото, новая правка, тот же тариф', `текст «${text}», фото ${src === oldImg ? 'то же' : 'другое'}, после правки «${after}», тариф: ${newStatus}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'new.png') });
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); srv?.kill(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
