// HTML каталога в исходниках должен совпадать с опубликованной сборкой (ветка main): каждая страница и карточка
// каждого шаблона в обоих языках (renderDocument, цель html) даёт тот же sha256, что эталон tests/golden/live-html.json,
// снятый скриптом scripts/golden-html.mjs. Нормализация site.json — та же, что в скрипте.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { detailPages, renderDocument, TEMPLATES, type Site } from '../src/core';
import '../src/catalogue';
import { SOURCE_AHEAD } from './source-ahead.mjs';
import { PENDING_TEMPLATES } from './golden/pending-shared';

interface Doc { path: string; locale: string; sha256: string; bytes: number }
const golden = JSON.parse(readFileSync(new URL('./golden/live-html.json', import.meta.url), 'utf8')) as { templates: { id: string; documents: Doc[] }[] };
const byId = new Map(golden.templates.map((t) => [t.id, t.documents]));

function normalise(site: unknown): Site {
  const ids = new Map<string, string>();
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const o: Record<string, unknown> = {};
      for (const k of Object.keys(v)) {
        let x = (v as Record<string, unknown>)[k];
        if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') {
          if (!ids.has(x)) ids.set(x, 'n' + ids.size);
          x = ids.get(x);
        } else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '2026-01-01T00:00:00.000Z';
        o[k] = walk(x);
      }
      return o;
    }
    return v;
  };
  return walk(site) as Site;
}

/** Документы шаблона в том же порядке, что и в эталоне. HTML_DUMP=<папка> сохраняет их для разбора расхождений. */
export function renderTemplate(id: string) {
  const site = normalise(TEMPLATES.find((t) => t.id === id)!.build({ locales: ['ru', 'en'] }));
  const docs: { path: string; locale: string; html: string }[] = [];
  for (const p of site.pages) for (const locale of site.meta.locales) docs.push({ path: '/' + p.slug, locale, html: renderDocument(site, p, { target: 'html', locale }) });
  for (const d of detailPages(site)) for (const locale of site.meta.locales) docs.push({ path: `/${d.collection.id}/${d.item.slug}`, locale, html: renderDocument(site, d.page, { target: 'html', locale }, d) });
  return docs;
}

const H = (x: string) => createHash('sha256').update(x).digest('hex');

const PUBLISHED_TEMPLATES = TEMPLATES.filter(template => !['crumb-field','volume-studio','fieldstand-exhibits','gridform-energy','common-hours','dockline'].includes(template.id));

describe('HTML каталога = опубликованная сборка', () => {
  it('эталон покрывает весь каталог', () => {
    expect(PUBLISHED_TEMPLATES.map((t) => t.id)).toEqual(golden.templates.map((t) => t.id));
  });
  // Шаблоны с русской версией, которой нет в main, сверяются по английской части: tests/catalogue-ahead.test.ts.
  it.each(PUBLISHED_TEMPLATES.filter((t) => !SOURCE_AHEAD.includes(t.id) && !PENDING_TEMPLATES.includes(t.id)).map((t) => [t.id] as const))('%s', (id) => {
    const docs = renderTemplate(id);
    if (process.env.HTML_DUMP) {
      mkdirSync(process.env.HTML_DUMP, { recursive: true });
      writeFileSync(`${process.env.HTML_DUMP}/${id}.json`, JSON.stringify(docs));
    }
    expect(docs.map((d) => ({ path: d.path, locale: d.locale, sha256: H(d.html), bytes: d.html.length }))).toEqual(byId.get(id));
  });
});
