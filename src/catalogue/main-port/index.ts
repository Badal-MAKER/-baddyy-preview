import type { TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';
import { MAIN_PORT_IDS, MAIN_PORT_SPECS, type MainPortId } from './specs';
import { MAIN_PORT_LEAD_FORM } from './lead-ids';

type Module = { register(): void; build(options?: { locales?: string[]; name?: string }): ReturnType<TemplateInfo['build']> };

const imports: Record<MainPortId, () => Promise<Module>> = {
  'aura-skyline': () => import('./aura-skyline/runtime'),
  'chroma-live': () => import('./chroma-live/runtime'),
  'forma-atelier': () => import('./forma-atelier/runtime'),
  'lumin-dental': () => import('./lumin-dental/runtime'),
  'medcore-tech': () => import('./medcore-tech/runtime'),
  'nova-pulse-landing': () => import('./nova-pulse-landing/runtime'),
  'prism-flow': () => import('./prism-flow/runtime'),
  'soiree-atelier': () => import('./soiree-atelier/runtime'),
  'solaris-riviera': () => import('./solaris-riviera/runtime'),
  'solis-med': () => import('./solis-med/runtime'),
  'valmont-palace': () => import('./valmont-palace/runtime'),
};

const runtimes = new Map<MainPortId, Module>();

async function load(id: MainPortId) {
  const mod = await imports[id]();
  mod.register();
  runtimes.set(id, mod);
}

for (const id of MAIN_PORT_IDS) registerTemplateResource(id, () => load(id));
if (import.meta.env.MODE === 'test') await Promise.all(MAIN_PORT_IDS.map(load));

export const mainPortTemplates: TemplateInfo[] = MAIN_PORT_IDS.map((id) => {
  const spec = MAIN_PORT_SPECS[id];
  return {
    id,
    category: spec.category,
    name: spec.name,
    description: spec.description,
    ...(MAIN_PORT_LEAD_FORM[id] ? { lead: { formId: MAIN_PORT_LEAD_FORM[id]! } } : {}),
    build(options) {
      const runtime = runtimes.get(id);
      if (!runtime) throw new Error(`${spec.name.en} resources have not loaded`);
      return runtime.build(options);
    },
  };
});
