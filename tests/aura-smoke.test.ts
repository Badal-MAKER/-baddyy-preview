import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import '../src/catalogue';

const build = (locales: string[]) => TEMPLATES.find((t) => t.id === 'aura-studio')!.build({ locales: locales as ['en'] | ['ru'] | ['ru', 'en'] });

describe('AURA STUDIO smoke', () => {
  it('registers first in the agency niche', () => {
    const list = TEMPLATES.filter((t) => t.category === 'agency');
    expect(list[0]?.id).toBe('aura-studio');
  });
  it('builds with five replaceable 4:3 photos in both locales', () => {
    for (const locales of [['en'], ['ru']]) {
      const site = build(locales);
      const images = site.assets.filter((a) => a.path.startsWith('/assets/img/aura-studio-'));
      expect(images).toHaveLength(5);
      expect(images.every((a) => a.mime === 'image/webp')).toBe(true);
      expect(site.pages).toHaveLength(1);
    }
  });
  it('renders EN and RU pages with lead form and calculator hooks', () => {
    for (const locales of [['en'], ['ru'], ['ru', 'en']] as const) {
      const site = build([...locales]);
      const page = site.pages[0]!;
      for (const locale of locales) {
        const html = renderDocument(site, page, { target: 'html', locale });
        expect(html.length).toBeGreaterThan(5000);
        // 'undefined' недопустим в разметке/текстах (внутри <script> литерал допустим).
        expect(html.replace(/<script[\s\S]*?<\/script>/g, '')).not.toContain('undefined');
        expect(html).not.toContain('.kimi-photo-bar');
        expect(html).not.toContain('baddyy-studio-bar');
        // Контракт заявки: форма brief с data-lead-атрибутами.
        expect(html).toContain('data-aura-form="brief"');
        expect(html).toContain('data-lead-action');
        // Калькулятор и фильтры кейсов.
        expect(html).toContain('data-aura-module');
        expect(html).toContain('data-aura-filter="web"');
        expect(html).toContain('data-aura-filter="brand"');
        // Ровно два кейса.
        expect(html.match(/data-aura-case=/g)?.length).toBe(2);
        // Пять изображений в разметке.
        expect(html.match(/<img[^>]*data-aura-slot=/g)?.length).toBe(5);
      }
    }
  });
});
