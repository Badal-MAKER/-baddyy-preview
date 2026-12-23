// Stage 3 — Export Doctor: honest, site-specific warnings about hosting, /admin and e-mail before the download.
// Every claim is checked against what the exporters really write, for every catalogue template.
// @ts-expect-error The repository provides jsdom without its optional type package.
import { JSDOM } from 'jsdom';
import { describe, expect, it } from 'vitest';
import { TEMPLATES, templateExports, type Site, type TemplateInfo } from '../src/core';
import '../src/catalogue';
import { exportDoctor, formFacts, nextPagesOf, PRERENDERED_NEXT_IDS, type DoctorCode } from '../src/catalogue/capabilities/export-doctor';
import { UNIVERSAL_NEXT_IDS } from '../src/catalogue/universal-next';
import { describeTemplate } from '../src/catalogue/capabilities/manifest';
import { exportSite, SITE_JS, type ExportOptions } from '../src/export';
// @ts-expect-error -- plain ESM build script without type declarations
import { HIDDEN_TEMPLATES } from '../scripts/stage-site.mjs';

const visible = TEMPLATES.filter((t) => !(HIDDEN_TEMPLATES as string[]).includes(t.id));
const FREE: ExportOptions = { badge: true, admin: false, random: () => '0'.repeat(32) };
const PRO: ExportOptions = { badge: false, admin: false, random: () => '0'.repeat(32) };
const html = (site: Site, opts: ExportOptions) =>
  [...exportSite(site, 'html', opts).files].filter(([p]) => p.endsWith('.html')).map(([, v]) => String(v)).join('\n');
const tagOf = (out: string, id: string) => new RegExp(`<form\\b[^>]*\\sdata-wb-form="${id}"[^>]*>`, 'i').exec(out)?.[0];
const codes = (items: { code: DoctorCode }[]) => items.map((i) => i.code);
const formsOf = (items: { code: DoctorCode; forms: string[] }[], code: DoctorCode) => items.find((i) => i.code === code)?.forms ?? [];

describe('Export Doctor — every claim matches the real export (all visible templates)', () => {
  it.each(visible.map((t) => [t.id, t] as const))('%s', (_id, template: TemplateInfo) => {
    const site = template.build();
    const facts = formFacts(site);
    // Every form is classified exactly once.
    expect([...facts.engine, ...facts.lead, ...facts.unrendered].sort()).toEqual(site.forms.map((f) => f.id).sort());

    const free = html(site, FREE);
    const pro = html(site, PRO);
    const items = exportDoctor(site, 'html', { admin: false, badge: false }, facts);
    const fake = formsOf(items, 'html.not-connected');
    const mailto = formsOf(items, 'html.mailto');
    for (const id of facts.engine) {
      const tag = tagOf(pro, id);
      expect(tag, `${id} rendered as an engine form`).toBeTruthy();
      // site.js: no action (#) and no data-wb-mailto → it shows the success message and sends nothing.
      const sendsNothing = /\saction="#"/.test(tag!) && !/\sdata-wb-mailto="[^"]+"/.test(tag!);
      expect(fake.includes(id), `${id}: not-connected claim`).toBe(sendsNothing);
      expect(mailto.includes(id), `${id}: mailto claim`).toBe(/\saction="#"/.test(tag!) && /\sdata-wb-mailto="[^"]+"/.test(tag!));
    }
    // Lead-contract forms: an HTML export without an endpoint renders them with an empty data-lead-action → "not connected".
    for (const id of facts.lead) expect(pro.includes(`data-lead="${id}"`)).toBe(true);
    expect(formsOf(items, 'html.lead-off').sort()).toEqual(facts.lead.filter((id) => !site.forms.find((f) => f.id === id)!.endpoint).sort());

    // Free plan note: claimed exactly when the Free export carries it.
    const proNote = formsOf(exportDoctor(site, 'html', { admin: false, badge: true }, facts), 'html.pro-note');
    expect(proNote.length > 0, 'pro note claim').toBe(free.includes('class="wb-pro-note"'));
    expect(pro.includes('class="wb-pro-note"')).toBe(false);

    // Next.js: "pre-rendered pages" is claimed exactly when the export serves content/pages through a route handler.
    if (templateExports(template).includes('next')) {
      const next = exportSite(site, 'next', { ...PRO, admin: true }).files;
      const prerendered = next.has('app/(site)/[[...slug]]/route.ts');
      expect(nextPagesOf(template.id) === 'prerendered').toBe(prerendered);
      if (prerendered) {
        // The route reads only the pages written at export time, never the site data /admin edits.
        const route = String(next.get('app/(site)/[[...slug]]/route.ts'));
        expect(route).toContain('content');
        expect(route).not.toMatch(/content\.json|site\.json|lib\/content/);
      }
      expect(codes(exportDoctor(site, 'next', { admin: true, badge: false }, facts)).includes('next.prerendered')).toBe(prerendered);
    }
    // The capability manifest states the same facts.
    expect(describeTemplate(template, site).nextPages).toBe(nextPagesOf(template.id));
  });
});

