/** Lead contract v1, step 1: template metadata (lead.formId, exports) is consistent with the built site. */
import { describe, expect, it } from 'vitest';
import { ALL_EXPORTS, templateById, templateExports, TEMPLATES } from '../src/core';
import '../src/catalogue';

describe('lead contract metadata', () => {
  it('templates with modules wired in steps 1–2 declare their lead form', () => {
    expect(Object.fromEntries(['common-hours', 'dockline', 'volume-studio', 'fieldstand-exhibits', 'gridform-energy']
      .map((id) => [id, templateById(id)?.lead?.formId]))).toEqual({
      'common-hours': 'property-request', dockline: 'property-request', 'volume-studio': 'volume-request',
      'fieldstand-exhibits': 'project-request', 'gridform-energy': 'project-request',
    });
  });

  it('every declared lead form exists in site.forms with labelled fields', () => {
    for (const t of TEMPLATES.filter((x) => x.lead)) {
      const form = t.build().forms.find((f) => f.id === t.lead!.formId);
      expect(form, t.id).toBeDefined();
      for (const f of form!.fields) expect(Object.values(f.label).some((v) => String(v).trim()), `${t.id}.${f.name}`).toBe(true);
    }
  });

  it('exports default to all formats and only name known formats', () => {
    expect(templateExports({})).toEqual(['html', 'php', 'next']);
    for (const t of TEMPLATES) {
      const list = templateExports(t);
      expect(list.length, t.id).toBeGreaterThan(0);
      for (const x of list) expect(ALL_EXPORTS, t.id).toContain(x);
    }
  });
});
