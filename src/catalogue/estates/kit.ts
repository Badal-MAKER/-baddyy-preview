/**
 * Template kit v1 — how the owner edits a single-file template without touching its code.
 *
 * A template made as one page (AZULEJO MAR, KOJI) ships a manifest (`kit.json`, made by the template build):
 * every plain text of the page with a stable key, the template content (menu, prices, hours…; texts as {en, ru},
 * shared values plain), its photo slots, its colour variables and its pages. The owner's changes live in the
 * section's `props.kit` as overrides only:
 *
 *   t       text key → {en, ru}            (the page markup and the page messages, `ui.*`)
 *   d       content key → value            (a whole top-level entry once it was edited in the panel)
 *   photos  slot → { src, focus }          (a slot replaces the photo everywhere the template uses it)
 *   colors  CSS variable → #RRGGBB
 *   hidden  page ids that are left off the site
 *
 * The page script applies them at start (see the template build), so the template code never changes and a new
 * template version keeps the owner's edits: keys are stable, and an entry the owner never touched follows the template.
 */
import { contrast, ensureContrast, FONT_STACKS } from '../../core/tokens';
import type { ColorTokens, FontId, Theme } from '../../core/schema';

export type LText = Record<string, string>;
export interface KitText { k: string; page: string; en: string; ru: string; /** data keys: see sinkSafe (main-port/data-keys.ts) */ esc?: 'html' | 'plain'; /** a bridge key's dictionary alias (data key) */ data?: string }
export interface KitManifest {
  version: 1;
  texts: KitText[];
  content: Record<string, unknown>;
  photos: string[];
  colors: { var: string; value: string }[];
  pages: { id: string; en: string; ru: string }[];
}
export interface KitPhoto { src: string; focus?: { x: number; y: number } }
export interface KitState {
  t?: Record<string, LText>;
  d?: Record<string, unknown>;
  photos?: Record<string, KitPhoto>;
  colors?: Record<string, string>;
  links?: Record<string, string>;
  hidden?: string[];
}

type Pair = readonly [string, string];
/** What the panel needs to know beyond the manifest: names, which lists keep their length, which fields stay out. */
export interface KitHints {
  pages: Record<string, Pair>;
  groups: Record<string, Pair>;
  colors: { var: string; label: Pair; on?: string; ratio?: number }[];
  /** Lists that keep their length (a floor plan, the week): items can be edited, not added or removed. */
  fixed: string[];
  /** Fields the owner does not edit (ids, plan geometry, codes the page script relies on). Path patterns, `*` = any item. */
  locked: string[];
  /** A field whose value is the id of an item of another list (menu item → category). */
  refs: Record<string, string>;
  /** Readable names of codes (tags, zones). */
  codes: Record<string, Pair>;
  /** Keys of the two halves of the name in the cover heading («Azulejo» + «Mar.»), so a new name is split the same way. */
  title?: [string, string];
  /** Readable names of the photo slots. */
  photos?: Record<string, Pair>;
  /** Maps global Theme color tokens (primary, background, surface, text, muted, accent, secondary) to this template's CSS variables. */
  themeMap?: Partial<Record<keyof ColorTokens, string>>;
  /** Optional CSS custom properties for heading/body font stacks. */
  fontVars?: { heading?: string; body?: string };
  /** Use the universal RAF-guarded kit-dom-bridge.js instead of a built-in page __KIT handler. */
  domBridge?: boolean;
  /** Photo file extension used by the template ('webp' by default, 'jpg' for JPEG packages). */
  photoExt?: 'webp' | 'jpg';
}

/** Paths of the template photos of kits that do not keep them at `/assets/img/<id>-<slot>.<ext>` (main-port page copies). */
const PHOTO_PATHS = new Map<string, (slot: string) => string | undefined>();
export function registerKitPhotoPaths(id: string, find: (slot: string) => string | undefined): void { PHOTO_PATHS.set(id, find); }

/**
 * The path of a photo the owner chose. Before the panel knew the main-port paths, tapping the focal point of the template's
 * own photo stored `/assets/img/<id>-<slot>.webp`, a file those templates never had: it means "the template photo".
 */
export function kitOwnPhotoSrc(id: string, slot: string, src: string): string {
  return src === `/assets/img/${id}-${slot}.webp` ? PHOTO_PATHS.get(id)?.(slot) ?? src : src;
}

/** The template's own photo of a slot, as an asset path of the project; the panel shows it until the owner replaces it. */
export function kitPhotoSrc(id: string, hints: KitHints, slot: string): string {
  return PHOTO_PATHS.get(id)?.(slot) ?? `/assets/img/${id}-${slot}.${hints.photoExt ?? 'webp'}`;
}

