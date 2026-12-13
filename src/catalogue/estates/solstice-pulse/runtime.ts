import { registerEstate, buildEstate } from '../runtime';
import { photos } from './photos.js';
import en from './site.en.html?raw';
import ru from './site.ru.html?raw';

export const register = () => registerEstate('solstice-pulse', { pages: { en, ru }, photos });
export const build = (options?: { locales?: string[]; name?: string }) => buildEstate('solstice-pulse', options);
