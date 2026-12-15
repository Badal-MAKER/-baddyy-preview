import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';
import { ESTATE_IDS, ESTATES, type EstateId } from './specs';

// Each template loads only its own page, fonts and photos (see ./<id>/runtime.ts).
type Module = { register(): void; build(options?: { locales?: string[]; name?: string }): ReturnType<TemplateInfo['build']> };
const imports: Record<EstateId, () => Promise<Module>> = {
  urbankey: () => import('./urbankey/runtime'),
  'forma-homes': () => import('./forma-homes/runtime'),
  'sola-quarter': () => import('./sola-quarter/runtime'),
  'solstice-pulse': () => import('./solstice-pulse/runtime'),
  'vela-nila': () => import('./vela-nila/runtime'),
  'mono-volt': () => import('./mono-volt/runtime'),
  'azulejo-mar': () => import('./azulejo-mar/runtime'),
  koji: () => import('./koji/runtime'),
  'aurelia-medical': () => import('./aurelia-medical/runtime'),
  arcline: () => import('./arcline/runtime'),
};
const runtimes = new Map<EstateId, Module>();
async function load(id: EstateId) {
  const module = await imports[id]();
  module.register();
  runtimes.set(id, module);
}

for (const id of ESTATE_IDS) registerTemplateResource(id, () => load(id));
if (import.meta.env.MODE === 'test') await Promise.all(ESTATE_IDS.map(load));

export const estateTemplates: TemplateInfo[] = ESTATE_IDS.map((id) => ({
  id,
  category: ESTATES[id].category,
  name: { en: ESTATES[id].name, ru: ESTATES[id].name },
  description: { en: ESTATES[id].summary[0], ru: ESTATES[id].summary[1] },
  lead: { formId: ESTATES[id].form.id },
  exports: ['html', 'php'],
  build(options) {
    const runtime = runtimes.get(id);
    if (!runtime) throw new Error(`${ESTATES[id].name} resources have not loaded`);
    return runtime.build(options);
  },
}));
