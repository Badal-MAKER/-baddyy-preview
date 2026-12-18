#!/usr/bin/env node
/**
 * Шаг 4: фото шаблонов загружаются по требованию. Проверяет production-сборку (`dist`) без прокладок проверок main:
 *   1. главная не запрашивает ни одного файла assets/photos/ и укладывается в бюджет передачи (текст в gzip,
 *      по умолчанию 1.5 МБ);
 *   2. каждый шаблон (webkit — выборка по нишам) на чистой странице: `ensurePhotos(id)` по карте и сборка без заполнителей;
 *   3. демо через интерфейс (`?demo=<id>`, по шаблону на нишу и шаблон без фото): нет заполнителей, изображения
 *      декодируются, фото запрошены только у шаблона с фото;
 *   4. «Использовать шаблон» создаёт проект с настоящими фото.
 *   node scripts/lazy-photos-smoke.mjs [chromium|webkit] [--only=<id,…>]
 */
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { readdir, readFile, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, resolve, sep } from 'node:path';
import { gzipSync } from 'node:zlib';

const require = createRequire(import.meta.url);
const playwright = require('playwright');
const engine = playwright[process.argv[2] === 'webkit' ? 'webkit' : 'chromium'];
const only = process.argv.find((arg) => arg.startsWith('--only='))?.slice(7).split(',');
const root = resolve(import.meta.dirname, '../dist');
const PLACEHOLDER = 'UklGRgAAAABXRUJQVlA4IA==';
// Сейчас главная ≈1.50 МБ (JS ядра и шаблонов без фото; было ≈1.40 МБ до магазинов FORGEFIELD, FIELD STANDARD,
// OBJECT MOBILE, PRISM BEAUTY и SPRINT-магазина из main, их код грузится сразу, как в main); бюджет ловит регресс.
// Цель ≈1 МБ — после ленивой загрузки кода шаблонов.
const HOME_BUDGET = Number(process.env.BADDYY_HOME_BUDGET || 1.7e6);
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.webmanifest': 'application/manifest+json' };

