// End-to-end scenario on the production web build (Playwright, Chromium).
// Usage: node scripts/e2e.mjs <licence-key-file> [screenshot-dir]
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { unzipSync } from 'fflate';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const key = readFileSync(process.argv[2], 'utf8').trim();
const shots = process.argv[3] ?? '.e2e/shots';
mkdirSync(shots, { recursive: true });
const port = 4300 + Math.floor(Math.random() * 300);
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--port', String(port), '--strictPort'], { stdio: 'ignore' });
const base = `http://localhost:${port}/`;
const steps = [];
const step = (name) => { steps.push(name); console.log('✓', name); };
const fail = (msg) => { throw new Error(msg); };

try {
  console.log('waiting for', base);
  for (let i = 0; i < 60; i++) { try { await fetch(base); console.log('server up'); break; } catch { await new Promise((r) => setTimeout(r, 250)); } }
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1360, height: 900 }, deviceScaleFactor: 2, locale: 'en-US', acceptDownloads: true });
  const page = await ctx.newPage();
  page.setDefaultTimeout(15000);
  globalThis.__page = page;
  console.log('browser up');
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(base);
  await page.getByRole('heading', { name: 'webstudio Baddyy' }).waitFor();
  if ((await page.title()) !== 'webstudio Baddyy') fail('window title');
  step('app boots, product name in title and header');
  await page.screenshot({ path: `${shots}/01-projects.png` });

  await page.getByRole('button', { name: /^Use template: B2B · Commodity trading/ }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).waitFor();
  step('project created from the B2B reference template');

  const frame = page.frameLocator('iframe[title="Canvas"]');
  const h1 = frame.locator('h1').first();
  await h1.waitFor();
  await h1.click();
  await page.keyboard.press('Control+A');
  await page.keyboard.type('Metals and alumina delivered on time');
  await page.keyboard.press('Escape');
  await frame.locator('h1', { hasText: 'Metals and alumina delivered on time' }).waitFor({ timeout: 5000 });
  step('on-canvas text editing commits to site.json and re-renders');
  await page.screenshot({ path: `${shots}/02-editor.png` });

  await page.getByRole('button', { name: 'Pro', exact: true }).click();
  const paywall = page.getByRole('dialog', { name: /plans/i });
  await paywall.waitFor();
  for (const text of ['Restore Purchases', 'Terms of Use', 'Privacy Policy', 'Pro — monthly', 'Studio — yearly', 'Lifetime', '$9.99', '$349.99', 'Does not renew', 'Perpetual key']) {
    if (!(await paywall.getByText(text, { exact: false }).first().isVisible())) fail(`paywall missing "${text}"`);
  }
  // Web/Windows build sells offline licence keys: no app-store billing claims may appear (Apple 2.3.10 / honest terms).
  if (await paywall.getByText('App Store', { exact: false }).count()) fail('web Paywall mentions App Store');
  step('Free plan: Pro mode opens the Paywall with names, periods, prices, licence terms (no app-store claims), Restore Purchases');
  await page.screenshot({ path: `${shots}/03-paywall.png` });
  await paywall.getByRole('button', { name: 'Enter a licence key' }).click();

  const lic = page.getByRole('dialog', { name: /Licence activation/ });
  await lic.getByRole('textbox').fill('WSB1.eyJ2IjoxLCJwbGFuIjoibGlmZXRpbWUifQ.AAAAAAAAAAAAAAAAAAAAAAAAAAAA');
  await lic.getByRole('alert').waitFor();
  await lic.getByRole('textbox').fill(key);
  await lic.getByText('Studio — yearly', { exact: false }).first().waitFor();
  await page.screenshot({ path: `${shots}/04-licence.png` });
  await lic.getByRole('button', { name: 'Activate' }).click();
  await lic.waitFor({ state: 'detached' });
  await page.getByRole('button', { name: 'Close' }).first().click().catch(() => {});
  step('Windows licence: invalid key rejected, Studio key validated offline and activated');

  await page.getByRole('button', { name: 'Pro', exact: true }).click();
  if ((await page.getByRole('button', { name: 'Pro', exact: true }).getAttribute('aria-pressed')) !== 'true') fail('Pro mode did not unlock after activation');
  step('entitlements updated instantly: Pro mode unlocked without restart');

  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'QA', exact: true }).click();
  await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  await page.getByText(/Needs your input|Ready: 0 errors/).waitFor();
  if (await page.getByText('Needs your input').isVisible()) {
    await page.getByLabel(/Site domain/).fill('www.example.com');
    await page.getByRole('button', { name: 'Save domain' }).click();
    await page.getByRole('button', { name: 'Auto-Fix + re-check' }).click();
  }
  await page.getByText('Ready: 0 errors').waitFor();
  step('QA: Auto-Fix + re-check reaches "Ready: 0 errors"');
  await page.getByRole('button', { name: 'Responsive 360/768/1280' }).click();
  await page.getByText('No horizontal scrolling at any width').waitFor({ timeout: 60000 });
  step('visual responsive check at 360 / 768 / 1280: no horizontal overflow on any page');
  await page.screenshot({ path: `${shots}/05-qa.png` });

  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Data', exact: true }).click();
  await page.getByLabel(/Include \/admin/).check();
  await page.getByLabel('Admin preset').selectOption('catalog');
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'Export', exact: true }).click();
  const t0 = Date.now();
  page.on('download', (d) => console.log('  download event:', d.suggestedFilename()));
  setTimeout(async () => { try { console.log('  status after 4s:', await page.locator('[role=status]').allInnerTexts()); } catch { /* */ } }, 4000);
  const [download] = await Promise.all([page.waitForEvent('download', { timeout: 60000 }), page.getByRole('button', { name: 'Export ZIP' }).nth(2).click()]);
  console.log(`  export took ${Date.now() - t0} ms`);
  const zip = unzipSync(new Uint8Array(readFileSync(await download.path())));
  const names = Object.keys(zip);
  if (!names.some((n) => n.endsWith('app/(admin)/admin/page.tsx'))) fail('Next export without /admin');
  if (!names.some((n) => n.endsWith('lib/config.ts')) || !new TextDecoder().decode(zip[names.find((n) => n.endsWith('lib/config.ts'))]).includes('"badge": false')) fail('badge not removed for Studio');
  await page.getByText('/admin setup token').waitFor();
  step(`Studio: Next.js ZIP with /admin (catalog preset), no badge, setup token shown once (${names.length} files)`);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('navigation', { name: 'Editor' }).waitFor();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  if (overflow) fail('studio UI overflows on a phone');
  await page.screenshot({ path: `${shots}/06-mobile.png` });
  step('studio UI on a 390 px phone: bottom tabs, no horizontal overflow');

  if (errors.length) fail('console errors:\n' + errors.join('\n'));
  step('no console errors');
  await browser.close();
  console.log(`\nE2E: ${steps.length} steps passed`);
} catch (e) {
  console.error('✗', e.message);
  try { await globalThis.__page?.screenshot({ path: `${shots}/failure.png` }); } catch { /* ignore */ }
  process.exitCode = 1;
} finally {
  server.kill();
  process.exit(process.exitCode ?? 0);
}
