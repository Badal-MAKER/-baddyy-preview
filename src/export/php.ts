/** Classic hosting export: HTML pages as PHP + SQLite (JSON fallback) + secured forms + optional /admin. */
import { strToU8 } from 'fflate';
import { escapeHtml, phpString, renderDocument, seoTitle, serializeSite, t, type Page, type Site } from '../core';
import { SECTIONS } from '../core';
import ADMIN_PHP from './assets/php/admin.php?raw';
import BOOTSTRAP_PHP from './assets/php/bootstrap.php?raw';
import PREFLIGHT_PHP from './assets/php/preflight.php?raw';
import APPLY_UPDATE_PHP from './assets/php/apply-update.php?raw';
import FORM_PHP from './assets/php/form.php?raw';
import SITEMAP_PHP from './assets/php/sitemap.php?raw';
import {
  adminBrandOf, allPages, assetFiles, BADGE_HTML, faviconSvg, fileForEntry, notFoundPage, randomHex, robotsTxt, SITE_JS, siteCss, THIRD_PARTY_NOTICES, webManifest,
  type ExportOptions, type ExportResult, type FileMap, type PageEntry,
} from './files';

const DENY = 'Require all denied\n';

/** Pages with a form start the session before any output so the CSRF cookie can be sent. */
function phpPrelude(depth: number, locale: string, hasForm: boolean): string {
  const root = depth === 0 ? '__DIR__' : `dirname(__DIR__, ${depth})`;
  return `<?php define('WB_ROOT', ${root}); define('WB_LOCALE', ${phpString(locale)}); require WB_ROOT . '/inc/bootstrap.php'; wb_security_headers();${hasForm ? ' wb_csrf_token(); header(\'Cache-Control: no-store\');' : ''} ?>\n`;
}

/** Make <title>/description overridable from /admin → SEO and add the analytics hooks. */
function dynamicHead(html: string, page: Page, locale: string, site: Site): string {
  const def = site.meta.defaultLocale;
  const rawTitle = seoTitle(site, t(page.title, locale, def));
  const title = escapeHtml(rawTitle);
  const desc = escapeHtml(t(page.description, locale, def));
  const key = `${page.id}.${locale}`;
  const tPhp = `<?= wb_e(wb_seo(${phpString(`${key}.title`)}, ${phpString(rawTitle)})) ?>`;
  const dPhp = `<?= wb_e(wb_seo(${phpString(`${key}.description`)}, ${phpString(t(page.description, locale, def))})) ?>`;
  const [head, ...rest] = html.split('</head>');
  let h = head!.replace(`<title>${title}</title>`, `<title>${tPhp}</title>`).replace(`<meta property="og:title" content="${title}">`, `<meta property="og:title" content="${tPhp}">`);
  if (desc) h = h.replace(`<meta name="description" content="${desc}">`, `<meta name="description" content="${dPhp}">`).replace(`<meta property="og:description" content="${desc}">`, `<meta property="og:description" content="${dPhp}">`);
  const body = rest.join('</head>').replace(/<body([^>]*)>/, '<body$1>\n<?= wb_analytics_body() ?>');
  return `${h}<?= wb_analytics_head() ?>\n</head>${body}`;
}

interface TextEntry { key: string; page: string; locale: string; label: string; default: string; multiline: boolean }

