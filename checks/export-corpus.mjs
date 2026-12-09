import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile, writeFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
import {performance} from 'node:perf_hooks';
import {chromium, webkit} from 'playwright';
const TEMPLATE_COUNT = Number(process.env.BADDYY_TEMPLATE_COUNT || 272); // main: 272; source-сборки: 274

const root = process.cwd();
const server = createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (!file.startsWith(root + sep)) return response.writeHead(404).end();
    const types = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.webp':'image/webp','.svg':'image/svg+xml'};
    const body = await readFile(file);
    response.writeHead(200, {'Content-Type':types[extname(file)] || 'application/octet-stream'}).end(body);
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const engine = process.env.BADDYY_WEBKIT ? webkit : chromium;
const browser = await engine.launch({executablePath:process.env.BADDYY_WEBKIT_EXECUTABLE || undefined});
try {
  const source = await browser.newPage();
  await source.goto('http://127.0.0.1:' + server.address().port + '/', {waitUntil:'domcontentloaded'});
  const inventory = await source.evaluate(async () => {
    await import('/assets/catalogue-2026/start.js');
    const {b5: templates} = await import('/assets/index-BIh05mbW.js');
    return templates.map(template => template.id);
  });
  assert.equal(new Set(inventory).size, TEMPLATE_COUNT);
  const reports = [];
  const context = await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',offline:true});
  const first = Number(process.env.BADDYY_CORPUS_START || 0);
  const last = Number(process.env.BADDYY_CORPUS_END || inventory.length);
  const ids = process.env.BADDYY_CORPUS_IDS?.split(',').filter(Boolean);
  const selected = ids ? inventory.filter(id => ids.includes(id)) : inventory.slice(first,last);
  if (ids) assert.equal(selected.length, ids.length);
  for (const id of selected) {
    const row = {id};
    try {
      const result = await source.evaluate(async templateId => {
        const {b5: templates} = await import('/assets/index-BIh05mbW.js');
        const {readProjectState, restoreProjectState} = await import('/assets/catalogue-2026/project-state.js');
        const {prepareProjectHTML} = await import('/assets/catalogue-2026/workspace-export.js');
        const template = templates.find(item => item.id === templateId);
        const site = template.build({locales:['en','ru']});
        const started = performance.now();
        const snapshot = readProjectState(site,'pro');
        const restored = restoreProjectState(snapshot,site);
        const normalize = value => JSON.stringify(value, (_, value) =>
          value && typeof value === 'object' && !Array.isArray(value)
            ? Object.fromEntries(Object.entries(value).sort(([a],[b])=>a.localeCompare(b))) : value);
        const roundTrip = normalize(snapshot) === normalize(readProjectState(restored,'pro'));
        const html = await prepareProjectHTML(restored, 'en', 'pro');
        return {html, pages:site.pages.length, roundTrip, generationMs:performance.now()-started};
      }, id);
      const {html, ...metrics} = result;
      Object.assign(row,metrics,{bytes:Buffer.byteLength(html)});
      const page = await context.newPage();
      const errors = [];
      const requests = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => {
        if (/^https?:/.test(request.url())) requests.push(request.url().slice(0,250));
      });
      try {
        const started = performance.now();
        await page.setContent(html,{waitUntil:'load',timeout:10000});
        const target = await page.locator('iframe[title="Website"]').count() ? page.frameLocator('iframe[title="Website"]') : page;
        await target.locator('body > :not(script):not(style):not(template)').first().waitFor({state:'attached',timeout:5000});
        row.loadMs = performance.now()-started;
        row.requests = [...new Set(requests)];
        row.errors = [...new Set(errors)];
        row.overflow = await target.locator('html').evaluate(el => el.scrollWidth > el.clientWidth + 1);
      } finally {
        await page.close();
      }
    } catch (error) {
      row.failure = error.message;
    }
    reports.push(row);
    if (reports.length % 32 === 0) process.stderr.write('Measured '+reports.length+'/'+selected.length+'\n');
  }
  if (process.env.BADDYY_CORPUS_REPORT) await writeFile(process.env.BADDYY_CORPUS_REPORT, JSON.stringify(reports,null,2));
  const failures = reports.filter(row => row.failure || row.errors?.length || row.requests?.length || row.overflow || !row.roundTrip);
  const times = reports.filter(row => row.loadMs).map(row => row.loadMs).sort((a,b) => a-b);
  const bytes = reports.filter(row => row.bytes).map(row => row.bytes).sort((a,b) => a-b);
  const p95 = values => values[Math.ceil(values.length*.95)-1];
  process.stdout.write(JSON.stringify({templates:reports.length,passed:reports.length-failures.length,p95LoadMs:p95(times),p95Bytes:p95(bytes),maxBytes:bytes.at(-1),failures})+'\n');
  assert.equal(failures.length,0);
} finally {
  await browser.close();
  server.close();
}
