import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type ColorTokens, type TemplateInfo } from '../../core';
import leadClient from '../lead-client.js?raw';
import { registerKit, type KitManifest } from '../estates/kit';
import { KIT_HINTS } from '../estates/kit-hints';
import { makeAetherRenderer, AETHER_VARIANT, AETHER_FORM_ID } from './render';
import { photos } from './aether-photos.js';
import kit from './kit.json';
import siteHtml from './site.html?raw';

export const AETHER_ID = 'aether-peak';

const AETHER_COLORS: ColorTokens = {
  background: '#0F172A',
  surface: '#1E293B',
  text: '#F8FAFC',
  primary: '#7C3AED',
  accent: '#CCFF00',
  secondary: '#1E293B',
  muted: '#94A3B8',
};

export const aetherPeak: TemplateInfo = {
  id: AETHER_ID,
  category: 'ecommerce',
  name: { en: 'AETHER PEAK', ru: 'AETHER PEAK' },
  description: {
    en: 'Technical alpine & ski outerwear: storefront, catalogue, product page, tech lab and checkout — a complete single-file shop.',
    ru: 'Техническая альпийская и лыжная экипировка: витрина, каталог, карточка товара, тех-лаборатория и оформление заказа — магазин в одном файле.',
  },
  exports: ['html', 'php'],
  build: buildAetherPeak,
};

export function registerAetherPeak(): void {
  if (SECTIONS.hero.variants.includes(AETHER_VARIANT)) return;
  const previous = RENDERERS.hero;
  const hints = KIT_HINTS[AETHER_ID];
  const manifest = kit as KitManifest;
  if (hints) registerKit(AETHER_ID, manifest, hints);
  const render = makeAetherRenderer(h, raw, siteHtml, leadClient, Object.keys(photos), hints ? { manifest, hints, defaultColors: AETHER_COLORS } : undefined);
  RENDERERS.hero = (section, ctx) => (section.variant === AETHER_VARIANT ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(AETHER_VARIANT);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), AETHER_VARIANT]);
}

export function buildAetherPeak(options: { locales?: string[]; name?: string } = {}) {
  if (!SECTIONS.hero.variants.includes(AETHER_VARIANT)) throw new Error('AETHER PEAK runtime is not registered yet');
  // Одна секция hero с вариантом aether-peak: рендерер отдаёт разметку статического
  // файла целиком, поэтому заголовок/подвал платформы отключены (noHeader + footer=null).
  const site = buildTemplate((L) => ({
    id: AETHER_ID,
    name: 'AETHER PEAK',
    preset: 'midnight',
    noHeader: true,
    org: { type: 'Organization', name: 'AETHER PEAK', address: 'Jakarta, Indonesia' },
    nav: [],
    pages: [{
      slug: '',
      title: [
        'AETHER PEAK — Technical Alpine & Ski Outerwear',
        'AETHER PEAK — Техническая альпийская и лыжная экипировка',
      ],
      description: [
        'AETHER PEAK — alpine technical apparel shop: 3L shells, down insulation, skis and expedition kits with cart and checkout.',
        'AETHER PEAK — магазин технической альпийской одежды: 3L-куртки, пуховое утепление, лыжи и экспедиционные наборы с корзиной и оформлением заказа.',
      ],
      sections: [['hero', { variant: AETHER_VARIANT }]],
    }],
    forms: [{
      id: AETHER_FORM_ID, endpoint: '', notifyEmail: '',
      submitLabel: L('Join', 'Подписаться'),
      successMessage: L('Welcome to Aether Peak! Code PEAK15 unlocked.', 'Добро пожаловать в Aether Peak! Промокод PEAK15 активирован.'),
      fields: [
        { name: 'email', type: 'email', label: L('Email', 'Email'), required: true, maxLength: 160 },
      ],
    }],
    themePatch: {
      colors: { ...AETHER_COLORS },
    },
  }), options);
  site.layout.footer = null;
  for (const [key, data] of Object.entries(photos))
    site.assets.push({ path: '/assets/img/aether-peak-' + key + '.webp', mime: 'image/webp', data });
  return site;
}