/** Collect every editable text key the pages use (feeds /admin → Texts). */
function collectTexts(site: Site, html: string, e: PageEntry, out: Map<string, TextEntry>): void {
  const sections = new Map<string, string>();
  for (const p of site.pages) for (const s of p.sections) sections.set(s.id, s.type);
  if (site.layout.header) sections.set(site.layout.header.id, 'header');
  if (site.layout.footer) sections.set(site.layout.footer.id, 'footer');
  const re = /wb_t(_raw)?\('((?:[^'\\]|\\.)*)', '((?:[^'\\]|\\.)*)'\)/g;
  const un = (s: string) => s.replace(/\\'/g, "'").replace(/\\\\/g, '\\');
  for (const m of html.matchAll(re)) {
    const key = un(m[2]!);
    if (out.has(key)) continue;
    const [, secId = '', ...rest] = key.split('.');
    const path = rest.slice(0, -1).join('.');
    const type = sections.get(secId) as keyof typeof SECTIONS | undefined;
    const label = `${type ? SECTIONS[type].label.en : secId} → ${path}`;
    out.set(key, { key, page: e.page.slug, locale: e.locale, label, default: un(m[3]!), multiline: !!m[1] });
  }
}

function itemTemplate(site: Site, colId: string, locale: string, depth: number, badge: boolean): string {
  const page: Page = { id: `${colId}-item`, slug: `${colId}/item`, title: { [locale]: '%%WB_TITLE%%' }, description: { [locale]: '%%WB_DESC%%' }, noindex: false, sections: [] };
  let html = renderDocument(site, page, { target: 'php', locale, cssHref: '/assets/site.css', jsHref: '/assets/site.js' });
  html = html.replace(/<link rel="canonical"[^>]*>\n?/, '').replace(/<link rel="alternate"[^>]*>\n?/g, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '');
  html = html.replaceAll('%%WB_TITLE%%', '<?= wb_e($it[\'title\'] ?? \'\') ?>').replaceAll('%%WB_DESC%%', '<?= wb_e($it[\'summary\'] ?? \'\') ?>');
  const listing = site.pages.find((p) => p.slug === colId);
  const listHref = (locale === site.meta.defaultLocale ? '' : `/${locale}`) + `/${colId}/`;
  const article = `<article class="wb-section bg-background py-(--wb-space-lg) text-text"><div class="mx-auto w-full max-w-(--wb-container) px-5 sm:px-8 max-w-3xl">
<nav class="mb-6 text-sm text-muted" aria-label="Breadcrumb"><a class="hover:underline" href="${listHref}">${escapeHtml(t(listing?.title ?? site.collections.find((c) => c.id === colId)?.label, locale, site.meta.defaultLocale))}</a></nav>
<?php if (!empty($it['publishedAt'])): ?><p class="text-sm font-semibold uppercase tracking-wider text-muted"><time datetime="<?= wb_e($it['publishedAt']) ?>"><?= wb_e($it['publishedAt']) ?></time></p><?php endif; ?>
<?php if (!empty($it['category'])): ?><p class="text-sm font-semibold uppercase tracking-wider text-accent"><?= wb_e($it['category']) ?></p><?php endif; ?>
<h1 class="mt-2 font-heading text-4xl font-bold leading-tight tracking-tight text-balance sm:text-5xl"><?= wb_e($it['title'] ?? '') ?></h1>
<?php if (!empty($it['image']['src'])): ?><img class="mt-8 h-auto w-full rounded-(--wb-radius) object-cover" src="<?= wb_e($it['image']['src']) ?>" alt="<?= wb_e($it['image']['alt'] ?: ($it['title'] ?? '')) ?>" width="<?= (int)$it['image']['width'] ?>" height="<?= (int)$it['image']['height'] ?>" fetchpriority="high"><?php endif; ?>
<?php if (!empty($it['price'])): ?><p class="mt-6 text-2xl font-bold"><?= wb_e($it['price']) ?></p><?php endif; ?>
<?php if (!empty($it['cta']['label']) && !empty($it['cta']['href'])): ?><p class="mt-6"><a class="wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary shadow-sm transition hover:brightness-110" href="<?= wb_e($it['cta']['href']) ?>"><?= wb_e($it['cta']['label']) ?></a></p><?php endif; ?>
<div class="mt-8 space-y-5 text-lg leading-relaxed"><?= wb_article($it['body'] ?? ($it['summary'] ?? '')) ?></div>
<?php if (!empty($it['cta']['label']) && !empty($it['cta']['href'])): ?><p class="mt-8"><a class="wb-btn inline-flex min-h-11 items-center justify-center gap-2 rounded-(--wb-radius) px-6 py-3 font-semibold text-primary ring-1 ring-primary transition hover:bg-primary/5" href="<?= wb_e($it['cta']['href']) ?>"><?= wb_e($it['cta']['label']) ?></a></p><?php endif; ?>
<p class="mt-10"><a class="inline-flex min-h-11 items-center font-semibold text-primary hover:underline" href="${listHref}">← ${escapeHtml(t(listing?.title ?? site.collections.find((c) => c.id === colId)?.label, locale, site.meta.defaultLocale))}</a></p>
</div></article>`;
  html = html.replace('<main id="main"></main>', `<main id="main">${article}</main>`);
  for (const l of site.meta.locales) {
    const prefix = l === site.meta.defaultLocale ? '' : `/${l}`;
    html = html.replaceAll(`href="${prefix}/${colId}/item/"`, `href="<?= wb_e(wb_item_url(${phpString(colId)}, $it['slug'], ${phpString(l)})) ?>"`);
  }
const ldType = site.collections.find((c) => c.id === colId)?.kind === 'posts' ? 'Article' : 'Product';
  html = html.replace('</head>', `<?php if ($base = rtrim((string)wb_config('baseUrl'), '/')): ?><link rel="canonical" href="<?= wb_e($base . $it['_url']) ?>"><?php endif; ?>
<script type="application/ld+json"><?= json_encode(array_filter(['@context' => 'https://schema.org', '@type' => '${ldType}', '${ldType === 'Article' ? 'headline' : 'name'}' => $it['title'] ?? '', 'description' => $it['summary'] ?? null, 'datePublished' => ${ldType === 'Article' ? "$it['publishedAt'] ?? null" : 'null'}, 'image' => !empty($it['image']['src']) ? rtrim((string)wb_config('baseUrl'), '/') . $it['image']['src'] : null]), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?></script>
</head>`);
  html = html.replace('<meta property="og:type" content="website">', '<meta property="og:type" content="article">');
  const prelude = `<?php define('WB_ROOT', dirname(__DIR__, ${depth})); define('WB_LOCALE', ${phpString(locale)}); require WB_ROOT . '/inc/bootstrap.php'; wb_security_headers();
$it = wb_item(${phpString(colId)}, (string)($_GET['slug'] ?? ''));
if (!$it) { http_response_code(404); require WB_ROOT . '/404.php'; exit; }
function wb_article(string $text): string {
  $out = '';
  foreach (preg_split('/\\n{2,}/', trim($text)) ?: [] as $b) {
    if (preg_match('/^##\\s+(.+)$/', $b, $m)) { $id = trim((string)preg_replace('/[^a-z0-9]+/', '-', strtolower($m[1])), '-'); $out .= '<h2 id="' . wb_e($id) . '" class="mt-10 font-heading text-2xl font-semibold">' . wb_e($m[1]) . '</h2>'; }
    else $out .= '<p>' . nl2br(wb_e($b), false) . '</p>';
  }
  return $out;
}
?>\n`;
  return prelude + dynamicAnalytics(badge ? html.replace('</body>', `${BADGE_HTML}\n</body>`) : html);
}

const dynamicAnalytics = (html: string) => html.replace('</head>', '<?= wb_analytics_head() ?>\n</head>').replace(/<body([^>]*)>/, '<body$1>\n<?= wb_analytics_body() ?>');

export function exportPhp(site: Site, opts: ExportOptions): ExportResult {
  const files: FileMap = new Map();
  const texts = new Map<string, TextEntry>();
  const random = opts.random ?? randomHex;
  for (const e of allPages(site, 'php').filter((x) => !x.detail)) {
    const file = fileForEntry(site, e, 'php');
    const depth = file.split('/').length - 1;
    let html = renderDocument(site, e.page, { target: 'php', locale: e.locale, cssHref: '/assets/site.css', jsHref: '/assets/site.js' });
    collectTexts(site, html, e, texts);
    html = dynamicHead(html, e.page, e.locale, site);
    if (opts.badge) html = html.replace('</body>', `${BADGE_HTML}\n</body>`);
    files.set(file, phpPrelude(depth, e.locale, html.includes('wb_csrf_token()')) + html);
  }
  for (const c of site.collections.filter((x) => x.kind !== 'generic')) {
    for (const locale of site.meta.locales) {
      const prefix = locale === site.meta.defaultLocale ? '' : `${locale}/`;
      const depth = prefix ? 2 : 1;
      files.set(`${prefix}${c.id}/item.php`, itemTemplate(site, c.id, locale, depth, opts.badge));
    }
  }
  const nf = renderDocument(site, notFoundPage(site), { target: 'php', cssHref: '/assets/site.css', jsHref: '/assets/site.js' });
  files.set('404.php', `<?php if (!defined('WB_ROOT')) { define('WB_ROOT', __DIR__); require WB_ROOT . '/inc/bootstrap.php'; } http_response_code(404); ?>\n` + nf);

  files.set('inc/bootstrap.php', BOOTSTRAP_PHP);
  files.set('inc/.htaccess', DENY);
  files.set('api/form.php', FORM_PHP);
  files.set('sitemap.php', SITEMAP_PHP);
  files.set('assets/site.css', siteCss(site));
  files.set('assets/site.js', SITE_JS);
  files.set('THIRD_PARTY_NOTICES.txt', THIRD_PARTY_NOTICES); // icon licences (Feather MIT / Lucide ISC) travel with every site
  for (const [k, v] of assetFiles(site)) files.set(k, v);
  files.set('favicon.svg', faviconSvg(site));
  files.set('manifest.webmanifest', webManifest(site));
  files.set('robots.txt', robotsTxt(site, { admin: opts.admin, extraDisallow: ['/data/', '/inc/', '/api/'] }));

  const setupToken = random(16);
  const sha256hex = sha256(setupToken);
  const cfg = {
    name: site.meta.name,
    baseUrl: site.meta.baseUrl,
    locales: site.meta.locales,
    defaultLocale: site.meta.defaultLocale,
    backupsKeep: site.admin.backupsKeep,
    adminPreset: site.admin.preset,
    adminBrand: adminBrandOf(site, opts),
    adminLocale: site.meta.locales.includes('ru') && site.meta.defaultLocale === 'ru' ? 'ru' : site.meta.defaultLocale === 'ru' ? 'ru' : 'en',
    gaId: site.integrations.gaId,
    gtmId: site.integrations.gtmId,
    webhookUrl: site.integrations.webhookUrl,
  };
  files.set('data/build-config.php', `<?php\n// Generated settings. Replaced with each site build.\nreturn ${phpArray(cfg)};\n`);
  files.set('data/config.php', `<?php\n// Installation credentials. Keep this file private and preserve it on update.\nreturn ${phpArray({ secret: random(32), setupTokenHash: sha256hex })};\n`);
  files.set('data/.htaccess', DENY);
  files.set('data/texts.json', JSON.stringify([...texts.values()], null, 1));
  files.set('data/pages.json', JSON.stringify(site.pages.map((p) => ({ id: p.id, slug: p.slug, title: p.title, description: p.description, noindex: p.noindex })), null, 1));
  files.set('data/collections.json', JSON.stringify(site.collections, null, 1));
  files.set('data/forms.json', JSON.stringify(site.forms, null, 1));
  files.set('data/site.json', serializeSite(site, { schema: !opts.whiteLabel }));
  if (opts.admin) {
    files.set('admin/index.php', ADMIN_PHP);
  }
  files.set('.htaccess', htaccessPhp(site));
  files.set('README.md', `# ${site.meta.name} — PHP export\n\n${opts.whiteLabel ? '' : 'Exported by **Baddy site builder**. '}Requirements: PHP 8.1+ (pdo_sqlite recommended; without it data is stored in data/store.json), Apache with mod_rewrite (nginx: see the editor's publish wizard).\n\n1. Upload all files to the web root.\n2. Make \`data/\` writable by PHP (\`chmod 750 data\`).\n${opts.admin ? '3. Open https://your-domain/admin/ and enter the one-time setup token shown in the editor after export, then create the administrator.\n' : ''}\nForms are protected by a CSRF token, a honeypot field, a time trap and a rate limit (10 requests/hour/IP). Leads are stored in the database${opts.admin ? ' and listed in /admin' : ''}.\n`);
  return {
    files,
    secrets: opts.admin ? [{ label: '/admin setup token', value: setupToken }] : [],
    notes: opts.admin ? [] : ['Admin panel not included (enable it in project settings — Pro plan).'],
  };
}

/** PHP server core (bootstrap, /admin, API, update tools). Same major = compatible update; see inc/preflight.php. */
export const PHP_CORE_VERSION = '1.1.0';

export function addPhpDeployment(files: FileMap, site: Site): void {
  const path = 'data/deployment.json';
  files.set('inc/preflight.php', PREFLIGHT_PHP);
  files.set('inc/apply-update.php', APPLY_UPDATE_PHP);
  files.set(path, JSON.stringify({
    schema: 1, core: PHP_CORE_VERSION, projectId: site.id,
    files: [...files.keys(), path].filter((name) => name !== 'data/config.php').sort(),
  }, null, 2));
}

/** Last step of a PHP archive: SHA-256 of the bytes in the ZIP (strings are stored as UTF-8), so the update check
 * can tell files changed on the server from files the previous build installed. */
export function sealPhpDeployment(files: FileMap): void {
  const path = 'data/deployment.json';
  const inventory = JSON.parse(String(files.get(path))) as { files: string[] };
  const sha256 = Object.fromEntries(inventory.files.filter((name) => name !== path).map((name) => {
    const body = files.get(name);
    if (body === undefined) throw new Error(`Deployment inventory lists a missing file: ${name}`);
    return [name, sha256Bytes(typeof body === 'string' ? strToU8(body) : body)];
  }));
  files.set(path, JSON.stringify({ ...inventory, sha256 }, null, 2));
}

export function phpUpdateFiles(files: FileMap): void {
  files.delete('data/config.php');
  files.set('README.md', `# PHP site update

Apply only to an existing PHP site generated from this same project. Updates
are applied from the command line (SSH or the host's terminal); there is no
upload form in /admin.

1. Extract this archive to a staging directory next to the live site.
2. Check: php inc/preflight.php /path/to/live
   It stops on a different project, storage schema or server core version
   (a new major version needs a migration, an older build is refused), and
   lists files changed on the server since the last build (SHA-256 checksums
   in data/deployment.json), files to create or replace, and
   obsoleteGeneratedFiles.
3. Pause writes (maintenance window), then apply:
   php inc/apply-update.php /path/to/live
   Before writing it backs up the database (data/backups/*.bak) and every file
   it replaces (data/backups/update-<time>/files/). Each file is written
   atomically and checked; on any error the previous files are restored
   automatically and the command exits with code 1.
   Files changed on the server are never overwritten silently: the update
   stops (exit code 2) and lists them. --keep-modified keeps changed assets
   as they are (changed PHP pages and core files under inc/, admin/, api/ and
   data/ always stop the update); --overwrite-modified replaces them (their
   copies stay in the update backup). A site exported before checksums
   existed needs --accept-unverified after you compare it with your last
   export.
4. Reload the PHP workers (for example, PHP-FPM or Apache with mod_php) to
   clear OPcache and load the new build.

Manual rollback: copy data/backups/update-<time>/files/ back over the site,
delete the files listed as "created" in data/backups/update-<time>/update.json,
and restore the database backup it names (in /admin, Backups, or copy it over
data/site.sqlite or data/store.json while writes are paused).
Review obsoleteGeneratedFiles and quarantine obsolete generated files; they
are not deleted. Keep data/config.php, the database or JSON store, and
backups on the server: the update never writes them.
The update replaces data/build-config.php with the settings of the new build.
On older installs this file takes precedence over the generated settings in
data/config.php. Credentials and live overrides stay on the server.
This updates generated pages, assets and form definitions. Live collection items
and content overrides remain in the existing store. Perform schema and backend
migrations separately from a verified backup. Enable the included Apache
access rules or the nginx/PHP-FPM deny rules from the Publish wizard.
`);
}

function phpArray(v: unknown, indent = '  '): string {
  if (Array.isArray(v)) return `[${v.map((x) => phpArray(x, indent)).join(', ')}]`;
  if (v && typeof v === 'object') return `[\n${Object.entries(v).map(([k, x]) => `${indent}${phpString(k)} => ${phpArray(x, indent + '  ')}`).join(',\n')}\n${indent.slice(2)}]`;
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  return phpString(String(v ?? ''));
}

function htaccessPhp(site: Site): string {
  const cols = site.collections.filter((c) => c.kind !== 'generic').map((c) => c.id).join('|');
  const locs = site.meta.locales.filter((l) => l !== site.meta.defaultLocale).join('|');
  return `# Apache rules for the PHP export
Options -Indexes
DirectoryIndex index.php index.html
ErrorDocument 404 /404.php
<IfModule mod_rewrite.c>
  RewriteEngine On
  # Uncomment after HTTPS works (see Publish wizard):
  # RewriteCond %{HTTPS} off
  # RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
  RewriteRule ^(data|inc)(/|$) - [F,L]
  RewriteRule ^sitemap\\.xml$ sitemap.php [L]
${cols && locs ? `  RewriteRule ^(${locs})/(${cols})/([a-z0-9-]+)/?$ $1/$2/item.php?slug=$3 [L,QSA]\n` : ''}${cols ? `  RewriteRule ^(${cols})/([a-z0-9-]+)/?$ $1/item.php?slug=$2 [L,QSA]\n` : ''}</IfModule>
<IfModule mod_headers.c>
  Header always set X-Content-Type-Options "nosniff"
  Header always set Referrer-Policy "strict-origin-when-cross-origin"
  Header always set X-Frame-Options "SAMEORIGIN"
  <FilesMatch "\\.(css|js|svg|png|jpe?g|webp|avif|woff2)$">
    Header set Cache-Control "public, max-age=2592000"
  </FilesMatch>
</IfModule>
<FilesMatch "\\.(sqlite|bak|json|md)$">
  Require all denied
</FilesMatch>
<Files "manifest.webmanifest">
  Require all granted
</Files>
`;
}

/** Small synchronous SHA-256 (setup token hash) — avoids async WebCrypto in the export pipeline. */
export function sha256(msg: string): string {
  return sha256Bytes(new TextEncoder().encode(msg));
}

export function sha256Bytes(bytes: Uint8Array): string {
  const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const len = bytes.length;
  const padded = new Uint8Array(((len + 9 + 63) >> 6) << 6);
  padded.set(bytes);
  padded[len] = 0x80;
  const dv = new DataView(padded.buffer);
  dv.setUint32(padded.length - 4, len * 8);
  dv.setUint32(padded.length - 8, Math.floor((len * 8) / 2 ** 32));
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const W = new Uint32Array(64);
  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < padded.length; o += 64) {
    for (let i = 0; i < 16; i++) W[i] = dv.getUint32(o + i * 4);
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(W[i - 15]!, 7) ^ rotr(W[i - 15]!, 18) ^ (W[i - 15]! >>> 3);
      const s1 = rotr(W[i - 2]!, 17) ^ rotr(W[i - 2]!, 19) ^ (W[i - 2]! >>> 10);
      W[i] = (W[i - 16]! + s0 + W[i - 7]! + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H as [number, number, number, number, number, number, number, number];
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i]! + W[i]!) >>> 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0]! + a) >>> 0; H[1] = (H[1]! + b) >>> 0; H[2] = (H[2]! + c) >>> 0; H[3] = (H[3]! + d) >>> 0;
    H[4] = (H[4]! + e) >>> 0; H[5] = (H[5]! + f) >>> 0; H[6] = (H[6]! + g) >>> 0; H[7] = (H[7]! + h) >>> 0;
  }
  return H.map((x) => x.toString(16).padStart(8, '0')).join('');
}
