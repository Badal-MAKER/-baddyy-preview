// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import heroDental800 from './assets/hero-dental-800.webp?inline';
import heroDental from './assets/hero-dental.webp?inline';
import heroEditorialV2800 from './assets/hero-editorial-v2-800.webp?inline';
import heroEditorialV2 from './assets/hero-editorial-v2.webp?inline';
import serviceAligners from './assets/service-aligners.webp?inline';
import serviceCbct from './assets/service-cbct.webp?inline';
import siteSans from './assets/site-sans.woff2?inline';
import spaceLounge from './assets/space-lounge.webp?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`lumin-dental: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('hero-dental-800.webp', 'image/webp', heroDental800),
  inlined('hero-dental.webp', 'image/webp', heroDental),
  inlined('hero-editorial-v2-800.webp', 'image/webp', heroEditorialV2800),
  inlined('hero-editorial-v2.webp', 'image/webp', heroEditorialV2),
  inlined('service-aligners.webp', 'image/webp', serviceAligners),
  inlined('service-cbct.webp', 'image/webp', serviceCbct),
  inlined('site-sans.woff2', 'font/woff2', siteSans),
  inlined('space-lounge.webp', 'image/webp', spaceLounge),
];
