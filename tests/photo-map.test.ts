// Шаг 4: карта «шаблон → модули фото» (src/catalogue/photo-map.json) для загрузки фото по требованию.
// В карте все шаблоны каталога (у шаблона без фото — пустой список). Модуль нужен шаблону, если хотя бы одна его строка base64 WebP попадает в site.json шаблона (ru+en и en+ru).
// Обновить карту: UPDATE_PHOTO_MAP=1 npx vitest run tests/photo-map.test.ts
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';
import { B64, isWebp, joinBase64, mediaExt, photoModule, PHOTO_PLACEHOLDER } from '../build/external-photos';
import { PHOTO_PLACEHOLDER as RUNTIME_PLACEHOLDER } from '../src/catalogue/photo-loader';
import { renderDocument, TEMPLATES } from '../src/core';
import '../src/catalogue';

const root = join(import.meta.dirname, '..');
const mapFile = join(root, 'src/catalogue/photo-map.json');

function files(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : path.endsWith('.js') ? [path] : [];
  });
}

describe('photo map', () => {
  it('uses one placeholder in the build plugin and at runtime', () => {
    expect(RUNTIME_PLACEHOLDER).toBe(PHOTO_PLACEHOLDER);
    expect(isWebp(Buffer.from(PHOTO_PLACEHOLDER, 'base64'))).toBe(true);
  });

  it('lists the photo modules each template needs', () => {
    const owner = new Map<string, string>();
    for (const file of files(join(root, 'src/catalogue'))) {
      const code = joinBase64(readFileSync(file, 'utf8'));
      if (!photoModule(code)) continue;
      for (const m of code.matchAll(B64)) if (mediaExt(Buffer.from(m[3]!, 'base64'))) owner.set(m[3]!, relative(root, file));
    }
    expect(owner.size).toBeGreaterThan(100);
    const map: Record<string, string[]> = {};
    for (const template of TEMPLATES) {
      const sites = [template.build({ locales: ['ru', 'en'] }), template.build({ locales: ['en', 'ru'] })];
      // Rendered pages too: some templates keep a photo in their own layout code, not in the site data.
      const pages = sites.flatMap((site) => site.pages.map((page) => renderDocument(site, page, { target: 'html', locale: site.meta.defaultLocale })));
      const json = JSON.stringify(sites) + pages.join('');
      const used = new Set<string>();
      for (const run of json.match(/[A-Za-z0-9+/]{1000,}={0,2}/g) ?? []) { const key = owner.get(run); if (key) used.add(key); }
      map[template.id] = [...used].sort();
    }
    const text = JSON.stringify(map, null, 1) + '\n';
    if (process.env.UPDATE_PHOTO_MAP) writeFileSync(mapFile, text);
    expect(readFileSync(mapFile, 'utf8')).toBe(text);
  }, 120000);
});
