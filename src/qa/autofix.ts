/**
 * Auto-Fix: repairs audit findings in site.json (never in generated files), so the next export
 * and re-audit start from a corrected source of truth.
 */
import {
  applyGuardrails, asImg, asL, detailPages, fixThemeContrast, isObj, SECTIONS, smartTruncate, t, touch, uniqueSlug,
  type LText, type Page, type Section, type Site,
} from '../core';
import type { Issue } from './rules';

export interface FixReport { site: Site; applied: string[]; skipped: Issue[] }

const visitSections = (site: Site, fn: (s: Section, page?: Page) => Section): Site => ({
  ...site,
  layout: { header: site.layout.header ? fn(site.layout.header) : null, footer: site.layout.footer ? fn(site.layout.footer) : null },
  pages: site.pages.map((p) => ({ ...p, sections: p.sections.map((s) => fn(s, p)) })),
});

/** Deep map over every value of an object (used for links and images inside props). */
function mapDeep(v: unknown, fn: (v: unknown, key: string) => unknown, key = ''): unknown {
  const r = fn(v, key);
  if (r !== v) return r;
  if (Array.isArray(v)) return v.map((x, i) => mapDeep(x, fn, String(i)));
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mapDeep(x, fn, k)]));
  return v;
}

function heroText(p: Page, field: 'heading' | 'subheading', locale: string, def: string): string {
  const hero = p.sections.find((s) => (s.type === 'hero' || s.type === 'links') && !s.hidden);
  return hero ? t(asL(hero.props[field]), locale, def) : '';
}

