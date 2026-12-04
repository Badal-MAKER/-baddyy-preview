import { describe, expect, it } from 'vitest';
import {
  RETIRED_TEMPLATES, blankTemplate, parseSite, serializeSite, renderDocument, renderPage, toHtml, walk, applyGuardrails,
  addSection, moveSection, removeSection, duplicateSection, setText, findSection, addPage, removePage, addLocale, removeLocale,
  History, addSnapshot, restoreSnapshot, contrast, themeContrastIssues, fixThemeContrast, presetTheme, THEME_PRESETS,
  slugify, uniqueSlug, SECTIONS, SECTION_TYPES, createSection, detailPages, artSvg, smartTruncate, insertSection, h, raw, escapeHtml,
  pagePath, type Site,
} from '../src/core';

const all = () => RETIRED_TEMPLATES.map((t) => t.build());

describe('schema', () => {
  it('every template builds a valid site.json and round-trips', () => {
    for (const site of all()) {
      const back = parseSite(JSON.parse(serializeSite(site)));
      expect(back.ok, site.meta.templateId).toBe(true);
    }
  });
  it('rejects duplicate slugs, missing home and bad baseUrl', () => {
    const s = blankTemplate();
    const dup = structuredClone(s); dup.pages[1]!.slug = '';
    expect(parseSite(dup).ok).toBe(false);
    const bad = structuredClone(s); bad.meta.baseUrl = 'example.com/';
    const r = parseSite(bad);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.issues[0]!.path).toBe('meta.baseUrl');
  });
  it('rejects defaultLocale outside locales', () => {
    const s = blankTemplate(); s.meta.defaultLocale = 'de';
    expect(parseSite(s).ok).toBe(false);
  });
  it('migrates v0 drafts', () => {
    const s = JSON.parse(serializeSite(blankTemplate())); delete s.version;
    expect(parseSite(s).ok).toBe(true);
  });
});

describe('templates library', () => {
  it('covers all required themes', () => {
    const cats = new Set(RETIRED_TEMPLATES.map((t) => t.category));
    for (const c of ['b2b', 'saas', 'ecommerce', 'realestate', 'agency', 'horeca', 'medical']) expect(cats.has(c as never)).toBe(true);
  });
  it('builds for any locale set', () => {
    const s = RETIRED_TEMPLATES[0]!.build({ locales: ['de', 'en'], name: 'Acme' });
    expect(s.meta.defaultLocale).toBe('de');
    expect(s.meta.name).toBe('Acme');
    expect(parseSite(s).ok).toBe(true);
  });
  it('sections are compatible across templates', () => {
    const [a, b] = [RETIRED_TEMPLATES[0]!.build(), RETIRED_TEMPLATES[1]!.build()];
    const foreign = b.pages[0]!.sections.find((s) => s.type === 'pricing')!;
    const merged = insertSection(a, a.pages[0]!.id, foreign, 1);
    expect(parseSite(merged).ok).toBe(true);
    expect(toHtml(renderPage(merged, merged.pages[0]!, { target: 'html' }).body)).toContain('Request a Pro trial');
  });
});

