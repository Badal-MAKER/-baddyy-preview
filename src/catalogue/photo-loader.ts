/**
 * Загрузка фото шаблонов по требованию (шаг 4, см. build/external-photos.ts). В production-сборке модули фото — заглушки:
 * их экспорты пусты, пока не вызван `ensurePhotos()`. В тестах и `vite dev` заглушек нет, и `ensurePhotos()` сразу готов.
 * Сборка шаблона (`template.build`) синхронна, поэтому всё, что строит шаблон (демо, создание проекта, ИИ), сначала ждёт
 * `ensurePhotos(templateId)`.
 */
import photoMap from './photo-map.json';
import { rememberAssetSource } from './asset-sources';

// SOLARIS RIVIERA and AURA SKYLINE are registered at runtime by main's assets/luxury hook and carry no bundled photos.
const PHOTO_MAP: Record<string, string[]> = {
  // Templates added on main with their own resources (assets/*/register*.js) need no catalogue photo modules.
  // Missing here = the loader fetches every template's photos (SOIRÉE demo pulled 35 MB before this entry).
  'soiree-atelier': [], 'valmont-palace': [], 'chroma-live': [],
  'solis-med': [], 'lumin-dental': [], 'medcore-tech': [],
  'prism-flow': [], 'solaris-riviera': [], 'aura-skyline': [], 'forma-atelier': [], 'nova-pulse-landing': [],
  ...photoMap };

/** Тот же заполнитель, что ставит build/external-photos.ts (проверяется в tests/photo-map.test.ts). */
export const PHOTO_PLACEHOLDER = 'UklGRgAAAABXRUJQVlA4IA==';

/** Шаблон записи проекта: новый формат (`projectState.templateId`) и старый (`meta.templateId`). */
export function recordTemplateId(raw: string): string | undefined {
  try {
    const record = JSON.parse(raw) as { projectState?: { templateId?: unknown }; meta?: { templateId?: unknown } } | null;
    const id = record?.projectState?.templateId ?? record?.meta?.templateId;
    return typeof id === 'string' ? id : undefined;
  } catch { return undefined; }
}

/** Сайт, собранный до загрузки фото, нельзя сохранять или экспортировать: в нём заполнители вместо изображений. */
export function assertPhotosLoaded(site: unknown) {
  if (JSON.stringify(site).includes(PHOTO_PLACEHOLDER)) throw new Error('Template photos are not loaded yet');
}

const templateResources = new Map<string, string>();
const loaders = new Map<string, () => Promise<void>>();
const loading = new Map<string, Promise<void>>();

export function registerPhotoModule(key: string, load: () => Promise<void>) {
  loaders.set(key, load);
}

/** Lazily install a template-specific renderer before resolving its embedded media. */
export function registerTemplateResource(templateId: string, init: () => Promise<void>) {
  const key = `template:${templateId}`;
  templateResources.set(templateId, key);
  loaders.set(key, init);
}

/** Переносит загруженные данные в объекты заглушки на месте (их могли запомнить при запуске); строки заменяются. */
export function fillPhotos<T>(target: T, source: T): T {
  if (target && source && typeof target === 'object' && typeof source === 'object') {
    for (const key of Object.keys(source) as (keyof T)[]) target[key] = fillPhotos(target[key], source[key]);
    return target;
  }
  return source;
}

/** Байты WebP-файла обратно в ту же строку base64, что была в модуле. */
export async function readPhoto(url: string): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Photo ${url}: HTTP ${response.status}`);
  const bytes = new Uint8Array(await response.arrayBuffer());
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const data = btoa(binary);
  try { rememberAssetSource(data, new URL(url, globalThis.location?.href).href); } catch { /* no base URL: keep inlining */ }
  return data;
}

function load(key: string): Promise<void> {
  let pending = loading.get(key);
  if (!pending) {
    pending = loaders.get(key)!().catch((error: unknown) => { loading.delete(key); throw error; });
    loading.set(key, pending);
  }
  return pending;
}

/**
 * Загружает фото, нужные шаблону (карта `photo-map.json` со всеми шаблонами каталога, её проверяет tests/photo-map.test.ts).
 * Без id или для id вне карты (снятый шаблон, старый проект) загружаются все модули фото.
 */
export async function ensurePhotos(templateId?: string): Promise<void> {
  const mapped = templateId ? (PHOTO_MAP as Record<string, string[]>)[templateId] : undefined;
  const resources = templateId && mapped ? [templateResources.get(templateId)] : [...templateResources.values()];
  await Promise.all(resources.filter((key): key is string => !!key).map(load));
  const keys = mapped ?? [...loaders.keys()];
  await Promise.all(keys.filter((key) => loaders.has(key)).map(load));
}

