/**
 * site.json v1 — the single source of truth of a site.
 * Canvas, preview, exporters, admin panels and the QA auditor all consume this model.
 */
import { z } from 'zod';

export const SCHEMA_VERSION = 1 as const;
export const SCHEMA_URL = 'https://webstudiobaddyy.app/schema/site.v1.json';

const HEX = /^#[0-9a-fA-F]{6}$/;
const LOCALE = /^[a-z]{2,3}(-[A-Z]{2})?$/;

/** Localised text: `{ en: "…", ru: "…" }`. */
export const LText = z.record(z.string().regex(LOCALE), z.string());
export type LText = z.infer<typeof LText>;

export const Image = z.object({
  src: z.string(),
  alt: LText.default({}),
  width: z.number().int().positive().default(1600),
  height: z.number().int().positive().default(900),
  /** LCP candidate: loads eagerly with fetchpriority=high. */
  priority: z.boolean().optional(),
  /** How the photo fills its frame: crop to fill (default layouts) or show the whole photo. */
  fit: z.enum(['cover', 'contain']).optional(),
  /** Focal point in percent (0–100): the part that stays in frame when the layout crops the photo. */
  focus: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }).optional(),
});
export type Image = z.infer<typeof Image>;

export const Link = z.object({
  label: LText,
  href: z.string(),
  external: z.boolean().optional(),
});
export type Link = z.infer<typeof Link>;

export const ColorTokens = z.object({
  primary: z.string().regex(HEX),
  secondary: z.string().regex(HEX),
  accent: z.string().regex(HEX),
  background: z.string().regex(HEX),
  surface: z.string().regex(HEX),
  text: z.string().regex(HEX),
  muted: z.string().regex(HEX),
});
export type ColorTokens = z.infer<typeof ColorTokens>;

export const FontId = z.enum(['system-sans', 'system-serif', 'humanist', 'geometric', 'mono']);
export type FontId = z.infer<typeof FontId>;

export const Theme = z.object({
  preset: z.string().default('custom'),
  colors: ColorTokens,
  fonts: z.object({ heading: FontId, body: FontId }),
  radius: z.enum(['none', 'sm', 'md', 'lg', 'full']).default('md'),
  buttonRadius: z.enum(['none', 'sm', 'md', 'lg', 'full']).optional(),
  spacing: z.enum(['compact', 'comfortable', 'spacious']).default('comfortable'),
  container: z.number().int().min(960).max(1440).default(1200),
});
export type Theme = z.infer<typeof Theme>;

export const SectionType = z.enum([
  'header', 'hero', 'logos', 'features', 'stats', 'about', 'services', 'gallery',
  'catalog', 'news', 'testimonials', 'pricing', 'team', 'faq', 'cta', 'contact', 'footer',
  'quiz', 'curriculum', 'schedule', 'links', 'search', 'process', 'columns', 'status', 'shop', 'selection',
]);
export type SectionType = z.infer<typeof SectionType>;

export const BgToken = z.enum(['background', 'surface', 'primary', 'secondary', 'dark']);
export const Space = z.enum(['none', 'sm', 'md', 'lg', 'xl']);

const ResponsiveSectionStyle = z.object({
  paddingY: Space.optional(),
  hidden: z.boolean().optional(),
});

export const SectionBgGradient = z.object({
  from: z.string().regex(HEX),
  to: z.string().regex(HEX),
  angle: z.number().int().min(0).max(360).default(135),
});
export type SectionBgGradient = z.infer<typeof SectionBgGradient>;

export const SectionBgImage = z.object({
  src: z.string().min(1),
  overlay: z.number().min(0).max(0.85).default(0.45),
  focus: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }).optional(),
});
export type SectionBgImage = z.infer<typeof SectionBgImage>;

export const SectionStyle = z.object({
  background: BgToken.default('background'),
  /** Section backgrounds v2 (zero-diff when omitted): custom solid colour, gradient or image with overlay. */
  bgColor: z.string().regex(HEX).optional(),
  bgGradient: SectionBgGradient.optional(),
  bgImage: SectionBgImage.optional(),
  paddingY: Space.default('lg'),
  columns: z.number().int().min(1).max(6).default(3),
  align: z.enum(['left', 'center']).default('left'),
  responsive: z.object({
    phone: ResponsiveSectionStyle.optional(),
    tablet: ResponsiveSectionStyle.optional(),
  }).optional(),
  entrance: z.enum(['fade', 'rise']).optional(),
  /** Pro mode: semantic heading level of the section title (H1 is reserved for the page hero). */
  headingLevel: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
});
export type SectionStyle = z.infer<typeof SectionStyle>;

