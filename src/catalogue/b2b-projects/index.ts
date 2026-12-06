import type * as Runtime from './runtime';
import type { Site, TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const fieldstandId = 'fieldstand-exhibits';
const gridformId = 'gridform-energy';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerProjectTemplates();
}

for (const id of [fieldstandId, gridformId]) registerTemplateResource(id, load);
if (import.meta.env.MODE === 'test') await load();

export function isB2bProjectTemplate(id: string | undefined) {
  return id === fieldstandId || id === gridformId;
}

export const fieldstandExhibits: TemplateInfo = {
  id: fieldstandId, category: 'b2b', name: { en: 'FIELDSTAND EXHIBITS', ru: 'FIELDSTAND EXHIBITS' },
  lead: { formId: 'project-request' },
  description: {
    en: 'Exhibition stand systems, project gallery and a staged project brief with a demo quote.',
    ru: 'Выставочные стенды, галерея проектов и пошаговый бриф с демонстрационной сметой.',
  },
  build(options) {
    if (!runtime) throw new Error('FIELDSTAND EXHIBITS resources have not loaded');
    return runtime.buildProject(fieldstandId, options);
  },
};

export const gridformEnergy: TemplateInfo = {
  id: gridformId, category: 'b2b', name: { en: 'GRIDFORM ENERGY', ru: 'GRIDFORM ENERGY' },
  lead: { formId: 'project-request' },
  description: {
    en: 'Commercial solar and storage with a multi-site scenario calculator and assessment requests.',
    ru: 'Солнечная генерация и накопители, сравнение объектов и заявки на обследование.',
  },
  build(options) {
    if (!runtime) throw new Error('GRIDFORM ENERGY resources have not loaded');
    return runtime.buildProject(gridformId, options);
  },
};

export function addB2bProjectsToNext(files: Map<string, string | Uint8Array>, site: Site) {
  const variants = [...new Set(site.pages.flatMap(page => page.sections.map(section => section.variant)))].filter(isB2bProjectTemplate);
  if (!variants.length) return;
  if (!runtime) throw new Error('B2B project template resources have not loaded');
  runtime.addProjectRendererToNext(files, variants);
}
