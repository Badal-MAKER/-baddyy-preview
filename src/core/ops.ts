/** Immutable editing operations on site.json. Every UI action goes through these. */
import { slugify, uid, uniqueSlug } from './ids';
import { createSection } from './sections/registry';
import { isObj } from './sections/kit';
import type { LText, Page, Section, SectionType, Site, Theme } from './schema';
import { presetTheme } from './tokens';

export const touch = (site: Site): Site => ({ ...site, meta: { ...site.meta, updatedAt: new Date().toISOString() } });

export type SectionLocation = { where: 'page'; pageIndex: number; index: number } | { where: 'layout'; slot: 'header' | 'footer' };

export function findSection(site: Site, id: string): { section: Section; loc: SectionLocation } | undefined {
  for (const slot of ['header', 'footer'] as const) {
    const s = site.layout[slot];
    if (s?.id === id) return { section: s, loc: { where: 'layout', slot } };
  }
  for (let pi = 0; pi < site.pages.length; pi++) {
    const idx = site.pages[pi]!.sections.findIndex((s) => s.id === id);
    if (idx >= 0) return { section: site.pages[pi]!.sections[idx]!, loc: { where: 'page', pageIndex: pi, index: idx } };
  }
  return undefined;
}

function mapSection(site: Site, id: string, fn: (s: Section) => Section): Site {
  const f = findSection(site, id);
  if (!f) return site;
  if (f.loc.where === 'layout') return touch({ ...site, layout: { ...site.layout, [f.loc.slot]: fn(f.section) } });
  const { pageIndex, index } = f.loc;
  const pages = site.pages.map((p, pi) => (pi !== pageIndex ? p : { ...p, sections: p.sections.map((s, si) => (si === index ? fn(s) : s)) }));
  return touch({ ...site, pages });
}

function mapPage(site: Site, pageId: string, fn: (p: Page) => Page): Site {
  return touch({ ...site, pages: site.pages.map((p) => (p.id === pageId ? fn(p) : p)) });
}

/**
 * Default buttons of a new section must not point to pages/anchors that do not exist in THIS site
 * (audit F9): links are retargeted to an existing contact page/section, otherwise removed.
 */
function fitLinks(site: Site, pageId: string, sec: Section): Section {
  const page = site.pages.find((p) => p.id === pageId);
  const slugs = new Set(site.pages.map((p) => p.slug));
  const anchors = new Set((page?.sections ?? []).map((s) => s.attrs.id).filter(Boolean) as string[]);
  const hasContactSection = (page?.sections ?? []).some((s) => s.type === 'contact' || s.type === 'quiz');
  const fit = (href: string): string | null => {
    if (/^(https?:|mailto:|tel:)/.test(href)) return href;
    if (href.startsWith('#')) {
      if (anchors.has(href.slice(1))) return href;
      if (href === '#contact' && slugs.has('contact')) return '/contact';
      return hasContactSection && href === '#contact' ? null : slugs.has('contact') ? '/contact' : null;
    }
    const slug = href.split('#')[0]!.replace(/^\/+|\/+$/g, '');
    return slugs.has(slug) ? href : null;
  };
  const props: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(sec.props)) {
    if (isObj(v) && typeof v.href === 'string' && 'label' in v) {
      const href = fit(v.href);
      if (href) props[k] = { ...v, href };
      continue;
    }
    // Column blocks keep their content: a placeholder link that leads nowhere points to Home instead.
    if (k === 'cols' && Array.isArray(v)) {
      props[k] = v.map((c) => (isObj(c) && Array.isArray(c.blocks) ? { ...c, blocks: c.blocks.map((b) => (isObj(b) && isObj(b.link) && typeof b.link.href === 'string' ? { ...b, link: { ...b.link, href: fit(b.link.href) ?? '/' } } : b)) } : c));
      continue;
    }
    props[k] = v;
  }
  return { ...sec, props };
}

export function addSection(site: Site, pageId: string, type: SectionType, index?: number): { site: Site; id: string } {
  const sec = fitLinks(site, pageId, createSection(type, site.meta.locales));
  if (type === 'header' || type === 'footer') return { site: touch({ ...site, layout: { ...site.layout, [type]: sec } }), id: sec.id };
  const next = mapPage(site, pageId, (p) => {
    const sections = [...p.sections];
    sections.splice(index ?? sections.length, 0, sec);
    return { ...p, sections };
  });
  return { site: next, id: sec.id };
}

/** Insert an existing section (e.g. copied from another template) with fresh ids. */
export function insertSection(site: Site, pageId: string, section: Section, index?: number): Site {
  const copy: Section = { ...structuredClone(section), id: uid('sec') };
  return mapPage(site, pageId, (p) => {
    const sections = [...p.sections];
    sections.splice(index ?? sections.length, 0, copy);
    return { ...p, sections };
  });
}

