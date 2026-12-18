// Stage 2.2 pilot: the photos live as binary JPEG files in ./assets/ instead of
// base64 text in this module. Vite's `?inline` import turns each file back into a
// data URL at build time, so the model receives the exact same base64 string as
// before (site.json, all exports and the published site stay byte-identical).
import expoHall from './assets/expo-hall.jpg?inline';
import homeAmira from './assets/home-amira.jpg?inline';
import homeElena from './assets/home-elena.jpg?inline';
import homeMarcus from './assets/home-marcus.jpg?inline';
import mainStage from './assets/main-stage.jpg?inline';
import speakerAmara from './assets/speaker-amara.jpg?inline';
import speakerElena from './assets/speaker-elena.jpg?inline';
import speakerMarcus from './assets/speaker-marcus.jpg?inline';
import speakerYuki from './assets/speaker-yuki.jpg?inline';
import venueAtrium from './assets/venue-atrium.jpg?inline';

export interface MainPortAsset { file: string; mime: string; data: string }

const MIME = 'image/jpeg';
const PREFIX = `data:${MIME};base64,`;

function jpeg(file: string, url: string): MainPortAsset {
  if (!url.startsWith(PREFIX)) throw new Error(`chroma-live: ${file} was not inlined as ${MIME} base64`);
  return { file, mime: MIME, data: url.slice(PREFIX.length) };
}

export const ASSETS: readonly MainPortAsset[] = [
  jpeg('expo-hall.jpg', expoHall),
  jpeg('home-amira.jpg', homeAmira),
  jpeg('home-elena.jpg', homeElena),
  jpeg('home-marcus.jpg', homeMarcus),
  jpeg('main-stage.jpg', mainStage),
  jpeg('speaker-amara.jpg', speakerAmara),
  jpeg('speaker-elena.jpg', speakerElena),
  jpeg('speaker-marcus.jpg', speakerMarcus),
  jpeg('speaker-yuki.jpg', speakerYuki),
  jpeg('venue-atrium.jpg', venueAtrium),
];
