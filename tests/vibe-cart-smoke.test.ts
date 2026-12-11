// Смоук VIBE CART: build() собирает одностраничный магазин, рендер отдаёт разметку
// статического файла (встроенные шрифты + скрипт), фото — локальные WebP, без внешних запросов.
import { describe, expect, it } from 'vitest';
import { renderDocument } from '../src/core';
import { exportSite } from '../src/export';
import { vibeCart } from '../src/catalogue/vibe-cart';

describe('vibe-cart', () => {
  it('build: одна страница, hero с вариантом vibe-cart, без header/footer, 28 фото', () => {
    const site = vibeCart.build({ locales: ['ru', 'en'] });
    const [page] = site.pages;
    expect(site.pages).toHaveLength(1);
    expect(page?.sections[0]?.variant).toBe('vibe-cart');
    expect(site.layout.header).toBeNull();
    expect(site.layout.footer).toBeNull();
    expect(site.meta.templateId).toBe('vibe-cart');
    expect(page?.title.ru).toMatch(/[а-яё]/i);
    expect(site.assets.filter((a) => a.path.startsWith('/assets/img/vibe-cart-'))).toHaveLength(28);
  });

  it('render: разметка файла вставляется целиком, фото локальные, без CDN', () => {
    const site = vibeCart.build({ locales: ['en', 'ru'] });
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(html).toContain('data-baddy-section');
    expect(html).toContain('/assets/img/vibe-cart-');
    expect(html).not.toMatch(/fonts\.googleapis|cdn\.tailwindcss|unpkg\.com/);
    expect(html).toContain('const I18N');
  });

  it('export html: собирается без ошибок', () => {
    const site = vibeCart.build({ locales: ['en', 'ru'] });
    const result = exportSite(site, 'html', { badge: false, admin: false });
    const index = [...result.files].find(([path]) => path === 'index.html' || path.endsWith('/index.html'));
    expect(index).toBeDefined();
  });
});
