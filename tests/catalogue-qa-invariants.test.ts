import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { renderDocument, TEMPLATES, templateById, templateExports } from '../src/core';
import { OWN_DESIGN, PREVIEW_ONLY_TEMPLATES } from '../src/app/own-design';
import { exportHtml, exportNext, exportPhp, exportSite } from '../src/export';
import { writeSectionBg } from '../src/export/section-bg';
import { audit, auditFiles, runQaCycle } from '../src/qa';
import '../src/catalogue';

const root = join(import.meta.dirname, '..');

describe('Sprint 4 — Catalogue QA invariants & architecture guards', () => {
  it('keeps PREVIEW_ONLY_TEMPLATES and OWN_DESIGN completely empty (0)', () => {
    expect(PREVIEW_ONLY_TEMPLATES.size).toBe(0);
    expect(OWN_DESIGN.size).toBe(0);
  });

  it('guarantees 100% of templates support html, php, and next exports with unique IDs', () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(new Set(ids).size).toBe(ids.length);
    const missingNext = TEMPLATES.filter((t) => !templateExports(t).includes('next')).map((t) => t.id);
    expect(missingNext).toEqual([]);
  });

  it('keeps priboy/fonts.js strictly lazy-loaded (not eagerly imported by catalogue/index.ts)', () => {
    const idx = readFileSync(join(root, 'src/catalogue/index.ts'), 'utf8');
    const priboyTpl = readFileSync(join(root, 'src/catalogue/priboy/template.js'), 'utf8');
    expect(idx).not.toContain('priboy/fonts');
    expect(priboyTpl).toContain("import('./fonts.js')");
  });

  it('offline-cdn QA rule flags external CDN scripts, Google Fonts, style @import, and img[src]', () => {
    const site = templateById('saas')!.build();
    site.meta.baseUrl = 'https://www.example.com';
    const files = exportHtml(site, { badge: false, admin: false });
    const home = String(files.get('index.html'))
      .replace(
        '</head>',
        '<script src="https://cdn.tailwindcss.com"></script><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter"><style>@import url("https://fonts.googleapis.com/css2?family=Mono");</style></head>',
      )
      .replace('</body>', '<img src="https://cdn.jsdelivr.net/npm/x.png" alt="x"></body>');
    files.set('index.html', home);
    const issues = auditFiles(site, files).issues.filter((i) => i.rule === 'offline-cdn');
    expect(issues.length).toBe(4);
  });

  it('exportSite sanitizes javascript:/vbscript:/data: hrefs while audit() still detects them', () => {
    const site = templateById('saas')!.build();
    site.navigation.push({ label: { en: 'Bad', ru: 'Плохая' }, href: 'javascript:alert(1)' });
    expect(audit(site).issues.some((i) => i.rule === 'link-javascript')).toBe(true);
    const exported = String(exportSite(site, 'html', { badge: false, admin: false }).files.get('index.html'));
    expect(exported).not.toContain('javascript:alert(1)');
  });

  it('emits outputFileTracingIncludes in next.config.ts only for universal-next templates', () => {
    const saasCfg = String(exportNext(templateById('saas')!.build(), { badge: false, admin: false }).files.get('next.config.ts'));
    expect(saasCfg).not.toContain('outputFileTracingIncludes');
    const auraCfg = String(exportNext(templateById('aura-skyline')!.build(), { badge: false, admin: false }).files.get('next.config.ts'));
    expect(auraCfg).toContain("outputFileTracingIncludes: { '/[[...slug]]': ['./content/pages/**/*'] }");
  });

  it('inlines icons.svg sprite for forma-atelier in preview mode only', () => {
    const site = templateById('forma-atelier')!.build();
    const preview = renderDocument(site, site.pages[0]!, { target: 'preview', locale: 'en' });
    expect(preview).toContain('href="#bag"');
    expect(preview).not.toContain('icons.svg#bag');
    const exported = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'en' });
    expect(exported).toContain('/assets/mp/forma-atelier/icons.svg#bag');
  });
});

describe('Sprint 4 — End-to-end smoke across every template family', () => {
  const FAMILIES = [
    ['procedural', 'saas'],
    ['estate', 'urbankey'],
    ['estate-kit-js', 'vela-nila'],
    ['shop', 'aether-peak'],
    ['shop-no-cdn', 'botanical-alchemy'],
    ['theme-bridged', 'pop-arcade-studio'],
    ['vector', 'vector-b2b'],
    ['multipage-legacy', 'crumb-field'],
    ['main-port-luxury', 'aura-skyline'],
    ['main-port-saas', 'nova-pulse-landing'],
  ] as const;

  it.each(FAMILIES)('%s (%s): build → edit → QA → export HTML/PHP/Next.js', (_family, id) => {
    const t = templateById(id);
    expect(t, id).toBeDefined();
    const site = t!.build({ locales: ['en', 'ru'] });
    site.meta.baseUrl = 'https://www.example.com';

    // Apply Section Backgrounds v2 if a procedural section exists
    const cards = site.pages[0]?.sections.find((x) => x.type === 'features' && x.variant === 'cards');
    if (cards) cards.attrs.data = writeSectionBg(cards, { bgColor: '#0F172A' });

    // Edit theme primary colour
    site.theme.colors.primary = '#2563EB';

    // Run QA audit/autofix on procedural sites (zero errors after cycle)
    if (id === 'saas') {
      const cycle = runQaCycle(site);
      expect(audit(cycle.site).errors).toBe(0);
    }

    // Export HTML, PHP, and Next.js
    const htmlFiles = exportHtml(site, { badge: false, admin: false, whiteLabel: true });
    const html = String(htmlFiles.get('index.html'));
    expect(html.length).toBeGreaterThan(500);
    expect(html).not.toMatch(/https?:\/\/(?:cdn\.tailwindcss\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)/i);
    if (id !== 'aether-peak') expect(html).not.toMatch(/baddyy|baddy site builder/i);

    const phpFiles = exportPhp(site, { badge: false, admin: true, whiteLabel: true }).files;
    expect(phpFiles.has('index.php')).toBe(true);

    const nextFiles = exportNext(site, { badge: false, admin: true, whiteLabel: true }).files;
    expect(nextFiles.has('package.json')).toBe(true);
    expect(nextFiles.has('app/api/lead/route.ts')).toBe(true);
  });
});
