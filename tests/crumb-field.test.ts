import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import { exportHtml } from '../src/export/html';
import '../src/catalogue';

describe('CRUMB & FIELD', () => {
  it.each(['en', 'ru'])('builds an editable HoReCa site and exports SEO pages with %s as the default language', (locale) => {
    const other = locale === 'en' ? 'ru' : 'en';
    const template = TEMPLATES.find(item => item.id === 'crumb-field')!;
    expect(template.category).toBe('horeca');

    const site = template.build({ locales: [locale, other] });
    expect(site.meta.defaultLocale).toBe(locale);
    expect(site.meta.locales).toEqual([locale, other]);
    expect(site.assets).toHaveLength(11);

    const dishes = site.collections.find(collection => collection.id === 'crumb-dishes')!;
    const firstDish = dishes.items[0]!;
    firstDish.data.title = { en: 'Edited dish', ru: 'Изменённое блюдо' };
    const page = site.pages.find(entry => entry.slug === 'dish-' + firstDish.slug)!;
    const preview = renderDocument(site, page, { target: 'preview', locale });
    expect(preview).toContain(locale === 'en' ? 'Edited dish' : 'Изменённое блюдо');
    expect(preview).toContain('hreflang="' + other + '"');

    const files = exportHtml(site, { badge: false, admin: false });
    for (const slug of ['menu-sandwiches', 'cafe-riverside', 'catering', 'catering-confirmation', page.slug]) {
      const primary = files.get(slug + '/index.html');
      const translated = files.get(other + '/' + slug + '/index.html');
      expect(primary).toMatch(/<title>[^<]+<\/title>/);
      expect(translated).toMatch(/<meta name="description" content="[^"]+"/);
      expect(primary).not.toEqual(translated);
    }
  });
});
