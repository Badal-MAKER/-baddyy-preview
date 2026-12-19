// Stage 3.3: template versions and migrations (src/core/templates/migrate.ts). A site records the template version
// (meta.templateVersion, absent = 1); opening it upgrades it step by step on a copy, and the upgrade is rolled back
// unless the result is valid and keeps every section id and every owner text.
import { describe, expect, it } from 'vitest';
import {
  blankTemplate, migrateTemplateSite, parseSite, serializeSite, setText, TEMPLATES, templateVersionProblems, upgradeParsedSite,
  withTemplateVersion, type Site, type TemplateInfo,
} from '../src/core';
import '../src/catalogue';
import { readProjectRecord } from '../src/app/project-record';
import { buildCapabilityManifest, validateTemplateCapabilities } from '../src/catalogue/capabilities/manifest';

const base = (): Site => ({ ...blankTemplate(['en', 'ru']), meta: { ...blankTemplate(['en', 'ru']).meta, templateId: 'fixture-v3' } });
const heroOf = (s: Site) => s.pages[0]!.sections[0]!;

/** v2 adds a "cta" banner after the hero, v3 moves the hero subheading into an eyebrow-free layout (same texts). */
const fixture = (over: Partial<TemplateInfo> = {}): TemplateInfo => ({
  id: 'fixture-v3',
  category: 'landing',
  name: { en: 'Fixture', ru: 'Фикстура' },
  description: { en: 'Fixture', ru: 'Фикстура' },
  build: () => base(),
  version: 3,
  migrations: [
    {
      to: 2,
      note: 'Adds a call-to-action banner.',
      migrate: (s) => {
        const page = s.pages[0]!;
        page.sections.splice(1, 0, { id: 'cta-added-v2', type: 'cta', variant: page.sections.find((x) => x.type === 'cta')?.variant ?? 'banner', props: {} } as Site['pages'][number]['sections'][number]);
        return s;
      },
    },
    { to: 3, note: 'Hero uses the centered layout.', migrate: (s) => { heroOf(s).variant = 'centered'; return s; } },
  ],
  ...over,
});

