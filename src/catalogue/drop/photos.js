// Серия «drop» каталога 2026: реалистичные фото собраны из уже отобранных снимков каталога —
// беговой магазин (серия collection) и органическая косметика (legacy/prism-beauty).
// Все значения — сырые base64 WebP (без data-URL префикса), как ожидает сборщик ассетов.
import { photo_collection_run_fitting, photo_next_wave_amateur_runner } from '../collection/photos.js';
import { photos as prism } from '../legacy/prism-beauty/photos.js';

const raw = (s) => String(s).replace(/^data:image\/[a-z]+;base64,/, '');

// PULSE — стритвир: стена кроссовок в магазине (hero) и бегунья на треке (история бренда).
export const pulseHero = raw(photo_collection_run_fitting);
export const pulseStory = raw(photo_next_wave_amateur_runner);

// НЕКТАР — органическая косметика: баночка крема в руке (hero) и съёмка товаров/текстур.
export const nectarHero = prism['hero'];
export const nectarWaterCream = prism['water-cream'];
export const nectarVitaminSerum = prism['vitamin-serum'];
export const nectarBarrierCream = prism['barrier-cream'];
export const nectarDailyCleanser = prism['daily-cleanser'];
export const nectarRoseMist = prism['rose-mist'];
export const nectarBodyLotion = prism['body-lotion'];
export const nectarTextureCream = prism['hero-cream'];
export const nectarTextureDropper = prism['hero-dropper'];
export const nectarTextureMist = prism['hero-mist'];
export const nectarTextureTube = prism['hero-tube'];
