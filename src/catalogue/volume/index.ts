import type * as VolumeRuntime from './runtime';
import type { Site, TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const id = 'volume-studio';
let runtime: typeof VolumeRuntime | undefined;

async function loadRuntime() {
  const loaded = await import('./runtime');
  loaded.registerVolume();
  runtime = loaded;
}

registerTemplateResource(id, loadRuntime);
// Unit tests call the synchronous catalogue builders directly.
if (import.meta.env.MODE === 'test') await loadRuntime();

export const volumePageCount = 25;
export const volumeStudio: TemplateInfo = {
  id, category: 'b2b', name: { en: 'VOLUME STUDIO', ru: 'VOLUME STUDIO' },
  lead: { formId: 'volume-request' },
  description: {
    en: 'Film stages, equipment and production services with a complete shift planner.',
    ru: 'Павильоны, техника и услуги с конструктором съёмочной смены.',
  },
  build(settings) {
    if (!runtime) throw new Error('VOLUME STUDIO resources have not been loaded');
    return runtime.buildVolume(settings);
  },
};

export function addVolumeToNext(files: Map<string, string | Uint8Array>, site: Site) {
  if (!site.pages.some(page => page.sections.some(section => section.variant === id))) return;
  if (!runtime) throw new Error('VOLUME STUDIO resources have not been loaded');
  runtime.addVolumeToNext(files);
}