export const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
export const isL = (v: unknown): v is LText => isObj(v) && Object.keys(v).length > 0 && Object.entries(v).every(([k, x]) => /^[a-z]{2,3}$/.test(k) && typeof x === 'string');
export const pickL = (v: unknown, lang: string): unknown => (isL(v) ? v[lang] ?? v.en ?? Object.values(v)[0] : v);

/** The owner's overrides over the template content — the same rules as the page script (`over` in the template build). */
export function kitOver(base: unknown, o: unknown): unknown {
  if (o === undefined || o === null) return base;
  if (isL(o) && (typeof base === 'string' || isL(base))) return typeof base === 'string' ? o : { ...base, ...o };
  if (Array.isArray(base) && isObj(o)) { const a = base.slice(); for (const k of Object.keys(o)) a[Number(k)] = kitOver(a[Number(k)], o[k]); return a; }
  if (isObj(base) && isObj(o)) { const r: Record<string, unknown> = { ...base }; for (const k of Object.keys(o)) r[k] = kitOver(base[k], o[k]); return r; }
  return o;
}

export function kitState(props: Record<string, unknown>): KitState {
  return isObj(props.kit) ? (props.kit as KitState) : {};
}

/** The key of a text shown on the page (the owner's or the template's); undefined when it is not one. */
export function kitTextKey(manifest: KitManifest, kit: KitState, shown: string, locale: string): string | undefined {
  const fold = (x: string) => x.replace(/\s+/g, ' ').trim().toLocaleLowerCase();
  const want = fold(shown);
  const lang = locale === 'ru' ? 'ru' : 'en';
  if (!want) return undefined;
  const texts = manifest.texts.map((x) => ({ k: x.k, v: fold(kit.t?.[x.k]?.[lang] ?? x[lang]) }));
  const hits = texts.filter((x) => x.v === want);
  if (hits.length) return (hits.find((x) => x.k.startsWith('data:')) ?? hits[0])!.k;
  // the page adds something around the text (quotes, a number): the longest text inside what is shown
  return texts.filter((x) => x.v.length >= 5 && x.v.length * 2 >= want.length && want.includes(x.v)).sort((a, b) => b.v.length - a.v.length)[0]?.k;
}

const PAPER_FONTS: { heading: FontId; body: FontId } = { heading: 'system-serif', body: 'system-sans' };
const HEX_RE = /^#[0-9a-f]{6}$/i;

/** Maps changed global Theme colors onto the template's CSS variables (zero-diff when untouched). */
export function kitThemeColorOverrides(hints: KitHints, theme?: Theme, defaultColors?: ColorTokens): Record<string, string> {
  if (!hints.themeMap || !theme?.colors || !defaultColors) return {};
  const out: Record<string, string> = {};
  for (const [token, cssVar] of Object.entries(hints.themeMap) as [keyof ColorTokens, string | undefined][]) {
    if (!cssVar) continue;
    const cur = theme.colors[token];
    const def = defaultColors[token];
    if (typeof cur === 'string' && typeof def === 'string' && HEX_RE.test(cur) && cur.toUpperCase() !== def.toUpperCase()) {
      out[cssVar] = cur.toUpperCase();
    }
  }
  return out;
}

/** Emits scoped font-family overrides when global Theme fonts differ from the template's default preset. */
export function kitThemeFontCss(hints: KitHints, theme?: Theme, rootId?: string, defaultFonts: { heading: FontId; body: FontId } = PAPER_FONTS): string {
  if (!theme?.fonts) return '';
  const headingChanged = theme.fonts.heading !== defaultFonts.heading;
  const bodyChanged = theme.fonts.body !== defaultFonts.body;
  if (!headingChanged && !bodyChanged) return '';
  const headingStack = FONT_STACKS[theme.fonts.heading] ?? FONT_STACKS['system-serif'];
  const bodyStack = FONT_STACKS[theme.fonts.body] ?? FONT_STACKS['system-sans'];
  const varParts: string[] = [];
  if (hints.fontVars?.heading && headingChanged) varParts.push(`${hints.fontVars.heading}:${headingStack}`);
  if (hints.fontVars?.body && bodyChanged) varParts.push(`${hints.fontVars.body}:${bodyStack}`);
  const rules: string[] = [];
  if (varParts.length) rules.push(`:root{${varParts.join(';')}}`);
  if (rootId) {
    if (bodyChanged) rules.push(`#${rootId},#${rootId} body{font-family:${bodyStack}}`);
    if (headingChanged) rules.push(`#${rootId} h1,#${rootId} h2,#${rootId} h3{font-family:${headingStack}}`);
  }
  return rules.join('\n');
}