describe('render', () => {
  it('renders every section type without throwing, with exactly one H1 per page', () => {
    for (const site of all()) {
      for (const page of site.pages) {
        const html = renderDocument(site, page, { target: 'html' });
        expect(html).toMatch(/^<!doctype html>/);
        expect((html.match(/<h1[\s>]/g) ?? []).length, `${site.meta.templateId}/${page.slug}`).toBe(1);
        expect(html).not.toContain('failed to render');
      }
    }
    const s = blankTemplate();
    for (const type of SECTION_TYPES) s.pages[0]!.sections.push(createSection(type, s.meta.locales));
    expect(renderDocument(s, s.pages[0]!, { target: 'html' })).not.toContain('failed to render');
  });
  it('escapes user content and never emits inline handlers', () => {
    const s = blankTemplate();
    const hero = s.pages[0]!.sections[0]!;
    hero.props.heading = { en: '<script>alert(1)</script>' };
    hero.attrs.data = { x: '"><img src=x onerror=alert(1)>' };
    const html = renderDocument(s, s.pages[0]!, { target: 'html' });
    expect(html).not.toContain('<script>alert');
    expect(html).toContain('&lt;script&gt;');
    expect(html).not.toMatch(/<img src=x/);
    expect(toHtml(h('a', { onclick: 'x()', href: '#' }, 'k'))).toBe('<a href="#">k</a>');
    expect(escapeHtml(`'"&`)).toBe('&#39;&quot;&amp;');
    expect(toHtml(raw('<b>ok</b>'))).toBe('<b>ok</b>');
  });
  it('emits editable markers only in preview', () => {
    const s = blankTemplate();
    const pre = renderDocument(s, s.pages[0]!, { target: 'preview', editable: true });
    expect(pre).toContain('data-wb-field=');
    expect(pre).toContain('data:image/svg+xml');
    expect(renderDocument(s, s.pages[0]!, { target: 'html' })).not.toContain('data-wb-field');
  });
  it('PHP target routes texts through wb_t()', () => {
    const s = RETIRED_TEMPLATES[0]!.build();
    const html = renderDocument(s, s.pages[0]!, { target: 'php' });
    expect(html).toContain('<?= wb_t(');
    expect(html).toContain("wb_items('products'");
    const contact = s.pages.find((p) => p.slug === 'contact')!;
    expect(renderDocument(s, contact, { target: 'php' })).toContain('wb_csrf_token()');
  });
  it('builds hreflang, canonical and JSON-LD when a domain is set', () => {
    const s = RETIRED_TEMPLATES[0]!.build(); s.meta.baseUrl = 'https://www.example.com';
    const html = renderDocument(s, s.pages[1]!, { target: 'html' });
    expect(html).toContain('<link rel="canonical" href="https://www.example.com/about/">');
    expect(html).toContain('hreflang="ru" href="https://www.example.com/ru/about/"');
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(pagePath(s, 'about', 'ru', 'next')).toBe('/ru/about');
  });
  it('creates detail pages for posts and products', () => {
    const s = RETIRED_TEMPLATES[0]!.build();
    const d = detailPages(s);
    expect(d.length).toBe(9);
    const html = renderDocument(s, d[0]!.page, { target: 'html' }, d[0]);
    expect((html.match(/<h1[\s>]/g) ?? []).length).toBe(1);
    expect(html).toContain('"@type":"Product"');
  });
  it('gives every image alt/width/height and marks the hero LCP image', () => {
    const s = RETIRED_TEMPLATES[1]!.build();
    const r = renderPage(s, s.pages[0]!, { target: 'html' });
    let lcp = 0;
    walk(r.body, (el) => {
      if (el.t !== 'img') return;
      expect(el.a.width).toBeTruthy();
      expect(el.a.height).toBeTruthy();
      expect(typeof el.a.alt).toBe('string');
      if (el.a.fetchpriority === 'high') lcp++;
    });
    expect(lcp).toBe(1);
  });
  it('generates themed built-in art', () => {
    const svg = artSvg('/assets/img/wb-abstract-3.svg', presetTheme('emerald'))!;
    expect(svg).toContain('<svg');
    expect(svg).toContain(presetTheme('emerald').colors.primary);
    expect(artSvg('/assets/img/other.svg', presetTheme('emerald'))).toBeNull();
  });
});

describe('tokens & contrast', () => {
  it('computes WCAG contrast', () => {
    expect(contrast('#000000', '#FFFFFF')).toBeCloseTo(21, 0);
    expect(contrast('#777777', '#777777')).toBeCloseTo(1, 5);
  });
  it('all presets pass AA', () => {
    for (const p of THEME_PRESETS) expect(themeContrastIssues(p.theme), p.id).toEqual([]);
  });
  it('fixes a low-contrast theme', () => {
    const t = presetTheme('indigo'); t.colors.muted = '#C8C8C8'; t.colors.primary = '#A5B4FC';
    expect(themeContrastIssues(t).length).toBeGreaterThan(0);
    expect(themeContrastIssues(fixThemeContrast(t))).toEqual([]);
  });
});

