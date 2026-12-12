// Смоук ARCHIVE OBJECTS: build() собирает одностраничный магазин, рендер отдаёт разметку
// статического файла (встроенные шрифты + скрипт), фото — локальные WebP, без внешних запросов.
import { describe, expect, it } from 'vitest';
import { renderDocument } from '../src/core';
import { exportSite } from '../src/export';
import { archiveObjects } from '../src/catalogue/archive-objects';

describe('archive-objects', () => {
  it('build: одна страница, hero с вариантом archive-objects, без header/footer, 24 фото', () => {
    const site = archiveObjects.build({ locales: ['ru', 'en'] });
    const [page] = site.pages;
    expect(site.pages).toHaveLength(1);
    expect(page?.sections[0]?.variant).toBe('archive-objects');
    expect(site.layout.header).toBeNull();
    expect(site.layout.footer).toBeNull();
    expect(site.meta.templateId).toBe('archive-objects');
    expect(page?.title.ru).toMatch(/[а-яё]/i);
    expect(site.assets.filter((a) => a.path.startsWith('/assets/img/archive-objects-'))).toHaveLength(24);
  });

  it('render: разметка файла вставляется целиком, фото локальные, без CDN', () => {
    const site = archiveObjects.build({ locales: ['en', 'ru'] });
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(html).toContain('data-baddy-section');
    expect(html).toContain('/assets/img/archive-objects-');
    expect(html).not.toMatch(/fonts\.googleapis|cdn\.tailwindcss|unpkg\.com/);
    expect(html).toContain('var I18N');
    expect(html).toContain('/assets/img/archive-objects-');
  });

  it('export html: собирается без ошибок', () => {
    const site = archiveObjects.build({ locales: ['en', 'ru'] });
    const result = exportSite(site, 'html', { badge: false, admin: false });
    const index = [...result.files].find(([path]) => path === 'index.html' || path.endsWith('/index.html'));
    expect(index).toBeDefined();
  });
});
