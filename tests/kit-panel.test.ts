// The panel of kit templates and what a tap on the canvas opens: photo slots, focal point, texts drawn by the page script.
import { describe, expect, it } from 'vitest';
import { parseSite, renderDocument, TEMPLATES, templateById, updateSection, type Site } from '../src/core';
import '../src/catalogue';
import { textPath } from '../src/app/Canvas';
import { kitFor, kitOwnPhotoSrc, kitPhotoSrc, kitTextKey } from '../src/catalogue/estates/kit';
import { findDataBlocks, applyDataEdits, resolveDataLeaf } from '../src/catalogue/main-port/data-keys';
import { ensurePhotos } from '../src/catalogue/photo-loader';

const build = (id: string) => templateById(id)!.build({ locales: ['en', 'ru'] });
const withKit = (site: Site, kit: object) => { const s = site.pages[0]!.sections[0]!; return updateSection(site, s.id, { props: { ...s.props, kit } }); };

describe('kit photo slots', () => {
  it('every slot of every kit template shows a photo the project really has', async () => {
    const missing: string[] = [];
    let kits = 0;
    for (const t of TEMPLATES) {
      const kit = kitFor(t.id);
      if (!kit) continue;
      kits++;
      await ensurePhotos(t.id);
      const have = new Set(build(t.id).assets.map((a) => a.path));
      for (const slot of kit.manifest.photos) if (!have.has(kitPhotoSrc(t.id, kit.hints, slot))) missing.push(`${t.id}: ${slot} → ${kitPhotoSrc(t.id, kit.hints, slot)}`);
    }
    expect(kits).toBeGreaterThanOrEqual(25);
    expect(missing).toEqual([]);
  }, 60_000);

  it('a focal point on the template photo keeps the photo, also in a project saved with the old broken path', () => {
    const { hints } = kitFor('prism-flow')!;
    const src = kitPhotoSrc('prism-flow', hints, 'hero-canvas');
    expect(src).toBe('/assets/mp/prism-flow/hero-canvas.webp');
    expect(kitOwnPhotoSrc('prism-flow', 'hero-canvas', '/assets/img/prism-flow-hero-canvas.webp')).toBe(src);
    expect(kitOwnPhotoSrc('prism-flow', 'hero-canvas', '/assets/uploads/mine.webp')).toBe('/assets/uploads/mine.webp');
    for (const saved of [src, '/assets/img/prism-flow-hero-canvas.webp']) {
      const site = withKit(build('prism-flow'), { photos: { 'hero-canvas': { src: saved, focus: { x: 20, y: 30 } }, 'data:ASSETS/ai': { src: saved === src ? kitPhotoSrc('prism-flow', hints, 'data:ASSETS/ai') : '/assets/img/prism-flow-data:ASSETS/ai.webp' } } });
      const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
      expect(html).toContain(`"hero-canvas":{"url":"${src}","focus":{"x":20,"y":30}}`);
      expect(html).not.toContain('/assets/img/prism-flow-');
    }
  });
});

describe('texts found by a tap on the canvas', () => {
  it('finds the key by the shown text, the owner text and a text inside a larger one', () => {
    const { manifest } = kitFor('prism-flow')!;
    const key = 'data:STATIC_COPY/hero-title';
    const en = manifest.texts.find((t) => t.k === key)!.en;
    expect(kitTextKey(manifest, {}, `  ${en}\n`, 'en')).toBe(key);
    expect(kitTextKey(manifest, { t: { [key]: { en: 'My own title' } } }, 'My own title', 'en')).toBe(key);
    expect(kitTextKey(manifest, { t: { [key]: { en: 'My own title' } } }, '“My own title”', 'en')).toBe(key);
    expect(kitTextKey(manifest, {}, 'Not on the page at all', 'en')).toBeUndefined();
    expect(kitTextKey(manifest, {}, '', 'en')).toBeUndefined();
  });

  it('finds the field of a plain section text in the edited language', () => {
    const props = { heading: { en: 'Hello', ru: 'Привет' }, items: [{ title: { en: 'One' } }, { title: { en: 'Two' } }] };
    expect(textPath(props, 'two', 'en')).toBe('items.1.title');
    expect(textPath(props, 'Привет', 'ru')).toBe('heading');
    expect(textPath(props, 'Привет', 'en')).toBeUndefined();
  });
});

