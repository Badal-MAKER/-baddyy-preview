/** Withdrawn catalogue material: detection, export block, neutral replacement that keeps everything else. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { findWithdrawn, parseSite, replaceWithdrawn, RETIRED_TEMPLATES, updateSection, WithdrawnMaterialError, WITHDRAWN, type Site } from '../src/core';
import { exportSite } from '../src/export';
import { audit } from '../src/qa';

/** site.json produced by the pre-audit code (tag audit-baseline-20261128, 9539f89) from its B2B template. */
function oldProject(): Site {
  const r = parseSite(JSON.parse(readFileSync('docs/evidence/part4/old-project-9539f89.site.json', 'utf8')));
  if (!r.ok) throw new Error(JSON.stringify(r.issues));
  return r.site;
}

/** Every string leaf with its path, to compare two sites field by field. */
function leaves(v: unknown, path = '', out = new Map<string, unknown>()): Map<string, unknown> {
  if (v && typeof v === 'object') { for (const [k, x] of Object.entries(v)) leaves(x, `${path}/${k}`, out); return out; }
  out.set(path, v);
  return out;
}

describe('withdrawn template material', () => {
  it('no current catalogue template is flagged', () => {
    for (const t of RETIRED_TEMPLATES) expect(findWithdrawn(t.build({ locales: ['en', 'ru'] })).map((h) => h.match), t.id).toEqual([]);
  });

  it('a user\'s own words are not flagged: a city alone, "lumens", a lowercase brand-like word', () => {
    const s = RETIRED_TEMPLATES[0]!.build({ locales: ['en'] });
    const sec = s.pages[0]!.sections.find((x) => x.type === 'hero')!;
    const own = updateSection(s, sec.id, { props: { ...sec.props, heading: { en: 'Our Jakarta office ships 800 lumens lamps; flowboard is a verb here' } } });
    expect(findWithdrawn(own)).toEqual([]);
  });

  it('old project: every place is listed with a reason; export is blocked in all formats; QA reports it', () => {
    const site = oldProject();
    const hits = findWithdrawn(site);
    const matches = new Set(hits.map((h) => h.match));
    for (const m of ['Northline Trade', 'offices in Jakarta and Yerevan', 'офисами в Джакарте и Ереване', 'Arman Petrosyan', 'Арман Петросян', 'Speak Up', '#0D7A70 #128C7E #B5E23B']) expect(matches, m).toContain(m);
    expect(hits.every((h) => h.reason.en && h.reason.ru && h.where)).toBe(true);
    expect(hits.find((h) => h.match === 'Arman Petrosyan')!.where).toMatch(/^Page \/about › \d+\. team › items › 1 › name › en$/);
    expect(hits.find((h) => h.match === 'Arman Petrosyan')!.sectionId).toBeTruthy();
    for (const kind of ['html', 'php', 'next'] as const) {
      expect(() => exportSite(site, kind, { badge: false, admin: false })).toThrow(WithdrawnMaterialError);
      const r = audit(site, kind, { badge: false, admin: false });
      expect(r.ready).toBe(false);
      expect(r.issues.filter((i) => i.rule === 'withdrawn-material').length).toBe(hits.length);
    }
  });

  it('replacement removes only the withdrawn text and palette, keeps the rest, and export works again', () => {
    const before = oldProject();
    const after = replaceWithdrawn(before);
    expect(findWithdrawn(after)).toEqual([]);
    const a = leaves(before); const b = leaves(after);
    expect([...b.keys()].sort()).toEqual([...a.keys()].sort()); // same structure: no page, section, item, field or image lost
    const changed = [...a.keys()].filter((k) => a.get(k) !== b.get(k));
    const phrases = WITHDRAWN.flatMap((r) => r.phrases.map((p) => p.find));
    // a field changed only if it held a withdrawn phrase (or is a theme colour of the withdrawn palette)
    for (const k of changed) expect(k.startsWith('/theme/colors/') || phrases.some((p) => String(a.get(k)).includes(p)), k).toBe(true);
    expect(changed.length).toBeGreaterThan(10);
    // language-correct replacements
    const team = after.pages.find((p) => p.slug === 'about')!.sections.find((s) => s.type === 'team')!.props as { items: { name: Record<string, string> }[] };
    expect(team.items[0]!.name).toEqual({ en: 'Team member', ru: 'Сотрудник' });
    expect(after.meta.name).toBe('Your Company');
    // untouched examples: products, images, forms, other pages
    expect(after.collections).toEqual(before.collections);
    expect(after.forms).toEqual(before.forms);
    expect(after.pages.find((p) => p.slug === 'products')).toEqual(before.pages.find((p) => p.slug === 'products'));
    for (const kind of ['html', 'php', 'next'] as const) expect(exportSite(after, kind, { badge: false, admin: false }).files.size).toBeGreaterThan(5);
  });
});
