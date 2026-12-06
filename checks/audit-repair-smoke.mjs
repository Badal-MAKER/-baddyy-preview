import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
import {chromium, webkit, devices} from 'playwright';

const root = process.cwd();
const server = createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (!file.startsWith(root + sep)) return response.writeHead(404).end();
    const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml'};
    response.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'}).end(await readFile(file));
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const publicUrl = process.env.BADDYY_PUBLIC;
const base = publicUrl || 'http://127.0.0.1:' + server.address().port;
const engine = process.env.BADDYY_WEBKIT ? webkit : chromium;
const browser = await engine.launch({
  executablePath:process.env.BADDYY_WEBKIT_EXECUTABLE || undefined,
  proxy:publicUrl && process.env.HTTPS_PROXY ? {server:process.env.HTTPS_PROXY} : undefined
});
try {
  const page = await browser.newPage({...devices['iPhone 13'], locale:'en-US', ignoreHTTPSErrors:Boolean(publicUrl), acceptDownloads:true});
  const dialogs = [];
  const hosts = new Set();
  page.on('dialog', async dialog => {dialogs.push(dialog.type()); await dialog.dismiss();});
  page.on('request', request => {const url = new URL(request.url()); if (url.protocol === 'https:') hosts.add(url.hostname);});
  await page.goto(base + '/?view=templates&niche=agency&q=orbit%20pulse',{waitUntil:'domcontentloaded'});
  const action = page.getByRole('button',{name:'Use template: ORBIT PULSE EXPLORER',exact:true});
  await action.waitFor();
  assert.ok(await action.evaluate(el => Math.min(el.getBoundingClientRect().width,el.getBoundingClientRect().height) >= 44));
  await action.click();
  // Both editing modes are free on every plan: the Flexible card says so and no plans dialog opens.
  const chooser = page.getByRole('dialog',{name:'Choose an editing mode'});
  await chooser.getByText('Structure, styles and sections · free',{exact:true}).waitFor();
  assert.equal(await chooser.getByRole('button',{name:'Choose Flexible editing',exact:true}).count(),1);
  assert.equal(await chooser.getByRole('button',{name:'See Pro plans',exact:true}).count(),0);
  const plans = page.getByRole('dialog',{name:/plans/i});
  await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  const tabs = page.getByRole('navigation',{name:'Editor',exact:true});
  await tabs.waitFor();
  assert.equal(await page.getByRole('button',{name:'Simple start',exact:true}).getAttribute('aria-pressed'),'true');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),390);

  await page.getByRole('button',{name:'Flexible editing',exact:true}).click();
  await page.waitForFunction(() => document.querySelector('[data-edit-mode="pro"]')?.getAttribute('aria-pressed') === 'true');
  assert.equal(await plans.count(),0);
  await page.getByRole('button',{name:'Simple start',exact:true}).click();
  await page.waitForFunction(() => document.querySelector('[data-edit-mode="beginner"]')?.getAttribute('aria-pressed') === 'true');

  const [file] = await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);
  const markup = await readFile(await file.path(),'utf8');
  assert.match(markup,/^<!doctype html>/);
  assert.match(markup,/ORBIT PULSE EXPLORER/);

  // Simple start: adding pages or sections is one tap away and switches on Flexible editing (free).
  await tabs.getByRole('button',{name:'Structure',exact:true}).click();
  await page.getByText(/Flexible editing: it is free and turns on with one tap/).waitFor();
  assert.equal(await page.getByRole('button',{name:'+ Page',exact:true}).count(),1);
  await page.getByRole('button',{name:'+ Add section',exact:true}).click();
  await page.waitForFunction(() => document.querySelector('[data-edit-mode="pro"]')?.getAttribute('aria-pressed') === 'true');
  assert.equal(await plans.count(),0);
  await page.keyboard.press('Escape');

  await page.getByRole('button',{name:'← Catalogue',exact:true}).click();
  await page.waitForURL(url=>url.searchParams.get('view') === 'templates');
  await page.getByRole('button',{name:/^View demo:/}).first().waitFor();
  assert.equal(await page.locator('#start-title').count(),0);
  assert.deepEqual(dialogs,[]);
  assert.ok(!hosts.has('fonts.googleapis.com'));
  process.stdout.write('Orbit secondary category, 44px, both editing modes free, Simple start → Flexible in one tap, HTML and catalogue return passed\n');
} finally {
  await browser.close();
  server.close();
}
