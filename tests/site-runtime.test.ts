/**
 * Exported-site runtime in a real browser (audit F4: quiz, knowledge-base search and schedule filter
 * had markup but no behaviour). Runs when Playwright's Chromium is available.
 */
import { createServer, type Server } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { extname, join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { templateById } from '../src/core';
import { exportHtml } from '../src/export/html';
import { writeFileMap } from './helpers/fs';

const PW = '/opt/node-tools/node_modules/playwright';
const hasPw = existsSync(PW);
const root = resolve('.e2e/runtime');
let server: Server;
let base = '';
type Browser = { newPage(o?: object): Promise<Page>; close(): Promise<void> };
type Page = { goto(u: string): Promise<unknown>; locator(s: string): Loc; getByRole(r: string, o?: object): Loc; evaluate<T>(f: () => T): Promise<T> };
type Loc = { click(): Promise<void>; fill(v: string): Promise<void>; count(): Promise<number>; first(): Loc; nth(i: number): Loc; isVisible(): Promise<boolean>; textContent(): Promise<string | null>; allTextContents(): Promise<string[]>; waitFor(o?: object): Promise<void>; check(): Promise<void> };
let browser: Browser;

describe.runIf(hasPw)('exported site runtime (browser)', () => {
  beforeAll(async () => {
    for (const id of ['landing-quiz', 'media-kb', 'events', 'saas']) {
      const s = templateById(id)!.build({ locales: ['en', 'ru'] });
      s.meta.baseUrl = 'https://www.example.com';
      writeFileMap(join(root, id), exportHtml(s, { badge: false, admin: false }));
    }
    server = createServer((req, res) => {
      const [, site, ...rest] = decodeURIComponent((req.url ?? '/').split('?')[0]!).split('/');
      let p = join(root, site ?? '', ...rest);
      if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
      if (!existsSync(p)) { res.statusCode = 404; return res.end('404'); }
      const types: Record<string, string> = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
      res.setHeader('content-type', types[extname(p)] ?? 'application/octet-stream');
      res.end(readFileSync(p));
    });
    await new Promise<void>((r) => server.listen(0, '127.0.0.1', () => r()));
    const addr = server.address() as { port: number };
    base = `http://127.0.0.1:${addr.port}`;
    const { chromium } = createRequire(import.meta.url)(PW) as { chromium: { launch(): Promise<Browser> } };
    browser = await chromium.launch();
  }, 60_000);
  afterAll(async () => { await browser?.close(); server?.close(); });

  // Exported pages use root-relative URLs; serve each site under /<id>/ by rewriting absolute asset paths.
  const open = async (id: string) => {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await (page as unknown as { route(u: string, h: (r: { request(): { url(): string }; continue(o?: object): void }) => void): Promise<void> }).route('**/*', (route) => {
      const u = new URL(route.request().url());
      if (!u.pathname.startsWith(`/${id}/`)) u.pathname = `/${id}${u.pathname}`;
      route.continue({ url: u.toString() });
    });
    await page.goto(`${base}/${id}/`);
    return page;
  };

  it('quiz shows one step at a time, blocks unanswered steps and computes the estimate', async () => {
    const page = await open('landing-quiz');
    const visible = async () => page.evaluate(() => Array.from(document.querySelectorAll('.wb-quiz-step')).filter((s) => !(s as HTMLElement).hidden).length);
    expect(await visible()).toBe(1);
    await page.locator('.wb-quiz-next').first().click();
    expect(await page.locator('.wb-form-status').first().textContent()).toContain('required');
    await page.locator('input[name="roof"]').nth(2).check(); // Tile +1200
    await page.locator('.wb-quiz-step:not([hidden]) .wb-quiz-next').click();
    await page.locator('input[name="bill"]').nth(1).check(); // +3500
    const est = await page.locator('.wb-quiz-estimate').first().textContent();
    expect(est).toMatch(/11[,.\u00a0 ]?600/); // 6900 + 1200 + 3500
    expect(await visible()).toBe(1);
  }, 60_000);

  it('knowledge base search and categories filter articles', async () => {
    const page = await open('media-kb');
    const results = page.locator('.wb-search-results li');
    expect(await results.count()).toBe(4);
    await page.locator('[data-wb-search-input]').first().fill('cash flow');
    expect(await results.count()).toBe(1);
    await page.locator('[data-wb-search-input]').first().fill('zzzz-nothing');
    expect(await page.locator('.wb-search-empty').first().isVisible()).toBe(true);
    await page.locator('[data-wb-search-input]').first().fill('');
    await page.locator('.wb-search-cat[data-cat="Hiring"]').first().click();
    expect(await results.count()).toBe(1);
  }, 60_000);

  it('schedule filters sessions by hall', async () => {
    const page = await open('events');
    const shown = async () => page.evaluate(() => Array.from(document.querySelectorAll('.wb-filter-item')).filter((r) => !(r as HTMLElement).hidden).length);
    const all = await shown();
    await page.locator('.wb-filter [data-filter="Workshop room"]').first().click();
    const ws = await shown();
    expect(ws).toBeGreaterThan(0);
    expect(ws).toBeLessThan(all);
    await page.locator('.wb-filter [data-filter=""]').first().click();
    expect(await shown()).toBe(all);
  }, 60_000);
});
