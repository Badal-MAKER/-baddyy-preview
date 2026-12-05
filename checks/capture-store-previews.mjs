import { resolve } from 'node:path';
import { chromium } from 'playwright';
import sharp from 'sharp';
import { storeCoverRoutes, storePreviewWidth, storePreviewHeight } from '../assets/catalogue-2026/store-previews.js';

const base = new URL(process.argv[2]);
const browser = await chromium.launch({executablePath:process.env.BADDYY_CHROMIUM || undefined});
try {
  for (const [name, route] of Object.entries(storeCoverRoutes)) {
    const page = await browser.newPage({
      locale: name.endsWith('-ru') ? 'ru-RU' : 'en-US',
      viewport:{width:storePreviewWidth,height:storePreviewHeight},
      deviceScaleFactor:2,
      reducedMotion:'reduce',
    });
    try {
      const response = await page.goto(new URL(route + '/', base).href);
      if (!response?.ok()) throw new Error('Cannot open demo: ' + route);
      await page.evaluate(async () => {
        await document.fonts.ready;
        const visible = [...document.images].filter(image => image.getBoundingClientRect().top < innerHeight);
        await Promise.all(visible.map(image => image.decode()));
      });
      const shot = await page.screenshot({animations:'disabled'});
      const stem = resolve('assets/catalogue-2026/thumbnails',name);
      for (const width of [640,1280,2560]){
        const path = stem + (width===640?'':'-'+width) + '.webp';
        await sharp(shot).resize({width}).webp({quality:92}).toFile(path);
      }
      console.log(name + ': 640 / 1280 / 2560 px');
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
