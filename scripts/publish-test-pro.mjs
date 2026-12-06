#!/usr/bin/env node
// Test copy of the builder with the billing sandbox (plan switcher on the paywall), for the owner to try
// paid features such as «Flexible editing» before launch. Lives in <main>/test-pro/, never replaces the
// real site, and every page gets noindex. Remove the folder before the public launch.
//   node scripts/publish-test-pro.mjs <main folder>
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const main = process.argv[2];
if (!main || !existsSync(join(main, 'index.html'))) throw new Error('Usage: node scripts/publish-test-pro.mjs <main folder>');
const out = resolve('dist-test-pro');
execFileSync('npx', ['vite', 'build', '--outDir', out, '--emptyOutDir'], { stdio: 'inherit', env: { ...process.env, VITE_BILLING_SANDBOX: '1' } });

const target = join(main, 'test-pro');
rmSync(target, { recursive: true, force: true });
cpSync(out, target, { recursive: true });
rmSync(out, { recursive: true, force: true });

const META = '<meta name="robots" content="noindex, nofollow">';
let pages = 0;
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { walk(path); continue; }
    if (!name.endsWith('.html')) continue;
    let html = readFileSync(path, 'utf8').replace(/<meta name="robots"[^>]*>/gi, '');
    html = html.replace(/<head([^>]*)>/i, `<head$1>${META}`);
    if (!html.includes(META)) throw new Error(`No <head> in ${path}`);
    writeFileSync(path, html);
    pages += 1;
  }
};
walk(target);
for (const f of ['sitemap.xml', 'robots.txt']) rmSync(join(target, f), { force: true });
console.log(`Test copy with the billing sandbox: ${target} (${pages} pages, noindex)`);