export const SectionAttrs = z.object({
  id: z.string().regex(/^[A-Za-z][\w-]*$/).optional(),
  className: z.string().default(''),
  data: z.record(z.string().regex(/^[a-z][a-z0-9-]*$/), z.string()).default({}),
});
export type SectionAttrs = z.infer<typeof SectionAttrs>;

export const Section = z.object({
  id: z.string().min(1),
  type: SectionType,
  variant: z.string().default('default'),
  props: z.record(z.string(), z.unknown()).default({}),
  style: SectionStyle.default({ background: 'background', paddingY: 'lg', columns: 3, align: 'left' }),
  attrs: SectionAttrs.default({ className: '', data: {} }),
  hidden: z.boolean().default(false),
});
export type Section = z.infer<typeof Section>;

export const Page = z.object({
  id: z.string().min(1),
  /** '' = home page, otherwise a path segment like 'about' or 'news'. */
  slug: z.string().regex(/^([a-z0-9]+(-[a-z0-9]+)*)?$/),
  title: LText,
  description: LText.default({}),
  noindex: z.boolean().default(false),
  sections: z.array(Section).default([]),
});
export type Page = z.infer<typeof Page>;

export const FieldType = z.enum(['text', 'richtext', 'number', 'image', 'date', 'url', 'boolean', 'select']);
export const CollectionField = z.object({
  key: z.string().regex(/^[a-z][a-zA-Z0-9_]*$/),
  label: LText.default({}),
  type: FieldType,
  required: z.boolean().default(false),
  localized: z.boolean().default(false),
  options: z.array(z.string()).optional(),
});
export type CollectionField = z.infer<typeof CollectionField>;

export const CollectionItem = z.object({
  id: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  data: z.record(z.string(), z.unknown()).default({}),
  publishedAt: z.string().optional(),
  draft: z.boolean().default(false),
});
export type CollectionItem = z.infer<typeof CollectionItem>;

export const Collection = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  label: LText,
  kind: z.enum(['posts', 'products', 'generic']).default('generic'),
  fields: z.array(CollectionField).min(1),
  items: z.array(CollectionItem).default([]),
});
export type Collection = z.infer<typeof Collection>;

export const FormField = z.object({
  name: z.string().regex(/^[a-z][a-z0-9_]*$/),
  type: z.enum(['text', 'email', 'tel', 'date', 'textarea', 'select', 'checkbox']),
  label: LText,
  required: z.boolean().default(false),
  options: z.array(z.string()).optional(),
  /** Visible text per option value (select). The submitted value stays the option itself (server-validated, CSV). */
  optionLabels: z.record(z.string(), LText).optional(),
  maxLength: z.number().int().positive().max(10000).default(2000),
});
export type FormField = z.infer<typeof FormField>;

export const Form = z.object({
  id: z.string().regex(/^[a-z][a-z0-9-]*$/),
  fields: z.array(FormField).min(1),
  submitLabel: LText.default({}),
  successMessage: LText.default({}),
  /** Static HTML export: external endpoint (Formspree, own API). Empty → mailto fallback. */
  endpoint: z.string().default(''),
  /** Where leads are e-mailed (PHP/Next exports, optional). */
  notifyEmail: z.string().default(''),
});
export type Form = z.infer<typeof Form>;

export const Organization = z.object({
  type: z.enum(['Organization', 'LocalBusiness', 'Corporation', 'Restaurant', 'MedicalClinic', 'RealEstateAgent', 'Store', 'SoftwareApplication']).default('Organization'),
  name: z.string().default(''),
  logo: z.string().default(''),
  email: z.string().default(''),
  phone: z.string().default(''),
  address: z.string().default(''),
  sameAs: z.array(z.string()).default([]),
});

/** User-uploaded file embedded in the project (base64). Built-in art lives under /assets/img/wb-*. */
export const Asset = z.object({
  path: z.string().regex(/^\/assets\/[\w./-]+$/),
  mime: z.string().regex(/^(image|font|application|video)\/[\w.+-]+$/),
  data: z.string(),
});
export type Asset = z.infer<typeof Asset>;

