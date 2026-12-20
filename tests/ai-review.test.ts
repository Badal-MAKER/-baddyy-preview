// Stage 6.2 — AI results become validated text patches: only the task's language and scope, rebuilt from the original
// site, so links, numbers, images, structure, other languages and other sections never change through the AI.
import { describe, expect, it } from 'vitest';
import {
  AiClient, applyPatches, applyProposal, cleanText, proposeAltTexts, proposeSectionTexts, proposeSeoMeta, proposeTranslation, sectionPrefix, textPatches,
  type FetchLike,
} from '../src/ai';
import { blankTemplate, createSection, getPath, setPath, type Site } from '../src/core';

const local = (answer: (prompt: string) => unknown): AiClient => new AiClient({ baseUrl: 'localhost:11434', model: 'm' }, (async (_u, init) => {
  const body = JSON.parse(String(init?.body));
  const content = JSON.stringify(answer(body.messages.at(-1).content));
  return new Response(JSON.stringify({ choices: [{ message: { content } }] }));
}) as FetchLike);

function site(): Site {
  const s = blankTemplate(['en', 'ru']);
  const hero = createSection('hero', ['en', 'ru']);
  return { ...s, pages: s.pages.map((p, i) => (i === 0 ? { ...p, sections: [hero, ...p.sections] } : p)) };
}
/** Every value of the site except the given paths' given locale, for "nothing else changed" checks. */
const without = (s: Site, patched: { path: string; locale: string }[]) => {
  const out: unknown = JSON.parse(JSON.stringify({ ...s, meta: { ...s.meta, updatedAt: '' } }));
  for (const p of patched) {
    const parts = p.path.split('.');
    const holder = parts.reduce<unknown>((o, k) => (o as Record<string, unknown>)?.[k], out) as Record<string, string> | undefined;
    if (holder) delete holder[p.locale];
  }
  return out;
};

describe('text patches', () => {
  it('keeps only text changes of the language and scope; everything else comes from the original', () => {
    const before = site();
    const prefix = sectionPrefix(before, before.pages[0]!.sections[0]!.id)!;
    // What a manipulated model could return: changed links, another language, a new field, another section, the URL.
    let after = setPath(before, `${prefix}.heading.en`, 'New heading');
    after = setPath(after, `${prefix}.heading.ru`, 'Чужой язык');
    after = setPath(after, `${prefix}.primaryCta.label.en`, 'Book now');
    after = setPath(after, `${prefix}.primaryCta.href`, 'https://evil.example/phish');
    after = setPath(after, `${prefix}.extra`, { en: 'injected field' });
    after = setPath(after, 'pages.0.sections.1.props.heading', { en: 'other section', ru: 'x' });
    after = setPath(after, 'pages.0.slug', 'hijacked');
    const patches = textPatches(before, after, { locale: 'en', prefixes: [prefix] });
    expect(patches.map((p) => [p.path.slice(prefix.length + 1), p.after]).sort()).toEqual([['heading', 'New heading'], ['primaryCta.label', 'Book now']]);
    const applied = applyPatches(before, patches);
    expect(getPath(applied, `${prefix}.primaryCta.href`)).toBe(getPath(before, `${prefix}.primaryCta.href`));
    expect(getPath(applied, `${prefix}.heading.ru`)).toBe(getPath(before, `${prefix}.heading.ru`));
    expect(getPath(applied, `${prefix}.extra`)).toBeUndefined();
    expect(applied.pages[0]!.slug).toBe(before.pages[0]!.slug);
    expect(without(applied, patches)).toEqual(without(before, patches));
  });

  it('plain text only: control and bidi-override characters removed, length limited; a non-text value is never overwritten', () => {
    expect(cleanText(' a\u0000b\u202ec\nd\u2066 ')).toBe('abc\nd');
    expect(cleanText('x'.repeat(6000))).toHaveLength(5000);
    const s = site();
    const out = applyPatches(s, [{ path: 'pages.0.slug', locale: 'en', before: '', after: 'x' }, { path: 'pages.0.title', locale: '../x', before: '', after: 'x' }]);
    expect(out).toEqual(s);
  });
});

describe('AI proposals', () => {
  it('section texts: a model that rewrites a link to an external site changes only texts', async () => {
    const s = site();
    const hero = s.pages[0]!.sections[0]!;
    const ai = local(() => ({ heading: 'Fresh heading', subheading: 'Fresh sub', primaryCta: { label: 'Go', href: 'https://evil.example/' } }));
    const p = await proposeSectionTexts(ai, s, hero, 'en');
    expect(p.patches.every((x) => x.locale === 'en' && x.path.startsWith('pages.0.sections.0.props.'))).toBe(true);
    expect(p.patches.map((x) => x.after)).toEqual(expect.arrayContaining(['Fresh heading', 'Fresh sub', 'Go']));
    const applied = applyProposal(p);
    expect(getPath(applied, 'pages.0.sections.0.props.primaryCta.href')).toBe(getPath(hero.props, 'primaryCta.href'));
    expect(without(applied, p.patches)).toEqual(without(s, p.patches));
  });

  it('SEO: only this page title and description', async () => {
    const s = site();
    const p = await proposeSeoMeta(local(() => ({ title: 'A title of a reasonable length here', description: 'D'.repeat(130) })), s, s.pages[1]!, 'en');
    expect(p.patches.map((x) => x.path).sort()).toEqual(['pages.1.description', 'pages.1.title']);
  });

  it('alt texts: only alt fields', async () => {
    const s = site();
    s.pages[0]!.sections[0]!.props = { ...s.pages[0]!.sections[0]!.props, image: { src: '/a.jpg', width: 10, height: 10 } };
    const p = await proposeAltTexts(local(() => ({ 0: 'A harbour crane loading a ship' })), s, 'en');
    expect(p.patches).toEqual([{ path: 'pages.0.sections.0.props.image.alt', locale: 'en', before: '', after: 'A harbour crane loading a ship' }]);
    expect(getPath(applyProposal(p), 'pages.0.sections.0.props.image.src')).toBe('/a.jpg');
  });

  it('translation: only the new language; the source language stays byte for byte', async () => {
    const s = site();
    const ai = local((prompt) => Object.fromEntries(Object.entries(JSON.parse(/<data name="texts">\n(.*)\n<\/data>/.exec(prompt)![1]!) as Record<string, string>).map(([k, v]) => [k, `DE ${v}`])));
    const p = await proposeTranslation(ai, s, 'en', 'de');
    expect(p.patches.length).toBeGreaterThan(5);
    expect(p.patches.every((x) => x.locale === 'de' && x.after.startsWith('DE '))).toBe(true);
    const applied = applyProposal(p);
    expect(applied.meta.locales).toContain('de');
    const en = (x: Site) => JSON.stringify(x.pages.map((pg) => pg.sections.map((sec) => JSON.stringify(sec.props).match(/"en":"[^"]*"/g))));
    expect(en(applied)).toBe(en(s));
  });
});
