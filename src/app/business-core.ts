/**
 * Stage 4 — Universal Business Data (HANDOVER §3 item 4, §10): the company core of a project — name, contacts,
 * logo, social profiles, palette, main language, where requests go, integrations, domain and /admin settings — and its
 * safe transfer to another template. Only this compatible core moves: pages, texts, photos, sections and collections
 * of the new template stay as they are (they are the template's design, not the company's data).
 *
 * The transfer never changes the source project: it returns a new site built from the target template plus a report
 * of what moved, what did not and what the new template really shows on its pages (checked by rendering).
 */
import { fixThemeContrast, isBuiltinArt, renderDocument, type Site } from '../core';

export type BusinessItem =
  | 'name' | 'brand' | 'contacts' | 'logo' | 'social' | 'palette' | 'language'
  | 'forms' | 'integrations' | 'domain' | 'admin' | 'cookies';

export interface BusinessTransferOptions {
  /** Also carry the colour palette (Design Guardian then fixes contrast). Off by default: it changes the template's look. */
  palette?: boolean;
  /**
   * The source project's template as built fresh (its demo state). The header brand name and logo are carried only
   * when the owner changed them, so the old template's demo brand never lands in the new one.
   */
  sourceDefault?: Site | Site[];
}

export interface BusinessTransferReport {
  carried: BusinessItem[];
  /** Items the source had but the target cannot take, with the reason code. */
  skipped: { item: BusinessItem; reason: 'locale-unsupported' | 'no-matching-form' | 'logo-file-missing' }[];
  /** Company details the new template shows on its pages (not only in SEO / JSON-LD). */
  visible: BusinessField[];
  /** The contact fields that were carried (the others are cleared, never left as template demo values). */
  contacts: BusinessField[];
}

export type BusinessField = 'email' | 'phone' | 'address';

const PROBE = { email: 'wbprobe7319@example.invalid', phone: '+10000007319', address: 'Wbprobe Street 7319' } as const;

/** Which company details a site's template prints in its pages (rendered with probe values; head and JSON-LD excluded). */
export function visibleBusinessFields(site: Site): BusinessField[] {
  const probe = structuredClone(site);
  probe.seo.organization = { ...probe.seo.organization, ...PROBE };
  const body = probe.pages
    .map((p) => renderDocument(probe, p, { target: 'html', locale: probe.meta.defaultLocale }))
    .join('\n')
    .replace(/<head>[\s\S]*?<\/head>/gi, '')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
  return (Object.keys(PROBE) as BusinessField[]).filter((k) => body.includes(k === 'phone' ? '10000007319' : PROBE[k]));
}

const has = (v: unknown) => typeof v === 'string' ? v.trim() !== '' : Array.isArray(v) ? v.length > 0 : !!v;

/**
 * Carry the business core of `from` into `to` (a freshly built site of the target template). Pure: both inputs are
 * left untouched. Only items the source actually has are carried or reported.
 */
