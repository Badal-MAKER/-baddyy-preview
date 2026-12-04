// Part 6.3 — offline rules in the web build. Internet cut off (every request to a host other than this
// machine is aborted): the editor, saving, QA and export keep working; AI on a LOCAL model server
// (OpenAI-compatible stand-in on 127.0.0.1) rewrites section texts. Network fully off: AI reports a
// clear error, the work is kept.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part6-offline.mjs <out>
import { createServer } from 'node:http';
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, nextPort, results, sleep, stopAll, studioServer } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part6-offline');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, 'shots'), { recursive: true });
const R = results(OUT);
const ENV = 'Chromium (Playwright) 1440×900, тестовая сборка VITE_BILLING_SANDBOX=1 (тариф Pro через тестовый адаптер); «нет интернета» = все запросы к хостам кроме 127.0.0.1/localhost прерываются; «сеть выключена» = эмуляция offline браузера';
const G = 'Офлайн';

// Local model server stand-in (what Ollama / LM Studio answer).
const calls = [];
const port = nextPort();
const ai = createServer((req, res) => {
  req.on('data', () => {});
  req.on('end', () => {
    calls.push(`${req.method} ${req.url}`);
    res.setHeader('access-control-allow-origin', '*');
    res.setHeader('access-control-allow-headers', '*');
    if (req.method === 'OPTIONS') { res.end(); return; }
    res.setHeader('content-type', 'application/json');
    if (req.url.endsWith('/models')) { res.end(JSON.stringify({ object: 'list', data: [{ id: 'local-test-model' }] })); return; }
    const content = JSON.stringify({ heading: 'Rewritten by the local model', subheading: 'Generated on this machine without the internet.' });
    res.end(JSON.stringify({ id: 'x', object: 'chat.completion', choices: [{ index: 0, message: { role: 'assistant', content }, finish_reason: 'stop' }], usage: {} }));
  });
});
ai.listen(port, '127.0.0.1');