export function moveSection(site: Site, id: string, delta: number): Site {
  const f = findSection(site, id);
  if (!f || f.loc.where !== 'page') return site;
  const { pageIndex, index } = f.loc;
  const to = index + delta;
  const list = site.pages[pageIndex]!.sections;
  if (to < 0 || to >= list.length) return site;
  const sections = [...list];
  const [s] = sections.splice(index, 1);
  sections.splice(to, 0, s!);
  return touch({ ...site, pages: site.pages.map((p, pi) => (pi === pageIndex ? { ...p, sections } : p)) });
}

export function duplicateSection(site: Site, id: string): Site {
  const f = findSection(site, id);
  if (!f || f.loc.where !== 'page') return site;
  return insertSection(site, site.pages[f.loc.pageIndex]!.id, f.section, f.loc.index + 1);
}

export function removeSection(site: Site, id: string): Site {
  const f = findSection(site, id);
  if (!f) return site;
  if (f.loc.where === 'layout') return touch({ ...site, layout: { ...site.layout, [f.loc.slot]: null } });
  const { pageIndex } = f.loc;
  return touch({ ...site, pages: site.pages.map((p, pi) => (pi === pageIndex ? { ...p, sections: p.sections.filter((s) => s.id !== id) } : p)) });
}

export function updateSection(site: Site, id: string, patch: Partial<Omit<Section, 'id'>>): Site {
  return mapSection(site, id, (s) => ({
    ...s,
    ...patch,
    style: patch.style ? { ...s.style, ...patch.style } : s.style,
    attrs: patch.attrs ? { ...s.attrs, ...patch.attrs } : s.attrs,
    props: patch.props ? { ...s.props, ...patch.props } : s.props,
  }));
}

// ---------- deep paths: "items.0.title" ----------

export function getPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o === null || o === undefined ? undefined : (o as Record<string, unknown>)[k]), obj);
}

export function setPath<T>(obj: T, path: string, value: unknown): T {
  const [head, ...rest] = path.split('.');
  const key = head!;
  const isIndex = /^\d+$/.test(key);
  const base: Record<string, unknown> | unknown[] = Array.isArray(obj) ? [...obj] : isObj(obj) ? { ...obj } : isIndex ? [] : {};
  const cur = (base as Record<string, unknown>)[key];
  (base as Record<string, unknown>)[key] = rest.length ? setPath(cur, rest.join('.'), value) : value;
  return base as T;
}

/** Set a localised text prop (inline canvas editing). Non-object targets are replaced by an LText. */
export function setText(site: Site, sectionId: string, path: string, locale: string, value: string): Site {
  return mapSection(site, sectionId, (s) => {
    // Kit text keys are flat strings that may contain dots («nav.projects», «sel:.hero h1»): never split them into a path.
    if (path.startsWith('kit.t.') && path.length > 6) {
      const key = path.slice(6);
      const kit = isObj(s.props.kit) ? (s.props.kit as Record<string, unknown>) : {};
      const t = isObj(kit.t) ? (kit.t as Record<string, unknown>) : {};
      const cur = t[key];
      const lt: LText = isObj(cur) ? { ...(cur as LText), [locale]: value } : { [locale]: value };
      return { ...s, props: { ...s.props, kit: { ...kit, t: { ...t, [key]: lt } } } };
    }
    const cur = getPath(s.props, path);
    const lt: LText = isObj(cur) ? { ...(cur as LText), [locale]: value } : { [locale]: value };
    return { ...s, props: setPath(s.props, path, lt) };
  });
}

export function setProp(site: Site, sectionId: string, path: string, value: unknown): Site {
  return mapSection(site, sectionId, (s) => ({ ...s, props: setPath(s.props, path, value) }));
}

// ---------- pages ----------

/** Add a page; by default it is also appended to the main menu so visitors can reach it. */
export function addPage(site: Site, title: string, opts: { addToNav?: boolean; withHero?: boolean } = {}): { site: Site; id: string } {
  const slug = uniqueSlug(slugify(title) || 'page', site.pages.map((p) => p.slug));
  const page: Page = {
    id: uid('pg'),
    slug,
    title: Object.fromEntries(site.meta.locales.map((l) => [l, title])),
    description: {},
    noindex: false,
    sections: opts.withHero === false ? [] : [createSection('hero', site.meta.locales, { variant: 'centered', props: { image: undefined, primaryCta: undefined, secondaryCta: undefined, eyebrow: undefined, subheading: undefined, heading: Object.fromEntries(site.meta.locales.map((l) => [l, title])) } })],
  };
  const navigation = opts.addToNav === false ? site.navigation : [...site.navigation, { label: Object.fromEntries(site.meta.locales.map((l) => [l, title])), href: `/${slug}` }];
  return { site: touch({ ...site, pages: [...site.pages, page], navigation }), id: page.id };
}

