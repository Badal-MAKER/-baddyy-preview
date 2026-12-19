// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import diningBar from './assets/dining-bar.jpg?inline';
import heroAlpinePalace from './assets/hero-alpine-palace.jpg?inline';
import spaPool from './assets/spa-pool.jpg?inline';
import suiteFireplace from './assets/suite-fireplace.jpg?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`valmont-palace: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('dining-bar.jpg', 'image/jpeg', diningBar),
  inlined('hero-alpine-palace.jpg', 'image/jpeg', heroAlpinePalace),
  inlined('spa-pool.jpg', 'image/jpeg', spaPool),
  inlined('suite-fireplace.jpg', 'image/jpeg', suiteFireplace),
];