const browser = await chromium.launch();
const st = await studioServer(process.env.DIST ?? 'dist');
const external = [];
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  const dialogs = [];
  page.on('dialog', (d) => { dialogs.push(d.message()); d.accept(); }); // "QA found errors — export anyway?", AI consent
  const frame = page.frameLocator('iframe[title="Canvas"]');
  const panel = (name) => page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name, exact: true }).click();
  await page.goto(st.url);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'pro_monthly', exact: true }).click();
  await page.keyboard.press('Escape');
  // From here on: no internet.
  await ctx.route('**/*', (route) => {
    const host = new URL(route.request().url()).hostname;
    if (host === '127.0.0.1' || host === 'localhost') return route.continue();
    external.push(route.request().url());
    return route.abort('internetdisconnected');
  });
  await page.getByRole('button', { name: /^Use template: Services · Agency/ }).click();
  const h1 = frame.locator('h1').first();
  await h1.waitFor();
  await h1.click(); await page.keyboard.press('Control+A'); await page.keyboard.type('Edited without the internet'); await page.keyboard.press('Escape');
  await sleep(1200);
  await page.reload();
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  // The test adapter keeps the plan in memory only: select it again after the reload.
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'pro_monthly', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('listitem').first().getByRole('button', { name: 'Open' }).click();
  await h1.waitFor();
  R.rec(G, 'Без интернета: шаблон, правка на холсте, сохранение, перезагрузка и повторное открытие', (await h1.innerText()) === 'Edited without the internet', 'правка на месте после перезагрузки', await h1.innerText(), ENV);

  await panel('AI');
  await page.getByLabel('Address (OpenAI-compatible)').fill(`http://127.0.0.1:${port}/v1`);
  await page.getByLabel('Address (OpenAI-compatible)').press('Tab');
  await page.getByRole('button', { name: 'Check connection' }).click();
  await page.getByText(/local-test-model|1 models/).first().waitFor({ timeout: 15000 });
  const warn = await page.getByText(/This address is not local/).count();
  await page.getByRole('button', { name: /^Hero/ }).first().click();
  await panel('AI');
  await page.getByRole('button', { name: /Rewrite texts/ }).click();
  await frame.locator('h1', { hasText: 'Rewritten by the local model' }).waitFor({ timeout: 20000 });
  R.rec(G, 'Без интернета: ИИ на локальной модели (127.0.0.1) проверяет подключение и переписывает тексты секции; предупреждения «не локальный адрес» нет', warn === 0 && calls.some((c) => c.includes('/chat/completions')), 'новый заголовок от локальной модели', `запросов к модели: ${calls.length}`, ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'ai-local-offline.png') });

  await panel('QA');
  await page.getByRole('button', { name: 'Run audit', exact: true }).click();
  await page.getByText(/^Findings · score/).first().waitFor();
  await panel('Export');
  const zips = [];
  for (const i of [0, 1]) {
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    zips.push(dl.suggestedFilename());
    await sleep(300);
  }
  R.rec(G, 'Без интернета: QA-аудит и экспорт HTML и PHP (ZIP) работают', zips.length === 2, '2 ZIP', zips.join(', '), ENV);
  R.rec(G, 'Приложение не обращается к внешним хостам (ни одного прерванного запроса наружу)', external.length === 0, '0', external.slice(0, 3).join(', ') || '0', ENV);

  // A third-party AI server: the app asks before any site text leaves the device (Apple 5.1.2(i)).
  await panel('AI');
  await page.getByLabel('Address (OpenAI-compatible)').fill('https://ai.example.test/v1');
  await page.getByLabel('Address (OpenAI-compatible)').press('Tab');
  const warned = await page.getByText(/This address is not local/).isVisible();
  const before = external.length;
  const asked = dialogs.length;
  await page.getByRole('button', { name: /^Hero/ }).first().click();
  await panel('AI');
  await page.getByRole('button', { name: /Rewrite texts/ }).click();
  await sleep(2500);
  const consentMsg = dialogs.slice(asked).find((m) => m.includes('ai.example.test')) ?? '';
  const sentAfter = external.slice(before).some((u) => u.includes('ai.example.test'));
  R.rec(G, 'Сторонний ИИ-сервер: предупреждение у адреса и явный вопрос с именем сервера до отправки текстов (Apple 5.1.2(i))', warned && /third-party server ai\.example\.test/.test(consentMsg) && sentAfter, 'вопрос перед отправкой; запрос только после согласия', `${consentMsg.slice(0, 120)}; запрос после согласия: ${sentAfter}`, ENV);
  await page.getByLabel('Address (OpenAI-compatible)').fill(`http://127.0.0.1:${port}/v1`);
  await page.getByLabel('Address (OpenAI-compatible)').press('Tab');

  // Network fully off: the local model is unreachable too.
  await ctx.setOffline(true);
  await page.getByRole('button', { name: /^Hero/ }).first().click();
  await panel('AI');
  await page.getByRole('button', { name: /Rewrite texts/ }).click();
  const err = page.getByRole('alert').filter({ hasText: /server|сервер|connect|offline|reach/i }).first();
  await err.waitFor({ timeout: 20000 }).catch(() => {});
  const msg = (await err.count()) ? await err.innerText() : (await page.locator('[role=status], .toast, [data-toast]').allInnerTexts()).join(' ');
  R.rec(G, 'Сеть выключена полностью: ИИ сообщает понятную ошибку, правки сохранены', msg.length > 10 && (await frame.locator('h1').first().innerText()) === 'Rewritten by the local model', 'сообщение об ошибке; холст тот же', msg.slice(0, 160), ENV);
  await page.screenshot({ path: join(OUT, 'shots', 'ai-network-off.png') });
} catch (e) {
  R.rec('Сценарий', 'Без исключений', false, '—', e.stack ?? String(e), ENV);
} finally {
  R.save(); stopAll(); ai.close(); await browser.close();
}
const failed = R.steps.filter((x) => x.status !== 'ПРОЙДЕНО').length;
console.log(`${R.steps.length - failed}/${R.steps.length} passed`);
process.exit(failed ? 1 : 0);
