/** Shared export pieces: file map, assets, robots, sitemap, manifest, CSS bundle. */
import {
  artSvg, detailPages, isBuiltinArt, pageFile, pagePath, themeCss, type DetailPage, type Page, type RenderTarget, type Site,
} from '../core';
import { TAILWIND_CSS } from './generated/tailwind-css';
import { sectionBgCss } from './section-bg';
import SITE_JS from './assets/site.js?raw';
import TAILWIND_INPUT from './assets/tailwind.input.css.txt?raw';
import THIRD_PARTY_NOTICES from '../../THIRD_PARTY_NOTICES.txt?raw';

export type FileContent = string | Uint8Array;
export type FileMap = Map<string, FileContent>;

export type ExportTarget = 'html' | 'php' | 'next';

export interface ExportOptions {
  /** Show the "Built with Baddy site builder" badge (free plan). Decided by entitlements, never by the exporter. */
  badge: boolean;
  /** Include /admin (php / next). Decided by entitlements + site.admin.enabled. */
  admin: boolean;
  /** Admin white-label name (Studio). */
  adminBrand?: string;
  /** Studio white-label: no studio brand anywhere in the export (README line, site.json $schema, /admin falls back to the site name). */
  whiteLabel?: boolean;
  /** Random secret generator (injectable for tests). */
  random?: (bytes: number) => string;
}

/** Free-plan badge: plain text (no outbound link to a domain the site owner does not control). */
/** /admin header brand: the client's (Studio) or the studio default; white-label never falls back to the studio name. */
export const adminBrandOf = (site: { meta: { name: string } }, opts: ExportOptions): string =>
  opts.adminBrand || (opts.whiteLabel ? site.meta.name : 'Baddy site builder');

export const BADGE_HTML = '<span class="wb-badge">Built with Baddy site builder</span>';

export function randomHex(bytes: number): string {
  const b = new Uint8Array(bytes);
  globalThis.crypto.getRandomValues(b);
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
}

export function siteCss(site: Site, assetUrl?: (path: string) => string): string {
  return `${themeCss(site.theme)}${TAILWIND_CSS}\n${sectionBgCss(site, assetUrl)}`;
}

export { SITE_JS, TAILWIND_INPUT, TAILWIND_CSS, THIRD_PARTY_NOTICES };

export interface PageEntry { page: Page; locale: string; detail?: DetailPage; path: string }

/** Every URL of the site (all locales, pages and collection detail pages). */
export function allPages(site: Site, target: RenderTarget): PageEntry[] {
  const out: PageEntry[] = [];
  for (const locale of site.meta.locales) {
    for (const page of site.pages) out.push({ page, locale, path: pagePath(site, page.slug, locale, target) });
    for (const d of detailPages(site)) out.push({ page: d.page, locale, detail: d, path: pagePath(site, d.page.slug, locale, target) });
  }
  return out;
}

export function fileForEntry(site: Site, e: PageEntry, ext: 'html' | 'php'): string {
  return pageFile(site, e.page.slug, e.locale, ext);
}

/** Built-in art and uploaded assets actually referenced by the site. */
export function assetFiles(site: Site): FileMap {
  const files: FileMap = new Map();
  const json = JSON.stringify(site);
  const refs = new Set(json.match(/\/assets\/[\w./-]+/g) ?? []);
  for (const p of refs) {
    if (isBuiltinArt(p)) files.set(p.slice(1), artSvg(p, site.theme)!);
  }
  for (const a of site.assets) {
    const bin = atob(a.data);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    files.set(a.path.slice(1), bytes);
  }
  return files;
}

