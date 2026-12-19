// Lead contract v1 for main-port copies (src/catalogue/main-port/forms.ts): metadata and safety of the live patches.
import { describe, expect, it } from 'vitest';
import { renderDocument, templateById } from '../src/core';
import '../src/catalogue';
import { MAIN_PORT_FORMS } from '../src/catalogue/main-port/forms';
import { MAIN_PORT_LEAD_FORM } from '../src/catalogue/main-port/lead-ids';
import { MAIN_PORT_IDS } from '../src/catalogue/main-port/specs';

describe('main-port forms', () => {
  it('TemplateInfo.lead is the first mapped form, and site.forms holds exactly the mapped forms', () => {
    for (const id of MAIN_PORT_IDS) {
      const mapped = MAIN_PORT_FORMS[id];
      expect(MAIN_PORT_LEAD_FORM[id], id).toBe(mapped?.[0]?.id);
      if (!mapped) continue;
      expect(templateById(id)!.lead?.formId, id).toBe(mapped[0]!.id);
      expect(templateById(id)!.build().forms.map((f) => f.id), id).toEqual(mapped.map((f) => f.id));
    }
  });

  it('the preview is never bound or patched; every export binds every mapped form', () => {
    for (const [id, mapped] of Object.entries(MAIN_PORT_FORMS)) {
      for (const locale of ['en', 'ru'] as const) {
        const site = templateById(id)!.build({ locales: ['en', 'ru'] });
        const page = site.pages[0]!;
        expect(renderDocument(site, page, { target: 'preview', locale }), `${id} preview`).not.toContain('data-lead=');
        for (const target of ['html', 'php', 'next'] as const) {
          const html = renderDocument(site, page, { target, locale });
          for (const f of mapped!) expect(html.split(`data-lead="${f.id}"`).length - 1, `${id}/${target}/${locale}: ${f.id}`).toBe(1);
        }
      }
    }
  });

  it('a live patch that must match once fails loudly when the page code drifted', () => {
    const spec = MAIN_PORT_FORMS['lumin-dental']![0]!;
    const original = spec.live!;
    (spec as { live: typeof original }).live = [['code that is not on the page', 'x']];
    try {
      const site = templateById('lumin-dental')!.build();
      // the section renderer turns the error into a visible alert: the export is plainly broken, never silently half-live
      const html = renderDocument(site, site.pages[0]!, { target: 'php', locale: 'en' });
      expect(html).toContain('failed to render: lumin-dental: live patch for lumin-booking must match exactly once');
      expect(html).not.toContain('data-lead=');
    } finally {
      (spec as { live: typeof original }).live = original;
    }
  });
});
