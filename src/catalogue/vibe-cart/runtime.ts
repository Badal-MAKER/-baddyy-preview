import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type ColorTokens, type TemplateInfo } from '../../core';
import leadClient from '../lead-client.js?raw';
import { registerKit, type KitManifest } from '../estates/kit';
import { KIT_HINTS } from '../estates/kit-hints';
import { makeVibeCartRenderer, VIBE_CART_VARIANT, VIBE_CART_FORM_ID } from './render';
import { photos } from './photos.js';
import kit from './kit.json';
import siteHtml from './site.html?raw';

const VIBE_COLORS: ColorTokens = {
  background: '#FFFFFF',
  surface: '#F6F4FF',
  text: '#0B0B12',
  primary: '#FF5A1F',
  accent: '#7C3AED',
  secondary: '#F6F4FF',
  muted: '#5B5B6B',
};

export const vibeCart: TemplateInfo = {
  id: 'vibe-cart',
  category: 'ecommerce',
  name: { en: 'VIBE CART', ru: 'VIBE CART' },
  description: {
    en: "Neon-pastel sneaker & streetwear drop store: storefront, shop with filters, product page with 360° view, lookbook, journal, checkout and account.",
    ru: "Магазин кроссовок и уличной одежды в неоново-пастельной эстетике: витрина, каталог с фильтрами, карточка с обзором 360°, лукбук, журнал, оформление заказа и личный кабинет.",
  },
  exports: ['html', 'php'],
  build: buildVibeCart,
};

export function registerVibeCart(): void {
  if (SECTIONS.hero.variants.includes(VIBE_CART_VARIANT)) return;
  const previous = RENDERERS.hero;
  const hints = KIT_HINTS['vibe-cart'];
  const manifest = kit as KitManifest;
  if (hints) registerKit('vibe-cart', manifest, hints);
  const render = makeVibeCartRenderer(h, raw, siteHtml, Object.keys(photos), leadClient, hints ? { manifest, hints, defaultColors: VIBE_COLORS } : undefined);
  RENDERERS.hero = (section, ctx) => (section.variant === VIBE_CART_VARIANT ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(VIBE_CART_VARIANT);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), VIBE_CART_VARIANT]);
}

export function buildVibeCart(options: { locales?: string[]; name?: string } = {}) {
  if (!SECTIONS.hero.variants.includes(VIBE_CART_VARIANT)) throw new Error('VIBE CART runtime is not registered yet');
  // Одна секция hero с вариантом vibe-cart: рендерер отдаёт разметку статического файла целиком,
  // поэтому заголовок/подвал платформы отключены (noHeader + footer=null) — как у AETHER PEAK.
  const site = buildTemplate((L) => ({
    id: 'vibe-cart',
    name: 'VIBE CART',
    preset: 'midnight',
    noHeader: true,
    org: { type: 'Organization', name: 'VIBE CART', address: 'Jakarta, Indonesia' },
    nav: [],
    pages: [{
      slug: '',
      title: ["VIBE CART — Hyper-Drop Sneakers & Streetwear", "VIBE CART — кроссовки и уличная одежда, лимитированный дроп"],
      description: ["VIBE CART — neon-pastel sneaker and streetwear store with limited drops, 360° product view, AR try-on, lookbook, cart and checkout.", "VIBE CART — магазин кроссовок и уличной одежды: лимитированные дропы, обзор 360°, AR-примерка, лукбук, корзина и оформление заказа."],
      sections: [['hero', { variant: VIBE_CART_VARIANT }]],
    }],
    forms: [{
      id: VIBE_CART_FORM_ID, endpoint: '', notifyEmail: '',
      submitLabel: L('Complete Order', 'Оформить заказ'),
      successMessage: L('Drop Secured!', 'Спасибо за заказ!'),
      fields: [
        { name: 'type', type: 'text', label: L('Request type', 'Тип запроса'), required: false, maxLength: 40 },
        { name: 'name', type: 'text', label: L('Name', 'Имя'), required: false, maxLength: 160 },
        { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 160 },
        { name: 'address', type: 'text', label: L('Address', 'Адрес'), required: false, maxLength: 300 },
        { name: 'payment', type: 'text', label: L('Payment method', 'Способ оплаты'), required: false, maxLength: 60 },
        { name: 'items', type: 'textarea', label: L('Items', 'Товары'), required: false, maxLength: 1000 },
        { name: 'total', type: 'text', label: L('Total', 'Итого'), required: false, maxLength: 40 },
      ],
    }],
    themePatch: {
      colors: { ...VIBE_COLORS },
    },
  }), options);
  site.layout.footer = null;
  for (const [key, data] of Object.entries(photos))
    site.assets.push({ path: '/assets/img/vibe-cart-' + key + '.webp', mime: 'image/webp', data });
  return site;
}