export function updatePage(site: Site, pageId: string, patch: Partial<Omit<Page, 'id' | 'sections'>>): Site {
  return mapPage(site, pageId, (p) => ({ ...p, ...patch }));
}

/**
 * Remove a page. Menu items to it are removed. Other links to it (buttons, footer, sections) are either
 * pointed to the home page (`retargetLinks`) or left as they are — then QA reports them as broken.
 */
export function removePage(site: Site, pageId: string, opts: { retargetLinks?: boolean } = {}): Site {
  const page = site.pages.find((p) => p.id === pageId);
  if (!page || page.slug === '') return site; // the home page cannot be removed
  let next: Site = { ...site, pages: site.pages.filter((p) => p.id !== pageId), navigation: site.navigation.filter((n) => !pageHref(n.href, page.slug)) };
  if (opts.retargetLinks) next = retarget(next, page.slug, '/').site;
  return touch(next);
}

/** Rename a page in one language; menu items that showed the old title follow the new one. */
export function renamePage(site: Site, pageId: string, locale: string, title: string): Site {
  const page = site.pages.find((p) => p.id === pageId);
  const t = title.trim();
  if (!page || !t) return site;
  const old = page.title[locale];
  const navigation = site.navigation.map((n) => (pageHref(n.href, page.slug) && n.label[locale] === old ? { ...n, label: { ...n.label, [locale]: t } } : n));
  return touch({ ...mapPage(site, pageId, (p) => ({ ...p, title: { ...p.title, [locale]: t } })), navigation });
}

/** Copy a page with new ids and a unique URL; the menu is not changed (the user decides). */
export function duplicatePage(site: Site, pageId: string): { site: Site; id: string } {
  const i = site.pages.findIndex((p) => p.id === pageId);
  if (i < 0) return { site, id: pageId };
  const src = site.pages[i]!;
  const slug = uniqueSlug(`${src.slug || 'home'}-copy`, site.pages.map((p) => p.slug));
  const copy: Page = {
    ...structuredClone(src),
    id: uid('pg'),
    slug,
    title: Object.fromEntries(Object.entries(src.title).map(([l, v]) => [l, `${v} (copy)`])),
    sections: src.sections.map((x) => ({ ...structuredClone(x), id: uid('sec') })),
  };
  const pages = [...site.pages];
  pages.splice(i + 1, 0, copy);
  return { site: touch({ ...site, pages }), id: copy.id };
}

/** Reorder pages; the home page always stays first. */
export function movePage(site: Site, pageId: string, delta: number): Site {
  const i = site.pages.findIndex((p) => p.id === pageId);
  const j = i + delta;
  if (i <= 0 || j <= 0 || j >= site.pages.length) return site;
  const pages = [...site.pages];
  [pages[i], pages[j]] = [pages[j]!, pages[i]!];
  return touch({ ...site, pages });
}

