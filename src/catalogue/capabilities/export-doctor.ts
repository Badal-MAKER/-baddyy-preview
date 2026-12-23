/**
 * Export Doctor (Stage 3, HANDOVER §3 item 3 and §10): honest, site-specific warnings about hosting, /admin and e-mail
 * for every export format, shown BEFORE the download. Every statement is derived from the site and from what the
 * exporters really emit (render targets, lead contract, site.js, lead routes); nothing here changes an export.
 *
 * Levels: `critical` — the published site would mislead a visitor or lose requests; `warn` — works only with an action
 * by the owner or the hosting; `info` — a fact worth knowing.
 */
import { renderDocument, type Site } from '../../core';
import { allPages, type ExportTarget } from '../../export/files';

export type DoctorLevel = 'critical' | 'warn' | 'info';

export type DoctorCode =
  | 'forms.none' | 'forms.unrendered'
  | 'html.not-connected' | 'html.endpoint-insecure' | 'html.endpoint' | 'html.mailto' | 'html.lead-off' | 'html.pro-note'
  | 'html.admin' | 'html.webhook'
  | 'php.no-admin' | 'php.mail' | 'php.silent'
  | 'next.server' | 'next.mail' | 'next.no-admin' | 'next.prerendered';

export interface DoctorItem {
  code: DoctorCode;
  level: DoctorLevel;
  /** Form ids the item is about (empty for site-wide items). */
  forms: string[];
  en: string;
  ru: string;
}

/** What the exporter needs to know about the plan: the same flags `exportOptionsFor` / `auditOptionsFor` derive. */
export interface DoctorOptions {
  /** /admin is included (php / next). */
  admin: boolean;
  /** Free plan: the badge is shown and template forms get the "lead collection is on Pro" note. */
  badge: boolean;
}

/** Storage, /admin and e-mail per format (HANDOVER §10 hosting classes); the capability manifest reports these. */
export const EXPORT_DELIVERY = {
  html: { storage: 'static-edge', admin: 'none', email: 'endpoint-or-mailto' },
  php: { storage: 'php-sqlite', admin: 'php', email: 'php-mail' },
  nextStatic: { storage: 'single-process-disk', admin: 'none', email: 'resend-env' },
  nextDynamic: { storage: 'single-process-disk', admin: 'next', email: 'resend-env' },
} as const;

/**
 * Templates whose Next.js export serves pages pre-rendered at export time (`universal-next.ts`), not live site.json.
 * A copy of UNIVERSAL_NEXT_IDS kept here so the editor does not load the template specs at start-up;
 * tests/export-doctor.test.ts fails if the two lists differ.
 */
export const PRERENDERED_NEXT_IDS: ReadonlySet<string> = new Set([
  'aether-peak', 'archive-objects', 'arcline', 'aura-skyline', 'aurelia-medical', 'azulejo-mar', 'botanical-alchemy',
  'chroma-live', 'crumb-field', 'forma-atelier', 'forma-homes', 'koji', 'lumin-dental', 'medcore-tech', 'mono-volt',
  'neo-labs', 'nova-pulse-landing', 'prism-flow', 'soiree-atelier', 'sola-quarter', 'solaris-riviera', 'solis-med',
  'solstice-pulse', 'urbankey', 'valmont-palace', 'vector-b2b', 'vela-nila', 'vibe-cart',
]);
export const nextPagesOf = (templateId: string | undefined): 'react' | 'prerendered' =>
  templateId && PRERENDERED_NEXT_IDS.has(templateId) ? 'prerendered' : 'react';

export interface FormFacts {
  /** Forms rendered as engine forms (`data-wb-form`, sent by site.js). */
  engine: string[];
  /** Forms bound through the lead contract (`data-lead`, sent by the template script with window.siteLead). */
  lead: string[];
  /** Forms in site.forms that no page renders. */
  unrendered: string[];
  /** Forms whose tag the Free plan marks "Lead collection is available on Pro" (html.ts withProFormNote: no http(s) action). */
  proNote: string[];
}

/** Which forms the HTML export really renders, and how (one pass over the pages in the default locale). */
export function formFacts(site: Site): FormFacts {
  const out = allPages(site, 'html')
    .filter((e) => e.locale === site.meta.defaultLocale)
    .map((e) => renderDocument(site, e.page, { target: 'html', locale: e.locale }, e.detail))
    .join('\n');
  const engine: string[] = [];
  const lead: string[] = [];
  const unrendered: string[] = [];
  const proNote = new Set<string>();
  for (const m of out.matchAll(/<form\b[^>]*\s(?:data-lead|data-wb-form)=[^>]*>/gi)) {
    const id = /\s(?:data-lead|data-wb-form)="([^"]*)"/i.exec(m[0])?.[1];
    if (id && !/\saction="https?:\/\//i.test(m[0])) proNote.add(id);
  }
  for (const f of site.forms) {
    if (out.includes(`data-wb-form="${f.id}"`)) engine.push(f.id);
    else if (out.includes(`data-lead="${f.id}"`)) lead.push(f.id);
    else unrendered.push(f.id);
  }
  return { engine, lead, unrendered, proNote: site.forms.map((f) => f.id).filter((id) => proNote.has(id)) };
}

