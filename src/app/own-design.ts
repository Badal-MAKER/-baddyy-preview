/**
 * Templates with their own built-in design: switching the global Theme panel barely changes
 * how they look. The Theme panel shows a clear note so a person does not wonder why nothing happens.
 * Legacy store templates (field-standard, forgefield, object-mobile, prism-beauty) support the
 * Theme panel via src/catalogue/legacy/theme-bridge.ts, and all single-file estates and shops
 * (aether-peak, archive-objects, botanical-alchemy, neo-labs, vibe-cart) are editable through the
 * Kit panel and excluded from this set.
 */
export const PREVIEW_ONLY_TEMPLATES: ReadonlySet<string> = new Set();

export const OWN_DESIGN: ReadonlySet<string> = new Set([
  'pop-arcade-studio',
  'orbit-pulse-explorer',
  'vortex-labs',
  ...PREVIEW_ONLY_TEMPLATES,
]);