function firstText(p: Page, locale: string, def: string): string {
  for (const s of p.sections) for (const k of ['subheading', 'intro', 'body', 'text', 'bio']) {
    const v = t(asL(s.props[k]), locale, def);
    if (v && v.length > 30) return v.replace(/\s+/g, ' ').replace(/##\s*/g, '');
  }
  return '';
}

// ---------- individual fixers ----------

export function fixTitles(site: Site): Site {
  const def = site.meta.defaultLocale;
  const used = new Set<string>();
  const pages = site.pages.map((p) => {
    const title: LText = { ...p.title };
    for (const l of site.meta.locales) {
      let cur = (title[l] ?? '').trim();
      // Only titles the audit flags (missing, <10, >60, duplicate in this language) are rewritten.
      const ok = cur.length >= 10 && cur.length <= 60 && !used.has(`${l}|${cur}`);
      if (!ok) {
        const base = (cur.length >= 10 ? cur : heroText(p, 'heading', l, def) || t(p.title, l, def) || p.slug || site.meta.name).replace(/\s+/g, ' ').trim();
        const withBrand = base.includes(site.meta.name) ? base : `${base} — ${site.meta.name}`;
        cur = withBrand.length <= 60 ? withBrand : smartTruncate(base, 60);
        if (cur.length < 30 && !cur.includes(site.meta.name)) cur = smartTruncate(`${cur} | ${site.meta.name}`, 60);
        if (cur.length < 10) cur = smartTruncate(`${site.meta.name} — ${p.slug || 'home'}`, 60);
        for (let i = 2; used.has(`${l}|${cur}`); i++) cur = smartTruncate(`${base} (${p.slug || i})`, 60);
      }
      used.add(`${l}|${cur}`);
      title[l] = cur;
    }
    return { ...p, title };
  });
  return { ...site, pages };
}

export function fixDescriptions(site: Site): Site {
  const def = site.meta.defaultLocale;
  const used = new Set<string>();
  const pages = site.pages.map((p) => {
    const description: LText = { ...p.description };
    for (const l of site.meta.locales) {
      let cur = (description[l] ?? '').trim();
      const ok = cur.length >= 50 && cur.length <= 160 && !used.has(`${l}|${cur}`); // same thresholds as the audit
      if (!ok) {
        const title = t(p.title, l, def);
        const src = cur.length >= 20 ? cur : firstText(p, l, def) || heroText(p, 'subheading', l, def) || title;
        cur = src.length > 155 ? smartTruncate(src, 155) : src;
        if (cur.length < 50) cur = smartTruncate(`${cur.replace(/[.\s]+$/, '')}. ${title} — ${site.meta.name}.`, 155);
        if (used.has(`${l}|${cur}`)) cur = smartTruncate(`${title}. ${cur}`, 155);
        if (used.has(`${l}|${cur}`)) cur = smartTruncate(`${title} — ${site.meta.name}. ${cur}`, 155);
      }
      used.add(`${l}|${cur}`);
      description[l] = cur;
    }
    return { ...p, description };
  });
  return { ...site, pages };
}

export function fixHeadings(site: Site): Site {
  return {
    ...site,
    pages: site.pages.map((p) => {
      const visible = p.sections.filter((s) => !s.hidden);
      const h1 = visible.filter((s) => (s.type === 'hero' || s.type === 'links') || s.style.headingLevel === 1);
      let sections = p.sections;
      if (h1.length === 0) {
        const firstWithHeading = visible.find((s) => t(asL(s.props.heading), site.meta.defaultLocale));
        if (firstWithHeading) sections = sections.map((s) => (s.id === firstWithHeading.id ? { ...s, style: { ...s.style, headingLevel: 1 } } : s));
      } else if (h1.length > 1) {
        const keep = h1[0]!.id;
        // Extra heroes are demoted to H2, never hidden (user content stays visible).
        sections = sections.map((s) => (s.id !== keep && h1.some((x) => x.id === s.id) ? { ...s, style: { ...s.style, headingLevel: 2 } } : s));
      }
      return { ...p, sections };
    }),
  };
}

export function fixLcp(site: Site): Site {
  return visitSections(site, (s) => (s.type === 'hero' && isObj(s.props.image) ? { ...s, props: { ...s.props, image: { ...(s.props.image as object), priority: true } } } : s));
}

export function fixAlt(site: Site): Site {
  const def = site.meta.defaultLocale;
  const humanize = (src: string) => (src.split('/').pop() ?? '').replace(/\.[a-z0-9]+$/i, '').replace(/^wb-/, '').replace(/[-_]+/g, ' ').replace(/\d+$/, '').trim();
  const fillAlt = (img: Record<string, unknown>, context: (l: string) => string) => {
    const alt: LText = { ...(asL(img.alt) ?? {}) };
    let changed = false;
    for (const l of site.meta.locales) if (!alt[l]?.trim()) { alt[l] = smartTruncate(context(l) || humanize(String(img.src)) || site.meta.name, 125); changed = true; }
    return changed ? { ...img, alt } : img;
  };
  let s = visitSections(site, (sec) => {
    const heading = (l: string) => t(asL(sec.props.heading), l, def) || t(asL(sec.props.logoText), l, def);
    const props = mapDeep(sec.props, (v) => {
      if (!isObj(v) || typeof v.src !== 'string' || !('width' in v || 'alt' in v)) return v;
      return fillAlt(v, heading);
    }) as Record<string, unknown>;
    // Prefer list item titles/captions/names for images inside lists.
    for (const key of ['items', 'modules']) {
      const list = props[key];
      if (!Array.isArray(list)) continue;
      props[key] = list.map((it) => {
        if (!isObj(it)) return it;
        const out: Record<string, unknown> = { ...it };
        for (const k of ['image', 'photo']) {
          const img = it[k];
          if (!isObj(img)) continue;
          const sectionAlt = asL((img as Record<string, unknown>).alt) ?? {};
          const label = (l: string) => t(asL(it.caption), l, def) || t(asL(it.title), l, def) || t(asL(it.name), l, def) || t(asL(it.label), l, def);
          const fixed: LText = { ...sectionAlt };
          for (const l of site.meta.locales) if (!fixed[l] || fixed[l] === heading(l)) { const v = label(l); if (v) fixed[l] = smartTruncate(k === 'photo' ? `Portrait: ${v}` : v, 125); }
          out[k] = { ...img, alt: fixed };
        }
        return out;
      });
    }
    return { ...sec, props };
  });
  // Collection images: alt from the item title.
  s = {
    ...s,
    collections: s.collections.map((c) => ({
      ...c,
      items: c.items.map((it) => {
        const img = asImg(it.data.image);
        if (!img) return it;
        return { ...it, data: { ...it.data, image: fillAlt(it.data.image as Record<string, unknown>, (l) => t(asL(it.data.title), l, def)) } };
      }),
    })),
  };
  return s;
}

export function fixLinks(site: Site): Site {
  const slugs = new Set(site.pages.map((p) => p.slug));
  for (const d of detailPages(site)) slugs.add(d.page.slug);
  const fallback = slugs.has('contact') ? '/contact' : '/';
  const anchorsByPage = new Map(site.pages.map((p) => [p.id, new Set(p.sections.map((s) => s.attrs.id).filter(Boolean) as string[])]));
  const layoutAnchors = new Set(['main']);
  const fixHref = (href: string, page?: Page): string => {
    if (!href || href === '#' || /^javascript:/i.test(href)) return fallback;
    if (/^(https?:|mailto:|tel:)/.test(href)) return href;
    if (href.startsWith('#')) {
      const ids = page ? anchorsByPage.get(page.id) : undefined;
      return ids?.has(href.slice(1)) || layoutAnchors.has(href.slice(1)) ? href : page ? fallback : href;
    }
    if (href.startsWith('/')) {
      const [path, hash] = href.split('#') as [string, string?];
      const slug = path.replace(/^\/+|\/+$/g, '');
      if (!slugs.has(slug)) return fallback;
      if (hash) {
        const target = site.pages.find((p) => p.slug === slug);
        if (target && !anchorsByPage.get(target.id)?.has(hash)) return `/${slug}`.replace(/^\/$/, '/');
      }
      return href;
    }
    return `/${href}`;
  };
  const fixLinksIn = (props: Record<string, unknown>, page?: Page) =>
    mapDeep(props, (v) => (isObj(v) && typeof v.href === 'string' && ('label' in v) ? { ...v, href: fixHref(v.href, page) } : v)) as Record<string, unknown>;
  const fixedSections = visitSections(site, (s, page) => ({ ...s, props: fixLinksIn(s.props, page) }));
  // Menu items: repair the destination when the page exists (e.g. drop a missing anchor); remove only items whose page does not exist.
  const navigation = site.navigation.flatMap((n) => {
    if (n.external || /^(https?:|mailto:|tel:)/.test(n.href) || n.href.startsWith('/#')) return [n];
    const slug = n.href.split('#')[0]!.replace(/^\/+|\/+$/g, '');
    if (!slugs.has(slug)) return [];
    return [{ ...n, href: fixHref(n.href) }];
  });
  return { ...fixedSections, navigation };
}

export function fixIds(site: Site): Site {
  return {
    ...site,
    pages: site.pages.map((p) => {
      const taken: string[] = ['main'];
      return { ...p, sections: p.sections.map((s) => { if (!s.attrs.id) return s; const id = uniqueSlug(s.attrs.id, taken); taken.push(id); return id === s.attrs.id ? s : { ...s, attrs: { ...s.attrs, id } }; }) };
    }),
  };
}

export function fixAssets(site: Site, missing: string[]): Site {
  const set = new Set(missing);
  return visitSections(site, (s) => ({ ...s, props: mapDeep(s.props, (v) => (isObj(v) && typeof v.src === 'string' && set.has(v.src) ? { ...v, src: '/assets/img/wb-abstract-1.svg', width: 1600, height: 1000 } : v)) as Record<string, unknown> }));
}

export function fixGrid(site: Site): Site {
  return visitSections(site, (s) => {
    const [min, max] = SECTIONS[s.type].columns;
    if (s.style.columns >= min && s.style.columns <= max) return s;
    return { ...s, style: { ...s.style, columns: Math.min(Math.max(s.style.columns, min), max) } };
  });
}

const FIXERS: Record<string, (site: Site, issues: Issue[]) => Site> = {
  title: (s) => fixTitles(s),
  description: (s) => fixDescriptions(s),
  headings: (s) => fixHeadings(s),
  lcp: (s) => fixLcp(s),
  alt: (s) => fixAlt(s),
  // Safe policy adds missing image width/height without truncating user text, dropping list items or altering colours.
  images: (s) => applyGuardrails(s, 'beginner', { policy: 'safe' }).site,
  grid: (s) => fixGrid(s),
  contrast: (s) => ({ ...s, theme: fixThemeContrast(s.theme) }), // reported as 'contrast' in applied — UI tells the user colours changed
  links: (s) => fixLinks(s),
  ids: (s) => fixIds(s),
  assets: (s, issues) => fixAssets(s, issues.filter((i) => i.rule === 'asset-missing').map((i) => i.data?.src ?? '')),
};

export function autoFix(site: Site, issues: Issue[]): FixReport {
  const applied: string[] = [];
  const skipped: Issue[] = [];
  let s = site;
  const groups = new Map<string, Issue[]>();
  for (const i of issues) {
    if (!i.fix || i.fix.startsWith('input:') || !FIXERS[i.fix]) { if (i.severity !== 'info') skipped.push(i); continue; }
    groups.set(i.fix, [...(groups.get(i.fix) ?? []), i]);
  }
  for (const [fix, list] of groups) {
    const next = FIXERS[fix]!(s, list);
    if (JSON.stringify(next) !== JSON.stringify(s)) applied.push(`${fix} (${list.length})`);
    s = next;
  }
  return { site: applied.length ? touch(s) : s, applied, skipped };
}