export const AdminSection = z.enum(['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log']);
/** Admin presets: which sections an editor sees first and how leads are treated. */
export const AdminPreset = z.enum(['landing', 'catalog', 'blog']);
export type AdminPreset = z.infer<typeof AdminPreset>;
export const LEAD_STATUSES = ['new', 'in_progress', 'paid', 'shipped', 'done', 'cancelled'] as const;

/** Reject non-HTTPS, credentials, localhost/.local/.internal, or literal private/loopback/link-local/multicast IPs. */
export function isPublicWebhookUrl(raw: string): boolean {
  let u: URL;
  try { u = new URL(raw); } catch { return false; }
  if (u.protocol !== 'https:' || u.username || u.password) return false;
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) return false;
  const bare = host.startsWith('[') && host.endsWith(']') ? host.slice(1, -1) : host;
  const v4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(bare);
  if (v4) {
    const o = v4.slice(1).map(Number);
    if (o.some((n) => n > 255)) return false;
    const [a, b, c] = o as [number, number, number, number];
    if (a === 0 || a === 10 || a === 127 || a >= 224) return false;
    if (a === 100 && b >= 64 && b <= 127) return false;
    if (a === 169 && b === 254) return false;
    if (a === 172 && b >= 16 && b <= 31) return false;
    if (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)))) return false;
    if (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) return false;
    if (a === 203 && b === 0 && c === 113) return false;
    return true;
  }
  if (bare.includes(':')) {
    const lower = bare.split('%')[0]!;
    if (lower === '::' || lower === '::1') return false;
    if (/^(?:fc|fd|fe[89ab]|fec|fed|fee|fef|ff)/i.test(lower)) return false;
    if (/^::ffff:/i.test(lower)) return false;
    if (/^(?:0*:){0,6}0*:(?:0|1)$/i.test(lower)) return false;
    if (/^64:ff9b:/i.test(lower) || /^2001:db8:/i.test(lower) || /^100::/i.test(lower)) return false;
  }
  return true;
}

export const Integrations = z.object({
  /** Google Analytics 4 measurement id (G-XXXXXXX). Empty = no analytics script at all. */
  gaId: z.string().regex(/^(G-[A-Z0-9]{4,})?$/).default(''),
  /** Google Tag Manager container id (GTM-XXXXXX). */
  gtmId: z.string().regex(/^(GTM-[A-Z0-9]{4,})?$/).default(''),
  /** Leads webhook (POST JSON). Telegram bot token/chat id are entered only in /admin, never exported. */
  webhookUrl: z.string().regex(/^(https:\/\/\S+)?$/).refine((v) => !v || isPublicWebhookUrl(v), { message: 'Webhook URL must target a public HTTPS host' }).default(''),
});
export type Integrations = z.infer<typeof Integrations>;
export type AdminSection = z.infer<typeof AdminSection>;

export const Site = z.object({
  $schema: z.string().optional(),
  version: z.literal(SCHEMA_VERSION),
  id: z.string().min(1),
  meta: z.object({
    name: z.string().min(1),
    baseUrl: z.string().default(''),
    defaultLocale: z.string().regex(LOCALE),
    locales: z.array(z.string().regex(LOCALE)).min(1),
    templateId: z.string().default('blank'),
    createdAt: z.string(),
    updatedAt: z.string(),
  }),
  theme: Theme,
  seo: z.object({
    organization: Organization.default({ type: 'Organization', name: '', logo: '', email: '', phone: '', address: '', sameAs: [] }),
    ogImage: z.string().default(''),
    twitter: z.string().default(''),
  }).default({ organization: { type: 'Organization', name: '', logo: '', email: '', phone: '', address: '', sameAs: [] }, ogImage: '', twitter: '' }),
  navigation: z.array(Link).default([]),
  /** Shared header/footer rendered on every page (including collection detail pages). */
  layout: z.object({
    header: Section.nullable().default(null),
    footer: Section.nullable().default(null),
  }).default({ header: null, footer: null }),
  pages: z.array(Page).min(1),
  collections: z.array(Collection).default([]),
  forms: z.array(Form).default([]),
  assets: z.array(Asset).default([]),
  admin: z.object({
    enabled: z.boolean().default(false),
    preset: AdminPreset.default('landing'),
    sections: z.array(AdminSection).default(['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log']),
    backupsKeep: z.number().int().min(1).max(200).default(20),
    /** White-label name shown in /admin instead of the studio name (Studio / Lifetime). */
    brand: z.string().max(60).default(''),
  }).default({ enabled: false, preset: 'landing', sections: ['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log'], backupsKeep: 20, brand: '' }),
  integrations: Integrations.default({ gaId: '', gtmId: '', webhookUrl: '' }),
  settings: z.object({
    cookieBanner: z.boolean().default(false),
  }).default({ cookieBanner: false }),
});
export type Site = z.infer<typeof Site>;
export type SiteInput = z.input<typeof Site>;

