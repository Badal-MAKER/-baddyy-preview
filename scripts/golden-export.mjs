// Эталон экспорта: для каждого шаблона опубликованной сборки (ветка main) собирает ZIP-наборы файлов
// HTML, PHP, Next.js и «обновление PHP-сайта» тем же кодом, что редактор main (Gr = экспорт с паспортом и
// PHP-развёртыванием, Jr = обновление PHP), и записывает sha256 каждого набора (путь + sha256 каждого файла).
//   node scripts/golden-export.mjs <папка main> tests/golden/live-export.json [папка для списков файлов]
// Функции редактора не экспортированы из Editor-*.js; скрипт отдаёт браузеру копию модуля (рядом, /assets/__editor.js) с дописанным
// `export { Gr, Jr }` — файлы main не меняются. Нормализация site.json — та же, что в golden-html.mjs;
// секреты детерминированы (random = нули), язык паспорта — ru.
import { createServer } from 'node:http';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { extname, join, resolve } from 'node:path';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');

const root = resolve(process.argv[2]);
const out = process.argv[3];
const dump = process.argv[4];
const EDITOR = 'assets/Editor-DXPfCzpz.js';
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json' };
const server = createServer(async (q, r) => {
  try {
    const path = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (path === '/assets/__editor.js') {
      const src = await readFile(join(root, EDITOR), 'utf8');
      return r.writeHead(200, { 'Content-Type': 'text/javascript' }).end(src + '\nexport { Gr as __zip, Jr as __update };\n');
    }
    let f = resolve(root, '.' + path);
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
  const ed = await import('./assets/__editor.js');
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
  const enc = new TextEncoder();
  const hex = async (v) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', typeof v === 'string' ? enc.encode(v) : v))].map((b) => b.toString(16).padStart(2, '0')).join('');
  const list = async (files) => Promise.all([...files.entries()].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)).map(async ([p, v]) => [p, await hex(v)]));
  const opts = { badge: false, admin: true, random: (n) => '0'.repeat(n * 2) };
  const res = [];
  for (const t of m.b5) {
    try {
      const site = normalise(t.build({ locales: ['ru', 'en'] }));
      const exports = {};
      for (const target of ['html', 'php', 'next']) exports[target] = await list(ed.__zip(site, target, { ...opts, admin: target !== 'html' }, 0).files);
      exports['php-update'] = await list(ed.__update(site, opts, 0).files);
      res.push({ id: t.id, exports });
    } catch (e) { res.push({ id: t.id, error: String(e && e.stack || e) }); }
  }
  return res;
});
const H = (x) => createHash('sha256').update(x).digest('hex');
if (dump) await mkdir(dump, { recursive: true });
const templates = [];
for (const r of rows) {
  if (r.error) { templates.push(r); continue; }
  if (dump) await writeFile(join(dump, r.id + '.json'), JSON.stringify(r.exports));
  templates.push({ id: r.id, exports: Object.fromEntries(Object.entries(r.exports).map(([k, files]) => [k, { files: files.length, sha256: H(files.map(([p, h]) => `${p}\0${h}\n`).join('')) }])) });
}
await writeFile(out, JSON.stringify({ source: 'main 7b96e1e (Editor-DXPfCzpz.js Gr/Jr)', count: templates.length, templates }, null, 1) + '\n');
console.log(templates.length, 'templates', 'errors', templates.filter((t) => t.error).length);
if (templates.find((t) => t.error)) console.log(templates.find((t) => t.error).error.slice(0, 600));
await browser.close();
server.close();
