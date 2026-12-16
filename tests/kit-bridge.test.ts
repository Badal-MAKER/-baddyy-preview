// Sprint 2B: canvas editing of dotted Kit keys, and the DOM bridge following the page's own EN/RU switch
// without overwriting a text that is being typed.
import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import { setText, TEMPLATES, findSection } from '../src/core';
import '../src/catalogue';
import { KIT_DOM_BRIDGE } from '../src/catalogue/estates/kit-dom-bridge';
import { kitFor } from '../src/catalogue/estates/kit';

const build = (id: string) => TEMPLATES.find((t) => t.id === id)!.build({ locales: ['en', 'ru'] });

describe('setText on kit.t.* keys', () => {
  it.each(['mono-volt', 'aurelia-medical'])('%s: a dotted key stays one flat key', (id) => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    const key = kitFor(id)!.manifest.texts.find((x) => x.k.includes('.'))!.k;
    const next = setText(site, sec.id, `kit.t.${key}`, 'en', 'Typed on canvas');
    const kit = findSection(next, sec.id)!.section.props.kit as { t: Record<string, Record<string, string>> };
    expect(Object.keys(kit.t)).toEqual([key]);
    expect(kit.t[key]).toEqual({ en: 'Typed on canvas' });
    const again = setText(next, sec.id, `kit.t.${key}`, 'ru', 'Набрано');
    expect((findSection(again, sec.id)!.section.props.kit as { t: Record<string, Record<string, string>> }).t[key]).toEqual({ en: 'Typed on canvas', ru: 'Набрано' });
  });

  it('selector keys with dots and spaces survive', () => {
    const site = build('arcline');
    const sec = site.pages[0]!.sections[0]!;
    const next = setText(site, sec.id, 'kit.t.sel:.hero h1', 'en', 'X');
    expect((findSection(next, sec.id)!.section.props.kit as { t: Record<string, unknown> }).t['sel:.hero h1']).toEqual({ en: 'X' });
  });

  it('other paths still use deep paths', () => {
    const site = build('arcline');
    const sec = site.pages[0]!.sections[0]!;
    const next = setText(site, sec.id, 'a.b', 'en', 'v');
    expect((findSection(next, sec.id)!.section.props as { a: { b: unknown } }).a.b).toEqual({ en: 'v' });
  });
});

function page(kit: Record<string, unknown>, lang = 'en') {
  const html = `<!doctype html><html lang="${lang}"><body><div id="est"><h1 data-i18n="a.b">Hello</h1><p class="x">Para</p></div>
    <script>window.__KIT=${JSON.stringify({ lang, rootId: 'est', t: {}, photos: {}, slots: [], ...kit })};</script>
    <script>${KIT_DOM_BRIDGE}</script></body></html>`;
  return new JSDOM(html, { runScripts: 'dangerously', pretendToBeVisual: true });
}
const tick = () => new Promise((r) => setTimeout(r, 60));

describe('KIT_DOM_BRIDGE', () => {
  it('applies the owner text and follows the page language switch', async () => {
    const dom = page({ t: { 'a.b': { en: 'Own EN', ru: 'Свой RU' } } });
    const { document } = dom.window;
    await tick();
    expect(document.querySelector('h1')!.textContent).toBe('Own EN');
    document.documentElement.lang = 'ru';
    await tick();
    expect(document.querySelector('h1')!.textContent).toBe('Свой RU');
    document.documentElement.lang = 'en';
    await tick();
    expect(document.querySelector('h1')!.textContent).toBe('Own EN');
  });

  it('does not overwrite an element that is being edited', async () => {
    const dom = page({ t: { 'a.b': { en: 'Own EN' } } });
    const { document } = dom.window;
    await tick();
    const h1 = document.querySelector('h1')!;
    Object.defineProperty(h1, 'isContentEditable', { value: true });
    h1.textContent = 'half typed';
    document.querySelector('p')!.textContent = 'trigger';
    await tick();
    expect(h1.textContent).toBe('half typed');
  });

  it('stamps editor hooks and stays quiet (no loop) on its own mutations', async () => {
    const dom = page({ edit: 'sec1', t: { 'a.b': { en: 'Own EN' } } });
    const { document } = dom.window;
    await tick();
    expect(document.querySelector('h1')!.getAttribute('data-wb-field')).toBe('sec1|kit.t.a.b');
    let n = 0;
    new dom.window.MutationObserver(() => { n++; }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
    await tick();
    expect(n).toBeLessThan(3);
  });
});

describe('editor preview: template photos are hooked to their Kit slots', () => {
  it.each([['mono-volt', 10], ['arcline', 10], ['vela-nila', 5]] as const)('%s', async (id, min) => {
    const { renderDocument } = await import('../src/core');
    const site = build(id);
    const html = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    const dom = new JSDOM(html, {
      runScripts: 'dangerously',
      pretendToBeVisual: true,
      beforeParse(w) {
        const win = w as unknown as Record<string, unknown>;
        win.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
        win.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
        win.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        win.scrollTo = () => {};
      },
    });
    await new Promise((r) => setTimeout(r, 400));
    const stamped = [...dom.window.document.querySelectorAll('img[data-wb-field]')].filter((i) => /\|kit\.photos\./.test(i.getAttribute('data-wb-field')!));
    expect(stamped.length).toBeGreaterThanOrEqual(min);
  }, 60000);

  it('unedited HTML export stays free of slot tags', async () => {
    const { renderDocument } = await import('../src/core');
    const site = build('mono-volt');
    expect(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' })).not.toContain('data-kit-slot');
  });
});
