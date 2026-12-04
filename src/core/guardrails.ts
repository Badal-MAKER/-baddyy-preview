/**
 * Design Guardrails — keep grids, responsiveness, text lengths, structure and contrast within safe limits.
 * Beginner mode fixes automatically; Pro mode only reports (the professional decides).
 */
import { SECTIONS, type FieldDef } from './sections/registry';
import type { LText, Section, Site } from './schema';
import { fixThemeContrast, themeContrastIssues } from './tokens';
import { isObj } from './sections/kit';

export type Mode = 'beginner' | 'pro';
export interface GuardNote { level: 'fixed' | 'warning'; path: string; message: string }
export interface GuardResult { site: Site; notes: GuardNote[] }
/**
 * 'all'  — repair everything (explicit Auto-Fix).
 * 'safe' — editor policy: only non-destructive repairs (layout slots, image dimensions, unknown variants);
 *          anything that would cut text, drop list items, change columns/colours or hide sections is a warning.
 */
export type GuardPolicy = 'all' | 'safe';
let policy: GuardPolicy = 'all';

/** Cut at a word boundary and add an ellipsis. */
export function smartTruncate(s: string, max: number): string {
  if (s.length <= max) return s;
  const cut = s.slice(0, max - 1);
  const sp = cut.lastIndexOf(' ');
  return (sp > max * 0.3 ? cut.slice(0, sp) : cut).replace(/[\s,.;:–—-]+$/, '') + '…';
}

function checkText(v: unknown, max: number | undefined, path: string, mode: Mode, notes: GuardNote[]): unknown {
  if (!max || !isObj(v)) return v;
  const out: LText = {};
  for (const [loc, str] of Object.entries(v)) {
    if (typeof str !== 'string') continue;
    if (str.length > max) {
      if (mode === 'beginner' && policy === 'all') {
        out[loc] = smartTruncate(str, max);
        notes.push({ level: 'fixed', path: `${path}.${loc}`, message: `Text shortened to ${max} characters to keep the layout intact` });
        continue;
      }
      notes.push({ level: 'warning', path: `${path}.${loc}`, message: `Text is ${str.length} characters (recommended ≤ ${max}); it may break the layout on phones` });
    }
    out[loc] = str;
  }
  return out;
}

function checkFields(props: Record<string, unknown>, fields: FieldDef[], base: string, mode: Mode, notes: GuardNote[]): Record<string, unknown> {
  const out: Record<string, unknown> = { ...props };
  for (const fd of fields) {
    const v = out[fd.key];
    const path = `${base}.${fd.key}`;
    if (v === undefined) continue;
    if ((fd.kind === 'text' || fd.kind === 'textarea') && fd.max) out[fd.key] = checkText(v, fd.max, path, mode, notes);
    if (fd.kind === 'image' && isObj(v)) {
      const img = { ...v };
      if (typeof img.width !== 'number' || typeof img.height !== 'number') {
        img.width = 1600; img.height = 1000;
        notes.push({ level: 'fixed', path, message: 'Image width/height added (prevents layout shift, CLS)' });
      }
      out[fd.key] = img;
    }
    if (fd.kind === 'list' && Array.isArray(v)) {
      let list = v as unknown[];
      if (fd.maxItems && list.length > fd.maxItems) {
        if (mode === 'beginner' && policy === 'all') {
          list = list.slice(0, fd.maxItems);
          notes.push({ level: 'fixed', path, message: `Only ${fd.maxItems} items fit this section; extra items removed` });
        } else notes.push({ level: 'warning', path, message: `${list.length} items (recommended ≤ ${fd.maxItems})` });
      }
      out[fd.key] = fd.item ? list.map((it, i) => (isObj(it) ? checkFields(it, fd.item!, `${path}.${i}`, mode, notes) : it)) : list;
    }
  }
  return out;
}

function guardSection(s: Section, path: string, mode: Mode, notes: GuardNote[]): Section {
  const meta = SECTIONS[s.type];
  const next: Section = { ...s, style: { ...s.style } };
  if (!meta.variants.includes(next.variant)) {
    notes.push({ level: 'fixed', path: `${path}.variant`, message: `Unknown variant "${next.variant}" replaced with "${meta.variants[0]}"` });
    next.variant = meta.variants[0]!;
  }
  const [min, max] = meta.columns;
  if (next.style.columns < min || next.style.columns > max) {
    const c = Math.min(Math.max(next.style.columns, min), max);
    if ((mode === 'beginner' && policy === 'all') || next.style.columns > 6) {
      notes.push({ level: 'fixed', path: `${path}.style.columns`, message: `Columns set to ${c} (allowed ${min}–${max}) so the grid stays responsive` });
      next.style.columns = c;
    } else notes.push({ level: 'warning', path: `${path}.style.columns`, message: `${next.style.columns} columns is outside the tested range ${min}–${max}` });
  }
  if (next.type !== 'hero' && next.style.headingLevel === 1) {
    if (mode === 'beginner' && policy === 'all') { next.style.headingLevel = 2; notes.push({ level: 'fixed', path: `${path}.style.headingLevel`, message: 'H1 is reserved for the page hero; changed to H2' }); }
    else notes.push({ level: 'warning', path: `${path}.style.headingLevel`, message: 'H1 outside the hero — make sure the page has a single H1' });
  }
  next.props = checkFields(s.props, meta.fields, `${path}.props`, mode, notes);
  return next;
}

