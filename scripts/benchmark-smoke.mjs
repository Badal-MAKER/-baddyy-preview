// Stage 7.1 — baseline measurements (HANDOVER §3 item 7, §4): lab Core Web Vitals and WCAG 2.1 AA of exported sites,
// WCAG 2.1 AA of the editor, and the time of the first-minute path (niche → template → mode → first safe edit).
// Lab numbers on one machine are a baseline for regressions, not field data and not a comparison with other builders.
//   npm run build && node scripts/benchmark-smoke.mjs [out.json] [--templates N]
// Exit code 1 when a gate fails: an exported page with a critical/serious WCAG violation, or a lab LCP / CLS over the
// "good" thresholds (LCP ≤ 2500 ms, CLS ≤ 0.1) on the mobile profile, or a critical/serious violation in the editor.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { gzipSync } from 'node:zlib';
import { once } from 'node:events';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, join, resolve } from 'node:path';
import { cls } from './lib/vitals.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const AXE = readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const argv = process.argv.slice(2);
const OUT = argv.find((a) => !a.startsWith('--') && argv[argv.indexOf(a) - 1] !== '--templates') ?? '.e2e/benchmark.json';
const LIMIT = Number(argv[argv.indexOf('--templates') + 1]) || 13;
/**
 * Template accessibility ratchet. Fixing a template changes its export, and exports are pinned by the golden files that
 * only the owner may re-baseline, so known violations are listed here with their node counts: a new rule or more nodes
 * on a page fails, fewer passes. `--write-baseline` records the current numbers (only after an owner-approved fix).
 */
const BASELINE = 'tests/benchmarks/a11y-templates-baseline.json';
const WRITE_BASELINE = argv.includes('--write-baseline');
/** `--census`: every template's exported home page, WCAG 2.1 AA only (no throttling, no gates) — a report, not a check. */
const CENSUS = argv.includes('--census');
const port = Number(process.env.BADDYY_SMOKE_PORT ?? 4335);
const base = `http://127.0.0.1:${port}/`;
const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const GOOD = { lcp: 2500, cls: 0.1, inp: 200 };
/** Lighthouse-like profiles: mobile = slow 4G + 4× CPU on a phone viewport; desktop = cable, no CPU slowdown. */
const PROFILES = {
  mobile: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2, net: { latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 }, cpu: 4 },
  desktop: { viewport: { width: 1350, height: 940 }, isMobile: false, hasTouch: false, deviceScaleFactor: 1, net: { latency: 40, downloadThroughput: (10 * 1024 * 1024) / 8, uploadThroughput: (10 * 1024 * 1024) / 8 }, cpu: 1 },
};

/** Observers installed before any page script: LCP, layout shifts (largest session window, as CLS), event timing. */
const VITALS = () => {
  const v = { lcp: 0, shifts: [], events: [] };
  window.__vitals = v;
  new PerformanceObserver((l) => { for (const e of l.getEntries()) v.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) v.shifts.push([e.startTime, e.value]); }).observe({ type: 'layout-shift', buffered: true });
  new PerformanceObserver((l) => { for (const e of l.getEntries()) v.events.push(e.duration); }).observe({ type: 'event', buffered: true, durationThreshold: 16 });
};

/** Known editor exceptions, each with its reason. Nothing else may be critical or serious. */
const EDITOR_EXCEPTIONS = [
  // The RU/EN switch shows "EN"/"RU" and is named "Language": main's release check finds it by that exact name
  // (checks/release-smoke.mjs). Renaming it to include the visible code needs that check changed at release time.
  { id: 'label-content-name-mismatch', sample: 'button[aria-label="Language"]' },
];
const excepted = (x) => EDITOR_EXCEPTIONS.some((e) => e.id === x.id && x.sample === e.sample && x.nodes <= 2);

async function axe(page) {
  // Entrance animations (cards fading in) are measured at their final colours, not halfway.
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running' || a.effect?.getComputedTiming().iterations === Infinity), null, { timeout: 15_000 }).catch(() => undefined);
  if (!(await page.evaluate(() => !!window.axe))) await page.addScriptTag({ content: AXE });
  const r = await page.evaluate((tags) => window.axe.run(document, { runOnly: { type: 'tag', values: tags }, resultTypes: ['violations'] }), WCAG);
  return r.violations.map((x) => ({ id: x.id, impact: x.impact, nodes: x.nodes.length, help: x.help, sample: x.nodes[0]?.target?.join(' ') }));
}
const blocking = (violations) => violations.filter((x) => x.impact === 'critical' || x.impact === 'serious');

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.xml': 'application/xml', '.txt': 'text/plain', '.webmanifest': 'application/manifest+json' };
/**
 * Static host like a real one: index.html for folders, gzip for text, long cache for assets. Each site is served at the root
 * of its own host name (`<template>.localhost`): exports use root paths, and from a subfolder /assets/site.css would be a 404.
 */
