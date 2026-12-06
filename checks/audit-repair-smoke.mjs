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
  // Flexible editing is part of Pro and Studio: on Free the card says so and opens the plans instead of switching.
  const chooser = page.getByRole('dialog',{name:'Choose an editing mode'});
  await chooser.getByText('Pro and Studio plans · structure and styles',{exact:true}).waitFor();
  await chooser.getByRole('button',{name:'See Pro plans',exact:true}).click();
  const plans = page.getByRole('dialog',{name:/plans/i});
  await plans.waitFor();
  await page.keyboard.press('Escape');
  await plans.waitFor({state:'hidden'});
  await action.click();
  await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  const tabs = page.getByRole('navigation',{name:'Editor',exact:true});
  await tabs.waitFor();
  assert.equal(await page.getByRole('button',{name:'Simple start',exact:true}).getAttribute('aria-pressed'),'true');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth),390);

  await page.getByRole('button',{name:'Flexible editing',exact:true}).click();
  await plans.waitFor();
  assert.equal(await page.getByRole('button',{name:'Simple start',exact:true}).getAttribute('aria-pressed'),'true');
  await page.keyboard.press('Escape');
  await plans.waitFor({state:'hidden'});

  const [file] = await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);
  const markup = await readFile(await file.path(),'utf8');
  assert.match(markup,/^<!doctype html>/);
  assert.match(markup,/ORBIT PULSE EXPLORER/);

  // Simple start: no adding pages or sections, with a note that points to Flexible editing.
  await tabs.getByRole('button',{name:'Structure',exact:true}).click();
  await page.getByText(/Features marked 🔒 are in Flexible editing/).waitFor();
  assert.equal(await page.getByRole('button',{name:'+ Page 🔒',exact:true}).count(),1);
  assert.equal(await page.getByRole('button',{name:'+ Add section 🔒',exact:true}).count(),1);
  assert.equal(await page.getByRole('button',{name:'+ Page',exact:true}).count(),0);
  assert.equal(await page.getByRole('button',{name:'+ Add section',exact:true}).count(),0);

  await page.getByRole('button',{name:'← Catalogue',exact:true}).click();
  await page.waitForURL(url=>url.searchParams.get('view') === 'templates');
  await page.getByRole('button',{name:/^View demo:/}).first().waitFor();
  assert.equal(await page.locator('#start-title').count(),0);
  assert.deepEqual(dialogs,[]);
  assert.ok(!hosts.has('fonts.googleapis.com'));
  process.stdout.write('Orbit secondary category, 44px, Flexible editing locked on Free, Simple start limits, HTML and catalogue return passed\n');
} finally {
  await browser.close();
  server.close();
}
