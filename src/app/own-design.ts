/**
 * Templates with their own built-in design: switching the global Theme panel barely changes
 * how they look. The Theme panel shows a clear note so a person does not wonder why nothing happens.
 * All legacy templates (field-standard, forgefield, object-mobile, prism-beauty, pop-arcade-studio,
 * orbit-pulse-explorer, vortex-labs) now support the Theme panel via src/catalogue/legacy/theme-bridge.js,
 * and all single-file estates and shops are editable through the Kit panel.
 */
export const PREVIEW_ONLY_TEMPLATES: ReadonlySet<string> = new Set();

export const OWN_DESIGN: ReadonlySet<string> = new Set([...PREVIEW_ONLY_TEMPLATES]);
