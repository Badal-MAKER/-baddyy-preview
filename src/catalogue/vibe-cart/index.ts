import type * as Runtime from './runtime';
import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const templateId = 'vibe-cart';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerVibeCart();
}

registerTemplateResource(templateId, load);
if (import.meta.env.MODE === 'test') await load();

export const vibeCart: TemplateInfo = {
  id: 'vibe-cart',
  category: 'ecommerce',
  name: { en: 'VIBE CART', ru: 'VIBE CART' },
  description: {
    en: "Neon-pastel sneaker & streetwear drop store: storefront, shop with filters, product page with 360° view, lookbook, journal, checkout and account.",
    ru: "Магазин кроссовок и уличной одежды в неоново-пастельной эстетике: витрина, каталог с фильтрами, карточка с обзором 360°, лукбук, журнал, оформление заказа и личный кабинет.",
  },
  exports: ['html', 'php'],
  build(options) {
    if (!runtime) throw new Error('VIBE CART resources have not loaded');
    return runtime.buildVibeCart(options);
  },
};
