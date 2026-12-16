import type { Form, LText, Page, Section, Site } from '../schema';
import { t } from '../schema';
import { h, raw, type AttrValue, type VNode } from './vnode';

/**
 * Where the markup goes:
 * - preview: in-app canvas (editable attributes, data: URIs for assets)
 * - html:    static export
 * - php:     PHP export (editable texts go through wb_t(), collections through PHP loops)
 * - next:    Next.js export (React adapter, links without trailing slash)
 */
export type RenderTarget = 'preview' | 'html' | 'php' | 'next';

export interface RenderOptions {
  target: RenderTarget;
  locale?: string;
  editable?: boolean;
  /** Resolve an asset path to a URL (preview uses data: URIs). */
  assetUrl?: (path: string) => string;
}

export interface RenderCtx {
  site: Site;
  page: Page;
  locale: string;
  target: RenderTarget;
  editable: boolean;
  /** Format an internal href for this target and locale. */
  href(path: string): string;
  asset(path: string): string;
  /** Localised text for a section prop path, as a child node. */
  text(section: Section, path: string, value: LText | string | undefined): VNode;
  /** Same, for use inside an attribute (alt, aria-label …). */
  attr(section: Section, path: string, value: LText | string | undefined): AttrValue;
  /** data-wb-field attribute for inline editing in the preview. */
  field(section: Section, path: string): Record<string, string>;
  /** Plain resolved string (for logic, never for PHP-overridable output). */
  str(value: LText | string | undefined): string;
  /** Heading level guard: exactly one H1 per page. */
  h1Used: boolean;
  /**
   * Lead contract v1 (docs/LEAD-CONTRACT.md): binds a template's own form to the site's lead pipeline.
   * Null in the studio preview (the template keeps its demo flow) or when site.forms has no such form.
   */
  lead(formId: string): LeadBinding | null;
}

/** What a template puts on its own form to send real requests (lead-client.js reads these attributes). */
export interface LeadBinding {
  form: Form;
  /** Always true: the page is a real export, texts must not call the request a demo. */
  live: true;
  /** data-lead, data-lead-action, data-lead-csrf — spread onto the <form>. */
  attrs: Record<string, string>;
  /** Hidden inputs to place inside the form: PHP CSRF token and load time, and the honeypot. */
  hidden: VNode[];
}

export const phpString = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;

export function trailing(target: RenderTarget): boolean {
  return target !== 'next';
}

/** URL path of a page/slug for a locale. Default locale lives at the root. */
export function pagePath(site: Site, slug: string, locale: string, target: RenderTarget): string {
  const prefix = locale === site.meta.defaultLocale ? '' : `/${locale}`;
  if (!slug) return prefix ? (trailing(target) ? `${prefix}/` : prefix) : '/';
  return `${prefix}/${slug}${trailing(target) ? '/' : ''}`;
}

/** Output file of a page for file-based exports: '' → index.html, 'about' → about/index.html. */
export function pageFile(site: Site, slug: string, locale: string, ext: 'html' | 'php'): string {
  const prefix = locale === site.meta.defaultLocale ? '' : `${locale}/`;
  return `${prefix}${slug ? `${slug}/` : ''}index.${ext}`;
}

export function absoluteUrl(site: Site, path: string): string {
  return (site.meta.baseUrl || '') + path;
}

export function createCtx(site: Site, page: Page, opts: RenderOptions): RenderCtx {
  const locale = opts.locale ?? site.meta.defaultLocale;
  const def = site.meta.defaultLocale;
  const str = (v: LText | string | undefined) => (typeof v === 'string' ? v : t(v, locale, def));
  const layoutIds = new Set([site.layout.header?.id, site.layout.footer?.id].filter(Boolean));
  // Shared layout sections use one key for all pages, so an admin edit of the header applies site-wide.
  const key = (s: Section, path: string) => `${layoutIds.has(s.id) ? 'layout' : page.id}.${s.id}.${path}.${locale}`;
  const ctx: RenderCtx = {
    site,
    page,
    locale,
    target: opts.target,
    editable: !!opts.editable,
    h1Used: false,
    str,
    href(path) {
      if (!path) return '#';
      if (/^\s*(?:javascript|data|vbscript):/i.test(path)) return '#';
      if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;
      if (!path.startsWith('/')) return path;
      const [beforeHash, hash = ''] = path.split('#') as [string, string?];
      // A query (e.g. /contact?product=…) pre-fills form fields; it is kept after the formatted path.
      const [p, query = ''] = beforeHash.split('?') as [string, string?];
      const clean = p.replace(/\/+$/, '');
      const segs = clean.split('/').filter(Boolean);
      const slug = segs.join('/');
      const isPageOrDir = !/\.[a-z0-9]+$/i.test(clean);
      let out = isPageOrDir ? pagePath(site, slug, locale, opts.target) : clean;
      if (query) out += `?${query}`;
      if (hash) out += `#${hash}`;
      return out;
    },
    asset(path) {
      return opts.assetUrl ? opts.assetUrl(path) : path;
    },
    text(s, path, value) {
      const v = str(value);
      if (opts.target === 'php' && typeof value !== 'string') return raw(`<?= wb_t(${phpString(key(s, path))}, ${phpString(v)}) ?>`);
      return v;
    },
    attr(s, path, value) {
      const v = str(value);
      if (opts.target === 'php' && typeof value !== 'string') return raw(`<?= wb_t(${phpString(key(s, path))}, ${phpString(v)}) ?>`);
      return v;
    },
    field(s, path) {
      const out: Record<string, string> = {};
      if (ctx.editable) out['data-wb-field'] = `${s.id}|${path}`;
      return out;
    },
    lead(formId) {
      if (opts.target === 'preview') return null;
      const form = site.forms.find((f) => f.id === formId);
      if (!form) return null;
      const php = opts.target === 'php';
      const attrs: Record<string, string> = {
        'data-lead': form.id,
        'data-lead-action': php ? '/api/form.php' : opts.target === 'next' ? '/api/lead' : form.endpoint,
      };
      if (php) attrs['data-lead-csrf'] = 'php';
      else if (opts.target === 'next') attrs['data-lead-csrf'] = 'fetch';
      const hidden: VNode[] = [h('input', { type: 'text', name: 'website', tabindex: '-1', autocomplete: 'off', hidden: true, 'aria-hidden': 'true' })];
      if (php) hidden.unshift(raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"><input type="hidden" name="_ts" value="<?= time() ?>">'));
      return { form, live: true, attrs, hidden };
    },
  };
  return ctx;
}
