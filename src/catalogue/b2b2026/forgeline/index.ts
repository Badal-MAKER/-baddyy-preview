import type { TemplateInfo } from '../../../core';
import { spec } from './content';
import { makeB2BRuntime } from '../runtime';

const rt = makeB2BRuntime(spec);

export function registerForgeline() {
  rt.registerB2XTemplates();
}

export const forgeline: TemplateInfo = {
  id: spec.id,
  category: 'b2b',
  name: { en: spec.name[0], ru: spec.name[1] },
  lead: { formId: 'brief' },
  description: { en: spec.description[0], ru: spec.description[1] },
  build: (options) => rt.buildB2X(options),
};

export function addForgelineToNext(files: Map<string, string | Uint8Array>, _site?: ReturnType<TemplateInfo['build']>) {
  rt.addB2BRendererToNext(files);
}
