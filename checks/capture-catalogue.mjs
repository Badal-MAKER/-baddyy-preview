import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import { once } from 'node:events';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { storeCoverRoutes } from '../assets/catalogue-2026/store-previews.js';
const TEMPLATE_COUNT = Number(process.env.BADDYY_TEMPLATE_COUNT || 272); // main: 272; source-сборки: 274

process.env.PW_TEST_SCREENSHOT_NO_FONTS_READY = "1";

const root = process.cwd();
const folder = 'assets/catalogue-2026';
const bundlePath = 'assets/index-BIh05mbW.js';
const original = await readFile(bundlePath, 'utf8');
const captureExport = `
export function captureCatalogue(index) {
  if (index == null) return M8.map(({id,category,name}) => ({id,category,name}));
  const template = M8[index];
  const site = bd(template, 'ru');
  const terms = site.pages.flatMap(({title, sections}) => [
    ...Object.values(title), ...(sections || []).map(section => section.type || section.kind)
  ]).filter(Boolean);
  return {html:cA(site,0,false), pages:site.pages.length, terms:[...new Set(terms)]};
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
  assert.equal(new Set(templates.map(template => template.id)).size, TEMPLATE_COUNT);
  assert.equal(new Set(templates.map(template => template.category)).size, 13);
  await mkdir(folder + '/thumbnails', {recursive:true});
  const metadata = {};
  let next = 0;
  async function capture() {
    const preview = await context.newPage();
    try {
      while (next < templates.length) {
        const index = next++;
        const { id } = templates[index];
        assert.match(id, /^[a-z0-9-]+$/i);
        const {html, pages, terms} = await tab.evaluate(index => window.captureCatalogue(index), index);
        assert.ok(pages > 0, id);
        metadata[id] = { pages, terms };
        if (Object.hasOwn(storeCoverRoutes,id)) continue;
        await preview.setContent(html, {waitUntil:'domcontentloaded', timeout:20000});
        await preview.evaluate(async () => {
          const ready = Promise.all([document.fonts.ready,
            ...Array.from(document.images).filter(img => img.getBoundingClientRect().top < 640)
              .map(img => img.decode().catch(() => {}))]);
          await Promise.race([ready, new Promise(resolve => setTimeout(resolve, 1500))]);
        });
        await sharp(await preview.screenshot({animations:'disabled', timeout:10000})).resize(640,320)
          .webp({quality:72}).toFile(folder + '/thumbnails/' + id + '.webp');
      }
    } finally {
      await preview.close();
    }
  }
  await Promise.all(Array.from({length:4}, () => capture()));
  assert.equal(Object.keys(metadata).length, templates.length);
  await writeFile(folder + '/preview-metadata.js',
    'export const previewMetadata = ' + JSON.stringify(Object.fromEntries(templates.map(({id}) => [id,metadata[id]]))) + ';\n');
} finally {
  await browser?.close();
  server.close();
}
