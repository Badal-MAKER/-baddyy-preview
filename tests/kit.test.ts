// Слой правок шаблона (kit v1, пилот AZULEJO MAR + KOJI): правки клиента хранятся поверх шаблона в props.kit,
// код страницы не меняется — меню, бронь, корзина и заявки продолжают работать, а обновление шаблона не стирает правки.
import { describe, expect, it } from 'vitest';
import { applyGuardrails, renderDocument, setTheme, TEMPLATES } from '../src/core';
import { exportSite } from '../src/export';
import '../src/catalogue';
import { kitBrand, kitColors, kitFor, kitOver, kitProgress, kitRename, kitRuntime, kitThemeColorOverrides, kitThemeFontCss, type KitState } from '../src/catalogue/estates/kit';
import { ESTATES } from '../src/catalogue/estates/specs';
import { contrast } from '../src/core/tokens';

const ids = ['azulejo-mar', 'koji'] as const;
const build = (id: string) => TEMPLATES.find((t) => t.id === id)!.build({ locales: ['en', 'ru'] });
const runtimeOf = (html: string) => JSON.parse(/window\.__KIT=(\{.*?\});?<\/script>/s.exec(html)![1]!) as Record<string, unknown>;

describe('kitOver', () => {
  it('языковой текст заменяет строку или дополняет другой язык', () => {
    expect(kitOver('a', { en: 'b' })).toEqual({ en: 'b' });
    expect(kitOver({ en: 'a', ru: 'а' }, { ru: 'б' })).toEqual({ en: 'a', ru: 'б' });
  });
  it('массив целиком заменяет список, объект с индексами правит отдельные элементы', () => {
    expect(kitOver([1, 2, 3], [9])).toEqual([9]);
    expect(kitOver([{ p: 1 }, { p: 2 }], { 1: { p: 5 } })).toEqual([{ p: 1 }, { p: 5 }]);
    expect(kitOver({ a: 1, b: { c: 2 } }, { b: { c: 3 } })).toEqual({ a: 1, b: { c: 3 } });
  });
});

