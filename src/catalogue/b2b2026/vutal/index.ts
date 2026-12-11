import type { TemplateInfo } from '../../../core';
import { registerTemplateResource } from '../../photo-loader';
import type * as Pack from './pack';

const ID = 'b2b-vutal';
let pack: typeof Pack | undefined;

async function load() {
  pack = await import('./pack');
  pack.runtime.registerB2XTemplates();
}

// Фото грузятся по требованию (photo-map.json): сборка шаблона доступна после ensurePhotos(ID).
registerTemplateResource(ID, load);
if (import.meta.env.MODE === 'test') await load();

export const vutal: TemplateInfo = {
  id: ID,
  category: 'b2b',
  name: { en: 'VUTAL', ru: 'VUTAL' },
  lead: { formId: 'brief' },
  description: {
    en: 'Physical commodities trading house: sulphur, coal, copper, fuels and cocoa with trade lanes, a shipment tracker and gated market research. Five pages with real cargo photos.',
    ru: 'Торговый дом физических сырьевых товаров: сера, уголь, медь, топливо и какао, торговые маршруты, трекер отгрузки и аналитика по email. Пять страниц с фотографиями грузов.',
  },
  build(options) {
    if (!pack) throw new Error('VUTAL resources have not loaded');
    return pack.runtime.buildB2X(options);
  },
};

export function addVutalToNext(files: Map<string, string | Uint8Array>) {
  if (!pack) throw new Error('VUTAL resources have not loaded');
  pack.runtime.addB2BRendererToNext(files);
}
