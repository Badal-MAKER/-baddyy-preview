// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import corporateBrandEvent from './assets/corporate-brand-event.jpg?inline';
import eveningCandlelight from './assets/evening-candlelight.jpg?inline';
import heroGardenGala from './assets/hero-garden-gala.jpg?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`soiree-atelier: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('corporate-brand-event.jpg', 'image/jpeg', corporateBrandEvent),
  inlined('evening-candlelight.jpg', 'image/jpeg', eveningCandlelight),
  inlined('hero-garden-gala.jpg', 'image/jpeg', heroGardenGala),
];
