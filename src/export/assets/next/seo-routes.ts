// sitemap.ts and robots.ts share this file in the export (split by the exporter).
import type { MetadataRoute } from 'next';
import { getSite } from '@/lib/content';
import { detailPages } from '@/lib/core/render/page';
import { pagePath } from '@/lib/core/render/context';

export async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = await getSite();
  const base = site.meta.baseUrl;
  const entries = [...site.pages.filter((p) => !p.noindex).map((p) => ({ slug: p.slug, prio: p.slug ? 0.8 : 1 })), ...detailPages(site).map((d) => ({ slug: d.page.slug, prio: 0.6 }))];
  return site.meta.locales.flatMap((locale) => entries.map((e) => ({
    url: base + pagePath(site, e.slug, locale, 'next'),
    lastModified: site.meta.updatedAt,
    priority: e.prio,
    alternates: site.meta.locales.length > 1 ? { languages: Object.fromEntries(site.meta.locales.map((l) => [l, base + pagePath(site, e.slug, l, 'next')])) } : undefined,
  })));
}

export async function robots(): Promise<MetadataRoute.Robots> {
  const site = await getSite();
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/admin/', '/api/'] }], sitemap: site.meta.baseUrl ? `${site.meta.baseUrl}/sitemap.xml` : undefined };
}