export function transferBusinessCore(from: Site, to: Site, opts: BusinessTransferOptions = {}): { site: Site; report: BusinessTransferReport } {
  const site = structuredClone(to);
  const src = from.seo.organization;
  const carried: BusinessItem[] = [];
  const skipped: BusinessTransferReport['skipped'] = [];

  // Only what the owner entered: a value equal to the source template's demo value (e.g. info@example.com) is not
  // company data. Without a known source template every non-empty value counts.
  const defs = opts.sourceDefault === undefined ? [] : Array.isArray(opts.sourceDefault) ? opts.sourceDefault : [opts.sourceDefault];
  const def = defs[0];
  const edited = <T,>(value: T, demo: (d: Site) => T) => has(value) && defs.every((d) => JSON.stringify(value) !== JSON.stringify(demo(d)));
  if (edited(from.meta.name, (d) => d.meta.name)) { site.meta.name = from.meta.name; carried.push('name'); }
  if (edited(src.name, (d) => d.seo.organization.name)) { site.seo.organization.name = src.name; if (!carried.includes('name')) carried.push('name'); }
  if (src.type !== 'Organization' && edited(src.type, (d) => d.seo.organization.type)) site.seo.organization.type = src.type;
  const contacts: BusinessField[] = (['email', 'phone', 'address'] as const).filter((k) => edited(src[k], (d) => d.seo.organization[k]));
  if (contacts.length) {
    // The three travel together: a template demo value next to a real one would publish a fake contact.
    for (const k of ['email', 'phone', 'address'] as const) site.seo.organization[k] = contacts.includes(k) ? src[k] : '';
    carried.push('contacts');
  }
  if (edited(src.logo, (d) => d.seo.organization.logo)) {
    const asset = from.assets.find((a) => a.path === src.logo);
    if (src.logo.startsWith('/assets/') && !isBuiltinArt(src.logo) && !asset && !to.assets.some((a) => a.path === src.logo)) skipped.push({ item: 'logo', reason: 'logo-file-missing' });
    else {
      site.seo.organization.logo = src.logo;
      if (asset && !site.assets.some((a) => a.path === asset.path)) site.assets = [...site.assets, structuredClone(asset)];
      carried.push('logo');
    }
  }
  // Header brand (core header section: logoText / logo), only when the owner edited it in the source.
  const fh = from.layout.header, dh = def?.layout.header, th = site.layout.header;
  if (fh && dh && th && fh.type === 'header' && th.type === 'header') {
    let moved = false;
    for (const key of ['logoText', 'logo'] as const) {
      const value = fh.props[key];
      if (value === undefined || JSON.stringify(value) === JSON.stringify(dh.props[key])) continue;
      const logoSrc = key !== 'logo' ? '' : typeof value === 'string' ? value : value && typeof value === 'object' && typeof (value as { src?: unknown }).src === 'string' ? (value as { src: string }).src : '';
      if (logoSrc.startsWith('/assets/') && !isBuiltinArt(logoSrc) && !site.assets.some((a) => a.path === logoSrc)) {
        const asset = from.assets.find((a) => a.path === logoSrc);
        if (!asset) continue;
        if (!site.assets.some((a) => a.path === asset.path)) site.assets = [...site.assets, structuredClone(asset)];
      }
      th.props = { ...th.props, [key]: structuredClone(value) };
      moved = true;
    }
    if (moved) carried.push('brand');
  }
  if (edited(src.sameAs, (d) => d.seo.organization.sameAs)) { site.seo.organization.sameAs = [...src.sameAs]; carried.push('social'); }

  if (opts.palette) {
    site.theme = fixThemeContrast({ ...site.theme, colors: { ...site.theme.colors, ...from.theme.colors } });
    carried.push('palette');
  }

  // Language: the target template has texts only for its own locales; another main language would show empty pages.
  if (from.meta.defaultLocale !== to.meta.defaultLocale) {
    if (to.meta.locales.includes(from.meta.defaultLocale)) {
      site.meta.defaultLocale = from.meta.defaultLocale;
      site.meta.locales = [from.meta.defaultLocale, ...to.meta.locales.filter((l) => l !== from.meta.defaultLocale)];
      carried.push('language');
    } else skipped.push({ item: 'language', reason: 'locale-unsupported' });
  }

  // Where requests go: by the same form id, or one form to one form.
  const delivery = from.forms.filter((f) => has(f.notifyEmail) || has(f.endpoint));
  if (delivery.length) {
    let moved = 0;
    site.forms = site.forms.map((f) => {
      const match = delivery.find((d) => d.id === f.id) ?? (delivery.length === 1 && from.forms.length === 1 && site.forms.length === 1 ? delivery[0] : undefined);
      if (!match) return f;
      moved++;
      return { ...f, notifyEmail: match.notifyEmail, endpoint: match.endpoint };
    });
    if (moved) carried.push('forms'); else skipped.push({ item: 'forms', reason: 'no-matching-form' });
  }

  const i = from.integrations;
  if (has(i.gaId) || has(i.gtmId) || has(i.webhookUrl)) { site.integrations = { ...site.integrations, gaId: i.gaId, gtmId: i.gtmId, webhookUrl: i.webhookUrl }; carried.push('integrations'); }
  if (has(from.meta.baseUrl)) { site.meta.baseUrl = from.meta.baseUrl; carried.push('domain'); }
  if (from.admin.enabled || has(from.admin.brand)) { site.admin = { ...site.admin, enabled: from.admin.enabled, brand: from.admin.brand }; carried.push('admin'); }
  if (from.settings.cookieBanner) { site.settings = { ...site.settings, cookieBanner: true }; carried.push('cookies'); }

  return { site, report: { carried, skipped, contacts, visible: carried.includes('contacts') ? visibleBusinessFields(site).filter((f) => contacts.includes(f)) : [] } };
}

