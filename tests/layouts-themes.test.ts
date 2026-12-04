/**
 * Part 5.5 — every layout of every section type and every theme, each in a fitting scenario (a catalogue
 * template where that section type / theme naturally occurs). After switching, a save/reopen and the
 * export, the section keeps its texts, links, images and form fields.
 */
import { describe, expect, it } from 'vitest';
import {
  applyPreset, createCtx, parseSite, renderSection, SECTION_TYPES, SECTIONS, serializeSite, RETIRED_TEMPLATES, selectableVariants, TEMPLATES, templateById, THEME_PRESETS, themeContrastIssues, toHtml,
  type Section, type Site,
} from '../src/core';
import { exportSite } from '../src/export';
import { audit } from '../src/qa';
import '../src/catalogue';

const build = (id: string) => { const s = templateById(id)!.build({ locales: ['en', 'ru'] }); s.meta.baseUrl = 'https://www.example.com'; s.seo.organization.email = 'hello@my-company.eu'; return s; };
const reopen = (s: Site): Site => { const r = parseSite(JSON.parse(serializeSite(s))); if (!r.ok) throw new Error('schema'); return r.site; };
const decode = (h: string) => h.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/** Where each section type naturally occurs: first template that has it (page sections or layout).
 *  Сначала образцы первой версии (как раньше), затем каталог 2026 — для секций, которые есть только в нём (selection). */
function host(type: Section['type']): { id: string; site: Site; pageIndex: number; sectionId: string } {
  for (const t of [...RETIRED_TEMPLATES, ...TEMPLATES]) {
    const site = build(t.id);
    if (type === 'header' || type === 'footer') { const l = site.layout[type]; if (l) return { id: t.id, site, pageIndex: 0, sectionId: l.id }; continue; }
    for (const [pageIndex, p] of site.pages.entries()) {
      const s = p.sections.find((x) => x.type === type && !x.hidden);
      if (s) return { id: t.id, site, pageIndex, sectionId: s.id };
    }
  }
  throw new Error(`no template uses ${type}`);
}

function findSec(site: Site, id: string): Section {
  if (site.layout.header?.id === id) return site.layout.header;
  if (site.layout.footer?.id === id) return site.layout.footer;
  return site.pages.flatMap((p) => p.sections).find((s) => s.id === id)!;
}
function withVariant(site: Site, id: string, variant: string): Site {
  const s = structuredClone(site);
  const sec = findSec(s, id);
  sec.variant = variant;
  return s;
}

