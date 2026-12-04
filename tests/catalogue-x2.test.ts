/**
 * Catalogue expansion ×2: compares the live catalogue with the inventory taken before the work
 * (docs/evidence/catalog-x2/inventory-before.json, HEAD afa6261). Old templates must keep their id,
 * category, name and pages; every category in DONE has exactly three new templates from the plan
 * (docs/CATALOG_X2_PLAN.md); categories not yet done are unchanged. Ids are unique across the catalogue.
 * Owner's decision (29.11.2026): the expansion ends at 10 categories (30 new templates, 69 in total); events,
 * portfolio and link in bio stay at their three templates.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { RETIRED_TEMPLATES as ALL } from '../src/core';
import { W3_TEMPLATES } from '../src/core/templates/library-w3';

/** Wave 3 templates are checked by tests/catalogue-w3.test.ts; this test sees the catalogue as wave ×2 left it. */
const RETIRED_TEMPLATES = ALL.filter((t) => !W3_TEMPLATES.some((w) => w.id === t.id));

type Row = { id: string; name: string; preset: string; pages: string[]; home: string[] };
const INV = JSON.parse(readFileSync('docs/evidence/catalog-x2/inventory-before.json', 'utf8')) as { templates: number; byCategory: Record<string, Row[]> };

/** The plan: three new ids per category. */
export const PLAN: Record<string, string[]> = {
  b2b: ['b2b-epc-contractor', 'b2b-specialty-chemicals', 'b2b-equipment-rental'],
  saas: ['saas-payroll-hr', 'saas-cloud-security', 'saas-scheduling'],
  ecommerce: ['shop-fashion-lookbook', 'shop-produce-box', 'shop-ebike'],
  realestate: ['realestate-commercial-office', 'realestate-holiday-cottages', 'realestate-property-management'],
  agency: ['agency-pr-comms', 'agency-video-production', 'agency-accounting'],
  horeca: ['horeca-coffee-roastery', 'horeca-wine-bar', 'horeca-event-catering'],
  medical: ['medical-veterinary', 'medical-dermatology', 'medical-diagnostics-lab'],
  landing: ['landing-lead-magnet', 'landing-local-service', 'landing-volunteer-campaign'],
  education: ['education-kids-stem', 'education-driving-school', 'education-craft-course'],
  media: ['media-podcast', 'media-local-news', 'media-recipes'],
};
/** Categories the owner decided not to expand: must stay exactly as in the inventory. */
const NOT_EXPANDED = ['events', 'portfolio', 'linkinbio'];
/** Categories already accepted (grows category by category; all 13 at the end). */
const DONE = (process.env.X2_DONE ?? Object.keys(PLAN).filter((c) => PLAN[c]!.every((id) => RETIRED_TEMPLATES.some((t) => t.id === id))).join(',')).split(',').filter(Boolean);

describe('catalogue ×2 vs inventory before the expansion', () => {
  it('inventory baseline: 13 categories, 39 templates', () => {
    expect(Object.keys(INV.byCategory)).toHaveLength(13);
    expect(INV.templates).toBe(39);
  });
  it('every old template is still there with the same id, category, card name, preset and pages', () => {
    for (const [cat, rows] of Object.entries(INV.byCategory)) for (const r of rows) {
      const t = RETIRED_TEMPLATES.find((x) => x.id === r.id);
      expect(t, r.id).toBeTruthy();
      expect(t!.category, r.id).toBe(cat);
      expect(t!.name.en, r.id).toBe(r.name);
      const site = t!.build();
      expect(site.theme.preset, r.id).toBe(r.preset);
      expect(site.pages.map((p) => p.slug || 'home'), r.id).toEqual(r.pages);
    }
  });
  it('ids are unique and no new id collides with an old one', () => {
    const ids = RETIRED_TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const old = new Set(Object.values(INV.byCategory).flat().map((r) => r.id));
    for (const ids3 of Object.values(PLAN)) for (const id of ids3) expect(old.has(id), id).toBe(false);
  });
  it('card names are unique across the catalogue', () => {
    const names = RETIRED_TEMPLATES.map((t) => t.name.en);
    expect(new Set(names).size).toBe(names.length);
  });
  for (const cat of [...Object.keys(PLAN), ...NOT_EXPANDED]) {
    it(`${cat}: ${DONE.includes(cat) ? 'exactly +3 new templates from the plan (6 in total)' : 'not expanded yet — unchanged (3)'}`, () => {
      const now = RETIRED_TEMPLATES.filter((t) => t.category === cat).map((t) => t.id);
      const before = INV.byCategory[cat]!.map((r) => r.id);
      expect(now.slice(0, before.length)).toEqual(before); // old cards keep their order
      const added = now.filter((id) => !before.includes(id));
      expect(added).toEqual(DONE.includes(cat) ? PLAN[cat] : []);
      if (NOT_EXPANDED.includes(cat)) expect(now).toEqual(before);
      for (const id of added) {
        const t = RETIRED_TEMPLATES.find((x) => x.id === id)!;
        expect(t.name.en && t.name.ru && t.description.en && t.description.ru, id).toBeTruthy();
        const site = t.build({ locales: ['en', 'ru'] });
        expect(site.pages.length, id).toBeGreaterThanOrEqual(cat === 'linkinbio' ? 1 : cat === 'landing' ? 2 : 3);
      }
    });
  }
  it(`total: 39 + 3 × ${DONE.length} accepted categories`, () => {
    expect(RETIRED_TEMPLATES).toHaveLength(39 + 3 * DONE.length);
    if (process.env.X2_FINAL) { expect(DONE.sort()).toEqual(Object.keys(PLAN).sort()); expect(RETIRED_TEMPLATES).toHaveLength(69); }
  });
});
