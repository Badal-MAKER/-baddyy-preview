import type * as Runtime from './runtime';
import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const botanicalId = 'botanical-alchemy';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerBotanicalAlchemy();
}

registerTemplateResource(botanicalId, load);
if (import.meta.env.MODE === 'test') await load();

export const botanicalAlchemy: TemplateInfo = {
  id: botanicalId,
  category: 'ecommerce',
  name: { en: 'BOTANICAL ALCHEMY', ru: 'BOTANICAL ALCHEMY' },
  description: {
    en: 'Botanical gastronomy storefront: spatial home with sensory radar, molecular flavor catalog, 360° terroir sphere, alchemist cart and a mobile gesture dock — a complete single-file shop.',
    ru: 'Витрина ботанической гастрономии: пространственная главная с сенсорным радаром, молекулярный каталог вкусов, 360°-сфера терруара, корзина алхимика и мобильный док жестов — магазин в одном файле.',
  },
  exports: ['html', 'php'],
  build(options) {
    if (!runtime) throw new Error('BOTANICAL ALCHEMY resources have not loaded');
    return runtime.buildBotanicalAlchemy(options);
  },
};
