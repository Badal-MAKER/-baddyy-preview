// Статические страницы демо магазинов (public/<магазин>/ и …/ru/) — их открывает окно «Демо» в iframe.
// 1) public совпадает с выводом scripts/build-store-demos.mjs (после правки шаблона: node scripts/build-store-demos.mjs);
// 2) у каждой английской страницы есть русская пара с lang="ru" — число страниц в карточке верно для обоих языков;
// 3) в русских страницах нет английского текста (scripts/ru-leftovers.mjs); латиницей остаются марки и аббревиатуры.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM, VirtualConsole } from 'jsdom';
import { englishStrings } from '../scripts/ru-leftovers.mjs';
// @ts-expect-error The catalogue metadata is a plain JavaScript module.
import { previewMetadata } from '../src/workspace/preview-metadata.js';

const root = join(import.meta.dirname, '..');

it('counts the same 13 ARCLINE demo routes as its manifest and kit', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'public/arcline/manifest.json'), 'utf8'));
  const kit = JSON.parse(readFileSync(join(root, 'src/catalogue/estates/arcline/kit.json'), 'utf8'));
  expect(manifest.pages.map(({id, hash}: {id:string; hash:string}) => [id, hash]))
    .toEqual(kit.pages.map(({id}: {id:string}) => [id, '#/' + id]));
  expect(previewMetadata.arcline.pages).toBe(manifest.pages.length);
  expect(previewMetadata.arcline.pages).toBe(13);
});

it.each([['index.html', 'en'], ['ru/index.html', 'ru']])('keeps the AZULEJO MAR gallery image unset until opened (%s)', (path, lang) => {
  const dom = new JSDOM(readFileSync(join(root, 'public/azulejo-mar', path), 'utf8'), {
    url: 'https://example.test/azulejo-mar/' + path,
    runScripts: 'dangerously',
    virtualConsole: new VirtualConsole(),
    beforeParse(window: Window & typeof globalThis) {
      window.scrollTo = () => {};
      window.matchMedia = () => ({ matches: false }) as MediaQueryList;
      window.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} } as unknown as typeof IntersectionObserver;
    },
  });
  try {
    const document: Document = dom.window.document;
    const image = document.querySelector('[data-lb-img]');
    expect(document.documentElement.lang).toBe(lang);
    expect(image).not.toBeNull();
    expect(image?.getAttribute('src')).toBeNull();
    const photo = document.querySelector<HTMLButtonElement>('[data-gallery] [data-gi="0"]');
    expect(photo).not.toBeNull();
    photo!.click();
    expect(image?.getAttribute('src')).toMatch(/images\/.*\.webp$/);
  } finally {
    dom.window.close();
  }
});

const STORES: Record<string, string[]> = {
  sprint: [],
  forgefield: ['FORGEFIELD', 'Forgefield', 'SKU', 'demo', 'FF'],
  'field-standard': ['FIELD', 'STANDARD', 'Common', 'Track', 'Mile', 'Studio', 'Carry', 'System', 'Mesh', 'Runner', 'Suede', 'Archive', 'Transit', 'Vent', 'EU'],
  'object-mobile': ['OBJECT', 'MOBILE', 'OLED', 'USB', 'Bluetooth', 'AAC', 'SBC', 'TPU', 'PD'],
  // Составы — по INCI, латиницей, как на российской маркировке косметики.
  'prism-beauty': ['PRISM', 'BEAUTY', 'Veil', 'Lab', 'Day', 'Works', 'Aqua', 'glycerin', 'ceramide', 'coco', 'glucoside', 'rosa', 'damascena', 'flower', 'water', 'ascorbyl', 'sodium', 'hyaluronate', 'Ricinus', 'communis', 'seed', 'oil', 'candelilla', 'wax', 'color', 'pigments'],
};
const files = (dir: string): string[] => readdirSync(dir).flatMap((name) => {
  const path = join(dir, name);
  return statSync(path).isDirectory() ? files(path) : [path];
});
const generated = mkdtempSync(join(tmpdir(), 'store-demos-'));
afterAll(() => rmSync(generated, { recursive: true, force: true }));

