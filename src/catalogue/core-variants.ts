// Layouts of the engine itself, remembered before any template pack adds its own: the catalogue imports this first.
import { SECTION_TYPES, SECTIONS } from '../core';

export const CORE_VARIANTS = new Map<string, ReadonlySet<string>>(SECTION_TYPES.map((type) => [type, new Set(SECTIONS[type].variants)]));
