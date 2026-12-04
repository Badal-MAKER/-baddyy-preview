/** ZIP packaging (fflate, pure JS — identical on Windows, iOS, Android and the web). */
import { strToU8, unzipSync, zipSync, type Zippable } from 'fflate';
import type { FileMap } from './files';

export function zipFiles(files: FileMap, rootFolder = ''): Uint8Array {
  const tree: Zippable = {};
  const prefix = rootFolder ? `${rootFolder.replace(/\/+$/, '')}/` : '';
  for (const [path, content] of [...files.entries()].sort(([a], [b]) => a.localeCompare(b))) {
    // Zip-slip guard: reject absolute paths and '..' segments (but allow names like Next.js '[[...slug]]').
    if (path.startsWith('/') || /^[a-zA-Z]:/.test(path) || path.split(/[\\/]/).some((seg) => seg === '..' || seg === '.')) throw new Error(`Unsafe path in export: ${path}`);
    const bytes = typeof content === 'string' ? strToU8(content) : content;
    // Already-compressed formats are stored, text is deflated.
    const level = /\.(png|jpe?g|webp|avif|woff2?|zip|gz)$/i.test(path) ? 0 : 9;
    tree[prefix + path] = [bytes, { level, mtime: new Date('2026-01-01T00:00:00Z') }];
  }
  return zipSync(tree);
}

export function unzipToMap(data: Uint8Array): Map<string, Uint8Array> {
  return new Map(Object.entries(unzipSync(data)));
}
