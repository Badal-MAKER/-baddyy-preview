import { registerEstate, buildEstate } from '../runtime';
import type { KitManifest } from '../kit';
import { photos } from './photos.js';
import kit from './kit.json';
import en from './site.en.html?raw';
import ru from './site.ru.html?raw';

export const register = () => registerEstate('solstice-pulse', { pages: { en, ru }, photos, kit: kit as KitManifest });
export const build = (options?: { locales?: string[]; name?: string }) => buildEstate('solstice-pulse', options);
