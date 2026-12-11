import type * as Runtime from './runtime';
import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const templateId = 'neo-labs';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerNeoLabs();
}

registerTemplateResource(templateId, load);
if (import.meta.env.MODE === 'test') await load();

export const neoLabs: TemplateInfo = {
  id: 'neo-labs',
  category: 'ecommerce',
  name: { en: 'NEO / LABS', ru: 'NEO / LABS' },
  description: {
    en: "Architectural transparent-chassis tech store: storefront, interactive spec-matrix catalogue, product page with exploded view, checkout and owner dashboard.",
    ru: "Магазин техники в прозрачных корпусах в архитектурном стиле: витрина, интерактивный каталог с фильтрами, карточка с послойной схемой, оформление заказа и панель владельца.",
  },
  exports: ['html', 'php'],
  build(options) {
    if (!runtime) throw new Error('NEO / LABS resources have not loaded');
    return runtime.buildNeoLabs(options);
  },
};
