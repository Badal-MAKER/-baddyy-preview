// Full-page snapshots of every page of an unpacked HTML export (for the visual review of new templates):
//   node scripts/x2-fullpage.mjs .e2e/x2-work-<cat> <template-id> [...]   → <work>/shots/<id>-full-<page>-<390|768|1280>.png
import { existsSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, staticServer, stopAll } from './lib/harness.mjs';

const [work, ...ids] = process.argv.slice(2);
const browser = await chromium.launch();
try {
  for (const id of ids) {
    const dir = resolve(work, `${id}-html`);
    const top = readdirSync(dir).filter((f) => statSync(join(dir, f)).isDirectory() && !['assets', 'ru', 'admin', 'api', 'data', 'inc', 'src'].includes(f));
    const pages = ['/', ...top.filter((f) => existsSync(join(dir, f, 'index.html'))).map((f) => `/${f}`)];
    // First item page of each collection (the "card" page of a catalogue, article or case).
    for (const f of top) { const sub = readdirSync(join(dir, f)).find((x) => statSync(join(dir, f, x)).isDirectory() && existsSync(join(dir, f, x, 'index.html'))); if (sub) pages.push(`/${f}/${sub}`); }
    const base = staticServer(dir);
    for (const width of [390, 768, 1280]) {
      const ctx = await browser.newContext({ viewport: { width, height: 900 } });
      const page = await ctx.newPage();
      for (const p of pages) {
        await page.goto(base + (p === '/' ? '/' : `${p}/`));
        await page.waitForLoadState('networkidle');
        // Scroll through the page so lazy images below the fold load before the full-page shot.
        await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } window.scrollTo(0, 0); });
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: resolve(work, 'shots', `${id}-full-${p === '/' ? 'home' : p.slice(1).replace(/\//g, '~')}-${width}.png`), fullPage: true });
      }
      await ctx.close();
    }
    console.log(id, pages.join(' '));
  }
} finally { stopAll(); await browser.close(); }
