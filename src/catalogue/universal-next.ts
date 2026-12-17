/**
 * Universal Next.js App Router adapter for standalone-HTML & custom-renderer templates
 * (10 estates, 5 single-file shops, and vector-b2b).
 *
 * Pre-renders every route with `renderDocument(..., { target: 'next' })` into `content/pages/*.html`
 * and serves them from a strict TypeScript App Router Route Handler (`app/(site)/[[...slug]]/route.ts`),
 * keeping `/api/lead`, `/admin`, `/sitemap.xml`, `/robots.txt`, `/assets/*` and white-label intact.
 */
import { renderDocument, type Site } from '../core';
import {
  allPages, analyticsBody, analyticsHead, BADGE_HTML, injectAnalytics, notFoundPage, siteCss,
  type FileMap,
} from '../export/files';
import { ESTATE_IDS } from './estates/specs';
import { MAIN_PORT_IDS } from './main-port/specs';

export const UNIVERSAL_NEXT_IDS = new Set<string>([
  ...ESTATE_IDS,
  ...MAIN_PORT_IDS,
  'aether-peak',
  'archive-objects',
  'botanical-alchemy',
  'neo-labs',
  'vibe-cart',
  'vector-b2b',
  'crumb-field',
]);

function routeKey(path: string): string {
  const clean = path.replace(/^\/+|\/+$/g, '');
  return clean || 'index';
}

function withBadge(html: string, badge: boolean): string {
  return badge ? html.replace('</body>', `${BADGE_HTML}\n</body>`) : html;
}

function buildRouteHandler(keys: string[], dynamicMode: string): string {
  const params = keys.map((k) => (k === 'index' ? { slug: [] as string[] } : { slug: k.split('/') }));
  return `import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const dynamic = '${dynamicMode}';
export const dynamicParams = true;

const PAGES = new Set<string>(${JSON.stringify(keys)});
const PAGES_DIR = join(process.cwd(), 'content', 'pages');

export function generateStaticParams(): { slug: string[] }[] {
  return ${JSON.stringify(params)};
}

export async function GET(_req: Request, ctx: { params: Promise<{ slug?: string[] }> }): Promise<Response> {
  const { slug } = await ctx.params;
  const key = slug && slug.length > 0 ? slug.join('/') : 'index';
  if (!PAGES.has(key)) {
    const nf = await readFile(join(PAGES_DIR, '404.html'), 'utf8').catch(() => '<!doctype html><html><body><h1>404</h1></body></html>');
    return new Response(nf, { status: 404, headers: { 'content-type': 'text/html; charset=utf-8' } });
  }
  const html = await readFile(join(PAGES_DIR, key + '.html'), 'utf8');
  return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8' } });
}
`;
}

export function addUniversalTemplatesToNext(files: FileMap, site: Site): void {
  const id = site.meta.templateId;
  if (!id || !UNIVERSAL_NEXT_IDS.has(id)) return;

  const badge = String(files.get('lib/config.ts') ?? '').includes('"badge": true');
  const hasAdmin = files.has('app/(admin)/admin/page.tsx');
  const headExtra = analyticsHead(site);
  const bodyExtra = analyticsBody(site);

  files.set('public/assets/site.css', siteCss(site));

  const keys: string[] = [];
  for (const e of allPages(site, 'next')) {
    const key = routeKey(e.path);
    const html = renderDocument(site, e.page, { target: 'next', locale: e.locale, cssHref: '/assets/site.css', jsHref: '/site.js' }, e.detail);
    files.set(`content/pages/${key}.html`, injectAnalytics(withBadge(html, badge), headExtra, bodyExtra));
    if (!keys.includes(key)) keys.push(key);
  }
  const nf = renderDocument(site, notFoundPage(site), { target: 'next', cssHref: '/assets/site.css', jsHref: '/site.js' });
  files.set('content/pages/404.html', withBadge(nf, badge));

  // Replace the JSX catch-all page/layout with the App Router Route Handler serving the pre-rendered HTML documents.
  files.delete('app/(site)/[[...slug]]/page.tsx');
  files.delete('app/(site)/[[...slug]]/layout.tsx');
  files.delete('app/(site)/[[...slug]]/not-found.tsx');
  files.set('app/(site)/[[...slug]]/route.ts', buildRouteHandler(keys, hasAdmin ? 'force-dynamic' : 'force-static'));
}
