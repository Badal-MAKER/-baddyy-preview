/**
 * Templates with their own built-in design: switching the global Theme panel barely changes
 * how they look. The Theme panel shows a clear note so a person does not wonder why nothing happens.
 * Legacy store templates (field-standard, forgefield, object-mobile, prism-beauty) now support the
 * Theme panel via src/catalogue/legacy/theme-bridge.ts and are excluded from this set.
 * All single-file estates (arcline, aurelia-medical, mono-volt, vela-nila, urbankey, forma-homes, sola-quarter,
 * solstice-pulse) are editable through the Kit panel and are excluded too.
 */
export const PREVIEW_ONLY_TEMPLATES: ReadonlySet<string> = new Set([
  'aether-peak',
  'neo-labs',
  'vibe-cart',
  'botanical-alchemy',
  'archive-objects',
]);

export const OWN_DESIGN: ReadonlySet<string> = new Set([
  'pop-arcade-studio',
  'orbit-pulse-explorer',
  'vortex-labs',
  ...PREVIEW_ONLY_TEMPLATES,
]);
