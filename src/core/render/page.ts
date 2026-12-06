/** Full-page rendering: <head> metadata, JSON-LD, body layout and collection detail pages. */
import { applyPhotoFraming, photoFraming } from './photo-fit';
import { artSvg, isBuiltinArt, svgDataUri } from '../art';
import type { Collection, CollectionItem, LText, Page, Section, Site } from '../schema';
import { t } from '../schema';
import { slugify } from '../ids';
import { asImg, asL, asLink, CONTAINER } from '../sections/kit';
import { jsonLd, renderSection } from '../sections/library';
import { absoluteUrl, createCtx, pagePath, type RenderCtx, type RenderOptions } from './context';
import { h, raw, toHtml, type VNode } from './vnode';

export interface PageMeta {
  title: string;
  description: string;
  path: string;
  canonical: string;
  noindex: boolean;
  alternates: { locale: string; href: string }[];
  ogImage: string;
  lcpImage?: { src: string; width: number; height: number };
}

/** A collection item rendered as a page (/news/<slug>/). */
export interface DetailPage { kind: 'detail'; collection: Collection; item: CollectionItem; page: Page }

export function detailPages(site: Site): DetailPage[] {
  return site.collections
    .filter((c) => c.kind !== 'generic')
    .flatMap((c) => c.items.filter((i) => !i.draft).map((item) => {
      const title = asL(item.data.title) ?? { [site.meta.defaultLocale]: item.slug };
      // Meta description: the summary, extended with the start of the body when it is too short for Google.
      const summary = asL(item.data.summary) ?? {};
      const body = asL(item.data.body) ?? {};
      const description: LText = {};
      for (const l of site.meta.locales) {
        const sum = t(summary, l, site.meta.defaultLocale);
        const extra = t(body, l, site.meta.defaultLocale).replace(/##\s*/g, '').replace(/\s+/g, ' ').trim();
        let d = sum;
        if (d.length < 110 && extra && !extra.startsWith(sum)) d = `${sum.replace(/[.\s]+$/, '')}. ${extra}`;
        const ctxLabel = `${t(c.label, l, site.meta.defaultLocale)} — ${site.meta.name}`;
        if (d.length < 70 && !d.includes(site.meta.name)) d = `${t(title, l, site.meta.defaultLocale)}: ${d.replace(/[.\s]+$/, '')}. ${ctxLabel}.`;
        description[l] = d.length > 158 ? `${d.slice(0, 155).replace(/\s+\S*$/, '')}…` : d;
      }
      const page: Page = { id: `${c.id}-${item.slug}`, slug: `${c.id}/${item.slug}`, title, description, noindex: false, sections: [] };
      return { kind: 'detail' as const, collection: c, item, page };
    }));
}

const loc = (v: LText | undefined, site: Site, locale: string) => t(v, locale, site.meta.defaultLocale);

/** Short titles get the brand appended (Google shows 50–60 characters; very short titles are rewritten). */
export function seoTitle(site: Site, raw: string): string {
  const title = raw.trim() || site.meta.name;
  if (title.length >= 30 || title.includes(site.meta.name)) return title;
  const branded = `${title} — ${site.meta.name}`;
  return branded.length <= 60 ? branded : title;
}

export function pageMeta(site: Site, page: Page, locale: string, target: RenderOptions['target']): PageMeta {
  const path = pagePath(site, page.slug, locale, target);
  const title = seoTitle(site, loc(page.title, site, locale));
  const description = loc(page.description, site, locale);
  const hero = page.sections.find((s) => s.type === 'hero' && !s.hidden);
  const heroImg = hero ? asImg(hero.props.image) : undefined;
  return {
    title,
    description,
    path,
    // noindex pages (e.g. 404) get no canonical / hreflang — they must not point search engines at themselves.
    canonical: site.meta.baseUrl && !page.noindex ? absoluteUrl(site, pagePath(site, page.slug, locale, target)) : '',
    noindex: page.noindex,
    alternates: site.meta.locales.length > 1 && site.meta.baseUrl && !page.noindex ? site.meta.locales.map((l) => ({ locale: l, href: absoluteUrl(site, pagePath(site, page.slug, l, target)) })) : [],
    ogImage: site.seo.ogImage ? (site.seo.ogImage.startsWith('http') ? site.seo.ogImage : absoluteUrl(site, site.seo.ogImage)) : '',
    lcpImage: heroImg && (hero!.props.image as { priority?: unknown }).priority !== false ? { src: heroImg.src, width: heroImg.width, height: heroImg.height } : undefined,
  };
}

export function structuredData(site: Site, page: Page, locale: string, target: RenderOptions['target'], detail?: DetailPage): Record<string, unknown>[] {
  const org = site.seo.organization;
  const base = site.meta.baseUrl;
  const out: Record<string, unknown>[] = [];
  const orgLd: Record<string, unknown> = { '@context': 'https://schema.org', '@type': org.type, name: org.name || site.meta.name };
  if (base) orgLd.url = base + '/';
  if (org.logo) orgLd.logo = org.logo.startsWith('http') ? org.logo : base + org.logo;
  if (org.email) orgLd.email = org.email;
  if (org.phone) orgLd.telephone = org.phone;
  if (org.address) orgLd.address = { '@type': 'PostalAddress', streetAddress: org.address };
  if (org.sameAs.length) orgLd.sameAs = org.sameAs;
  if (!page.slug) {
    out.push(orgLd);
    const ws: Record<string, unknown> = { '@context': 'https://schema.org', '@type': 'WebSite', name: site.meta.name, inLanguage: locale };
    if (base) ws.url = base + '/';
    out.push(ws);
  } else if (base) {
    const crumbs = [{ name: loc(site.pages.find((p) => !p.slug)?.title, site, locale) || site.meta.name, path: pagePath(site, '', locale, target) }];
    if (detail) {
      const listing = site.pages.find((p) => p.slug === detail.collection.id);
      crumbs.push({ name: loc(listing?.title ?? detail.collection.label, site, locale), path: pagePath(site, detail.collection.id, locale, target) });
    }
    crumbs.push({ name: loc(page.title, site, locale), path: pagePath(site, page.slug, locale, target) });
    out.push({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: base + c.path })) });
  }
  if (detail) {
    const d = detail.item.data;
    const img = asImg(d.image);
    if (detail.collection.kind === 'posts') {
      out.push({ '@context': 'https://schema.org', '@type': 'Article', headline: loc(page.title, site, locale), datePublished: detail.item.publishedAt, ...(img && base ? { image: base + img.src } : {}), author: { '@type': 'Organization', name: org.name || site.meta.name } });
    } else {
      const price = typeof d.priceValue === 'number' ? d.priceValue : undefined;
      out.push({ '@context': 'https://schema.org', '@type': 'Product', name: loc(page.title, site, locale), description: loc(asL(d.summary), site, locale), ...(img && base ? { image: base + img.src } : {}), ...(price !== undefined ? { offers: { '@type': 'Offer', price, priceCurrency: typeof d.currency === 'string' ? d.currency : 'USD' } } : {}) });
    }
  }
  return out;
}

