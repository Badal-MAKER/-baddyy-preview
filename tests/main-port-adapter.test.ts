// Stage 3.2 / 3.2a: TemplateAdapter on main-port page copies (pilot chroma-live; nova-pulse-landing, valmont-palace).
// The adapter makes texts (stable keys), photos, routes and colours editable through the Kit manifest and the universal
// DOM bridge; an untouched site exports byte-identically to the static copy (digests pinned from source ae0617e).
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM } from 'jsdom';
import { renderDocument, setText, TEMPLATES, updateSection, type Site } from '../src/core';
import '../src/catalogue';
import { kitFor, kitState } from '../src/catalogue/estates/kit';
import { mainPortHints } from '../src/catalogue/main-port/adapter';
import { exportHtml, exportNext, exportPhp, prepareExportFiles } from '../src/export';

const H = (x: string | Uint8Array) => createHash('sha256').update(x).digest('hex');
const opts = { badge: false, admin: false, whiteLabel: true };

/** Same id/date normalisation as tests/catalogue-export.test.ts (built sites get random ids). */
function normalise(site: unknown): Site {
  const ids = new Map<string, string>();
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') {
      const o: Record<string, unknown> = {};
      for (const k of Object.keys(v)) {
        let x = (v as Record<string, unknown>)[k];
        if ((k === 'id' || k.endsWith('Id')) && typeof x === 'string') {
          if (!ids.has(x)) ids.set(x, 'n' + ids.size);
          x = ids.get(x);
        } else if (typeof x === 'string' && /^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x)) x = '2026-01-01T00:00:00.000Z';
        o[k] = walk(x);
      }
      return o;
    }
    return v;
  };
  return walk(site) as Site;
}

interface Case {
  id: string;
  /** Export digests of the untouched template, taken on source before its adapter existed (ae0617e / 53a8ef0). */
  baseline: Record<'html' | 'php' | 'next', string>;
  photos: string[];
  pages: string[];
  /** A data-i18n key with different EN and RU texts, and the page's own language switch. */
  textKey: string;
  langButton: string;
  color: string;
  hide: string;
}

const CASES: Case[] = [
  {
    id: 'chroma-live',
    baseline: {
      html: '27:aba626a0f98fe489857a54089ee56bb54d8d57bb46750d7c1066d6aa17727685',
      php: '38:c7fefa6730d058433906cd15ccb1547c81ba425033e499cd3bba22d9114497d6',
      next: '61:abc517296fff4201c1d329f77ab45802cad83c4ac3877f9004ffb91ba7c398e8',
    },
    photos: ['main-stage', 'home-elena', 'home-marcus', 'home-amira', 'venue-atrium'],
    pages: ['home', 'schedule', 'speakers', 'venue', 'tickets'],
    textKey: 'nav.schedule',
    langButton: '[data-lang="ru"]',
    color: '--accent-violet',
    hide: 'tickets',
  },
  {
    id: 'nova-pulse-landing',
    baseline: {
      html: '24:2c2b9dabd45782fec985087f0f6b46d0f49afa1b6db8fb367c319fd733e90d84',
      php: '35:b9b6d0954e3a429a0cf3f40c9c5a4e22af170055bafe3292608a54e6981bf295',
      next: '58:9ff5371ab3bda63231e6e5577485f7753d4d916bde34d811a2c5c0c729fffc17',
    },
    photos: ['hero-visual'],
    pages: ['home', 'features', 'pricing', 'cases', 'contact'],
    textKey: 'nav_features',
    langButton: '#np-lang-toggle',
    color: '--np-bg',
    hide: 'pricing',
  },
  {
    id: 'valmont-palace',
    baseline: {
      html: '21:f63e4b33791d6c53d3ccb242bb6afadae0a30a1d5753a52ac77a201bc4a0992c',
      php: '32:d6245f43da855cbe65989fc1d08a6a5968c4507e7cd340c9dd2be176e0bac026',
      next: '55:8aeddcfd6d8953017a98a1963ad02fc37345f1d73808f78413091e11620f463f',
    },
    // Every photo of the static markup is reused by the room cards the page script renders: no fixed slot (Stage 3.2c).
    photos: [],
    pages: ['home', 'offer', 'suites', 'chalet', 'dining', 'spa', 'suite'],
    textKey: 'navSuites',
    langButton: '#langBtn',
    color: '--bg',
    hide: 'chalet',
  },
];

