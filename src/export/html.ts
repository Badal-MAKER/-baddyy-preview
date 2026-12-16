/** Static export: HTML5 + precompiled Tailwind CSS + vanilla JS. Works on any static hosting. */
import { renderDocument, serializeSite, type Site } from '../core';
import {
  allPages, analyticsBody, analyticsHead, assetFiles, BADGE_HTML, injectAnalytics, faviconSvg, fileForEntry, notFoundPage, robotsTxt, SITE_JS, siteCss, THIRD_PARTY_NOTICES, sitemapXml, TAILWIND_INPUT, webManifest,
  type ExportOptions, type FileMap,
} from './files';

export function withBadge(html: string, badge: boolean): string {
  return badge ? html.replace('</body>', `${BADGE_HTML}\n</body>`) : html;
}

export function exportHtml(site: Site, opts: ExportOptions): FileMap {
  const files: FileMap = new Map();
  for (const e of allPages(site, 'html')) {
    let html = renderDocument(site, e.page, { target: 'html', locale: e.locale, cssHref: '/assets/site.css', jsHref: '/assets/site.js' }, e.detail);
    if (opts.badge) html = withProFormNote(html, e.locale);
    files.set(fileForEntry(site, e, 'html'), injectAnalytics(withBadge(html, opts.badge), analyticsHead(site), analyticsBody(site)));
  }
  files.set('404.html', withBadge(renderDocument(site, notFoundPage(site), { target: 'html', cssHref: '/assets/site.css', jsHref: '/assets/site.js' }), opts.badge));
  files.set('assets/site.css', siteCss(site));
  files.set('assets/site.js', SITE_JS);
  files.set('THIRD_PARTY_NOTICES.txt', THIRD_PARTY_NOTICES); // icon licences (Feather MIT / Lucide ISC) travel with every site
  for (const [k, v] of assetFiles(site)) files.set(k, v);
  files.set('favicon.svg', faviconSvg(site));
  files.set('manifest.webmanifest', webManifest(site));
  files.set('robots.txt', robotsTxt(site, { admin: false }));
  files.set('sitemap.xml', sitemapXml(site, 'html'));
  files.set('src/input.css', TAILWIND_INPUT.replace('@source "../../core";', '@source "../**/*.html";').replace('@source "./site.js";', '@source "../assets/site.js";'));
  files.set('src/site.json', serializeSite(site, { schema: !opts.whiteLabel }));
  files.set('package.json', JSON.stringify({ name: 'site', private: true, scripts: { 'build:css': 'tailwindcss -i src/input.css -o assets/site.tailwind.css --minify' }, devDependencies: { '@tailwindcss/cli': '^4.3.5', tailwindcss: '^4.3.5' } }, null, 2));
  files.set('README.md', `# ${site.meta.name}\n\n${opts.whiteLabel ? 'Static HTML5 + Tailwind CSS + JS.' : 'Exported by **Baddy site builder** (static HTML5 + Tailwind CSS + JS).'}\n\n- Upload everything except \`src/\`, \`package.json\` and this file to the web root (Netlify, Cloudflare Pages, GitHub Pages, any Apache/nginx hosting).\n- \`assets/site.css\` already contains the compiled Tailwind CSS and theme tokens — no CDN, no build step required.\n- Forms: set an endpoint in the editor (e.g. Formspree) or they open the visitor's mail app (mailto).\n- Rebuild CSS after manual edits: \`npm i && npm run build:css\` (the theme variables stay at the top of site.css).\n`);
  files.set('.htaccess', HTACCESS_STATIC);
  return files;
}

export const HTACCESS_STATIC = `# Apache hardening for static sites
Options -Indexes
ErrorDocument 404 /404.html
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  Header always set Permissions-Policy "camera=(), microphone=(), geolocation=()"
  <FilesMatch "\\.(css|js|svg|png|jpe?g|webp|avif|woff2)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>
<FilesMatch "^(package\\.json|README\\.md)$">
  Require all denied
</FilesMatch>
RedirectMatch 404 ^/src/
`;

const PRO_FORM_NOTE: Record<string, string> = {
  en: 'Lead collection is available on Pro', ru: 'Приём заявок — в тарифе Pro',
  id: 'Penerimaan permintaan tersedia di paket Pro', zh: '收集询单功能需 Pro 套餐',
};
/**
 * Free plan (billing v1): every lead form — engine forms (data-wb-form) and template forms (data-lead) — says that
 * lead collection is a Pro feature. A form the user pointed at an own endpoint (https action) already works: no note.
 */
export function withProFormNote(html: string, locale: string): string {
  const label = PRO_FORM_NOTE[locale.slice(0, 2)] ?? PRO_FORM_NOTE.en!;
  return html.replace(/<form\b[^>]*\s(?:data-lead|data-wb-form)=[^>]*>/gi, (form) =>
    /\saction="https?:\/\//i.test(form) ? form : form + '<p class="wb-pro-note">' + label + '</p>');
}
