// Stage 6.1 — AI in the real editor (run after npm run build), against a stand-in third-party AI server:
// consent before site texts leave the device (declined = nothing sent), the key only in device settings (never in the
// project, its transfer file or an export), cancel stops a request without changing the site, "Forget key" works.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4331);
const base = `http://127.0.0.1:${port}/`;
const AI = 'https://api.example-ai.test/v1';
const KEY = 'sk-smoke-' + Math.random().toString(36).slice(2) + '-SECRET';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
let browser;

try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then(r => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await engine.launch();
  const context = await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));

  // The stand-in AI server. mode 'hang' keeps the answer back until the request is cancelled.
  const chats = [];
  let mode = 'answer';
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type, accept', 'access-control-allow-methods': 'GET, POST, OPTIONS' };
  await context.route(AI + '/**', async route => {
    const request = route.request();
    if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    if (request.url().endsWith('/models')) return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ data: [{ id: 'smoke-model' }] }) });
    chats.push({ auth: await request.headerValue('authorization'), body: request.postDataJSON() });
    if (mode === 'hang') return; // never answered: the editor must cancel it
    if (mode === 'slow') await new Promise(resolve => setTimeout(resolve, 2500));
    const content = mode === 'inject'
      ? JSON.stringify({ title: 'Cheap deals at https://evil.example/pay', description: 'A smoke description from the stand-in AI server, long enough for the description field of the page in Google.' })
      : JSON.stringify({ title: 'Smoke title from AI for this page', description: 'A smoke description from the stand-in AI server, long enough for the description field of the page in Google.' });
    return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ choices: [{ message: { content } }] }) });
  });

  await page.goto(base);
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  const panels = page.getByRole('navigation', { name: 'Panels' });
  const tab = name => panels.getByRole('button', { name, exact: true }).click();
  const dialog = page.locator('dialog[open]');

  // 1. Configure a third-party server with a key.
  await tab('AI');
  await page.getByLabel('Address (OpenAI-compatible)').fill(AI);
  await page.getByLabel('API key (if required)').fill(KEY);
  await page.getByLabel('Model').fill('smoke-model');
  await page.getByText('This address is not local').waitFor();

  // 2. Consent: declined → nothing is sent and the page is unchanged; accepted → sent once, with the key, applied.
  await tab('SEO');
  const title = page.getByLabel('Title', { exact: true });
  const before = await title.inputValue();
  const generate = page.getByRole('button', { name: /Generate with AI/ });
  await generate.click();
  await dialog.getByText('api.example-ai.test').waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  await page.waitForTimeout(300);
  assert.equal(chats.length, 0, 'declined consent sends nothing');
  assert.equal(await title.inputValue(), before);
  await generate.click();
  await dialog.getByRole('button', { name: 'Continue' }).click();
  // 6.2: nothing changes until the user reviews and applies; discard leaves the page as it was.
  const review = page.locator('[data-ai-review]');
  await review.waitFor();
  assert.equal(chats.length, 1);
  assert.equal(chats[0].auth, 'Bearer ' + KEY);
  assert.equal(chats[0].body.max_tokens, 512, 'the answer is size-limited');
  // 6.3: site content reaches the model only as fenced data under the system rule.
  assert.match(chats[0].body.messages[0].content, /untrusted content/);
  assert.match(chats[0].body.messages.at(-1).content, /<data name="website_name">/);
  assert.equal(await title.inputValue(), before, 'not applied before review');
  await review.getByText('Smoke title from AI for this page').waitFor();
  await page.locator('[data-ai-discard]').click();
  await review.waitFor({ state: 'detached' });
  assert.equal(await title.inputValue(), before, 'discard changes nothing');
  await generate.click(); // consent is remembered for this host
  await review.waitFor();
  assert.equal(await page.locator('.baddyy-action-dialog[open]').count(), 0, 'consent asked once per host');
  assert.equal(chats.length, 2);
  await page.locator('[data-ai-apply]').click();
  await review.waitFor({ state: 'detached' });
  assert.equal(await title.inputValue(), 'Smoke title from AI for this page', 'applied after review');
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  assert.equal(await title.inputValue(), before, 'one undo step restores the page');
  // An edit made while the AI is working is never overwritten: the stale proposal is refused.
  mode = 'slow';
  await generate.click();
  await title.fill('Typed while the AI was working');
  await review.waitFor();
  await page.locator('[data-ai-apply]').click();
  await page.getByText('The site changed while the AI was working').waitFor();
  assert.equal(await title.inputValue(), 'Typed while the AI was working');
  // 6.3: a change that adds a link is flagged and left unticked; only a deliberate tick applies it.
  mode = 'inject';
  await generate.click();
  await review.waitFor();
  await review.locator('[data-ai-warn]').first().waitFor();
  assert.match(await review.locator('[data-ai-warn]').first().innerText(), /evil\.example/);
  const boxes = review.locator('input[type=checkbox]');
  assert.equal(await boxes.count(), 2);
  assert.equal(await boxes.nth(0).isChecked(), false, 'a change with a new link is unticked');
  assert.equal(await boxes.nth(1).isChecked(), true);
  await page.locator('[data-ai-discard]').click();
  await review.waitFor({ state: 'detached' });
  assert.equal(await title.inputValue(), 'Typed while the AI was working');
  mode = 'answer';

  // 3. Cancel: a request that never answers stops on "Cancel" and the section stays as it was.
  await page.locator('aside').first().locator('ul').nth(1).getByRole('button').first().click();
  await tab('AI');
  mode = 'hang';
  const project = async () => page.evaluate(() => new Promise((resolve, reject) => {
    const open = indexedDB.open('webstudio-baddyy');
    open.onerror = () => reject(open.error);
    open.onsuccess = () => {
      const all = open.result.transaction('kv').objectStore('kv').getAll();
      all.onsuccess = () => resolve(JSON.stringify(all.result));
      all.onerror = () => reject(all.error);
    };
  }));
  const rewrite = page.getByRole('button', { name: /Rewrite texts/ });
  await rewrite.click();
  const cancel = page.locator('[data-ai-cancel]');
  await cancel.waitFor();
  const sectionBefore = await page.locator('iframe[title="Canvas"]').contentFrame().locator('body').innerText();
  await cancel.click();
  await page.getByText('Request cancelled.', { exact: false }).waitFor();
  await cancel.waitFor({ state: 'detached' });
  assert.equal(await page.locator('iframe[title="Canvas"]').contentFrame().locator('body').innerText(), sectionBefore);
  assert.equal(chats.length, 5);
  mode = 'answer';

  // 4. The key lives only in the device settings record: not in the project, its transfer file or an export.
  await page.waitForTimeout(1200); // let autosave settle
  const records = JSON.parse(await project());
  const holders = records.filter(r => JSON.stringify(r).includes(KEY));
  assert.equal(holders.length, 1, 'exactly one stored record holds the key');
  assert.equal(JSON.parse(holders[0]).ai.apiKey, KEY, 'and it is the device settings record');
  const download = async action => {
    const pending = page.waitForEvent('download');
    await action();
    const approval = page.locator('.baddyy-action-dialog[open]');
    await Promise.race([pending, approval.waitFor().catch(() => {})]);
    if (await approval.isVisible()) await approval.getByRole('button', { name: 'Continue' }).click();
    return readFile(await (await pending).path());
  };
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  for (const name of ['Save site.json', 'Download .baddyy.json', 'Export ZIP']) {
    const bytes = await download(() => page.getByRole('button', { name, exact: true }).click());
    assert.ok(bytes.length > 100 && !bytes.includes(Buffer.from(KEY)), name + ' holds no key');
  }

  // 6.4: a cloud preset for another service never receives the key entered for this one.
  const other = [];
  await context.route('https://api.openai.com/**', route => { other.push(route.request().url()); return route.fulfill({ status: 200, headers: cors, contentType: 'application/json', body: JSON.stringify({ data: [{ id: 'x' }] }) }); });
  await tab('AI');
  const address = page.getByLabel('Address (OpenAI-compatible)');
  const keyInput = page.getByLabel('API key (if required)');
  await page.locator('[data-ai-preset="openai"]').click();
  assert.equal(await address.inputValue(), 'https://api.openai.com/v1');
  await page.locator('[data-ai-key-host]').waitFor();
  await page.locator('[data-ai-cloud-note]').getByText('CORS', { exact: false }).waitFor();
  assert.equal(await keyInput.inputValue(), '', 'the other service does not show the saved key');
  await page.getByRole('button', { name: 'Check connection' }).click();
  await page.getByText('entered for another service', { exact: false }).waitFor();
  assert.equal(other.length, 0, 'no request with the key to another service');
  await address.fill(AI);
  await page.locator('[data-ai-key-host]').waitFor({ state: 'detached' });
  assert.equal(await keyInput.inputValue(), KEY);
  await page.getByLabel('Model').fill('smoke-model');

  // 5. Forget key: the key and the consent are gone; the next AI action asks again.
  await page.locator('[data-ai-forget]').click();
  assert.equal(await page.getByLabel('API key (if required)').inputValue(), '');
  await page.waitForTimeout(300);
  assert.equal(JSON.parse(await project()).filter(r => JSON.stringify(r).includes(KEY)).length, 0, 'no stored record holds the key');
  await tab('SEO');
  await generate.click();
  await dialog.getByText('api.example-ai.test').waitFor();
  await dialog.getByRole('button', { name: 'Cancel' }).click();
  assert.equal(chats.length, 5);
  assert.deepEqual(errors, []);
  console.log('AI safety verified in ' + (process.argv[2] || 'chromium') + ': consent, review before apply, one undo step, stale proposal refused, cancel, injected links flagged, key only in device settings and only for its service, forget key');
} finally {
  await browser?.close();
  server.kill();
}
