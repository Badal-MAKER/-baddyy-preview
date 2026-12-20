// Stage 4 — Universal Business Data: the company core moves to another template, nothing else, nothing invented.
import { describe, expect, it } from 'vitest';
import { parseSite, TEMPLATES, themeContrastIssues, type Site, type TemplateInfo } from '../src/core';
import '../src/catalogue';
import { describeTransfer, transferBusinessCore, visibleBusinessFields } from '../src/app/business-core';
import { exportSite } from '../src/export';
// @ts-expect-error -- plain ESM build script without type declarations
import { HIDDEN_TEMPLATES } from '../scripts/stage-site.mjs';

const visible = TEMPLATES.filter((t) => !(HIDDEN_TEMPLATES as string[]).includes(t.id));
const build = (t: TemplateInfo) => t.build({ locales: ['en', 'ru'] });
// Fixed fixtures (not chosen with the function under test): two core templates that print the company contacts and
// have a core header and one form, and a template that writes its contacts in its own texts.
const showsAll = TEMPLATES.find((t) => t.id === 'b2b-meridian-commodities')!;
const other = TEMPLATES.find((t) => t.id === 'flagship-alloy')!;
const showsNone = TEMPLATES.find((t) => t.id === 'arcline')!;

/** A project made from `showsAll` and edited by its owner. */
function ownerProject(change: (s: Site) => void = () => {}): { from: Site; def: Site } {
  const def = build(showsAll);
  const from = structuredClone(def);
  from.meta.name = 'Kopi Senja';
  from.seo.organization = { ...from.seo.organization, name: 'PT Kopi Senja', email: 'halo@kopisenja.id', phone: '+62 21 555 0199', address: 'Jl. Kemang Raya 7, Jakarta', sameAs: ['https://www.instagram.com/kopisenja'] };
  from.layout.header!.props = { ...from.layout.header!.props, logoText: { en: 'Kopi Senja', ru: 'Копи Сенья' } };
  from.forms[0]!.notifyEmail = 'orders@kopisenja.id';
  from.integrations = { ...from.integrations, gaId: 'G-ABC123', webhookUrl: 'https://hooks.example.com/kopi' };
  from.meta.baseUrl = 'https://www.kopisenja.id';
  from.admin = { ...from.admin, enabled: true, brand: 'Kopi Senja' };
  from.settings = { ...from.settings, cookieBanner: true };
  change(from);
  return { from, def };
}

