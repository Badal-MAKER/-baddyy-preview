// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import heroClinic800 from './assets/hero-clinic-800.webp?inline';
import heroClinic from './assets/hero-clinic.webp?inline';
import heroEditorialV2800 from './assets/hero-editorial-v2-800.webp?inline';
import heroEditorialV2 from './assets/hero-editorial-v2.webp?inline';
import serviceCardio from './assets/service-cardio.webp?inline';
import serviceUltrasound from './assets/service-ultrasound.webp?inline';
import siteSans from './assets/site-sans.woff2?inline';
import spaceAtrium from './assets/space-atrium.webp?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`solis-med: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('hero-clinic-800.webp', 'image/webp', heroClinic800),
  inlined('hero-clinic.webp', 'image/webp', heroClinic),
  inlined('hero-editorial-v2-800.webp', 'image/webp', heroEditorialV2800),
  inlined('hero-editorial-v2.webp', 'image/webp', heroEditorialV2),
  inlined('service-cardio.webp', 'image/webp', serviceCardio),
  inlined('service-ultrasound.webp', 'image/webp', serviceUltrasound),
  inlined('site-sans.woff2', 'font/woff2', siteSans),
  inlined('space-atrium.webp', 'image/webp', spaceAtrium),
];
