import * as photo from './photos.js';
import {installFull} from './full.js';
import {registerTemplateResource} from '../photo-loader';
// Self-hosted fonts load with the template (demo, new project, reopened project), not with the catalogue.
let fontCss = '';
async function loadFonts(){ fontCss = (await import('./fonts.js')).default; }
registerTemplateResource('priboy-restaurant', loadFonts);
if (import.meta.env?.MODE === 'test') await loadFonts();
// Геттеры: в production фото подгружаются по требованию, и значения читаются в момент сборки шаблона.
export function registerPriboy(core){installFull(core,{get hero(){return photo.hero},get chef(){return photo.chef},get interior(){return photo.interior},get 'dish-1'(){return photo.dish_1},get 'dish-2'(){return photo.dish_2}},()=>fontCss);}