describe('Stage 3.3: template versions and migrations', () => {
  it('every catalogue template declares a valid version; all are at version 1, so no built site carries the field', () => {
    for (const t of TEMPLATES) expect(templateVersionProblems(t), t.id).toEqual([]);
    for (const t of TEMPLATES.filter((_, i) => i % 23 === 0)) expect(t.build({ locales: ['ru', 'en'] }).meta.templateVersion, t.id).toBeUndefined();
  });

  it('the Capability Manifest states the template version and its migrations', () => {
    const { manifest } = buildCapabilityManifest(TEMPLATES.filter((_, i) => i % 41 === 0));
    for (const e of manifest.templates) {
      expect(e.templateVersion).toBe(1);
      expect(e.migrations).toBe(0);
      expect(validateTemplateCapabilities(e)).toEqual([]);
      expect(validateTemplateCapabilities({ ...e, templateVersion: 2 }).join(' ')).toMatch(/one migration per template version step/);
      expect(validateTemplateCapabilities({ ...e, templateVersion: 0, migrations: -1 }).join(' ')).toMatch(/templateVersion must be an integer/);
    }
    expect(manifest.gaps.join(' ')).not.toMatch(/Stage 3\.3/);
  });

  it('the schema keeps meta.templateVersion through parse and save; absent stays absent', () => {
    const s = { ...base(), meta: { ...base().meta, templateVersion: 2 } };
    const r = parseSite(JSON.parse(serializeSite(s)));
    expect(r.ok && r.site.meta.templateVersion).toBe(2);
    const plain = parseSite(JSON.parse(serializeSite(base())));
    expect(plain.ok && 'templateVersion' in plain.site.meta).toBe(false);
    expect(parseSite({ ...s, meta: { ...s.meta, templateVersion: 0 } }).ok).toBe(false);
    expect(parseSite({ ...s, meta: { ...s.meta, templateVersion: 1.5 } }).ok).toBe(false);
  });

  it('upgrades step by step, keeps the owner edits and section ids, and never changes the input', () => {
    let site = base();
    site = setText(site, heroOf(site).id, 'heading', 'en', 'Owner heading');
    site = setText(site, heroOf(site).id, 'heading', 'ru', 'Заголовок владельца');
    const before = structuredClone(site);
    const r = migrateTemplateSite(site, [fixture()]);
    expect(r.status).toBe('migrated');
    expect([r.from, r.to]).toEqual([1, 3]);
    expect(r.applied).toEqual(['Adds a call-to-action banner.', 'Hero uses the centered layout.']);
    expect(r.site.meta.templateVersion).toBe(3);
    expect(heroOf(r.site).props.heading).toMatchObject({ en: 'Owner heading', ru: 'Заголовок владельца' });
    expect(heroOf(r.site).variant).toBe('centered');
    expect(r.site.pages[0]!.sections.map((s) => s.id)).toEqual([heroOf(site).id, 'cta-added-v2', ...site.pages[0]!.sections.slice(1).map((s) => s.id)]);
    expect(site).toEqual(before);
    // from a middle version only the remaining steps run
    const mid = migrateTemplateSite({ ...site, meta: { ...site.meta, templateVersion: 2 } }, [fixture()]);
    expect(mid.applied).toEqual(['Hero uses the centered layout.']);
    expect(mid.site.pages[0]!.sections.some((s) => s.id === 'cta-added-v2')).toBe(false);
  });

  it('current, newer and unknown-template sites are left as they are (no downgrade)', () => {
    const cur = { ...base(), meta: { ...base().meta, templateVersion: 3 } };
    expect(migrateTemplateSite(cur, [fixture()])).toMatchObject({ status: 'current', site: cur });
    const newer = { ...base(), meta: { ...base().meta, templateVersion: 5 } };
    expect(migrateTemplateSite(newer, [fixture()])).toMatchObject({ status: 'newer', site: newer, from: 5, to: 3 });
    const other = { ...base(), meta: { ...base().meta, templateId: 'gone' } };
    expect(migrateTemplateSite(other, [fixture()])).toMatchObject({ status: 'unknown-template', site: other });
  });

  it.each([
    ['loses an owner text', (s: Site) => { heroOf(s).props.heading = { en: 'Template heading', ru: 'Шаблон' }; return s; }, /lost 2 text/],
    ['removes a section', (s: Site) => { s.pages[0]!.sections.pop(); return s; }, /removed sections/],
    ['throws', () => { throw new Error('boom'); }, /threw: boom/],
    ['makes an invalid site', (s: Site) => { s.pages.push({ ...s.pages[0]!, id: 'dup-page', sections: [] }); return s; }, /invalid site/],
  ] as const)('a migration that %s is rolled back: the site is returned unchanged', (_, migrate, why) => {
    let site = base();
    site = setText(site, heroOf(site).id, 'heading', 'en', 'Owner heading');
    site = setText(site, heroOf(site).id, 'heading', 'ru', 'Заголовок владельца');
    const t = fixture({ version: 2, migrations: [{ to: 2, note: 'Breaks things.', migrate }] });
    const r = migrateTemplateSite(site, [t]);
    expect(r.status).toBe('failed');
    expect(r.error).toMatch(why);
    expect(r.site).toBe(site);
    expect(r.site.meta.templateVersion).toBeUndefined();
  });

  it('a broken version declaration is reported and nothing is migrated', () => {
    const gap = fixture({ migrations: [fixture().migrations![1]!] });
    expect(templateVersionProblems(gap).join(' ')).toMatch(/must go to 2, 3/);
    expect(migrateTemplateSite(base(), [gap]).status).toBe('failed');
    expect(templateVersionProblems(fixture({ migrations: [{ ...fixture().migrations![0]!, note: ' ' }, fixture().migrations![1]!] })).join(' ')).toMatch(/no note/);
  });

  it('a registered template above version 1 stamps its version into new sites; version 1 is registered unchanged', () => {
    const t = withTemplateVersion(fixture());
    expect(t.build().meta.templateVersion).toBe(3);
    const v1 = fixture({ version: undefined, migrations: undefined });
    expect(withTemplateVersion(v1)).toBe(v1);
  });

  it('opening and importing a project upgrade it and report it; a newer site is opened unchanged with a warning', () => {
    const t = withTemplateVersion(fixture());
    TEMPLATES.push(t);
    try {
      const r = readProjectRecord(JSON.parse(serializeSite(base())));
      expect(r.ok && r.site.meta.templateVersion).toBe(3);
      expect(r.ok && r.warnings.map((w) => w.message).join(' ')).toMatch(/upgraded from version 1 to 3/);
      const newer = upgradeParsedSite(parseSite({ ...base(), meta: { ...base().meta, templateVersion: 9 } }));
      expect(newer.ok && newer.site.meta.templateVersion).toBe(9);
      expect(newer.ok && newer.warnings[0]!.message).toMatch(/opened as it is/);
    } finally {
      TEMPLATES.splice(TEMPLATES.indexOf(t), 1);
    }
  });
});
