import { registerEstate, buildEstate } from '../runtime';
import { photos } from './photos.js';
import en from './site.en.html?raw';
import ru from './site.ru.html?raw';

export const register = () => registerEstate('azulejo-mar', { pages: { en, ru }, photos });
export const build = (options?: { locales?: string[]; name?: string }) => buildEstate('azulejo-mar', options);