describe('texts written in the page code as L(EN, RU) (forma-atelier)', () => {
  const page = `<script>const L=(en,ru)=>x?ru:en;const a=\`<h1>\${L('Big<br><em>small.</em>','Большой<br><em>малый.</em>')}</h1><p>\${L('Hi','Привет')}\${L('Hi','Салют')}\${L(name,'x')}\${L('<b>a</b>','б')}</p>\`;</script>`;
  it('offers plain pairs, the parts between tags, and nothing that is code', () => {
    const block = findDataBlocks(page).find((b) => b.name === 'L')!;
    expect(block.root.kind === 'obj' && block.root.keys).toEqual(['big-small', 'hi', 'hi-2']);
    expect(resolveDataLeaf([block], 'data:L/big-small/1', 'ru')?.node.value).toBe('малый.');
    expect(findDataBlocks(`<script>L('a','b')</script>`)).toEqual([]);
  });
  it('an edited part keeps the tags and the code', () => {
    const r = applyDataEdits(page, { texts: { 'data:L/big-small/0': { en: `It's \`\${1}\` "new"` }, 'data:L/hi-2': { ru: 'Йо' } } });
    expect(r.skipped).toEqual([]);
    const h = /const a=(`.*`);<\/script>/.exec(r.html)![1]!;
    const run = (ru: boolean) => new Function('name', `const L=(en,ru)=>${ru}?ru:en;return ${h}`)('n') as string;
    expect(run(false)).toBe(`<h1>It's \`\${1}\` "new"<br><em>small.</em></h1><p>HiHin<b>a</b></p>`);
    expect(run(true)).toBe('<h1>Большой<br><em>малый.</em></h1><p>ПриветЙоxб</p>');
  });
  it('with every text edited the exports still bind the forms and patch their live mode', () => {
    const { manifest } = kitFor('forma-atelier')!;
    const site = withKit(build('forma-atelier'), { t: Object.fromEntries(manifest.texts.map((t, i) => [t.k, { en: `E${i}`, ru: `R${i}` }])) });
    for (const target of ['html', 'php', 'next'] as const) for (const locale of ['en', 'ru'] as const) {
      const html = renderDocument(site, site.pages[0]!, { target, locale });
      expect(html, `${target}/${locale}`).toContain('window.siteLead(');
      for (const f of site.forms) expect(html.split(`data-lead="${f.id}"`).length - 1, `${target}/${locale}: ${f.id}`).toBe(1);
    }
  });
});

describe('a project file from someone else', () => {
  it('cannot put code into the page through the colours, hidden pages, links or photos of any kit template', () => {
    const code = '}</style><script>window.PWN=1</script>';
    for (const t of TEMPLATES) {
      const kit = kitFor(t.id);
      if (!kit) continue;
      const { manifest } = kit;
      const page = manifest.pages.find((p) => p.id !== 'home')?.id;
      const parsed = parseSite(JSON.parse(JSON.stringify(withKit(build(t.id), {
        t: { [manifest.texts[0]!.k]: { en: code } },
        colors: Object.fromEntries(manifest.colors.map((c) => [c.var, `red${code}`])),
        hidden: [...(page ? [page] : []), `"]{}${code}`],
        links: { 'sel:a': 'java\nscript:alert(1)', 'sel:b': ' \tjavascript:alert(1)', 'sel:i': 'https://example.com/' },
        photos: Object.fromEntries(manifest.photos.map((p) => [p, { src: 'x" onerror="window.PWN=1', focus: { x: code, y: code } }])),
      }))));
      expect(parsed.ok, t.id).toBe(true);
      if (!parsed.ok) continue;
      for (const target of ['html', 'preview'] as const) {
        const html = renderDocument(parsed.site, parsed.site.pages[0]!, { target, locale: 'en', editable: target === 'preview' });
        expect(html, `${t.id}/${target}`).not.toMatch(/<script>window\.PWN|<img[^>]* onerror="window\.PWN/i);
        expect(html, `${t.id}/${target}`).not.toMatch(/"sel:[ab]":/);
        expect(html, `${t.id}/${target}`).toContain('"sel:i":"https://example.com/"');
      }
    }
  }, 60_000);
});