describe.each(ids.map((id) => [id] as const))('%s', (id) => {
  const kit = kitFor(id)!;
  const { manifest, hints } = kit;

  it('манифест: тексты с ключами на обоих языках, фото, цвета, страницы', () => {
    expect(manifest.version).toBe(1);
    expect(manifest.texts.length).toBeGreaterThan(100);
    expect(new Set(manifest.texts.map((x) => x.k)).size).toBe(manifest.texts.length);
    for (const x of manifest.texts) { expect(x.en.length).toBeGreaterThan(0); expect(x.ru.length).toBeGreaterThan(0); }
    expect(manifest.photos).toContain('hero');
    expect(manifest.colors.length).toBeGreaterThan(3);
    expect(manifest.pages.map((p) => p.id)).toContain('home');
    for (const c of hints.colors) expect(manifest.colors.some((m) => m.var === c.var)).toBe(true);
    for (const k of hints.title ?? []) expect(manifest.texts.some((x) => x.k === k)).toBe(true);
    for (const p of manifest.photos) expect(hints.photos?.[p], p).toBeTruthy();
  });

  it('render: без правок страница та же, на холсте — __KIT и data-wb-section', () => {
    const site = build(id);
    const page = site.pages[0]!;
    const html = renderDocument(site, page, { target: 'html', locale: 'en' });
    const kitData = runtimeOf(html);
    expect(kitData.edit).toBeUndefined();
    expect(kitData.lang).toBe('en');
    expect(html).not.toContain('data-wb-section');
    const preview = renderDocument(site, page, { target: 'preview', locale: 'ru', editable: true });
    expect(runtimeOf(preview).edit).toBe(page.sections[0]!.id);
    expect(preview).toContain(`data-wb-section="${page.sections[0]!.id}"`);
  });

  it('правки попадают в экспорт: текст, данные, фото, цвета, скрытая страница', () => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    const text = manifest.texts.find((x) => x.page === 'home' && x.en.length > 12)!;
    const hidden = manifest.pages.find((p) => p.id !== 'home')!.id;
    const color = hints.colors.find((c) => !c.on)!.var;
    const state: KitState = {
      t: { [text.k]: { en: 'Our own words', ru: 'Наши слова' } },
      d: { brand: { name: 'Casa Nova' } },
      photos: { hero: { src: `/assets/img/${id}-${manifest.photos.find((p) => p !== 'hero')}.webp` } },
      colors: { [color]: '#123456' },
      hidden: [hidden, 'home'],
    };
    sec.props = { ...sec.props, kit: state };
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'ru' });
    const rt = runtimeOf(html);
    expect((rt.t as Record<string, unknown>)[text.k]).toEqual({ en: 'Our own words', ru: 'Наши слова' });
    expect(rt.hidden).toEqual([hidden]);
    expect(html).toContain(`[data-page="${hidden}"]`);
    expect(html).toContain(`${color}:#123456`);
    expect(html).not.toMatch(/<\/script><script>alert/);
    const files = exportSite(site, 'php', { badge: false, admin: false }).files;
    expect(String(files.get('index.php'))).toContain('Our own words');
    expect(String(files.get('index.php'))).toContain(`${color}:#123456`);
  });

  it('текст с </script> не ломает страницу', () => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    sec.props = { ...sec.props, kit: { t: { [manifest.texts[3]!.k]: { en: '</script><script>alert(1)</script>' } } } };
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(html).not.toContain('</script><script>alert(1)');
  });

  it('один язык прячет переключатель языка', () => {
    const site = TEMPLATES.find((t) => t.id === id)!.build({ locales: ['en'] });
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(html).toContain('[data-lang-to]{display:none');
  });

  it('цвета: читаемость поправляется автоматически', () => {
    const pair = hints.colors.find((c) => c.on)!;
    const bg = manifest.colors.find((c) => c.var === pair.on)!.value;
    const out = kitColors(manifest, hints, { [pair.var]: bg });
    expect(contrast(out[pair.var]!, bg)).toBeGreaterThanOrEqual((pair.ratio ?? 4.5) - 0.05);
  });

  it('название меняется везде одной правкой и возвращается', () => {
    const renamed = kitRename(manifest, hints, {}, 'Casa Lua');
    expect(kitBrand(manifest, renamed)).toBe('Casa Lua');
    const upper = manifest.texts.filter((x) => x.en.toLowerCase() === kitBrand(manifest, {}).toLowerCase());
    expect(upper.length).toBeGreaterThan(0);
    for (const x of upper) expect(renamed.t?.[x.k]?.en?.toLowerCase()).toBe('casa lua');
    const [a, b] = hints.title!;
    expect(renamed.t?.[a]?.en).toMatch(/^casa $/i);
    expect(renamed.t?.[b]?.en?.replace(/[.!]$/, '')).toMatch(/^lua$/i);
    const back = kitRename(manifest, hints, renamed, kitBrand(manifest, {}));
    expect(back.t).toEqual({});
    expect(back.d).toEqual({});
    expect(kitProgress(manifest, back).changedTexts).toBe(0);
  });

  it('runtime: фото только из слотов шаблона', () => {
    const r = kitRuntime(manifest, hints, { photos: { hero: { src: '/a.webp' }, evil: { src: '/b.webp' } } }, { lang: 'en', asset: (p) => p });
    const data = JSON.parse(r.script.replace(/^window\.__KIT=/, '').replace(/;$/, '')) as { photos: Record<string, unknown> };
    expect(Object.keys(data.photos)).toEqual(['hero']);
  });
});

const sprint2aIds = ['arcline', 'aurelia-medical', 'mono-volt', 'vela-nila', 'urbankey', 'forma-homes', 'sola-quarter', 'solstice-pulse'] as const;

