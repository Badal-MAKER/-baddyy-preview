// Demo covers (src/workspace/store-previews.js): screenshot each demo route of a published site at 1280×640 ×2
// and save <name>.webp / -1280 / -2560 into public/assets/catalogue-2026/thumbnails.
// Usage: node scripts/thumbnails/capture-store.mjs <site base URL> [name,name…]
import { writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { storeCoverRoutes, storePreviewWidth, storePreviewHeight } from '../../src/workspace/store-previews.js';

const { chromium } = createRequire(import.meta.url)('playwright');
const base = new URL(process.argv[2]);
const only = process.argv[3]?.split(',');
const browser = await chromium.launch();
const encoder = await (await browser.newContext()).newPage();
const toWebp = async (png, width) => Buffer.from(await encoder.evaluate(async ([b64, w]) => {
  const img = new Image(); img.src = 'data:image/png;base64,' + b64; await img.decode();
  const c = document.createElement('canvas'); c.width = w; c.height = Math.round(img.height * w / img.width);
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/webp', 0.92).split(',')[1];
}, [png.toString('base64'), width]), 'base64');
try {
  for (const [name, route] of Object.entries(storeCoverRoutes)) {
    if (only && !only.includes(name)) continue;
    const page = await browser.newPage({ locale: name.endsWith('-ru') ? 'ru-RU' : 'en-US',
      viewport: { width: storePreviewWidth, height: storePreviewHeight }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    try {
      const response = await page.goto(new URL(route + '/', base).href, { waitUntil: 'load' });
      if (!response?.ok()) throw new Error('Cannot open demo: ' + route);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all([...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight).map((i) => i.decode().catch(() => {})));
      });
      const shot = await page.screenshot({ animations: 'disabled' });
      const stem = resolve('public/assets/catalogue-2026/thumbnails', name);
      for (const width of [640, 1280, 2560]) await writeFile(stem + (width === 640 ? '' : '-' + width) + '.webp', await toWebp(shot, width));
      console.log(name + ': 640 / 1280 / 2560 px');
    } finally { await page.close(); }
  }
} finally { await browser.close(); }
