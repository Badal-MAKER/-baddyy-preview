/**
 * Photo framing chosen in the editor (fit and focal point) applied to every output.
 *
 * Templates draw photos with their own markup, so the settings are not passed through each renderer:
 * after a page is rendered, every <img> whose src is a photo with `fit` or `focus` set gets an inline
 * object-fit / object-position. Preview, HTML, PHP and the Next.js export share this VNode tree.
 */
import type { Site } from '../schema';
import { isElement, type VNode } from './vnode';

type Framing = { fit?: unknown; focus?: unknown };

function styleOf(img: Framing): string {
  const out: string[] = [];
  if (img.fit === 'contain' || img.fit === 'cover') out.push(`object-fit:${img.fit}!important`);
  const f = img.focus as { x?: unknown; y?: unknown } | undefined;
  if (f && typeof f.x === 'number' && typeof f.y === 'number') out.push(`object-position:${Math.round(f.x)}% ${Math.round(f.y)}%!important`);
  return out.join(';');
}

function collect(value: unknown, asset: (p: string) => string, out: Map<string, string>, depth = 0): void {
  if (depth > 8 || value === null || typeof value !== 'object') return;
  if (Array.isArray(value)) { for (const v of value) collect(v, asset, out, depth + 1); return; }
  const o = value as Record<string, unknown>;
  if (typeof o.src === 'string' && (o.fit !== undefined || o.focus !== undefined)) {
    const style = styleOf(o);
    if (style) { try { out.set(asset(o.src), style); } catch { /* unknown asset: leave as is */ } }
  }
  for (const v of Object.values(o)) if (v && typeof v === 'object') collect(v, asset, out, depth + 1);
}

/** Map of rendered src → inline style for every framed photo in the site (sections and collections). */
export function photoFraming(site: Site, asset: (p: string) => string): Map<string, string> {
  const out = new Map<string, string>();
  collect(site.layout, asset, out);
  for (const p of site.pages) collect(p.sections, asset, out);
  for (const c of site.collections) for (const item of c.items) collect(item.data, asset, out);
  return out;
}

export function applyPhotoFraming(node: VNode, styles: Map<string, string>): void {
  if (!styles.size || !node) return;
  if (Array.isArray(node)) { for (const n of node) applyPhotoFraming(n, styles); return; }
  if (!isElement(node)) return;
  if (node.t === 'img' && typeof node.a.src === 'string') {
    const style = styles.get(node.a.src);
    if (style) node.a.style = typeof node.a.style === 'string' && node.a.style ? `${node.a.style};${style}` : style;
  }
  for (const c of node.c) applyPhotoFraming(c, styles);
}
