import {S} from '../catalogue-variants-Bpc0RfdG.js';
import {installFull} from './full.js';
import * as core from '../core-DIQtvSQ8.js';
const files = {hero:'hero', chef:'chef', interior:'interior', seabass:'dish-1', crudo:'dish-2'};
async function loadPhoto(file) {
  const response = await fetch(new URL('./photos/'+file+'.webp',import.meta.url));
  if (!response.ok) throw new Error('Priboy photograph unavailable: '+file);
  const blob = await response.blob();
  return new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
const photos = Object.fromEntries(await Promise.all(Object.entries(files).map(async ([key,file]) => [key,await loadPhoto(file)])));
installFull({...core,S},{hero:photos.hero,chef:photos.chef,interior:photos.interior,'dish-1':photos.seabass,'dish-2':photos.crudo});