export function applyGuardrails(input: Site, mode: Mode, opts: { policy?: GuardPolicy } = {}): GuardResult {
  policy = opts.policy ?? 'all';
  try { return run(input, mode); } finally { policy = 'all'; }
}

function run(input: Site, mode: Mode): GuardResult {
  const notes: GuardNote[] = [];
  const site: Site = structuredClone(input);

  // 1. Structure: header/footer belong to the shared layout; one hero per page, placed first.
  site.pages = site.pages.map((page, pi) => {
    const keep: Section[] = [];
    for (const s of page.sections) {
      if (s.type === 'header' || s.type === 'footer') {
        if (!site.layout[s.type]) site.layout[s.type] = s;
        notes.push({ level: 'fixed', path: `pages.${pi}.sections`, message: `${s.type} moved to the shared layout` });
        continue;
      }
      keep.push(s);
    }
    const heroes = keep.filter((s) => s.type === 'hero' && !s.hidden);
    if (heroes.length > 1) {
      if (mode === 'beginner' && policy === 'all') {
        heroes.slice(1).forEach((h) => { h.hidden = true; });
        notes.push({ level: 'fixed', path: `pages.${pi}.sections`, message: 'Only one hero per page — extra heroes hidden' });
      } else notes.push({ level: 'warning', path: `pages.${pi}.sections`, message: 'More than one hero on the page' });
    }
    const firstHero = keep.findIndex((s) => s.type === 'hero' && !s.hidden);
    if (firstHero > 0 && mode === 'beginner' && policy === 'all') {
      const [h] = keep.splice(firstHero, 1);
      keep.unshift(h!);
      notes.push({ level: 'fixed', path: `pages.${pi}.sections`, message: 'Hero moved to the top of the page' });
    }
    return { ...page, sections: keep.map((s, si) => guardSection(s, `pages.${pi}.sections.${si}`, mode, notes)) };
  });
  if (site.layout.header) site.layout.header = guardSection(site.layout.header, 'layout.header', mode, notes);
  if (site.layout.footer) site.layout.footer = guardSection(site.layout.footer, 'layout.footer', mode, notes);

  // 2. Contrast (WCAG AA).
  const issues = themeContrastIssues(site.theme);
  if (issues.length) {
    if (mode === 'beginner' && policy === 'all') {
      site.theme = fixThemeContrast(site.theme);
      notes.push({ level: 'fixed', path: 'theme.colors', message: `Colours adjusted for readable contrast (${issues.map((i) => i.pair).join(', ')})` });
    } else issues.forEach((i) => notes.push({ level: 'warning', path: 'theme.colors', message: `Contrast ${i.pair}: ${i.ratio}:1 (needs ${i.required}:1)` }));
  }

  // 3. References: forms, collections, navigation.
  const slugs = new Set(site.pages.map((p) => p.slug));
  const forms = new Set(site.forms.map((f) => f.id));
  const cols = new Set(site.collections.map((c) => c.id));
  site.pages.forEach((p, pi) => p.sections.forEach((s, si) => {
    if (s.type === 'contact' && typeof s.props.form === 'string' && !forms.has(s.props.form)) notes.push({ level: 'warning', path: `pages.${pi}.sections.${si}.props.form`, message: `Form "${s.props.form}" does not exist` });
    if ((s.type === 'catalog' || s.type === 'news') && typeof s.props.collection === 'string' && !cols.has(s.props.collection)) notes.push({ level: 'warning', path: `pages.${pi}.sections.${si}.props.collection`, message: `Collection "${s.props.collection}" does not exist` });
  }));
  site.navigation.forEach((n, i) => {
    if (n.href.startsWith('/') && !n.external) {
      const slug = n.href.split('#')[0]!.replace(/^\/+|\/+$/g, '');
      if (!slugs.has(slug)) notes.push({ level: 'warning', path: `navigation.${i}.href`, message: `Menu link "${n.href}" points to a page that does not exist` });
    }
  });
  return { site, notes };
}
