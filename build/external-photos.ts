import { createHash } from 'node:crypto';
import type { Plugin } from 'vite';

/**
 * Шаг 4: фото шаблонов из JS в отдельные WebP-файлы с загрузкой по требованию (только `vite build`).
 *
 * Фото лежат в модулях данных (`photos*.js`, `art.js`, `map.js`, …): без импортов, только `export const` / `export default`
 * со строками base64. Такой модуль заменяется заглушкой с теми же экспортами и структурой (строки base64 пустые) и
 * функцией загрузки, зарегистрированной в `src/catalogue/photo-loader.ts`. Загрузка импортирует отдельный чанк: это
 * исходный модуль, где каждая строка base64 WebP заменена байтами из файла `assets/photos/<sha256>.webp`, прочитанными
 * обратно в base64. Байты те же, поэтому site.json, HTML и экспорт не меняются; в главный бандл фото не попадают.
 */
export const B64 = /(['"])(data:image\/webp;base64,)?([A-Za-z0-9+/]{1000,}={0,2})\1/g;
const DATA = '\0photo-data:';
/** Заполнитель до загрузки: непустой корректный base64 (заголовок RIFF/WEBP без данных), проверки при запуске проходят. */
export const PHOTO_PLACEHOLDER = 'UklGRgAAAABXRUJQVlA4IA==';
const MIN_BYTES = 5000;

/** Склеивает base64, разбитый на строки `'…' +\n '…'` (так записаны фото commerce и meridian), в один литерал. */
export function joinBase64(code: string): string {
  const pair = /(['"])([A-Za-z0-9+/]{16,}={0,2})\1\s*\+\s*\1([A-Za-z0-9+/]+={0,2})\1/g;
  let previous;
  do { previous = code; code = code.replace(pair, (_m, q: string, a: string, b: string) => q + a + b + q); } while (code !== previous);
  return code;
}

export function isWebp(bytes: Buffer) {
  return bytes.length > 12 && bytes.toString('latin1', 0, 4) === 'RIFF' && bytes.toString('latin1', 8, 12) === 'WEBP';
}

/** Выносимые медиа: WebP-фото и WebM-видео (шоурилы flagship). */
export function mediaExt(bytes: Buffer): 'webp' | 'webm' | null {
  if (isWebp(bytes)) return 'webp';
  return bytes.length > 4 && bytes.readUInt32BE(0) === 0x1a45dfa3 && bytes.includes('webm') ? 'webm' : null;
}

/** Модуль данных: только экспорты-константы и литералы, без импортов и кода с побочными эффектами. */
export function photoModule(code: string): { names: string[]; hasDefault: boolean } | null {
  if (/^\s*import\s/m.test(code) || /\bexport\s+(?:function|class|let|var|\{|\*)/.test(code)) return null;
  let total = 0;
  for (const m of code.matchAll(B64)) {
    const bytes = Buffer.from(m[3]!, 'base64');
    if (mediaExt(bytes)) total += bytes.length;
  }
  if (total < MIN_BYTES) return null;
  return { names: [...code.matchAll(/\bexport\s+const\s+(\w+)\s*=/g)].map((m) => m[1]!), hasDefault: /\bexport\s+default\b/.test(code) };
}

export function externalPhotos(roots: string[], loader: string): Plugin {
  const sources = new Map<string, string>();
  let command: 'build' | 'serve' = 'serve';
  return {
    name: 'baddyy-external-photos',
    enforce: 'pre',
    configResolved(config) { command = config.command; },
    resolveId(id) { return id.startsWith(DATA) ? id : null; },
    load(id) {
      if (!id.startsWith(DATA)) return null;
      const file = id.slice(DATA.length);
      const code = sources.get(file)!;
      const urls: string[] = [];
      const body = code.replace(B64, (whole, _q: string, prefix: string | undefined, b64: string) => {
        const bytes = Buffer.from(b64, 'base64');
        // Только канонический base64 WebP: обратное кодирование обязано дать ту же строку.
        const ext = mediaExt(bytes);
        if (!ext || bytes.toString('base64') !== b64) return whole;
        const name = `photos/${createHash('sha256').update(bytes).digest('hex').slice(0, 16)}.${ext}`;
        const ref = this.emitFile({ type: 'asset', fileName: `assets/${name}`, source: bytes });
        urls.push(`import.meta.ROLLUP_FILE_URL_${ref}`);
        return `(${prefix ? JSON.stringify(prefix) + ' + ' : ''}__b64[${urls.length - 1}])`;
      }).replace(/\bexport\s+default\b/, 'export const __default =');
      return `import { readPhoto } from ${JSON.stringify(loader)};\nconst __b64 = await Promise.all([${urls.join(', ')}].map(readPhoto));\n${body}`;
    },
    transform(source, id) {
      if (command !== 'build' || !roots.some((root) => id.startsWith(root)) || !/\.js$/.test(id)) return null;
      const code = joinBase64(source);
      const shape = photoModule(code);
      if (!shape) return null;
      sources.set(id, code);
      // Заглушка сохраняет структуру данных (ключи, размеры, массивы) с заполнителем вместо base64: код, который при
      // запуске проверяет или запоминает объекты фото, работает как раньше. Загрузка заполняет те же объекты на месте,
      // а строковые экспорты обновляются через живые привязки.
      const all = [...shape.names, ...(shape.hasDefault ? ['__default'] : [])];
      const stub = code.replace(B64, (whole, quote: string, prefix: string | undefined, b64: string) =>
        mediaExt(Buffer.from(b64, 'base64')) ? quote + (prefix ?? '') + PHOTO_PLACEHOLDER + quote : whole)
        .replace(/\bexport\s+const\s+(\w+)\s*=/g, 'let $1 =').replace(/\bexport\s+default\b/, 'let __default =');
      return {
        code: [
          `import { registerPhotoModule, fillPhotos } from ${JSON.stringify(loader)};`,
          stub,
          `registerPhotoModule(${JSON.stringify(id.slice(id.lastIndexOf('/src/') + 1))}, () => import(${JSON.stringify(DATA + id)}).then((m) => { ${all.map((n) => `${n} = fillPhotos(${n}, m.${n});`).join(' ')} }));`,
          `export { ${[...shape.names, ...(shape.hasDefault ? ['__default as default'] : [])].join(', ')} };`,
        ].join('\n'),
        map: null,
      };
    },
  };
}