describe('guardrails', () => {
  const messy = (): Site => {
    const s = blankTemplate();
    const p = s.pages[0]!;
    p.sections.push(createSection('hero', s.meta.locales));
    p.sections.unshift(createSection('cta', s.meta.locales));
    p.sections.push(createSection('footer', s.meta.locales));
    const f = p.sections.find((x) => x.type === 'features')!;
    f.style.columns = 6;
    f.props.heading = { en: 'x'.repeat(200) };
    s.theme.colors.muted = '#DDDDDD';
    return s;
  };
  it('beginner mode fixes structure, grid, text length and contrast', () => {
    const { site, notes } = applyGuardrails(messy(), 'beginner');
    const p = site.pages[0]!;
    expect(p.sections[0]!.type).toBe('hero');
    expect(p.sections.filter((s) => s.type === 'hero' && !s.hidden).length).toBe(1);
    expect(p.sections.some((s) => s.type === 'footer')).toBe(false);
    const f = p.sections.find((x) => x.type === 'features')!;
    expect(f.style.columns).toBe(4);
    expect((f.props.heading as { en: string }).en.length).toBeLessThanOrEqual(90);
    expect(themeContrastIssues(site.theme)).toEqual([]);
    expect(notes.every((n) => n.level === 'fixed')).toBe(true);
    expect(parseSite(site).ok).toBe(true);
  });
  it('pro mode only warns', () => {
    const input = messy();
    const { site, notes } = applyGuardrails(input, 'pro');
    expect(notes.some((n) => n.level === 'warning')).toBe(true);
    expect(site.pages[0]!.sections.find((x) => x.type === 'features')!.style.columns).toBe(6);
  });
  it('smartTruncate cuts on word boundary', () => {
    expect(smartTruncate('hello wonderful world', 15)).toBe('hello…');
    expect(smartTruncate('short', 15)).toBe('short');
  });
  it('limits match registry', () => {
    for (const t of SECTION_TYPES) expect(SECTIONS[t].columns[0]).toBeLessThanOrEqual(SECTIONS[t].columns[1]);
  });
});

describe('ops & history', () => {
  it('adds, moves, duplicates, edits and removes sections', () => {
    let s = blankTemplate();
    const pid = s.pages[0]!.id;
    const r = addSection(s, pid, 'faq', 1); s = r.site;
    expect(s.pages[0]!.sections[1]!.id).toBe(r.id);
    s = moveSection(s, r.id, 1);
    expect(s.pages[0]!.sections[2]!.id).toBe(r.id);
    s = duplicateSection(s, r.id);
    expect(s.pages[0]!.sections.filter((x) => x.type === 'faq').length).toBe(2);
    s = setText(s, r.id, 'items.0.q', 'en', 'Edited?');
    expect(JSON.stringify(findSection(s, r.id)!.section.props)).toContain('Edited?');
    s = removeSection(s, r.id);
    expect(findSection(s, r.id)).toBeUndefined();
    expect(parseSite(s).ok).toBe(true);
  });
  it('pages and locales', () => {
    let s = blankTemplate(['en']);
    const r = addPage(s, 'Наши услуги'); s = r.site;
    expect(s.pages.at(-1)!.slug).toBe('nashi-uslugi');
    s = addLocale(s, 'ru');
    expect(s.meta.locales).toEqual(['en', 'ru']);
    expect((s.pages[0]!.title as Record<string, string>).ru).toBe((s.pages[0]!.title as Record<string, string>).en);
    s = removeLocale(s, 'ru');
    expect(JSON.stringify(s)).not.toContain('"ru":');
    expect(removePage(s, s.pages[0]!.id)).toBe(s);
    expect(parseSite(removePage(s, r.id)).ok).toBe(true);
  });
  it('undo/redo and snapshots', () => {
    const a = blankTemplate();
    const hst = new History(a);
    const b = addSection(a, a.pages[0]!.id, 'faq').site;
    hst.push(b);
    expect(hst.undo()).toBe(a);
    expect(hst.redo()).toBe(b);
    let snaps = addSnapshot([], a, 'start');
    snaps = addSnapshot(snaps, a, 'same');
    expect(snaps.length).toBe(1);
    snaps = addSnapshot(snaps, b, 'edit', 1);
    expect(snaps.length).toBe(1);
    expect(restoreSnapshot(snaps, snaps[0]!.id)).toEqual(b);
  });
  it('slugify', () => {
    expect(slugify('Привет, Мир!')).toBe('privet-mir');
    expect(slugify('Crème brûlée')).toBe('creme-brulee');
    expect(uniqueSlug('a', ['a', 'a-2'])).toBe('a-3');
  });
});