/** Colour variables after the owner's choices, with text colours kept readable on their background. */
export function kitColors(manifest: KitManifest, hints: KitHints, picked: Record<string, string> = {}): Record<string, string> {
  // These values are written into a <style> element: a project file can come from anyone, so only #RRGGBB passes.
  const chosen = Object.fromEntries(Object.entries(picked).filter(([, v]) => typeof v === 'string' && HEX_RE.test(v)));
  const value = (v: string) => chosen[v] ?? manifest.colors.find((c) => c.var === v)?.value ?? '#000000';
  const out: Record<string, string> = {};
  for (const c of manifest.colors) if (chosen[c.var]) out[c.var] = chosen[c.var]!.toUpperCase();
  for (const c of hints.colors) {
    if (!c.on) continue;
    const fg = value(c.var), bg = value(c.on), ratio = c.ratio ?? 4.5;
    if (!(c.var in chosen) && !(c.on in chosen)) continue;
    if (contrast(fg, bg) < ratio) out[c.var] = ensureContrast(fg, bg, ratio);
  }
  return out;
}

/** The overrides the page script reads (window.__KIT), with photo sources resolved for the target. */
export function kitRuntime(
  manifest: KitManifest,
  hints: KitHints,
  kit: KitState,
  opts: { lang: string; edit?: string; asset: (path: string) => string; theme?: Theme; defaultColors?: ColorTokens; defaultFonts?: { heading: FontId; body: FontId }; rootId?: string },
) {
  const photos: Record<string, { url: string; focus?: { x: number; y: number } }> = {};
  for (const [name, p] of Object.entries(kit.photos ?? {})) if (p?.src && manifest.photos.includes(name)) photos[name] = { url: opts.asset(p.src), focus: p.focus };
  const selKeys = hints.domBridge ? manifest.texts.filter((x) => x.k.startsWith('sel:')).map((x) => x.k) : undefined;
  // `txt:<EN text>` keys: texts generated by the page script (cards, lists, subpages) found by their original text.
  const txtTexts = hints.domBridge ? manifest.texts.filter((x) => x.k.startsWith('txt:')) : [];
  const txtKeys = txtTexts.length ? Object.fromEntries(txtTexts.map((x) => [x.k, { en: x.en, ru: x.ru }])) : undefined;
  const safeLinks: Record<string, string> = {};
  for (const [k, v] of Object.entries(kit.links ?? {})) {
    if (typeof v !== 'string') continue;
    // browsers drop control characters and line breaks inside a URL («java\nscript:»), so they go before the check
    const href = [...v].filter((c) => c.charCodeAt(0) > 0x1f && c.charCodeAt(0) !== 0x7f).join('').trim();
    if (href && !/^(?:javascript|data|vbscript):/i.test(href)) safeLinks[k] = href;
  }
  const runtime: Record<string, unknown> = {
    lang: opts.lang,
    edit: opts.edit,
    t: kit.t ?? {},
    d: kit.d ?? {},
    photos,
    // page ids go into CSS selectors below: only the pages this template has
    hidden: (kit.hidden ?? []).filter((p) => p !== 'home' && manifest.pages.some((x) => x.id === p)),
    slots: manifest.photos,
    ...(Object.keys(safeLinks).length ? { links: safeLinks } : {}),
    ...(hints.domBridge && opts.rootId ? { rootId: opts.rootId } : {}),
    ...(selKeys?.length ? { selKeys } : {}),
    ...(txtKeys ? { txtKeys } : {}),
  };
  const mergedColors = { ...kitThemeColorOverrides(hints, opts.theme, opts.defaultColors), ...(kit.colors ?? {}) };
  const vars = kitColors(manifest, hints, mergedColors);
  const fontCss = kitThemeFontCss(hints, opts.theme, opts.rootId, opts.defaultFonts);
  const hiddenList = runtime.hidden as string[];
  const hideRule = hiddenList.length
    ? hints.domBridge
      ? `${hiddenList.map((p) => `[data-page="${p}"],a[href="#/${p}"],section#${p},#${p}[data-section],#page-${p},a[href="#${p}"]`).join(',')}{display:none!important}`
      : `${hiddenList.map((p) => `[data-page="${p}"],a[href="#/${p}"]`).join(',')}{display:none!important}`
    : '';
  const css = [
    Object.keys(vars).length ? `:root{${Object.entries(vars).map(([k, v]) => `${k}:${v}`).join(';')}}` : '',
    fontCss,
    hideRule,
  ].filter(Boolean).join('\n');
  // `<` is escaped so a text such as "</script>" cannot close the script element.
  const script = `window.__KIT=${JSON.stringify(runtime).replace(/</g, '\\u003c').replace(/[\u2028\u2029]/g, (c) => `\\u${c.charCodeAt(0).toString(16)}`)};`;
  return { script, css };
}

