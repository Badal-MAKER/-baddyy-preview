// Every text the canvas offers for editing: the typed text gets into the page, and no edit breaks the drawing of the page.
import { describe, expect, it } from 'vitest';
import { renderDocument, setText, TEMPLATES } from '../src/core';
import '../src/catalogue';

const plain = (s: string) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

describe('texts edited on the canvas', () => {
  it.each(TEMPLATES.map((t) => [t.id, t] as const))('%s', (_id, template) => {
    const site = template.build({ locales: ['en', 'ru'] });
    const lost: string[] = [];
    const seen = new Set<string>();
    for (const page of site.pages) {
      const draw = (s: typeof site) => renderDocument(s, s.pages.find((p) => p.id === page.id)!, { target: 'preview', locale: 'ru', editable: true });
      for (const [tag, field] of draw(site).matchAll(/<[^>]*data-wb-field="([^"]+)"[^>]*>/g)) {
        const [id, path] = plain(field!).split('|');
        // photos have their own panel; a repeated field, a kit text (tests/kit-panel) and rows of one list go the same way
        const kind = path?.replace(/\.\d+(?=\.|$)/g, '.n') ?? '';
        if (!id || !path || tag.startsWith('<img') || seen.has(kind) || (path.startsWith('kit.t.') && seen.has('kit.t'))) continue;
        seen.add(kind).add(path.startsWith('kit.t.') ? 'kit.t' : kind);
        let html = '';
        try { html = draw(setText(site, id, path, 'ru', 'ПровТекст')); } catch (e) { html = String(e); }
        if (!html.includes('ПровТекст')) lost.push(path);
      }
    }
    expect(lost).toEqual([]);
  }, 60_000);
});
