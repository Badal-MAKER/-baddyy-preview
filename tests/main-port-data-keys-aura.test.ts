// Stage 3.2c pilot: aura-skyline renders its whole page from JS data (CONFIG, DICT, FALLBACK); its texts and photo are
// edited through data keys (src/catalogue/main-port/data-keys.ts) on top of the shared main-port TemplateAdapter.
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM } from 'jsdom';
import { renderDocument, setText, TEMPLATES, updateSection, type Site } from '../src/core';
import '../src/catalogue';
import { describeTemplate, verifyCapabilities } from '../src/catalogue/capabilities/manifest';
import { kitFor, kitState } from '../src/catalogue/estates/kit';
import { mainPortHints } from '../src/catalogue/main-port/adapter';
import { findDataBlocks, isDataKey, resolveDataLeaf, scriptSafeString } from '../src/catalogue/main-port/data-keys';
import { localiseMainPortAssets } from '../src/catalogue/main-port/render';
import siteHtml from '../src/catalogue/main-port/aura-skyline/site.html?raw';
import { exportHtml, exportNext, exportPhp, prepareExportFiles } from '../src/export';
import { NASTY } from './helpers/data-keys';

const ID = 'aura-skyline';
const H = (x: string | Uint8Array) => createHash('sha256').update(x).digest('hex');
/** Exports of the untouched template on source edebddf (before data keys existed). */
const BASELINE = {
  html: '18:04e60c56463827dacb3bc9dcd5c4d9f9ebb34e237b02a40149e79f6cccdf44c8',
  php: '29:2b48cce9c315aaa3a7c7222203f8793b07d0c723e078dc3d6caf26ecb7079d89',
  next: '52:52d46a4d29121a48aede1d18f23c173f18a06711dcc0fd60eef8cebfcadb5b16',
};
const opts = { badge: false, admin: false, whiteLabel: true };
const template = TEMPLATES.find((t) => t.id === ID)!;
const build = () => template.build({ locales: ['ru', 'en'] });
const kit = () => kitFor(ID)!;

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

const OWNER = { photo: '/assets/img/owner-photo.webp', brand: 'Owner Brand' };
const TITLE = 'data:CONFIG/title';
const NAV = 'data:DICT/catalog';
const ITEM = 'data:CONFIG/items/0/name';

/** Owner edits made the way the editor makes them: setText on kit.t.<key> per language, photo through Kit state. */
function edited(texts: Record<string, { en?: string; ru?: string }>, photo = true): Site {
  let site = build();
  const sec = site.pages[0]!.sections[0]!;
  for (const [k, v] of Object.entries(texts)) for (const lang of ['en', 'ru'] as const) if (v[lang] !== undefined) site = setText(site, sec.id, `kit.t.${k}`, lang, v[lang]!);
  if (photo) {
    const state = kitState(site.pages[0]!.sections[0]!.props);
    site = updateSection(site, sec.id, { props: { ...site.pages[0]!.sections[0]!.props, kit: { ...state, photos: { 'data:FALLBACK': { src: OWNER.photo } } } } });
    site.assets.push({ path: OWNER.photo, mime: 'image/webp', data: 'UklGRgAAAABXRUJQ' });
  }
  return site;
}

async function open(html: string) {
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
  await tick();
  return dom;
}
const tick = () => new Promise((r) => setTimeout(r, 150));
const textOf = (el: Element | null) => el?.textContent ?? null;

/** Texts of the leaves the page script rendered into #app, without the language switch. */
function leaves(document: Document): string[] {
  return [...document.querySelectorAll(`#${ID} #app *`)]
    .filter((el) => el.children.length === 0 && !el.closest('[data-action="language"],script,style,svg,select,option'))
    .map((el) => el.textContent!.replace(/\s+/g, ' ').trim())
    .filter((t) => /\p{L}/u.test(t));
}

