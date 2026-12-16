import { describe, expect, it } from 'vitest';
import { renderDocument, setTheme, templateById } from '../src/core';
import '../src/catalogue';
import { legacyThemeBridgeCss, type LegacyStoreId } from '../src/catalogue/legacy/theme-bridge';
import { exportSite } from '../src/export';

const LEGACY_TEMPLATES: [LegacyStoreId, string][] = [
  ['field-standard', '.field-standard'],
  ['forgefield', '.forgefield'],
  ['object-mobile', '.object-mobile'],
  ['prism-beauty', '.prism-beauty'],
  ['pop-arcade-studio', '.pop-arcade'],
  ['orbit-pulse-explorer', '.orbit-pulse'],
  ['vortex-labs', '.vortex-store'],
];

describe('legacy CSS theme bridge', () => {
  for (const [id, scope] of LEGACY_TEMPLATES) {
    it(`${id}: emits zero-diff CSS when theme is untouched`, () => {
      const site = templateById(id)!.build({ locales: ['en', 'ru'] });
      expect(legacyThemeBridgeCss(id, site.theme)).toBe('');
      const html = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en', editable: true });
      expect(html).not.toContain('data-wb-theme-bridge');
    });

    it(`${id}: emits scoped color and font overrides in preview, HTML and Next.js export`, () => {
      const base = templateById(id)!.build({ locales: ['en', 'ru'] });
      const themed = setTheme(base, {
        colors: {
          ...base.theme.colors,
          primary: '#B4442A',
          background: '#FAF7F0',
          surface: '#F0EADF',
          text: '#1C1A17',
        },
        fonts: { heading: 'geometric', body: 'humanist' },
      });

      const css = legacyThemeBridgeCss(id, themed.theme);
      expect(css).toContain(scope);
      expect(css).toContain('#b4442a');
      expect(css).toContain('#faf7f0');
      expect(css).toContain('Avenir');
      expect(css).toContain('Seravek');

      const previewHtml = renderDocument(themed, themed.pages[0]!, { target: 'preview', locale: 'en', editable: true });
      expect(previewHtml).toContain(`data-wb-theme-bridge="${id}"`);
      expect(previewHtml).toContain('#b4442a');

      const nextExport = exportSite(themed, 'next', { badge: false, admin: false });
      const globals = String(nextExport.files.get('app/globals.css') ?? '');
      expect(globals).toContain('#b4442a');
      expect(globals).toContain('Avenir');
    });
  }
});
