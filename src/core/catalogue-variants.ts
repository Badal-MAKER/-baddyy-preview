import type { SectionType } from './schema';
import { SECTIONS } from './sections/registry';

/**
 * Раскладки, привязанные к своим шаблонам (их добавляют пакеты каталога 2026: hero «aether», «flagship» и т. п.).
 * Они рисуются только с данными своего шаблона, поэтому в выборе раскладки показываются лишь секции,
 * которые уже в ней. Схема и guardrails по-прежнему принимают их как допустимые значения.
 */
export const BOUND_VARIANTS: Partial<Record<SectionType, Set<string>>> = {};

/** Раскладки, которые можно предложить секции в редакторе. */
export function selectableVariants(type: SectionType, current: string): string[] {
  const bound = BOUND_VARIANTS[type];
  return SECTIONS[type].variants.filter((v) => !bound?.has(v) || v === current);
}