/** Owner requirement: at least 3 distinct templates in every one of the 13 niches (39+ in total). */
const MIN_PER_CATEGORY = 3;

describe('template content quality (review point 3)', () => {
  const PLACEHOLDERS = ['Service 1', 'Team member', 'Alex P.', 'Maria K.', 'A clear promise in one strong sentence', 'Explain who you help', 'Tell your story in two', 'Short description of the company', 'Northwind', 'How do we start?', 'years of experience', 'Lesson 1', 'Your name', '"Opening keynote"'];
  for (const tpl of RETIRED_TEMPLATES) {
    it(`${tpl.id}: no registry placeholders, rich sections, working forms`, () => {
      const site = tpl.build();
      const json = JSON.stringify(site);
      for (const p of PLACEHOLDERS) expect(json, `${tpl.id} contains "${p}"`).not.toContain(p);
      const home = site.pages[0]!;
      expect(home.sections.length, 'home sections').toBeGreaterThanOrEqual(tpl.id === 'link-in-bio' ? 2 : 5);
      // List sections are never empty.
      const LISTS: Record<string, string> = { features: 'items', services: 'items', stats: 'items', team: 'items', testimonials: 'items', pricing: 'items', faq: 'items', gallery: 'items', logos: 'items', curriculum: 'modules', schedule: 'days', links: 'items', quiz: 'steps' };
      for (const p of site.pages) for (const s of p.sections) {
        const key = LISTS[s.type];
        if (key) expect((s.props[key] as unknown[] | undefined)?.length ?? 0, `${tpl.id}/${p.slug || 'home'} ${s.type} is empty`).toBeGreaterThan(0);
      }
      // Every form a section references exists, and every select has options.
      for (const p of site.pages) for (const s of p.sections) {
        if (s.type === 'contact' || s.type === 'quiz') {
          const id = (s.props.form as string | undefined) ?? 'contact';
          expect(site.forms.some((f) => f.id === id), `${tpl.id}/${p.slug} form ${id}`).toBe(true);
        }
      }
      for (const f of site.forms) {
        expect(f.fields.some((x) => x.type === 'email' || x.type === 'tel')).toBe(true);
        for (const x of f.fields) if (x.type === 'select') expect(x.options?.length).toBeGreaterThan(0);
      }
      // Russian is a real translation, not a copy of the English master.
      const ruHero = site.pages[0]!.sections[0]!.props.heading as Record<string, string>;
      if (ruHero && tpl.id !== 'link-in-bio') expect(ruHero.ru).not.toBe(ruHero.en);
    });
  }
  it('covers all 13 niches; every niche has several templates with distinct compositions', () => {
    const cats = new Map<string, typeof RETIRED_TEMPLATES>();
    for (const t of RETIRED_TEMPLATES) cats.set(t.category, [...(cats.get(t.category) ?? []), t]);
    expect(cats.size).toBe(13);
    expect(RETIRED_TEMPLATES.length).toBeGreaterThanOrEqual(39);
    expect(new Set(RETIRED_TEMPLATES.map((t) => t.id)).size).toBe(RETIRED_TEMPLATES.length);
    for (const [cat, list] of cats) {
      expect(list.length, `${cat} templates`).toBeGreaterThanOrEqual(MIN_PER_CATEGORY);
      // Not clones: the home-page composition (section type + layout variant, in order) differs inside a niche.
      const sigs = list.map((t) => t.build().pages[0]!.sections.map((x) => `${x.type}:${x.variant}`).join('|'));
      expect(new Set(sigs).size, `${cat}: identical home compositions`).toBe(list.length);
    }
  });
});

