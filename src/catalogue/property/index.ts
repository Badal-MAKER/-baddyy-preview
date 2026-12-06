import type { Site, TemplateInfo } from '../../core';
import type * as Runtime from './runtime';
import { registerTemplateResource } from '../photo-loader';

const ids = ['common-hours', 'dockline'];
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerPropertyTemplates();
}
ids.forEach(id => registerTemplateResource(id, load));
if (import.meta.env.MODE === 'test') await load();

export function isPropertyTemplate(id: string | undefined) {
  return id !== undefined && ids.includes(id);
}
export const propertyTemplates: TemplateInfo[] = [
  ['common-hours', 'COMMON HOURS', 'Furnished rentals, date-based availability and a detailed stay estimate.', 'Меблированная аренда, доступность на выбранные даты и подробный расчёт.'],
  ['dockline', 'DOCKLINE', 'Industrial properties, a site requirements check and broker viewing requests.', 'Склады и производственные площадки, проверка требований и заявки на осмотр.'],
].map(([id,name,en,ru]) => ({
  id:id!,category:'realestate',name:{en:name!,ru:name!}, description:{en:en!,ru:ru!},
  lead:{formId:'property-request'},
  build(options) {
    if (!runtime) throw new Error('Property template resources have not loaded');
    return runtime.buildProperty(id!, options);
  },
}));

export function addPropertyTemplatesToNext(files: Map<string,string|Uint8Array>, site: Site) {
  const variants = [...new Set(site.pages.flatMap(page => page.sections.map(section => section.variant)))].filter(isPropertyTemplate);
  if (!variants.length) return;
  if (!runtime) throw new Error('Property template resources have not loaded');
  runtime.addPropertyRendererToNext(files, variants);
}
