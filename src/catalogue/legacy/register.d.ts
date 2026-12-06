import type { TemplateInfo } from '../../core';
import type { LegacyLead } from '../lead-script';

/** Поля сжатой сборки, через которые пакеты шаблонов обращаются к движку. */
export interface LegacyCore {
  b5: TemplateInfo[];
  bx: TemplateInfo[];
  S: unknown;
  bn: unknown;
  bX: unknown;
  cd: unknown;
  bL: unknown;
  bJ: unknown;
  bN: unknown;
  /** Lead contract v1: client and shared forms for packs that send their own forms. */
  lead: LegacyLead;
}
export function editionTemplates(core: LegacyCore): TemplateInfo[];
export function registerPacks(core: LegacyCore): void;
export function registerStorePacks(core: LegacyCore): void;
