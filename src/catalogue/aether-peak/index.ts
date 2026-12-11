import type * as Runtime from './runtime';
import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const aetherId = 'aether-peak';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerAetherPeak();
}

registerTemplateResource(aetherId, load);
if (import.meta.env.MODE === 'test') await load();

export const aetherPeak: TemplateInfo = {
  id: aetherId,
  category: 'ecommerce',
  name: { en: 'AETHER PEAK', ru: 'AETHER PEAK' },
  description: {
    en: 'Technical alpine & ski outerwear: storefront, catalogue, product page, tech lab and checkout — a complete single-file shop.',
    ru: 'Техническая альпийская и лыжная экипировка: витрина, каталог, карточка товара, тех-лаборатория и оформление заказа — магазин в одном файле.',
  },
  exports: ['html', 'php'],
  build(options) {
    if (!runtime) throw new Error('AETHER PEAK resources have not loaded');
    return runtime.buildAetherPeak(options);
  },
};