const engineTemplate = visible.find((t) => { if (nextPagesOf(t.id) !== 'react' || !templateExports(t).includes('next')) return false; const s = t.build(); const f = formFacts(s); return f.engine.length === 1 && !f.lead.length && s.forms.length === 1; })!;
const leadTemplate = visible.find((t) => { const f = formFacts(t.build()); return f.lead.length && !f.engine.length; })!;
const universal = visible.find((t) => nextPagesOf(t.id) === 'prerendered' && templateExports(t).includes('next'))!;

function engineSite(change: (s: Site) => void = () => {}): Site {
  const site = structuredClone(engineTemplate.build());
  site.seo.organization.email = '';
  site.forms[0]!.notifyEmail = '';
  site.forms[0]!.endpoint = '';
  site.integrations.webhookUrl = '';
  change(site);
  return site;
}

describe('Export Doctor — cases', () => {
  it('the pre-rendered list equals UNIVERSAL_NEXT_IDS of the Next.js adapter', () => {
    expect([...PRERENDERED_NEXT_IDS].sort()).toEqual([...UNIVERSAL_NEXT_IDS].sort());
  });

  it('fixtures exist', () => {
    expect(engineTemplate && leadTemplate && universal).toBeTruthy();
  });

  it('HTML: no endpoint and no e-mail is critical; e-mail → mailto; https → endpoint; http → critical', () => {
    const id = engineSite().forms[0]!.id;
    const one = (s: Site) => exportDoctor(s, 'html', { admin: false, badge: false });
    expect(one(engineSite())).toEqual(expect.arrayContaining([expect.objectContaining({ code: 'html.not-connected', level: 'critical', forms: [id] })]));
    expect(codes(one(engineSite((s) => { s.seo.organization.email = 'hello@example.com'; })))).toEqual(['html.mailto']);
    expect(codes(one(engineSite((s) => { s.forms[0]!.notifyEmail = 'me@example.com'; })))).toEqual(['html.mailto']);
    const viaEndpoint = one(engineSite((s) => { s.forms[0]!.endpoint = 'https://formspree.io/f/abc'; }));
    expect(codes(viaEndpoint)).toEqual(['html.endpoint']);
    expect(viaEndpoint[0]!.en).toContain('formspree.io');
    expect(codes(one(engineSite((s) => { s.forms[0]!.endpoint = 'http://example.com/form'; })))).toEqual(['html.endpoint-insecure']);
  });

  it('HTML: the not-connected claim is what site.js really does — the visitor is told, nothing is sent; only the builder demo shows success', () => {
    const site = engineSite();
    const id = site.forms[0]!.id;
    const page = [...exportSite(site, 'html', PRO).files].map(([, v]) => String(v)).find((v) => v.includes(`data-wb-form="${id}"`))!;
    const dom = new JSDOM(page, { runScripts: 'outside-only', url: 'https://example.com/' });
    const w = dom.window as unknown as Window & { fetch: unknown; eval: (s: string) => void; Event: typeof Event };
    let sent = 0;
    w.fetch = () => { sent++; return Promise.reject(new Error('no')); };
    w.eval(SITE_JS);
    const form = w.document.querySelector(`form[data-wb-form="${id}"]`) as HTMLFormElement;
    for (const el of form.querySelectorAll<HTMLInputElement>('input:not([type=hidden]), textarea, select')) {
      if (el.tagName === 'SELECT') continue;
      el.value = el.type === 'email' ? 'a@b.co' : el.type === 'tel' ? '+10000000000' : el.type === 'number' ? '1' : el.type === 'checkbox' ? 'on' : 'Test';
      if (el.type === 'checkbox') el.checked = true;
    }
    form.dispatchEvent(new w.Event('submit', { cancelable: true, bubbles: true }));
    expect(sent).toBe(0);
    const status = form.querySelector('.wb-form-status')!;
    expect(status.getAttribute('data-state')).toBe('error');
    expect(status.textContent).toMatch(/^(This form is not connected|Форма не подключена)/);
    expect(status.textContent).not.toBe(form.getAttribute('data-wb-success'));
  });

  it('HTML: lead-contract form without endpoint is "not connected"; Free plan note; /admin and webhook facts', () => {
    const site = structuredClone(leadTemplate.build());
    for (const f of site.forms) f.endpoint = '';
    site.admin.enabled = true;
    site.integrations.webhookUrl = 'https://hooks.example.com/x';
    const items = exportDoctor(site, 'html', { admin: false, badge: true });
    expect(codes(items)).toEqual(expect.arrayContaining(['html.lead-off', 'html.pro-note', 'html.admin', 'html.webhook']));
    expect(codes(items)).not.toContain('html.not-connected');
  });

  it('PHP: no /admin, mail(), silent — from the plan and the form settings', () => {
    const id = engineSite().forms[0]!.id;
    expect(exportDoctor(engineSite(), 'php', { admin: false, badge: false })).toEqual([expect.objectContaining({ code: 'php.no-admin', level: 'warn', forms: [id] })]);
    expect(exportDoctor(engineSite(), 'php', { admin: false, badge: false })[0]!.en).toContain('Turn on /admin in Data → /admin panel.');
    expect(exportDoctor(engineSite((s) => { s.admin.enabled = true; }), 'php', { admin: false, badge: false })[0]!.en).toContain('/admin is included on the Pro plan.');
    expect(codes(exportDoctor(engineSite(), 'php', { admin: true, badge: false }))).toEqual(['php.silent']);
    expect(codes(exportDoctor(engineSite((s) => { s.integrations.webhookUrl = 'https://hooks.example.com/x'; }), 'php', { admin: true, badge: false }))).toEqual([]);
    expect(codes(exportDoctor(engineSite((s) => { s.forms[0]!.notifyEmail = 'me@example.com'; }), 'php', { admin: true, badge: false }))).toEqual(['php.mail']);
  });

  it('Next.js: server + disk, no mail transport, no /admin, pre-rendered pages', () => {
    const withMail = engineSite((s) => { s.forms[0]!.notifyEmail = 'me@example.com'; });
    expect(codes(exportDoctor(withMail, 'next', { admin: true, badge: false }))).toEqual(['next.server', 'next.mail']);
    expect(codes(exportDoctor(engineSite(), 'next', { admin: false, badge: false }))).toEqual(['next.server', 'next.no-admin']);
    expect(exportDoctor(engineSite(), 'next', { admin: false, badge: false })[0]!.en).toContain('the request route still runs on the server');
    const u = structuredClone(universal.build());
    expect(codes(exportDoctor(u, 'next', { admin: true, badge: false }))).toContain('next.prerendered');
    expect(codes(exportDoctor(u, 'next', { admin: false, badge: false }))).not.toContain('next.prerendered');
  });

  it('no form and an unrendered form are stated', () => {
    const none = engineSite((s) => { s.forms = []; });
    for (const t of ['html', 'php', 'next'] as const) expect(codes(exportDoctor(none, t, { admin: false, badge: false }))).toEqual(['forms.none']);
    const extra = engineSite((s) => { s.forms.push({ ...s.forms[0]!, id: 'zz-unused' }); });
    expect(exportDoctor(extra, 'php', { admin: true, badge: false })).toEqual(expect.arrayContaining([expect.objectContaining({ code: 'forms.unrendered', forms: ['zz-unused'] })]));
  });

  it('every item has both languages', () => {
    for (const t of ['html', 'php', 'next'] as const) for (const admin of [false, true]) for (const site of [engineSite(), leadTemplate.build(), universal.build()])
      for (const i of exportDoctor(site, t, { admin, badge: true })) { expect(i.en.length).toBeGreaterThan(20); expect(i.ru).toMatch(/[а-яё]/i); }
  });
});
