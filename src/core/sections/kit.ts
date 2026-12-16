/**
 * Shared building blocks for section renderers. Every Tailwind class here is a literal string so
 * the export CSS build (scripts/build-export-css.mjs) can find it by scanning this folder.
 */
import type { Collection, CollectionItem, Image, Link, LText, Section } from '../schema';
import { t } from '../schema';
import { pagePath, type RenderCtx } from '../render/context';
import { cx, h, raw, type AttrValue, type VElement, type VNode } from '../render/vnode';

// ---------- prop readers (props are untyped JSON; renderers must never throw) ----------

export const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

export function asL(v: unknown): LText | undefined {
  if (typeof v === 'string') return { und: v };
  if (!isObj(v)) return undefined;
  const out: LText = {};
  for (const [k, val] of Object.entries(v)) if (typeof val === 'string') out[k] = val;
  return out;
}

export function asArr(v: unknown): Record<string, unknown>[] {
  return Array.isArray(v) ? v.filter(isObj) : [];
}

export function asImg(v: unknown): Image | undefined {
  if (!isObj(v) || typeof v.src !== 'string' || !v.src) return undefined;
  return {
    src: v.src,
    alt: asL(v.alt) ?? {},
    width: typeof v.width === 'number' ? v.width : 1600,
    height: typeof v.height === 'number' ? v.height : 900,
    priority: v.priority === true,
  };
}

export function asLink(v: unknown): Link | undefined {
  if (!isObj(v) || typeof v.href !== 'string') return undefined;
  const label = asL(v.label);
  if (!label) return undefined;
  return { label, href: v.href, external: v.external === true };
}

export const has = (ctx: RenderCtx, v: unknown) => !!ctx.str(asL(v));

// ---------- token class maps ----------

export const BG: Record<Section['style']['background'], string> = {
  background: 'bg-background text-text',
  surface: 'bg-surface text-text',
  primary: 'bg-primary text-on-primary',
  secondary: 'bg-secondary text-on-secondary',
  dark: 'bg-dark text-on-dark',
};

export const PY: Record<Section['style']['paddingY'], string> = {
  none: 'py-0',
  sm: 'py-(--wb-space-sm)',
  md: 'py-(--wb-space-md)',
  lg: 'py-(--wb-space-lg)',
  xl: 'py-(--wb-space-xl)',
};

/** Mobile-first grids: phones never get more than 2 columns (Design Guardrails). */
export const GRID: Record<number, string> = {
  1: 'grid grid-cols-1 gap-6',
  2: 'grid grid-cols-1 gap-6 md:grid-cols-2',
  3: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4',
  5: 'grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5',
  6: 'grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6',
};

const isDarkHex = (hex: string): boolean => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b! < 0.32;
};

export const hasCustomBg = (s: Section): boolean => Boolean(s.style.bgImage?.src || s.style.bgGradient || s.style.bgColor);

export const isDarkBg = (s: Section): boolean => {
  if (s.style.bgImage?.src) return true;
  if (s.style.bgGradient) return isDarkHex(s.style.bgGradient.from) || isDarkHex(s.style.bgGradient.to);
  if (s.style.bgColor) return isDarkHex(s.style.bgColor);
  return s.style.background === 'primary' || s.style.background === 'secondary' || s.style.background === 'dark';
};

