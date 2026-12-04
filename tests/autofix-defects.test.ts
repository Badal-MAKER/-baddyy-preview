/**
 * Part 6.1 — a project with known SEO defects: QA → Auto-Fix → re-check. The fixes reach the export,
 * user content outside the fixed fields is untouched, and a second Auto-Fix changes nothing.
 */
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { templateById, type Site } from '../src/core';
import { exportSite } from '../src/export';
import { audit, autoFix, runQaCycle } from '../src/qa';

/** Agency template with deliberately broken SEO. */
function defective(): Site {
  const s = templateById('agency')!.build({ locales: ['en', 'ru'] });
  s.meta.baseUrl = 'https://www.example.com';
  s.seo.organization.email = 'hello@my-company.eu';
  const home = s.pages[0]!;
  home.title = { en: '', ru: '' }; // missing title
  s.pages[1]!.title = { en: 'A very long page title that keeps going well beyond what any search result can show', ru: s.pages[1]!.title.ru! };
  home.description = { en: 'Short.', ru: 'Коротко.' }; // too short description
  const imgSec = home.sections.find((x) => x.props.image && typeof x.props.image === 'object')!;
  (imgSec.props.image as Record<string, unknown>).alt = { en: '', ru: '' }; // image without alt
  const cta = home.sections.find((x) => x.type === 'cta')!;
  (cta.props.cta as Record<string, unknown>).href = '/no-such-page'; // broken internal link
  s.theme = { ...s.theme, colors: { ...s.theme.colors, text: '#BBBBBB', background: '#FFFFFF' } }; // low contrast
  return s;
}

/** Everything a user typed except the fields Auto-Fix is allowed to touch. */
function userContent(s: Site): string {
  const strip = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(strip);
    if (!v || typeof v !== 'object') return v;
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) if (!['alt', 'href', 'title', 'description', 'updatedAt'].includes(k)) o[k] = strip(x);
    return o;
  };
  return JSON.stringify(strip({ pages: s.pages.map((p) => ({ slug: p.slug, sections: p.sections })), collections: s.collections, forms: s.forms, navigation: s.navigation.map((n) => n.label) }));
}

describe('QA → Auto-Fix → re-check on a project with known SEO defects', () => {
  const before = defective();
  // DEFECTS_OUT=<file> saves this project for the UI scenario (scripts/part6-autofix.mjs).
  if (process.env.DEFECTS_OUT) writeFileSync(process.env.DEFECTS_OUT, JSON.stringify(before, null, 2));
  const first = audit(before, 'html');
  const rules = new Set(first.issues.filter((i) => i.severity === 'error').map((i) => i.rule));

  it('the audit finds the planted defects', () => {
    expect(first.errors).toBeGreaterThan(0);
    // Errors: broken link, over-long title, low contrast. Warnings: short description, empty alt, untranslated title.
    for (const r of ['link-broken', 'title-length', 'contrast']) expect([...rules], r).toContain(r);
    const warn = new Set(first.issues.filter((i) => i.severity === 'warning').map((i) => i.rule));
    for (const r of ['description-length', 'img-alt-empty', 'title-untranslated']) expect([...warn], r).toContain(r);
  });

  const cycle = runQaCycle(before, 'html');
  it('Auto-Fix + re-check reaches 0 errors', () => {
    expect(cycle.status).toBe('ready');
    expect(cycle.final.errors).toBe(0);
    expect(cycle.rounds.length).toBeGreaterThanOrEqual(2);
  });

  it('the fixes are in the exported files (all three formats pass the same audit)', () => {
    const files = exportSite(cycle.site, 'html', { badge: false, admin: false }).files;
    const home = String(files.get('index.html'));
    expect(home).toMatch(/<title>[^<]{10,}<\/title>/);
    expect(home).toMatch(/<meta name="description" content="[^"]{50,}"/);
    expect(home).not.toContain('href="/no-such-page');
    expect([...home.matchAll(/<img [^>]*>/g)].every((m) => /alt="[^"]+"/.test(m[0]) || /aria-hidden="true"|role="presentation"/.test(m[0]))).toBe(true);
    for (const kind of ['php', 'next'] as const) expect(audit(cycle.site, kind, { badge: false, admin: true }).errors, kind).toBe(0);
  });

  it('content outside the fixed fields is unchanged', () => {
    expect(userContent(cycle.site)).toBe(userContent(before));
    expect(cycle.site.pages.length).toBe(before.pages.length);
  });

  it('a second Auto-Fix makes no further changes', () => {
    const again = autoFix(cycle.site, audit(cycle.site, 'html').issues);
    expect(again.applied).toEqual([]);
    expect(JSON.stringify(again.site)).toBe(JSON.stringify(cycle.site));
    const cycle2 = runQaCycle(cycle.site, 'html');
    expect(JSON.stringify({ ...cycle2.site, meta: { ...cycle2.site.meta, updatedAt: '' } })).toBe(JSON.stringify({ ...cycle.site, meta: { ...cycle.site.meta, updatedAt: '' } }));
  });
});
