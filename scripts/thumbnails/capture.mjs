// Step 2 of `npm run thumbnails`: screenshot the first screen of each exported template (1280×640 → 640×320 webp).
// English covers: public/assets/catalogue-2026/thumbnails/<id>.webp; Russian: thumbnails/ru/<id>.webp.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');

const SRC = resolve('.e2e/thumbnails');
const OUT = resolve('public/assets/catalogue-2026/thumbnails');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.avif': 'image/avif', '.woff2': 'font/woff2', '.json': 'application/json' };
const list = JSON.parse(await readFile(join(SRC, 'list.json'), 'utf8'));
await mkdir(join(OUT, 'ru'), { recursive: true });

const browser = await chromium.launch();
// Scale and encode in the browser (canvas → webp), so no image library is needed.
const encoder = await (await browser.newContext()).newPage();
const toWebp = async (png) => Buffer.from(await encoder.evaluate(async (b64) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
  const c = document.createElement('canvas'); c.width = 640; c.height = 320;
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, 640, 320);
  return c.toDataURL('image/webp', 0.72).split(',')[1];
}, png.toString('base64')), 'base64');
let next = 0, failed = 0;
async function worker() {
  while (next < list.length) {
    const { id, lang, page } = list[next++];
    const root = join(SRC, lang, id);
    const context = await browser.newContext({ locale: lang === 'ru' ? 'ru-RU' : 'en-US', viewport: { width: 1280, height: 640 }, reducedMotion: 'reduce' });
    await context.route('**/*', async (route) => {
      const url = new URL(route.request().url());
      if (url.hostname !== 'site.test') return route.abort();
      let path = decodeURIComponent(url.pathname);
      if (path.endsWith('/')) path += 'index.html';
      try { await route.fulfill({ body: await readFile(join(root, path)), contentType: TYPES[extname(path)] || 'application/octet-stream' }); }
      catch { await route.fulfill({ status: 404, body: '' }); }
    });
    const tab = await context.newPage();
    try {
      await tab.goto('https://site.test/' + page, { waitUntil: 'load', timeout: 30000 });
      await tab.evaluate(async () => {
        const ready = Promise.all([document.fonts.ready, ...[...document.images].filter((i) => i.getBoundingClientRect().top < 640).map((i) => i.decode().catch(() => {}))]);
        await Promise.race([ready, new Promise((ok) => setTimeout(ok, 3000))]);
      });
      await tab.waitForTimeout(300);
      const shot = await tab.screenshot({ animations: 'disabled' });
      await writeFile(join(OUT, lang === 'ru' ? 'ru' : '', id + '.webp'), await toWebp(shot));
    } catch (e) { failed++; console.error(lang, id, e.message.split('\n')[0]); }
    await context.close();
  }
}
await Promise.all(Array.from({ length: 6 }, worker));
await browser.close();
console.log(`thumbnails: ${list.length - failed} of ${list.length}`);
if (failed) process.exit(1);
