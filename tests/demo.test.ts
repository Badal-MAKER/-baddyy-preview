/** Demo data: invented figures, reviews and client names are marked, labelled in the app only, and QA warns. */
import { describe, expect, it } from 'vitest';
import { confirmDemo, createSection, demoSections, isDemo, renderPage, templateById, RETIRED_TEMPLATES, toHtml } from '../src/core';
import { exportSite } from '../src/export';
import { audit } from '../src/qa';

describe('demo data', () => {
  it('every template marks its stats, testimonials and logos sections, and nothing else', () => {
    for (const t of RETIRED_TEMPLATES) {
      const s = t.build();
      for (const p of s.pages) for (const sec of p.sections) expect(isDemo(sec), `${t.id} ${sec.type}`).toBe(['stats', 'testimonials', 'logos'].includes(sec.type));
    }
    expect(demoSections(templateById('saas')!.build()).map((d) => d.type).sort()).toEqual(['logos', 'stats', 'testimonials']);
  });
  it('a freshly added stats section is marked as well', () => {
    expect(isDemo(createSection('stats', ['en']))).toBe(true);
    expect(isDemo(createSection('features', ['en']))).toBe(false);
  });
  it('label on the canvas (preview) only; never in html, php or next exports', () => {
    const s = templateById('saas')!.build();
    const home = s.pages[0]!;
    const preview = toHtml(renderPage(s, home, { target: 'preview', editable: true }).body);
    expect(preview).toContain('Demo figures — replace with your own');
    expect(preview).toContain('Demo reviews — fictional');
    for (const kind of ['html', 'php', 'next'] as const) {
      const files = exportSite(s, kind, { badge: false, admin: false }).files;
      // The Next export ships the renderer source (lib/core); it draws the label only for target 'preview'.
      for (const [name, data] of files) if (!name.startsWith('lib/core/')) expect(String(data).includes('wb-demo-label') || String(data).includes('Demo figures'), `${kind} ${name}`).toBe(false);
    }
    const ru = toHtml(renderPage(s, home, { target: 'preview', locale: 'ru' } as never).body);
    expect(ru).toContain('Демо-цифры — замените своими');
  });
  it('QA warns per demo section (not an error); "These are my data" clears exactly that section', () => {
    const s = templateById('saas')!.build();
    const r = audit(s, 'html');
    const warns = r.issues.filter((i) => i.rule === 'demo-content');
    expect(warns.length).toBe(3);
    expect(warns.every((w) => w.severity === 'warning' && w.ref)).toBe(true);
    const confirmed = confirmDemo(s, warns[0]!.ref!);
    expect(audit(confirmed, 'html').issues.filter((i) => i.rule === 'demo-content').length).toBe(2);
    const after = confirmed.pages.flatMap((p) => p.sections).find((x) => x.id === warns[0]!.ref)!;
    const before = s.pages.flatMap((p) => p.sections).find((x) => x.id === warns[0]!.ref)!;
    expect(after.props).toEqual(before.props);
  });
});
