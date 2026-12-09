import { describe, expect, it } from 'vitest';
import { DROP_TEMPLATES } from '../src/catalogue/drop/template.js';
import { renderDocument, TEMPLATES } from '../src/core';
import '../src/catalogue';

describe('drop series smoke', () => {
  it('builds both shops and renders pages', () => {
    for (const t of DROP_TEMPLATES) {
      for (const locales of [['en'], ['ru']]) {
        const site = t.build({ locales });
        expect(site.assets.length).toBeGreaterThan(1);
        expect(site.collections[0]?.items).toHaveLength(6);
        for (const page of site.pages) {
          const html = renderDocument(site, page, { target: 'html', locale: site.meta.defaultLocale });
          expect(html.length).toBeGreaterThan(2000);
          expect(html).not.toContain('undefined');
        }
      }
    }
  });
  it('registers in catalogue', () => {
    expect(TEMPLATES.some((t) => t.id === 'shop-street-pulse')).toBe(true);
    expect(TEMPLATES.some((t) => t.id === 'shop-organic-nectar')).toBe(true);
  });
});
