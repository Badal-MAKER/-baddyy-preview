// Sprint 2B: canvas editing of dotted Kit keys, and the DOM bridge following the page's own EN/RU switch
// without overwriting a text that is being typed.
import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error The repository provides jsdom without its optional type package.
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
      beforeParse(w: unknown) {
        const win = w as Record<string, unknown>;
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

describe('Sprint 2B manifests: every sel: key hits exactly one node in EN and RU', () => {
  const ids = ['urbankey', 'forma-homes', 'sola-quarter', 'solstice-pulse'] as const;
  it.each(ids)('%s', (id) => {
    const manifest = JSON.parse(fs.readFileSync(`src/catalogue/estates/${id}/kit.json`, 'utf8')) as { texts: { k: string; en: string; ru: string }[] };
    expect(manifest.texts.length).toBeGreaterThan(60);
    for (const lang of ['en', 'ru'] as const) {
      const html = fs.readFileSync(`src/catalogue/estates/${id}/site.${lang}.html`, 'utf8');
      const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)![1]!;
      const dom = new JSDOM(`<!doctype html><html lang="${lang}"><body><div id="${id}">${body}</div></body></html>`);
      for (const t of manifest.texts.filter((x) => x.k.startsWith('sel:'))) {
        const sel = t.k.slice(4).replace(/(?<!\\)@\d+$/, '');
        const hit = dom.window.document.querySelectorAll(sel);
        // sel: keys whose element is only filled in by the page script exist in the rendered DOM; static ones must be unique here
        if (hit.length === 0 && !/solstice/.test(id)) throw new Error(`${lang}: ${t.k} matches nothing`);
        expect(hit.length, `${lang}: ${t.k}`).toBeLessThanOrEqual(1);
      }
    }
  });

  it('arcline and aurelia-medical keep every key of the previous manifests and have grown', () => {
    for (const [id, min] of [['arcline', 100], ['aurelia-medical', 100]] as const) {
      const m = kitFor(id)!.manifest;
      expect(m.texts.length, id).toBeGreaterThan(min);
      expect(new Set(m.texts.map((x) => x.k)).size, id).toBe(m.texts.length);
      expect(m.texts.some((x) => x.k.startsWith('txt:')), id).toBe(true);
    }
    expect(kitFor('aurelia-medical')!.manifest.texts.map((x) => x.k)).toEqual(expect.arrayContaining(['brand.name', 'ui.nav.home', 'sel:h1']));
    expect(kitFor('arcline')!.manifest.texts.map((x) => x.k)).toEqual(expect.arrayContaining(['sel:#hero-title', 'sel:#hero-kicker']));
  });
});

describe('txt: keys and text-node keys in the DOM bridge', () => {
  it('replaces script-generated text by its original, survives re-render and does not touch other texts', async () => {
    const dom = page({ t: { 'txt:Card A': { en: 'My card' }, 'sel:#est > p@0': { en: 'Own para' } }, txtKeys: { 'txt:Card A': { en: 'Card A', ru: 'Карточка А' } } });
    const { document } = dom.window;
    document.getElementById('est')!.insertAdjacentHTML('beforeend', '<ul><li>Card A</li><li>Card B</li></ul>');
    await tick();
    const li = () => [...document.querySelectorAll('li')].map((x) => x.textContent);
    expect(li()).toEqual(['My card', 'Card B']);
    // the page re-renders the list
    document.querySelector('ul')!.innerHTML = '<li>Card B</li><li>Card A</li>';
    await tick();
    expect(li()).toEqual(['Card B', 'My card']);
  });

  it('a text-node key keeps the inline markup around the text', async () => {
    const dom = page({ t: { 'sel:#est > h2@0': { en: 'New headline' } } });
    const { document } = dom.window;
    document.getElementById('est')!.insertAdjacentHTML('beforeend', '<h2>Old headline <em>kept</em></h2>');
    await tick();
    expect(document.querySelector('h2')!.innerHTML).toBe('New headline <em>kept</em>');
  });
});

describe('Sprint 2C shop manifests: every sel: key hits exactly one node', () => {
  const shopIds = ['aether-peak', 'archive-objects', 'botanical-alchemy', 'neo-labs', 'vibe-cart'] as const;
  it.each(shopIds)('%s', (id) => {
    const manifest = JSON.parse(fs.readFileSync(`src/catalogue/${id}/kit.json`, 'utf8')) as { texts: { k: string; en: string; ru: string }[] };
    expect(manifest.texts.length).toBeGreaterThanOrEqual(50);
    const html = fs.readFileSync(`src/catalogue/${id}/site.html`, 'utf8');
    const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)![1]!;
    const dom = new JSDOM(`<!doctype html><html lang="en"><body><div id="${id}">${body}</div></body></html>`);
    for (const t of manifest.texts.filter((x) => x.k.startsWith('sel:'))) {
      const sel = t.k.slice(4).replace(/(?<!\\)@\d+$/, '');
      const hit = dom.window.document.querySelectorAll(sel);
      expect(hit.length, `${id}: ${t.k}`).toBe(1);
    }
  });
});

describe('Sprint 3A Kit polish: placeholder, aria-label, safe links, and vela-nila photos', () => {
  it('applies ph:<css>, aria:<css>, and safe KIT.links while blocking javascript: URLs', async () => {
    const dom = page({
      t: {
        'ph:#est input': { en: 'Your email', ru: 'Ваш email' },
        'aria:#est button': { en: 'Submit form', ru: 'Отправить форму' },
      },
      links: {
        'sel:#est a.cta': 'https://example.com/shop',
        'href:#old': '/contact',
        'sel:#est a.evil': 'javascript:alert(1)',
      },
    });
    const { document } = dom.window;
    document.getElementById('est')!.insertAdjacentHTML(
      'beforeend',
      '<input placeholder="old"><button aria-label="old-btn">Go</button><a class="cta" href="#cta">CTA</a><a class="ref" href="#old">Ref</a><a class="evil" href="#safe">Safe</a>',
    );
    await tick();
    expect(document.querySelector('#est input')!.getAttribute('placeholder')).toBe('Your email');
    expect(document.querySelector('#est button')!.getAttribute('aria-label')).toBe('Submit form');
    expect(document.querySelector('#est a.cta')!.getAttribute('href')).toBe('https://example.com/shop');
    expect(document.querySelector('#est a.ref')!.getAttribute('href')).toBe('/contact');
    expect(document.querySelector('#est a.evil')!.getAttribute('href')).toBe('#safe');

    document.documentElement.lang = 'ru';
    await tick();
    expect(document.querySelector('#est input')!.getAttribute('placeholder')).toBe('Ваш email');
    expect(document.querySelector('#est button')!.getAttribute('aria-label')).toBe('Отправить форму');
  });

  it('vela-nila hooks every rendered template image (including JS-rendered cards) in editable preview', async () => {
    const { renderDocument } = await import('../src/core');
    const site = build('vela-nila');
    const html = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    const dom = new JSDOM(html, {
      runScripts: 'dangerously',
      pretendToBeVisual: true,
      beforeParse(w: unknown) {
        const win = w as Record<string, unknown>;
        win.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
        win.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
        win.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        win.scrollTo = () => {};
      },
    });
    await new Promise((r) => setTimeout(r, 450));
    const allImgs = [...dom.window.document.querySelectorAll('#vela-nila img')];
    const stamped = allImgs.filter((i) => /\|kit\.photos\./.test(i.getAttribute('data-wb-field') ?? ''));
    expect(allImgs.length).toBeGreaterThanOrEqual(20);
    expect(stamped.length).toBe(allImgs.length);
  }, 60000);
});
