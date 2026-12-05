import type { TemplateInfo } from '../../core';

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
}
export function editionTemplates(core: LegacyCore): TemplateInfo[];
export function registerPacks(core: LegacyCore): void;
export function registerStorePacks(core: LegacyCore): void;
