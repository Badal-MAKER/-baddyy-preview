/** Template builder: compact declarations → a validated site.json (only registry sections are used). */
import { uid } from '../ids';
import { createSection, lFactory } from '../sections/registry';
import { assertSite, type Collection, type CollectionField, type Form, type LText, type Section, type SectionType, type Site } from '../schema';
import { presetTheme } from '../tokens';

export type Tx = (en: string, ru?: string) => LText;

export interface PageDecl {
  slug: string;
  title: [string, string];
  description: [string, string];
  sections: [SectionType, Partial<Section>?][];
}

export interface TemplateDecl {
  id: string;
  name: string;
  preset: string;
  orgType?: Site['seo']['organization']['type'];
  org?: Partial<Site['seo']['organization']>;
  header?: Partial<Section>;
  footer?: Partial<Section>;
  nav: [string, string, string][]; // [href, en, ru]
  pages: PageDecl[];
  collections?: Collection[];
  forms?: Form[];
  themePatch?: Partial<Site['theme']>;
  adminPreset?: Site['admin']['preset'];
  /** One-page layouts (link-in-bio) have no sticky header. */
  noHeader?: boolean;
}

/** Export formats a template supports (docs/LEAD-CONTRACT.md). */
export type ExportTarget = 'html' | 'php' | 'next';
export const ALL_EXPORTS: readonly ExportTarget[] = ['html', 'php', 'next'];

/** Lead contract v1: the form in site.forms whose requests reach /admin (docs/LEAD-CONTRACT.md). */
export interface TemplateLead {
  formId: string;
}

export interface TemplateInfo {
  id: string;
  category: 'b2b' | 'saas' | 'ecommerce' | 'realestate' | 'agency' | 'horeca' | 'medical' | 'landing' | 'education' | 'media' | 'events' | 'portfolio' | 'linkinbio';
  name: { ru: string; en: string };
  description: { ru: string; en: string };
  build: (opts?: { locales?: string[]; name?: string }) => Site;
  /** Lead contract v1: set on templates whose own scripts send requests (calculators, booking, orders). */
  lead?: TemplateLead;
  /** Supported export formats; omitted = all three. */
  exports?: readonly ExportTarget[];
  /** Hook templates (registered at runtime on main): a lighter site for the catalogue demo, e.g. metadata-only. */
  buildPreview?: (opts?: { locales?: string[]; name?: string }) => Site;
  /** Hook templates: loads what the demo needs instead of the bundled photo map. */
  preparePreview?: () => Promise<unknown>;
  /** Stage 3.3: template version (omitted = 1). Raise it only together with a migration to the new version. */
  version?: number;
  /** Stage 3.3: one migration per version step, `to` = 2…version (see templates/migrate.ts). */
  migrations?: readonly TemplateMigration[];
}

/**
 * One step of a template upgrade (Stage 3.3). `migrate` gets a private copy of the owner's site at version `to - 1`
 * and returns it at version `to`. It may add, move or restructure sections, but must keep every section id and every
 * text the owner has (migrateTemplateSite checks both and rolls the step back otherwise).
 */
export interface TemplateMigration {
  to: number;
  /** What changes for the owner, in plain words (shown with the upgrade). */
  note: string;
  migrate: (site: Site) => Site;
}

/** Export formats of a template (all three unless the template narrows them). */
export const templateExports = (t: Pick<TemplateInfo, 'exports'>): readonly ExportTarget[] => t.exports ?? ALL_EXPORTS;

