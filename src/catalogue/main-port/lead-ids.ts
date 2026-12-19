// TemplateInfo.lead of main-port copies (the first form of MAIN_PORT_FORMS in ./forms.ts). Kept apart from forms.ts so
// the catalogue's main bundle does not carry the forms' live patches; tests/main-port-forms.test.ts keeps both in step.
import type { MainPortId } from './specs';

export const MAIN_PORT_LEAD_FORM: Partial<Record<MainPortId, string>> = {
  'chroma-live': 'chroma-newsletter',
  'nova-pulse-landing': 'nova-brief',
  'prism-flow': 'prism-demo',
  'forma-atelier': 'forma-order',
  'lumin-dental': 'lumin-booking',
  'medcore-tech': 'medcore-quote',
  'solis-med': 'solis-booking',
  'aura-skyline': 'aura-viewing',
  'solaris-riviera': 'solaris-viewing',
  'valmont-palace': 'valmont-booking',
};
