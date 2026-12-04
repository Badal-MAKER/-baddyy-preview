import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { once } from 'node:events';
import { chromium } from 'playwright';

process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = "1";

const root = process.cwd();
const bundlePath = 'assets/index-BIh05mbW.js';
const original = await readFile(bundlePath, 'utf8');
const captureExport = `
export function captureCatalogue(index) {
  if (index == null) return M8.map(({id,category,name,description}) => ({id,category,name,description}));
  const template = M8[index];
  const site=bd(template,'ru');
  const locale = site.meta.defaultLocale;
  return CE(site,'preview').filter(entry => entry.locale === locale).map(({page,detail})=>({
    id:page.id,slug:page.slug,title:page.title,
    html:cA(site,site.pages.indexOf(page),false,'',detail).replace('</body>', () =>
      '<script data-demo-search="">' + xE + '</' + 'script></body>')
  }));
}`;
const server = createServer(async (req, res) => {
  try {
    const path = new URL(req.url, 'http://localhost').pathname;
    const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (!file.startsWith(root + sep)) return res.writeHead(404).end();
    const type = path.endsWith('.js') ? 'text/javascript' : path.endsWith('.css') ? 'text/css' : 'text/html';
    const body = file === resolve(bundlePath) ? original + captureExport : await readFile(file);
    res.writeHead(200, { 'content-type': type }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
let browser;
try {
  browser = await chromium.launch({ executablePath: process.env.BADDYY_CHROMIUM || undefined });
  const context = await browser.newContext({locale:'ru-RU', viewport:{width:1280,height:640}, reducedMotion:'reduce'});
  const tab = await context.newPage();
  await tab.goto('http://127.0.0.1:' + server.address().port);
  await tab.evaluate(async () => {
    await import('/assets/catalogue-2026/start.js');
    window.captureCatalogue = (await import('/assets/index-BIh05mbW.js')).captureCatalogue;
  });
  const templates = await tab.evaluate(() => window.captureCatalogue());
  assert.equal(new Set(templates.map(template => template.id)).size, 257);
  assert.equal(new Set(templates.map(template => template.category)).size, 13);
  const { gzipSync } = await import('node:zlib');
  const art = new Map();
  const entries=[];
  for (let i=0;i<templates.length;i++){
    const pages=await tab.evaluate(index=>window.captureCatalogue(index),i);
    const data=pages.map(page=>({...page,html:page.html.replace(/data:[a-z0-9/+.-]+;base64,[a-zA-Z0-9+/=]+/gi,value=>{
      if(!art.has(value))art.set(value,art.size);
      return 'data-asset-ref-'+art.get(value);
    })}));
    entries.push({...templates[i],pages:data.length,packed:gzipSync(JSON.stringify(data)).toString('base64')});
  }
  await writeFile('offline/catalogue.json',JSON.stringify({entries,assets:[...art.keys()]}));
  console.log(entries.length+' templates');
} finally {
 await browser?.close();server.close();
}