/** What a visitor must still get from the section: texts, link targets, image files, form fields. */
function facts(html: string) {
  const d = decode(html);
  return {
    links: [...new Set([...d.matchAll(/<a [^>]*href="([^"]+)"/g)].map((m) => m[1]!).filter((h) => !h.startsWith('#') && !/^tel:|^mailto:/.test(h)))].sort(),
    images: [...new Set([...d.matchAll(/<img [^>]*src="([^"]+)"/g)].map((m) => m[1]!))].sort(),
    // Fields of lead forms (what a visitor submits). UI radios (tabs, filters, set builder steps) carry a name only
    // to group them and are not form data, so they are not compared.
    fields: [...new Set([...d.matchAll(/<form [^>]*data-wb-form[^>]*>[\s\S]*?<\/form>/g)].flatMap((f) => [...f[0].matchAll(/<(?:input|textarea|select) [^>]*name="([^"]+)"/g)].map((m) => m[1]!)))].sort(),
    text: d.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '),
  };
}
function sectionHtml(site: Site, pageIndex: number, id: string): string {
  const page = site.pages[pageIndex]!;
  const ctx = createCtx(site, page, { target: 'html', locale: 'en' });
  return toHtml(renderSection(findSec(site, id), ctx));
}
/** Visible texts of the section's props (headings, item titles, quotes …) in English. */
function propTexts(v: unknown, out: string[] = []): string[] {
  if (Array.isArray(v)) v.forEach((x) => propTexts(x, out));
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (typeof o.en === 'string' && Object.keys(o).every((k) => /^[a-z]{2}$/.test(k))) { if (o.en.trim()) out.push(o.en); return out; }
    for (const [k, x] of Object.entries(o)) if (!['alt', 'image', 'photo', 'src'].includes(k)) propTexts(x, out);
  }
  return out;
}

describe('every layout of every section type, in a fitting template', () => {
  for (const type of SECTION_TYPES) {
    it(`${type}: every layout offered in the editor keeps texts, links, images and form fields after switch → reopen → export`, () => {
      const h = host(type);
      const base = facts(sectionHtml(h.site, h.pageIndex, h.sectionId));
      const texts = propTexts(findSec(h.site, h.sectionId).props).filter((t) => t.length > 2 && !t.includes('\n'));
      // Только раскладки, которые редактор предлагает этой секции (привязанные к шаблонам пакетов скрыты).
      const offered = selectableVariants(type, findSec(h.site, h.sectionId).variant);
      expect(offered.length).toBeGreaterThan(0);
      for (const variant of offered) {
        const switched = reopen(withVariant(h.site, h.sectionId, variant));
        const f = facts(sectionHtml(switched, h.pageIndex, h.sectionId));
        const where = `${type}/${variant} in ${h.id}`;
        for (const l of base.links) expect(f.links, `${where}: link ${l}`).toContain(l);
        for (const i of base.images) expect(f.images, `${where}: image ${i}`).toContain(i);
        expect(f.fields, `${where}: form fields`).toEqual(base.fields);
        for (const t of texts) expect(f.text, `${where}: text «${t}»`).toContain(t.replace(/\s+/g, ' ').trim());
        // Back to the original layout: the stored section is byte-identical (lossless).
        const back = reopen(withVariant(switched, h.sectionId, findSec(h.site, h.sectionId).variant));
        expect(JSON.stringify(findSec(back, h.sectionId))).toBe(JSON.stringify(findSec(h.site, h.sectionId)));
        // The exported page carries the section's texts.
        const files = exportSite(switched, 'html', { badge: false, admin: false }).files;
        const slug = switched.pages[h.pageIndex]!.slug;
        const page = decode(String(files.get(slug ? `${slug}/index.html` : 'index.html')));
        for (const t of texts.slice(0, 6)) expect(page.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '), `${where}: export lost «${t}»`).toContain(t.replace(/\s+/g, ' ').trim());
      }
    });
  }
});

describe('every theme, in a fitting template', () => {
  /** A template that ships with the preset, else one whose niche suits it. */
  const FALLBACK: Record<string, string> = { emerald: 'education-language', ocean: 'clinic', coral: 'ecommerce', carbon: 'saas-dev-platform', velvet: 'realestate-development', signal: 'b2b-manufacturer' };
  for (const preset of THEME_PRESETS) {
    it(`${preset.id}: content unchanged after switch and reopen; export uses the theme; QA and contrast pass`, () => {
      const id = RETIRED_TEMPLATES.find((t) => t.build().theme.preset === preset.id)?.id ?? FALLBACK[preset.id] ?? 'agency';
      const site = build(id);
      const other = THEME_PRESETS.find((p) => p.id !== preset.id && p.id !== site.theme.preset)!.id;
      const switched = reopen(applyPreset(applyPreset(site, other), preset.id));
      const content = (s: Site) => JSON.stringify({ pages: s.pages, layout: s.layout, navigation: s.navigation, collections: s.collections, forms: s.forms, assets: s.assets });
      expect(content(switched), `${preset.id} on ${id}: content`).toBe(content(site));
      expect(switched.theme.preset).toBe(preset.id);
      expect(themeContrastIssues(switched.theme), `${preset.id}: AA contrast`).toEqual([]);
      const css = String(exportSite(switched, 'html', { badge: false, admin: false }).files.get('assets/site.css'));
      expect(css.toLowerCase(), `${preset.id}: theme colours in the export`).toContain(preset.theme.colors.primary.toLowerCase());
      for (const kind of ['html', 'php', 'next'] as const) expect(audit(switched, kind, { badge: false, admin: kind !== 'html' }).errors, `${preset.id}/${kind}`).toBe(0);
    });
  }
});