export const contactForm = (L: Tx, extra: Form['fields'] = []): Form => ({
  id: 'contact',
  fields: [
    { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 120 },
    { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: true, maxLength: 200 },
    { name: 'phone', type: 'tel', label: L('Phone', 'Телефон'), required: false, maxLength: 40 },
    ...extra,
    { name: 'message', type: 'textarea', label: L('Message', 'Сообщение'), required: true, maxLength: 4000 },
    { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
  ],
  submitLabel: L('Send request', 'Отправить заявку'),
  successMessage: L('Thank you! We will reply within one business day.', 'Спасибо! Мы ответим в течение одного рабочего дня.'),
  endpoint: '',
  notifyEmail: '',
});

export const postFields = (L: Tx): CollectionField[] => [
  { key: 'title', label: L('Title', 'Заголовок'), type: 'text', required: true, localized: true },
  { key: 'summary', label: L('Summary', 'Анонс'), type: 'text', required: true, localized: true },
  { key: 'body', label: L('Text', 'Текст'), type: 'richtext', required: false, localized: true },
  { key: 'image', label: L('Image', 'Изображение'), type: 'image', required: false, localized: false },
];

export const productFields = (L: Tx): CollectionField[] => [
  { key: 'title', label: L('Name', 'Название'), type: 'text', required: true, localized: true },
  { key: 'summary', label: L('Short description', 'Краткое описание'), type: 'text', required: true, localized: true },
  { key: 'body', label: L('Description', 'Описание'), type: 'richtext', required: false, localized: true },
  { key: 'category', label: L('Category', 'Категория'), type: 'text', required: false, localized: false },
  { key: 'price', label: L('Price (display)', 'Цена (для показа)'), type: 'text', required: false, localized: false },
  { key: 'priceValue', label: L('Price (number)', 'Цена (число)'), type: 'number', required: false, localized: false },
  { key: 'currency', label: L('Currency', 'Валюта'), type: 'text', required: false, localized: false },
  { key: 'image', label: L('Image', 'Изображение'), type: 'image', required: false, localized: false },
];

export const art = (kind: string, n: number, alt: LText) => ({ src: `/assets/img/wb-${kind}-${n}.svg`, alt, width: 1600, height: 1000 });

/** A template is declared as a function of the text factory, so it works for any set of locales. */
export function buildTemplate(define: (L: Tx) => TemplateDecl, opts: { locales?: string[]; name?: string } = {}): Site {
  const locales = opts.locales?.length ? opts.locales : ['en', 'ru'];
  const L: Tx = lFactory(locales);
  const decl = define(L);
  const name = opts.name || decl.name;
  const now = new Date().toISOString();
  // When a template provides props, they are used exactly — registry placeholder texts never leak into templates.
  const sec = (type: SectionType, o: Partial<Section> = {}) => {
    const created = createSection(type, locales, o);
    if (!o.props) return created;
    const props: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(o.props)) if (v !== undefined) props[k] = v;
    return { ...created, props };
  };
  // Links are generated only to pages that exist (an empty canvas has no /contact page).
  const hasContact = decl.pages.some((p) => p.slug === 'contact');
  const footerCols = { columns: [
    ...(decl.nav.length ? [{ title: L('Company', 'Компания'), links: decl.nav.slice(0, 4).map(([href, en, ru]) => ({ label: L(en, ru), href })) }] : []),
    ...(hasContact ? [{ title: L('Contact', 'Контакты'), links: [{ label: L('Send a request', 'Оставить заявку'), href: '/contact' }] }] : []),
  ] };
  const site = {
    version: 1,
    id: uid('prj'),
    meta: { name, baseUrl: '', defaultLocale: locales[0], locales, templateId: decl.id, createdAt: now, updatedAt: now },
    theme: { ...presetTheme(decl.preset), ...(decl.themePatch ?? {}) },
    seo: { organization: { type: decl.orgType ?? 'Organization', name, logo: '', email: 'info@example.com', phone: '+1 555 010 0000', address: '', sameAs: [], ...(decl.org ?? {}) }, ogImage: '', twitter: '' },
    navigation: decl.nav.map(([href, en, ru]) => ({ label: L(en, ru), href })),
    layout: {
      header: decl.noHeader ? null : sec('header', { ...decl.header, props: { logoText: L(name, name), ...(hasContact ? { cta: { label: L('Contact us', 'Связаться'), href: '/contact' } } : {}), ...(decl.header?.props ?? {}) } }),
      footer: sec('footer', { ...decl.footer, props: { ...footerCols, ...(decl.footer?.props ?? {}) }, style: { background: 'dark', paddingY: 'md', columns: 1, align: 'left', ...(decl.footer?.style ?? {}) } }),
    },
    pages: decl.pages.map((p) => ({
      id: uid('pg'),
      slug: p.slug,
      title: L(p.title[0], p.title[1]),
      description: L(p.description[0], p.description[1]),
      noindex: false,
      sections: p.sections.map(([type, o]) => sec(type, o)),
    })),
    collections: decl.collections ?? [],
    forms: decl.forms ?? [contactForm(L)],
    assets: [],
    admin: { enabled: false, preset: decl.adminPreset ?? 'landing', sections: ['pages', 'collections', 'seo', 'leads', 'backups', 'integrations', 'users', 'log'], backupsKeep: 20, brand: '' },
    integrations: { gaId: '', gtmId: '', webhookUrl: '' },
    settings: { cookieBanner: false },
  };
  return assertSite(site);
}
