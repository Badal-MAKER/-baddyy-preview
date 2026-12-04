import { detailPages, type DetailPage } from './core/render/page';
import type { Page, Site } from './core/schema';

export interface Resolved { locale: string; page: Page; detail?: DetailPage }

/** URL segments → page (default locale at the root, others under /<locale>/). */
export function resolveRoute(site: Site, slug: string[] = []): Resolved | null {
  let segs = slug.map((s) => decodeURIComponent(s));
  let locale = site.meta.defaultLocale;
  if (segs[0] && segs[0] !== locale && site.meta.locales.includes(segs[0])) { locale = segs[0]; segs = segs.slice(1); }
  const path = segs.join('/');
  const page = site.pages.find((p) => p.slug === path);
  if (page) return { locale, page };
  const detail = detailPages(site).find((d) => d.page.slug === path);
  return detail ? { locale, page: detail.page, detail } : null;
}

export function allRoutes(site: Site): { slug: string[] }[] {
  const out: { slug: string[] }[] = [];
  const paths = [...site.pages.map((p) => p.slug), ...detailPages(site).map((d) => d.page.slug)];
  for (const locale of site.meta.locales) {
    const prefix = locale === site.meta.defaultLocale ? [] : [locale];
    for (const p of paths) out.push({ slug: [...prefix, ...p.split('/').filter(Boolean)] });
  }
  return out;
}