describe('Stage 3.2c pilot: aura-skyline data keys', () => {
  it('registers a Kit manifest whose texts and photo are all data keys that resolve in the page', () => {
    const { manifest, hints } = kit();
    expect(hints).toEqual(mainPortHints(manifest));
    expect(manifest.texts).toHaveLength(98);
    expect(manifest.texts.every((t) => isDataKey(t.k))).toBe(true);
    expect(new Set(manifest.texts.map((t) => t.k)).size).toBe(98);
    expect(manifest.photos).toEqual(['data:FALLBACK']);
    expect(manifest.pages.map((p) => p.id)).toEqual(['home', 'catalog', 'detail', 'invest', 'booking']);
    expect(manifest.colors.map((c) => c.var)).toEqual(['--bg', '--ink', '--muted', '--accent', '--blue', '--line']);
    const blocks = findDataBlocks(localiseMainPortAssets(ID, siteHtml));
    for (const t of manifest.texts) {
      expect(resolveDataLeaf(blocks, t.k, 'en')?.node.value, t.k).toBe(t.en);
      expect(resolveDataLeaf(blocks, t.k, 'ru')?.node.value, t.k).toBe(t.ru);
    }
    expect(manifest.texts.filter((t) => t.en === t.ru).map((t) => t.k)).toEqual(['data:CONFIG/brand', ...[0, 1, 2, 3, 4, 5].map((i) => `data:CONFIG/items/${i}/location`)]);
  });

  it('an untouched site exports byte-identically to source edebddf (HTML, PHP, Next.js)', () => {
    const found: Record<string, string> = {};
    for (const target of ['html', 'php', 'next'] as const) {
      const r = prepareExportFiles(normalise(build()), target, { badge: false, admin: target !== 'html', random: (n) => '0'.repeat(n * 2) }, { language: 'en', qaErrors: 0 });
      const files = [...r.files].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, x]) => `${p}\0${H(x as string)}\n`).join('');
      found[target] = `${r.files.size}:${H(files)}`;
    }
    expect(found).toEqual(BASELINE);
    const site = build();
    expect(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' })).not.toContain('window.__KIT');
  });

  it('Capability Manifest 3.1 confirms aura-skyline: texts and photos verified through the Kit engine', () => {
    const site = build();
    const entry = describeTemplate(template, site);
    expect(entry.engine).toBe('kit');
    expect(entry.editing.texts).toMatchObject({ status: 'implemented', count: 98 });
    expect(entry.editing.photos).toMatchObject({ status: 'implemented', count: 1 });
    const { entry: verified, failures } = verifyCapabilities(template, entry, site);
    expect(failures).toEqual([]);
    expect(verified.editing.texts.status).toBe('verified');
    expect(verified.editing.photos.status).toBe('verified');
    expect(verified.warnings.join(' ')).not.toMatch(/Static copy/);
  });

  it('the owner edits reach the HTML, PHP and Next.js exports', () => {
    const site = edited({ [TITLE]: { en: 'Owner EN title', ru: 'Заголовок владельца' }, [NAV]: { en: NASTY } });
    const html = String(exportHtml(site, opts).get('index.html'));
    const php = String(exportPhp(site, opts).files.get('index.php'));
    const nextFiles = exportNext(site, opts).files;
    const next = String(nextFiles.get('content/pages/index.html'));
    for (const [name, out] of [['html', html], ['php', php], ['next', next]] as const) {
      expect(out, name).toContain('"Owner EN title"');
      expect(out, name).toContain('"Заголовок владельца"');
      expect(out, name).toContain(scriptSafeString(NASTY));
      expect(out, name).toContain('owner-photo.webp');
      expect(out, name).not.toContain('globalThis.pwned=1</script>');
      expect(out, name).not.toContain('"edit":');
    }
    expect(String(nextFiles.get('content/site.json'))).toContain('Заголовок владельца');
  });

  it('in the exported page the edited texts (special characters included) and the photo render and follow the EN/RU switch', async () => {
    const site = edited({
      [TITLE]: { en: NASTY, ru: 'Заголовок владельца' },
      [NAV]: { en: 'Owner catalogue', ru: 'Каталог владельца' },
      [ITEM]: { en: 'Owner residence', ru: 'Резиденция владельца' },
      'data:CONFIG/brand': { en: OWNER.brand },
    });
    const dom = await open(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' }));
    const { document } = dom.window;
    const w = dom.window as unknown as { pwned?: number };
    const $ = (s: string) => document.querySelector(`#${ID} ${s}`);
    expect(document.documentElement.lang).toBe('en');
    expect(textOf($('h1[data-baddy-edit="heroTitle"]'))).toBe(NASTY);
    expect(w.pwned).toBeUndefined();
    expect(textOf($('nav [data-page="catalog"]'))).toBe('Owner catalogue');
    expect(textOf($('.brand [data-baddy-edit="brand"]'))).toBe(OWNER.brand);
    expect(leaves(document)).toContain('Owner residence');
    expect([...document.querySelectorAll(`#${ID} img`)].map((i) => i.getAttribute('src'))).toContain(OWNER.photo);
    expect(document.querySelector(`#${ID} img[src*="aura-hero"]`)).toBeNull();
    // The page's own EN/RU switch re-renders from the edited data.
    ($('[data-action="language"]') as HTMLElement).click();
    await tick();
    expect(document.documentElement.lang).toBe('ru');
    expect(textOf($('h1[data-baddy-edit="heroTitle"]'))).toBe('Заголовок владельца');
    expect(textOf($('nav [data-page="catalog"]'))).toBe('Каталог владельца');
    expect(textOf($('.brand [data-baddy-edit="brand"]'))).toBe(OWNER.brand);
    expect(leaves(document)).toContain('Резиденция владельца');
    // and another route of the page
    ($('nav [data-page="catalog"]') as HTMLElement).click();
    await tick();
    expect(leaves(document)).toContain('Каталог владельца');
    dom.window.close();
  });

  it('home page: all 63 script-rendered texts are accounted for — 59 come from data keys, 4 are numbers the code formats', async () => {
    const all = Object.fromEntries(kit().manifest.texts.map((t, i) => [t.k, { en: `E${i}x`, ru: `R${i}x` }]));
    // neutral strings (brand, locations: one value for both languages) show the EN edit on the RU page too
    for (const [lang, marker] of [['en', /E\d+x/], ['ru', /[ER]\d+x/]] as const) {
      const base = await open(renderDocument(build(), build().pages[0]!, { target: 'html', locale: lang }));
      expect(base.window.document.documentElement.lang).toBe(lang);
      const before = leaves(base.window.document);
      base.window.close();
      const site = edited(all, false);
      const dom = await open(renderDocument(site, site.pages[0]!, { target: 'html', locale: lang }));
      const after = leaves(dom.window.document);
      dom.window.close();
      expect(before, lang).toHaveLength(63);
      expect(after, lang).toHaveLength(63);
      const fromData = after.filter((t) => marker.test(t));
      const rest = after.filter((t) => !marker.test(t));
      expect(fromData, lang).toHaveLength(59);
      if (lang === 'ru') expect(fromData.filter((t) => /E\d+x/.test(t)), 'neutral on RU').toHaveLength(8);
      expect(rest, lang).toEqual(lang === 'en' ? ['$38,400 / mo', 'L84', 'L76', 'L68'] : ['38 400 $ / мес', 'L84', 'L76', 'L68']);
    }
  });

  it('the editor preview carries the Kit hooks; data texts are not handed to the DOM bridge', () => {
    let site = build();
    const sec = site.pages[0]!.sections[0]!;
    site = setText(site, sec.id, `kit.t.${TITLE}`, 'en', 'Preview title');
    const doc = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    expect(doc).toContain(`"edit":"${sec.id}"`);
    expect(doc).toContain('"Preview title"');
    expect(doc).not.toContain(`"${TITLE}"`);
  });
});
