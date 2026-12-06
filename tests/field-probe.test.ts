import { describe, expect, it } from 'vitest';
import { BOUND_VARIANTS, SECTIONS, TEMPLATES } from '../src/core';
import '../src/catalogue';
import { unusedFields } from '../src/app/field-probe';

describe('inspector field probe', () => {
  it('hides shared hero fields that a template layout never renders', () => {
    const site = TEMPLATES.find((x) => x.id === 'fieldstand-exhibits')!.build({ locales: ['en', 'ru'] });
    const page = site.pages[0]!;
    const hero = page.sections[0]!;
    const unused = unusedFields(site, page, hero, SECTIONS.hero.fields, 'en');
    expect([...unused]).toEqual(expect.arrayContaining(['eyebrow', 'primaryCta', 'secondaryCta']));
    for (const key of ['heading', 'subheading', 'image', 'projectAction']) expect(unused.has(key)).toBe(false);
  });

  it('keeps every heading field on the built-in layouts of every template', () => {
    const misses: string[] = [];
    for (const template of TEMPLATES) {
      const site = template.build({ locales: ['en'] });
      for (const page of site.pages) for (const section of page.sections) {
        if (BOUND_VARIANTS[section.type]?.has(section.variant)) continue;
        const fields = SECTIONS[section.type].fields.filter((f) => !f.variants);
        if (unusedFields(site, page, section, fields, 'en').has('heading') && fields.some((f) => f.key === 'heading')) misses.push(`${template.id}:${section.type}/${section.variant}`);
      }
    }
    expect(misses).toEqual([]);
  });
});
