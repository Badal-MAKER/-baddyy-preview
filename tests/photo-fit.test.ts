import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES, Image } from '../src/core';
import '../src/catalogue';

describe('photo framing (fit and focal point)', () => {
  const build = (id: string) => TEMPLATES.find((x) => x.id === id)!.build({ locales: ['en', 'ru'] });

  it('keeps fit and focus through schema validation', () => {
    const parsed = Image.parse({ src: '/a.webp', fit: 'contain', focus: { x: 20, y: 80 } });
    expect(parsed.fit).toBe('contain');
    expect(parsed.focus).toEqual({ x: 20, y: 80 });
  });

  it('applies to a template hero drawn by its own renderer, in preview and in export', () => {
    const site = build('fieldstand-exhibits');
    const hero = site.pages[0]!.sections[0]!;
    hero.props.image = { ...(hero.props.image as object), fit: 'contain', focus: { x: 25, y: 75 } };
    for (const target of ['preview', 'html', 'php'] as const) {
      const html = renderDocument(site, site.pages[0]!, { target, locale: 'en' });
      expect(html).toContain('object-fit:contain!important;object-position:25% 75%!important');
    }
  });

  it('applies to collection photos and leaves other photos untouched', () => {
    const site = build('fieldstand-exhibits');
    const col = site.collections.find((c) => c.items.some((i) => typeof (i.data.image as { src?: string } | undefined)?.src === 'string'))!;
    const before = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(before).not.toContain('%!important');
    const item = col.items.find((i) => (i.data.image as { src?: string } | undefined)?.src)!;
    item.data.image = { ...(item.data.image as object), focus: { x: 10, y: 10 } };
    const pages = site.pages.map((p) => renderDocument(site, p, { target: 'html', locale: 'en' })).join('');
    expect(pages).toContain('object-position:10% 10%!important');
  });
});