describe.each(sprint2aIds.map((id) => [id] as const))('Kit estate (domBridge): %s', (id) => {
  const kit = kitFor(id)!;
  const { manifest, hints } = kit;

  it('manifest & hints: valid texts, photos, colors, pages, themeMap and domBridge', () => {
    expect(manifest.version).toBe(1);
    expect(manifest.texts.length).toBeGreaterThanOrEqual(20);
    expect(new Set(manifest.texts.map((x) => x.k)).size).toBe(manifest.texts.length);
    for (const x of manifest.texts) { expect(x.en.length).toBeGreaterThan(0); expect(x.ru.length).toBeGreaterThan(0); }
    expect(manifest.photos.length).toBeGreaterThanOrEqual(3);
    expect(manifest.colors.length).toBeGreaterThanOrEqual(5);
    expect(manifest.pages.map((p) => p.id)).toContain('home');
    expect(hints.domBridge).toBe(true);
    expect(hints.themeMap?.primary).toBeTruthy();
    for (const c of hints.colors) expect(manifest.colors.some((m) => m.var === c.var)).toBe(true);
    for (const p of manifest.photos) expect(hints.photos?.[p], p).toBeTruthy();
  });

  it('unedited export is zero-diff (no __KIT / DOM bridge), while editable preview includes them', () => {
    const site = build(id);
    const uneditedHtml = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(uneditedHtml).not.toContain('window.__KIT=');
    expect(uneditedHtml).not.toContain('obs.disconnect()');

    const preview = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    expect(preview).toContain('window.__KIT=');
    expect(preview).toContain('obs.disconnect()');
  });

  it('edits round-trip into preview, HTML and PHP export with guarded DOM bridge', () => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    const text = manifest.texts[0]!;
    const photoSlot = manifest.photos[0]!;
    const hidden = manifest.pages.find((p) => p.id !== 'home')!.id;
    const colorVar = hints.colors[0]!.var;

    const state: KitState = {
      t: { [text.k]: { en: 'Custom EN title', ru: 'Свой заголовок RU' } },
      photos: { [photoSlot]: { src: '/assets/uploads/custom.webp', focus: { x: 25, y: 75 } } },
      colors: { [colorVar]: '#1E3A8A' },
      hidden: [hidden, 'home'],
    };
    sec.props = { ...sec.props, kit: state };

    const preview = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'ru', editable: true });
    const rt = runtimeOf(preview);
    expect(rt.edit).toBe(sec.id);
    expect(rt.rootId).toBe(id);
    expect((rt.t as Record<string, unknown>)[text.k]).toEqual({ en: 'Custom EN title', ru: 'Свой заголовок RU' });
    expect((rt.photos as Record<string, { focus?: { x: number; y: number } }>)[photoSlot]?.focus).toEqual({ x: 25, y: 75 });
    expect(rt.hidden).toEqual([hidden]);
    expect(preview).toContain('obs.disconnect()');
    expect(preview).toContain(`${colorVar}:#1E3A8A`);

    const phpFiles = exportSite(site, 'php', { badge: false, admin: false }).files;
    const indexPhp = String(phpFiles.get('index.php'));
    expect(indexPhp).toContain('Custom EN title');
    expect(indexPhp).toContain(`${colorVar}:#1E3A8A`);
  });

  it('switching Pro -> Beginner (safe policy) never resets or truncates Kit edits', () => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    const longText = 'A'.repeat(240);
    const kitEdit: KitState = {
      t: { [manifest.texts[0]!.k]: { en: longText, ru: longText } },
      colors: { [hints.colors[0]!.var]: '#123456' },
      photos: { [manifest.photos[0]!]: { src: '/assets/uploads/keep.webp', focus: { x: 40, y: 60 } } },
    };
    sec.props = { ...sec.props, kit: kitEdit };
    const after = applyGuardrails(site, 'beginner', { policy: 'safe' }).site;
    expect(after.pages[0]!.sections[0]!.props.kit).toEqual(kitEdit);
  });
});

describe('Kit global Theme sync (all 6 Kit templates)', () => {
  const allKitIds = [...ids, ...sprint2aIds] as const;

  for (const id of allKitIds) {
    it(`${id}: zero-diff on default Theme, syncs colors and fonts when Theme changes`, () => {
      const kit = kitFor(id)!;
      const base = build(id);
      const defaultColors = ESTATES[id].colors;

      expect(kitThemeColorOverrides(kit.hints, base.theme, defaultColors)).toEqual({});
      expect(kitThemeFontCss(kit.hints, base.theme, id)).toBe('');

      const themed = setTheme(base, {
        colors: { ...base.theme.colors, primary: '#0F766E' },
        fonts: { heading: 'geometric', body: 'humanist' },
      });
      const html = renderDocument(themed, themed.pages[0]!, { target: 'html', locale: 'en' });
      const primaryVar = kit.hints.themeMap!.primary!;
      expect(html).toContain(`${primaryVar}:`);
      expect(html).toContain('Avenir');
      expect(html).toContain('Seravek');
    });
  }
});

const sprint2cShopIds = ['aether-peak', 'archive-objects', 'botanical-alchemy', 'neo-labs', 'vibe-cart'] as const;

