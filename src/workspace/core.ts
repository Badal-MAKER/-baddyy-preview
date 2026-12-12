/**
 * Entry `assets/core-*.js` for main's checks (scripts/run-main-checks.mjs): the workspace core API with main's export
 * names (core-api.ts) plus the whole template catalogue, installed on import so the entry works on a clean page.
 */
import '../catalogue';
export * from './core-api';