export function sectionBgStyle(s: Section, ctx: RenderCtx): string | undefined {
  if (!hasCustomBg(s)) return undefined;
  const fg = isDarkBg(s) ? '#ffffff' : '#111111';
  if (s.style.bgImage?.src) {
    const resolved = ctx.asset(s.style.bgImage.src);
    if (/^\s*javascript:/i.test(resolved)) return undefined;
    const safeUrl = resolved.replace(/["\\\r\n)]/g, encodeURIComponent);
    const ov = Math.max(0, Math.min(0.85, s.style.bgImage.overlay ?? 0.45));
    const fx = s.style.bgImage.focus ? `${s.style.bgImage.focus.x}% ${s.style.bgImage.focus.y}%` : 'center';
    return `background:linear-gradient(rgba(0,0,0,${ov}),rgba(0,0,0,${ov})),url("${safeUrl}") ${fx}/cover no-repeat;color:${fg}`;
  }
  if (s.style.bgGradient) {
    const { from, to, angle = 135 } = s.style.bgGradient;
    return `background:linear-gradient(${angle}deg,${from},${to});color:${fg}`;
  }
  if (s.style.bgColor) {
    return `background-color:${s.style.bgColor};color:${fg}`;
  }
  return undefined;
}

export const mutedCls = (s: Section) => (isDarkBg(s) ? 'opacity-90' : 'text-muted');
export const cardCls = (s: Section) =>
  isDarkBg(s)
    ? 'rounded-(--wb-radius) bg-white/10 p-6 ring-1 ring-white/15'
    : s.style.background === 'surface'
      ? 'rounded-(--wb-radius) bg-background p-6 shadow-sm ring-1 ring-black/5'
      : 'rounded-(--wb-radius) bg-surface p-6 ring-1 ring-black/5';

export const CONTAINER = 'mx-auto w-full max-w-(--wb-container) px-5 sm:px-8';

// ---------- structural helpers ----------

export function shell(s: Section, ctx: RenderCtx, children: VNode, opts: { tag?: string; className?: string; label?: AttrValue } = {}): VElement {
  const data = Object.fromEntries(Object.entries(s.attrs.data ?? {}).map(([k, v]) => [`data-${k}`, v]));
  const bgStyle = sectionBgStyle(s, ctx);
  return h(
    opts.tag ?? 'section',
    {
      id: s.attrs.id || undefined,
      class: cx('wb-section', BG[s.style.background], PY[s.style.paddingY], opts.className, s.attrs.className),
      style: bgStyle,
      'aria-label': opts.label,
      'data-wb-section': ctx.editable ? s.id : undefined,
      ...data,
      'data-wb-pad-phone': s.style.responsive?.phone?.paddingY,
      'data-wb-pad-tablet': s.style.responsive?.tablet?.paddingY,
      'data-wb-hide-phone': s.style.responsive?.phone?.hidden || undefined,
      'data-wb-hide-tablet': s.style.responsive?.tablet?.hidden || undefined,
      'data-wb-entrance': !ctx.editable ? s.style.entrance : undefined,
    },
    h('div', { class: CONTAINER }, children),
  );
}

export function headingLevel(s: Section, ctx: RenderCtx, preferH1 = false): 1 | 2 | 3 {
  let lvl = s.style.headingLevel ?? (preferH1 ? 1 : 2);
  if (lvl === 1 && ctx.h1Used) lvl = 2;
  if (lvl === 1) ctx.h1Used = true;
  return lvl;
}

const HEADING_CLS: Record<1 | 2 | 3, string> = {
  1: 'font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl lg:text-6xl',
  2: 'font-heading text-3xl font-bold leading-tight tracking-tight text-balance sm:text-4xl',
  3: 'font-heading text-2xl font-semibold leading-snug text-balance',
};

export function heading(s: Section, ctx: RenderCtx, path = 'heading', opts: { preferH1?: boolean; className?: string } = {}): VNode {
  const v = asL(s.props[path]);
  if (!ctx.str(v)) return null;
  const lvl = headingLevel(s, ctx, opts.preferH1);
  return h(`h${lvl}`, { class: cx(HEADING_CLS[lvl], opts.className), ...ctx.field(s, path) }, ctx.text(s, path, v));
}

export function para(s: Section, ctx: RenderCtx, path: string, className: string): VNode {
  const v = asL(s.props[path]);
  if (!ctx.str(v)) return null;
  return h('p', { class: className, ...ctx.field(s, path) }, ctx.text(s, path, v));
}

/** Plain text with blank-line paragraphs — user content is never injected as HTML. */
export function paragraphs(s: Section, ctx: RenderCtx, path: string, className: string): VNode {
  const v = asL(s.props[path]);
  const text = ctx.str(v);
  if (!text) return null;
  if (ctx.target === 'php') return h('div', { class: className, ...ctx.field(s, path) }, raw(`<?= wb_paras(wb_t_raw(${phpQuote(`${ctx.page.id}.${s.id}.${path}.${ctx.locale}`)}, ${phpQuote(text)})) ?>`));
  return h('div', { class: className, ...ctx.field(s, path) }, text.split(/\n{2,}/).map((p) => h('p', null, p)));
}

const phpQuote = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

export function sectionIntro(s: Section, ctx: RenderCtx, extra: { eyebrow?: boolean } = {}): VNode {
  const center = s.style.align === 'center';
  const head = heading(s, ctx);
  const intro = para(s, ctx, 'intro', cx('mt-4 text-lg leading-relaxed', mutedCls(s)));
  const eyebrow = extra.eyebrow ? para(s, ctx, 'eyebrow', 'mb-3 text-sm font-semibold uppercase tracking-widest text-accent') : null;
  if (!head && !intro && !eyebrow) return null;
  return h('div', { class: cx('mb-10 max-w-3xl', center && 'mx-auto text-center') }, eyebrow, head, intro);
}

export function button(s: Section, ctx: RenderCtx, path: string, variant: 'primary' | 'secondary' = 'primary'): VNode {
  const link = asLink(s.props[path]);
  if (!link || !ctx.str(link.label)) return null;
  const onDark = isDarkBg(s);
  const cls =
    variant === 'primary'
      ? onDark
        ? 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) bg-background px-6 py-3 font-semibold text-text shadow-sm transition hover:opacity-90'
        : 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110'
      : onDark
        ? 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) px-6 py-3 font-semibold ring-1 ring-current transition hover:bg-white/10'
        : 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-button-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary transition hover:bg-primary/5';
  return h(
    'a',
    { class: cls, href: ctx.href(link.href), ...downloadAttrs(link.href), ...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {}), ...ctx.field(s, `${path}.label`) },
    ctx.text(s, `${path}.label`, link.label),
  );
}

