import { describe, expect, it } from 'vitest';
import { assertSite, renderDocument, TEMPLATES } from '../src/core';
import { exportSite } from '../src/export';
import '../src/catalogue';

const build = (locale: 'ru' | 'en' = 'ru') => TEMPLATES.find((t) => t.id === 'vector-b2b')!.build({ locales: [locale] });

describe('Vector — SaaS / B2B', () => {
  it('is listed in the B2B category with 12 independent blocks and survives a save round trip', () => {
    const info = TEMPLATES.find((t) => t.id === 'vector-b2b')!;
    expect(info.category).toBe('b2b');
    expect(info.name.ru).toBe('Vector — SaaS / B2B');
    const site = assertSite(JSON.parse(JSON.stringify(build())));
    expect(site.pages[0]!.sections).toHaveLength(10);
    expect(site.layout.header?.variant).toBe('vector');
    expect(site.layout.footer?.variant).toBe('vector');
    expect(site.forms.find((f) => f.id === 'demo-request')?.fields.map((f) => f.name)).toEqual(['name', 'email', 'company', 'size', 'message', 'consent']);
  });

  it('renders accessible markup with one h1, tabs, a calculator and a form', () => {
    for (const target of ['preview', 'html'] as const) {
      const site = build();
      const html = renderDocument(site, site.pages[0]!, { target, locale: 'ru' });
      expect(html.match(/<h1[ >]/g)).toHaveLength(1);
      expect(html).toContain('role="tablist"');
      expect(html.match(/role="tabpanel"/g)).toHaveLength(4);
      expect(html).toContain('aria-expanded="false"');
      expect(html).toContain('type="range"');
      expect(html).toContain('data-wb-form="demo-request"');
      expect(html).toContain('<details>');
      for (const id of ['modules', 'features', 'roi', 'cases', 'pricing', 'security', 'faq', 'demo']) expect(html).toContain(`id="${id}"`);
      expect(html).not.toContain('failed to render');
    }
  });

  it('takes every colour from the theme', () => {
    const site = build();
    const html = renderDocument(site, site.pages[0]!, { target: 'html', locale: 'ru' });
    const css = html.match(/<style>([\s\S]*?)<\/style>/g)!.find((s) => s.includes('.vx-hero'))!;
    const own = css.replace(/@font-face\{[^}]*\}/g, '').replace(/var\(--wb-[\w-]+,#[0-9a-f]{3,6}\)/gi, '').replace(/color-mix\([^)]*\)/g, '');
    // Only the mask (#000) and the error/success status colours are fixed; no brand colour is hard-coded.
    const fixed = (own.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/gi) ?? []).filter((c) => !['#000', '#b42318', '#067647'].includes(c.toLowerCase()));
    expect(fixed).toEqual([]);
  });

  it('exports static, PHP and Next.js sites with a server-validated form', () => {
    const site = build();
    expect(TEMPLATES.find((t) => t.id === 'vector-b2b')!.exports).toBeUndefined();
    const php = exportSite(site, 'php', { badge: false, admin: true }).files;
    const page = [...php].find(([path]) => path.endsWith('index.php'))![1] as string;
    expect(page).toContain('wb_csrf_token');
    expect(page).toContain('demo-request');
    const next = exportSite(site, 'next', { badge: false, admin: true }).files;
    expect(next.has('app/(site)/[[...slug]]/route.ts')).toBe(true);
    expect(String(next.get('content/pages/index.html'))).toContain('demo-request');
    expect(String(next.get('content/pages/index.html'))).toContain('data-wb-csrf="fetch"');
  });
});
