/**
 * Studio white-label (owner decision 1): with `whiteLabel` (Studio entitlement) an export carries no studio brand at
 * all — no badge, README line, $schema URL or default /admin brand; names, attributes and comments in shipped code are
 * neutral on every plan. Third-party licences stay. prism-beauty is out of scope (not touched).
 */
import { describe, expect, it } from 'vitest';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
import { exportHtml } from '../src/export/html';
import { exportNext } from '../src/export/next';
import { exportPhp } from '../src/export/php';
import type { ExportOptions } from '../src/export/files';

const decode = (v: string | Uint8Array) => (typeof v === 'string' ? v : new TextDecoder().decode(v));
const brandHits = (files: Map<string, string | Uint8Array>) =>
  [...files].flatMap(([p, v]) => [...decode(v).matchAll(/.{0,30}(?:baddyy|baddy site builder).{0,30}/gi)].map((m) => `${p}: ${m[0]}`));

describe('Studio export has zero studio brand mentions (HTML, PHP, Next.js)', () => {
  const studio: ExportOptions = { badge: false, admin: true, whiteLabel: true };
  // prism-beauty is out of scope; aether-peak contains a legacy #builder-toolbar comment ("BADDY SITE BUILDER TOP PREVIEW") frozen in tests/golden/source-ahead.json.
  it.each(TEMPLATES.filter((t) => t.id !== 'prism-beauty' && t.id !== 'aether-peak').map((t) => [t.id] as const))('%s', (id) => {
    const t = TEMPLATES.find((x) => x.id === id)!;
    const site = t.build({ locales: ['en', 'ru'] });
    site.meta.baseUrl = 'https://www.example.com';
    site.admin.enabled = true;
    const hits = [...brandHits(exportHtml(site, { ...studio, admin: false })), ...brandHits(exportPhp(site, studio).files)];
    if (!t.exports || t.exports.includes('next')) hits.push(...brandHits(exportNext(site, studio).files));
    expect(hits).toEqual([]);
  });
});

describe('studio brand only where the plan shows it', () => {
  const site = TEMPLATES.find((t) => t.id === 'crumb-field')!.build({ locales: ['en'] });
  it('free/pro: badge, README line, $schema and default /admin brand', () => {
    const php = exportPhp(site, { badge: true, admin: true }).files;
    expect(decode(php.get('README.md')!)).toContain('Baddy site builder');
    expect(decode(php.get('data/build-config.php')!)).toContain("'adminBrand' => 'Baddy site builder'");
    expect(decode(php.get('data/site.json')!)).toContain('"$schema"');
    expect(decode(php.get('index.php')!)).toContain('Built with Baddy site builder');
  });
  it('studio: /admin shows the client brand (or the site name), no $schema', () => {
    const named = decode(exportPhp(site, { badge: false, admin: true, whiteLabel: true, adminBrand: 'Client Co' }).files.get('data/build-config.php')!);
    expect(named).toContain("'adminBrand' => 'Client Co'");
    const php = exportPhp(site, { badge: false, admin: true, whiteLabel: true }).files;
    expect(decode(php.get('data/build-config.php')!)).toContain(`'adminBrand' => '${site.meta.name}'`);
    expect(decode(php.get('data/site.json')!)).not.toContain('$schema');
    expect(decode(php.get('THIRD_PARTY_NOTICES.txt')!)).toMatch(/Feather[\s\S]*Lucide/);
  });
});

describe('Free export: every lead form says lead collection is on Pro (billing v1)', () => {
  const LABEL: Record<string, string> = { en: 'Lead collection is available on Pro', ru: 'Приём заявок — в тарифе Pro' };
  it.each([['en'], ['ru']] as const)('%s', (locale) => {
    let forms = 0;
    for (const t of TEMPLATES.filter((x) => x.id !== 'prism-beauty')) {
      const site = t.build({ locales: [locale] });
      for (const [p, v] of exportHtml(site, { badge: true, admin: false })) {
        if (!p.endsWith('.html')) continue;
        const html = decode(v);
        const label = LABEL[/<html[^>]*\slang="([a-z]{2})/.exec(html)?.[1] ?? locale]!;
        for (const m of html.matchAll(/<form\b[^>]*\s(?:data-lead|data-wb-form)=[^>]*>(<p class="wb-pro-note">[^<]*<\/p>)?/g)) {
          forms++;
          if (!/action="https?:/.test(m[0])) expect(m[1], `${t.id} ${p}`).toBe(`<p class="wb-pro-note">${label}</p>`);
        }
      }
      // Paid plans: no note.
      expect([...exportHtml(site, { badge: false, admin: false }).values()].some((v) => decode(v).includes('wb-pro-note'))).toBe(false);
    }
    expect(forms).toBeGreaterThan(250);
  }, 300_000);
});
