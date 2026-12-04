// Каталог шаблонов 2026: пакеты шаблонов и выпуск «catalogue-five» из опубликованной сборки,
// подключённые к движку исходников. Пакеты получают объект core с теми же полями, что и
// в сжатой сборке (b5, bx, S, bn, bX, cd, bL, bJ, bN), поэтому их файлы перенесены без изменений.
import { assertSite, BOUND_VARIANTS, buildTemplate, contactForm, h, raw, RENDERERS, SECTION_TYPES, SECTIONS, TEMPLATES, type TemplateInfo } from '../core';
import { editionTemplates, registerPacks, type LegacyCore } from './legacy/register.js';
import { CATALOGUE_ORDER } from './order';

export function buildCatalogue(): TemplateInfo[] {
  const core: LegacyCore = { b5: [], bx: [], S: SECTIONS, bn: RENDERERS, bX: h, cd: raw, bL: buildTemplate, bJ: assertSite, bN: contactForm };
  const base = new Map(SECTION_TYPES.map((type) => [type, new Set(SECTIONS[type].variants)]));
  core.b5.push(...editionTemplates(core));
  registerPacks(core);
  for (const type of SECTION_TYPES) {
    const added = SECTIONS[type].variants.filter((v) => !base.get(type)!.has(v));
    if (added.length) BOUND_VARIANTS[type] = new Set([...(BOUND_VARIANTS[type] ?? []), ...added]);
  }
  const byId = new Map<string, TemplateInfo>();
  for (const t of [...core.b5, ...core.bx]) if (!byId.has(t.id)) byId.set(t.id, t);
  const rank = new Map(CATALOGUE_ORDER.map((id, i) => [id, i]));
  return [...byId.values()].sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity));
}

let installed = false;
/** Заполняет TEMPLATES один раз; повторный вызов ничего не меняет. */
export function installCatalogue(): void {
  if (installed) return;
  installed = true;
  TEMPLATES.splice(0, TEMPLATES.length, ...buildCatalogue());
}

installCatalogue();