export function faviconSvg(site: Site): string {
  const c = site.theme.colors;
  const letter = (site.meta.name.trim()[0] ?? 'W').toUpperCase().replace(/[<>&"]/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="${c.primary}"/><text x="32" y="43" text-anchor="middle" font-family="system-ui,Segoe UI,Arial,sans-serif" font-size="34" font-weight="700" fill="#fff">${letter}</text></svg>`;
}

export function webManifest(site: Site): string {
  return JSON.stringify({
    name: site.meta.name,
    short_name: site.meta.name.slice(0, 12),
    start_url: '/',
    display: 'standalone',
    background_color: site.theme.colors.background,
    theme_color: site.theme.colors.primary,
    lang: site.meta.defaultLocale,
    icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }, null, 2);
}

export function robotsTxt(site: Site, opts: { admin: boolean; extraDisallow?: string[] }): string {
  const lines = ['User-agent: *', 'Allow: /'];
  const dis = new Set(['/admin', '/admin/', ...(opts.extraDisallow ?? [])]);
  // noindex pages are NOT disallowed: Google must be able to crawl them to see the noindex tag.
  for (const d of dis) lines.push(`Disallow: ${d}`);
  if (site.meta.baseUrl) lines.push('', `Sitemap: ${site.meta.baseUrl}/sitemap.xml`);
  return lines.join('\n') + '\n';
}

const xmlEsc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);

export function sitemapXml(site: Site, target: RenderTarget): string {
  const base = site.meta.baseUrl;
  const entries = allPages(site, target).filter((e) => !e.page.noindex);
  const byKey = new Map<string, PageEntry[]>();
  for (const e of entries) byKey.set(e.page.slug, [...(byKey.get(e.page.slug) ?? []), e]);
  const lastmod = site.meta.updatedAt.slice(0, 10);
  const urls = entries.map((e) => {
    const alts = site.meta.locales.length > 1 ? (byKey.get(e.page.slug) ?? []).map((a) => `    <xhtml:link rel="alternate" hreflang="${a.locale}" href="${xmlEsc(base + a.path)}"/>`).join('\n') + '\n' : '';
    const prio = e.page.slug === '' ? '1.0' : e.detail ? '0.6' : '0.8';
    return `  <url>\n    <loc>${xmlEsc(base + e.path)}</loc>\n${alts}    <lastmod>${lastmod}</lastmod>\n    <priority>${prio}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export function notFoundPage(site: Site): Page {
  const L = (en: string, ru: string) => Object.fromEntries(site.meta.locales.map((l) => [l, l === 'ru' ? ru : en]));
  return {
    id: 'pg_404', slug: '404', title: L('Page not found', 'Страница не найдена'), description: L('The page you are looking for does not exist.', 'Запрашиваемая страница не существует.'), noindex: true,
    sections: [{ id: 'sec_404', type: 'hero', variant: 'centered', props: { heading: L('Page not found', 'Страница не найдена'), subheading: L('The link may be outdated. Go to the home page or use the menu.', 'Возможно, ссылка устарела. Перейдите на главную или воспользуйтесь меню.'), primaryCta: { label: L('Home page', 'На главную'), href: '/' } }, style: { background: 'background', paddingY: 'xl', columns: 1, align: 'center' }, attrs: { className: '', data: {} }, hidden: false }],
  };
}

export function sanitizeFileName(name: string): string {
  return (name.normalize('NFKD').replace(/[^\w.-]+/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '') || 'site').slice(0, 60);
}

/** Static GA4 / GTM snippets (only when the user configured an id; off by default). */
export function analyticsHead(site: Site): string {
  const { gaId, gtmId } = site.integrations;
  let out = '';
  if (gtmId) out += `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');</script>\n`;
  if (gaId) out += `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});</script>\n`;
  return out;
}

export function analyticsBody(site: Site): string {
  const { gtmId } = site.integrations;
  return gtmId ? `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}" height="0" width="0" style="display:none;visibility:hidden" title="GTM"></iframe></noscript>` : '';
}

export function injectAnalytics(html: string, head: string, body: string): string {
  let out = head ? html.replace('</head>', `${head}</head>`) : html;
  if (body) out = out.replace(/<body([^>]*)>/, `<body$1>\n${body}`);
  return out;
}

export interface ExportResult {
  files: FileMap;
  /** Shown once to the user (e.g. the /admin setup token). Never stored in site.json. */
  secrets: { label: string; value: string }[];
  notes: string[];
}
