// Layouts of the engine itself, remembered before any template pack adds its own. Imported first by the catalogue and by the
// loader that every lazily loaded pack goes through.
import { SECTION_TYPES, SECTIONS } from '../core';

export const CORE_VARIANTS = new Map<string, ReadonlySet<string>>(SECTION_TYPES.map((type) => [type, new Set(SECTIONS[type].variants)]));
