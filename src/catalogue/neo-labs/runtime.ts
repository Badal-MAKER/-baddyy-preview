import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type ColorTokens, type TemplateInfo } from '../../core';
import leadClient from '../lead-client.js?raw';
import { registerKit, type KitManifest } from '../estates/kit';
import { KIT_HINTS } from '../estates/kit-hints';
import { makeNeoLabsRenderer, NEO_LABS_VARIANT, NEO_LABS_FORM_ID } from './render';
import { photos } from './photos.js';
import kit from './kit.json';
import siteHtml from './site.html?raw';

const NEO_COLORS: ColorTokens = {
  background: '#F4F3EF',
  surface: '#FFFFFF',
  text: '#0B0B0B',
  primary: '#FF3B1F',
  accent: '#D4FF3A',
  secondary: '#FFFFFF',
  muted: '#5C5C5C',
};

export const neoLabs: TemplateInfo = {
  id: 'neo-labs',
  category: 'ecommerce',
  name: { en: 'NEO / LABS', ru: 'NEO / LABS' },
  description: {
    en: "Architectural transparent-chassis tech store: storefront, interactive spec-matrix catalogue, product page with exploded view, checkout and owner dashboard.",
    ru: "Магазин техники в прозрачных корпусах в архитектурном стиле: витрина, интерактивный каталог с фильтрами, карточка с послойной схемой, оформление заказа и панель владельца.",
  },
  exports: ['html', 'php'],
  build: buildNeoLabs,
};

export function registerNeoLabs(): void {
  if (SECTIONS.hero.variants.includes(NEO_LABS_VARIANT)) return;
  const previous = RENDERERS.hero;
  const hints = KIT_HINTS['neo-labs'];
  const manifest = kit as KitManifest;
  if (hints) registerKit('neo-labs', manifest, hints);
  const render = makeNeoLabsRenderer(h, raw, siteHtml, Object.keys(photos), leadClient, hints ? { manifest, hints, defaultColors: NEO_COLORS } : undefined);
  RENDERERS.hero = (section, ctx) => (section.variant === NEO_LABS_VARIANT ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(NEO_LABS_VARIANT);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), NEO_LABS_VARIANT]);
}

export function buildNeoLabs(options: { locales?: string[]; name?: string } = {}) {
  if (!SECTIONS.hero.variants.includes(NEO_LABS_VARIANT)) throw new Error('NEO / LABS runtime is not registered yet');
  // Одна секция hero с вариантом neo-labs: рендерер отдаёт разметку статического файла целиком,
  // поэтому заголовок/подвал платформы отключены (noHeader + footer=null) — как у AETHER PEAK.
  const site = buildTemplate((L) => ({
    id: 'neo-labs',
    name: 'NEO / LABS',
    preset: 'midnight',
    noHeader: true,
    org: { type: 'Organization', name: 'NEO / LABS', address: 'Jakarta, Indonesia' },
    nav: [],
    pages: [{
      slug: '',
      title: ["NEO / LABS — Architectural Tech, Transparent Chassis", "NEO / LABS — архитектурная техника в прозрачных корпусах"],
      description: ["NEO / LABS — store for transparent-chassis home robotics, modular audio and smart appliances with spec matrix, cart and checkout.", "NEO / LABS — магазин домашней робототехники, модульного аудио и умной техники в прозрачных корпусах: матрица характеристик, корзина и оформление заказа."],
      sections: [['hero', { variant: NEO_LABS_VARIANT }]],
    }],
    forms: [{
      id: NEO_LABS_FORM_ID, endpoint: '', notifyEmail: '',
      submitLabel: L('Authorize & Dispatch Order', 'Подтвердить и отправить заказ'),
      successMessage: L('Order dispatched', 'Заказ оформлен'),
      fields: [
        { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 160 },
        { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 160 },
        { name: 'address', type: 'text', label: L('Address', 'Адрес'), required: false, maxLength: 300 },
        { name: 'payment', type: 'text', label: L('Payment method', 'Способ оплаты'), required: false, maxLength: 60 },
        { name: 'items', type: 'textarea', label: L('Items', 'Товары'), required: false, maxLength: 1000 },
        { name: 'total', type: 'text', label: L('Total', 'Итого'), required: false, maxLength: 40 },
      ],
    }],
    themePatch: {
      colors: { ...NEO_COLORS },
    },
  }), options);
  site.layout.footer = null;
  for (const [key, data] of Object.entries(photos))
    site.assets.push({ path: '/assets/img/neo-labs-' + key + '.webp', mime: 'image/webp', data });
  return site;
}