const server = createServer(async (req, res) => {
  try {
    let file = resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://x').pathname));
    if (file !== root && !file.startsWith(root + sep)) throw new Error('outside');
    if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
    res.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(await readFile(file));
  } catch { res.writeHead(404).end(); }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = 'http://127.0.0.1:' + server.address().port + '/';
// Сторожевой таймер: зависание (например, без таймаута в page.evaluate) завершает процесс с этапом, а не съедает задачу CI.
let stage = 'launch';
const step = (name) => { stage = name; if (process.env.LAZY_SMOKE_TRACE) console.log('…', name); };
const watchdog = setTimeout(() => { console.error(`lazy-photos-smoke: no progress, stuck at "${stage}"`); process.exit(1); },
  Number(process.env.LAZY_SMOKE_TIMEOUT_MS || 20 * 60e3));
watchdog.unref();
const browser = await engine.launch();
try {
  step('home');
  // 1. Главная: без фото шаблонов, размер передачи в бюджете.
  const home = await browser.newPage({ locale: 'en-US' });
  const photos = []; const retired = []; let bytes = 0; const sizes = [];
  home.on('response', async (response) => {
    if (response.url().includes('/assets/photos/')) photos.push(response.url());
    const body = await response.body().catch(() => null);
    // Текст хостинг отдаёт в gzip (GitHub Pages, Vercel); изображения — как есть.
    if (body) {
      const type = response.headers()['content-type'] ?? '';
      if (type.includes('javascript') && body.includes('Ashvale Half Marathon')) retired.push(response.url());
      const size = /^(text|application\/(javascript|json|manifest))/.test(type) ? gzipSync(body).length : body.length;
      bytes += size; sizes.push([size, response.url().replace(/^https?:\/\/[^/]+/, '')]);
    }
  });
  await home.goto(url, { waitUntil: 'load' });
  step('home: catalogue button');
  await home.getByRole('button', { name: /^All \d+ templates$/ }).waitFor();
  await home.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  assert.deepEqual(photos, [], 'home page must not load template photos');
  assert.deepEqual(retired, [], 'home page must not load retired template builders');
  console.log(`Home: ${(bytes / 1e6).toFixed(2)} MB transferred (text gzip), 0 template photos`);
  const core = (await readdir(join(root, 'assets'))).find((name) => /^core-[\w-]+\.js$/.test(name));
  const templates = JSON.parse(await readFile(new URL('../src/catalogue/photo-map.json', import.meta.url), 'utf8'));
  await home.close();

  // Выборка: по одному шаблону на нишу и шаблон без фото (демо через интерфейс; на webkit — и шаг 2).
  // В production-сборке часть шаблонов может быть скрыта флагом (например, archive-objects без VITE_ARCHIVE_OBJECTS),
  // поэтому проверяем только фактически присутствующие в api.b5 шаблоны и убеждаемся, что все они есть в photo-map.json.
  const { prodIds, sampleIds } = await (async () => {
    const page = await browser.newPage();
    await page.goto(url);
    const res = await page.evaluate(async (core) => {
      const api = await import('/assets/' + core);
      const all = api.b5.map((t) => t.id);
      const seen = new Set(); const pick = [];
      for (const t of api.b5) if (!seen.has(t.category)) { seen.add(t.category); pick.push(t.id); }
      return { prodIds: all, sampleIds: pick };
    }, core);
    await page.close();
    return res;
  })();
  assert.ok(prodIds.length > 0, 'production build must expose templates in api.b5');
  const prodSet = new Set(prodIds);
  const unmapped = prodIds.filter((id) => !(id in templates));
  assert.deepEqual(unmapped, [], 'every shipped template must be listed in photo-map.json');
  const noPhotoId = prodIds.find((id) => !templates[id].length);
  const sample = only ?? [...new Set([...sampleIds, ...(noPhotoId ? [noPhotoId] : [])])];
  // 2. Все шаблоны: чистая страница, только ядро (assets/core-*.js), фото одного шаблона по карте, сборка без заполнителей.
  //    Отдельная страница на шаблон: ранее загруженные модули не скрывают ошибку карты.
  const probe = await browser.newContext();
  const failures = [];
  // Карта фото от движка не зависит: chromium проходит все шаблоны, webkit — выборку (полный проход > 40 мин в CI).
  const sweep = only ?? (process.argv[2] === 'webkit' ? sample : Object.keys(templates).filter((id) => prodSet.has(id)));
  for (const id of sweep) {
    step('probe ' + id);
    const page = await probe.newPage();
    await page.route(url + '__probe.html', (route) => route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>probe</title>' }));
    await page.goto(url + '__probe.html');
    const result = await page.evaluate(async ({ core, id, placeholder }) => {
      const api = await import('/assets/' + core);
      await api.ensurePhotos(id);
      const template = api.b5.find((item) => item.id === id);
      const json = JSON.stringify([template.build({ locales: ['ru', 'en'] }), template.build({ locales: ['en', 'ru'] })]);
      return { placeholder: json.includes(placeholder), photos: performance.getEntriesByType('resource').filter((r) => r.name.includes('/assets/photos/')).length };
    }, { core, id, placeholder: PLACEHOLDER });
    if (result.placeholder) failures.push(id + ': site still holds a photo placeholder');
    if ((result.photos > 0) !== (templates[id].length > 0)) failures.push(id + ': photo requests ' + result.photos);
    await page.close();
  }
  await probe.close();
  assert.deepEqual(failures, []);
  console.log(`On-demand photos verified for ${sweep.length} templates (fresh page each)`);

  // 3. Демо через интерфейс по выборке.
  const list = sample;
  let checked = 0;
  for (const id of list) {
    step('demo ' + id);
    const page = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 900 } });
    const loaded = new Set();
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('response', (response) => { if (response.url().includes('/assets/photos/')) loaded.add(response.url()); });
    await page.goto(url + '?demo=' + encodeURIComponent(id), { waitUntil: 'domcontentloaded' });
    const dialog = page.getByRole('dialog', { name: /^Demo: / });
    await dialog.waitFor();
    const frame = dialog.locator('iframe');
    await frame.waitFor({ timeout: 60000 });
    // Демо магазинов (FORGEFIELD, FIELD STANDARD, OBJECT MOBILE, SPRINT) — статические страницы через src, остальные — srcdoc.
    const srcdoc = await frame.getAttribute('srcdoc');
    const doc = srcdoc
      ?? (await frame.getAttribute('src') && await dialog.frameLocator('iframe').locator('html').evaluate((html) => html.outerHTML, null, { timeout: 60000 }));
    assert.ok(doc && !doc.includes(PLACEHOLDER), id + ': demo still holds a photo placeholder');
    const broken = await dialog.frameLocator('iframe').locator('img').evaluateAll((images) =>
      // loading="lazy" вне экрана WebKit не грузит вовсе: переводим в eager; ожидание каждой картинки ограничено.
      Promise.all(images.map((img) => { if (img.loading === 'lazy') img.loading = 'eager'; return img; }).map((img) => (img.complete ? Promise.resolve()
        : new Promise((r) => { img.onload = img.onerror = r; setTimeout(r, 15000); }))
        .then(() => (img.currentSrc && img.naturalWidth === 0 ? img.currentSrc.slice(0, 60) : null)))));
    assert.deepEqual(broken.filter(Boolean), [], id + ': broken images in demo');
    // Только фото этого шаблона: у шаблона без фото — ни одного запроса.
    // Статические страницы магазинов берут фото из своей папки, а не из /assets/photos/: для них хватает проверки битых картинок.
    if (srcdoc !== null) assert.equal(loaded.size > 0, templates[id].length > 0, id + ': photo requests ' + loaded.size);
    assert.deepEqual(errors, [], id + ': page errors');
    checked++;
    await page.close();
  }
  console.log(`Demo dialogs with on-demand photos verified for ${checked} templates: ${list.join(', ')}`);

  step('create project');
  // 4. Создание проекта из шаблона с фото: проект открывается, в сохранённом сайте нет заполнителей.
  const page = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 900 } });
  const first = only?.find((id) => templates[id]?.length) ?? 'property-varenne';
  await page.goto(url + '?demo=' + encodeURIComponent(first), { waitUntil: 'domcontentloaded' });
  const dialog = page.getByRole('dialog', { name: /^Demo: / });
  await dialog.getByRole('button', { name: 'Use template', exact: true }).click();
  const simple = page.getByRole('button', { name: 'Choose Simple start', exact: true });
  await simple.click({ timeout: 10000 }).catch(() => {});
  await page.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).waitFor({ timeout: 30000 });
  const saved = await page.evaluate(async () => {
    const db = await new Promise((ok, fail) => { const r = indexedDB.open('webstudio-baddyy'); r.onsuccess = () => ok(r.result); r.onerror = fail; });
    const names = [...db.objectStoreNames];
    const tx = db.transaction(names[0], 'readonly');
    const all = await new Promise((ok) => { const r = tx.objectStore(names[0]).getAll(); r.onsuccess = () => ok(r.result); });
    return JSON.stringify(all);
  });
  assert.ok(saved.length > 10000 && !saved.includes(PLACEHOLDER), `created project must hold real photos (${saved.length} chars: ${saved.slice(0, 120)})`);
  console.log(`Project created from ${first} with real photos (${(saved.length / 1e6).toFixed(2)} MB stored)`);
  if (bytes > HOME_BUDGET) console.log('Largest home responses:\n' + sizes.sort((a, b) => b[0] - a[0]).slice(0, 14).map(([size, name]) => size + ' ' + name).join('\n'));
  assert.ok(bytes <= HOME_BUDGET, `home page transfer ${bytes} exceeds ${HOME_BUDGET}`);
} finally {
  await browser.close();
  server.close();
}
