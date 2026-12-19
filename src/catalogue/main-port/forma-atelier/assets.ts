// Stage 2.3: the assets live as binary files in ./assets/ instead of base64 text in this module.
// Vite's `?inline` import turns each file back into a base64 data URL at build time (SVG, which Vite would
// URL-encode instead, is read with `?raw` and base64-encoded here), so the model receives exactly the
// same base64 strings as before (site.json, all exports and the published site stay byte-identical).
import arcChair from './assets/arc-chair.webp?inline';
import aureaLamp from './assets/aurea-lamp.webp?inline';
import donChair from './assets/don-chair.webp?inline';
import formaSans from './assets/forma-sans.ttf?inline';
import formaSerif from './assets/forma-serif.ttf?inline';
import icons from './assets/icons.svg?raw';
import lineLamp from './assets/line-lamp.webp?inline';
import nonnaLamp from './assets/nonna-lamp.webp?inline';
import orbitLounge from './assets/orbit-lounge.webp?inline';
import sittingBull from './assets/sitting-bull.webp?inline';
import travertineStory from './assets/travertine-story.webp?inline';
import xlineTable from './assets/xline-table.webp?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

function inlined(file: string, mime: string, url: string): MainPortAsset {
  const prefix = `data:${mime};base64,`;
  if (!url.startsWith(prefix)) throw new Error(`forma-atelier: ${file} was not inlined as ${mime} base64`);
  return { file, mime, data: url.slice(prefix.length) };
}

function text(file: string, mime: string, source: string): MainPortAsset {
  let binary = '';
  for (const byte of new TextEncoder().encode(source)) binary += String.fromCharCode(byte);
  return { file, mime, data: btoa(binary) };
}

export const ASSETS: readonly MainPortAsset[] = [
  inlined('arc-chair.webp', 'image/webp', arcChair),
  inlined('aurea-lamp.webp', 'image/webp', aureaLamp),
  inlined('don-chair.webp', 'image/webp', donChair),
  inlined('forma-sans.ttf', 'font/ttf', formaSans),
  inlined('forma-serif.ttf', 'font/ttf', formaSerif),
  text('icons.svg', 'image/svg+xml', icons),
  inlined('line-lamp.webp', 'image/webp', lineLamp),
  inlined('nonna-lamp.webp', 'image/webp', nonnaLamp),
  inlined('orbit-lounge.webp', 'image/webp', orbitLounge),
  inlined('sitting-bull.webp', 'image/webp', sittingBull),
  inlined('travertine-story.webp', 'image/webp', travertineStory),
  inlined('xline-table.webp', 'image/webp', xlineTable),
];
