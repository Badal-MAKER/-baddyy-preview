/** Exports every template in each catalogue language for scripts/thumbnails/capture.mjs (not part of `npm test`). */
import { rmSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { it } from 'vitest';
import { TEMPLATES } from '../../src/core';
import '../../src/catalogue';
import { exportSite } from '../../src/export';
import { writeFileMap } from '../../tests/helpers/fs';
// @ts-expect-error plain JS module
import { storeCoverRoutes } from '../../src/workspace/store-previews.js';

const OUT = resolve('.e2e/thumbnails');
const ONLY = process.env.THUMBS_ONLY?.split(',').filter(Boolean);

it('export sites', () => {
  rmSync(OUT, { recursive: true, force: true });
  const list: { id: string; lang: string; page: string }[] = [];
  for (const t of TEMPLATES) {
    if (ONLY && !ONLY.includes(t.id)) continue;
    if (Object.hasOwn(storeCoverRoutes, t.id)) continue; // demo covers: scripts/thumbnails/capture-store.mjs
    for (const lang of ['en', 'ru'] as const) {
      const site = t.build({ locales: [lang] });
      const { files } = exportSite(site, 'html', { badge: false, admin: false });
      writeFileMap(resolve(OUT, lang, t.id), files);
      list.push({ id: t.id, lang, page: files.has('index.html') ? 'index.html' : [...files.keys()].find((p) => p.endsWith('.html'))! });
    }
  }
  writeFileSync(resolve(OUT, 'list.json'), JSON.stringify(list));
});
