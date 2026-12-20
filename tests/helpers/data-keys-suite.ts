// Shared suite of Stage 3.2c data keys on main-port templates whose page script renders from JS data: one table row per
// template (tests/main-port-data-keys-*.test.ts). Texts and photos are edited in the data (src/catalogue/main-port/data-keys.ts).
import { createHash } from 'node:crypto';
import { describe, expect, it } from 'vitest';
// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM } from 'jsdom';
import { renderDocument, setText, TEMPLATES, updateSection, type Site } from '../../src/core';
import '../../src/catalogue';
import { describeTemplate, verifyCapabilities } from '../../src/catalogue/capabilities/manifest';
import { kitFor, kitState } from '../../src/catalogue/estates/kit';
import { mainPortHints } from '../../src/catalogue/main-port/adapter';
import { findDataBlocks, isDataKey, resolveDataLeaf, scriptSafeString, sinkSafe } from '../../src/catalogue/main-port/data-keys';
import { localiseMainPortAssets } from '../../src/catalogue/main-port/render';
import { exportHtml, exportNext, exportPhp, prepareExportFiles } from '../../src/export';
import { undoPortFormScript, withoutPortForms } from './port-forms';
import { startLangSnippets, undoSchema33, undoStartLang } from './start-lang';
import { stage5Files, undoStage5 } from './stage5';
import { NASTY } from './data-keys';

export interface DataKeysCase {
  id: string;
  /** The template's site.html (Vite ?raw import in the test file). */
  siteHtml: string;
  /** Exports of the untouched template on source before its data keys existed. */
  baseline: Record<'html' | 'php' | 'next', string>;
  /** Data-key texts; `bridge`: texts the DOM bridge edits (data-i18n / sel:) in a hybrid template (default 0). */
  texts: number;
  bridge?: number;
  photos: string[];
  pages: string[];
  colors: string[];
  /** Keys whose EN and RU texts are the same (neutral strings and identical pairs). */
  neutral: string[];
  /** Script-rendered texts of the home page: how many, how many come from data keys, neutral ones, and the rest. */
  /** `afterTotal`: leaves after the edit, when an original text with inline markup (`<br>`) becomes a plain leaf. */
  home: { total: number; afterTotal?: number; fromData: number; neutralOnRu: number; rest: { en: string[]; ru: string[] } };
  ui: {
    /** Where the page script renders (leaves are counted under it). */
    root: string;
    title: { key: string; sel: string };
    nav: { key: string; sel: string };
    item: string;
    brand?: { key: string; sel: string };
    /** The page's own button that switches to RU. */
    langButton: string;
    /** The whole language switch, left out of the counted texts (default: langButton). */
    langGroup?: string;
    /** A substring of the template's own photo URL that must disappear after the photo edit. */
    photo: string;
    /** Images that still show that URL after the edit, because another data photo uses the same file (default 0). */
    photoLeft?: number;
  };
}

const H = (x: string | Uint8Array) => createHash('sha256').update(x).digest('hex');
const opts = { badge: false, admin: false, whiteLabel: true };
const OWNER_PHOTO = '/assets/img/owner-photo.webp';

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

const tick = () => new Promise((r) => setTimeout(r, 150));
async function open(html: string, lang?: string) {
  const dom = new JSDOM(html, {
    // `?lang=` as a preview link would pass it; the page language itself is covered by tests/main-port-start-lang.test.ts
    url: lang ? `https://example.test/?lang=${lang}` : 'https://example.test/',
    runScripts: 'dangerously',
    pretendToBeVisual: true,
    beforeParse(w: Record<string, unknown> & { HTMLCanvasElement: { prototype: Record<string, unknown> }; addEventListener: (t: string, f: (e: Event) => void) => void }) {
      w.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.scrollTo = () => {};
      w.HTMLCanvasElement.prototype.getContext = () => null;
      w.addEventListener('error', (e) => e.preventDefault());
      // Page clocks are fixed (a weekday morning): texts that depend on the time of day (opening hours, today's
      // slots) must not make the counts below depend on when the suite runs.
      const RealDate = w.Date as DateConstructor;
      const FIXED = RealDate.parse('2026-06-10T09:00:00Z');
      w.Date = class extends RealDate {
        constructor(...args: unknown[]) { super(...((args.length ? args : [FIXED]) as [number])); }
        static override now() { return FIXED; }
      };
    },
  });
  await tick();
  return dom;
}
const textOf = (el: Element | null) => el?.textContent ?? null;

