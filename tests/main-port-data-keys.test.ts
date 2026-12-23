// Stage 3.2c: data keys — stable, path-based keys for texts and photos kept in a page script's JS data
// (src/catalogue/main-port/data-keys.ts). Shared mechanism checks + compatibility with every main-port page copy.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import {
  applyDataEdits, dataKey, dataPhotoUnits, dataTextUnits, findDataBlocks, parseDataKey, resolveDataLeaf, safePhotoUrl, scriptSafeString, sinkSafe
} from '../src/catalogue/main-port/data-keys';
import { NASTY } from './helpers/data-keys';


const inlineScripts = (html: string) =>
  [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)].filter((m) => !/\bsrc\s*=/i.test(m[1]!)).map((m) => ({ attrs: m[1]!, code: m[2]! }));

/** Every inline script still compiles (JS) or parses (JSON), and no script element was split. */
function assertScriptsIntact(before: string, after: string): void {
  const a = inlineScripts(before);
  const b = inlineScripts(after);
  expect(b.length).toBe(a.length);
  for (const s of b) {
    if (/json/i.test(s.attrs)) expect(() => JSON.parse(s.code)).not.toThrow();
    else if (/type\s*=\s*["']?module/i.test(s.attrs)) continue;
    else expect(() => new Function(s.code)).not.toThrow();
  }
}

const PAGE = `<!doctype html><html><body><div id="app"></div>
<script type="application/json" id="page-data">{"copy":{"home":["Home","Главная"]},"images":{"hero":{"src":"assets/hero.webp"}}}</script>
<script>
const DICT={"title": ["Title", "Заголовок"], "brand": "BRAND"};
var ROOMS = [
  { id: 'a', img: 'images/a.jpg', title: { en: 'Suite', ru: 'Люкс' }, // comment
    note: \`plain template\`, calc: foo(1, [2, 3]), },
];
let T = { en: { 'nav.home': 'Home', deep: { x: 'Deep' } }, ru: { 'nav.home': 'Главная', deep: { x: 'Глубоко' } } };
const CODE=[1,2].map(x=>x*2);
const FALLBACK="assets/fallback.jpg";
window.OUT = { DICT, ROOMS, T, FALLBACK, DATA: JSON.parse(document.getElementById('page-data').textContent) };
</script></body></html>`;

describe('data keys: parser and keys', () => {
  const blocks = findDataBlocks(PAGE);

  it('finds the data literals of inline scripts and JSON script elements, not code', () => {
    expect(blocks.map((b) => `${b.name}:${b.syntax}`)).toEqual(['#page-data:json', 'DICT:js', 'ROOMS:js', 'T:js', 'FALLBACK:js']);
  });

  it('enumerates the three EN/RU shapes and neutral strings with stable path keys', () => {
    const units = dataTextUnits(blocks).map((u) => `${u.shape} ${u.key} ${u.en}|${u.ru}`);
    expect(units).toEqual([
      'pair data:#page-data/copy/home Home|Главная',
      'pair data:DICT/title Title|Заголовок',
      'neutral data:DICT/brand BRAND|BRAND',
      'neutral data:ROOMS/0/id a|a',
      'object data:ROOMS/0/title Suite|Люкс',
      'neutral data:ROOMS/0/note plain template|plain template',
      'table data:T/{lang}/nav.home Home|Главная',
      'table data:T/{lang}/deep/x Deep|Глубоко',
    ]);
    expect(dataPhotoUnits(blocks).map((p) => p.key)).toEqual(['data:#page-data/images/hero/src', 'data:ROOMS/0/img', 'data:FALLBACK']);
  });

  it('keys are RFC 6901 pointers: "/" and "~" in a name survive a round trip', () => {
    const k = dataKey('X', ['a/b', 'c~d', 0]);
    expect(k).toBe('data:X/a~1b/c~0d/0');
    expect(parseDataKey(k)).toEqual({ block: 'X', path: ['a/b', 'c~d', '0'] });
    expect(parseDataKey('data:FALLBACK')).toEqual({ block: 'FALLBACK', path: [] });
    expect(parseDataKey('nav.home')).toBeNull();
  });

  it('resolves each language by the shape of the data', () => {
    expect(resolveDataLeaf(blocks, 'data:DICT/title', 'ru')!.node.value).toBe('Заголовок');
    expect(resolveDataLeaf(blocks, 'data:ROOMS/0/title', 'en')!.node.value).toBe('Suite');
    expect(resolveDataLeaf(blocks, 'data:T/{lang}/deep/x', 'ru')!.node.value).toBe('Глубоко');
    expect(resolveDataLeaf(blocks, 'data:DICT/missing', 'en')).toBeNull();
    expect(resolveDataLeaf(blocks, 'data:NOPE/x', 'en')).toBeNull();
  });
});

describe('data keys: owner text made safe for its sink', () => {
  it('html escapes markup, quotes and entities; plain swaps them for look-alikes; a text sink keeps the text', () => {
    const v = `R&D "x" 'y' <b>z</b> &amp;`;
    expect(sinkSafe(v)).toBe(v);
    expect(sinkSafe(v, 'html')).toBe('R&amp;D &quot;x&quot; &#39;y&#39; &lt;b&gt;z&lt;/b&gt; &amp;amp;');
    expect(sinkSafe(v, 'plain')).toBe('R\uff06D \u201dx\u201d \u2019y\u2019 \u2039b\u203az\u2039/b\u203a \uff06amp;');
    expect(sinkSafe('Plain text 15 min', 'html')).toBe('Plain text 15 min');
    expect(sinkSafe('Plain text 15 min', 'plain')).toBe('Plain text 15 min');
  });
});

describe('data keys: applying edits', () => {
  const run = (html: string) => {
    const doc = { getElementById: () => ({ textContent: inlineScripts(html)[0]!.code }) };
    const ctx: Record<string, unknown> = { window: {}, document: doc, JSON, foo: () => 0 };
    runInNewContext(inlineScripts(html)[1]!.code, ctx);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- the evaluated page data is untyped
    return (ctx.window as { OUT: Record<string, any> }).OUT;
  };

  it('no edits, unknown keys or unchanged values: the page is returned byte for byte', () => {
    expect(applyDataEdits(PAGE, {}).html).toBe(PAGE);
    expect(applyDataEdits(PAGE, { texts: { 'nav.home': { en: 'x' }, 'data:DICT/none': { en: 'x' } } }).html).toBe(PAGE);
    expect(applyDataEdits(PAGE, { texts: { 'data:DICT/title': { en: 'Title', ru: 'Заголовок' } } }).html).toBe(PAGE);
  });

  it('special characters land exactly as typed, in every shape and syntax, without breaking a script', () => {
    const edits = {
      texts: {
        'data:#page-data/copy/home': { en: NASTY, ru: NASTY + ' RU' },
        'data:DICT/title': { ru: NASTY },
        'data:DICT/brand': { en: NASTY },
        'data:ROOMS/0/title': { en: NASTY },
        'data:T/{lang}/nav.home': { en: NASTY, ru: 'Главная ' + NASTY },
      },
      photos: { 'data:ROOMS/0/img': '/assets/img/owner "x".webp', 'data:FALLBACK': 'https://cdn.example/p.jpg?a=1&b=</script>' },
    };
    const r = applyDataEdits(PAGE, edits);
    expect(r.skipped).toEqual([]);
    expect(r.applied.sort()).toEqual([...Object.keys(edits.texts), ...Object.keys(edits.photos)].sort());
    assertScriptsIntact(PAGE, r.html);
    expect(r.html.match(/<\/script/gi)!.length).toBe(PAGE.match(/<\/script/gi)!.length);
    const out = run(r.html);
    expect(out.DATA.copy.home).toEqual([NASTY, NASTY + ' RU']);
    expect(out.DICT.title).toEqual(['Title', NASTY]);
    expect(out.DICT.brand).toBe(NASTY);
    expect(out.ROOMS[0].title).toEqual({ en: NASTY, ru: 'Люкс' });
    expect(out.T.en['nav.home']).toBe(NASTY);
    expect(out.T.ru['nav.home']).toBe('Главная ' + NASTY);
    expect(out.ROOMS[0].img).toBe('/assets/img/owner "x".webp');
    expect(out.FALLBACK).toBe('https://cdn.example/p.jpg?a=1&b=</script>');
    // only the addressed tokens changed: the code around them is untouched
    expect(r.html).toContain("calc: foo(1, [2, 3]), },");
    expect(r.html).toContain('const CODE=[1,2].map(x=>x*2);');
  });

  it('a `src` photo slot replaces the other sizes of the same picture (srcset), never a different photo', () => {
    const page = `<script>const D={"images":{"hero":{"src":"assets/h.webp","small":"assets/h-800.webp","width":1600},"logo":"assets/l.png"},"ASSETS":{"hero":"assets/a.webp","media":"assets/m.webp"}};</script>`;
    const blocks = findDataBlocks(page);
    expect(dataPhotoUnits(blocks).map((p) => p.key)).toEqual(['data:D/images/hero/src', 'data:D/images/logo', 'data:D/ASSETS/hero', 'data:D/ASSETS/media']);
    const r = applyDataEdits(page, { photos: { 'data:D/images/hero/src': '/assets/img/o.webp', 'data:D/ASSETS/hero': '/assets/img/p.webp' } });
    const out = runInNewContext(inlineScripts(r.html)[0]!.code + ';D') as { images: Record<string, unknown>; ASSETS: Record<string, string> };
    expect(out.images.hero).toEqual({ src: '/assets/img/o.webp', small: '/assets/img/o.webp', width: 1600 });
    expect(out.images.logo).toBe('assets/l.png');
    expect(out.ASSETS).toEqual({ hero: '/assets/img/p.webp', media: 'assets/m.webp' });
  });

  it('refuses unsafe photo URLs and photo edits on text keys', () => {
    expect(safePhotoUrl('javascript:alert(1)')).toBe(false);
    expect(safePhotoUrl(' data:text/html;base64,AAAA')).toBe(false);
    expect(safePhotoUrl('data:image/webp;base64,AAAA')).toBe(true);
    const r = applyDataEdits(PAGE, { photos: { 'data:FALLBACK': 'javascript:alert(1)', 'data:DICT/title': '/x.jpg' } });
    expect(r.html).toBe(PAGE);
    expect(r.skipped.sort()).toEqual(['data:DICT/title', 'data:FALLBACK']);
  });

  it('scriptSafeString is a JSON string that cannot close a script element', () => {
    const s = scriptSafeString(NASTY);
    expect(s).not.toMatch(/[<>\u2028\u2029]/);
    expect(JSON.parse(s)).toBe(NASTY);
  });
});

describe('data keys: compatible with every main-port page copy', () => {
  const dir = new URL('../src/catalogue/main-port/', import.meta.url);
  const ids = readdirSync(dir).filter((d) => existsSync(new URL(`${d}/site.html`, dir)));

  it('covers all 11 main-port templates', () => expect(ids).toHaveLength(11));

  it.each(ids)('%s: every text and photo unit can be edited with special characters and the scripts still compile', (id) => {
    const html = readFileSync(new URL(`${id}/site.html`, dir), 'utf8');
    const blocks = findDataBlocks(html);
    const texts = dataTextUnits(blocks).filter((u) => u.shape !== 'neutral');
    const photos = dataPhotoUnits(blocks);
    expect(texts.length, 'EN/RU units').toBeGreaterThan(10);
    expect(photos.length, 'photo units').toBeGreaterThan(0);
    const r = applyDataEdits(html, {
      texts: Object.fromEntries(texts.map((u, i) => [u.key, { en: `${NASTY} ${i}`, ru: `RU ${i} ${NASTY}` }])),
      photos: Object.fromEntries(photos.map((p) => [p.key, '/assets/img/owner.webp'])),
    });
    expect(r.skipped).toEqual([]);
    expect(r.applied).toHaveLength(texts.length + photos.length);
    assertScriptsIntact(html, r.html);
    const again = findDataBlocks(r.html);
    // `data:L/…` keys are slugs of the page copy's own text (edits always start from the page copy), so an edited page
    // names them anew: their literals are checked in place
    const inCode = texts.map((u, i) => [u, i] as const).filter(([u]) => u.key.startsWith('data:L/'));
    const js = (s: string) => scriptSafeString(s).slice(1, -1);
    for (const [, i] of inCode) for (const v of [`${NASTY} ${i}`, `RU ${i} ${NASTY}`]) expect(r.html.replace(/\\u0027/g, "'").replace(/\\u0060/g, '`')).toContain(js(v));
    for (const [i, u] of texts.entries()) {
      if (u.key.startsWith('data:L/')) continue;
      expect(resolveDataLeaf(again, u.key, 'en')!.node.value).toBe(`${NASTY} ${i}`);
      expect(resolveDataLeaf(again, u.key, 'ru')!.node.value).toBe(`RU ${i} ${NASTY}`);
    }
  });
});
