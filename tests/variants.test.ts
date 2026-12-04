/** Section layout variants: at least 3 per type, all render in every export target, none loses data. */
import { describe, expect, it } from 'vitest';
import { SECTIONS, SECTION_TYPES, RETIRED_TEMPLATES, applyGuardrails, assertSite, createSection, renderPage, serializeSite, toHtml, type Section, type Site } from '../src/core';
import { audit } from '../src/qa';

/** A site that contains every section type with realistic props (taken from the catalogue where possible). */
function fixture(): Site {
  const all = RETIRED_TEMPLATES.map((t) => t.build({ locales: ['en', 'ru'] }));
  const site = all[0]!;
  // Collections and forms used by catalogue sections (products, news, quiz forms …).
  for (const s of all) {
    for (const c of s.collections) if (!site.collections.some((x) => x.id === c.id)) site.collections.push(c);
    for (const f of s.forms) if (!site.forms.some((x) => x.id === f.id)) site.forms.push(f);
  }
  const pick = (type: Section['type']): Section => {
    for (const s of all) for (const p of s.pages) {
      const found = p.sections.find((x) => x.type === type && Object.keys(x.props).length > 2);
      if (found) return { ...structuredClone(found), id: `sec_fixture_${type}` };
    }
    return createSection(type, site.meta.locales);
  };
  site.pages[0]!.sections = SECTION_TYPES.filter((t) => t !== 'header' && t !== 'footer').map(pick);
  // Borrowed sections may link to anchors of their source template (#book, #quote …): point those at /contact.
  const ids = new Set(site.pages[0]!.sections.map((x) => x.attrs.id).filter(Boolean));
  // …and links to pages that only exist in the source template (/pricing, /classes …) likewise.
  const slugs = new Set(site.pages.map((p) => p.slug));
  return JSON.parse(JSON.stringify(site)
    .replace(/"href":"(?:\/)?#([\w-]+)"/g, (m, id: string) => (ids.has(id) ? m : '"href":"/contact"'))
    .replace(/"href":"\/([a-z0-9-]+)[^"]*"/g, (m, slug: string) => (slugs.has(slug) ? m : '"href":"/contact"'))) as Site;
}

const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
/** The texts a visitor must see whatever the layout: heading + item titles of every list. */
function keyTexts(sec: Section): string[] {
  const en = (v: unknown) => (v && typeof v === 'object' && 'en' in (v as Record<string, unknown>) ? String((v as Record<string, string>).en) : '');
  const out = [en(sec.props.heading)];
  const lists: Record<string, string[]> = { items: ['title', 'name', 'q', 'quote', 'label', 'value', 'caption'], modules: ['title'], steps: ['question'] };
  for (const [key, fields] of Object.entries(lists)) {
    for (const it of (sec.props[key] as Record<string, unknown>[] | undefined) ?? []) {
      const f = fields.find((x) => en(it[x]));
      if (f) out.push(en(it[f]));
    }
  }
  for (const d of (sec.props.days as Record<string, unknown>[] | undefined) ?? []) for (const x of (d.sessions as Record<string, unknown>[]) ?? []) out.push(en(x.title));
  return out.filter((x) => x.length > 2).map((x) => esc(x).replace(/\s+/g, ' ').trim());
}

const textOf = (html: string) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();

describe('section layout variants', () => {
  it('every section type (23+) has at least 3 layout variants', () => {
    expect(SECTION_TYPES.length).toBeGreaterThanOrEqual(23); // 23 + 'columns' (part 3)
    for (const t of SECTION_TYPES) expect(SECTIONS[t].variants.length, t).toBeGreaterThanOrEqual(3);
  });

  const site = fixture();
  for (const type of SECTION_TYPES) {
    it(`${type}: every variant renders (html/php/next), differs in layout and keeps the same text`, () => {
      const isLayout = type === 'header' || type === 'footer';
      const htmls: string[] = [];
      for (const variant of SECTIONS[type].variants) {
        const s = structuredClone(site);
        if (isLayout) s.layout[type] = { ...s.layout[type]!, variant };
        else s.pages[0]!.sections = s.pages[0]!.sections.map((x) => (x.type === type ? { ...x, variant } : x));
        for (const target of ['html', 'php', 'next'] as const) {
          const html = toHtml(renderPage(s, s.pages[0]!, { target, locale: 'en', editable: false }).body);
          expect(html, `${type}/${variant}/${target}`).not.toContain('failed to render');
          if (target === 'html') htmls.push(html);
        }
      }
      // Distinct markup per variant (no aliases of the same layout).
      expect(new Set(htmls).size, `${type}: variants must differ`).toBe(htmls.length);
      // Layout only: the heading and every item title are visible in every variant (data is never dropped).
      if (!isLayout) {
        const sec = site.pages[0]!.sections.find((x) => x.type === type)!;
        for (const [i, h] of htmls.entries()) for (const k of keyTexts(sec)) expect(textOf(h), `${type}/${SECTIONS[type].variants[i]} lost "${k}"`).toContain(k);
      }
    });
  }

  it('switching a layout and back is lossless and survives save/load and guardrails', () => {
    const s = assertSite(JSON.parse(serializeSite(fixture())));
    const before = serializeSite(s);
    for (const sec of s.pages[0]!.sections) {
      const original = sec.variant;
      for (const v of SECTIONS[sec.type].variants) sec.variant = v; // the editor only swaps this one field
      sec.variant = original;
    }
    const restored = assertSite(JSON.parse(serializeSite(s)));
    expect(serializeSite(restored)).toBe(before);
    // Every declared variant is accepted by Design Guardrails (no silent reset in the editor).
    for (const sec of s.pages[0]!.sections) sec.variant = SECTIONS[sec.type].variants.at(-1)!;
    const r = applyGuardrails(s, 'beginner', { policy: 'safe' });
    for (const n of r.notes) expect(n.message).not.toMatch(/Unknown variant/);
  });

  it('a site using the last variant of every type passes the Google QA audit in all 3 formats', () => {
    const s = fixture();
    s.meta.baseUrl = 'https://www.example.com';
    s.seo.organization.email = 'hello@my-company.eu';
    for (const sec of s.pages[0]!.sections) sec.variant = SECTIONS[sec.type].variants.at(-1)!;
    s.layout.header!.variant = SECTIONS.header.variants.at(-1)!;
    s.layout.footer!.variant = SECTIONS.footer.variants.at(-1)!;
    for (const kind of ['html', 'php', 'next'] as const) {
      const r = audit(s, kind, { badge: false, admin: false });
      const errors = r.issues.filter((i) => i.severity === 'error').map((i) => `${i.rule}: ${i.message.en} @ ${i.file}`);
      expect(errors, kind).toEqual([]);
    }
  });
});
