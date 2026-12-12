import type * as Runtime from './runtime';
import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const templateId = 'archive-objects';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerArchiveObjects();
}

registerTemplateResource(templateId, load);
if (import.meta.env.MODE === 'test') await load();

export const archiveObjects: TemplateInfo = {
  id: 'archive-objects',
  category: 'ecommerce',
  name: { en: 'ARCHIVE OBJECTS', ru: 'ARCHIVE OBJECTS' },
  description: {
    en: "Gallery-style design objects store: interactive assemblage with hotspots, shop with quick view, product page with bundle builder, shoppable journal and checkout.",
    ru: "Галерейный магазин дизайнерских предметов: интерактивный ассамбляж с точками на фото, каталог с быстрым просмотром, карточка с конструктором набора, журнал с покупками и оформление заказа.",
  },
  exports: ['html', 'php'],
  build(options) {
    if (!runtime) throw new Error('ARCHIVE OBJECTS resources have not loaded');
    return runtime.buildArchiveObjects(options);
  },
};