const OWNER = { en: 'Owner EN text', ru: 'Текст владельца', sel: 'Owner selector text', photo: '/assets/img/owner-photo.webp', color: '#0F766E' };

describe.each(CASES)('main-port TemplateAdapter: $id', (c) => {
  const build = () => TEMPLATES.find((t) => t.id === c.id)!.build({ locales: ['ru', 'en'] });

  /** The owner's edits made the way the editor makes them: setText on kit.t.<key>, and Kit state for the rest. */
  function edited(): { site: Site; selKey: string } {
    let site = build();
    const sec = site.pages[0]!.sections[0]!;
    const selKey = kitFor(c.id)!.manifest.texts.find((t) => t.k.startsWith('sel:'))!.k;
    site = setText(site, sec.id, `kit.t.${c.textKey}`, 'en', OWNER.en);
    site = setText(site, sec.id, `kit.t.${c.textKey}`, 'ru', OWNER.ru);
    site = setText(site, sec.id, `kit.t.${selKey}`, 'en', OWNER.sel);
    const state = kitState(site.pages[0]!.sections[0]!.props);
    site = updateSection(site, sec.id, {
      props: {
        ...site.pages[0]!.sections[0]!.props,
        kit: { ...state, photos: c.photos[0] ? { [c.photos[0]]: { src: OWNER.photo } } : {}, colors: { [c.color]: OWNER.color }, hidden: [c.hide] },
      },
    });
    site.assets.push({ path: OWNER.photo, mime: 'image/webp', data: 'UklGRgAAAABXRUJQ' });
    return { site, selKey };
  }

  it('registers a Kit manifest with stable keys only, photo slots of the static markup and the routes', () => {
    const kit = kitFor(c.id)!;
    expect(kit.hints.domBridge).toBe(true);
    expect(kit.hints).toEqual(mainPortHints(kit.manifest));
    expect(kit.manifest.texts.length).toBeGreaterThan(50);
    expect(kit.manifest.texts.filter((t) => t.k.startsWith('txt:'))).toEqual([]);
    expect(new Set(kit.manifest.texts.map((t) => t.k)).size).toBe(kit.manifest.texts.length);
    expect(kit.manifest.photos).toEqual(c.photos);
    expect(kit.manifest.pages.map((p) => p.id)).toEqual(c.pages);
    const key = kit.manifest.texts.find((t) => t.k === c.textKey)!;
    expect(key.en).not.toBe(key.ru);
    expect(kit.manifest.colors.some((x) => x.var === c.color)).toBe(true);
  });

  it('every text key hits the static page: data-i18n keys exist, sel: selectors match exactly one node', () => {
    const html = readFileSync(new URL(`../src/catalogue/main-port/${c.id}/site.html`, import.meta.url), 'utf8');
    const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)![1]!.replace(/<script[\s\S]*?<\/script>/gi, '');
    const { document } = new JSDOM(`<!doctype html><body><div id="${c.id}">${body}</div></body>`).window;
    const bad: string[] = [];
    for (const t of kitFor(c.id)!.manifest.texts) {
      const n = t.k.startsWith('sel:')
        ? document.querySelectorAll(t.k.slice(4).replace(/@\d+$/, '')).length
        : document.querySelectorAll(`[data-i18n="${t.k}"]`).length;
      if (t.k.startsWith('sel:') ? n !== 1 : n < 1) bad.push(`${t.k}: ${n}`);
    }
    expect(bad).toEqual([]);
  });

  it('an untouched site exports byte-identically to the static copy (HTML, PHP, Next.js)', () => {
    const found: Record<string, string> = {};
    for (const target of ['html', 'php', 'next'] as const) {
      const site = normalise(build());
      const r = prepareExportFiles(site, target, { badge: false, admin: target !== 'html', random: (n) => '0'.repeat(n * 2) }, { language: 'en', qaErrors: 0 });
      const files = [...r.files].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, x]) => `${p}\0${H(x as string)}\n`).join('');
      found[target] = `${r.files.size}:${H(files)}`;
    }
    expect(found).toEqual(c.baseline);
    const site = build();
    const doc = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(doc).not.toContain('window.__KIT');
    expect(doc).not.toContain('data-kit-slot');
  });

  it('the editor preview carries the bridge, the edit hooks and the photo slot tags', () => {
    const site = build();
    const sec = site.pages[0]!.sections[0]!;
    const doc = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    expect(doc).toContain('window.__KIT=');
    expect(doc).toContain(`"edit":"${sec.id}"`);
    expect(doc).toContain(`"rootId":"${c.id}"`);
    expect(doc).toContain('Universal guarded DOM bridge');
    expect(doc).toContain(`data-wb-section="${sec.id}"`);
    for (const slot of c.photos) expect(doc).toContain(`data-kit-slot="${slot}"`);
  });

  it('the owner edits reach the HTML, PHP and Next.js exports', () => {
    const { site, selKey } = edited();
    const html = String(exportHtml(site, opts).get('index.html'));
    const php = String(exportPhp(site, opts).files.get('index.php'));
    const nextFiles = exportNext(site, opts).files;
    const next = String(nextFiles.get('content/pages/index.html'));
    for (const [name, out] of [['html', html], ['php', php], ['next', next]] as const) {
      expect(out, name).toContain(OWNER.en);
      expect(out, name).toContain(OWNER.sel);
      expect(out, name).toContain(JSON.stringify(selKey).slice(1, -1));
      expect(out, name).toContain(`${c.color}:${OWNER.color}`);
      expect(out, name).toContain(`#${c.id} [data-route="${c.hide}"]`);
      expect(out, name).toContain('Universal guarded DOM bridge');
      expect(out, name).not.toContain('"edit":');
      if (c.photos[0]) {
        expect(out, name).toContain(`"${c.photos[0]}":{"url":`);
        expect(out, name).toContain('owner-photo.webp');
        expect(out, name).toContain(`data-kit-slot="${c.photos[0]}"`);
      }
    }
    expect(String(nextFiles.get('content/site.json'))).toContain(OWNER.ru);
  });

  it('in the exported page the bridge applies the texts in both languages and the photo', async () => {
    const { site } = edited();
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    const dom = new JSDOM(html, {
      url: 'https://example.test/',
      runScripts: 'dangerously',
      pretendToBeVisual: true,
      beforeParse(w: Record<string, unknown> & { HTMLCanvasElement: { prototype: Record<string, unknown> }; addEventListener: (t: string, f: (e: Event) => void) => void }) {
        w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
        w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
        w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
        w.scrollTo = () => {};
        w.HTMLCanvasElement.prototype.getContext = () => null;
        w.addEventListener('error', (e) => e.preventDefault());
      },
    });
    const { document } = dom.window;
    const tick = () => new Promise((r) => setTimeout(r, 150));
    await tick();
    const text = () => document.querySelector(`#${c.id} [data-i18n="${c.textKey}"]`)!.textContent!.trim();
    expect(text()).toBe(OWNER.en);
    if (c.photos[0]) expect(document.querySelector(`#${c.id} img[data-kit-slot="${c.photos[0]}"]`)!.getAttribute('src')).toBe(OWNER.photo);
    // The page's own EN/RU switch: the bridge follows it with the owner's RU text.
    (document.querySelector(`#${c.id} ${c.langButton}`) as HTMLElement).click();
    await tick();
    expect(document.documentElement.lang).toBe('ru');
    expect(text()).toBe(OWNER.ru);
    dom.window.close();
  });
});
