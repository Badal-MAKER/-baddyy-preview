// Серии каталога, перенесённые из сжатой сборки в src/catalogue/<серия>/ (scripts/port-bundle-series.mjs):
// каждый шаблон создаётся (схема после сохранения), каждая страница и карточка в каждом языке рендерится
// ровно с одним H1, собираются три экспорта (HTML, PHP, Next.js) и аудит QA не находит ошибок.
import { describe, expect, it } from 'vitest';
import { detailPages, parseSite, renderDocument, serializeSite, type TemplateInfo } from '../src/core';
import '../src/catalogue';
import { BOOKING_TEMPLATES } from '../src/catalogue/booking/template.js';
import { COLLECTION_TEMPLATES, NEXT_WAVE_TEMPLATES } from '../src/catalogue/collection/template.js';
import { EDITION_TEMPLATES } from '../src/catalogue/edition/template.js';
import { INDUSTRIAL_TEMPLATES } from '../src/catalogue/industrial/template.js';
import { MARKET_TEMPLATES } from '../src/catalogue/market/template.js';
import { STUDIO_TEMPLATES } from '../src/catalogue/studio/template.js';
import { exportSite } from '../src/export';
import { audit } from '../src/qa';

const SERIES: Record<string, TemplateInfo[]> = {
  industrial: INDUSTRIAL_TEMPLATES,
  market: MARKET_TEMPLATES,
  studio: STUDIO_TEMPLATES,
  booking: BOOKING_TEMPLATES,
  edition: EDITION_TEMPLATES,
  collection: COLLECTION_TEMPLATES,
  'next-wave': NEXT_WAVE_TEMPLATES,
};

describe('серии каталога из сборки', () => {
  it('104 шаблона: 2 + 4 + 4 + 6 + 10 + 39 + 39', () => {
    expect(Object.fromEntries(Object.entries(SERIES).map(([k, v]) => [k, v.length]))).toEqual({ industrial: 2, market: 4, studio: 4, booking: 6, edition: 10, collection: 39, 'next-wave': 39 });
  });

  for (const [series, list] of Object.entries(SERIES)) {
    describe(series, () => {
      it.each(list.map((t) => [t.id, t] as const))('%s: схема, H1, экспорт ×3, QA', (_id, t) => {
        const site = t.build({ locales: ['en', 'ru'] });
        site.meta.baseUrl = 'https://www.example.com';
        site.seo.organization.email = 'hello@my-company.eu';
        site.admin.enabled = true;
        expect(parseSite(JSON.parse(serializeSite(site))).ok).toBe(true);
        const pages = [...site.pages.map((p) => ({ p, d: undefined })), ...detailPages(site).map((d) => ({ p: d.page, d }))];
        for (const { p, d } of pages) for (const locale of site.meta.locales) {
          expect((renderDocument(site, p, { target: 'html', locale }, d).match(/<h1[\s>]/g) ?? []).length, `${p.slug} ${locale}`).toBe(1);
        }
        for (const kind of ['html', 'php', 'next'] as const) {
          expect(exportSite(site, kind, { badge: false, admin: kind !== 'html' }).files.size).toBeGreaterThan(0);
          expect(audit(site, kind, { badge: false, admin: kind !== 'html' }).errors, kind).toBe(0);
        }
      });
    });
  }

  it('поле «дата» (из сборки) рендерится как <input type="date"> и проходит схему', () => {
    const t = BOOKING_TEMPLATES[0]!;
    const site = t.build({ locales: ['en', 'ru'] });
    const form = site.forms.find((f) => f.fields.some((x) => x.type === 'date'))!;
    expect(form).toBeTruthy();
    const html = site.pages.map((p) => renderDocument(site, p, { target: 'html', locale: 'en' })).join('\n');
    expect(html).toMatch(/<input[^>]*type="date"/);
    expect(parseSite(JSON.parse(serializeSite(site))).ok).toBe(true);
  });
});