/** True when an internal href points to the page with this slug ('/about', '/about/', '/about#team'). */
export function pageHref(href: string, slug: string): boolean {
  if (slug === '') return /^\/(\?[^#]*)?(#.*)?$/.test(href);
  return new RegExp(`^/${slug.replace(/[-]/g, '\\-')}/?(\\?[^#]*)?(#.*)?$`).test(href);
}

export interface PageLink { where: 'menu' | 'header' | 'footer' | 'page' | 'collection'; pageId?: string; sectionId?: string; label: string; href: string }

/** Every internal link (menu, header, footer, sections) that points to the page with this slug. */
export function linksToPage(site: Site, slug: string, locale = site.meta.defaultLocale): PageLink[] {
  const out: PageLink[] = [];
  const labelOf = (o: Record<string, unknown>) => { const l = o.label; return isObj(l) ? String((l as Record<string, string>)[locale] ?? Object.values(l)[0] ?? '') : ''; };
  const walk = (v: unknown, at: Omit<PageLink, 'label' | 'href'>) => {
    if (Array.isArray(v)) { v.forEach((x) => walk(x, at)); return; }
    if (!isObj(v)) return;
    if (typeof v.href === 'string' && pageHref(v.href, slug)) out.push({ ...at, label: labelOf(v), href: v.href });
    for (const [k, x] of Object.entries(v)) if (k !== 'href') walk(x, at);
  };
  site.navigation.forEach((n) => { if (pageHref(n.href, slug)) out.push({ where: 'menu', label: n.label[locale] ?? '', href: n.href }); });
  if (site.layout.header) walk(site.layout.header.props, { where: 'header', sectionId: site.layout.header.id });
  if (site.layout.footer) walk(site.layout.footer.props, { where: 'footer', sectionId: site.layout.footer.id });
  for (const p of site.pages) for (const sec of p.sections) walk(sec.props, { where: 'page', pageId: p.id, sectionId: sec.id });
  for (const c of site.collections) for (const it of c.items) walk(it.data, { where: 'collection' });
  return out;
}

/** Rewrite every internal href to `from` (with optional trailing slash / #anchor) so it points to `to`. */
function retarget(site: Site, fromSlug: string, toPath: string): { site: Site; count: number } {
  let count = 0;
  const fix = (href: string) => { if (!pageHref(href, fromSlug)) return href; count++; const cut = href.search(/[?#]/); return `${toPath}${cut >= 0 ? href.slice(cut) : ''}`; };
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!isObj(v)) return v;
    const o: Record<string, unknown> = {};
    for (const [k, x] of Object.entries(v)) o[k] = k === 'href' && typeof x === 'string' ? fix(x) : walk(x);
    return o;
  };
  const sec = (x: Section | null) => (x ? { ...x, props: walk(x.props) as Section['props'] } : x);
  const next: Site = {
    ...site,
    navigation: site.navigation.map((n) => ({ ...n, href: fix(n.href) })),
    layout: { header: sec(site.layout.header), footer: sec(site.layout.footer) },
    pages: site.pages.map((p) => ({ ...p, sections: p.sections.map((x) => sec(x)!) })),
    collections: site.collections.map((c) => ({ ...c, items: c.items.map((it) => ({ ...it, data: walk(it.data) as typeof it.data })) })),
  };
  return { site: next, count };
}

export type SlugResult = { ok: true; site: Site; updatedLinks: number } | { ok: false; error: 'home' | 'format' | 'taken' };

/** Change a page URL and update every internal link to it (menu, buttons, header, footer, sections). */
export function changePageSlug(site: Site, pageId: string, raw: string): SlugResult {
  const page = site.pages.find((p) => p.id === pageId);
  if (!page || page.slug === '') return { ok: false, error: 'home' };
  const slug = slugify(raw);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return { ok: false, error: 'format' };
  if (slug === page.slug) return { ok: true, site, updatedLinks: 0 };
  if (site.pages.some((p) => p.slug === slug) || site.collections.some((c) => c.id === slug)) return { ok: false, error: 'taken' };
  const r = retarget(site, page.slug, `/${slug}`);
  return { ok: true, site: touch(mapPage(r.site, pageId, (p) => ({ ...p, slug }))), updatedLinks: r.count };
}

// ---------- theme & locales ----------

export function setTheme(site: Site, patch: Partial<Theme>): Site {
  return touch({ ...site, theme: { ...site.theme, ...patch, colors: { ...site.theme.colors, ...(patch.colors ?? {}) }, fonts: { ...site.theme.fonts, ...(patch.fonts ?? {}) } } });
}

export function applyPreset(site: Site, presetId: string): Site {
  return touch({ ...site, theme: presetTheme(presetId) });
}

/** Visit every LText in the site (pages, layout, navigation, collections, forms). */
export function mapTexts(site: Site, fn: (t: LText, path: string) => LText): Site {
  const isLText = (v: unknown): v is LText => isObj(v) && Object.keys(v).length > 0 && Object.entries(v).every(([k, x]) => /^[a-z]{2,3}(-[A-Z]{2})?$/.test(k) && typeof x === 'string');
  const visit = (v: unknown, path: string): unknown => {
    if (isLText(v)) return fn(v, path);
    if (Array.isArray(v)) return v.map((x, i) => visit(x, `${path}.${i}`));
    if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, visit(x, path ? `${path}.${k}` : k)]));
    return v;
  };
  const { meta, theme, assets, ...rest } = site;
  return { meta, theme, assets, ...(visit(rest, '') as Omit<Site, 'meta' | 'theme' | 'assets'>) };
}

export function addLocale(site: Site, locale: string): Site {
  if (site.meta.locales.includes(locale)) return site;
  const def = site.meta.defaultLocale;
  const copied = mapTexts(site, (t) => ({ ...t, [locale]: t[locale] ?? t[def] ?? '' }));
  return touch({ ...copied, meta: { ...copied.meta, locales: [...copied.meta.locales, locale] } });
}

export function removeLocale(site: Site, locale: string): Site {
  if (locale === site.meta.defaultLocale) return site;
  const stripped = mapTexts(site, (t) => Object.fromEntries(Object.entries(t).filter(([k]) => k !== locale)));
  return touch({ ...stripped, meta: { ...stripped.meta, locales: stripped.meta.locales.filter((l) => l !== locale) } });
}
