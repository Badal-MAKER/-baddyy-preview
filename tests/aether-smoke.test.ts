// Смоук AETHER PEAK: build() собирает одностраничный сайт, рендер отдаёт разметку
// статического файла (builder-toolbar + инлайн-скрипт + Tailwind CDN), экспорт HTML собирается.
import { describe, expect, it } from 'vitest';
import { renderDocument } from '../src/core';
import { exportSite } from '../src/export';
import { aetherPeak } from '../src/catalogue/aether-peak';

describe('aether-peak', () => {
  it('build: одна страница, hero с вариантом aether-peak, без header/footer', () => {
    const site = aetherPeak.build({ locales: ['ru', 'en'] });
    const [page] = site.pages;
    expect(site.pages).toHaveLength(1);
    expect(page?.sections[0]?.variant).toBe('aether-peak');
    expect(site.layout.header).toBeNull();
    expect(site.layout.footer).toBeNull();
    expect(site.meta.templateId).toBe('aether-peak');
    expect(page?.title.ru).toMatch(/[а-яё]/i);
    expect(page?.description?.ru).toMatch(/[а-яё]/i);
  });

  it('render: разметка статического файла вставляется без перерисовки', () => {
    const site = aetherPeak.build({ locales: ['en', 'ru'] });
    const [page] = site.pages;
    const html = renderDocument(site, page!, { target: 'html', locale: 'en' });
    expect(html).toContain('id="builder-toolbar"');
    // Offline: compiled Tailwind and self-hosted fonts, no CDN, Google Fonts or placeholder service.
    expect(html).not.toContain('cdn.tailwindcss.com');
    expect(html).not.toContain('fonts.googleapis.com');
    expect(html).not.toContain('placehold.co');
    expect(html).toContain('.bg-limevolt{');
    expect(html).toContain("font-family:'Space Grotesk'");
    expect(html).toContain('id="lb-prod-img"');
    expect(html).toContain('AETHER PEAK — Technical Alpine &amp; Ski Outerwear');
  });

  it('export html: собирается без ошибок', () => {
    const site = aetherPeak.build({ locales: ['en', 'ru'] });
    const result = exportSite(site, 'html', { badge: false, admin: false });
    const index = [...result.files].find(([path]) => path === 'index.html' || path.endsWith('/index.html'));
    expect(index).toBeDefined();
    expect(String(index?.[1])).toContain('id="builder-toolbar"');
  });
});
