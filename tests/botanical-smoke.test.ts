// Смоук BOTANICAL ALCHEMY: build() собирает одностраничный сайт, рендер отдаёт разметку
// статического файла (builder-toolbar + инлайн-скрипт + локально скомпилированный Tailwind без CDN), экспорт HTML собирается.
import { describe, expect, it } from 'vitest';
import { renderDocument } from '../src/core';
import { exportSite } from '../src/export';
import { botanicalAlchemy } from '../src/catalogue/botanical-alchemy';

describe('botanical-alchemy', () => {
  it('build: одна страница, hero с вариантом botanical-alchemy, без header/footer', () => {
    const site = botanicalAlchemy.build({ locales: ['ru', 'en'] });
    const [page] = site.pages;
    expect(site.pages).toHaveLength(1);
    expect(page?.sections[0]?.variant).toBe('botanical-alchemy');
    expect(site.layout.header).toBeNull();
    expect(site.layout.footer).toBeNull();
    expect(site.meta.templateId).toBe('botanical-alchemy');
    expect(page?.title.ru).toMatch(/[а-яё]/i);
    expect(page?.description?.ru).toMatch(/[а-яё]/i);
  });

  it('render: разметка статического файла вставляется без перерисовки и без внешних CDN', () => {
    const site = botanicalAlchemy.build({ locales: ['en', 'ru'] });
    const [page] = site.pages;
    const html = renderDocument(site, page!, { target: 'html', locale: 'en' });
    expect(html).toContain('id="builder-toolbar"');
    expect(html).not.toContain('cdn.tailwindcss.com');
    expect(html).not.toContain('fonts.googleapis.com');
    expect(html).not.toContain('fonts.gstatic.com');
    expect(html).not.toContain('tailwind.config');
    expect(html).toContain('--color-alabaster:');
    expect(html).toContain('--color-midnight:');
    expect(html).toContain('id="sensory-radar"');
    expect(html).toContain('id="flavor-graph"');
    expect(html).toContain('id="terroir-sphere"');
    expect(html).toContain('SENSORY10');
    expect(html).toContain('BOTANICAL ALCHEMY — Botanical Gastronomy &amp; Sculptural Taste');
  });

  it('export html: собирается без ошибок', () => {
    const site = botanicalAlchemy.build({ locales: ['en', 'ru'] });
    const result = exportSite(site, 'html', { badge: false, admin: false });
    const index = [...result.files].find(([path]) => path === 'index.html' || path.endsWith('/index.html'));
    expect(index).toBeDefined();
    expect(String(index?.[1])).toContain('id="builder-toolbar"');
  });
});
