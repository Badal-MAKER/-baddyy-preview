// Next.js export files of individual templates, registered with the export pipeline when the catalogue loads
// (same order as before the catalogue became lazy). See registerNextAddons in src/export/next.ts.
import { addPropertyTemplatesToNext } from './property';
import { addB2bProjectsToNext } from './b2b-projects';
import { addAuraStudioToNext } from './aura-studio';
import { addNovaFlowToNext } from './b2b2026/nova-flow';
import { addForgelineToNext } from './b2b2026/forgeline';
import { addVolumeToNext } from './volume';
import { addTradeToNext } from './trade';
import { addLearnifyToNext } from './learnify';
import { addClarityToNext } from './clarity';
import { addAetherToNext } from './legacy/aether/next-export.js';
import { addForgefieldToNext } from './legacy/forgefield/next-export.js';
import { addFieldStandardToNext } from './legacy/field-standard/next-export.js';
import { addObjectMobileToNext } from './legacy/object-mobile/next-export.js';
import { addPrismToNext } from './legacy/prism-beauty/next-export.js';
import { addUniversalTemplatesToNext } from './universal-next';
import { addOwnTextsToNext } from './own-texts';
import { registerNextAddons } from '../export/next';

registerNextAddons([
  addAetherToNext,
  addClarityToNext,
  addLearnifyToNext,
  addTradeToNext,
  addVolumeToNext,
  addB2bProjectsToNext,
  addAuraStudioToNext,
  (files, site) => { if (site.meta.templateId === 'b2b-nova-flow') addNovaFlowToNext(files); },
  (files, site) => { if (site.meta.templateId === 'b2b-forgeline') addForgelineToNext(files); },
  addPropertyTemplatesToNext,
  addForgefieldToNext,
  addFieldStandardToNext,
  addObjectMobileToNext,
  addPrismToNext,
  addUniversalTemplatesToNext,
  addOwnTextsToNext,
]);
