import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type ColorTokens, type TemplateInfo } from '../../core';
import { registerKit, type KitManifest } from '../estates/kit';
import { KIT_HINTS } from '../estates/kit-hints';
import leadClient from '../lead-client.js?raw';
import { makeBotanicalRenderer, BOTANICAL_VARIANT, BOTANICAL_FORM_ID } from './render';
import kit from './kit.json';
import siteHtml from './site.html?raw';

export const BOTANICAL_ID = 'botanical-alchemy';

const BOTANICAL_COLORS: ColorTokens = {
  background: '#F7F5F0',
  surface: '#E4ECE6',
  text: '#1E0B36',
  primary: '#00F5D4',
  accent: '#FF2E4C',
  secondary: '#FFB800',
  muted: '#6B5A85',
};

export const botanicalAlchemy: TemplateInfo = {
  id: BOTANICAL_ID,
  category: 'ecommerce',
  name: { en: 'BOTANICAL ALCHEMY', ru: 'BOTANICAL ALCHEMY' },
  description: {
    en: 'Botanical gastronomy storefront: spatial home with sensory radar, molecular flavor catalog, 360° terroir sphere, alchemist cart and a mobile gesture dock — a complete single-file shop.',
    ru: 'Витрина ботанической гастрономии: пространственная главная с сенсорным радаром, молекулярный каталог вкусов, 360°-сфера терруара, корзина алхимика и мобильный док жестов — магазин в одном файле.',
  },
  build: buildBotanicalAlchemy,
};

export function registerBotanicalAlchemy(): void {
  if (SECTIONS.hero.variants.includes(BOTANICAL_VARIANT)) return;
  const previous = RENDERERS.hero;
  const hints = KIT_HINTS[BOTANICAL_ID];
  const manifest = kit as KitManifest;
  if (hints) registerKit(BOTANICAL_ID, manifest, hints);
  const render = makeBotanicalRenderer(h, raw, siteHtml, hints ? { manifest, hints, defaultColors: BOTANICAL_COLORS } : undefined, leadClient);
  RENDERERS.hero = (section, ctx) => (section.variant === BOTANICAL_VARIANT ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(BOTANICAL_VARIANT);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), BOTANICAL_VARIANT]);
}

export function buildBotanicalAlchemy(options: { locales?: string[]; name?: string } = {}) {
  if (!SECTIONS.hero.variants.includes(BOTANICAL_VARIANT)) throw new Error('BOTANICAL ALCHEMY runtime is not registered yet');
  // Одна секция hero с вариантом botanical-alchemy: рендерер отдаёт разметку статического
  // файла целиком, поэтому заголовок/подвал платформы отключены (noHeader + footer=null).
  const site = buildTemplate((L) => ({
    id: BOTANICAL_ID,
    name: 'BOTANICAL ALCHEMY',
    preset: 'midnight',
    noHeader: true,
    org: { type: 'Organization', name: 'BOTANICAL ALCHEMY', address: 'Jakarta, Indonesia' },
    nav: [],
    pages: [{
      slug: '',
      title: [
        'BOTANICAL ALCHEMY — Botanical Gastronomy & Sculptural Taste',
        'BOTANICAL ALCHEMY — Ботаническая гастрономия и скульптурный вкус',
      ],
      description: [
        'BOTANICAL ALCHEMY — botanical gastronomy shop: spatial home with sensory radar, molecular flavor catalog, 360° terroir sphere, alchemist cart with add-ons and promo SENSORY10, plus a mobile gesture dock.',
        'BOTANICAL ALCHEMY — магазин ботанической гастрономии: главная с сенсорным радаром, молекулярный каталог, 360°-сфера терруара, корзина с допами и промокодом SENSORY10, плюс мобильный док жестов.',
      ],
      sections: [['hero', { variant: BOTANICAL_VARIANT }]],
    }],
    // the checkout sends the order (no online payment: the owner confirms availability, delivery and payment)
    forms: [{
      id: BOTANICAL_FORM_ID, endpoint: '', notifyEmail: '',
      submitLabel: L('Confirm dispatch', 'Подтвердить заказ'),
      successMessage: L('Dispatch confirmed — we will confirm delivery and payment by email.', 'Заказ принят — доставку и оплату подтвердим по электронной почте.'),
      fields: [
        { name: 'type', type: 'text', label: L('Request type', 'Тип запроса'), required: false, maxLength: 40 },
        { name: 'name', type: 'text', label: L('Contact name', 'Контактное лицо'), required: true, maxLength: 140 },
        { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: true, maxLength: 160 },
        { name: 'address', type: 'text', label: L('Delivery address', 'Адрес доставки'), required: true, maxLength: 240 },
        { name: 'payment', type: 'text', label: L('Payment method', 'Способ оплаты'), required: false, maxLength: 60 },
        { name: 'items', type: 'textarea', label: L('Order', 'Заказ'), required: true, maxLength: 4000 },
        { name: 'total', type: 'text', label: L('Total to confirm', 'Сумма к подтверждению'), required: false, maxLength: 60 },
      ],
    }],
    themePatch: {
      colors: { ...BOTANICAL_COLORS },
    },
  }), options);
  site.layout.footer = null;
  return site;
}