const list = (ids: string[]) => ids.join(', ');
const host = (url: string) => { try { return new URL(url).host; } catch { return url; } };

/** Honest warnings for one export format. Pass `facts` to reuse one `formFacts` pass for all three formats. */
export function exportDoctor(site: Site, target: ExportTarget, opts: DoctorOptions, facts: FormFacts = formFacts(site)): DoctorItem[] {
  const items: DoctorItem[] = [];
  const add = (code: DoctorCode, level: DoctorLevel, forms: string[], en: string, ru: string) => items.push({ code, level, forms, en, ru });
  const byId = new Map(site.forms.map((f) => [f.id, f]));
  const rendered = [...facts.engine, ...facts.lead];
  const notify = rendered.filter((id) => byId.get(id)!.notifyEmail);
  const webhook = !!site.integrations.webhookUrl;
  // /admin is off either in the project (Data → /admin panel) or by the plan (the editor shows the Pro note).
  const adminTip = site.admin.enabled
    ? { en: '/admin is included on the Pro plan.', ru: '/admin входит в экспорт на тарифе Pro.' }
    : { en: 'Turn on /admin in Data → /admin panel.', ru: 'Включите /admin: Данные → Админка /admin.' };

  if (!site.forms.length) add('forms.none', 'info', [], 'The site has no request form: this export collects no requests.', 'На сайте нет формы заявки: этот экспорт не принимает заявки.');
  if (facts.unrendered.length) add('forms.unrendered', 'warn', facts.unrendered,
    `Form ${list(facts.unrendered)} is set up but shown on no page.`,
    `Форма ${list(facts.unrendered)} настроена, но не показана ни на одной странице.`);

  if (target === 'html') {
    const insecure: string[] = [], viaEndpoint: string[] = [], mailto: string[] = [], fake: string[] = [], off: string[] = [];
    for (const id of rendered) {
      const f = byId.get(id)!;
      // The same tests as the exported code: formAction / ctx.lead use the endpoint as is, site.js mails to org.email || notifyEmail.
      if (f.endpoint) (/^https:\/\//i.test(f.endpoint) ? viaEndpoint : insecure).push(id);
      else if (facts.lead.includes(id)) off.push(id);
      else if (site.seo.organization.email || f.notifyEmail) mailto.push(id);
      else fake.push(id);
    }
    if (fake.length) add('html.not-connected', 'critical', fake,
      `Form ${list(fake)} has no endpoint and no e-mail: on the published site it says "not connected" and sends nothing. Set an endpoint (Data → Lead forms), a company e-mail (SEO → Site → E-mail) or export PHP / Next.js.`,
      `У формы ${list(fake)} нет адреса отправки и email: на опубликованном сайте она скажет «Форма не подключена» и ничего не отправит. Укажите endpoint (Данные → Формы заявок), email компании (SEO → Сайт → E-mail) или выберите экспорт PHP / Next.js.`);
    if (insecure.length) add('html.endpoint-insecure', 'critical', insecure,
      `Form ${list(insecure)} sends to an endpoint that is not HTTPS: browsers block or expose the request. Use an https:// address.`,
      `Форма ${list(insecure)} отправляет на адрес без HTTPS: браузер заблокирует запрос или передаст данные открыто. Укажите адрес https://.`);
    if (off.length) add('html.lead-off', 'warn', off,
      `Form ${list(off)} has no endpoint: on the published site it says "not connected" and its button is disabled. Set an endpoint (Data → Lead forms) or export PHP / Next.js to receive requests.`,
      `У формы ${list(off)} нет адреса отправки: на опубликованном сайте она покажет «Форма не подключена», кнопка будет неактивна. Укажите endpoint (Данные → Формы заявок) или выберите экспорт PHP / Next.js, чтобы получать заявки.`);
    if (mailto.length) add('html.mailto', 'warn', mailto,
      `Form ${list(mailto)} opens the visitor's e-mail app instead of sending: nothing is stored, and visitors without a mail app cannot send it.`,
      `Форма ${list(mailto)} открывает почтовую программу посетителя вместо отправки: заявка нигде не сохраняется, а без почтовой программы её не отправить.`);
    if (viaEndpoint.length) add('html.endpoint', 'info', viaEndpoint,
      `Form ${list(viaEndpoint)} sends to ${[...new Set(viaEndpoint.map((id) => host(byId.get(id)!.endpoint)))].join(', ')}: storage, notifications and spam protection are that service's job; the HTML export has no /admin.`,
      `Форма ${list(viaEndpoint)} отправляет на ${[...new Set(viaEndpoint.map((id) => host(byId.get(id)!.endpoint)))].join(', ')}: хранение, уведомления и защиту от спама обеспечивает этот сервис; в HTML-экспорте нет /admin.`);
    const pro = opts.badge ? facts.proNote : [];
    if (pro.length) add('html.pro-note', 'warn', pro,
      `Free plan: form ${list(pro)} carries the note "Lead collection is available on Pro".`,
      `Бесплатный тариф: у формы ${list(pro)} будет пометка «Приём заявок — в тарифе Pro».`);
    if (site.admin.enabled) add('html.admin', 'info', [], 'The HTML export has no /admin: requests and edits after publishing need PHP or Next.js.', 'В HTML-экспорте нет /admin: для заявок и правок после публикации нужен PHP или Next.js.');
    if (webhook && rendered.length) add('html.webhook', 'info', [], 'The leads webhook works only in PHP and Next.js exports.', 'Webhook для заявок работает только в экспортах PHP и Next.js.');
    return items;
  }

  if (target === 'php') {
    if (rendered.length && !opts.admin) add('php.no-admin', 'warn', rendered,
      `Requests are saved on the server (data/), but this export has no /admin to read them. ${adminTip.en}`,
      `Заявки сохраняются на сервере (data/), но в этом экспорте нет /admin, чтобы их читать. ${adminTip.ru}`);
    if (notify.length) add('php.mail', 'warn', notify,
      `E-mail for form ${list(notify)} is sent with PHP mail(): the hosting must allow sending, and messages may land in spam. /admin shows the delivery status of every request; send a test request after publishing.`,
      `Письмо по форме ${list(notify)} отправляется через PHP mail(): хостинг должен разрешать отправку, письма могут попадать в спам. В /admin виден статус доставки каждой заявки; после публикации отправьте тестовую заявку.`);
    else if (rendered.length && opts.admin && !webhook) add('php.silent', 'info', rendered,
      'No notification is set: new requests appear only in /admin (Telegram and webhook can be added in /admin → Integrations & analytics).',
      'Уведомления не настроены: новые заявки видны только в /admin (Telegram и webhook можно подключить в /admin → «Интеграции и аналитика»).');
    return items;
  }

  // Next.js: /api/lead and /admin run on Node.js and write data/ — static or serverless hosting cannot keep requests.
  if (rendered.length || opts.admin) add('next.server', rendered.length ? 'warn' : 'info', [],
    `Needs a running Node.js server (or Docker) with a persistent disk for data/: on static or serverless hosting (GitHub Pages, Vercel, Netlify) ${rendered.length ? 'requests are lost' : '/admin cannot save'}.${opts.admin ? '' : ' Pages are static; the request route still runs on the server.'}`,
    `Нужен постоянно работающий сервер Node.js (или Docker) с постоянным диском для data/: на статическом или serverless-хостинге (GitHub Pages, Vercel, Netlify) ${rendered.length ? 'заявки теряются' : '/admin не сможет сохранять'}.${opts.admin ? '' : ' Страницы статические; приём заявок всё равно работает на сервере.'}`);
  if (rendered.length && !opts.admin) add('next.no-admin', 'warn', rendered,
    `Requests are saved to data/leads.json, but this export has no /admin to read them. ${adminTip.en}`,
    `Заявки сохраняются в data/leads.json, но в этом экспорте нет /admin, чтобы их читать. ${adminTip.ru}`);
  if (notify.length) add('next.mail', 'warn', notify,
    `The Next.js export sends e-mail only through Resend: for form ${list(notify)} set RESEND_API_KEY and RESEND_FROM (an address on a domain verified in Resend) in the server environment. Without them /admin shows the e-mail as "Not delivered" (the request itself is saved) and "Retry sending" works once they are set. Telegram or a webhook (/admin → Integrations & analytics) need no mail service.`,
    `Next.js-экспорт отправляет письма только через Resend: для формы ${list(notify)} задайте на сервере переменные окружения RESEND_API_KEY и RESEND_FROM (адрес на домене, подтверждённом в Resend). Без них /admin покажет email как «Не доставлено» (сама заявка сохранится), а «Повторить отправку» сработает, когда переменные заданы. Telegram или webhook (/admin → «Интеграции и аналитика») работают без почтового сервиса.`);
  if (opts.admin && nextPagesOf(site.meta.templateId) === 'prerendered') add('next.prerendered', 'warn', [],
    'This template is exported as ready-made pages: /admin cannot change their texts or SEO — edit them in the editor and export again. Requests, users and backups in /admin work.',
    'Этот шаблон экспортируется готовыми страницами: /admin не меняет их тексты и SEO — правьте в редакторе и экспортируйте заново. Заявки, пользователи и резервные копии в /admin работают.');
  return items;
}

/** Most serious level first. */
export const DOCTOR_ORDER: Record<DoctorLevel, number> = { critical: 0, warn: 1, info: 2 };
export const sortDoctor = (items: DoctorItem[]) => [...items].sort((a, b) => DOCTOR_ORDER[a.level] - DOCTOR_ORDER[b.level]);
