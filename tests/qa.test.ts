import { describe, expect, it } from 'vitest';
import { confirmDemo, createSection, demoSections, RETIRED_TEMPLATES, templateById, type Site } from '../src/core';
import { exportHtml } from '../src/export/html';
import { audit, auditFiles, autoFix, parseHtml, runQaCycle, stripPhp } from '../src/qa';

const withDomain = (s: Site) => { s.meta.baseUrl = 'https://www.example.com'; return s; };

describe('HTML parser', () => {
  it('reports unclosed and stray tags with line numbers, tolerates optional end tags', () => {
    const d = parseHtml('<!doctype html><html><body>\n<div><span>x</div>\n</p><ul><li>a<li>b</ul></body></html>');
    expect(d.doctype).toBe(true);
    expect(d.errors.map((e) => e.message)).toEqual(expect.arrayContaining([expect.stringContaining('<span>'), expect.stringContaining('Stray closing tag </p>')]));
    expect(d.errors.some((e) => e.message.includes('<li>'))).toBe(false);
  });
  it('strips PHP blocks so PHP templates can be audited', () => {
    expect(stripPhp('<p><?= wb_t("a", "b") ?></p>')).toBe('<p></p>');
  });
});

describe('QA auditor on every reference template (Google + zero errors)', () => {
  for (const t of RETIRED_TEMPLATES) {
    it(`${t.id}: 0 errors and 0 warnings for html, php and next`, () => {
      const site = withDomain(t.build());
      site.admin.enabled = true;
      for (const kind of ['html', 'php', 'next'] as const) {
        const r = audit(site, kind, { badge: false, admin: kind !== 'html' });
        // Templates ship info@example.com on purpose; the auditor must flag it (and nothing else).
        expect(r.issues.some((i) => i.rule === 'contact-placeholder')).toBe(true);
        expect(r.issues.filter((i) => i.severity !== 'info' && i.rule !== 'contact-placeholder' && i.rule !== 'demo-content').map((i) => `${i.rule}: ${i.message.en} @ ${i.file}`), `${t.id}/${kind}`).toEqual([]);
        expect(r.ready).toBe(true);
        // Real contact address and every demo section confirmed by the owner → a perfect score.
        const real = demoSections(site).reduce((acc, d) => confirmDemo(acc, d.sectionId), { ...site, seo: { ...site.seo, organization: { ...site.seo.organization, email: 'hello@my-company.eu' } } });
        expect(audit(real, kind, { badge: false, admin: kind !== 'html' }).score).toBe(100);
      }
    });
  }
});

