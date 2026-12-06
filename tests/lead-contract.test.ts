/**
 * Lead contract v1, step 7: catalogue-wide checks.
 * 1. Static (every template): each `data-lead` form in the PHP export names a form of forms.json and carries the
 *    CSRF/time-trap fields; each template that declares `lead.formId` renders that form on some page.
 * 2. Server (every template that declares a lead form): the flat labelled fields of that form, POSTed to api/form.php,
 *    land in /admin as one lead with labelled CSV columns. Browser flows are covered by lead-contract-4a.test.ts.
 */
import { execFileSync, spawn, type ChildProcess } from 'node:child_process';
import { writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { templateById, TEMPLATES, type Site } from '../src/core';
import '../src/catalogue';
import { exportPhp } from '../src/export/php';
import { writeFileMap } from './helpers/fs';
import { freePort } from './helpers/port';

const hasPhp = (() => { try { execFileSync('php', ['-v']); return true; } catch { return false; } })();
const ROUTER = `<?php
$p = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
if (preg_match('~^/(data|inc)(/|$)~', $p)) { http_response_code(403); exit; }
return false;`;

const build = (id: string): Site => {
  const site = templateById(id)!.build({ locales: ['en'] });
  site.meta.baseUrl = 'https://www.example.com';
  site.admin.enabled = true;
  return site;
};
const pagesOf = (files: Map<string, string | Uint8Array>) =>
  [...files].filter(([p]) => /(^|\/)index\.php$/.test(p) && !/^(admin|api)\//.test(p))
    .map(([p, v]) => [p, typeof v === 'string' ? v : new TextDecoder().decode(v)] as [string, string]);

describe('lead contract: every template (PHP export, static)', () => {
  it.each(TEMPLATES.map((t) => [t.id] as const))('%s', (id) => {
    const t = templateById(id)!;
    const site = build(id);
    const formIds = new Set(site.forms.map((f) => f.id));
    const pages = pagesOf(exportPhp(site, { badge: false, admin: true }).files);
    const found = new Set<string>();
    for (const [path, html] of pages) {
      for (const m of html.matchAll(/<form\b[^>]*\bdata-lead="([^"]+)"[^>]*>/g)) {
        expect(formIds, `${path}: data-lead="${m[1]}"`).toContain(m[1]);
        expect(m[0], path).toContain('data-lead-action=');
        found.add(m[1]!);
      }
      if (/data-lead="/.test(html)) {
        expect(html, path).toContain('wb_csrf_token()');
        expect(html, path).toContain('name="_ts"');
      }
    }
    if (t.lead) expect([...found], 'declared lead form is rendered').toContain(t.lead.formId);
  });
});

const sample = (type: string, name: string, options?: string[], max = 160) => {
  switch (type) {
    case 'email': return 'lead@example.com';
    case 'tel': return '+1 555 0100';
    case 'date': return new Date(Date.now() + 7 * 86_400_000).toISOString().slice(0, 10);
    case 'select': return options?.[0] ?? '';
    case 'checkbox': return 'on';
    default: return `Test ${name}`.slice(0, max);
  }
};

/** Lead forms each template with `lead` renders on its pages (the declared one plus e.g. crumb-field catering/gift cards). */
const leadFormsOf = (id: string) => {
  const found = new Set<string>();
  for (const [, html] of pagesOf(exportPhp(build(id), { badge: false, admin: true }).files))
    for (const m of html.matchAll(/<form\b[^>]*\bdata-lead="([^"]+)"/g)) found.add(m[1]!);
  return [...found].sort();
};

describe('lead contract: crumb-field live pages carry no demo features', () => {
  it('no demo wording, status simulation, points balance or pass toggle on any exported page (en, ru)', () => {
    for (const locale of ['en', 'ru'] as const) {
      const site = templateById('crumb-field')!.build({ locales: [locale] });
      site.meta.baseUrl = 'https://www.example.com';
      for (const [path, html] of pagesOf(exportPhp(site, { badge: false, admin: true }).files)) {
        const visible = html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
        expect(visible, `${locale} ${path}`).not.toMatch(/\bdemo|демо|Simulate|Смоделировать|data-cf-action="(advance|pass)"|data-cf-slot="points"/i);
      }
    }
    expect(leadFormsOf('crumb-field')).toEqual(['catering-request', 'gift-card-request', 'order-request']);
  });
});

describe.runIf(hasPhp)('lead contract: lead forms reach /admin (PHP export, api/form.php)', () => {
  const LEAD = TEMPLATES.filter((t) => t.lead);
  const CASES = LEAD.flatMap((t) => leadFormsOf(t.id).map((formId) => [t.id, formId] as const));
  const runs: { id: string; site: Site; base: string; server: ChildProcess; cookie: string }[] = [];
  const request = async (run: (typeof runs)[number], path: string, body?: Record<string, string>) => {
    const r = await fetch(run.base + path, { method: body ? 'POST' : 'GET', redirect: 'manual', headers: { cookie: run.cookie, ...(body ? { 'content-type': 'application/x-www-form-urlencoded' } : {}) }, body: body ? new URLSearchParams(body) : undefined });
    const sc = r.headers.get('set-cookie'); if (sc) run.cookie = sc.split(';')[0]!;
    return { status: r.status, text: await r.text() };
  };
  const csrf = async (run: (typeof runs)[number]) => /name="_csrf" value="([a-f0-9]+)"/.exec((await request(run, '/admin/')).text)![1]!;

  beforeAll(async () => {
    for (const t of LEAD) {
      const site = build(t.id);
      const r = exportPhp(site, { badge: false, admin: true });
      const dir = resolve(`.e2e/lead-contract/${t.id}`);
      writeFileMap(dir, r.files);
      writeFileSync(join(dir, 'router.php'), ROUTER);
      const port = await freePort();
      const server = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', dir, join(dir, 'router.php')], { stdio: 'ignore' });
      const run = { id: t.id, site, base: `http://127.0.0.1:${port}`, server, cookie: '' };
      runs.push(run);
      for (let i = 0; i < 50; i++) { try { await (await fetch(run.base + '/')).arrayBuffer(); break; } catch { await new Promise((ok) => setTimeout(ok, 100)); } }
      expect((await request(run, '/admin/?p=setup', { _csrf: await csrf(run), token: r.secrets[0]!.value, login: 'owner', password: 'correct horse battery' })).status).toBe(303);
    }
  }, 180_000);
  afterAll(() => { for (const run of runs) run.server.kill(); });

  it.each(CASES)('%s: %s', async (id, formId) => {
    const run = runs.find((r) => r.id === id)!;
    const form = run.site.forms.find((f) => f.id === formId)!;
    const fields = Object.fromEntries(form.fields.map((f) => [f.name, sample(f.type, f.name, (f as { options?: string[] }).options, f.maxLength)]));
    const sent = await request(run, '/api/form.php', {
      _csrf: await csrf(run), _ts: String(Math.floor(Date.now() / 1000) - 10), _form: formId, _key: `step7-${id}-${formId}`.slice(0, 64), website: '',
      ...fields, _raw: JSON.stringify({ check: 'step7' }),
    });
    expect(sent, JSON.stringify(sent)).toMatchObject({ status: 200 });
    expect(JSON.parse(sent.text)).toEqual({ ok: true });
    const [header, ...rows] = (await request(run, '/admin/?p=leads_csv')).text.trim().split('\n');
    const lead = rows.filter((l) => l.includes(`,${formId},`));
    expect(lead).toHaveLength(1);
    for (const f of form.fields) {
      // Columns are titled with the form labels (admin language), never with raw field names. A field name shared by
      // several forms (name, email) gets one column titled with the first form's label.
      const labels = run.site.forms.flatMap((x) => x.fields.filter((y) => y.name === f.name).flatMap((y) => Object.values(y.label).map(String)));
      expect(labels.some((l) => header!.includes(l)), `${f.name} label in CSV header`).toBe(true);
      expect(lead[0]).toContain(f.type === 'checkbox' ? 'yes' : fields[f.name]!);
    }
    expect(header).toMatch(/_raw/);
  });
});
