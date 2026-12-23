// Stage 4.2 — one-click static publish to the user's own Netlify account, end to end in the browser (run after
// npm run build). The Netlify API is simulated (no real account in CI): the smoke checks what the studio sends —
// the checked HTML export at the archive root, the token only in the Authorization header to api.netlify.com —
// and that the token is never stored, while the project's site link is remembered for the next update.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium, webkit } = require('playwright');
const { unzipSync } = require('fflate');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4328);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
let browser;
const TOKEN = 'nfp_SmokeToken_0123456789abcdefXYZ';
const SITE = { id: 'smoke-site-1', url: 'http://calm-otter-7319.netlify.app', ssl_url: 'https://calm-otter-7319.netlify.app', admin_url: 'https://app.netlify.com/sites/calm-otter-7319' };
const shot = async (page, name) => { if (process.env.SMOKE_SHOTS) await page.screenshot({ path: `${process.env.SMOKE_SHOTS}/${name}.png` }); };

/** Everything the page keeps on this device, as text (localStorage, sessionStorage, IndexedDB, Cache Storage keys). */
const deviceData = (page) => page.evaluate(async () => {
  const out = [JSON.stringify({ ...localStorage }), JSON.stringify({ ...sessionStorage })];
  for (const info of await indexedDB.databases()) {
    const db = await new Promise((resolve, reject) => { const r = indexedDB.open(info.name); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
    for (const name of db.objectStoreNames) {
      const rows = await new Promise((resolve, reject) => { const r = db.transaction(name).objectStore(name).getAll(); r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error); });
      out.push(JSON.stringify(rows, (_k, v) => (v instanceof Uint8Array ? new TextDecoder().decode(v) : v)));
    }
    db.close();
  }
  if (globalThis.caches) out.push(JSON.stringify(await caches.keys()));
  return out.join('\n');
});

try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then(r => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await engine.launch();
  const page = await (await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 } })).newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const requests = [];
  let deployState = 0;
  let live = null; // the deploy the simulated site serves
  const netlifyApi = async (route) => {
    const req = route.request();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, PUT', 'Access-Control-Allow-Headers': 'Authorization, Content-Type' } });
    const path = new URL(req.url()).pathname.replace('/api/v1', '');
    requests.push({ method: req.method(), path, auth: await req.headerValue('authorization'), type: await req.headerValue('content-type'), body: req.postDataBuffer() });
    const cors = { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' };
    if (req.method() === 'POST' && path === '/sites') return route.fulfill({ status: 201, headers: cors, body: JSON.stringify(SITE) });
    if (req.method() === 'GET' && path === `/sites/${SITE.id}`) return route.fulfill({ headers: cors, body: JSON.stringify({ ...SITE, ...(live ? { published_deploy: { id: live } } : {}) }) });
    if (req.method() === 'POST' && path === `/sites/${SITE.id}/deploys` && /json/.test(await req.headerValue('content-type') ?? '')) {
      const { files, draft } = JSON.parse(req.postData());
      assert.equal(draft, true);
      return route.fulfill({ headers: cors, body: JSON.stringify({ id: 'draft-1', state: 'uploading', required: [...new Set(Object.values(files))] }) });
    }
    if (req.method() === 'PUT' && path.startsWith('/deploys/draft-1/files/')) return route.fulfill({ headers: cors, body: '{}' });
    if (req.method() === 'GET' && path === `/sites/${SITE.id}/deploys/draft-1`) return route.fulfill({ headers: cors, body: JSON.stringify({ id: 'draft-1', state: 'ready', deploy_ssl_url: 'https://draft-1--calm-otter-7319.netlify.app' }) });
    const restore = path.match(new RegExp(`^/sites/${SITE.id}/deploys/([\\w-]+)/restore$`));
    if (req.method() === 'POST' && restore) { live = restore[1]; return route.fulfill({ headers: cors, body: '{}' }); }
    if (req.method() === 'POST' && path === `/sites/${SITE.id}/deploys`) { deployState = 0; live = 'dep-1'; return route.fulfill({ headers: cors, body: JSON.stringify({ id: 'dep-1', state: 'uploaded' }) }); }
    if (req.method() === 'GET' && path === `/sites/${SITE.id}/deploys/dep-1`) return route.fulfill({ headers: cors, body: JSON.stringify({ id: 'dep-1', state: ++deployState > 1 ? 'ready' : 'processing', deploy_ssl_url: 'https://dep-1--calm-otter-7319.netlify.app' }) });
    return route.fulfill({ status: 404, headers: cors, body: '{}' });
  };
  await page.route('https://api.netlify.com/**', netlifyApi);
  await page.goto(base);
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  const panel = page.locator('[data-netlify-publish]');
  await panel.waitFor();
  const token = panel.getByLabel('Netlify access token', { exact: true });
  const publish = panel.getByRole('button', { name: 'Publish to Netlify', exact: true });
  assert.equal(await token.getAttribute('type'), 'password');
  assert.equal(await publish.isDisabled(), true, 'no token, no publish');

  // 1. Critical Export Doctor items (a form that would fake success) block the live publish; nothing is sent.
  // Without a company e-mail the starter's contact form would show "thank you" and send nothing: that blocks a live publish.
  await page.getByRole('button', { name: 'SEO', exact: true }).click();
  await page.getByLabel('E-mail', { exact: true }).fill('');
  await page.getByText('saved', { exact: true }).waitFor();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  await panel.waitFor();
  assert.equal(await page.locator('[data-export-doctor="html"] [data-doctor="html.not-connected"]').count(), 1);
  {
    await token.fill(TOKEN);
    await publish.click();
    const dialog = page.locator('dialog.baddyy-workspace-dialog[open]');
    await dialog.waitFor();
    assert.match(await dialog.innerText(), /Fix this before publishing\./);
    await dialog.getByRole('button', { name: 'Close' }).click();
    assert.equal(requests.length, 0, 'blocked publish sends nothing');
    await page.getByRole('button', { name: 'SEO', exact: true }).click();
    await page.getByLabel('E-mail', { exact: true }).fill('owner@example.org');
    await page.getByText('saved', { exact: true }).waitFor();
    await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
    await panel.waitFor();
    assert.equal(await page.locator('[data-doctor="html.not-connected"]').count(), 0);
  }

  // 2. Publish: a new site in the user's account, the checked HTML export uploaded, the live URL shown.
  await token.fill(TOKEN);
  await publish.click();
  const qa = page.locator('dialog.baddyy-workspace-dialog[open]');
  if (await qa.waitFor({ timeout: 3000 }).then(() => true, () => false)) await qa.getByRole('button', { name: 'Continue' }).click(); // QA warnings only ask
  const status = panel.locator('[data-netlify-status]');
  await panel.getByText(`Site published: ${SITE.ssl_url}`).waitFor({ timeout: 60000 });
  assert.equal(await status.getAttribute('data-netlify-status'), 'ready');
  await shot(page, 'netlify-published');
  assert.deepEqual(requests.map(r => `${r.method} ${r.path}`), ['POST /sites', `POST /sites/${SITE.id}/deploys`, `GET /sites/${SITE.id}/deploys/dep-1`, `GET /sites/${SITE.id}/deploys/dep-1`]);
  assert.ok(requests.every(r => r.auth === `Bearer ${TOKEN}`), 'token only in the Authorization header');
  const upload = requests[1];
  assert.equal(upload.type, 'application/zip');
  const files = Object.keys(unzipSync(new Uint8Array(upload.body)));
  assert.ok(files.includes('index.html') && files.includes('404.html'), 'site files at the archive root');
  for (const owner of ['README.md', 'export-report.json', 'package.json', '.htaccess']) assert.ok(!files.includes(owner), `${owner} is not published`);
  assert.equal(await token.inputValue(), '', 'token cleared after publishing');
  assert.equal(await panel.locator('[data-netlify-site]').innerText().then(t => t.includes(SITE.ssl_url)), true);

  // 3. The token is nowhere on the device; after a reload the site link is remembered and the next publish updates it.
  const stored = await deviceData(page);
  assert.ok(!stored.includes(TOKEN), 'the token is not stored on the device');
  assert.ok(stored.includes(SITE.id), 'the project remembers its Netlify site');
  await page.reload();
  await page.getByRole('listitem').first().getByRole('button', { name: 'Open' }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  await panel.locator('[data-netlify-site]').waitFor();
  assert.equal(await token.inputValue(), '');
  requests.length = 0;
  await token.fill(TOKEN);
  await panel.getByRole('button', { name: 'Update the site on Netlify', exact: true }).click();
  if (await qa.waitFor({ timeout: 3000 }).then(() => true, () => false)) await qa.getByRole('button', { name: 'Continue' }).click();
  await panel.getByText(`Site published: ${SITE.ssl_url}`).waitFor({ timeout: 60000 });
  assert.deepEqual(requests.slice(0, 2).map(r => `${r.method} ${r.path}`), [`GET /sites/${SITE.id}`, `POST /sites/${SITE.id}/deploys`]);

  // 3a. Staging (Stage 7.3): a draft deploy to review, the live site untouched until the draft is published.
  requests.length = 0;
  await token.fill(TOKEN);
  await panel.getByRole('button', { name: 'Draft first', exact: true }).click();
  if (await qa.waitFor({ timeout: 3000 }).then(() => true, () => false)) await qa.getByRole('button', { name: 'Continue' }).click();
  await panel.getByText('Draft ready — the live site is unchanged.', { exact: false }).waitFor({ timeout: 60000 });
  const draftCreate = requests[1];
  assert.equal(`${draftCreate.method} ${draftCreate.path}`, `POST /sites/${SITE.id}/deploys`);
  assert.equal(draftCreate.type, 'application/json');
  const manifest = Object.keys(JSON.parse(draftCreate.body.toString()).files);
  assert.ok(manifest.includes('/index.html') && manifest.includes('/404.html'), 'site files in the draft');
  for (const owner of ['README.md', 'export-report.json', 'package.json', '.htaccess']) assert.ok(!manifest.includes(`/${owner}`), `${owner} is not in the draft`);
  const puts = requests.filter(r => r.method === 'PUT');
  assert.ok(puts.length > 0 && puts.length <= manifest.length, 'only the requested files are uploaded');
  assert.ok(puts.every(r => r.type === 'application/octet-stream' && r.auth === `Bearer ${TOKEN}`));
  assert.ok(!requests.some(r => r.path.endsWith('/restore')), 'staging does not touch the live site');
  assert.equal(live, 'dep-1');
  assert.equal(await status.getByRole('link', { name: 'Open the site' }).count(), 0, 'a draft does not point at the live site');
  assert.equal(await panel.locator('[data-netlify-draft] a').getAttribute('href'), 'https://draft-1--calm-otter-7319.netlify.app');
  assert.equal(await token.inputValue(), TOKEN, 'the token stays in memory for publishing the reviewed draft');
  const stagedData = await deviceData(page);
  assert.ok(stagedData.includes('draft-1') && !stagedData.includes(TOKEN), 'the draft is remembered, the token is not');
  await shot(page, 'netlify-draft');

  // 3b. Publishing the draft makes it live and keeps the replaced version for a one-click rollback.
  requests.length = 0;
  await panel.getByRole('button', { name: 'Publish the draft', exact: true }).click();
  await panel.getByText(`Draft published: ${SITE.ssl_url}`).waitFor({ timeout: 60000 });
  assert.deepEqual(requests.map(r => `${r.method} ${r.path}`), [`GET /sites/${SITE.id}`, `POST /sites/${SITE.id}/deploys/draft-1/restore`]);
  assert.equal(live, 'draft-1');
  assert.equal(await token.inputValue(), '', 'token cleared after publishing');
  await panel.locator('[data-netlify-draft]').waitFor({ state: 'detached' });
  await panel.locator('[data-netlify-previous]').waitFor();

  // 3c. Rollback restores the version before; the rollback itself can be undone the same way.
  requests.length = 0;
  await token.fill(TOKEN);
  await panel.getByRole('button', { name: 'Restore the previous version', exact: true }).click();
  await panel.getByText(`The previous version is live again: ${SITE.ssl_url}`).waitFor({ timeout: 60000 });
  assert.deepEqual(requests.map(r => `${r.method} ${r.path}`), [`GET /sites/${SITE.id}`, `POST /sites/${SITE.id}/deploys/dep-1/restore`]);
  assert.equal(live, 'dep-1');
  await panel.locator('[data-netlify-previous]').waitFor();
  assert.ok((await deviceData(page)).includes('draft-1'), 'the undo point is the draft that was live');
  await shot(page, 'netlify-rollback');

  // 4. A revoked token gets a plain message and the token is kept in the field for a retry.
  await page.unroute('https://api.netlify.com/**');
  await page.route('https://api.netlify.com/**', route => route.request().method() === 'OPTIONS'
    ? route.fulfill({ status: 204, headers: { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, PUT', 'Access-Control-Allow-Headers': 'Authorization, Content-Type' } })
    : route.fulfill({ status: 401, headers: { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' }, body: '{}' }));
  await token.fill(TOKEN);
  await panel.getByRole('button', { name: 'Update the site on Netlify', exact: true }).click();
  if (await qa.waitFor({ timeout: 3000 }).then(() => true, () => false)) await qa.getByRole('button', { name: 'Continue' }).click();
  await panel.getByText('Netlify did not accept the token (expired or revoked).', { exact: false }).waitFor({ timeout: 60000 });
  assert.equal(await status.getAttribute('data-netlify-status'), 'error');
  assert.ok(!(await status.innerText()).includes(TOKEN));
  await shot(page, 'netlify-error');

  // 5. Unlink forgets the site link (the Netlify site itself stays in the user's account).
  await panel.getByRole('button', { name: 'Unlink', exact: true }).click();
  await panel.locator('[data-netlify-site]').waitFor({ state: 'detached' });
  assert.ok(!(await deviceData(page)).includes(SITE.id));

  // 6. The site goes live even if this device cannot remember its link: success is reported, with an honest note.
  await page.unroute('https://api.netlify.com/**');
  await page.route('https://api.netlify.com/**', netlifyApi);
  await page.evaluate(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (value, key) {
      if (typeof key === 'string' && key.startsWith('netlify-')) throw new DOMException('Test write refused', 'QuotaExceededError');
      return put.call(this, value, key);
    };
  });
  await token.fill(TOKEN);
  await publish.click();
  if (await qa.waitFor({ timeout: 3000 }).then(() => true, () => false)) await qa.getByRole('button', { name: 'Continue' }).click();
  await panel.getByText('the site link could not be remembered on this device', { exact: false }).waitFor({ timeout: 60000 });
  assert.match(await status.innerText(), /^Site published: https:\/\/calm-otter-7319\.netlify\.app/);
  assert.equal(await status.getAttribute('data-netlify-status'), 'ready');
  assert.ok(!(await deviceData(page)).includes(SITE.id));
  assert.deepEqual(errors, []);
  console.log('PASS: checked HTML export published to Netlify (simulated API), draft → publish → rollback, token never stored, site link remembered and updated, errors explained');
} finally {
  await browser?.close();
  server.kill();
}
