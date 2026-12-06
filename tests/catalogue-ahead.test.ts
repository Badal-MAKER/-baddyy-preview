// Шаблоны, где source опережает main (tests/source-ahead.mjs): английская часть совпадает с опубликованной сборкой.
// Эталон tests/golden/source-ahead.json снят скриптом scripts/golden-ahead.mjs со сборки main тем же кодом нормализации.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { detailPages, renderDocument, TEMPLATES, type Site } from '../src/core';
import '../src/catalogue';
import { normaliseForHtml, siteEnJson, SOURCE_AHEAD, stripScripts } from './source-ahead.mjs';
import { PENDING_TEMPLATES } from './golden/pending-shared';

const golden = JSON.parse(readFileSync(new URL('./golden/source-ahead.json', import.meta.url), 'utf8')) as {
  templates: { id: string; siteEn: string; html: { path: string; sha256: string }[] }[];
};
const H = (x: string) => createHash('sha256').update(x).digest('hex');
const build = (id: string) => TEMPLATES.find((t) => t.id === id)!.build({ locales: ['ru', 'en'] });

describe('source опережает main: английская часть = опубликованная сборка', () => {
  it('эталон покрывает ровно эти шаблоны', () => {
    expect(golden.templates.map((t) => t.id)).toEqual(SOURCE_AHEAD);
  });
  it.each(SOURCE_AHEAD.filter((id) => !PENDING_TEMPLATES.includes(id)).map((id) => [id] as const))('%s: английские данные и страницы совпадают с main', (id) => {
    const expected = golden.templates.find((t) => t.id === id)!;
    expect(H(siteEnJson(build(id)))).toBe(expected.siteEn);
    const site = normaliseForHtml(build(id)) as Site;
    const docs = [
      ...site.pages.map((p) => ({ path: '/' + p.slug, html: renderDocument(site, p, { target: 'html', locale: 'en' }) })),
      ...detailPages(site).map((d) => ({ path: `/${d.collection.id}/${d.item.slug}`, html: renderDocument(site, d.page, { target: 'html', locale: 'en' }, d) })),
    ];
    expect(docs.map((d) => ({ path: d.path, sha256: H(stripScripts(d.html)) }))).toEqual(expected.html);
  });
  it.each(SOURCE_AHEAD.map((id) => [id] as const))('%s: у каждой страницы есть русский заголовок и описание', (id) => {
    const site = build(id) as unknown as { pages: { slug: string; title: { ru: string; en: string }; description?: { ru: string; en: string } }[] };
    // Названия марок (страницы brand-*) и заглавные имена магазинов остаются латиницей.
    const untranslated = site.pages.filter((p) => !/[а-яё]/i.test(p.title.ru) && !p.slug.startsWith('brand-') && !/^[A-Z0-9 ]+$/.test(p.title.en))
      .concat(site.pages.filter((p) => p.description && !/[а-яё]/i.test(p.description.ru)));
    expect(untranslated.map((p) => p.slug)).toEqual([]);
  });
});
