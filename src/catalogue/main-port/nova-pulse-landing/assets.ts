// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import LiberationMonoRegular from './assets/LiberationMono-Regular.woff2?inline';
import LiberationSansBold from './assets/LiberationSans-Bold.woff2?inline';
import LiberationSansRegular from './assets/LiberationSans-Regular.woff2?inline';
import featureAnalytics from './assets/feature-analytics.webp?inline';
import heroVisual from './assets/hero-visual.webp?inline';
import showcase1 from './assets/showcase-1.webp?inline';
import showcase2 from './assets/showcase-2.webp?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`nova-pulse-landing: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('LiberationMono-Regular.woff2', 'font/woff2', LiberationMonoRegular),
  inlined('LiberationSans-Bold.woff2', 'font/woff2', LiberationSansBold),
  inlined('LiberationSans-Regular.woff2', 'font/woff2', LiberationSansRegular),
  inlined('feature-analytics.webp', 'image/webp', featureAnalytics),
  inlined('hero-visual.webp', 'image/webp', heroVisual),
  inlined('showcase-1.webp', 'image/webp', showcase1),
  inlined('showcase-2.webp', 'image/webp', showcase2),
];
