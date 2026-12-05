import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES } from '../src/core';
import { exportNext } from '../src/export/next';
import '../src/catalogue';

describe('real estate applications', () => {
  it.each([['common-hours','fort-greene','dates',22], ['dockline','depot-07','site-fit',23]] as const)(
    '%s exposes localised, editable pages and exports its normal renderer', (id, detail, flow, pages) => {
      const property = TEMPLATES.find(template=>template.id===id)!;
      expect(property.category).toBe('realestate');
      const site=property.build({locales:['en','ru']});
      expect(site.pages).toHaveLength(pages);
      expect(site.pages.find(page=>page.slug===detail)?.noindex).toBe(false);
      expect(site.pages.find(page=>page.slug==='request')?.noindex).toBe(true);
      expect(site.collections.find(collection=>collection.id==='listings')?.items).toHaveLength(3);
      expect(site.assets.filter(asset=>asset.mime==='image/webp')).toHaveLength(4);
      for (const locale of ['en','ru']) {
        const page=site.pages.find(item=>item.slug===flow)!;
        expect(renderDocument(site,page,{target:'preview',locale,editable:false})).toContain('data-property-config');
      }
      expect(exportNext(site,{badge:false,admin:false}).files.has('lib/core/sections/property.mjs')).toBe(true);
    },
  );
});
