/**
 * Templates with their own built-in design: switching the theme barely changes how they look.
 * Measured 2026-12-06 by rendering every template's home page with two opposite themes (Emerald, Midnight)
 * and comparing the first screen: these 7 changed by less than 5% of pixels, all others by much more.
 * The Theme panel says so, so a person does not wonder why nothing happens.
 */
export const OWN_DESIGN: ReadonlySet<string> = new Set(['forgefield', 'object-mobile', 'field-standard', 'pop-arcade-studio', 'orbit-pulse-explorer', 'vortex-labs', 'prism-beauty']);
