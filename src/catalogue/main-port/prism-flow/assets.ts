// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time, so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import heroCanvas from './assets/hero-canvas.webp?inline';
import moduleAi from './assets/module-ai.webp?inline';
import moduleMedia from './assets/module-media.webp?inline';
import modulePublish from './assets/module-publish.webp?inline';
import siteSans from './assets/site-sans.woff2?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`prism-flow: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('hero-canvas.webp', 'image/webp', heroCanvas),
  inlined('module-ai.webp', 'image/webp', moduleAi),
  inlined('module-media.webp', 'image/webp', moduleMedia),
  inlined('module-publish.webp', 'image/webp', modulePublish),
  inlined('site-sans.woff2', 'font/woff2', siteSans),
];
