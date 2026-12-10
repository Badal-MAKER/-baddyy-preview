import type * as Runtime from './runtime';
import type { Site, TemplateInfo } from '../../core';
import { registerTemplateResource } from '../photo-loader';

const auraId = 'aura-studio';
let runtime: typeof Runtime | undefined;
async function load() {
  runtime = await import('./runtime');
  runtime.registerAuraTemplates();
}

registerTemplateResource(auraId, load);
if (import.meta.env.MODE === 'test') await load();

export function isAuraTemplate(id: string | undefined) {
  return id === auraId;
}

export const auraStudio: TemplateInfo = {
  id: auraId, category: 'agency', name: { en: 'AURA STUDIO', ru: 'AURA STUDIO' },
  lead: { formId: 'brief' },
  description: {
    en: 'Full-cycle digital agency: flagship websites, branding and performance marketing with an interactive estimate calculator.',
    ru: 'Digital-агентство полного цикла: флагманские сайты, брендинг и перформанс-маркетинг с интерактивным калькулятором сметы.',
  },
  build(options) {
    if (!runtime) throw new Error('AURA STUDIO resources have not loaded');
    return runtime.buildAura(options);
  },
};

export function addAuraStudioToNext(files: Map<string, string | Uint8Array>, site: Site) {
  const used = site.pages.some(page => page.sections.some(section => section.variant === auraId));
  if (!used) return;
  if (!runtime) throw new Error('AURA STUDIO resources have not loaded');
  runtime.addAuraRendererToNext(files);
}
