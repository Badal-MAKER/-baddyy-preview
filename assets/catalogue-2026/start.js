import { registerPrism } from '../prism-beauty/template.js';
import { registerObjectMobile } from '../object-mobile/template.js';
import { registerFieldStandard } from '../field-standard/template.js';
import { registerForgefield } from '../forgefield/template.js';
import { registerTrade } from '../trade/template.js';
import { registerLearnify } from '../learnify/template.js';
import { mountWorkspace } from "./workspace.js";
import { registerOrbitPulse } from '../orbit-pulse/template.js';
import { registerPopArcade } from '../pop-arcade/template.js';
import { registerVortex } from '../vortex/template.js';
import { registerClarity } from '../clarity/template.js?release=portal';
import { registerSprint } from '../sprint/template.js';
import { registerPhaseLime } from '../phase-lime/template.js';
import { registerApprovedStudios } from '../approved-studios/template.js';
import { registerLandingStudios } from '../landing-studios/template.js';
import { registerEducationStudios } from '../education-studios/template.js';
import { registerLinkBioStudios } from '../linkbio-studios/template.js';
import { registerRealtyStudios } from '../realty-studios/template.js';
import { registerAgency } from '../agency/template.js';
import './project-guidance.js?release=storage-recovery';
import './project-archive-ui.js?release=entry-flow';
import { registerHoreca } from '../horeca/template.js';
import { registerProperty } from '../property/template.js';
import { registerMedical } from '../medical/template.js';
import { registerCommerce } from '../commerce/template.js';
import { registerMeridian } from '../meridian/template.js';
import { registerFlagships } from '../flagship/template.js';
import { createEdition } from './edition.js';
import { registerAether } from '../aether/template.js';
import * as app from '../index-BIh05mbW.js';
import { b5 as catalogue, bJ as validateSite, bL as buildSite, bN as defaultForm } from '../index-BIh05mbW.js';

// Keep the same shared catalogue entries for demos, the editor and project creation.
const replacements = new Map(createEdition(buildSite, defaultForm, validateSite).map(template => [template.id, template]));
const releaseSlots = catalogue.filter(template => template.id.startsWith('catalogue-five-'));
if (releaseSlots.length !== replacements.size || releaseSlots.some(template => !replacements.has(template.id))) {
  throw new Error('The catalogue release slots do not match this edition.');
}
for (const template of releaseSlots) {
  Object.assign(template, replacements.get(template.id));
}

registerAether(app);

registerFlagships(app);

registerMeridian(app);

registerCommerce(app);

registerMedical(app);

registerProperty(app);

registerHoreca(app);

registerAgency(app);

registerRealtyStudios(app);

registerLinkBioStudios(app);

registerEducationStudios(app);

registerLandingStudios(app);

registerApprovedStudios(app);

registerPhaseLime(app);

registerVortex(app);

registerPopArcade(app);

registerOrbitPulse(app);

registerSprint(app);

registerClarity(app);
registerLearnify(app);
registerTrade(app);
registerForgefield(app);
registerFieldStandard(app);
registerObjectMobile(app);

registerPrism(app);

mountWorkspace();
