/**
 * Next.js export: App Router + TypeScript + Tailwind CSS v4, Metadata API, sitemap/robots routes,
 * lead API and an optional /admin. The site is rendered by the SAME core renderer the studio uses
 * (its sources are copied into lib/core), so admin edits of content/site.json render identically.
 */
import { addPropertyTemplatesToNext } from '../catalogue/property';
import { addB2bProjectsToNext } from '../catalogue/b2b-projects';
import { addAuraStudioToNext } from '../catalogue/aura-studio';
import { addNovaFlowToNext } from '../catalogue/b2b2026/nova-flow';
import { addPeakAdvisoryToNext } from '../catalogue/b2b2026/peak-advisory';
import { addForgelineToNext } from '../catalogue/b2b2026/forgeline';
import { addVoltgridToNext } from '../catalogue/b2b2026/voltgrid';
import { addVolumeToNext } from '../catalogue/volume';
import { addTradeToNext } from '../catalogue/trade';
import { addLearnifyToNext } from '../catalogue/learnify';
import { addClarityToNext } from '../catalogue/clarity';
import { addAetherToNext } from '../catalogue/legacy/aether/next-export.js';
import { addForgefieldToNext } from '../catalogue/legacy/forgefield/next-export.js';
import { addFieldStandardToNext } from '../catalogue/legacy/field-standard/next-export.js';
import { addObjectMobileToNext } from '../catalogue/legacy/object-mobile/next-export.js';
import { addPrismToNext } from '../catalogue/legacy/prism-beauty/next-export.js';
import { serializeSite, type Site } from '../core';
import ADMIN_ACTIONS from './assets/next/admin-actions.ts?raw';
import ADMIN_CSV from './assets/next/admin-csv.ts?raw';
import ADMIN_LAYOUT from './assets/next/admin-layout.tsx?raw';
import ADMIN_PAGE from './assets/next/admin-page.tsx?raw';
import AUTH from './assets/next/auth.ts?raw';
import CONTENT from './assets/next/content.ts?raw';
import LEAD_ROUTE from './assets/next/lead-route.ts?raw';
import LEADS from './assets/next/leads.ts?raw';
import REACT_ADAPTER from './assets/next/react.tsx?raw';
import ROUTE from './assets/next/route.ts?raw';
import SEO_ROUTES from './assets/next/seo-routes.ts?raw';
import SITE_LAYOUT from './assets/next/site-layout.tsx?raw';
import SITE_PAGE from './assets/next/site-page.tsx?raw';
import { sha256 } from './php';
import { adminBrandOf, assetFiles, faviconSvg, randomHex, SITE_JS, TAILWIND_INPUT, THIRD_PARTY_NOTICES, webManifest, type ExportOptions, type ExportResult, type FileMap } from './files';

