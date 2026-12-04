/**
 * Part 5.2: every catalogue template is checked the same way — the project is created (schema), every
 * page and collection item renders with one H1, all three exports build, QA has no errors, and the
 * materials check passes (stop list, withdrawn material). COVERAGE_OUT=<file> also writes the table.
 */
import { describe, expect, it } from 'vitest';
import { writeFileSync } from 'node:fs';
import { demoSections, detailPages, findWithdrawn, parseSite, renderDocument, serializeSite, RETIRED_TEMPLATES } from '../src/core';
import { exportSite } from '../src/export';
import { audit } from '../src/qa';

const DENY = /Mendeleev|Jakarta|Yerevan|Flowboard|Ledgerly|Codepath|Contoso|Northwind|Fabrikam|Globex|Initech|SOC ?2|ISO 27001|HIPAA|PCI DSS/i;
const rows: Record<string, unknown>[] = [];

describe('catalogue coverage: create → render → export ×3 → QA → materials', () => {
  for (const t of RETIRED_TEMPLATES) {
    it(t.id, () => {
      const site = t.build({ locales: ['en', 'ru'] });
      site.meta.baseUrl = 'https://www.example.com';
      site.seo.organization.email = 'hello@my-company.eu';
      site.admin.enabled = true;
      const created = parseSite(JSON.parse(serializeSite(site))).ok;
      expect(created, 'project passes the schema after save').toBe(true);
      const pages = [...site.pages.map((p) => ({ p, d: undefined })), ...detailPages(site).map((d) => ({ p: d.page, d }))];
      let h1ok = 0;
      for (const { p, d } of pages) for (const locale of site.meta.locales) {
        const html = renderDocument(site, p, { target: 'html', locale }, d);
        if ((html.match(/<h1[\s>]/g) ?? []).length === 1) h1ok++;
      }
      expect(h1ok, 'every page and item in every language has exactly one H1').toBe(pages.length * site.meta.locales.length);
      const exports: Record<string, number> = {};
      const qaErrors: Record<string, number> = {};
      for (const kind of ['html', 'php', 'next'] as const) {
        exports[kind] = exportSite(site, kind, { badge: false, admin: kind !== 'html' }).files.size;
        const r = audit(site, kind, { badge: false, admin: kind !== 'html' });
        qaErrors[kind] = r.errors;
      }
      expect(qaErrors).toEqual({ html: 0, php: 0, next: 0 });
      // Generated identifiers are structural keys, so random IDs can contain words on the copy stop list.
      const json = JSON.stringify(site, (key, value) =>
        key === 'id' && typeof value === 'string' && /^(prj|pg|sec|itm)_[a-z0-9]+$/.test(value) ? undefined : value);
      const deny = json.match(DENY)?.[0] ?? '';
      expect(deny, 'stop list').toBe('');
      expect(findWithdrawn(site)).toEqual([]);
      rows.push({
        id: t.id, category: t.category, name: t.name.en, pages: site.pages.length, items: detailPages(site).length, forms: site.forms.length,
        created, rendered: `${h1ok}/${pages.length * site.meta.locales.length}`, exports, qaErrors, materials: 'ok', demoSections: demoSections(site).length,
      });
    });
  }
  it('writes the coverage table', () => {
    if (process.env.COVERAGE_OUT) writeFileSync(process.env.COVERAGE_OUT, JSON.stringify({ templates: rows.length, rows }, null, 2));
    expect(rows.length).toBe(RETIRED_TEMPLATES.length);
  });
});
