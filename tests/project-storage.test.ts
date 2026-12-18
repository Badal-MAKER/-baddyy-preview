import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { expect, it } from 'vitest';
import type * as ProjectStorage from '../src/platform/project-storage.js';

type Browser = {
  newPage(): Promise<{
    route(pattern: string, handler: (route: { request(): { url(): string }; fulfill(options: {body: string; contentType: string}): Promise<void> }) => Promise<void>): Promise<void>;
    goto(url: string): Promise<unknown>;
    evaluate<T>(run: () => Promise<T>): Promise<T>;
  }>;
  close(): Promise<void>;
};
const require = createRequire(import.meta.url);
const hasPlaywright = (() => {
  try { require.resolve('playwright'); return true; } catch { return false; }
})();

it.runIf(hasPlaywright)('protects project and backup records through read, quota and concurrent snapshot errors', async () => {
  const { chromium, webkit } = require('playwright') as Record<string, { launch(options: {executablePath?: string}): Promise<Browser> }>;
  const browser = await (process.env.BADDYY_STORAGE_WEBKIT ? webkit : chromium)!.launch({
    executablePath: process.env.BADDYY_STORAGE_BROWSER_EXECUTABLE,
  });
  const source = readFileSync(new URL('../src/platform/project-storage.js', import.meta.url), 'utf8');
  try {
    const page = await browser.newPage();
    await page.route('http://localhost:4372/**', route => route.request().url().endsWith('/storage.js')
      ? route.fulfill({ body: source, contentType: 'text/javascript' })
      : route.fulfill({
        body: '<!doctype html><title>Project storage</title><script type="module">import * as storage from "/storage.js"; window.projectStorage = storage;</script>',
        contentType: 'text/html',
      }));
    await page.goto('http://localhost:4372/');
    const result = await page.evaluate(async () => {
      const { createProjectStorage } = (window as unknown as {projectStorage: typeof ProjectStorage}).projectStorage;
      const first = createProjectStorage(), second = createProjectStorage();
      const id = 'same-project';
      await first.createProject(id, {
        body: 'original', record: {id, name: 'Original', templateId: 'blank', updatedAt: '0'}, limit: 9,
      });
      await first.set('snapshots-' + id, '[]');
      const newer = await second.saveSnapshots(id, 'original', {snapshots: '[2]', expectedSnapshots: '[]'});
      const stale = await first.saveSnapshots(id, 'original', {snapshots: '[1]', expectedSnapshots: '[]'});
      if (stale.status !== 'conflict') throw new Error('Stale snapshot write was accepted');
      const get = IDBObjectStore.prototype.get;
      IDBObjectStore.prototype.get = function(key) {
        if (key === 'snapshots-' + id) throw new DOMException('Read refused', 'NotReadableError');
        return get.call(this, key);
      };
      let readError;
      try {
        await first.loadProject(id);
      } catch (error) {
        readError = (error as Error).name;
      } finally {
        IDBObjectStore.prototype.get = get;
      }
      const put = IDBObjectStore.prototype.put;
      IDBObjectStore.prototype.put = function(value, key) {
        if (key === 'snapshots-' + id) throw new DOMException('Quota exhausted', 'QuotaExceededError');
        return put.call(this, value, key);
      };
      const change = {
        body: 'edited', expectedBody: 'original', record: {name: 'Edited'},
        snapshotUpdate: {snapshots: '[3]', expectedSnapshots: '[2]'},
      };
      let writeError;
      try {
        await first.saveProject(id, change);
      } catch (error) {
        writeError = (error as Error).name;
      } finally {
        IDBObjectStore.prototype.put = put;
      }
      const afterAbort = await first.loadProject(id);
      const indexAfterAbort = await first.listProjects();
      const retry = await first.saveProject(id, change);
      return { newer: newer.status, stale: stale.status, readError, writeError, afterAbort,
        nameAfterAbort: indexAfterAbort[0]?.name, retry: retry.status, afterRetry: await first.loadProject(id) };
    });
    expect(result).toEqual({
      newer: 'saved', stale: 'conflict', readError: 'NotReadableError', writeError: 'QuotaExceededError',
      afterAbort: {body: 'original', snapshots: '[2]'}, nameAfterAbort: 'Original',
      retry: 'saved', afterRetry: {body: 'edited', snapshots: '[3]'},
    });
  } finally {
    await browser.close();
  }
});