describe('transferBusinessCore', () => {
  it('fixtures exist and are what they claim (checked on the exported pages)', () => {
    expect(showsAll && showsNone && other).toBeTruthy();
    for (const t of [showsAll, other]) expect(build(t).layout.header?.type).toBe('header');
    const page = (t: TemplateInfo) => { const s = build(t); s.seo.organization.email = 'fixture@probe.test'; return [...exportSite(s, 'html', { badge: false, admin: false }).files].filter(([p]) => p.endsWith('.html')).map(([, v]) => String(v).replace(/<head>[\s\S]*?<\/head>/gi, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')).join(''); };
    expect(page(other)).toContain('fixture@probe.test');
    expect(page(showsNone)).not.toContain('fixture@probe.test');
    expect(visibleBusinessFields(build(other))).toEqual(['email', 'phone', 'address']);
    expect(visibleBusinessFields(build(showsNone))).toEqual([]);
  });

  it('carries the edited company core, leaves the template content, never mutates its inputs', () => {
    const { from, def } = ownerProject();
    const to = build(other);
    const before = JSON.stringify([from, to]);
    const { site, report } = transferBusinessCore(from, to, { sourceDefault: def });
    expect(JSON.stringify([from, to])).toBe(before);
    expect(report.carried).toEqual(['name', 'contacts', 'brand', 'social', 'forms', 'integrations', 'domain', 'admin', 'cookies']);
    expect(report.skipped).toEqual([]);
    expect(site.meta.name).toBe('Kopi Senja');
    expect(site.meta.templateId).toBe(other.id);
    expect(site.seo.organization).toMatchObject({ name: 'PT Kopi Senja', email: 'halo@kopisenja.id', phone: '+62 21 555 0199', address: 'Jl. Kemang Raya 7, Jakarta', sameAs: ['https://www.instagram.com/kopisenja'] });
    expect(site.layout.header!.props.logoText).toEqual({ en: 'Kopi Senja', ru: 'Копи Сенья' });
    expect(site.forms[0]!.notifyEmail).toBe('orders@kopisenja.id');
    expect(site.integrations).toMatchObject({ gaId: 'G-ABC123', webhookUrl: 'https://hooks.example.com/kopi' });
    expect(site.meta.baseUrl).toBe('https://www.kopisenja.id');
    expect(site.admin).toMatchObject({ enabled: true, brand: 'Kopi Senja' });
    expect(site.settings.cookieBanner).toBe(true);
    // Template content stays: pages, sections and theme of the target.
    expect(site.pages).toEqual(to.pages);
    expect(site.theme).toEqual(to.theme);
    expect(parseSite(site).ok).toBe(true);
    // And the contacts really appear on the new template's pages.
    const html = [...exportSite(site, 'html', { badge: false, admin: false }).files].filter(([p]) => p.endsWith('.html')).map(([, v]) => String(v)).join('');
    for (const v of ['halo@kopisenja.id', 'Jl. Kemang Raya 7, Jakarta', 'Kopi Senja']) expect(html).toContain(v);
  });

  it('starter skeleton and empty canvas: their demo values are not company data', async () => {
    const { blankTemplate, emptyCanvas } = await import('../src/core');
    const blank = blankTemplate(['en', 'ru']);
    expect(transferBusinessCore(structuredClone(blank), build(other), { sourceDefault: blankTemplate(['en', 'ru']) }).report.carried).toEqual([]);
    const scratch = emptyCanvas(['ru', 'en'], 'Мой сайт');
    const defs = [emptyCanvas(['ru', 'en'], 'My website'), emptyCanvas(['ru', 'en'], 'Мой сайт')];
    expect(transferBusinessCore(scratch, build(other), { sourceDefault: defs }).report.carried).not.toContain('name');
    scratch.meta.name = 'Kopi Senja';
    expect(transferBusinessCore(scratch, build(other), { sourceDefault: defs }).report.carried).toContain('name');
  });

  it('an unedited project carries nothing: demo contacts are not company data', () => {
    const def = build(showsAll);
    const to = build(other);
    const { site, report } = transferBusinessCore(structuredClone(def), to, { sourceDefault: def });
    expect(report.carried).toEqual([]);
    expect(site).toEqual(to);
    expect(describeTransfer(report, false)[0]).toBe('The source project has no company data to carry over.');
  });

  it('contacts travel together: a demo phone is cleared next to a real e-mail', () => {
    const def = build(showsAll);
    const from = structuredClone(def);
    from.seo.organization.email = 'real@example.org';
    const to = build(other);
    to.seo.organization = { ...to.seo.organization, phone: '+1 555 010 0000', address: 'Demo Street 1' };
    const { site } = transferBusinessCore(from, to, { sourceDefault: def });
    expect(site.seo.organization).toMatchObject({ email: 'real@example.org', phone: '', address: '' });
  });

  it('palette is carried only on request, with contrast fixed', () => {
    const { from, def } = ownerProject((s) => { s.theme.colors.primary = '#1d4ed8'; s.theme.colors.background = '#ffffff'; s.theme.colors.surface = '#ffffff'; s.theme.colors.text = '#fafafa'; });
    expect(transferBusinessCore(from, build(other), { sourceDefault: def }).report.carried).not.toContain('palette');
    const { site, report } = transferBusinessCore(from, build(other), { sourceDefault: def, palette: true });
    expect(report.carried).toContain('palette');
    expect(site.theme.colors.primary.toLowerCase()).toBe('#1d4ed8');
    expect(site.theme.colors.background.toLowerCase()).toBe('#ffffff');
    // Design Guardian: the unreadable near-white text on white is repaired, not carried as is.
    expect(site.theme.colors.text).not.toBe('#fafafa');
    expect(themeContrastIssues(site.theme)).toEqual([]);
  });

  it('logo: the uploaded file travels with it; a missing file is reported, not linked', () => {
    const { from, def } = ownerProject((s) => {
      s.seo.organization.logo = '/assets/uploads/logo.png';
      s.assets = [{ path: '/assets/uploads/logo.png', mime: 'image/png', data: 'iVBORw0KGgo=' }];
    });
    const { site, report } = transferBusinessCore(from, build(other), { sourceDefault: def });
    expect(report.carried).toContain('logo');
    expect(site.assets).toContainEqual({ path: '/assets/uploads/logo.png', mime: 'image/png', data: 'iVBORw0KGgo=' });
    const missing = ownerProject((s) => { s.seo.organization.logo = '/assets/uploads/gone.png'; });
    const r2 = transferBusinessCore(missing.from, build(other), { sourceDefault: missing.def });
    expect(r2.report.skipped).toContainEqual({ item: 'logo', reason: 'logo-file-missing' });
    expect(r2.site.seo.organization.logo).not.toBe('/assets/uploads/gone.png');
  });

  it('language: carried when the template has texts in it, otherwise reported', () => {
    const { from, def } = ownerProject((s) => { s.meta.defaultLocale = 'ru'; s.meta.locales = ['ru', 'en']; });
    const r = transferBusinessCore(from, build(other), { sourceDefault: def });
    expect(r.report.carried).toContain('language');
    expect(r.site.meta).toMatchObject({ defaultLocale: 'ru', locales: ['ru', 'en'] });
    const id = ownerProject((s) => { s.meta.defaultLocale = 'id'; s.meta.locales = ['id', 'en']; });
    const r2 = transferBusinessCore(id.from, build(other), { sourceDefault: id.def });
    expect(r2.report.skipped).toContainEqual({ item: 'language', reason: 'locale-unsupported' });
    expect(r2.site.meta.defaultLocale).toBe('en');
  });

  it('request settings: by form id or one form to one form; otherwise reported', () => {
    const { from, def } = ownerProject();
    const twoForms = build(other);
    twoForms.forms = [{ ...twoForms.forms[0]!, id: 'zz-a' }, { ...twoForms.forms[0]!, id: 'zz-b' }];
    const r = transferBusinessCore(from, twoForms, { sourceDefault: def });
    expect(r.report.skipped).toContainEqual({ item: 'forms', reason: 'no-matching-form' });
    expect(r.site.forms.every((f) => !f.notifyEmail)).toBe(true);
  });

  it('a template that writes contacts in its own texts says so', () => {
    const { from, def } = ownerProject();
    const { report } = transferBusinessCore(from, build(showsNone), { sourceDefault: def });
    expect(report.visible).toEqual([]);
    expect(describeTransfer(report, true).join(' ')).toContain('Этот шаблон пишет контакты в собственных текстах');
  });

  it('report sentences in both languages', () => {
    const { from, def } = ownerProject();
    const { report } = transferBusinessCore(from, build(other), { sourceDefault: def });
    expect(describeTransfer(report, false)[0]).toMatch(/^Carried over: name, e-mail, phone and address, header brand name and logo/);
    const one = ownerProject((s) => { s.seo.organization.phone = def.seo.organization.phone; s.seo.organization.address = def.seo.organization.address; });
    const r1 = transferBusinessCore(one.from, build(other), { sourceDefault: one.def }).report;
    expect(r1.contacts).toEqual(['email']);
    expect(describeTransfer(r1, false)[0]).toMatch(/^Carried over: name, e-mail, header brand/);
    expect(describeTransfer(r1, true)[0]).toMatch(/^Перенесено: название, email, название и логотип/);
    expect(describeTransfer(report, true)[0]).toMatch(/^Перенесено: название, email, телефон и адрес, название и логотип в шапке/);
  });
});

describe('transferBusinessCore — every visible template as the target', () => {
  const { from, def } = ownerProject();
  it.each(visible.map((t) => [t.id, t] as const))('%s', (_id, target: TemplateInfo) => {
    const to = build(target);
    const { site, report } = transferBusinessCore(from, to, { sourceDefault: def });
    expect(parseSite(site).ok).toBe(true);
    expect(site.pages).toEqual(to.pages);
    expect(report.carried).toContain('contacts');
    // "visible" is exactly what the exported pages show.
    const body = [...exportSite(site, 'html', { badge: false, admin: false }).files].filter(([p]) => p.endsWith('.html'))
      .map(([, v]) => String(v).replace(/<head>[\s\S]*?<\/head>/gi, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '')).join('');
    expect(body.includes('halo@kopisenja.id')).toBe(report.visible.includes('email'));
    expect(body.includes('Jl. Kemang Raya 7, Jakarta')).toBe(report.visible.includes('address'));
  });
});