export function dataKeysSuite(cases: DataKeysCase[]): void {
  describe.each(cases)('Stage 3.2c data keys: $id', (c) => {
    const template = TEMPLATES.find((t) => t.id === c.id)!;
    const build = () => template.build({ locales: ['ru', 'en'] });
    const kit = () => kitFor(c.id)!;
    const leaves = (document: Document): string[] =>
      [...document.querySelectorAll(`#${c.id} ${c.ui.root} *`)]
        .filter((el) => el.children.length === 0 && !el.closest(`${c.ui.langGroup ?? c.ui.langButton},script,style,svg,select,option`))
        .map((el) => el.textContent!.replace(/\s+/g, ' ').trim())
        .filter((t) => /\p{L}/u.test(t));
    /** Owner edits made the way the editor makes them: setText on kit.t.<key> per language, photo through Kit state. */
    function edited(texts: Record<string, { en?: string; ru?: string }>, photo = true): Site {
      let site = build();
      const sec = site.pages[0]!.sections[0]!;
      for (const [k, v] of Object.entries(texts)) for (const lang of ['en', 'ru'] as const) if (v[lang] !== undefined) site = setText(site, sec.id, `kit.t.${k}`, lang, v[lang]!);
      if (photo && c.photos[0]) {
        const state = kitState(site.pages[0]!.sections[0]!.props);
        site = updateSection(site, sec.id, { props: { ...site.pages[0]!.sections[0]!.props, kit: { ...state, photos: { [c.photos[0]]: { src: OWNER_PHOTO } } } } });
        site.assets.push({ path: OWNER_PHOTO, mime: 'image/webp', data: 'UklGRgAAAABXRUJQ' });
      }
      return site;
    }

    it('registers a Kit manifest whose texts and photos are all data keys that resolve in the page', () => {
      const { manifest, hints } = kit();
      expect(hints).toEqual(mainPortHints(manifest));
      const data = manifest.texts.filter((t) => isDataKey(t.k));
      expect(data).toHaveLength(c.texts);
      expect(manifest.texts).toHaveLength(c.texts + (c.bridge ?? 0));
      expect(new Set(manifest.texts.map((t) => t.k)).size).toBe(manifest.texts.length);
      // a dictionary entry the bridge already edits is not offered a second time: it is the bridge key's alias
      const aliases = manifest.texts.filter((t) => t.data);
      expect(aliases.every((t) => !isDataKey(t.k) && t.data!.split('/').pop() === t.k), 'alias = same dictionary key').toBe(true);
      expect(data.filter((t) => aliases.some((a) => a.data === t.k)).map((t) => t.k)).toEqual([]);
      expect(manifest.photos.filter((p) => isDataKey(p))).toEqual(c.photos);
      expect(manifest.pages.map((p) => p.id)).toEqual(c.pages);
      expect(manifest.colors.map((x) => x.var)).toEqual(c.colors);
      const blocks = findDataBlocks(localiseMainPortAssets(c.id, c.siteHtml));
      for (const t of [...data, ...manifest.texts.filter((x) => x.data).map((x) => ({ ...x, k: x.data! }))]) {
        expect(resolveDataLeaf(blocks, t.k, 'en')?.node.value, t.k).toBe(t.en);
        expect(resolveDataLeaf(blocks, t.k, 'ru')?.node.value, t.k).toBe(t.ru);
      }
      for (const p of c.photos) expect(resolveDataLeaf(blocks, p, 'en')?.shape, p).toBe('neutral');
      expect(data.filter((t) => t.en === t.ru).map((t) => t.k)).toEqual(c.neutral);
    });

    it('an untouched site exports byte-identically to the baseline (HTML, PHP, Next.js)', () => {
      const found: Record<string, string> = {};
      const undone = { undone: 0 };
      const schema33 = { undone: 0 };
      const formScript = { undone: 0 };
      const stage5 = { undone: 0 };
      for (const target of ['html', 'php', 'next'] as const) {
        const r = prepareExportFiles(normalise(withoutPortForms(c.id, build())), target, { badge: false, admin: target !== 'html', random: (n) => '0'.repeat(n * 2) }, { language: 'en', qaErrors: 0 });
        // Stage 3.2g: the RU page's start-language substitution is turned back, so the pre-3.2g digest still holds
        const shipped = stage5Files(target, r.files);
        const files = [...shipped].sort(([a], [b]) => (a < b ? -1 : 1)).map(([p, x]) => `${p}\0${H(undoPortFormScript(c.id, undoStartLang(c.id, undoSchema33(p, undoStage5(target, p, x as string, stage5) as string, schema33) as string, undone), formScript) as string)}\n`).join('');
        found[target] = `${shipped.size}:${H(files)}`;
      }
      expect(found).toEqual(c.baseline);
      // forms step: the live booking branch and the note marker are the only script changes (estates engine)
      expect(formScript.undone > 0).toBe(['aura-skyline', 'solaris-riviera'].includes(c.id));
      expect(stage5.undone).toBeGreaterThan(0); // the Stage 5 server files were present and turned back exactly
      // the RU page of each export carries the substitution (HTML and PHP here: the id-normalised Next.js fixture holds
      // no page script), and the real Next.js export below; none for a template that needs none
      const snip = startLangSnippets(c.id);
      expect(undone.undone).toBe(snip ? 2 : 0);
      // the Next.js export carries the Stage 3.3 schema (the only other change)
      expect(schema33.undone).toBe(1);
      if (snip) {
        const next = prepareExportFiles(build(), 'next', { badge: false, admin: true }, { language: 'en', qaErrors: 0 }).files;
        expect(String(next.get('content/pages/index.html'))).toContain(snip.patched);
        expect(String(next.get('content/pages/en.html'))).toContain(snip.original);
      }
      const site = build();
      expect(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' })).not.toContain('window.__KIT');
    });

    it('Capability Manifest 3.1 confirms the template: texts and photos verified through the Kit engine', () => {
      const site = build();
      const entry = describeTemplate(template, site);
      expect(entry.engine).toBe('kit');
      expect(entry.editing.texts).toMatchObject({ status: 'implemented', count: c.texts + (c.bridge ?? 0) });
      const allPhotos = kit().manifest.photos.length;
      expect(entry.editing.photos).toMatchObject({ status: allPhotos ? 'implemented' : 'none', count: allPhotos });
      const { entry: verified, failures } = verifyCapabilities(template, entry, site);
      expect(failures).toEqual([]);
      expect(verified.editing.texts.status).toBe('verified');
      if (c.photos.length) expect(verified.editing.photos.status).toBe('verified');
      expect(verified.warnings.join(' ')).not.toMatch(/Static copy/);
    });

    it('the owner edits reach the HTML, PHP and Next.js exports', () => {
      const site = edited({ [c.ui.title.key]: { en: 'Owner EN title', ru: 'Заголовок владельца' }, [c.ui.nav.key]: { en: NASTY } });
      const html = String(exportHtml(site, opts).get('index.html'));
      const php = String(exportPhp(site, opts).files.get('index.php'));
      const nextFiles = exportNext(site, opts).files;
      const next = String(nextFiles.get('content/pages/index.html'));
      for (const [name, out] of [['html', html], ['php', php], ['next', next]] as const) {
        expect(out, name).toContain('"Owner EN title"');
        expect(out, name).toContain('"Заголовок владельца"');
        // a text the script puts into markup is stored HTML-escaped (Kit manifest `esc`, see sinkSafe)
        expect(out, name).toContain(scriptSafeString(sinkSafe(NASTY, kit().manifest.texts.find((t) => t.k === c.ui.nav.key)?.esc)));
        if (c.photos.length) expect(out, name).toContain('owner-photo.webp');
        expect(out, name).not.toContain('globalThis.pwned=1</script>');
        expect(out, name).not.toContain('"edit":');
      }
      expect(String(nextFiles.get('content/site.json'))).toContain('Заголовок владельца');
    });

    it('a bridge key with a dictionary alias edits the dictionary too (both languages, every export)', () => {
      const alias = kit().manifest.texts.find((t) => t.data);
      if (!alias) return;
      const site = edited({ [alias.k]: { en: 'Alias edit EN', ru: 'Правка псевдонима' } }, false);
      const html = String(exportHtml(site, opts).get('index.html'));
      const php = String(exportPhp(site, opts).files.get('index.php'));
      for (const [name, out] of [['html', html], ['php', php]] as const) {
        const blocks = findDataBlocks(out);
        expect(resolveDataLeaf(blocks, alias.data!, 'en')?.node.value, name).toBe('Alias edit EN');
        expect(resolveDataLeaf(blocks, alias.data!, 'ru')?.node.value, name).toBe('Правка псевдонима');
      }
    });

    it('in the exported page the edited texts (special characters included) and the photo render and follow the EN/RU switch', async () => {
      const site = edited({
        [c.ui.title.key]: { en: NASTY, ru: 'Заголовок владельца' },
        [c.ui.nav.key]: { en: 'Owner nav', ru: 'Меню владельца' },
        [c.ui.item]: { en: 'Owner item', ru: 'Позиция владельца' },
        ...(c.ui.brand ? { [c.ui.brand.key]: { en: 'Owner Brand' } } : {}),
      });
      const dom = await open(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' }));
      const { document } = dom.window;
      const w = dom.window as unknown as { pwned?: number };
      const $ = (s: string) => document.querySelector(`#${c.id} ${s}`);
      expect(textOf($(c.ui.title.sel))).toBe(NASTY);
      expect(w.pwned).toBeUndefined();
      expect(textOf($(c.ui.nav.sel))).toBe('Owner nav');
      if (c.ui.brand) expect(textOf($(c.ui.brand.sel))).toBe('Owner Brand');
      expect(leaves(document)).toContain('Owner item');
      if (c.photos.length) {
        const srcs = [...document.querySelectorAll(`#${c.id} img`)].map((i) => i.getAttribute('src') ?? '');
        expect(srcs).toContain(OWNER_PHOTO);
        expect(srcs.filter((x) => x.includes(c.ui.photo))).toHaveLength(c.ui.photoLeft ?? 0);
      }
      ($(c.ui.langButton) as HTMLElement).click();
      await tick();
      expect(document.documentElement.lang).toBe('ru');
      expect(textOf($(c.ui.title.sel))).toBe('Заголовок владельца');
      expect(textOf($(c.ui.nav.sel))).toBe('Меню владельца');
      if (c.ui.brand) expect(textOf($(c.ui.brand.sel))).toBe('Owner Brand');
      expect(leaves(document)).toContain('Позиция владельца');
      ($(c.ui.nav.sel) as HTMLElement).click();
      await tick();
      expect(leaves(document)).toContain('Меню владельца');
      dom.window.close();
    });

    it('home page: every script-rendered text is accounted for (data keys or numbers the code formats)', async () => {
      // neutral = one string for both languages (shape), not a pair that happens to have the same EN and RU text
      const blocks = findDataBlocks(localiseMainPortAssets(c.id, c.siteHtml));
      const neutral = new Set(kit().manifest.texts.filter((t) => isDataKey(t.k) && resolveDataLeaf(blocks, t.k, 'en')?.shape === 'neutral').map((t) => t.k));
      // every text of the manifest, bridge keys of a hybrid template included: what is left is not editable at all
      const all = Object.fromEntries(kit().manifest.texts.map((t, i) => [t.k, neutral.has(t.k) ? { en: `N${i}x`, ru: `Z${i}x` } : { en: `E${i}x`, ru: `R${i}x` }]));
      for (const lang of ['en', 'ru'] as const) {
        const base = await open(renderDocument(build(), build().pages[0]!, { target: 'html', locale: lang }), lang);
        expect(base.window.document.documentElement.lang).toBe(lang);
        const before = leaves(base.window.document);
        base.window.close();
        const site = edited(all, false);
        const dom = await open(renderDocument(site, site.pages[0]!, { target: 'html', locale: lang }), lang);
        const after = leaves(dom.window.document);
        dom.window.close();
        expect(before, lang).toHaveLength(c.home.total);
        expect(after, lang).toHaveLength(c.home.afterTotal ?? c.home.total);
        const marker = lang === 'en' ? /[EN]\d+x/ : /[RN]\d+x/;
        expect(after.filter((t) => marker.test(t)), lang).toHaveLength(c.home.fromData);
        // a neutral string shows the EN edit in both languages, never the RU one
        expect(after.filter((t) => /Z\d+x/.test(t)), lang).toEqual([]);
        if (lang === 'ru') expect(after.filter((t) => /N\d+x/.test(t))).toHaveLength(c.home.neutralOnRu);
        expect(after.filter((t) => !marker.test(t)), lang).toEqual(c.home.rest[lang]);
      }
    });

    it('every data text is safe wherever the page script puts it (text, markup, attribute) on every page', async () => {
      // the generator's sink probe marks texts the script concatenates into markup (`esc`); the adapter escapes them
      const INJ = `x"' <img src=x onerror="globalThis.pwned=1"><b data-inj>y</b> &amp; </script>`;
      // data keys and bridge keys with a dictionary alias (the alias is edited in the script's data too)
      const data = kit().manifest.texts.filter((t) => isDataKey(t.k) || t.data);
      const site = edited(Object.fromEntries(data.map((t) => [t.k, { en: INJ, ru: INJ }])), false);
      const dom = await open(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' }), 'en');
      const { document } = dom.window;
      const w = dom.window as unknown as { pwned?: number; location: { hash: string } };
      const routeOf = (e: Element) => e.getAttribute('data-page') ?? e.getAttribute('data-route') ?? e.getAttribute('href')?.slice(2).split('/')[0];
      let shown = 0;
      for (const page of c.pages) {
        const el = [...document.querySelectorAll(`#${c.id} [data-page], #${c.id} [data-route], #${c.id} a[href^="#/"]`)].find((e) => routeOf(e) === page);
        if (el) (el as HTMLElement).click(); else w.location.hash = `#/${page}`;
        await tick();
        expect(document.querySelector(`#${c.id} [data-inj]`), page).toBeNull();
        expect(document.querySelector(`#${c.id} img[onerror]`), page).toBeNull();
        shown += (document.getElementById(c.id)!.textContent!.match(/<b data-inj>/g) ?? []).length;
      }
      expect(w.pwned).toBeUndefined();
      expect(shown).toBeGreaterThan(0);
      dom.window.close();
    });

    it('the editor preview carries the Kit hooks; data texts are not handed to the DOM bridge', () => {
      let site = build();
      const sec = site.pages[0]!.sections[0]!;
      site = setText(site, sec.id, `kit.t.${c.ui.title.key}`, 'en', 'Preview title');
      const doc = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
      expect(doc).toContain(`"edit":"${sec.id}"`);
      expect(doc).toContain('"Preview title"');
      expect(doc).not.toContain(`"${c.ui.title.key}"`);
    });
  });
}
