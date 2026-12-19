// Stage 3 (HANDOVER §10): the TemplateAdapter contract on every visible catalogue template.
import { describe, expect, it } from 'vitest';
import { TEMPLATES, findSection, renderDocument } from '../src/core';
import '../src/catalogue';
import { adapterFor, applyEdit, getRoutes, listEditableFields, routeParityProblems } from '../src/catalogue/capabilities/template-adapter';
// @ts-expect-error -- plain ESM build script without type declarations
import { catalogueCount, HIDDEN_TEMPLATES } from '../scripts/stage-site.mjs';

const visible = TEMPLATES.filter((t) => !(HIDDEN_TEMPLATES as string[]).includes(t.id));

describe('TemplateAdapter contract', () => {
  it('covers every visible template', () => expect(visible).toHaveLength(catalogueCount()));

  it('every adapter agrees with its Capability Manifest entry and lists unique field ids', () => {
    const bad: string[] = [];
    for (const t of visible) {
      const site = t.build();
      const a = adapterFor(t, site);
      const fields = a.listEditableFields();
      const caps = a.getCapabilities();
      if (new Set(fields.map((f) => f.id)).size !== fields.length) bad.push(`${t.id}: duplicate field ids`);
      const texts = fields.filter((f) => f.kind === 'text').length;
      if ((caps.editing.texts.count > 0) !== (texts > 0)) bad.push(`${t.id}: texts ${caps.editing.texts.count} vs fields ${texts}`);
      if (caps.editing.photos.count > 0 && !fields.some((f) => f.kind === 'image')) bad.push(`${t.id}: photos without image fields`);
      if (a.getRoutes().length !== site.pages.length) bad.push(`${t.id}: routes`);
      if (a.getFormEndpoints().length !== site.forms.length) bad.push(`${t.id}: forms`);
      for (const f of fields) if (f.section !== 'theme' && !findSection(site, f.section)) bad.push(`${t.id}: ${f.id} points to no section`);
    }
    expect(bad).toEqual([]);
  });

  it('applyEdit performs the editor operation for each field kind and rejects unknown ids and unsafe values', () => {
    const bad: string[] = [];
    for (const t of visible) {
      const site = t.build();
      const fields = listEditableFields(site);
      const text = fields.find((f) => f.kind === 'text');
      const image = fields.find((f) => f.kind === 'image');
      const color = fields.find((f) => f.kind === 'color')!;
      if (text) {
        const edited = applyEdit(site, text.id, 'AdapterEdit 7Q');
        const all = edited.pages.map((p) => renderDocument(edited, p, { target: 'html', locale: site.meta.defaultLocale })).join('');
        if (!all.includes('AdapterEdit 7Q')) bad.push(`${t.id}: text edit not rendered (${text.id})`);
      }
      if (image) {
        const edited = applyEdit(site, image.id, '/assets/img/adapter-photo.webp');
        const all = edited.pages.map((p) => renderDocument(edited, p, { target: 'html', locale: site.meta.defaultLocale })).join('');
        if (!all.includes('adapter-photo.webp')) bad.push(`${t.id}: photo edit not rendered (${image.id})`);
        expect(() => applyEdit(site, image.id, 'javascript:alert(1)')).toThrow();
      }
      expect(() => applyEdit(site, color.id, 'red;}body{')).toThrow();
      expect(() => applyEdit(site, 'nope|x', 'x')).toThrow();
    }
    expect(bad).toEqual([]);
  });

  it('getFormEndpoints names the real endpoint of each export', () => {
    const t = visible.find((x) => x.build().forms.length)!;
    const site = t.build();
    site.forms[0]!.endpoint = 'https://forms.example/abc';
    const [first] = adapterFor(t, site).getFormEndpoints();
    expect(first).toEqual({ formId: site.forms[0]!.id, html: 'https://forms.example/abc', php: '/api/form.php', next: '/api/lead' });
    site.forms[0]!.endpoint = '';
    expect(adapterFor(t, site).getFormEndpoints()[0]!.html).toBeNull();
  });

  it('route parity reports a page file or a Next page that is missing', () => {
    const t = visible.find((x) => x.build().pages.length > 2)!;
    const site = t.build();
    const routes = getRoutes(site);
    expect(routes[0]!.paths[site.meta.defaultLocale]).toBe('/');
    const files = new Map<string, unknown>(routes.flatMap((r) => Object.values(r.paths)).map((p) => [`${p.slice(1)}index.html`, '']));
    expect(routeParityProblems(site, 'html', files)).toEqual([]);
    const second = Object.values(routes[1]!.paths)[0]!;
    files.delete(`${second.slice(1)}index.html`);
    expect(routeParityProblems(site, 'html', files)).toEqual([`html: ${second.slice(1)}index.html missing`]);
    const next = new Map([['content/site.json', JSON.stringify({ pages: site.pages.slice(1) })]]);
    expect(routeParityProblems(site, 'next', next)).toEqual([`next: page "${site.pages[0]!.slug}" missing in content/site.json`]);
    expect(routeParityProblems(site, 'next', new Map([['content/site.json', '{']]))[0]).toMatch(/not valid JSON/);
  });

  it('verifyExportParity: every route and an owner edit reach every export format', { timeout: 600_000 }, () => {
    const bad: string[] = [];
    const unchecked: string[] = [];
    const noTexts: string[] = [];
    for (const t of visible) {
      const a = adapterFor(t);
      const r = a.verifyExportParity();
      if (!r.ok) bad.push(`${t.id}: ${r.problems.slice(0, 3).join('; ')}`);
      if (!r.editChecked) unchecked.push(t.id);
      if (a.getCapabilities().editing.texts.count === 0) noTexts.push(t.id);
    }
    expect(bad).toEqual([]);
    // the edit is skipped exactly where the Capability Manifest reports no editable text (and warns about it)
    expect(unchecked).toEqual(noTexts);
  });
});