describe('guardrails never lose user content in the editor (audit F7/F8 regression)', () => {
  it("'safe' policy keeps long texts, extra columns, colours and extra heroes; only warns", () => {
    const s = blankTemplate();
    const f = s.pages[0]!.sections.find((x) => x.type === 'features')!;
    f.style.columns = 6;
    f.props.heading = { en: 'word '.repeat(40).trim() };
    s.theme.colors.muted = '#DDDDDD';
    s.pages[0]!.sections.push(createSection('hero', s.meta.locales));
    const before = JSON.stringify(s);
    const r = applyGuardrails(s, 'beginner', { policy: 'safe' });
    expect(JSON.stringify(r.site)).toBe(before);
    expect(r.notes.length).toBeGreaterThan(0);
    expect(r.notes.every((n) => n.level === 'warning')).toBe(true);
  });
  it('safe policy still performs non-destructive structural repairs', () => {
    const s = blankTemplate();
    const footer = createSection('footer', s.meta.locales);
    s.layout.footer = null;
    s.pages[0]!.sections.push(footer);
    const img = s.pages[0]!.sections[0]!.props.image as Record<string, unknown> | undefined;
    if (img) delete img.width;
    const r = applyGuardrails(s, 'beginner', { policy: 'safe' });
    expect(r.site.layout.footer?.id).toBe(footer.id);
    expect(r.site.pages[0]!.sections.some((x) => x.type === 'footer')).toBe(false);
  });
});

describe('shared header phone (B2B pilot, part 2)', () => {
  it('is shown on every page and in every header layout, as a tel: link; empty = hidden (old projects unchanged)', () => {
    const s = RETIRED_TEMPLATES.find((t) => t.id === 'b2b-commodities')!.build();
    s.layout.header!.props.phone = { en: '+31 10 555 0199', ru: '+31 10 555 0199' };
    for (const variant of SECTIONS.header.variants) {
      s.layout.header!.variant = variant;
      for (const p of s.pages) {
        const html = toHtml(renderPage(s, p, { target: 'html' }).body);
        expect(html, `${variant} /${p.slug}`).toContain('href="tel:+31105550199"');
        expect(html).toContain('+31 10 555 0199');
      }
    }
    const old = RETIRED_TEMPLATES.find((t) => t.id === 'saas')!.build();
    expect(toHtml(renderPage(old, old.pages[0]!, { target: 'html' }).body)).not.toContain('wb-header-phone');
  });
});

describe('undo after on-canvas typing (part 3 regression)', () => {
  it('typing (transient) + commit is one undo step back to the original text', () => {
    const a = blankTemplate();
    const h = new History(a);
    const b1 = { ...a, meta: { ...a.meta, name: 'T' } };
    const b2 = { ...a, meta: { ...a.meta, name: 'Ty' } };
    const b3 = { ...a, meta: { ...a.meta, name: 'Typed' } };
    h.replace(b1); h.replace(b2); h.push(b3);
    expect(h.undo()?.meta.name).toBe(a.meta.name);
    expect(h.redo()?.meta.name).toBe('Typed');
  });
});
