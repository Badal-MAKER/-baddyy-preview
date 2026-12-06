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
  [...files].flatMap(([p, v]) => [...decode(v).matchAll(/.{0,30}baddyy.{0,30}/gi)].map((m) => `${p}: ${m[0]}`));

describe('Studio export has zero "baddyy" mentions (HTML, PHP, Next.js)', () => {
  const studio: ExportOptions = { badge: false, admin: true, whiteLabel: true };
  it.each(TEMPLATES.filter((t) => t.id !== 'prism-beauty').map((t) => [t.id] as const))('%s', (id) => {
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
    expect(decode(php.get('README.md')!)).toContain('webstudio Baddyy');
    expect(decode(php.get('data/build-config.php')!)).toContain("'adminBrand' => 'webstudio Baddyy'");
    expect(decode(php.get('data/site.json')!)).toContain('"$schema"');
    expect(decode(php.get('index.php')!)).toContain('Made with webstudio Baddyy');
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
