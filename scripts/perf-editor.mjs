// Editor performance measurement on the multi-page reference project (B2B · Corvane Trading).
// Same project, same machine and viewport for the baseline and every re-run.
//   VITE_BILLING_SANDBOX=1 npx vite build && node scripts/perf-editor.mjs <out.json> [runs]
// Metrics (ms, wall clock in headless Chromium): open editor from the template card, page switch,
// text edit → canvas updated, reopen after reload, ZIP export per format (HTML / PHP / Next.js).
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname } from 'node:path';
import os from 'node:os';

const require = createRequire(import.meta.url);
const { chromium } = require('/opt/node-tools/node_modules/playwright');
const OUT = process.argv[2] ?? '.e2e/perf.json';
const RUNS = Number(process.argv[3] ?? 5);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const port = 4800 + Math.floor(Math.random() * 100);
const srv = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort'], { stdio: 'ignore' });
const base = `http://localhost:${port}/`;
for (let i = 0; i < 100; i++) { try { await fetch(base); break; } catch { await sleep(200); } }

const browser = await chromium.launch();
const samples = { openEditor: [], pageSwitch: [], editToCanvas: [], reopenAfterReload: [], exportHtml: [], exportPhp: [], exportNext: [] };
const now = () => performance.now();
const median = (a) => { const s = [...a].sort((x, y) => x - y); return Math.round(s[Math.floor(s.length / 2)]); };

for (let run = 0; run < RUNS; run++) {
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(30000);
  page.on('dialog', (d) => d.accept());
  await page.goto(base);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  // Studio plan through the sandbox test adapter (test build only).
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
  await page.keyboard.press('Escape');
  const frame = page.frameLocator('iframe[title="Canvas"]');

  let t = now();
  await page.getByRole('button', { name: /^Use template: B2B · Commodity trading/ }).click();
  await frame.locator('h1').first().waitFor();
  samples.openEditor.push(now() - t);

  t = now();
  await page.getByRole('button', { name: /^About Corvane Trading/ }).first().click();
  await frame.locator('h1', { hasText: 'Ten years of contract supply' }).first().waitFor();
  samples.pageSwitch.push(now() - t);

  const text = `Perf heading ${run}`;
  const h1 = frame.locator('h1').first();
  await page.waitForTimeout(600);
  await h1.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type(text);
  t = now();
  await page.keyboard.press('Escape');
  await frame.locator('h1', { hasText: text }).first().waitFor();
  samples.editToCanvas.push(now() - t);

  await page.waitForTimeout(1200); // auto-save debounce
  t = now();
  await page.reload();
  await page.getByRole('listitem').filter({ hasText: 'Corvane Trading' }).first().getByRole('button', { name: 'Open' }).click();
  await frame.locator('h1').first().waitFor();
  samples.reopenAfterReload.push(now() - t);

  // The sandbox test adapter keeps the plan in memory only: select Studio again after the reload.
  await page.getByRole('button', { name: 'Projects', exact: true }).click();
  await page.getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'studio_monthly', exact: true }).click();
  await page.keyboard.press('Escape');
  await page.getByRole('listitem').filter({ hasText: 'Corvane Trading' }).first().getByRole('button', { name: 'Open' }).click();
  await frame.locator('h1').first().waitFor();
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
  for (const [i, key] of [[0, 'exportHtml'], [1, 'exportPhp'], [2, 'exportNext']]) {
    t = now();
    const [dl] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(i).click()]);
    await dl.path();
    samples[key].push(now() - t);
    await page.waitForTimeout(300);
  }
  await ctx.close();
}
await browser.close();
srv.kill();

const result = {
  measuredAt: new Date().toISOString(),
  project: 'b2b-commodities (Corvane Trading, 5 pages, 17 sections)',
  environment: { runner: 'headless Chromium (Playwright)', viewport: '1440x900', cpu: os.cpus()[0]?.model, cores: os.cpus().length, node: process.version, build: 'vite build, VITE_BILLING_SANDBOX=1' },
  runs: RUNS,
  medianMs: Object.fromEntries(Object.entries(samples).map(([k, v]) => [k, median(v)])),
  samplesMs: Object.fromEntries(Object.entries(samples).map(([k, v]) => [k, v.map(Math.round)])),
};
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, JSON.stringify(result, null, 2));
console.log(JSON.stringify(result.medianMs));