/** Core renderer sources copied verbatim into the exported project (pure TS, only depends on zod). */
const CORE_SOURCES = import.meta.glob(['../core/schema.ts', '../core/ids.ts', '../core/tokens.ts', '../core/art.ts', '../core/demo.ts', '../core/render/*.ts', '../core/sections/*.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;

export const NEXT_VERSIONS = { next: '16.4.6', react: '19.3.1', 'react-dom': '19.3.1', zod: '4.6.7', 'server-only': '0.0.1', tailwindcss: '4.3.5', '@tailwindcss/postcss': '4.3.5', typescript: '5.9.3', '@types/react': '19.3.3', '@types/react-dom': '19.3.0', '@types/node': '22.19.17' };

const ADMIN_CSS = `body{margin:0;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F5F6FA;color:#111827}a{color:#4338CA}
.adm-top{display:flex;gap:1rem;align-items:center;padding:.75rem 1.25rem;background:#111827;color:#fff}.adm-top .muted{color:#C7CBD6}.adm-right{margin-left:auto}
.adm-wrap{display:flex;min-height:calc(100vh - 52px)}.adm-side{width:220px;flex-shrink:0;background:#fff;border-right:1px solid #E5E7EB;padding:1rem .5rem;display:flex;flex-direction:column;gap:2px}
.adm-side a{padding:.55rem .75rem;border-radius:8px;text-decoration:none;color:#111827}.adm-side a[aria-current]{background:#EEF2FF;color:#3730A3;font-weight:600}
.adm-main{flex:1;padding:1.5rem;max-width:1100px}.adm-main.narrow{max-width:420px;margin:8vh auto;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgb(0 0 0/.08)}
h1{font-size:1.5rem;margin:0 0 1rem}h2{font-size:1.1rem;margin:1.5rem 0 .5rem}.card{background:#fff;border:1px solid #E5E7EB;border-radius:12px;padding:1rem 1.25rem;margin:1rem 0}
legend{font-weight:700;text-transform:capitalize}label{display:block;font-weight:600;font-size:.85rem;margin:.75rem 0 .25rem}
input,textarea,select{width:100%;box-sizing:border-box;padding:.55rem .7rem;border:1px solid #D1D5DB;border-radius:8px;font:inherit;background:#fff}textarea{min-height:5rem}
button,.btn{display:inline-block;margin-top:1rem;padding:.6rem 1.1rem;border:0;border-radius:8px;background:#4338CA;color:#fff;font:600 14px system-ui;cursor:pointer;text-decoration:none}
button.small{margin:0;padding:.35rem .7rem}button.danger{margin:0;background:#B42318}button.alt{background:#0E7490}.muted-btn{background:#6B7280}button.link{background:none;color:#C7CBD6;padding:0;margin:0;text-decoration:underline}
table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden;margin-top:1rem}th,td{text-align:left;padding:.6rem .75rem;border-bottom:1px solid #F0F1F4;vertical-align:top;font-size:.9rem}
th{background:#F9FAFB;font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:#4B5563}td form{display:flex;gap:.4rem;align-items:center}td input,td select{width:auto}
.muted{color:#6B7280;font-size:.85rem}.notice{border-left:4px solid #D97706;margin-bottom:1rem}.flash{background:#ECFDF3;color:#067647;padding:.6rem 1rem;border-radius:8px}.err{background:#FEF3F2;color:#B42318;padding:.6rem 1rem;border-radius:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}.stat{font-size:2rem;font-weight:700}.pill{display:inline-block;margin:0 .25rem .25rem 0;padding:.1rem .55rem;border-radius:99px;background:#EEF2FF;color:#3730A3;font-size:.75rem;font-weight:600;text-decoration:none}.pill.draft{background:#FEF0C7;color:#93370D}
@media(max-width:760px){.adm-wrap{flex-direction:column}.adm-side{width:auto;flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid #E5E7EB}}
`;

const NOT_FOUND = `import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-5 text-center">
      <h1 className="font-heading text-4xl font-bold">404</h1>
      <p className="mt-4 text-lg text-muted">The page you are looking for does not exist.</p>
      <Link className="mt-8 inline-flex min-h-11 items-center rounded-(--wb-radius) bg-primary px-6 py-3 font-semibold text-on-primary" href="/">Home page</Link>
    </main>
  );
}
`;

export function exportNext(site: Site, opts: ExportOptions): ExportResult {
  const files: FileMap = new Map();
  const random = opts.random ?? randomHex;
  // White-label: the copied schema carries no studio $schema URL (site.json is then written without $schema).
  for (const [path, src] of Object.entries(CORE_SOURCES))
    files.set(`lib/core/${path.replace(/^\.\.\/core\//, '')}`, opts.whiteLabel && path.endsWith('/schema.ts') ? src.replace(/export const SCHEMA_URL = '[^']*';/, "export const SCHEMA_URL = '';") : src);
  files.set('lib/react.tsx', REACT_ADAPTER);
  files.set('lib/content.ts', CONTENT);
  files.set('lib/auth.ts', AUTH);
  files.set('lib/route.ts', ROUTE);
  files.set('lib/leads.ts', LEADS);
  const setupToken = random(16);
  files.set('lib/config.ts', `// Generated site settings.\nexport interface SiteConfig { badge: boolean; admin: boolean; setupTokenHash: string; backupsKeep: number; adminPreset: 'landing' | 'catalog' | 'blog'; adminBrand: string; adminLocale: 'en' | 'ru' }\n\nexport const CONFIG: SiteConfig = ${JSON.stringify({
    badge: opts.badge,
    admin: opts.admin,
    setupTokenHash: sha256(setupToken),
    backupsKeep: site.admin.backupsKeep,
    adminPreset: site.admin.preset,
    adminBrand: adminBrandOf(site, opts),
    adminLocale: site.meta.defaultLocale === 'ru' ? 'ru' : 'en',
  }, null, 2)};\n`);

  files.set('app/globals.css', TAILWIND_INPUT.replace('@source "../../core";', '@source "../lib/core";').replace('@source "./site.js";', '@source "../public/site.js";'));
  // The badge text ships only when the plan shows the badge (white-label code carries no studio name).
  files.set('app/(site)/[[...slug]]/layout.tsx', opts.badge ? SITE_LAYOUT : SITE_LAYOUT.replace(/\{CONFIG\.badge \? <span className="wb-badge">[^<]*<\/span> : null\}/, '{null}'));
  // With /admin, edits saved to data/content.json must be visible immediately and after restarts,
  // so pages render per request; without /admin the site is fully static (best CWV).
  files.set('app/(site)/[[...slug]]/page.tsx', SITE_PAGE.replace('// %%WB_RENDER_MODE%%', opts.admin ? "export const dynamic = 'force-dynamic';" : 'export const dynamic = \'force-static\';'));
  files.set('app/(site)/[[...slug]]/not-found.tsx', NOT_FOUND);
  files.set('app/api/lead/route.ts', LEAD_ROUTE);
  const [sitemapSrc, robotsSrc] = splitSeo(SEO_ROUTES);
  files.set('app/sitemap.ts', sitemapSrc);
  files.set('app/robots.ts', robotsSrc);
  if (opts.admin) {
    files.set('app/(admin)/admin/layout.tsx', ADMIN_LAYOUT);
    files.set('app/(admin)/admin/page.tsx', ADMIN_PAGE);
    files.set('app/(admin)/admin/actions.ts', ADMIN_ACTIONS);
    files.set('app/(admin)/admin/admin.css', ADMIN_CSS);
    files.set('app/(admin)/admin/leads.csv/route.ts', ADMIN_CSV);
  }

  files.set('content/site.json', serializeSite(site, { schema: !opts.whiteLabel }));
  files.set('public/site.js', SITE_JS);
  files.set('THIRD_PARTY_NOTICES.txt', THIRD_PARTY_NOTICES); // icon licences (Feather MIT / Lucide ISC) travel with every site
  files.set('public/favicon.svg', faviconSvg(site));
  files.set('public/manifest.webmanifest', webManifest(site));
  for (const [k, v] of assetFiles(site)) files.set(`public/${k}`, v);
  addAetherToNext(files, site);
  addClarityToNext(files, site);
  addLearnifyToNext(files, site);
  addTradeToNext(files, site);
  addVolumeToNext(files, site);
  addB2bProjectsToNext(files, site);
  addAuraStudioToNext(files, site);
  if (site.meta.templateId === 'b2b-nova-flow') addNovaFlowToNext(files);
  if (site.meta.templateId === 'b2b-peak-advisory') addPeakAdvisoryToNext(files);
  if (site.meta.templateId === 'b2b-forgeline') addForgelineToNext(files);
  if (site.meta.templateId === 'b2b-voltgrid') addVoltgridToNext(files);
  addPropertyTemplatesToNext(files, site);
  addForgefieldToNext(files, site);
  addFieldStandardToNext(files, site);
  addObjectMobileToNext(files, site);
  addPrismToNext(files, site);

  files.set('package.json', JSON.stringify({
    name: site.meta.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'site',
    private: true,
    version: '1.0.0',
    scripts: { dev: 'next dev', build: 'next build', start: 'next start', typecheck: 'tsc --noEmit' },
    dependencies: { next: NEXT_VERSIONS.next, react: NEXT_VERSIONS.react, 'react-dom': NEXT_VERSIONS['react-dom'], zod: NEXT_VERSIONS.zod, 'server-only': NEXT_VERSIONS['server-only'] },
    devDependencies: { tailwindcss: NEXT_VERSIONS.tailwindcss, '@tailwindcss/postcss': NEXT_VERSIONS['@tailwindcss/postcss'], typescript: NEXT_VERSIONS.typescript, '@types/react': NEXT_VERSIONS['@types/react'], '@types/react-dom': NEXT_VERSIONS['@types/react-dom'], '@types/node': NEXT_VERSIONS['@types/node'] },
    engines: { node: '>=20.9' },
  }, null, 2) + '\n');
  files.set('tsconfig.json', JSON.stringify({
    compilerOptions: { target: 'ES2022', lib: ['dom', 'dom.iterable', 'ES2023'], allowJs: false, skipLibCheck: true, strict: true, noEmit: true, esModuleInterop: true, module: 'esnext', moduleResolution: 'bundler', resolveJsonModule: true, isolatedModules: true, jsx: 'react-jsx', incremental: true, noUncheckedIndexedAccess: true, plugins: [{ name: 'next' }], paths: { '@/*': ['./*'] } },
    include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
    exclude: ['node_modules'],
  }, null, 2) + '\n');
  files.set('next-env.d.ts', '/// <reference types="next" />\n/// <reference types="next/image-types/global" />\n');
  files.set('postcss.config.mjs', "export default { plugins: { '@tailwindcss/postcss': {} } };\n");
  files.set('next.config.ts', `import type { NextConfig } from 'next';

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const config: NextConfig = {
  // The exported project is self-contained: never infer a parent folder as the workspace root.
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: false,
  async headers() {
    return [
      { source: '/:path*', headers: security },
      { source: '/admin/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }, { key: 'Cache-Control', value: 'no-store' }] },
      { source: '/assets/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }] },
    ];
  },
};

export default config;
`);
  files.set('.gitignore', 'node_modules\n.next\nout\ndata/\n*.tsbuildinfo\nnext-env.d.ts\n.env*.local\n');
  files.set('.env.example', '# Optional: 32+ character secret for admin session cookies (otherwise generated into data/secret.key)\nWB_SECRET=\n# Where runtime data lives (content edits, leads, users, backups). Must be persistent.\nWB_DATA_DIR=./data\n');
  files.set('Dockerfile', `FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app ./
VOLUME ["/app/data"]
EXPOSE 3000
CMD ["npm", "start"]
`);
  // Lead contract v1: leads always live on disk, with or without /admin.
  files.set('README.md', `# ${site.meta.name} — Next.js export\n\n${opts.whiteLabel ? '' : 'Generated by **webstudio Baddyy**: '}Next.js ${NEXT_VERSIONS.next} (App Router) + TypeScript + Tailwind CSS v4.\n\n\`\`\`bash\nnpm install\nnpm run build\nnpm start   # http://localhost:3000\n\`\`\`\n\n- Content: \`content/site.json\` (the same site.json as in the editor). Runtime edits from /admin go to \`data/content.json\` with automatic backups.\n- SEO: Metadata API (title, description, canonical, hreflang, Open Graph), \`/sitemap.xml\`, \`/robots.txt\` (closes /admin and /api), JSON-LD.\n- Forms post to \`/api/lead\` (CSRF double-submit token, same-origin check, honeypot, time trap, rate limit, server-side validation).\n${NEXT_DATA_NOTE}${opts.admin ? '- Admin: open /admin and enter the one-time setup token shown in the editor after export. Roles: admin / editor. Change log, backups and integrations (GA4, GTM, Telegram, webhook) included.\n- Hosting with /admin needs a persistent disk (VPS, Docker volume, Render, Fly.io). On read-only serverless hosting (e.g. Vercel) use the site without /admin or mount external storage.\n' : ''}`);
  return {
    files,
    secrets: opts.admin ? [{ label: '/admin setup token', value: setupToken }] : [],
    notes: opts.admin ? ['/admin needs a persistent disk (VPS / Docker volume).'] : [],
  };
}

function splitSeo(src: string): [string, string] {
  const head = src.slice(0, src.indexOf('export async function sitemap'));
  const sitemap = src.slice(src.indexOf('export async function sitemap'), src.indexOf('export async function robots'));
  const robots = src.slice(src.indexOf('export async function robots'));
  return [
    `${head}${sitemap.replace('export async function sitemap', 'export default async function sitemap')}`,
    `import type { MetadataRoute } from 'next';\nimport { getSite } from '@/lib/content';\n\n${robots.replace('export async function robots', 'export default async function robots')}`,
  ];
}

/** README line: where leads and runtime data live (lead contract v1). */
export const NEXT_DATA_NOTE = '- Leads (`data/leads.json`), runtime edits and users are stored in `data/` (or `WB_DATA_DIR`). Hosting needs a persistent disk (VPS, Docker volume): on read-only or serverless hosting (e.g. Vercel) new leads are lost. Back up `data/` regularly.\n- Notifications: Telegram and/or webhook (set in /admin → Integrations). This export has no mail transport: a form with notifyEmail shows the e-mail notification as "Not delivered" in /admin; the lead itself is always saved.\n';
