// Stage 3.2: TemplateAdapter pilot on a main-port page copy (chroma-live).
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

const ID = 'chroma-live';
const H = (x: string | Uint8Array) => createHash('sha256').update(x).digest('hex');
const build = () => TEMPLATES.find((t) => t.id === ID)!.build({ locales: ['ru', 'en'] });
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

// Export digests of the untouched template, taken on source ae0617e before the adapter existed.
const BASELINE = {
  html: '27:aba626a0f98fe489857a54089ee56bb54d8d57bb46750d7c1066d6aa17727685',
  php: '38:c7fefa6730d058433906cd15ccb1547c81ba425033e499cd3bba22d9114497d6',
  next: '61:abc517296fff4201c1d329f77ab45802cad83c4ac3877f9004ffb91ba7c398e8',
};

const OWNER = {
  nav: { en: 'Agenda (owner)', ru: 'Программа владельца' },
  photo: '/assets/img/owner-stage.webp',
  color: '#0F766E',
};

/** The owner's edits made the way the editor makes them: setText on kit.t.<key>, and Kit state for the rest. */
function edited(): { site: Site; secId: string; selKey: string } {
  let site = build();
  const sec = site.pages[0]!.sections[0]!;
  const kit = kitFor(ID)!;
  const selKey = kit.manifest.texts.find((t) => t.k.startsWith('sel:') && t.en !== t.ru)?.k ?? kit.manifest.texts.find((t) => t.k.startsWith('sel:'))!.k;
  site = setText(site, sec.id, 'kit.t.nav.schedule', 'en', OWNER.nav.en);
  site = setText(site, sec.id, 'kit.t.nav.schedule', 'ru', OWNER.nav.ru);
  site = setText(site, sec.id, `kit.t.${selKey}`, 'en', 'Owner selector text');
  const state = kitState(site.pages[0]!.sections[0]!.props);
  site = updateSection(site, sec.id, {
    props: {
      ...site.pages[0]!.sections[0]!.props,
      kit: { ...state, photos: { 'main-stage': { src: OWNER.photo } }, colors: { '--accent-violet': OWNER.color }, hidden: ['tickets'] },
    },
  });
  site.assets.push({ path: OWNER.photo, mime: 'image/webp', data: 'UklGRgAAAABXRUJQ' });
  return { site, secId: sec.id, selKey };
}

describe('main-port TemplateAdapter (chroma-live pilot)', () => {
  it('registers a Kit manifest with stable keys only, photo slots of the static markup and the routes', () => {
    const kit = kitFor(ID)!;
    expect(kit.hints.domBridge).toBe(true);
    expect(kit.hints).toEqual(mainPortHints(kit.manifest));
    expect(kit.manifest.texts.length).toBeGreaterThan(100);
    expect(kit.manifest.texts.filter((t) => t.k.startsWith('txt:'))).toEqual([]);
    expect(new Set(kit.manifest.texts.map((t) => t.k)).size).toBe(kit.manifest.texts.length);
    expect(kit.manifest.photos).toEqual(['main-stage', 'home-elena', 'home-marcus', 'home-amira', 'venue-atrium']);
    expect(kit.manifest.pages.map((p) => p.id)).toEqual(['home', 'schedule', 'speakers', 'venue', 'tickets']);
  });

  it('every text key hits the static page: data-i18n keys exist, sel: selectors match exactly one node', () => {
    const html = readFileSync(new URL('../src/catalogue/main-port/chroma-live/site.html', import.meta.url), 'utf8');
    const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)![1]!.replace(/<script[\s\S]*?<\/script>/gi, '');
    const { document } = new JSDOM(`<!doctype html><body><div id="${ID}">${body}</div></body>`).window;
    const bad: string[] = [];
    for (const t of kitFor(ID)!.manifest.texts) {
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
      const files = [...r.files].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, c]) => `${p}\0${H(c as string)}\n`).join('');
      found[target] = `${r.files.size}:${H(files)}`;
    }
    expect(found).toEqual(BASELINE);
    const doc = renderDocument(build(), build().pages[0]!, { target: 'html', locale: 'en' });
    expect(doc).not.toContain('window.__KIT');
    expect(doc).not.toContain('data-kit-slot');
  });

  it('the editor preview carries the bridge, the edit hooks and the photo slot tags', () => {
    const site = build();
    const sec = site.pages[0]!.sections[0]!;
    const doc = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    expect(doc).toContain('window.__KIT=');
    expect(doc).toContain(`"edit":"${sec.id}"`);
    expect(doc).toContain(`"rootId":"${ID}"`);
    expect(doc).toContain('Universal guarded DOM bridge');
    expect(doc).toContain('data-kit-slot="main-stage"');
    expect(doc).toContain(`data-wb-section="${sec.id}"`);
  });

  it('the owner edits reach the HTML, PHP and Next.js exports', () => {
    const { site, selKey } = edited();
    const html = String(exportHtml(site, opts).get('index.html'));
    const php = String(exportPhp(site, opts).files.get('index.php'));
    const nextFiles = exportNext(site, opts).files;
    const next = String(nextFiles.get('content/pages/index.html'));
    for (const [name, out] of [['html', html], ['php', php], ['next', next]] as const) {
      expect(out, name).toContain(OWNER.nav.en);
      expect(out, name).toContain('Owner selector text');
      expect(out, name).toContain(JSON.stringify(selKey).slice(1, -1));
      expect(out, name).toContain('"main-stage":{"url":');
      expect(out, name).toContain('owner-stage.webp');
      expect(out, name).toContain(`--accent-violet:${OWNER.color}`);
      expect(out, name).toContain(`#${ID} [data-route="tickets"]`);
      expect(out, name).toContain('data-kit-slot="main-stage"');
      expect(out, name).toContain('Universal guarded DOM bridge');
      expect(out, name).not.toContain('"edit":');
    }
    expect(nextFiles.get('content/site.json')).toBeDefined();
    expect(String(nextFiles.get('content/site.json'))).toContain(OWNER.nav.ru);
  });

  it('in the exported page the bridge applies texts in both languages, the photo and hides the route', async () => {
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
    const tick = () => new Promise((r) => setTimeout(r, 120));
    await tick();
    const nav = () => document.querySelector(`#${ID} [data-i18n="nav.schedule"]`)!.textContent;
    expect(nav()).toBe(OWNER.nav.en);
    expect(document.querySelector(`#${ID} img[data-kit-slot="main-stage"]`)!.getAttribute('src')).toBe(OWNER.photo);
    expect(document.querySelector(`#${ID} img[data-kit-slot="venue-atrium"]`)!.getAttribute('src')).toContain('venue-atrium.jpg');
    // The page's own EN/RU switch: the bridge follows it with the owner's RU text.
    (document.querySelector(`#${ID} [data-lang="ru"]`) as HTMLElement).click();
    await tick();
    expect(document.documentElement.lang).toBe('ru');
    expect(nav()).toBe(OWNER.nav.ru);
    dom.window.close();
  });
});