describe('Auto-Fix + re-check cycle', () => {
  it('without a domain the cycle stops with needs_input (never pretends to be ready)', () => {
    const r = runQaCycle(templateById('saas')!.build());
    expect(r.status).toBe('needs_input');
    expect(r.needsInput.some((i) => i.fix === 'input:domain')).toBe(true);
    const fixed = runQaCycle(withDomain(r.site));
    expect(fixed.status).toBe('ready');
  });

  it('Auto-Fix is conservative and idempotent (audit F-SEO-3)', () => {
    const s = withDomain(templateById('agency')!.build());
    const extra = { ...s.pages[0]!.sections.find((x) => x.type === 'hero')!, id: 'sec_second_hero' };
    s.pages[0]!.sections.push(extra);
    s.navigation.push({ label: { en: 'About team', ru: 'Команда' }, href: '/about#no-such-anchor' });
    s.pages[1]!.title = { en: 'Studio story', ru: 'История' }; // 12 chars: allowed, must not be rewritten
    const r = runQaCycle(s);
    const after = r.site;
    expect(after.pages[0]!.sections.find((x) => x.id === 'sec_second_hero')!.hidden).toBe(false);
    expect(after.navigation.find((n) => n.label.en === 'About team')?.href).toBe('/about');
    expect(after.pages[1]!.title.en).toBe('Studio story');
    const again = runQaCycle(after);
    expect(JSON.stringify(again.site)).toBe(JSON.stringify(after)); // second run changes nothing
  });

  it('noindex pages stay crawlable and carry no canonical (audit F-SEO-4/6)', () => {
    const s = withDomain(templateById('saas')!.build());
    s.pages[1]!.noindex = true;
    const files = exportHtml(s, { badge: false, admin: false });
    expect(String(files.get('robots.txt'))).not.toContain(`Disallow: /${s.pages[1]!.slug}/`);
    expect(String(files.get('404.html'))).not.toContain('rel="canonical"');
    expect(String(files.get('404.html'))).not.toContain('<link rel="alternate" hreflang');
  });

  it('repairs a deliberately broken site to zero errors and re-checks it', () => {
    const s = withDomain(templateById('agency')!.build());
    const home = s.pages[0]!;
    const hero = home.sections.find((x) => x.type === 'hero')!;
    (hero.props.image as Record<string, unknown>).priority = false;            // LCP lazy
    (hero.props.image as Record<string, unknown>).alt = {};                     // missing alt
    hero.props.primaryCta = { label: { en: 'Start', ru: 'Начать' }, href: '/does-not-exist' }; // broken link
    s.pages[1]!.title = { ...s.pages[0]!.title };                               // duplicate title
    s.pages[1]!.description = { en: 'Too short', ru: 'Коротко' };               // short description
    s.navigation.push({ label: { en: 'Ghost', ru: 'Призрак' }, href: '/ghost' }); // nav to missing page
    s.theme.colors.muted = '#D0D0D0';                                           // low contrast
    const cta = createSection('cta', s.meta.locales, { props: { heading: { en: 'Go', ru: 'Вперёд' }, cta: { label: { en: 'x', ru: 'x' }, href: 'javascript:alert(1)' } } });
    home.sections.push(cta);                                                    // javascript: URL
    s.pages[2]!.sections = s.pages[2]!.sections.filter((x) => x.type !== 'hero'); // page without h1

    const before = audit(s);
    const rules = new Set(before.issues.map((i) => i.rule));
    for (const r of ['lcp-lazy', 'link-broken', 'title-duplicate', 'contrast', 'link-javascript', 'h1-count']) expect(rules.has(r), r).toBe(true);
    expect(before.errors).toBeGreaterThan(5);

    const result = runQaCycle(s);
    expect(result.status).toBe('ready');
    expect(result.final.errors).toBe(0);
    expect(result.rounds.length).toBeGreaterThanOrEqual(2);
    expect(result.rounds[0]!.errors).toBe(before.errors);
    expect(result.rounds.at(-1)!.errors).toBe(0);
    // Independent re-check of the returned project.
    expect(audit(result.site).errors).toBe(0);
    expect(JSON.stringify(result.site)).not.toContain('javascript:');
  });

  it('autoFix reports what it changed and what needs a human', () => {
    const s = templateById('clinic')!.build();
    const r = autoFix(s, audit(s).issues);
    expect(r.skipped.some((i) => i.fix === 'input:domain')).toBe(true);
  });

  it('catches responsive and security problems in raw files', () => {
    const s = withDomain(templateById('saas')!.build());
    const files = exportHtml(s, { badge: false, admin: false });
    const home = String(files.get('index.html'))
      .replace('width=device-width, initial-scale=1', 'width=1024, user-scalable=no')
      .replace('<main id="main">', '<main id="main"><div class="grid grid-cols-4" style="width:1200px"><a href="#">x</a></div><form data-wb-form="x" action="#"></form>');
    files.set('index.html', home);
    const rules = new Set(auditFiles(s, files).issues.map((i) => i.rule));
    for (const r of ['viewport', 'viewport-zoom', 'grid-mobile', 'fixed-width', 'form-honeypot', 'form-timetrap']) expect(rules.has(r), r).toBe(true);
  });
});
