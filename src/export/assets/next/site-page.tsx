import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getSite } from '@/lib/content';
import { jsonLd } from '@/lib/core/sections/library';
import { pageMeta, renderPage } from '@/lib/core/render/page';
import { pagePath, absoluteUrl } from '@/lib/core/render/context';
import { toReact } from '@/lib/react';
import { allRoutes, resolveRoute } from '@/lib/route';

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = true;
// %%WB_RENDER_MODE%%

export async function generateStaticParams() {
  return allRoutes(await getSite());
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const site = await getSite();
  const r = resolveRoute(site, (await params).slug);
  if (!r) return {};
  const m = pageMeta(site, r.page, r.locale, 'next');
  const languages = site.meta.baseUrl && site.meta.locales.length > 1
    ? { ...Object.fromEntries(site.meta.locales.map((l) => [l, absoluteUrl(site, pagePath(site, r.page.slug, l, 'next'))])), 'x-default': absoluteUrl(site, pagePath(site, r.page.slug, site.meta.defaultLocale, 'next')) }
    : undefined;
  return {
    metadataBase: site.meta.baseUrl ? new URL(site.meta.baseUrl) : undefined,
    title: m.title,
    description: m.description || undefined,
    alternates: { canonical: m.canonical || undefined, languages },
    robots: m.noindex ? { index: false, follow: false } : undefined,
    openGraph: { type: r.detail?.collection.kind === 'posts' ? 'article' : 'website', title: m.title, description: m.description || undefined, url: m.canonical || undefined, siteName: site.meta.name, locale: r.locale, images: m.ogImage ? [m.ogImage] : undefined },
    twitter: { card: m.ogImage ? 'summary_large_image' : 'summary', site: site.seo.twitter || undefined },
    icons: { icon: '/favicon.svg' },
    manifest: '/manifest.webmanifest',
    other: { 'theme-color': site.theme.colors.primary },
  };
}

export default async function Page({ params }: Props) {
  const site = await getSite();
  const r = resolveRoute(site, (await params).slug);
  if (!r) notFound();
  const out = renderPage(site, r.page, { target: 'next', locale: r.locale }, r.detail);
  return (
    <>
      {out.jsonLd.map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(ld) }} />)}
      {toReact(out.body)}
    </>
  );
}