const LABELS: Record<BusinessItem, [ru: string, en: string]> = {
  name: ['название', 'name'],
  brand: ['название и логотип в шапке', 'header brand name and logo'],
  contacts: ['email, телефон и адрес', 'e-mail, phone and address'],
  logo: ['логотип', 'logo'],
  social: ['соцсети', 'social profiles'],
  palette: ['палитра', 'palette'],
  language: ['основной язык', 'main language'],
  forms: ['куда уходят заявки', 'where requests go'],
  integrations: ['аналитика и webhook', 'analytics and webhook'],
  domain: ['домен', 'domain'],
  admin: ['настройки /admin', '/admin settings'],
  cookies: ['баннер cookie', 'cookie banner'],
};

/** One honest sentence per fact, in the editor's language. */
export function describeTransfer(r: BusinessTransferReport, ru: boolean): string[] {
  const names = { email: ['email', 'e-mail'], phone: ['телефон', 'phone'], address: ['адрес', 'address'] } as const;
  const list = (fields: BusinessField[]) => {
    const words = fields.map((f) => names[f][ru ? 0 : 1]);
    return words.length < 2 ? words.join('') : `${words.slice(0, -1).join(', ')} ${ru ? 'и' : 'and'} ${words[words.length - 1]}`;
  };
  const label = (i: BusinessItem) => i === 'contacts' ? list(r.contacts) : LABELS[i][ru ? 0 : 1];
  const out: string[] = [];
  out.push(r.carried.length
    ? (ru ? `Перенесено: ${r.carried.map(label).join(', ')}.` : `Carried over: ${r.carried.map(label).join(', ')}.`)
    : (ru ? 'В исходном проекте нет данных компании для переноса.' : 'The source project has no company data to carry over.'));
  for (const s of r.skipped) out.push(
    s.reason === 'locale-unsupported' ? (ru ? 'Основной язык не перенесён: у нового шаблона нет текстов на этом языке.' : 'Main language not carried: the new template has no texts in that language.')
    : s.reason === 'no-matching-form' ? (ru ? 'Настройки заявок не перенесены: формы шаблонов не совпадают — укажите их в «Данные → Формы заявок».' : 'Request settings not carried: the templates’ forms differ — set them in Data → Lead forms.')
    : (ru ? 'Логотип не перенесён: файл логотипа не найден в проекте.' : 'Logo not carried: the logo file is not in the project.'));
  if (r.carried.includes('contacts')) {
    out.push(r.visible.length === r.contacts.length
      ? (ru ? 'Контакты показаны на страницах нового шаблона.' : 'The new template shows the contacts on its pages.')
      : r.visible.length
        ? (ru ? `На страницах шаблона показаны: ${r.visible.map((v) => names[v][0]).join(', ')}; остальное — в SEO и разметке для поисковиков.` : `The template’s pages show: ${r.visible.map((v) => names[v][1]).join(', ')}; the rest goes to SEO and search markup.`)
        : (ru ? 'Этот шаблон пишет контакты в собственных текстах: замените их на страницах вручную. Перенесённые данные попадут в SEO и разметку для поисковиков.' : 'This template writes contacts in its own texts: replace them on the pages. The carried data goes to SEO and search markup.'));
  }
  out.push(ru ? 'Тексты, фото и страницы — от нового шаблона.' : 'Texts, photos and pages come from the new template.');
  return out;
}
