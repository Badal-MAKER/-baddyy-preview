import { registerPriboy } from '../priboy/template.js';
// Регистрация шаблонов каталога 2026 в том же порядке, что и в опубликованной сборке
// (assets/catalogue-2026/start.js ветки main). Файлы пакетов перенесены без изменений;
// вместо сжатых экспортов сборки им передаётся объект core с теми же полями.
import { createEdition } from './catalogue-2026/edition.js';
import { registerAether } from './aether/template.js';
import { registerFlagships } from './flagship/template.js';
import { registerMeridian } from './meridian/template.js';
import { registerCommerce } from './commerce/template.js';
import { registerMedical } from './medical/template.js';
import { registerProperty } from './property/template.js';
import { registerHoreca } from './horeca/template.js';
import { registerAgency } from './agency/template.js';
import { registerRealtyStudios } from './realty-studios/template.js';
import { registerLinkBioStudios } from './linkbio-studios/template.js';
import { registerEducationStudios } from './education-studios/template.js';
import { registerLandingStudios } from './landing-studios/template.js';
import { registerApprovedStudios } from './approved-studios/template.js';
import { registerPhaseLime } from './phase-lime/template.js';
import { registerVortex } from './vortex/template.js';
import { registerPopArcade } from './pop-arcade/template.js';
import { registerOrbitPulse } from './orbit-pulse/template.js';
import { registerSprint } from './sprint/template.js';
import { registerForgefield } from './forgefield/template.js';
import { registerFieldStandard } from './field-standard/template.js';
import { registerObjectMobile } from './object-mobile/template.js';
import { registerPrism } from './prism-beauty/template.js';
import { registerCrumb } from './crumb-field/template.js';

export function editionTemplates(core) {
  return createEdition(core.bL, core.bN, core.bJ);
}

export function registerPacks(core) {
  registerAether(core);
  registerFlagships(core);
  registerMeridian(core);
  registerCommerce(core);
  registerMedical(core);
  registerProperty(core);
  registerHoreca(core);
  registerPriboy(core);
  registerAgency(core);
  registerRealtyStudios(core);
  registerLinkBioStudios(core);
  registerEducationStudios(core);
  registerLandingStudios(core);
  registerApprovedStudios(core);
  registerPhaseLime(core);
  registerVortex(core);
  registerPopArcade(core);
  registerOrbitPulse(core);
  registerSprint(core);
}

/** Пакеты, которые в main регистрируются после Trade (start.js): каждый встаёт первым в своей нише. */
export function registerStorePacks(core) {
  registerForgefield(core);
  registerFieldStandard(core);
  registerObjectMobile(core);
  registerPrism(core);
  registerCrumb(core);
}
