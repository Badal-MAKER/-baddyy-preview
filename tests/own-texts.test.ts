// Texts a template keeps in its own code: listed, changed in one language, carried into every export; nothing changes without them.
import { describe, expect, it } from 'vitest';
import { renderDocument, setText, TEMPLATES, templateById, type Site } from '../src/core';
import '../src/catalogue';
import { listOwnTexts } from '../src/catalogue/own-texts';
import { prepareExportFiles } from '../src/export';

const build = (id: string) => templateById(id)!.build({ locales: ['ru', 'en'] });
const WORDS = 'Мой <b>текст</b> & "кавычки" $&';
const SAFE = 'Мой &lt;b&gt;текст&lt;/b&gt; &amp; &quot;кавычки&quot; $&amp;';

function edited(id: string) {
  const site = build(id);
  const section = site.pages[0]!.sections.find((s) => listOwnTexts(site, site.pages[0]!.id, s, 'ru').length)!;
  const own = listOwnTexts(site, site.pages[0]!.id, section, 'ru').find((x) => /\p{L}{4}/u.test(x.text))!;
  return { site, own, next: setText(site, section.id, `ownTexts.${own.key}`, 'ru', WORDS) };
}

describe('texts from the template code', () => {
  it.each(['vortex-labs', 'b2b-forgeline', 'mendeleev-trade', 'clarity-clinic', 'aura-studio', 'volume-studio', 'fieldstand-exhibits'])('%s: the new words are in the page and in every export', async (id) => {
    const { site, own, next } = edited(id);
    const draw = (s: Site, locale: string) => renderDocument(s, s.pages[0]!, { target: 'html', locale });
    expect(draw(site, 'ru')).toContain(own.text.replace(/&/g, '&amp;'));
    expect(draw(next, 'ru')).toContain(SAFE);
    expect(draw(next, 'en')).toBe(draw(site, 'en'));
    for (const target of ['html', 'php', 'next'] as const) {
      const { files } = prepareExportFiles(next, target, { badge: false, admin: target !== 'html', random: (n) => '0'.repeat(n * 2) }, { language: 'ru', qaErrors: 0, update: false });
      const text = [...files].map(([, f]) => (typeof f === 'string' ? f : '')).join('\n');
      if (target !== 'next') { expect(text, target).toContain(SAFE); continue; }
      expect(files.get('lib/core/sections/library.ts')).toContain('return ownTexts(drawSection(s, ctx), s, ctx.locale);');
      const step = await import(/* @vite-ignore */ `data:text/javascript,${encodeURIComponent(files.get('lib/core/sections/own-texts.mjs') as string)}`) as { ownTexts: (tree: unknown, s: unknown, locale: string) => unknown };
      const section = next.pages[0]!.sections.find((s) => s.props.ownTexts)!;
      const tree = { t: 'p', a: {}, c: [own.text] };
      expect(step.ownTexts(tree, section, 'ru')).toEqual({ t: 'p', a: {}, c: [WORDS] });
      expect(step.ownTexts(tree, section, 'en')).toEqual(tree);
      expect(step.ownTexts(tree, { props: {} }, 'ru')).toBe(tree);
    }
  });

  it('adds nothing to the Next.js export of a project without such words', () => {
    const { files } = prepareExportFiles(build('vortex-labs'), 'next', { badge: false, admin: true, random: (n) => '0'.repeat(n * 2) }, { language: 'ru', qaErrors: 0, update: false });
    expect([...files.keys()].filter((f) => f.includes('own-texts'))).toEqual([]);
  });

  it('leaves out what lives in the data, the menu, the fields of the section and the labels the page script fills in', () => {
    const site = build('sprint');
    const list = listOwnTexts(site, site.pages[0]!.id, site.pages[0]!.sections[0]!, 'ru').map((x) => x.text);
    expect(list).not.toContain('Оливковое масло');
    expect(list).not.toContain('Корзина пуста.');
    expect(list).toContain('Самое нужное');
  });

  it('a changed text is missing from the PHP site only where the template itself leaves the text out (demo wording of forms)', () => {
    const lost: string[] = [];
    let checked = 0;
    for (const template of TEMPLATES) {
      const site = template.build({ locales: ['ru', 'en'] });
      const page = site.pages[0]!;
      const texts = page.sections.flatMap((s) => listOwnTexts(site, page.id, s, 'ru').map((x) => ({ ...x, id: s.id })));
      if (!texts.length) continue;
      const next = texts.reduce((at, x) => setText(at, x.id, `ownTexts.${x.key}`, 'ru', `Слово-${x.key}-`), site);
      const index = (s: Site) => {
        const { files } = prepareExportFiles(s, 'php', { badge: false, admin: true, random: (n) => '0'.repeat(n * 2) }, { language: 'ru', qaErrors: 0, update: false });
        return [...files].filter(([k]) => /\.(php|html)$/.test(k)).map(([, v]) => String(v)).join('\n');
      };
      const [before, after] = [index(site), index(next)];
      const inText = (html: string, text: string) => html.includes(`>${text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/'/g, '&#39;')}<`);
      for (const x of texts) { checked++; if (!after.includes(`Слово-${x.key}-`) && inText(before, x.text)) lost.push(`${template.id}: ${x.text}`); }
    }
    expect(lost).toEqual([]);
    expect(checked).toBeGreaterThan(500);
  }, 120_000);
});