export function image(ctx: RenderCtx, s: Section, img: Image | undefined, path: string, className: string, sizes = '(min-width: 1024px) 50vw, 100vw'): VNode {
  if (!img) return null;
  return h('img', {
    class: className,
    src: ctx.asset(img.src),
    alt: ctx.attr(s, `${path}.alt`, img.alt),
    width: img.width,
    height: img.height,
    loading: img.priority ? 'eager' : 'lazy',
    decoding: img.priority ? 'sync' : 'async',
    fetchpriority: img.priority ? 'high' : undefined,
    sizes,
    ...ctx.field(s, `${path}.alt`),
  });
}

// ---------- icons (inline SVG, stroke = currentColor) ----------

export const ICONS: Record<string, string> = {
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.8 2.8M14.9 14.9l2.8 2.8M6.3 17.7l2.8-2.8M14.9 9.1l2.8-2.8',
  shield: 'M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3zM9 12l2 2 4-4',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z',
  truck: 'M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 100-4 2 2 0 000 4zM18 19a2 2 0 100-4 2 2 0 000 4z',
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7l1-8z',
  leaf: 'M5 21c0-9 5-15 15-16-1 10-7 15-15 16zM5 21l7-7',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  users: 'M16 20v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 10a4 4 0 100-8 4 4 0 000 8zM22 20v-2a4 4 0 00-3-3.9M16 2.1a4 4 0 010 7.8',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9L12 3z',
  check: 'M20 6L9 17l-5-5',
  heart: 'M12 21s-8-5.3-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.7-8 11-8 11z',
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  cpu: 'M7 7h10v10H7zM10 2v3M14 2v3M10 19v3M14 19v3M2 10h3M2 14h3M19 10h3M19 14h3',
  box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 005 5L15 12l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  pin: 'M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12zM12 11a2 2 0 100-4 2 2 0 000 4z',
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 018 0v4',
  ship: 'M3 17l2 4h14l2-4M5 17V9h14v8M9 9V5h6v4M12 5V2',
  factory: 'M2 21V9l6 4V9l6 4V5h8v16zM6 17h2M11 17h2M16 17h2',
  medical: 'M10 3h4v7h7v4h-7v7h-4v-7H3v-4h7z',
  utensils: 'M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10',
  key: 'M14 10a4 4 0 11-8 0 4 4 0 018 0zM13 12l8 8M18 17l2-2',
  cart: 'M3 4h2l2.4 11h11L21 7H6M10 20a1 1 0 100-2 1 1 0 000 2zM18 20a1 1 0 100-2 1 1 0 000 2z',
};

