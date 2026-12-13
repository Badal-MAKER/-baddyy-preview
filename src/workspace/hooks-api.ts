/**
 * Stable entry `assets/hooks-api-*.js` for template hooks that are added directly to the published site
 * (e.g. assets/luxury/catalogue-hook.js). It exports the same live module instances the app uses, under full names.
 * scripts/main-compat.mjs maps the chunk files those hooks were written against onto this entry with an import map.
 */
export { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, TEMPLATES } from '../core';
export { assertPhotosLoaded, ensurePhotos, fillPhotos, readPhoto, recordTemplateId, registerPhotoModule, registerTemplateResource } from '../catalogue/photo-loader';
export { rememberAssetSource } from '../catalogue/asset-sources';
export { getState, update } from '../app/store';
import { catalogueRequested } from '../app/catalogue-loader';

/** Resolves once every catalogue template is registered (the catalogue loads after the first paint). */
export const catalogueInstalled = () => catalogueRequested.then(() => import('../catalogue')).then(() => undefined);
