/** Plan catalogue — the single, human-readable description of what every plan includes. */
export type PlanId = 'free' | 'pro_monthly' | 'pro_yearly' | 'studio_monthly' | 'studio_yearly' | 'lifetime';
export type Tier = 'free' | 'pro' | 'studio';

export type Feature =
  | 'mode.pro' | 'ai.basic' | 'ai.advanced'
  | 'export.html' | 'export.php' | 'export.next'
  | 'admin' | 'admin.whiteLabel'
  | 'qa.audit' | 'qa.autofix'
  | 'branding.remove' | 'publish.wizard' | 'export.zip';

export interface Limits { projects: number; locales: number }

export interface Plan {
  id: PlanId;
  tier: Tier;
  name: { ru: string; en: string };
  period: 'none' | 'month' | 'year' | 'lifetime';
  /** Reference price (USD). Stores always show their own localised price. */
  priceUsd: number;
  renewal: { ru: string; en: string };
  /** Store product identifiers (App Store / Google Play / RevenueCat). */
  productId: string;
}

export const TIER_FEATURES: Record<Tier, Feature[]> = {
  free: ['ai.basic', 'export.html', 'qa.audit', 'publish.wizard', 'export.zip'],
  pro: ['mode.pro', 'ai.basic', 'ai.advanced', 'export.html', 'export.php', 'qa.audit', 'qa.autofix', 'branding.remove', 'publish.wizard', 'export.zip'],
  studio: ['mode.pro', 'ai.basic', 'ai.advanced', 'export.html', 'export.php', 'export.next', 'admin', 'admin.whiteLabel', 'qa.audit', 'qa.autofix', 'branding.remove', 'publish.wizard', 'export.zip'],
};

export const TIER_LIMITS: Record<Tier, Limits> = {
  free: { projects: 2, locales: Infinity },
  pro: { projects: 25, locales: Infinity },
  studio: { projects: Infinity, locales: Infinity },
};

const AUTO = { ru: 'Подписка продлевается автоматически, пока вы её не отмените. Отменить можно в любой момент в настройках App Store / Google Play не позднее чем за 24 часа до конца периода. Доступ сохраняется до конца оплаченного периода.', en: 'The subscription renews automatically until cancelled. Cancel any time in App Store / Google Play settings at least 24 hours before the end of the period. Access continues until the end of the paid period.' };

export const PLANS: Plan[] = [
  { id: 'free', tier: 'free', name: { ru: 'Бесплатный', en: 'Free' }, period: 'none', priceUsd: 0, renewal: { ru: 'Бесплатно, без ограничения по времени.', en: 'Free, no time limit.' }, productId: '' },
  { id: 'pro_monthly', tier: 'pro', name: { ru: 'Pro — месяц', en: 'Pro — monthly' }, period: 'month', priceUsd: 9.99, renewal: AUTO, productId: 'com.webstudiobaddyy.app.pro.monthly' },
  { id: 'pro_yearly', tier: 'pro', name: { ru: 'Pro — год', en: 'Pro — yearly' }, period: 'year', priceUsd: 79.99, renewal: AUTO, productId: 'com.webstudiobaddyy.app.pro.yearly' },
  { id: 'studio_monthly', tier: 'studio', name: { ru: 'Studio — месяц', en: 'Studio — monthly' }, period: 'month', priceUsd: 24.99, renewal: AUTO, productId: 'com.webstudiobaddyy.app.studio.monthly' },
  { id: 'studio_yearly', tier: 'studio', name: { ru: 'Studio — год', en: 'Studio — yearly' }, period: 'year', priceUsd: 199.99, renewal: AUTO, productId: 'com.webstudiobaddyy.app.studio.yearly' },
  { id: 'lifetime', tier: 'studio', name: { ru: 'Навсегда', en: 'Lifetime' }, period: 'lifetime', priceUsd: 349.99, renewal: { ru: 'Разовая покупка без продления. Все функции Studio, которые есть в приложении, и обновления версий 1.x — для одного пользователя.', en: 'One-time purchase, no renewal. All Studio features in the app and 1.x updates — for one user.' }, productId: 'com.webstudiobaddyy.app.lifetime' },
];

export const planById = (id: string): Plan | undefined => PLANS.find((p) => p.id === id);
/** Google Play via RevenueCat reports subscriptions as `productId:basePlanId` — compare the product part. */
export const baseProductId = (id: string): string => id.split(':')[0] ?? id;
export const planByProduct = (productId: string): Plan | undefined => PLANS.find((p) => p.productId && p.productId === baseProductId(productId));

export const FEATURE_LABELS: Record<Feature, { ru: string; en: string }> = {
  'mode.pro': { ru: 'Гибкая настройка: страницы и секции, раскладки, отступы, цвета сайта, атрибуты, JSON', en: 'Flexible editing: pages and sections, layouts, spacing, site colours, attributes, JSON' },
  'ai.basic': { ru: 'ИИ на вашей локальной модели (Ollama, LM Studio): тексты секций, SEO-метатеги, alt-описания', en: 'AI on your local model (Ollama, LM Studio): section texts, SEO meta, alt texts' },
  'ai.advanced': { ru: 'ИИ на локальной модели: сайт по описанию, перевод сайта, схема админки', en: 'AI on your local model: site from a brief, full-site translation, admin schema' },
  'export.html': { ru: 'Экспорт HTML5 + Tailwind CSS + JS', en: 'Export HTML5 + Tailwind CSS + JS' },
  'export.php': { ru: 'Экспорт HTML + PHP/SQLite для хостинга', en: 'Export HTML + PHP/SQLite for shared hosting' },
  'export.next': { ru: 'Экспорт проекта Next.js (App Router + TypeScript)', en: 'Export a Next.js project (App Router + TypeScript)' },
  admin: { ru: 'Админка /admin: контент, каталог/новости, SEO, заявки, бэкапы', en: '/admin panel: content, catalogue/news, SEO, leads, backups' },
  'admin.whiteLabel': { ru: 'White-label админки для клиентов', en: 'White-label admin for clients' },
  'qa.audit': { ru: 'QA-аудит по правилам Google (полный отчёт)', en: 'Google-rules QA audit (full report)' },
  'qa.autofix': { ru: 'Auto-Fix с перепроверкой: title, описания, alt, структура заголовков, битые ссылки, контраст, изображения; что требует вашего решения (домен, контакты) — остаётся в отчёте', en: 'Auto-Fix with re-check: titles, descriptions, alt texts, heading structure, broken links, contrast, images; what needs your decision (domain, contacts) stays in the report' },
  'branding.remove': { ru: 'Без пометки «Made with webstudio Baddyy»', en: 'No "Made with webstudio Baddyy" badge' },
  'publish.wizard': { ru: 'Мастер публикации и домена', en: 'Publishing & domain wizard' },
  'export.zip': { ru: 'Упаковка в ZIP', en: 'ZIP packaging' },
};

export function formatUsd(v: number): string {
  return `$${v.toFixed(2)}`;
}
