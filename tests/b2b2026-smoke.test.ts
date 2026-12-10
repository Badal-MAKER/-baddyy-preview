import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES, type Site } from '../src/core';
import '../src/catalogue';

function renderTemplatePage(templateId: string, lang: 'en' | 'ru', slug: string): string {
  const template = TEMPLATES.find((item) => item.id === templateId);
  if (!template) throw new Error(`${templateId} not installed`);
  const site: Site = template.build({ locales: [lang] });
  const page = site.pages.find((item) => item.slug === slug);
  if (!page) throw new Error(`${templateId} is missing page "${slug}"`);
  return renderDocument(site, page, { target: 'html', locale: lang });
}

describe('B2B 2026: многостраничные флагманы', () => {
  it('новые B2B-шаблоны первыми в нише (novaFlow, peakAdvisory, forgeline, voltgrid)', () => {
    const b2b = TEMPLATES.filter((item) => item.category === 'b2b').map((item) => item.id);
    expect(b2b.slice(0, 4)).toEqual([
      'b2b-nova-flow',
      'b2b-peak-advisory',
      'b2b-forgeline',
      'b2b-voltgrid',
    ]);
  });

  it.each([
    ['b2b-nova-flow', ['', 'platform', 'pricing', 'cases', 'contact']],
    ['b2b-peak-advisory', ['', 'services', 'cases', 'insights', 'firm', 'contact']],
    ['b2b-forgeline', ['', 'capabilities', 'quality', 'quote', 'contact']],
    ['b2b-voltgrid', ['', 'network', 'sustainability', 'press', 'contact']],
  ] as Array<[string, string[]]>)('%s: все страницы рендерятся в en/ru', (id, slugs) => {
    for (const slug of slugs) {
      for (const lang of ['en', 'ru'] as const) {
        const html = renderTemplatePage(id, lang, slug);
        expect(html).toContain('data-b2b-root');
        expect(html).toContain('data-b2b-form="brief"');
        const body = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
        expect(body).not.toMatch(/undefined|\[object Object\]|NaN/);
      }
    }
  });

  it('nova-flow: billing toggle на странице тарифов', () => {
    const html = renderTemplatePage('b2b-nova-flow', 'en', 'pricing');
    expect(html).toContain('data-b2b-billing');
    expect(html).toContain('data-b2b-price-monthly');
    expect(html).toContain('data-b2b-calc-note');
  });

  it('peak-advisory: email-гейт исследований', () => {
    const html = renderTemplatePage('b2b-peak-advisory', 'en', 'insights');
    expect(html).toContain('data-b2b-gate');
    expect(html).toContain('data-b2b-gate-form');
  });

  it('forgeline: конфигуратор мгновенной сметы', () => {
    const html = renderTemplatePage('b2b-forgeline', 'ru', 'quote');
    expect(html).toContain('data-b2b-quote-select');
    expect(html).toContain('data-b2b-quote-total');
  });

  it('voltgrid: виджет трекинга на главной и контактах', () => {
    for (const slug of ['', 'contact']) {
      const html = renderTemplatePage('b2b-voltgrid', 'en', slug);
      expect(html).toContain('data-b2b-track-form');
      expect(html).toContain('data-b2b-track-result');
    }
  });

  it('переключение языка меняет контент', () => {
    const en = renderTemplatePage('b2b-forgeline', 'en', '');
    const ru = renderTemplatePage('b2b-forgeline', 'ru', '');
    expect(en).toContain('FORGELINE');
    expect(ru).not.toBe(en);
  });
});