function detailBody(ctx: RenderCtx, d: DetailPage): VNode {
  const { site, locale } = ctx;
  const data = d.item.data;
  const img = asImg(data.image);
  const body = loc(asL(data.body), site, locale) || loc(asL(data.summary), site, locale);
  const listing = site.pages.find((p) => p.slug === d.collection.id);
  // Optional item action ("Request a price", "Order this set"): shown under the price and after the description.
  const cta = asLink(data.cta);
  ctx.h1Used = true;
  return h('article', { class: 'wb-section bg-background py-(--wb-space-lg) text-text' },
    h('div', { class: cx2(CONTAINER, 'max-w-3xl') },
      h('nav', { class: 'mb-6 text-sm text-muted', 'aria-label': 'Breadcrumb' },
        h('a', { class: 'hover:underline', href: pagePath(site, '', locale, ctx.target) }, loc(site.pages.find((p) => !p.slug)?.title, site, locale) || site.meta.name),
        ' / ',
        listing ? h('a', { class: 'hover:underline', href: pagePath(site, d.collection.id, locale, ctx.target) }, loc(listing.title, site, locale)) : loc(d.collection.label, site, locale)),
      d.collection.kind === 'posts' && d.item.publishedAt ? h('p', { class: 'text-sm font-semibold uppercase tracking-wider text-muted' }, h('time', { datetime: d.item.publishedAt }, d.item.publishedAt.slice(0, 10))) : null,
      d.collection.kind === 'products' && typeof data.category === 'string' ? h('p', { class: 'text-sm font-semibold uppercase tracking-wider text-accent' }, data.category) : null,
      h('h1', { class: 'mt-2 font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl' }, loc(d.page.title, site, locale)),
      img ? h('img', { class: 'mt-8 h-auto w-full rounded-(--wb-radius) object-cover', src: ctx.asset(img.src), alt: loc(img.alt, site, locale) || loc(d.page.title, site, locale), width: img.width, height: img.height, loading: 'eager', fetchpriority: 'high', decoding: 'sync' }) : null,
      d.collection.kind === 'products' && typeof data.price === 'string' ? h('p', { class: 'mt-6 text-2xl font-bold' }, data.price) : null,
      cta ? h('p', { class: 'mt-6' }, h('a', { class: 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110', href: ctx.href(cta.href) }, loc(cta.label, site, locale))) : null,
      articleBody(body, locale),
      cta ? h('p', { class: 'mt-8' }, h('a', { class: 'wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary transition hover:bg-primary/5', href: ctx.href(cta.href) }, loc(cta.label, site, locale))) : null,
      h('p', { class: 'mt-10' }, h('a', { class: 'inline-flex min-h-11 items-center font-semibold text-primary hover:underline', href: listing ? pagePath(site, d.collection.id, locale, ctx.target) : pagePath(site, '', locale, ctx.target) }, '← ', loc(listing?.title ?? d.collection.label, site, locale)))));
}

const cx2 = (...p: string[]) => p.join(' ');

/** Article body: blank line = paragraph, "## Title" = H2 with anchor; ≥ 2 headings add a table of contents. */
export function articleBody(body: string, locale: string): VNode {
  const blocks = body.split(/\n{2,}/).map((b) => b.trim()).filter(Boolean);
  const used = new Set<string>();
  const heads: { id: string; text: string }[] = [];
  const nodes = blocks.map((b) => {
    const m = /^##\s+(.+)$/.exec(b);
    if (!m) return h('p', null, b);
    const text = m[1]!.trim();
    let id = slugify(text) || 'section';
    for (let i = 2; used.has(id); i++) id = `${slugify(text)}-${i}`;
    used.add(id);
    heads.push({ id, text });
    return h('h2', { id, class: 'mt-10 scroll-mt-24 font-heading text-2xl font-semibold' }, text);
  });
  const toc = heads.length >= 2
    ? h('nav', { class: 'mt-8 rounded-(--wb-radius) bg-surface p-5', 'aria-label': locale === 'ru' ? 'Содержание' : 'Contents' },
        h('p', { class: 'text-sm font-semibold uppercase tracking-wider text-muted' }, locale === 'ru' ? 'Содержание' : 'Contents'),
        h('ol', { class: 'mt-3 list-decimal space-y-1 pl-5' }, heads.map((x) => h('li', null, h('a', { class: 'text-primary hover:underline', href: `#${x.id}` }, x.text)))))
    : null;
  return [toc, h('div', { class: 'mt-8 space-y-5 text-lg leading-relaxed' }, nodes)];
}

export interface RenderedPage { meta: PageMeta; body: VNode; jsonLd: Record<string, unknown>[]; ctx: RenderCtx }

/** Render a page body (header, main, footer) and collect its metadata. */
export function renderPage(site: Site, page: Page, opts: RenderOptions, detail?: DetailPage): RenderedPage {
  const ctx = createCtx(site, page, { ...opts, assetUrl: opts.assetUrl ?? defaultAssetUrl(site, opts.target) });
  const layoutSection = (s: Section | null) => (s ? renderSection(s, ctx) : null);
  const main = detail ? detailBody(ctx, detail) : page.sections.filter((s) => s.type !== 'header' && s.type !== 'footer').map((s) => renderSection(s, ctx));
  const body = [
    h('a', { class: 'wb-skip', href: '#main' }, site.meta.locales.length && ctx.locale === 'ru' ? 'Перейти к содержанию' : 'Skip to content'),
    layoutSection(site.layout.header),
    h('main', { id: 'main' }, main),
    layoutSection(site.layout.footer),
  ];
  applyPhotoFraming(body, photoFraming(site, ctx.asset));
  return { meta: pageMeta(site, page, ctx.locale, opts.target), body, jsonLd: structuredData(site, page, ctx.locale, opts.target, detail), ctx };
}

/** Preview resolves built-in art and uploaded assets to data: URIs; exports keep file paths. */
export function defaultAssetUrl(site: Site, target: RenderOptions['target']): (p: string) => string {
  if (target !== 'preview') return (p) => p;
  return (p) => {
    if (isBuiltinArt(p)) return svgDataUri(artSvg(p, site.theme)!);
    const a = site.assets.find((x) => x.path === p);
    return a ? `data:${a.mime};base64,${a.data}` : p;
  };
}

export interface DocumentOptions extends RenderOptions {
  cssHref?: string;
  inlineCss?: string;
  jsHref?: string;
  /** Extra raw head markup (generated code only). */
  headExtra?: string;
}

/** Complete HTML document for preview, static and PHP exports. */
export function renderDocument(site: Site, page: Page, opts: DocumentOptions, detail?: DetailPage): string {
  const r = renderPage(site, page, opts, detail);
  const m = r.meta;
  const head: VNode[] = [
    h('meta', { charset: 'utf-8' }),
    h('meta', { name: 'viewport', content: 'width=device-width, initial-scale=1' }),
    h('title', null, m.title),
    m.description ? h('meta', { name: 'description', content: m.description }) : null,
    m.noindex ? h('meta', { name: 'robots', content: 'noindex, nofollow' }) : null,
    m.canonical ? h('link', { rel: 'canonical', href: m.canonical }) : null,
    ...m.alternates.map((a) => h('link', { rel: 'alternate', hreflang: a.locale, href: a.href })),
    m.alternates.length ? h('link', { rel: 'alternate', hreflang: 'x-default', href: absoluteUrl(site, pagePath(site, page.slug, site.meta.defaultLocale, opts.target)) }) : null,
    h('meta', { property: 'og:type', content: detail?.collection.kind === 'posts' ? 'article' : 'website' }),
    h('meta', { property: 'og:title', content: m.title }),
    m.description ? h('meta', { property: 'og:description', content: m.description }) : null,
    m.canonical ? h('meta', { property: 'og:url', content: m.canonical }) : null,
    h('meta', { property: 'og:site_name', content: site.meta.name }),
    h('meta', { property: 'og:locale', content: r.ctx.locale }),
    m.ogImage ? h('meta', { property: 'og:image', content: m.ogImage }) : null,
    h('meta', { name: 'twitter:card', content: m.ogImage ? 'summary_large_image' : 'summary' }),
    site.seo.twitter ? h('meta', { name: 'twitter:site', content: site.seo.twitter }) : null,
    h('meta', { name: 'theme-color', content: site.theme.colors.primary }),
    opts.target !== 'preview' ? h('link', { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' }) : null,
    opts.target !== 'preview' ? h('link', { rel: 'manifest', href: '/manifest.webmanifest' }) : null,
    m.lcpImage && !detail ? h('link', { rel: 'preload', as: 'image', href: r.ctx.asset(m.lcpImage.src), fetchpriority: 'high' }) : null,
    opts.cssHref ? h('link', { rel: 'stylesheet', href: opts.cssHref }) : null,
    opts.inlineCss ? h('style', null, raw(opts.inlineCss)) : null,
    opts.jsHref ? h('script', { src: opts.jsHref, defer: true }) : null,
    ...r.jsonLd.map((ld) => h('script', { type: 'application/ld+json' }, raw(jsonLd(ld)))),
    opts.headExtra ? raw(opts.headExtra) : null,
  ];
  return `<!doctype html>\n<html lang="${r.ctx.locale}">\n<head>\n${head.map(toHtml).filter(Boolean).join('\n')}\n</head>\n<body class="bg-background font-body text-text antialiased">\n${toHtml(r.body)}\n</body>\n</html>\n`;
}

