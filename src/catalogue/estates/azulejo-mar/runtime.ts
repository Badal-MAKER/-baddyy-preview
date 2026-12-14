import { registerEstate, buildEstate } from '../runtime';
import { photos } from './photos.js';
import en from './site.en.html?raw';
import ru from './site.ru.html?raw';
import kitJson from './kit.json?raw';
import type { KitManifest } from '../kit';

const kit = JSON.parse(kitJson) as KitManifest;

export const register = () => registerEstate('azulejo-mar', { pages: { en, ru }, photos, kit });
export const build = (options?: { locales?: string[]; name?: string }) => buildEstate('azulejo-mar', options);
