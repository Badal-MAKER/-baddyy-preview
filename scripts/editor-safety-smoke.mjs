// Stage 4.3 — safe editing in the browser (run after npm run build): Simple start / Flexible editing are modes, not
// plans (both free; design tokens only in Flexible editing), undo/redo, backup + rollback, preview devices and the
// phone editor (structure, canvas, settings sheet with every panel, including export and one-click publish).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4329);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'inherit' });
let browser;
const TOKENS = 'Site colours and sizes (Flexible editing)';

try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then(r => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise(resolve => setTimeout(resolve, 200));
  }
  browser = await engine.launch();
  const context = await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(base);
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton' }).click();
  const tab = (name) => page.getByRole('button', { name, exact: true }).click();

  // 1. Modes are not plans: Free plan, both modes free; design tokens only in Flexible editing, Simple start keeps them out.
  const simple = page.locator('[data-edit-mode="beginner"]');
  const flexible = page.locator('[data-edit-mode="pro"]');
  assert.equal(await simple.getAttribute('aria-pressed'), 'true');
  assert.match(await flexible.getAttribute('title'), /Free on every plan\.?$/, 'the mode switch does not claim a paid plan');
  assert.doesNotMatch(await flexible.getAttribute('title'), /Pro|Studio/);
  await tab('Theme');
  assert.equal(await page.getByText(TOKENS).count(), 0);
  await flexible.click();
  assert.equal(await flexible.getAttribute('aria-pressed'), 'true');
  assert.equal(await page.locator('dialog[open]').count(), 0, 'no paywall for Flexible editing');
  await page.getByText(TOKENS).waitFor();
  await simple.click();
  await page.getByText(TOKENS).waitFor({ state: 'detached' });

  // 2. Undo / redo of a site-wide change.
  const spacing = page.getByLabel('Space between sections', { exact: true });
  const start = await spacing.inputValue();
  const other = start === 'spacious' ? 'compact' : 'spacious';
  await spacing.selectOption(other);
  await page.getByRole('button', { name: 'Undo', exact: true }).click();
  assert.equal(await spacing.inputValue(), start);
  await page.getByRole('button', { name: 'Redo', exact: true }).click();
  assert.equal(await spacing.inputValue(), other);

  // 3. Backup and rollback: a manual backup, a later change, restore → the backed-up state is back.
  await tab('Project');
  const backups = page.getByRole('heading', { name: 'Backups & rollback' }).locator('xpath=ancestor::section[1]');
  await backups.getByRole('button', { name: 'Create', exact: true }).click();
  const manual = backups.getByRole('listitem').filter({ hasText: 'manual' });
  await manual.waitFor();
  await tab('Theme');
  await spacing.selectOption(start);
  await tab('Project');
  await manual.getByRole('button', { name: 'Restore', exact: true }).click();
  await page.getByText('Rolled back', { exact: true }).waitFor();
  assert.ok(await backups.getByRole('listitem').filter({ hasText: 'before-rollback' }).count() >= 1, 'the state before the rollback is kept too');
  await tab('Theme');
  assert.equal(await spacing.inputValue(), other);

  // 4. Preview devices lay the page out at the real breakpoints.
  const canvas = page.locator('iframe[title="Canvas"]');
  for (const [name, width] of [['Phone', 390], ['Tablet', 768], ['Desktop', 1280]]) {
    await page.getByRole('button', { name: `${name} ${width}px`, exact: true }).click();
    assert.equal(await canvas.evaluate(f => f.style.width), `${width}px`, `${name} preview width`);
  }
  await page.getByText('saved', { exact: true }).waitFor();

  // 5. The phone editor: structure, canvas and the settings sheet with every panel (export and publish included).
  // Same browser profile (the project lives in its storage), phone-sized window.
  const mobile = await context.newPage();
  await mobile.setViewportSize({ width: 390, height: 844 });
  mobile.on('pageerror', e => errors.push(e.message));
  await mobile.goto(base);
  await mobile.getByRole('listitem').first().getByRole('button', { name: 'Open' }).click();
  const nav = mobile.getByRole('navigation', { name: 'Editor' });
  await nav.getByRole('button', { name: 'Structure', exact: true }).click();
  await mobile.getByRole('button', { name: '+ Add section', exact: true }).waitFor();
  await nav.getByRole('button', { name: 'Canvas', exact: true }).click();
  assert.equal(await mobile.locator('iframe[title="Canvas"]').evaluate(f => f.style.width), '390px', 'phones preview the phone layout');
  await nav.getByRole('button', { name: 'Settings', exact: true }).click();
  const panels = mobile.getByRole('navigation', { name: 'Panels' });
  for (const name of ['Theme', 'SEO', 'Export', 'Project']) await panels.getByRole('button', { name, exact: true }).waitFor();
  await panels.getByRole('button', { name: 'Export', exact: true }).click();
  await mobile.locator('[data-netlify-publish]').waitFor();
  const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  assert.ok(overflow <= 1, `no sideways scrolling on the phone editor (${overflow}px)`);
  assert.deepEqual(errors, []);
  console.log('PASS: modes are free and separate from plans (tokens only in Flexible editing), undo/redo, backup + rollback, preview devices, phone editor with every panel');
} finally {
  await browser?.close();
  server.kill();
}
