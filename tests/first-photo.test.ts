// The first-screen photo of heavy page copies is named at the very start of an exported page, so it is fetched first.
import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import '../src/catalogue';

const IDS = ['arcline', 'aurelia-medical', 'azulejo-mar', 'solstice-pulse', 'aura-skyline', 'prism-flow'];
const SLOT: Record<string, string> = { 'solstice-pulse': 'cover', 'aura-skyline': 'data:FALLBACK', 'prism-flow': 'hero-canvas' };
const build = (id: string) => TEMPLATES.find((t) => t.id === id)!.build({ locales: ['en', 'ru'] });
const hint = (html: string) => /<div id="[\w-]+"[^>]*><link rel="preload" as="image" href="([^"]+)" fetchpriority="high"/.exec(html)?.[1];

describe('first-screen photo', () => {
  it.each(IDS)('%s: an export preloads a photo the project has; the owner’s photo replaces it; the editor has no hint', (id) => {
    const site = build(id);
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    const own = hint(html)!;
    expect(site.assets.map((a) => a.path)).toContain(own);
    expect(html.split(own).length).toBeGreaterThan(2);
    const section = site.pages[0]!.sections.find((s) => s.type === 'hero')!;
    section.props.kit = { ...(section.props.kit as object), photos: { [SLOT[id] ?? 'hero']: { src: '/assets/uploads/mine.webp' } } };
    expect(hint(renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' }))).toBe('/assets/uploads/mine.webp');
    expect(hint(renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en' }))).toBeUndefined();
  });
});
