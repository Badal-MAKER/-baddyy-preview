/**
 * Stage 6.2 — AI results as validated text patches. A task returns a candidate site; only text changes of the task's
 * language inside the task's scope become patches, and the result is rebuilt from the ORIGINAL site plus those
 * patches. Everything else the model may have changed (links, numbers, images, structure, other languages, other
 * sections) is discarded by construction, and the user sees each change before it is applied.
 */
import { getPath, isObj, setPath, type LText, type Site } from '../core';

export interface TextPatch {
  /** Site path of the localized text, e.g. pages.0.sections.2.props.heading */
  path: string;
  locale: string;
  before: string;
  after: string;
}

export interface PatchScope {
  locale: string;
  /** Allowed path prefixes (whole localized texts below them); empty = the whole site. */
  prefixes?: string[];
  /** Only texts whose path matches (e.g. alt texts only). */
  only?: RegExp;
}

/** Longest text a patch may carry; the section schema limits are applied by the tasks before this. */
export const MAX_PATCH_TEXT = 5000;
const LOCALE = /^[a-z]{2,3}(-[A-Z]{2})?$/;
const isLText = (v: unknown): v is LText => isObj(v) && Object.keys(v).length > 0 && Object.entries(v).every(([k, x]) => LOCALE.test(k) && typeof x === 'string');

/** Every localized text of the site by path (the same walk as core mapTexts: meta, theme and assets are not content). */
function texts(site: Site): Map<string, LText> {
  const out = new Map<string, LText>();
  const visit = (v: unknown, path: string) => {
    if (isLText(v)) { out.set(path, v); return; }
    if (Array.isArray(v)) v.forEach((x, i) => visit(x, `${path}.${i}`));
    else if (isObj(v)) for (const [k, x] of Object.entries(v)) visit(x, path ? `${path}.${k}` : k);
  };
  const { meta: _meta, theme: _theme, assets: _assets, ...rest } = site;
  visit(rest, '');
  return out;
}

/** Plain text only: no control characters (line breaks kept), trimmed, length-limited. */
export function cleanText(s: string): string {
  // eslint-disable-next-line no-control-regex
  return s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim().slice(0, MAX_PATCH_TEXT);
}

const inScope = (path: string, scope: PatchScope) =>
  (!scope.prefixes?.length || scope.prefixes.some((p) => path === p || path.startsWith(p + '.'))) && (!scope.only || scope.only.test(path));

/**
 * Text changes from `before` to `after` in the scope's language and paths. A text that is new in `after` counts only
 * as the missing alt of an image that exists in `before`.
 */
export function textPatches(before: Site, after: Site, scope: PatchScope): TextPatch[] {
  const old = texts(before);
  const out: TextPatch[] = [];
  for (const [path, lt] of texts(after)) {
    if (!inScope(path, scope)) continue;
    const next = typeof lt[scope.locale] === 'string' ? cleanText(lt[scope.locale]!) : '';
    const prev = old.get(path);
    if (!prev) {
      // A text that did not exist is accepted only as a missing alt of an existing image; never a new field.
      const parent = path.slice(0, path.lastIndexOf('.'));
      if (!path.endsWith('.alt') || getPath(before, path) !== undefined || !isObj(getPath(before, parent))) continue;
    }
    const was = prev?.[scope.locale] ?? '';
    if (next && next !== was) out.push({ path, locale: scope.locale, before: was, after: next });
  }
  return out;
}

/** Apply patches to the ORIGINAL site: one localized text each, nothing else. */
export function applyPatches(site: Site, patches: TextPatch[]): Site {
  let s = site;
  for (const p of patches) {
    if (!LOCALE.test(p.locale)) continue;
    const cur = getPath(s, p.path);
    if (cur !== undefined && !isLText(cur)) continue; // never overwrite a non-text value
    s = setPath(s, p.path, { ...(isLText(cur) ? cur : {}), [p.locale]: cleanText(p.after) });
  }
  return s;
}

/** Where a section's texts live in the site (pages.i.sections.j.props or layout.header|footer.props). */
export function sectionPrefix(site: Site, sectionId: string): string | null {
  for (const part of ['header', 'footer'] as const) if (site.layout[part]?.id === sectionId) return `layout.${part}.props`;
  for (const [i, page] of site.pages.entries()) {
    const j = page.sections.findIndex((s) => s.id === sectionId);
    if (j >= 0) return `pages.${i}.sections.${j}.props`;
  }
  return null;
}

/** A readable label for a patch path: page/section and field. */
export function patchLabel(site: Site, path: string): string {
  const m = /^pages\.(\d+)\.(?:sections\.(\d+)\.props\.)?(.+)$/.exec(path);
  if (m) {
    const page = site.pages[Number(m[1])];
    const where = page ? `/${page.slug}` : '';
    const section = m[2] !== undefined ? page?.sections[Number(m[2])]?.type : undefined;
    return [where, section, m[3]].filter(Boolean).join(' · ');
  }
  return path.replace(/^layout\.(header|footer)\.props\./, '$1 · ');
}

const LINKISH = /\b(?:https?:\/\/|www\.)[^\s"'<>]+|\b[\w.+-]+@[\w-]+(?:\.[\w-]+)+|\b[a-z0-9-]+\.(?:com|net|org|io|ru|xyz|top|app|link|info|biz|online|site|shop|ly|me|co)\b(?:\/[^\s"'<>]*)?|<\s*\/?\s*[a-z][^>]*>|javascript:/gi;

/**
 * Stage 6.3 — what a patch adds that a text-only rewrite should not: links, email addresses, domains or markup that the
 * text did not have before. Such a patch is the typical result of an injected instruction; the review leaves it unticked.
 */
export function patchWarnings(p: TextPatch): string[] {
  const had = new Set((p.before.match(LINKISH) ?? []).map((x) => x.toLowerCase()));
  return [...new Set((p.after.match(LINKISH) ?? []).filter((x) => !had.has(x.toLowerCase())))];
}
