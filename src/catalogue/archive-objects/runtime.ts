import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type TemplateInfo } from '../../core';
import { makeArchiveObjectsRenderer, ARCHIVE_OBJECTS_VARIANT } from './render';
import { photos } from './photos.js';
import siteHtml from './site.html?raw';

export const archiveObjects: TemplateInfo = {
  id: 'archive-objects',
  category: 'ecommerce',
  name: { en: 'ARCHIVE OBJECTS', ru: 'ARCHIVE OBJECTS' },
  description: {
    en: "Gallery-style design objects store: interactive assemblage with hotspots, shop with quick view, product page with bundle builder, shoppable journal and checkout.",
    ru: "Галерейный магазин дизайнерских предметов: интерактивный ассамбляж с точками на фото, каталог с быстрым просмотром, карточка с конструктором набора, журнал с покупками и оформление заказа.",
  },
  exports: ['html', 'php'],
  build: buildArchiveObjects,
};

export function registerArchiveObjects(): void {
  if (SECTIONS.hero.variants.includes(ARCHIVE_OBJECTS_VARIANT)) return;
  const previous = RENDERERS.hero;
  const render = makeArchiveObjectsRenderer(h, raw, siteHtml, Object.keys(photos));
  RENDERERS.hero = (section, ctx) => (section.variant === ARCHIVE_OBJECTS_VARIANT ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(ARCHIVE_OBJECTS_VARIANT);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), ARCHIVE_OBJECTS_VARIANT]);
}

export function buildArchiveObjects(options: { locales?: string[]; name?: string } = {}) {
  if (!SECTIONS.hero.variants.includes(ARCHIVE_OBJECTS_VARIANT)) throw new Error('ARCHIVE OBJECTS runtime is not registered yet');
  // Одна секция hero с вариантом archive-objects: рендерер отдаёт разметку статического файла целиком,
  // поэтому заголовок/подвал платформы отключены (noHeader + footer=null) — как у AETHER PEAK.
  const site = buildTemplate(() => ({
    id: 'archive-objects',
    name: 'ARCHIVE OBJECTS',
    preset: 'midnight',
    noHeader: true,
    org: { type: 'Organization', name: 'ARCHIVE OBJECTS', address: 'Jakarta, Indonesia' },
    nav: [],
    pages: [{
      slug: '',
      title: ["ARCHIVE OBJECTS — Readymade Assemblages & Design Objects", "ARCHIVE OBJECTS — ассамбляжи из реди-мейдов и дизайнерские предметы"],
      description: ["ARCHIVE OBJECTS — limited-edition readymade assemblages and design objects: interactive totems, shop, journal, cart and checkout.", "ARCHIVE OBJECTS — лимитированные ассамбляжи из реди-мейдов и дизайнерские предметы: интерактивные композиции, каталог, журнал, корзина и оформление заказа."],
      sections: [['hero', { variant: ARCHIVE_OBJECTS_VARIANT }]],
    }],
    themePatch: {
      colors: {"background": "#E8EBED", "surface": "#FFFFFF", "text": "#1C1E20", "primary": "#2A2C2E", "accent": "#C9741C", "secondary": "#FFFFFF", "muted": "#63686E"},
    },
  }), options);
  site.layout.footer = null;
  for (const [key, data] of Object.entries(photos))
    site.assets.push({ path: '/assets/img/archive-objects-' + key + '.webp', mime: 'image/webp', data });
  return site;
}
