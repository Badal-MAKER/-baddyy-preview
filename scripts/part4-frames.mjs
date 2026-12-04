// Part 4 — before/after frames of the three showcase templates: project from the catalogue card (UI),
// HTML export, run from the unpacked ZIP, key pages at 390 / 768 / 1280.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/part4-frames.mjs <outDir>
import { mkdirSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { chromium, sleep, staticServer, stopAll, studioServer, unzipTo } from './lib/harness.mjs';

const OUT = resolve(process.argv[2] ?? '.e2e/part4-frames');
// "after" frames also cover pages added in Part 4 (product page with the price request, order page).
const AFTER = process.argv.includes('--after');
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const SHOWCASES = [
  { id: 'corvane', card: 'B2B · Commodity trading', niche: 'B2B', name: 'Corvane Trading', paths: ['/', '/products', '/contact'], after: ['/products/steel-billets'] },
  { id: 'sprintvale', card: 'SaaS · Product', niche: 'SaaS / IT', name: 'Sprintvale', paths: ['/', '/pricing', '/contact'] },
  { id: 'emberfold', card: 'Shop · Single-product brand', niche: 'E-commerce', name: 'Emberfold Cookware', paths: ['/', '/shop', '/contact'], after: ['/order'] },
];
const browser = await chromium.launch();
const st = await studioServer('dist');
try {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('dialog', (d) => d.accept());
  await page.goto(st.url);
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click(); // all three exports, no free-plan badge
  await page.keyboard.press('Escape');
  for (const s of SHOWCASES) {
    await page.getByRole('group', { name: 'Niches' }).getByRole('button', { name: new RegExp(`^${s.niche.replace('/', '\\/')} \\d`) }).click();
    await page.getByRole('button', { name: new RegExp(`^Use template: ${s.card}`) }).click();
    await page.frameLocator('iframe[title="Canvas"]').locator('h1').first().waitFor();
    await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
    const [dl] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export ZIP' }).first().click()]);
    const zip = join(OUT, `${s.id}-html.zip`);
    await dl.saveAs(zip);
    const dir = join(OUT, 'run', s.id);
    unzipTo(zip, dir);
    const base = staticServer(dir);
    for (const w of [390, 768, 1280]) {
      const p = await browser.newPage({ viewport: { width: w, height: 900 } });
      for (const path of [...s.paths, ...(AFTER ? s.after ?? [] : [])]) {
        await p.goto(base + (path === '/' ? '/' : `${path}/`));
        await sleep(300);
        await p.screenshot({ path: join(OUT, `${s.id}-${path === '/' ? 'home' : path.slice(1).replace(/\//g, '_')}-${w}.png`), fullPage: true });
      }
      await p.close();
    }
    console.log(`✓ ${s.name}`);
    await page.getByRole('button', { name: 'Projects', exact: true }).click();
  }
} finally {
  stopAll();
  await browser.close();
}
