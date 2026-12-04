#!/usr/bin/env node
/**
 * Runs main's browser checks (checks/*.mjs of the published site) against the source build.
 *
 *   node scripts/run-main-checks.mjs <main clone> <check> [args...]
 *   node scripts/run-main-checks.mjs ../baddyy-main release-smoke
 *   node scripts/run-main-checks.mjs ../baddyy-main server-export-smoke php --json
 *
 * The checks import `/assets/index-BIh05mbW.js` (main's short export names) and
 * `assets/Editor-DXPfCzpz.js` (`Gr`/`Jr`). In the staging folder these two paths are shims over the
 * source entry `assets/core-*.js` (src/workspace/core.ts), so the check scripts run unchanged. The same goes for
 * `assets/catalogue-2026/{workspace-export,project-archive,project-state}.js`, which are build entries here.
 * `.legacy-baddyy` is main at 0b4615f, the old editor that release-smoke uses to produce legacy archives.
 * `--offline` first builds offline/Baddyy-Constructor.html from the staged site (main's
 * build-offline-catalogue.mjs + offline/build.py), which project-transfer-smoke opens.
 * Requires `npm run build` first; Playwright is taken from the local or global node_modules.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, symlinkSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { stageSite } from './stage-site.mjs';

const argv = process.argv.slice(2);
const offline = argv.includes('--offline');
const [mainClone, check, ...args] = argv.filter((arg) => arg !== '--offline');
if (!mainClone || !check) {
  console.error('usage: node scripts/run-main-checks.mjs <main clone> <check> [args...]');
  process.exit(2);
}
const LEGACY = '0b4615fac79dc02df1ce84d08aa010bbedb52a0b';
const root = resolve(import.meta.dirname, '..');
const main = resolve(mainClone);
const stage = join(root, '.main-checks');

stageSite({ root, main, out: stage });
mkdirSync(join(stage, '.legacy-baddyy'));
const archive = execFileSync('git', ['-C', main, 'archive', LEGACY], { maxBuffer: 1 << 30 });
execFileSync('tar', ['-x', '-C', join(stage, '.legacy-baddyy')], { input: archive, maxBuffer: 1 << 30 });

const require = createRequire(import.meta.url);
let playwright;
try { playwright = dirname(require.resolve('playwright/package.json')); }
catch { playwright = join(execFileSync('npm', ['root', '-g'], { encoding: 'utf8' }).trim(), 'playwright'); }
if (!existsSync(playwright)) throw new Error('playwright not found');
mkdirSync(join(stage, 'node_modules'));
symlinkSync(playwright, join(stage, 'node_modules/playwright'));

if (offline) {
  // offline/build.py inlines the raw export-html module (it strips `export `) and brand.css.
  cpSync(join(root, 'offline'), join(stage, 'offline'), { recursive: true });
  cpSync(join(root, 'src/workspace/export-html.js'), join(stage, 'assets/catalogue-2026/export-html.js'));
  for (const step of [[process.execPath, ['checks/build-offline-catalogue.mjs']], ['python3', ['offline/build.py']]]) {
    const result = spawnSync(step[0], step[1], { cwd: stage, stdio: 'inherit' });
    if (result.status !== 0) process.exit(result.status ?? 1);
  }
}
const run = spawnSync(process.execPath, [join('checks', check + '.mjs'), ...args], { cwd: stage, stdio: 'inherit' });
process.exit(run.status ?? 1);
