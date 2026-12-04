/** "From scratch" path (owner audit): empty canvas → pages → sections → form fields → QA → export. */
import { describe, expect, it } from 'vitest';
import { addPage, addSection, emptyCanvas, parseSite, setText, type Site } from '../src/core';
import { exportHtml } from '../src/export/html';
import { exportPhp } from '../src/export/php';
import { audit, runQaCycle } from '../src/qa';

describe('from scratch', () => {
  it('empty canvas is valid, has no sections and no links to missing pages', () => {
    const s = emptyCanvas(['ru', 'en'], 'Мой сайт');
    expect(parseSite(s).ok).toBe(true);
    expect(s.pages).toHaveLength(1);
    expect(s.pages[0]!.sections).toHaveLength(0);
    expect(JSON.stringify(s)).not.toContain('/contact');
    s.meta.baseUrl = 'https://www.example.com';
    expect(audit(s).issues.filter((i) => i.category === 'links')).toEqual([]);
  });

  it('a new page is added to the main menu and is reachable', () => {
    const s = emptyCanvas(['en']);
    const r = addPage(s, 'Our services');
    expect(r.site.navigation.at(-1)).toEqual({ label: { en: 'Our services' }, href: '/our-services' });
    expect(addPage(s, 'Hidden', { addToNav: false }).site.navigation).toHaveLength(1);
    const files = exportHtml({ ...r.site, meta: { ...r.site.meta, baseUrl: 'https://www.example.com' } }, { badge: false, admin: false });
    expect(String(files.get('index.html'))).toContain('href="/our-services/"');
    expect(files.has('our-services/index.html')).toBe(true);
  });

  it('a multi-page site built from scratch passes QA and exports with a custom form', () => {
    let s: Site = emptyCanvas(['en', 'ru'], 'Scratch Bakery');
    s.meta.baseUrl = 'https://www.example.com';
    const home = s.pages[0]!.id;
    for (const ty of ['hero', 'features', 'gallery', 'cta'] as const) s = addSection(s, home, ty).site;
    const contact = addPage(s, 'Contact'); s = contact.site;
    s = addSection(s, contact.id, 'contact').site;
    const about = addPage(s, 'About us'); s = about.site;
    s = addSection(s, about.id, 'about').site;
    // user edits a text and builds their own form fields
    const heroId = s.pages[0]!.sections[0]!.id;
    s = setText(s, heroId, 'heading', 'en', 'Fresh sourdough every morning');
    s = { ...s, forms: s.forms.map((f) => ({ ...f, fields: [
      { name: 'name', type: 'text', label: { en: 'Name', ru: 'Имя' }, required: true, maxLength: 120 },
      { name: 'phone', type: 'tel', label: { en: 'Phone', ru: 'Телефон' }, required: true, maxLength: 40 },
      { name: 'cake', type: 'select', label: { en: 'Cake', ru: 'Торт' }, required: false, options: ['Napoleon', 'Medovik'], maxLength: 40 },
    ] })) };
    expect(parseSite(s).ok).toBe(true);
    const cycle = runQaCycle(s);
    expect(cycle.status).toBe('ready');
    expect(cycle.final.errors).toBe(0);
    expect(JSON.stringify(cycle.site)).toContain('Fresh sourdough every morning'); // user text preserved
    const files = exportHtml(cycle.site, { badge: false, admin: false });
    expect(String(files.get('contact/index.html'))).toContain('name="cake"');
    expect(String(files.get('index.html'))).toContain('href="/about-us/"');
    const php = exportPhp(cycle.site, { badge: false, admin: true });
    expect(String(php.files.get('data/forms.json'))).toContain('"Medovik"');
  });
});

describe('new sections never link to missing pages (audit F9)', () => {
  it('hero buttons are removed or retargeted to what exists', async () => {
    const { auditFiles } = await import('../src/qa');
    let s: Site = emptyCanvas(['en']);
    s.meta.baseUrl = 'https://www.example.com';
    s = addSection(s, s.pages[0]!.id, 'hero').site;
    const hero = s.pages[0]!.sections[0]!;
    expect(hero.props.secondaryCta).toBeUndefined(); // '/about' does not exist
    expect(hero.props.primaryCta).toBeUndefined(); // '#contact' does not exist
    const c = addPage(s, 'Contact'); s = c.site;
    s = addSection(s, s.pages[0]!.id, 'cta').site;
    expect((s.pages[0]!.sections[1]!.props.cta as { href: string }).href).toBe('/contact');
    expect(auditFiles(s, exportHtml(s, { badge: false, admin: false })).issues.filter((i) => i.category === 'links')).toEqual([]);
  });
});