export interface SchemaIssue { path: string; message: string }

/** Cross-field rules Zod cannot express structurally. */
function semanticIssues(site: Site): SchemaIssue[] {
  const out: SchemaIssue[] = [];
  if (!site.meta.locales.includes(site.meta.defaultLocale)) {
    out.push({ path: 'meta.defaultLocale', message: 'defaultLocale must be one of meta.locales' });
  }
  const slugs = new Set<string>();
  const ids = new Set<string>();
  site.pages.forEach((p, i) => {
    if (slugs.has(p.slug)) out.push({ path: `pages.${i}.slug`, message: `duplicate page slug "${p.slug}"` });
    slugs.add(p.slug);
    if (ids.has(p.id)) out.push({ path: `pages.${i}.id`, message: `duplicate id "${p.id}"` });
    ids.add(p.id);
    p.sections.forEach((s, j) => {
      if (ids.has(s.id)) out.push({ path: `pages.${i}.sections.${j}.id`, message: `duplicate id "${s.id}"` });
      ids.add(s.id);
    });
  });
  if (!slugs.has('')) out.push({ path: 'pages', message: 'a home page (slug "") is required' });
  const colIds = new Set<string>();
  site.collections.forEach((c, i) => {
    if (colIds.has(c.id)) out.push({ path: `collections.${i}.id`, message: `duplicate collection "${c.id}"` });
    colIds.add(c.id);
    const itemSlugs = new Set<string>();
    c.items.forEach((it, j) => {
      if (itemSlugs.has(it.slug)) out.push({ path: `collections.${i}.items.${j}.slug`, message: `duplicate item slug "${it.slug}"` });
      itemSlugs.add(it.slug);
    });
  });
  if (site.meta.baseUrl && !/^https?:\/\/[^/\s]+$/.test(site.meta.baseUrl)) {
    out.push({ path: 'meta.baseUrl', message: 'baseUrl must look like https://www.example.com (no trailing slash)' });
  }
  return out;
}

export type ParseResult = { ok: true; site: Site; warnings: SchemaIssue[] } | { ok: false; issues: SchemaIssue[] };

/** Parse unknown JSON (file, AI output, import) into a validated Site. */
export function parseSite(input: unknown): ParseResult {
  const migrated = migrate(input);
  const r = Site.safeParse(migrated);
  if (!r.success) {
    return { ok: false, issues: r.error.issues.map((i) => ({ path: i.path.join('.'), message: i.message })) };
  }
  const issues = semanticIssues(r.data);
  if (issues.length) return { ok: false, issues };
  return { ok: true, site: r.data, warnings: [] };
}

/** Throwing variant for trusted inputs (templates, tests). */
export function assertSite(input: unknown): Site {
  const r = parseSite(input);
  if (!r.ok) throw new Error('Invalid site.json:\n' + r.issues.map((i) => `  ${i.path}: ${i.message}`).join('\n'));
  return r.site;
}

/** Forward migrations between schema versions (v0 → v1 accepted for older drafts). */
export function migrate(input: unknown): unknown {
  if (!input || typeof input !== 'object') return input;
  const o = { ...(input as Record<string, unknown>) };
  if (o.version === undefined || o.version === 0) o.version = 1;
  return o;
}

export function serializeSite(site: Site, opts: { schema?: boolean } = {}): string {
  const { $schema: _ignored, ...rest } = site;
  return JSON.stringify(opts.schema === false || !SCHEMA_URL ? rest : { $schema: SCHEMA_URL, ...rest }, null, 2) + '\n';
}

/** Resolve localised text with fallback to the default locale, then any value. */
export function t(text: LText | undefined, locale: string, fallback?: string): string {
  if (!text) return '';
  return text[locale] ?? (fallback ? text[fallback] : undefined) ?? Object.values(text)[0] ?? '';
}
