// Stage 3.2g: the exported page of a main-port copy starts in the page's language. Opened as a visitor opens it — no
// `?lang=`, a fresh browser or one that stored English before — the RU page shows Russian, the EN page English.
import { describe, expect, it } from 'vitest';
// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM } from 'jsdom';
import { renderDocument, TEMPLATES } from '../src/core';
import '../src/catalogue';
import { MAIN_PORT_IDS } from '../src/catalogue/main-port/specs';
import { mainPortBodyFor, MAIN_PORT_START_LANG } from '../src/catalogue/main-port/render';

const STORED_EN: Record<string, string> = { 'chroma-lang': '"en"', lang: '"en"', np_lang: '"en"', pf_lang: 'en', vp_lang: '"en"', 'soiree-language': 'en' };

async function open(id: string, locale: 'en' | 'ru', storedEn: boolean) {
  const site = TEMPLATES.find((t) => t.id === id)!.build({ locales: ['ru', 'en'] });
  const dom = new JSDOM(renderDocument(site, site.pages[0]!, { target: 'html', locale }), {
    url: 'https://example.test/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(w: Record<string, unknown> & { localStorage: Storage; HTMLCanvasElement: { prototype: Record<string, unknown> }; Element: { prototype: Record<string, unknown> }; addEventListener: (t: string, f: (e: Event) => void) => void }) {
      if (storedEn) {
        for (const [k, v] of Object.entries(STORED_EN)) w.localStorage.setItem(k, v);
        for (const slug of ['lumin-dental', 'medcore-tech', 'solis-med']) w.localStorage.setItem(`${slug}-lang`, 'en');
      }
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.scrollTo = () => {};
      w.Element.prototype.scrollTo = () => {};
      w.HTMLCanvasElement.prototype.getContext = () => null;
      w.addEventListener('error', (e) => e.preventDefault());
    },
  });
  await new Promise((r) => setTimeout(r, 200));
  // visible text only: not the page's <script>/<style> code
  const doc = dom.window.document;
  const walker = doc.createTreeWalker(doc.getElementById(id)!, 4);
  let text = '';
  for (let n = walker.nextNode(); n; n = walker.nextNode()) if (!n.parentElement!.closest('script,style,svg,template,noscript')) text += n.nodeValue + ' ';
  const out = { lang: dom.window.document.documentElement.lang, cyr: (text.match(/\p{Script=Cyrillic}/gu) ?? []).length, lat: (text.match(/[A-Za-z]/g) ?? []).length };
  dom.window.close();
  return out;
}

describe('Stage 3.2g: main-port pages start in the page language', () => {
  it.each([...MAIN_PORT_IDS])('%s: the RU page opens in Russian, the EN page in English', async (id) => {
    const ru = await open(id, 'ru', false);
    expect(ru.lang, 'ru lang').toBe('ru');
    expect(ru.cyr, 'ru text').toBeGreaterThan(ru.lat);
    const en = await open(id, 'en', false);
    expect(en.lang, 'en lang').toBe('en');
    expect(en.lat, 'en text').toBeGreaterThan(en.cyr * 4);
  });

  it.each(Object.keys(MAIN_PORT_START_LANG))('%s: the RU page opens in Russian even after the visitor chose English before', async (id) => {
    const ru = await open(id, 'ru', true);
    expect(ru.lang).toBe('ru');
    expect(ru.cyr).toBeGreaterThan(ru.lat);
  });

  it('the substitution is exact: one occurrence of the expression, RU pages only', () => {
    const body = "a; x = getStore('vp_lang', 'en'); b";
    expect(mainPortBodyFor('valmont-palace', body, 'ru')).toBe("a; x = 'ru'; b");
    expect(mainPortBodyFor('valmont-palace', body, 'en')).toBe(body);
    expect(mainPortBodyFor('valmont-palace', body + body, 'ru')).toBe(body + body);
    expect(mainPortBodyFor('aura-skyline', body, 'ru')).toBe(body);
  });
});
