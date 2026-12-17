import { describe, expect, it } from 'vitest';
import { TEMPLATES, templateExports } from '../src/core';
import { exportNext } from '../src/export';
import { UNIVERSAL_NEXT_IDS } from '../src/catalogue/universal-next';
import '../src/catalogue';

describe('Universal Next.js export (all 16 remaining templates)', () => {
  it('enables Next.js export for every template in the catalogue', () => {
    const missing = TEMPLATES.filter((t) => !templateExports(t).includes('next')).map((t) => t.id);
    expect(missing).toEqual([]);
  });

  it.each([...UNIVERSAL_NEXT_IDS])('%s exports a complete App Router Route Handler project', (id) => {
    const t = TEMPLATES.find((x) => x.id === id);
    expect(t, id).toBeDefined();
    const site = t!.build({ locales: ['en', 'ru'] });
    const res = exportNext(site, { badge: false, admin: true });
    const f = res.files;

    expect(f.has('app/(site)/[[...slug]]/route.ts')).toBe(true);
    expect(f.has('app/(site)/[[...slug]]/page.tsx')).toBe(false);
    expect(f.has('app/(site)/[[...slug]]/layout.tsx')).toBe(false);
    expect(f.has('app/api/lead/route.ts')).toBe(true);
    expect(f.has('app/(admin)/admin/page.tsx')).toBe(true);
    expect(f.has('public/assets/site.css')).toBe(true);
    expect(f.has('content/pages/index.html')).toBe(true);
    expect(f.has('content/pages/404.html')).toBe(true);

    const routeSrc = String(f.get('app/(site)/[[...slug]]/route.ts'));
    expect(routeSrc).toContain("export const dynamic = 'force-dynamic'");
    expect(routeSrc).toContain('generateStaticParams');

    const indexHtml = String(f.get('content/pages/index.html'));
    expect(indexHtml).toContain('<!doctype html>');
    expect(indexHtml).not.toContain('cdn.tailwindcss.com');
    expect(indexHtml).not.toContain('fonts.googleapis.com');

    const allPagesHtml = [...f.entries()]
      .filter(([p]) => p.startsWith('content/pages/') && p.endsWith('.html'))
      .map(([, v]) => String(v))
      .join('\n');

    if (id === 'vector-b2b') {
      expect(allPagesHtml).toContain('data-wb-csrf="fetch"');
    } else if (id !== 'botanical-alchemy' && site.forms.length > 0) {
      expect(allPagesHtml).toContain('data-lead-action="/api/lead"');
      expect(allPagesHtml).toContain('data-lead-csrf="fetch"');
    }
  });
});
