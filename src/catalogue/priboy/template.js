import * as photo from './photos.js';
import {installFull} from './full.js';
// Геттеры: в production фото подгружаются по требованию, и значения читаются в момент сборки шаблона.
export function registerPriboy(core){installFull(core,{get hero(){return photo.hero},get chef(){return photo.chef},get interior(){return photo.interior},get 'dish-1'(){return photo.dish_1},get 'dish-2'(){return photo.dish_2}});}