/** How much of the template example the owner has already replaced (texts and photos). */
export function kitProgress(manifest: KitManifest, kit: KitState) {
  const texts = manifest.texts.filter((x) => !x.k.startsWith('ui.')).length;
  const changed = Object.keys(kit.t ?? {}).filter((k) => !k.startsWith('ui.')).length;
  return { texts, changedTexts: Math.min(changed, texts), photos: manifest.photos.length, changedPhotos: Object.keys(kit.photos ?? {}).length, lists: Object.keys(kit.d ?? {}).length };
}

/** The venue's name (or its sign, e.g. a kanji) as it stands now: the owner's value or the template's. */
export function kitBrand(manifest: KitManifest, kit: KitState, field: 'name' | 'kanji' = 'name'): string {
  const own = (kit.d?.brand as Record<string, unknown> | undefined)?.[field];
  const base = (manifest.content.brand as Record<string, unknown> | undefined)?.[field];
  return String(own ?? base ?? '');
}

/**
 * One change renames the venue everywhere: the data (`brand.name`, used by the page script for titles, receipts and
 * calendar files), every static text that is exactly the template's name (keeping its capitals: «KOJI» → «SORA»), and the
 * two halves of the cover heading (split at the last space, or in the middle of one word).
 */
export function kitRename(manifest: KitManifest, hints: KitHints, kit: KitState, name: string, field: 'name' | 'kanji' = 'name'): KitState {
  const next = name.trim();
  const base = String((manifest.content.brand as Record<string, unknown> | undefined)?.[field] ?? '');
  if (!next || !base) return kit;
  const out: KitState = { ...kit, t: { ...(kit.t ?? {}) }, d: { ...(kit.d ?? {}) } };
  const brand = { ...((out.d!.brand as Record<string, unknown> | undefined) ?? {}) };
  if (next === base) delete brand[field]; else brand[field] = next;
  if (Object.keys(brand).length) out.d!.brand = brand; else delete out.d!.brand;
  const put = (k: string, v: string, def: string) => { if (v.trim() === def.trim()) delete out.t![k]; else out.t![k] = { en: v, ru: v }; };
  const fold = (x: string) => x.trim().toLocaleLowerCase();
  for (const x of manifest.texts) {
    if (fold(x.en) !== fold(base)) continue;
    const upper = x.en === x.en.toLocaleUpperCase() && x.en !== x.en.toLocaleLowerCase();
    put(x.k, upper ? next.toLocaleUpperCase() : next, x.en);
  }
  if (field === 'name' && hints.title) {
    const [a, b] = hints.title.map((k) => manifest.texts.find((x) => x.k === k));
    if (a && b) {
      const dot = /[.!]$/.test(b.en) ? b.en.slice(-1) : '';
      const plain = next.replace(/[.!]$/, '');
      const at = plain.lastIndexOf(' ');
      const [p1, p2] = at > 0 ? [plain.slice(0, at + 1), plain.slice(at + 1)] : [plain.slice(0, Math.ceil(plain.length / 2)), plain.slice(Math.ceil(plain.length / 2))];
      // each half keeps the template's letter case (KOJI typed in capitals still gives «Ko» + «ji»); a mixed-case name stays as typed
      const flat = plain === plain.toLocaleUpperCase() || plain === plain.toLocaleLowerCase();
      const cap = (v: string, like: string) => {
        if (like === like.toLocaleUpperCase()) return v.toLocaleUpperCase();
        if (!flat) return v;
        if (like === like.toLocaleLowerCase()) return v.toLocaleLowerCase();
        return v.charAt(0).toLocaleUpperCase() + v.slice(1).toLocaleLowerCase();
      };
      put(a.k, cap(p1, a.en), a.en);
      put(b.k, cap(p2, b.en.replace(/[.!]$/, '')) + dot, b.en);
    }
  }
  return out;
}

const registry = new Map<string, { manifest: KitManifest; hints: KitHints }>();
export function registerKit(id: string, manifest: KitManifest, hints: KitHints): void { registry.set(id, { manifest, hints }); }
export function kitFor(variant: string): { manifest: KitManifest; hints: KitHints } | undefined { return registry.get(variant); }