const missing = new Set();
const assertStyled = () => assert.deepEqual([...missing].filter((x) => /\.(css|js)$/.test(x)), [], 'every page was measured with its own styles and scripts');
function staticHost(sites) {
  return createServer((q, r) => {
    const root = join(sites, String(q.headers.host).split('.')[0]);
    let path = decodeURIComponent(new URL(q.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    let file = resolve(root, '.' + path);
    if (!file.startsWith(root)) return r.writeHead(403).end();
    let body;
    try { body = readFileSync(file); } catch {
      try { file = join(file, 'index.html'); body = readFileSync(file); } catch { missing.add(`${q.headers.host}${path}`); return r.writeHead(404).end(); }
    }
    const type = TYPES[extname(file)] ?? 'application/octet-stream';
    const headers = { 'Content-Type': type, 'Cache-Control': /\/assets\//.test(path) ? 'public, max-age=31536000' : 'no-cache' };
    if (/^(text|application\/(json|xml|manifest)|image\/svg)/.test(type) && /gzip/.test(q.headers['accept-encoding'] ?? '')) { body = gzipSync(body); headers['Content-Encoding'] = 'gzip'; }
    r.writeHead(200, headers).end(body);
  });
}

async function measure(browser, url, profile) {
  const p = PROFILES[profile];
  const context = await browser.newContext({ viewport: p.viewport, isMobile: p.isMobile, hasTouch: p.hasTouch, deviceScaleFactor: p.deviceScaleFactor, locale: 'en-US' });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: false, ...p.net });
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: p.cpu });
  await page.addInitScript(VITALS);
  const t0 = Date.now();
  await page.goto(url, { waitUntil: 'load', timeout: 90_000 });
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(1500);
  // One interaction on plain content (no navigation): the lab stand-in for INP.
  const target = page.locator('main h1, h1, main p, p').first();
  if (await target.count()) { const box = await target.boundingBox(); if (box) await page.mouse.click(box.x + Math.min(8, box.width / 2), box.y + Math.min(8, box.height / 2)); }
  await page.keyboard.press('Tab');
  await page.waitForTimeout(800);
  const v = await page.evaluate(() => window.__vitals);
  const bytes = await page.evaluate(() => performance.getEntriesByType('resource').reduce((n, e) => n + (e.transferSize || 0), 0) + (performance.getEntriesByType('navigation')[0]?.transferSize || 0));
  const result = { lcp: Math.round(v.lcp), cls: Number(cls(v.shifts).toFixed(3)), inp: Math.round(Math.max(0, ...v.events)), loadMs, kb: Math.round(bytes / 1024) };
  const violations = profile === 'mobile' ? await axe(page) : undefined;
  await context.close();
  return { ...result, ...(violations ? { violations } : {}) };
}

