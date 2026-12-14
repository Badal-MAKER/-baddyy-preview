import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import { exportHtml } from '../src/export/html';
import { exportNext } from '../src/export/next';
import '../src/catalogue';

const cases = [
  ['fieldstand-exhibits', 'systems-corner-36', 'brief', 23],
  ['gridform-energy', 'industries-warehouse', 'calculator', 20],
] as const;

describe('B2B project templates', () => {
  it('lists newer releases before FORGEFIELD', () => {
    const b2b = TEMPLATES.filter(template => template.category === 'b2b');
    // ARCLINE is the newest release and leads the niche.
    expect(b2b.slice(0, 3).map(template => template.id)).toEqual([
      'arcline', 'b2b-nova-flow', 'b2b-forgeline',
    ]);
  });

  it.each(cases)('%s has bilingual detail pages, editable content and exports its project flow', (id, detail, flow, pages) => {
    const template = TEMPLATES.find(x => x.id === id)!;
    expect(template.category).toBe('b2b');
    expect(TEMPLATES.some(x => x.id === 'volume-studio')).toBe(true);
    const site = template.build({ locales: ['en','ru'] });
    expect(site.pages).toHaveLength(pages);
    expect(site.assets).toHaveLength(4);
    expect(site.pages.find(page => page.slug === flow)?.noindex).toBe(true);
    expect(site.pages.find(page => page.slug === detail)?.noindex).toBe(false);
    const home=site.pages[0]!;
    home.sections[0]!.props.heading={ru:'Редактируемый заголовок',en:'Edited heading'};
    expect(renderDocument(site,home,{target:'preview',locale:'ru'})).toContain('Редактируемый заголовок');

    const html=exportHtml(site,{badge:false,admin:false});
    expect(html.get('ru/'+detail+'/index.html')).toContain('hreflang="en"');
    expect(html.get('ru/'+flow+'/index.html')).toContain('data-b2b-project=""');
    const { files: next }=exportNext(site,{badge:false,admin:false});
    expect(next.get('lib/core/sections/library.ts')).toContain(id);
    expect(next.get('public/site.js')).toContain('site-b2b-state');
  });
});
