import { describe, expect, it } from 'vitest';
import '../src/catalogue';
import { parseSite, templateById } from '../src/core';
import { exportZip } from '../src/export';
import { verifyProjectExport } from '../src/export/archive-validation.js';

describe('Clarity Clinic', () => {
  const template = templateById('clarity-clinic')!;
  const site = template.build({ locales: ['en', 'ru'] });

  it('is a bilingual medical template with editable provider listings and separate landing pages', () => {
    expect(template.category).toBe('medical');
    expect(parseSite(JSON.parse(JSON.stringify(site))).ok).toBe(true);
    expect(site.collections.find(collection => collection.id === 'care-options')?.items).toHaveLength(5);
    expect(site.pages.slice(0,6).map(page => page.slug)).toEqual(['', 'specialties', 'check-ups', 'locations', 'patients', 'prices']);
    expect(site.pages.filter(page => page.slug.startsWith('care-'))).toHaveLength(5);
    expect(site.pages.filter(page => page.slug.startsWith('specialty-'))).toHaveLength(5);
    expect(site.pages).toHaveLength(24);
    expect(site.pages.every(page => page.sections[0]?.variant === 'clarity-clinic')).toBe(true);
  });

  it.each(['html', 'php', 'next'] as const)('packages the booking widget for %s', async target => {
    const result = exportZip(site, target, { badge: false, admin: false });
    await verifyProjectExport(result.zip, { target, update: false });
    if (target === 'next') {
      expect(result.files.get('lib/core/sections/clarity.mjs')).toContain('data-clarity');
      expect(result.files.get('public/site.js')).toContain('runClarity');
    } else {
      const ext = target === 'php' ? 'php' : 'html';
      expect(result.files.get(`index.${ext}`)).toContain('Doctor, symptom or service');
      expect(result.files.get(`ru/index.${ext}`)).toContain('Подберите время приёма');
      expect(result.files.get(`prices/index.${ext}`)).toContain('data-table-coverage');
      expect(result.files.get(`billing/index.${ext}`)).toContain('Sample statement');
    }
  });
});
