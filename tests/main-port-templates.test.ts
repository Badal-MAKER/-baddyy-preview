import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import { exportHtml, exportNext, exportPhp } from '../src/export';
import { MAIN_PORT_IDS } from '../src/catalogue/main-port/specs';
import '../src/catalogue';

describe('11 templates ported from main into source', () => {
  it('registers all 11 templates in TEMPLATES', () => {
    for (const id of MAIN_PORT_IDS) {
      expect(TEMPLATES.some((t) => t.id === id), id).toBe(true);
    }
  });

  it.each([...MAIN_PORT_IDS])('%s: 0 CDN, 0 inline base64 images, sandbox guard, theme bridge, and HTML/PHP/Next.js exports', (id) => {
    const t = TEMPLATES.find((x) => x.id === id)!;
    const site = t.build({ locales: ['en', 'ru'] });

    // EN/RU titles & descriptions
    expect((site.pages[0]!.title.en ?? '').length).toBeGreaterThan(3);
    expect(site.pages[0]!.title.ru).toMatch(/[а-яё]/i);
    expect(site.pages[0]!.description.ru).toMatch(/[а-яё]/i);

    // Exported HTML: 0 CDN, 0 Google Fonts, 0 inline base64 images, 0 studio brand mentions
    const htmlFiles = exportHtml(site, { badge: false, admin: false, whiteLabel: true });
    const html = String(htmlFiles.get('index.html'));
    expect(html).not.toMatch(/https?:\/\/(cdn\.|fonts\.googleapis|fonts\.gstatic|unpkg|jsdelivr)/i);
    expect(html).not.toMatch(/data:image\/(jpeg|jpg|png|webp);base64,/i);
    expect(html).not.toMatch(/baddyy|baddy site builder/i);
    expect(html).toContain('localStorage');
    expect(html).toContain('try{');

    // Theme bridge: zero-diff by default, emits override CSS when theme colour changes
    const defaultDoc = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(defaultDoc).not.toContain(`#${id}{background-color:`);
    site.theme.colors.background = '#102030';
    const themedDoc = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(themedDoc).toContain(`#${id}{background-color:#102030!important;`);

    // PHP & Next.js exports succeed
    const php = exportPhp(site, { badge: false, admin: false, whiteLabel: true }).files;
    expect(php.has('index.php')).toBe(true);
    const next = exportNext(site, { badge: false, admin: false, whiteLabel: true }).files;
    expect(next.has('app/(site)/[[...slug]]/route.ts')).toBe(true);
    expect(next.has('content/pages/index.html')).toBe(true);
  });
});
