// Эталон английской части для шаблонов из tests/source-ahead.mjs (в source у них есть русская версия, в main — нет).
// Снимается с опубликованной сборки main тем же кодом, что использует тест tests/catalogue-ahead.test.ts:
//   siteEn — sha256 site.json (ru+en) после замены каждого {ru,en} на en: английские данные совпадают с main;
//   html   — sha256 каждого английского документа (renderDocument, цель html) без кода встроенных <script>
//            (скрипт магазина в source двуязычный; JSON-конфиг сравнивается).
//   node scripts/golden-ahead.mjs <папка main> tests/golden/source-ahead.json
// В сборке main: renderDocument экспортирован как `a`, detailPages — как `d`, каталог — как `b5`.
import { createServer } from 'node:http';
import { readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
import { normaliseForHtml, siteEnJson, SOURCE_AHEAD, stripScripts } from '../tests/source-ahead.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(process.argv[2]);
const out = process.argv[3];
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json' };
const server = createServer(async (q, r) => {
  try {
    let f = resolve(root, '.' + decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if ((await stat(f)).isDirectory()) f = join(f, 'index.html');
    r.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }).end(await readFile(f));
  } catch { r.writeHead(404).end(); }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load' });
await page.waitForTimeout(4000);
const rows = await page.evaluate(async ({ ids, code }) => {
  const m = await import('./assets/index-BIh05mbW.js');
  const [siteEnJson, normaliseForHtml, stripScripts] = code.map((src) => (0, eval)('(' + src + ')'));
  return ids.map((id) => {
    const t = m.b5.find((x) => x.id === id);
    if (!t) return { id, error: 'missing in main' };
    const site = normaliseForHtml(t.build({ locales: ['ru', 'en'] }));
    const html = [];
    for (const p of site.pages) html.push({ path: '/' + p.slug, html: stripScripts(m.a(site, p, { target: 'html', locale: 'en' })) });
    for (const d of m.d(site)) html.push({ path: `/${d.collection.id}/${d.item.slug}`, html: stripScripts(m.a(site, d.page, { target: 'html', locale: 'en' }, d)) });
    return { id, siteEn: siteEnJson(t.build({ locales: ['ru', 'en'] })), html };
  });
}, { ids: SOURCE_AHEAD, code: [siteEnJson, normaliseForHtml, stripScripts].map(String) });
const H = (x) => createHash('sha256').update(x).digest('hex');
const errors = rows.filter((r) => r.error);
if (errors.length) throw new Error(JSON.stringify(errors));
const templates = rows.map((r) => ({ id: r.id, siteEn: H(r.siteEn), html: r.html.map((d) => ({ path: d.path, sha256: H(d.html) })) }));
await writeFile(out, JSON.stringify({ source: 'main 557c24f (index-BIh05mbW.js + assets/* packs)', templates }, null, 1) + '\n');
console.log(templates.map((t) => `${t.id}: ${t.html.length} EN documents`).join('\n'));
await browser.close();
server.close();
