/**
 * Catalogue wave 3 (+2 per category, owner briefs one by one): compares the catalogue with the inventory taken
 * before the wave (docs/evidence/catalog-w3/inventory-before.json, 69 templates) and checks each brief's
 * hard requirements: exact starting pages (a collection item = one filled card page), menu, palette, and
 * that the part card's action passes article and quantity into the request form.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { detailPages, RETIRED_TEMPLATES } from '../src/core';
import { W3_TEMPLATES } from '../src/core/templates/library-w3';

type Row = { id: string; name: string; preset: string; pages: string[] };
const INV = JSON.parse(readFileSync('docs/evidence/catalog-w3/inventory-before.json', 'utf8')) as { templates: number; byCategory: Record<string, Row[]> };

/** Each brief: category, starting page URLs (in order), header menu labels, palette (background, text, accent). */
const BRIEFS: Record<string, { category: string; urls: string[]; menu: string[]; colors: { background: string; text: string; accent: string } }> = {
  'b2b-automation-integrator': { category: 'b2b', urls: ['/', '/solutions', '/industries', '/projects', '/about', '/contact'], menu: ['Solutions', 'Industries', 'Projects', 'About', 'Discuss a project'], colors: { background: '#081E22', text: '#EDF8F4', accent: '#76E8C2' } },
  'saas-status-monitoring': { category: 'saas', urls: ['/', '/platform', '/status', '/status/api-delay', '/pricing', '/access'], menu: ['Platform', 'Status', 'Pricing'], colors: { background: '#0D1322', text: '#EDF4FF', accent: '#B7A9F7' } },
  'shop-bedding-sets': { category: 'ecommerce', urls: ['/', '/bedding', '/bedding/percale-set', '/build-set', '/size-guide', '/delivery', '/cart', '/order'], menu: ['Bedding', 'Build a set', 'Size guide'], colors: { background: '#FAF8F2', text: '#203138', accent: '#95583A' } },
  'b2b-components-supplier': { category: 'b2b', urls: ['/', '/catalog', '/catalog/lb20-polymer-linear-bearing', '/delivery', '/quote'], menu: ['Catalogue', 'Delivery', 'Request a price'], colors: { background: '#F7F5F0', text: '#20252B', accent: '#A53F22' } },
};

describe('wave 3 vs inventory before the wave', () => {
  it('inventory baseline: 13 categories, 69 templates', () => {
    expect(Object.keys(INV.byCategory)).toHaveLength(13);
    expect(INV.templates).toBe(69);
  });
  it('every old template keeps its id, category, card name, preset, pages and card order', () => {
    for (const [cat, rows] of Object.entries(INV.byCategory)) {
      const now = RETIRED_TEMPLATES.filter((t) => t.category === cat).map((t) => t.id);
      expect(now.slice(0, rows.length), cat).toEqual(rows.map((r) => r.id));
      for (const r of rows) {
        const t = RETIRED_TEMPLATES.find((x) => x.id === r.id)!;
        expect(t.name.en, r.id).toBe(r.name);
        const site = t.build();
        expect(site.theme.preset, r.id).toBe(r.preset);
        expect(site.pages.map((p) => p.slug || 'home'), r.id).toEqual(r.pages);
      }
    }
  });
  it('ids and card names stay unique; only briefed templates were added', () => {
    expect(new Set(RETIRED_TEMPLATES.map((t) => t.id)).size).toBe(RETIRED_TEMPLATES.length);
    expect(new Set(RETIRED_TEMPLATES.map((t) => t.name.en)).size).toBe(RETIRED_TEMPLATES.length);
    expect(W3_TEMPLATES.map((t) => t.id).sort()).toEqual(Object.keys(BRIEFS).sort());
    expect(RETIRED_TEMPLATES).toHaveLength(69 + W3_TEMPLATES.length);
    for (const [cat, rows] of Object.entries(INV.byCategory)) expect(RETIRED_TEMPLATES.filter((t) => t.category === cat).length - rows.length, cat).toBeLessThanOrEqual(2);
  });
  for (const [id, b] of Object.entries(BRIEFS)) {
    describe(id, () => {
      const t = RETIRED_TEMPLATES.find((x) => x.id === id)!;
      const site = t.build({ locales: ['en', 'ru'] });
      it(`category ${b.category}; exactly ${b.urls.length} starting pages: ${b.urls.join(' · ')}`, () => {
        expect(t.category).toBe(b.category);
        const urls = [...site.pages.map((p) => `/${p.slug}`), ...detailPages(site).map((d) => `/${d.collection.id}/${d.item.slug}`)];
        expect(urls.sort()).toEqual([...b.urls].sort());
      });
      it(`menu: ${b.menu.join(', ')}; palette ${Object.values(b.colors).join(' / ')}`, () => {
        expect(site.navigation.map((n) => n.label.en)).toEqual(b.menu);
        expect({ background: site.theme.colors.background, text: site.theme.colors.text, accent: site.theme.colors.accent }).toEqual(b.colors);
      });
    });
  }
  it('components supplier: part card action passes article and quantity to the quote form (fields and options exist)', () => {
    const site = RETIRED_TEMPLATES.find((x) => x.id === 'b2b-components-supplier')!.build();
    const item = site.collections[0]!.items[0]!;
    const cta = item.data.cta as { href: string };
    const url = new URL(cta.href, 'https://x.test');
    expect(url.pathname).toBe('/quote');
    const form = site.forms.find((f) => f.id === 'quote')!;
    const article = url.searchParams.get('article')!;
    expect(String((item.data.title as Record<string, string>).en)).toContain(article);
    expect(form.fields.find((f) => f.name === 'article')?.required).toBe(true);
    expect(form.fields.find((f) => f.name === 'qty')?.options).toContain(url.searchParams.get('qty'));
    expect(String((item.data.summary as Record<string, string>).en)).toMatch(/Unit: piece \(pcs\)/);
    expect(String((item.data.price as string))).toMatch(/\/ pcs · demo/);
  });
});
