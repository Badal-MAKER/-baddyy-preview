import { describe, expect, it } from 'vitest';
import '../src/catalogue';
import { templateById } from '../src/core';
import { exportZip } from '../src/export';
import { verifyProjectExport } from '../src/export/archive-validation.js';

describe('Learnify', () => {
  const template = templateById('learnify')!;
  const site = template.build({locales:['en','ru']});
  it('uses editable education pages and collections', () => {
    expect(template.category).toBe('education');
    expect(site.pages.map(page=>page.slug)).toEqual(['','tracks','mentors','enterprise','login','track-story','track-trade','student']);
    expect(site.collections.map(collection=>collection.id)).toEqual(['lf-courses','lf-mentors']);
  });
  it.each(['html','php','next'] as const)('exports %s with interactive portal', async target => {
    const file = exportZip(site,target,{badge:false,admin:false});
    await verifyProjectExport(file.zip,{target,update:false});
    if (target === 'next') {
      expect(file.files.get('lib/core/sections/learnify.mjs')).toContain('Team size & plan estimator');
      expect(file.files.get('public/site.js')).toContain('runLearnify');
    } else {
      expect(file.files.get(`enterprise/index.${target}`)).toContain('data-lf-seats');
      expect(file.files.get(`ru/student/index.${target}`)).toContain('Сертификаты');
    }
  });
});
