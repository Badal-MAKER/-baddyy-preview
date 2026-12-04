/**
 * Minimal virtual DOM shared by every output: HTML preview/export, PHP export and the React
 * adapter shipped inside the Next.js export. Pure data — no DOM, no React.
 */
export interface VRaw { raw: string }
export type AttrValue = string | number | boolean | null | undefined | VRaw;
export interface VElement { t: string; a: Record<string, AttrValue>; c: VNode[] }
export type VNode = string | number | null | undefined | false | VElement | VRaw | VNode[];

export function h(t: string, a: Record<string, AttrValue> | null = null, ...c: VNode[]): VElement {
  return { t, a: a ?? {}, c };
}

/** Trusted raw markup — used only for generated code (PHP tags, JSON-LD), never for user content. */
export const raw = (s: string): VRaw => ({ raw: s });

export const isRaw = (v: unknown): v is VRaw => typeof v === 'object' && v !== null && 'raw' in v && !('t' in v);
export const isElement = (v: unknown): v is VElement => typeof v === 'object' && v !== null && 't' in v;

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);

export function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

function attrs(a: Record<string, AttrValue>): string {
  let out = '';
  for (const [k, v] of Object.entries(a)) {
    if (v === null || v === undefined || v === false) continue;
    if (!/^[A-Za-z_:@][\w:.-]*$/.test(k)) continue; // drop unsafe attribute names
    if (/^on/i.test(k)) continue; // never emit inline event handlers
    if (v === true) { out += ` ${k}`; continue; }
    const val = isRaw(v) ? v.raw : escapeHtml(String(v));
    out += ` ${k}="${val}"`;
  }
  return out;
}

export function toHtml(node: VNode): string {
  if (node === null || node === undefined || node === false) return '';
  if (typeof node === 'string') return escapeHtml(node);
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(toHtml).join('');
  if (isRaw(node)) return node.raw;
  const open = `<${node.t}${attrs(node.a)}>`;
  if (VOID.has(node.t)) return open;
  return open + node.c.map(toHtml).join('') + `</${node.t}>`;
}

/** Walk every element (used by tests and the section linter). */
export function walk(node: VNode, fn: (el: VElement) => void): void {
  if (Array.isArray(node)) return node.forEach((n) => walk(n, fn));
  if (isElement(node)) { fn(node); node.c.forEach((n) => walk(n, fn)); }
}

/** Join class names, skipping falsy parts. */
export const cx = (...parts: (string | false | null | undefined)[]): string => parts.filter(Boolean).join(' ');
