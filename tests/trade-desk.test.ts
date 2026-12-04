import { describe, expect, it } from 'vitest';
import '../src/catalogue';
import { templateById } from '../src/core';
import { exportZip } from '../src/export';
import { verifyProjectExport } from '../src/export/archive-validation.js';

describe('Mendeleev Trade', () => {
  const template=templateById('mendeleev-trade')!;
  const site=template.build({locales:['en','ru']});
  it('provides every B2B page and an editable corridor collection',()=>{
    expect(template.category).toBe('b2b');
    expect(site.pages.map(page=>page.slug)).toEqual(['','settlements','inspections','corridors','start-deal']);
    expect(site.collections[0]?.items).toHaveLength(3);
  });
  it.each(['html','php','next'] as const)('validates the %s export',async target=>{
    const result=exportZip(site,target,{badge:false,admin:false});
    await verifyProjectExport(result.zip,{target,update:false});
    if(target==='next'){
      expect(result.files.get('lib/core/sections/trade.mjs')).toContain('Schematic corridor map');
      expect(result.files.get('public/site.js')).toContain('runTrade');
    }else{
      expect(result.files.get(`corridors/index.${target}`)).toContain('data-mt-feature');
      expect(result.files.get(`ru/start-deal/index.${target}`)).toContain('Сохранить черновик');
    }
  });
});
