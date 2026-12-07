import hero from './photos/hero.webp?inline';
import chef from './photos/chef.webp?inline';
import interior from './photos/interior.webp?inline';
import seabass from './photos/dish-1.webp?inline';
import crudo from './photos/dish-2.webp?inline';

import {installFull} from './full.js';
export function registerPriboy(core){installFull(core,{hero,chef,interior,'dish-1':seabass,'dish-2':crudo});}