export function icon(name: unknown, className = 'h-6 w-6'): VNode {
  const d = ICONS[typeof name === 'string' ? name : ''] ?? ICONS.spark!;
  return h(
    'svg',
    { class: className, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': 1.8, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' },
    h('path', { d }),
  );
}

// ---------- collections (static loop or PHP loop) ----------

export interface ItemAccess {
  text(field: string): VNode;
  attr(field: string): AttrValue;
  href: AttrValue;
  image(field: string, className: string): VNode;
  has(field: string): boolean;
}

export function collectionItemPath(ctx: RenderCtx, col: Collection, item: CollectionItem): string {
  return pagePath(ctx.site, `${col.id}/${item.slug}`, ctx.locale, ctx.target);
}

export function collectionLoop(ctx: RenderCtx, col: Collection | undefined, limit: number, card: (it: ItemAccess) => VNode): VNode {
  if (!col) return null;
  if (ctx.target === 'php') {
    const e = (f: string) => `wb_e($it['${f}'] ?? '')`;
    const acc: ItemAccess = {
      text: (f) => raw(`<?= ${e(f)} ?>`),
      attr: (f) => raw(`<?= ${e(f)} ?>`),
      href: raw(`<?= wb_e($it['_url']) ?>`),
      image: (f, className) =>
        raw(`<?php if (!empty($it['${f}'])): ?><img class="${className}" src="<?= wb_e($it['${f}']['src'] ?? '') ?>" alt="<?= wb_e($it['${f}']['alt'] ?? ($it['title'] ?? '')) ?>" width="<?= (int)($it['${f}']['width'] ?? 1200) ?>" height="<?= (int)($it['${f}']['height'] ?? 800) ?>" loading="lazy" decoding="async"><?php endif; ?>`),
      has: () => true,
    };
    return [raw(`<?php foreach (wb_items('${col.id}', ${Math.max(0, Math.floor(limit))}) as $it): ?>`), card(acc), raw('<?php endforeach; ?>')];
  }
  const items = col.items
    .filter((i) => !i.draft)
    .sort((a, b) => (b.publishedAt ?? '').localeCompare(a.publishedAt ?? ''))
    .slice(0, limit > 0 ? limit : undefined);
  return items.map((item) => {
    const val = (f: string): string => {
      const v = item.data[f];
      if (typeof v === 'string' || typeof v === 'number') return String(v);
      if (isObj(v) && !('src' in v)) return t(asL(v), ctx.locale, ctx.site.meta.defaultLocale);
      return '';
    };
    const acc: ItemAccess = {
      text: (f) => (f === 'publishedAt' ? (item.publishedAt ?? '').slice(0, 10) : val(f)),
      attr: (f) => val(f),
      href: collectionItemPath(ctx, col, item), // already locale-prefixed — do not pass through ctx.href again
      image: (f, className) => {
        const img = asImg(item.data[f]);
        if (!img) return null;
        return h('img', { class: className, src: ctx.asset(img.src), alt: t(img.alt, ctx.locale, ctx.site.meta.defaultLocale) || val('title'), width: img.width, height: img.height, loading: 'lazy', decoding: 'async' });
      },
      has: (f) => (f === 'publishedAt' ? !!item.publishedAt : !!val(f) || !!asImg(item.data[f])),
    };
    return card(acc);
  });
}

export function downloadAttrs(href: string): { download?: string } {
  return /^\/assets\/[\w./-]+\.(?:csv|vcf)$/i.test(href) ? { download: href.slice(href.lastIndexOf('/') + 1) } : {};
}
