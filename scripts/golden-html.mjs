// Эталон HTML: для каждого шаблона опубликованной сборки (ветка main) рендерит каждую страницу и карточку
// коллекции в обоих языках (renderDocument, цель html) и записывает sha256 документа. Перед рендером в site.json
// id заменяются на n0, n1… и ISO-даты — на фиксированную, поэтому снимок детерминирован.
//   node scripts/golden-html.mjs <папка main> tests/golden/live-html.json [папка для полного HTML]
// В сборке main: renderDocument экспортирован как `a`, detailPages — как `d`, каталог — как `b5`.
import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
// Playwright — из проекта или глобальной установки (NODE_PATH): require учитывает NODE_PATH, import — нет.
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(process.argv[2]);
const out = process.argv[3];
const dump = process.argv[4];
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
const rows = await page.evaluate(async () => {
  const m = await import('./assets/index-BIh05mbW.js');
  const normalise = (site) => {
    const ids = new Map();
    const walk = (v) => {
      if (Array.isArray(v)) return v.map(walk);
      if (v && typeof v === 'object') {
        const o = {};
        for (const k of Object.keys(v)) {
          let x = v[k];
          if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') { if (!ids.has(x)) ids.set(x, 'n' + ids.size); x = ids.get(x); }
          else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '2026-01-01T00:00:00.000Z';
          o[k] = walk(x);
        }
        return o;
      }
      return v;
    };
    return walk(site);
  };
  return m.b5.map((t) => {
    try {
      const site = normalise(t.build({ locales: ['ru', 'en'] }));
      const docs = [];
      for (const p of site.pages) for (const locale of site.meta.locales) docs.push({ path: '/' + p.slug, locale, html: m.a(site, p, { target: 'html', locale }) });
      for (const d of m.d(site)) for (const locale of site.meta.locales) docs.push({ path: `/${d.collection.id}/${d.item.slug}`, locale, html: m.a(site, d.page, { target: 'html', locale }, d) });
      return { id: t.id, docs };
    } catch (e) { return { id: t.id, error: String(e) }; }
  });
});
const H = (x) => createHash('sha256').update(x).digest('hex');
if (dump) await mkdir(dump, { recursive: true });
const templates = [];
for (const r of rows) {
  if (r.error) { templates.push(r); continue; }
  if (dump) await writeFile(join(dump, r.id + '.json'), JSON.stringify(r.docs));
  templates.push({ id: r.id, documents: r.docs.map((d) => ({ path: d.path, locale: d.locale, sha256: H(d.html), bytes: d.html.length })) });
}
await writeFile(out, JSON.stringify({ source: 'main 7b96e1e (index-BIh05mbW.js + assets/* packs)', count: templates.length, documents: templates.reduce((a, t) => a + (t.documents?.length ?? 0), 0), templates }, null, 1) + '\n');
console.log(templates.length, 'templates', templates.reduce((a, t) => a + (t.documents?.length ?? 0), 0), 'documents', 'errors', templates.filter((t) => t.error).length);
await browser.close();
server.close();
