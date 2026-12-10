// Шаблоны, где source опережает main (tests/source-ahead.mjs): английская часть совпадает с опубликованной сборкой.
// Эталон tests/golden/source-ahead.json снят скриптом scripts/golden-ahead.mjs со сборки main тем же кодом нормализации.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import { detailPages, renderDocument, TEMPLATES, type Site } from '../src/core';
import '../src/catalogue';
import { normaliseForHtml, siteEnJson, SOURCE_AHEAD, stripScripts } from './source-ahead.mjs';

// GOLDEN_UPDATE=1 rewrites the baseline from the current source — only after the owner approved the change.
const GOLDEN_FILE = fileURLToPath(new URL('./golden/source-ahead.json', import.meta.url));
const UPDATE = !!process.env.GOLDEN_UPDATE;
const golden = JSON.parse(readFileSync(GOLDEN_FILE, 'utf8')) as {
  source: string;
  templates: { id: string; siteEn: string; html: { path: string; sha256: string }[] }[];
};
const H = (x: string) => createHash('sha256').update(x).digest('hex');
const build = (id: string) => TEMPLATES.find((t) => t.id === id)!.build({ locales: ['ru', 'en'] });

describe('source опережает main: английская часть = опубликованная сборка', () => {
  it('эталон покрывает ровно эти шаблоны', () => {
    expect(golden.templates.map((t) => t.id)).toEqual(SOURCE_AHEAD);
  });
  const english = (id: string) => {
    const site = normaliseForHtml(build(id)) as Site;
    const docs = [
      ...site.pages.map((p) => ({ path: '/' + p.slug, html: renderDocument(site, p, { target: 'html', locale: 'en' }) })),
      ...detailPages(site).map((d) => ({ path: `/${d.collection.id}/${d.item.slug}`, html: renderDocument(site, d.page, { target: 'html', locale: 'en' }, d) })),
    ];
    return { siteEn: H(siteEnJson(build(id))), html: docs.map((d) => ({ path: d.path, sha256: H(stripScripts(d.html)) })) };
  };
  it.runIf(UPDATE)('GOLDEN_UPDATE: baseline rebuilt from source', () => {
    for (const id of SOURCE_AHEAD) {
      let row = golden.templates.find((t) => t.id === id);
      if (!row) { row = { id } as (typeof golden.templates)[number]; golden.templates.push(row); }
      Object.assign(row, english(id));
    }
    writeFileSync(GOLDEN_FILE, JSON.stringify({ ...golden, source: 'source (Lead contract v1, step 5 re-baseline; owner-approved output of branch source)' }, null, 1));
  });
  it.each(SOURCE_AHEAD.map((id) => [id] as const))('%s: английские данные и страницы совпадают с эталоном', (id) => {
    if (UPDATE) return;
    const expected = golden.templates.find((t) => t.id === id)!;
    const found = english(id);
    expect(found.siteEn).toBe(expected.siteEn);
    expect(found.html).toEqual(expected.html);
  });
  it.each(SOURCE_AHEAD.map((id) => [id] as const))('%s: у каждой страницы есть русский заголовок и описание', (id) => {
    const site = build(id) as unknown as { pages: { slug: string; title: { ru: string; en: string }; description?: { ru: string; en: string } }[] };
    // Названия марок (страницы brand-*) и заглавные имена магазинов остаются латиницей.
    const untranslated = site.pages.filter((p) => !/[а-яё]/i.test(p.title.ru) && !p.slug.startsWith('brand-') && !/^[A-Z0-9 ]+$/.test(p.title.en))
      .concat(site.pages.filter((p) => p.description && !/[а-яё]/i.test(p.description.ru)));
    expect(untranslated.map((p) => p.slug)).toEqual([]);
  });
});