const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', String(port), '--strictPort'], { stdio: 'ignore' });
let browser, host;
const failures = [];
try {
  for (let i = 0; i < 60; ++i) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    if (await fetch(base).then((r) => r.ok, () => false)) break;
    if (i === 59) throw new Error('Vite preview did not start');
    await new Promise((r) => setTimeout(r, 200));
  }
  browser = await chromium.launch();
  const report = { date: new Date().toISOString(), machine: { node: process.version, chromium: browser.version() }, profiles: PROFILES, thresholds: GOOD, editor: {}, firstMinute: {}, sites: [] };

  // 1. The editor: WCAG 2.1 AA on the start screen, the catalogue and the editor; the first-minute path, timed.
  const context = await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const t0 = Date.now();
  await page.goto(base);
  await page.getByRole('link', { name: /^B2B/ }).waitFor();
  report.editor.start = await axe(page);
  const tStart = Date.now() - t0;
  await page.getByRole('link', { name: /^B2B/ }).click();
  const use = page.getByRole('button', { name: /^Use template: / }).first();
  await use.waitFor();
  const tNiche = Date.now() - t0;
  report.editor.catalogue = await axe(page);
  const t1 = Date.now();
  await use.click();
  const dialog = page.locator('dialog[open]');
  await dialog.getByRole('button', { name: 'Choose Simple start' }).click();
  await page.locator('iframe[title="Canvas"]').waitFor();
  await page.getByRole('navigation', { name: 'Panels' }).waitFor();
  const tEditor = Date.now() - t1;
  await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: 'SEO', exact: true }).click();
  const org = page.getByLabel('Organisation', { exact: true });
  await org.fill('Benchmark Trading Co');
  await page.getByRole('button', { name: 'Undo', exact: true }).waitFor();
  const tEdit = Date.now() - t1;
  assert.equal(await org.inputValue(), 'Benchmark Trading Co');
  report.editor.editor = await axe(page);
  // Every settings panel of the editor, as a person opens them one by one.
  const panels = page.getByRole('navigation', { name: 'Panels' }).getByRole('button');
  for (const name of await panels.allInnerTexts()) {
    const label = name.trim();
    if (!label) continue;
    await page.getByRole('navigation', { name: 'Panels' }).getByRole('button', { name: label, exact: true }).click();
    await page.waitForTimeout(300);
    report.editor[`panel ${label}`] = await axe(page);
  }
  // App time only: clicks are instant here, a person adds reading and typing time on top.
  report.firstMinute = { startScreenMs: tStart, nicheMs: tNiche - tStart, templateToEditorMs: tEditor, firstEditMs: tEdit - tEditor, totalAppMs: tStart + (tNiche - tStart) + tEdit };
  assert.deepEqual(errors, [], 'no page errors in the editor');
  for (const [where, list] of Object.entries(report.editor)) for (const x of blocking(list).filter((y) => !excepted(y))) failures.push(`editor ${where}: ${x.impact} ${x.id} (${x.nodes}) ${x.sample ?? ''}`);

  // 2. Exported sites: the first template of each niche, HTML export without the free badge, served like a host.
  const core = '/assets/' + readdirSync('dist/assets').find((f) => /^core-[\w-]+\.js$/.test(f));
  const picks = await page.evaluate(async ({ core, limit, census }) => {
    const m = await import(core);
    const seen = new Set();
    const list = census ? m.b5 : m.b5.filter((t) => !seen.has(t.category) && seen.add(t.category)).slice(0, limit);
    return list.map((t) => ({ id: t.id, category: t.category }));
  }, { core, limit: LIMIT, census: CENSUS });
  const root = resolve('.e2e/benchmark-sites');
  for (const pick of picks) {
    const files = await page.evaluate(async ({ core, id }) => {
      const m = await import(core);
      const tpl = m.b5.find((t) => t.id === id);
      await m.ensurePhotos(id);
      const site = (tpl.buildPreview ?? tpl.build).call(tpl, { locales: ['en', 'ru'] });
      const r = m.archiveForTest(site, 'html', { badge: false, admin: false });
      const out = [];
      for (const [path, v] of r.files) {
        if (typeof v === 'string') out.push([path, 't', v]);
        else { let s = ''; for (let i = 0; i < v.length; i += 0x8000) s += String.fromCharCode(...v.subarray(i, i + 0x8000)); out.push([path, 'b', btoa(s)]); }
      }
      return out;
    }, { core, id: pick.id });
    const dir = join(root, pick.id);
    for (const [path, kind, data] of files) { const f = join(dir, path); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, kind === 't' ? data : Buffer.from(data, 'base64')); }
    report.sites.push({ ...pick, files: files.length });
  }
  await context.close();
  host = staticHost(root);
  host.listen(0, '127.0.0.1');
  await once(host, 'listening');
  const siteUrl = (id) => `http://${id}.localhost:${host.address().port}/`;
  const baseline = WRITE_BASELINE || CENSUS ? {} : JSON.parse(readFileSync(BASELINE, 'utf8')).templates;
  if (CENSUS) {
    const rules = {};
    for (const site of report.sites) {
      const context = await browser.newContext({ viewport: PROFILES.mobile.viewport, isMobile: true, hasTouch: true, locale: 'en-US' });
      const page = await context.newPage();
      try { await page.goto(siteUrl(site.id), { waitUntil: 'load', timeout: 60_000 }); site.violations = await axe(page); }
      catch (e) { site.error = String(e.message).slice(0, 200); }
      await context.close();
      for (const v of blocking(site.violations ?? [])) {
        rules[v.id] ??= { impact: v.impact, help: v.help, templates: 0, nodes: 0 };
        rules[v.id].templates++;
        rules[v.id].nodes += v.nodes;
      }
    }
    assertStyled();
    const clean = report.sites.filter((x) => x.violations && !blocking(x.violations).length).length;
    report.census = { templates: report.sites.length, clean, errors: report.sites.filter((x) => x.error).length, rules };
    mkdirSync(dirname(OUT), { recursive: true });
    writeFileSync(OUT, JSON.stringify(report, null, 2) + '\n');
    console.log(`WCAG 2.1 AA census: ${clean}/${report.sites.length} exported home pages without critical/serious violations`);
    for (const [id, r] of Object.entries(rules).sort((a, b) => b[1].templates - a[1].templates)) console.log(`  ${id.padEnd(30)} ${r.impact.padEnd(8)} ${String(r.templates).padStart(3)} templates, ${r.nodes} elements — ${r.help}`);
    process.exit(0);
  }
  for (const site of report.sites) {
    const url = siteUrl(site.id);
    site.mobile = await measure(browser, url, 'mobile');
    // Lab timing varies between runs and machines: over a threshold, measure twice more and keep the median run.
    if (site.mobile.lcp > GOOD.lcp || site.mobile.cls > GOOD.cls) {
      const runs = [site.mobile, await measure(browser, url, 'mobile'), await measure(browser, url, 'mobile')].sort((a, b) => a.lcp - b.lcp);
      site.mobile = { ...runs[1], runs: runs.map((r) => r.lcp) };
    }
    site.desktop = await measure(browser, url, 'desktop');
    const m = site.mobile;
    if (m.lcp > GOOD.lcp) failures.push(`${site.id}: mobile LCP ${m.lcp} ms > ${GOOD.lcp}`);
    if (m.cls > GOOD.cls) failures.push(`${site.id}: mobile CLS ${m.cls} > ${GOOD.cls}`);
    const known = baseline[site.id] ?? {};
    for (const x of blocking(m.violations)) {
      if (WRITE_BASELINE) continue;
      if (!(x.id in known)) failures.push(`${site.id}: new ${x.impact} ${x.id} (${x.nodes}) ${x.sample ?? ''}`);
      else if (x.nodes > known[x.id]) failures.push(`${site.id}: ${x.id} on ${x.nodes} elements, baseline ${known[x.id]}`);
    }
    console.log(`${site.id.padEnd(34)} mobile LCP ${String(m.lcp).padStart(5)} ms  CLS ${m.cls.toFixed(3)}  INP~${String(m.inp).padStart(3)} ms  ${String(m.kb).padStart(5)} KB  | desktop LCP ${site.desktop.lcp} ms  | WCAG ${m.violations.length ? m.violations.map((x) => `${x.id}:${x.impact}`).join(',') : 'clean'}`);
  }
  assertStyled();
  report.failures = failures;
  if (WRITE_BASELINE) {
    const templates = Object.fromEntries(report.sites.map((x) => [x.id, Object.fromEntries(blocking(x.mobile.violations).map((v) => [v.id, v.nodes]))]));
    writeFileSync(BASELINE, JSON.stringify({ note: 'Critical/serious WCAG 2.1 AA violations per exported home page (mobile), written by scripts/benchmark-smoke.mjs --write-baseline. Counts may only go down.', templates }, null, 2) + '\n');
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, JSON.stringify(report, null, 2) + '\n');
  const f = report.firstMinute;
  console.log(`First minute (app time): start ${f.startScreenMs} ms, niche ${f.nicheMs} ms, template → editor ${f.templateToEditorMs} ms, first edit ${f.firstEditMs} ms, total ${f.totalAppMs} ms`);
  console.log(`Editor WCAG 2.1 AA: ${Object.entries(report.editor).map(([k, v]) => `${k} ${v.length ? v.map((x) => `${x.id}:${x.impact}`).join(',') : 'clean'}`).join(' · ')}`);
  if (failures.length) { console.error('Benchmark gates failed:\n- ' + failures.join('\n- ')); process.exitCode = 1; }
  else if (WRITE_BASELINE) console.log(`Template accessibility baseline written → ${BASELINE}`);
  else {
    const open = report.sites.reduce((n, x) => n + blocking(x.mobile.violations).length, 0);
    console.log(`Benchmarks within the gates: ${report.sites.length} exported sites (mobile LCP ≤ ${GOOD.lcp} ms, CLS ≤ ${GOOD.cls}; WCAG 2.1 AA: no new critical/serious violation, ${open} known ones in ${BASELINE}), editor without critical/serious WCAG 2.1 AA violations except the documented one → ${OUT}`);
  }
} finally {
  await browser?.close();
  host?.close();
  server.kill();
}