describe.each(sprint2cShopIds.map((id) => [id] as const))('Kit shop (domBridge): %s', (id) => {
  const kit = kitFor(id)!;
  const { manifest, hints } = kit;

  it('manifest & hints: valid texts, photos, colors, pages, themeMap and domBridge', () => {
    expect(manifest.version).toBe(1);
    expect(manifest.texts.length).toBeGreaterThanOrEqual(50);
    expect(new Set(manifest.texts.map((x) => x.k)).size).toBe(manifest.texts.length);
    for (const x of manifest.texts) { expect(x.en.length).toBeGreaterThan(0); expect(x.ru.length).toBeGreaterThan(0); }
    expect(manifest.colors.length).toBeGreaterThanOrEqual(5);
    expect(manifest.pages.map((p) => p.id)).toContain('home');
    expect(hints.domBridge).toBe(true);
    expect(hints.themeMap?.primary).toBeTruthy();
    for (const c of hints.colors) expect(manifest.colors.some((m) => m.var === c.var)).toBe(true);
    for (const p of manifest.photos) expect(hints.photos?.[p], p).toBeTruthy();
  });

  it('unedited export is zero-diff (no __KIT / DOM bridge), while editable preview includes them', () => {
    const site = build(id);
    const uneditedHtml = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(uneditedHtml).not.toContain('window.__KIT=');
    expect(uneditedHtml).not.toContain('obs.disconnect()');
    expect(uneditedHtml).not.toContain('data-kit-slot');

    const preview = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
    expect(preview).toContain('window.__KIT=');
    expect(preview).toContain('obs.disconnect()');
  });

  it('edits round-trip into preview, HTML and PHP export with guarded DOM bridge', () => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    const text = manifest.texts[0]!;
    const photoSlot = manifest.photos[0];
    const hidden = manifest.pages.find((p) => p.id !== 'home')!.id;
    const colorVar = hints.colors[0]!.var;

    const state: KitState = {
      t: { [text.k]: { en: 'Custom Shop EN', ru: 'Свой магазин RU' } },
      ...(photoSlot ? { photos: { [photoSlot]: { src: '/assets/uploads/custom.webp', focus: { x: 25, y: 75 } } } } : {}),
      colors: { [colorVar]: '#1E3A8A' },
      hidden: [hidden, 'home'],
    };
    sec.props = { ...sec.props, kit: state };

    const preview = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'ru', editable: true });
    const rt = runtimeOf(preview);
    expect(rt.edit).toBe(sec.id);
    expect(rt.rootId).toBe(id);
    expect((rt.t as Record<string, unknown>)[text.k]).toEqual({ en: 'Custom Shop EN', ru: 'Свой магазин RU' });
    if (photoSlot) {
      expect((rt.photos as Record<string, { focus?: { x: number; y: number } }>)[photoSlot]?.focus).toEqual({ x: 25, y: 75 });
    }
    expect(rt.hidden).toEqual([hidden]);
    expect(preview).toContain('obs.disconnect()');
    expect(preview).toContain(`${colorVar}:#1E3A8A`);

    const phpFiles = exportSite(site, 'php', { badge: false, admin: false }).files;
    const indexPhp = String(phpFiles.get('index.php'));
    expect(indexPhp).toContain('Custom Shop EN');
    expect(indexPhp).toContain(`${colorVar}:#1E3A8A`);
    if (id !== 'botanical-alchemy') {
      expect(indexPhp).toContain('data-lead=');
      expect(indexPhp).toContain('data-lead-action="/api/form.php"');
      expect(indexPhp).toContain('window.siteLead');
    }
  });

  it('switching Pro -> Beginner (safe policy) never resets or truncates Kit edits', () => {
    const site = build(id);
    const sec = site.pages[0]!.sections[0]!;
    const longText = 'A'.repeat(240);
    const kitEdit: KitState = {
      t: { [manifest.texts[0]!.k]: { en: longText, ru: longText } },
      colors: { [hints.colors[0]!.var]: '#123456' },
      ...(manifest.photos[0] ? { photos: { [manifest.photos[0]]: { src: '/assets/uploads/keep.webp', focus: { x: 40, y: 60 } } } } : {}),
    };
    sec.props = { ...sec.props, kit: kitEdit };
    const after = applyGuardrails(site, 'beginner', { policy: 'safe' }).site;
    expect(after.pages[0]!.sections[0]!.props.kit).toEqual(kitEdit);
  });

  it('global Theme sync: zero-diff on default Theme, syncs colors and fonts when Theme changes', () => {
    const base = build(id);
    const themed = setTheme(base, {
      colors: { ...base.theme.colors, primary: '#0F766E' },
      fonts: { heading: 'humanist', body: 'humanist' },
    });
    const html = renderDocument(themed, themed.pages[0]!, { target: 'html', locale: 'en' });
    const primaryVar = hints.themeMap!.primary!;
    expect(html).toContain(`${primaryVar}:`);
    expect(html).toContain('Seravek');
  });
});
