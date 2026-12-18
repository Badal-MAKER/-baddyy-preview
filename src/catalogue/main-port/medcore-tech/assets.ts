// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import equipMonitor from './assets/equip-monitor.webp?inline';
import equipOrlight from './assets/equip-orlight.webp?inline';
import equipUltrasound from './assets/equip-ultrasound.webp?inline';
import heroEditorialV2800 from './assets/hero-editorial-v2-800.webp?inline';
import heroEditorialV2 from './assets/hero-editorial-v2.webp?inline';
import heroLab800 from './assets/hero-lab-800.webp?inline';
import heroLab from './assets/hero-lab.webp?inline';
import siteSans from './assets/site-sans.woff2?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`medcore-tech: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('equip-monitor.webp', 'image/webp', equipMonitor),
  inlined('equip-orlight.webp', 'image/webp', equipOrlight),
  inlined('equip-ultrasound.webp', 'image/webp', equipUltrasound),
  inlined('hero-editorial-v2-800.webp', 'image/webp', heroEditorialV2800),
  inlined('hero-editorial-v2.webp', 'image/webp', heroEditorialV2),
  inlined('hero-lab-800.webp', 'image/webp', heroLab800),
  inlined('hero-lab.webp', 'image/webp', heroLab),
  inlined('site-sans.woff2', 'font/woff2', siteSans),
];