describe('статические страницы демо магазинов', () => {
  it('public совпадает с выводом генератора', () => {
    execFileSync(process.execPath, [join(root, 'scripts/build-store-demos.mjs'), generated], { stdio: 'pipe' });
    for (const store of Object.keys(STORES)) {
      const list = (dir: string) => files(join(dir, store)).map((file) => relative(dir, file)).sort();
      expect(list(join(root, 'public')), store).toEqual(list(generated));
      const stale = list(generated).filter((file) => !readFileSync(join(generated, file)).equals(readFileSync(join(root, 'public', file))));
      expect(stale, 'node scripts/build-store-demos.mjs').toEqual([]);
    }
  }, 120000);

  it.each(Object.entries(STORES))('%s: у каждой страницы есть русская версия без английского текста', (store, allow) => {
    const dir = join(root, 'public', store);
    const pages = (base: string) => files(base).filter((file) => file.endsWith('index.html')).map((file) => relative(base, file).replace(/index\.html$/, ''));
    const en = pages(dir).filter((path) => !path.startsWith('ru/')).sort();
    const ru = pages(join(dir, 'ru')).sort();
    expect(ru).toEqual(en);
    for (const path of ru) expect(readFileSync(join(dir, 'ru', path, 'index.html'), 'utf8'), path).toMatch(/<html lang="ru"/);
    expect([...englishStrings(join(dir, 'ru'), allow).keys()]).toEqual([]);
  });

  it('vibe-cart: public-страница совпадает байт-в-байт с каноническим файлом модуля', () => {
    const canonical = readFileSync(join(root, 'src/catalogue/vibe-cart/site.html'));
    const published = readFileSync(join(root, 'public/vibe-cart/index.html'));
    expect(published.equals(canonical)).toBe(true);
  });

  it('archive-objects: public-страница совпадает байт-в-байт с каноническим файлом модуля', () => {
    const canonical = readFileSync(join(root, 'src/catalogue/archive-objects/site.html'));
    const published = readFileSync(join(root, 'public/archive-objects/index.html'));
    expect(published.equals(canonical)).toBe(true);
  });

  it('neo-labs: public-страница совпадает байт-в-байт с каноническим файлом модуля', () => {
    const canonical = readFileSync(join(root, 'src/catalogue/neo-labs/site.html'));
    const published = readFileSync(join(root, 'public/neo-labs/index.html'));
    expect(published.equals(canonical)).toBe(true);
  });

  it('aether-peak: public-страница совпадает байт-в-байт с каноническим файлом модуля', () => {
    const canonical = readFileSync(join(root, 'src/catalogue/aether-peak/site.html'));
    const published = readFileSync(join(root, 'public/aether-peak/index.html'));
    expect(published.equals(canonical)).toBe(true);
  });

  it('botanical-alchemy: public-страница совпадает байт-в-байт с каноническим файлом модуля', () => {
    const canonical = readFileSync(join(root, 'src/catalogue/botanical-alchemy/site.html'));
    const published = readFileSync(join(root, 'public/botanical-alchemy/index.html'));
    expect(published.equals(canonical)).toBe(true);
  });
  it.each(['urbankey', 'forma-homes', 'sola-quarter', 'solstice-pulse', 'vela-nila', 'mono-volt', 'azulejo-mar', 'koji', 'arcline', 'aurelia-medical'])('%s: демо EN/RU и фото совпадают с файлами шаблона', (id) => {
    const dir = join(root, 'src/catalogue/estates', id);
    expect(readFileSync(join(root, 'public', id, 'index.html')).equals(readFileSync(join(dir, 'site.en.html')))).toBe(true);
    // Русская страница лежит в ru/, фото — уровнем выше.
    const ru = readFileSync(join(dir, 'site.ru.html'), 'utf8').replaceAll('images/', '../images/');
    expect(readFileSync(join(root, 'public', id, 'ru/index.html'), 'utf8')).toBe(ru);
    const photos = (readFileSync(join(dir, 'photos.js'), 'utf8').match(/"([\w-]+)": "([^"]+)"/g) ?? [])
      .map((pair) => pair.match(/"([\w-]+)": "([^"]+)"/)!.slice(1) as [string, string]);
    const keys: Record<string, string[]> = {
      'solstice-pulse': ['cover', 'dome', 'artist-1', 'artist-2', 'artist-3', 'artist-4'],
      'vela-nila': ['hero-silk-skin', 'product-cream-jar', 'texture-blue-nila', 'story-morocco-mask'],
      'azulejo-mar': ['hero', 'catch', 'chef', 'event', 'nata', 'octopus', 'oysters', 'sardines', 'terrace', 'wine'],
      koji: ['hero', 'chef', 'entrance', 'gyoza', 'highball', 'mochi', 'ramen', 'room', 'sake', 'yakitori'],
      'aurelia-medical': ['hero', 'campus-zurich', 'care-team', 'diagnostics', 'global-desk', 'research-lab'],
      arcline: ['hero', 'industrial', 'lab', 'pipeline', 'solar', 'spools', 'strands', 'team', 'utility', 'warehouse'],
      'mono-volt': ['showreel-vibrant', 'sky-leap', 'case-branding', 'agency-rooftop', 'studio-motion', 'interview-duo'],
    };
    expect(photos.map(([key]) => key)).toEqual(keys[id] ?? ['cover', 'listing1', 'listing2']);
    const ext = id === 'vela-nila' ? '.jpg' : '.webp';
    for (const [key, data] of photos)
      expect(readFileSync(join(root, 'public', id, 'images', key + ext)).equals(Buffer.from(data, 'base64'))).toBe(true);
  });

  it('vela-nila: пакет шаблона сохранён — manifest.json, edit-map.json, data-baddy-*, превью 1440×900', () => {
    const dir = join(root, 'public/vela-nila');
    const manifest = JSON.parse(readFileSync(join(dir, 'manifest.json'), 'utf8')) as { slug: string; category: string; assets: string[] };
    expect([manifest.slug, manifest.category]).toEqual(['vela-nila', 'ecommerce']);
    const en = readFileSync(join(dir, 'index.html'), 'utf8');
    for (const asset of manifest.assets) {
      expect(existsSync(join(dir, asset)), asset).toBe(true);
      expect(en).toContain(`src="${asset}"`);
    }
    expect(en).not.toMatch(/base64|https?:\/\/(?!www\.w3\.org)/);
    const map = JSON.parse(readFileSync(join(dir, 'edit-map.json'), 'utf8')) as { sections: { id: string }[]; editableElements: { id: string }[] };
    for (const page of [en, readFileSync(join(dir, 'ru/index.html'), 'utf8')]) {
      for (const { id } of map.sections) expect(page).toContain(`data-baddy-section="${id}"`);
      for (const { id } of map.editableElements) expect(page).toMatch(new RegExp(`data-baddy-(?:text|image|widget)="${id}"`));
    }
    for (const lang of ['en', 'ru']) {
      const png = readFileSync(join(dir, 'previews', `home-${lang}.webp`));
      expect(png.subarray(8, 12).toString()).toBe('WEBP');
    }
  });
});
