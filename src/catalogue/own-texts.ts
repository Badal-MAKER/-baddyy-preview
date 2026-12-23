// Texts a catalogue template keeps in its own code (headings of blocks, notes, figures) become editable without touching the
// template: the drawn tree is walked, each such text gets a key made from the text itself, and the owner's words are kept in
// `props.ownTexts[key][locale]`. A project that has none is drawn exactly as before, so its exports do not change by a byte.
import { RENDERERS, renderDocument, SECTION_TYPES, SECTIONS, type RenderCtx, type Section, type Site, type VNode } from '../core';
import { CORE_VARIANTS } from './core-variants';
import { kitFor } from './estates/kit';

export interface OwnText { key: string; text: string }
interface Options {
  /** Owner's words for this language. */
  own: (key: string) => string | undefined;
  /** Canvas: `sectionId` for data-wb-field; without it nothing is marked. */
  mark?: string;
  /** Texts that live elsewhere (collections, menu, forms, fields of the section) and are edited there. */
  skip?: Set<string>;
  found?: OwnText[];
}

/** Self-contained on purpose: the Next.js export ships this function as text. */
export function drawOwnTexts(tree: VNode, options: Options): VNode {
  const { own, mark, skip, found } = options;
  const keyOf = (text: string) => {
    let n = 2166136261;
    for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619) >>> 0;
    return 't' + n.toString(36);
  };
  const flat = (list: VNode[]): VNode[] => list.flatMap((c) => (Array.isArray(c) ? flat(c) : [c]));
  const walk = (node: VNode): VNode => {
    if (Array.isArray(node)) return node.map(walk);
    if (!node || typeof node !== 'object' || !('t' in node)) return node;
    const a = node.a;
    // a field of its own, code, and places the page script fills in by itself
    if (a['data-wb-field'] || /^(?:script|style|svg|select|option|textarea|template|noscript|output|title)$/.test(node.t) || a['aria-live'] || a.role === 'status') return node;
    // labels the page script rewrites on load (basket counter, step of the game); checked in a browser for every template
    const live = ['data-ae-transit', 'data-fs-bag-link', 'data-pb-bag', 'data-cf-slot', 'data-mt-next', 'data-empty', 'data-confirm', 'data-bp-next', 'data-vs-availability'].some((x) => x in a)
      || a['data-fs-action'] === 'compare' || a['data-pr-task'] === 'save' || ['cart-count', 'stage', 'start', 'cta-copy', 'brand-label', 'play'].includes(String(a.id));
    let counted: string | undefined;
    const shown = flat(node.c).filter((c) => c !== null && c !== undefined && c !== false && c !== '');
    let field = '';
    const c = node.c.map(function each(child: VNode): VNode {
      if (Array.isArray(child)) return child.map(each);
      if (typeof child !== 'string') return walk(child);
      const text = child.trim();
      // a price without words is counted from the data; a single sign is an ornament
      if (!/[\p{L}\d]/u.test(text) || live || text.length < 2 || (/[$€£¥₽]/.test(text) && !/\p{L}{2}/u.test(text)) || skip?.has(text)) return child;
      const key = keyOf(text);
      const mine = own(key);
      if (found && !found.some((x) => x.key === key)) found.push({ key, text });
      if (mark && shown.length === 1) field = `${mark}|ownTexts.${key}`;
      // a figure that counts up starts from its attribute
      if (typeof mine === 'string' && a['data-value'] === text) counted = mine;
      return typeof mine === 'string' && mine !== text ? child.replace(text, () => mine) : child;
    });
    return { t: node.t, a: { ...a, ...(counted === undefined ? {} : { 'data-value': counted }), ...(field ? { 'data-wb-field': field } : {}) }, c };
  };
  return walk(tree);
}

const ownOf = (section: Section, locale: string) => {
  const all = section.props.ownTexts as Record<string, Record<string, string> | undefined> | undefined;
  return (key: string) => all?.[key]?.[locale];
};

const elsewhere = (site: Site, section: Section) => {
  const out = new Set<string>();
  const add = (v: unknown): void => {
    if (typeof v === 'string') out.add(v.trim());
    else if (typeof v === 'number') out.add(String(v));
    else if (v && typeof v === 'object') Object.values(v).forEach(add);
  };
  const { ownTexts: _own, ...fields } = section.props;
  [site.collections, site.navigation, site.forms, fields].forEach(add);
  return out;
};

let collect: { id: string; found: OwnText[] } | null = null;

/** Variants drawn by catalogue packs; kit templates have their own panel of texts. */
const variants = new Map<string, Set<string>>();
export const hasOwnTexts = (section: Section) => !!variants.get(section.type)?.has(section.variant) && !kitFor(section.variant);

/** Takes over the layouts added since the last call: at the end of the catalogue and after each pack loaded on demand. */
export function installOwnTexts(): void {
  for (const type of SECTION_TYPES) {
    const known = variants.get(type) ?? new Set<string>();
    const names = new Set(SECTIONS[type].variants.filter((v) => !CORE_VARIANTS.get(type)!.has(v) && !known.has(v)));
    if (!names.size) continue;
    variants.set(type, new Set([...known, ...names]));
    const draw = RENDERERS[type];
    RENDERERS[type] = (section, ctx: RenderCtx) => {
      const tree = draw(section, ctx);
      if (!names.has(section.variant) || kitFor(section.variant) || (!ctx.editable && !section.props.ownTexts)) return tree;
      const own = ownOf(section, ctx.locale);
      return ctx.editable
        ? drawOwnTexts(tree, { own, mark: section.id, skip: elsewhere(ctx.site, section), found: collect?.id === section.id ? collect.found : undefined })
        : drawOwnTexts(tree, { own });
    };
  }
}

/** The template's own texts of a section on a page, in page order, as the canvas shows them for this language. */
export function listOwnTexts(site: Site, pageId: string, section: Section, locale: string): OwnText[] {
  const page = site.pages.find((p) => p.id === pageId) ?? site.pages[0]!;
  if (!hasOwnTexts(section)) return [];
  collect = { id: section.id, found: [] };
  try { renderDocument(site, page, { target: 'preview', locale, editable: true }); return collect.found; }
  finally { collect = null; }
}

/** Next.js export: only a project with its own words gets the extra step. */
export function addOwnTextsToNext(files: Map<string, string | Uint8Array>, site: Site): void {
  if (!site.pages.some((p) => p.sections.some((s) => s.props.ownTexts))) return;
  const path = 'lib/core/sections/library.ts';
  const source = files.get(path);
  const hook = 'export function renderSection(s: Section, ctx: RenderCtx): VNode {';
  if (typeof source !== 'string' || !source.includes(hook)) throw new Error('Next renderer insertion point not found');
  files.set(path, "import { ownTexts } from './own-texts.mjs';\n" + source.replace(hook, () =>
    'export function renderSection(s: Section, ctx: RenderCtx): VNode {\n  return ownTexts(drawSection(s, ctx), s, ctx.locale);\n}\nfunction drawSection(s: Section, ctx: RenderCtx): VNode {'));
  files.set('lib/core/sections/own-texts.mjs', `const draw = ${drawOwnTexts.toString()};\nexport const ownTexts = (tree, s, locale) => (s.props.ownTexts ? draw(tree, { own: (key) => s.props.ownTexts[key]?.[locale] }) : tree);\n`);
  files.set('lib/core/sections/own-texts.d.mts', "import type { Section } from '../schema';\nimport type { VNode } from '../render/vnode';\nexport function ownTexts(tree: VNode, s: Section, locale: string): VNode;\n");
}
