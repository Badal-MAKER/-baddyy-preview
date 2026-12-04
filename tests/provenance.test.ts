/** Rights guard: catalogue templates must not carry real brands, venues or a real company's business facts. */
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { SECTIONS, SECTION_TYPES, RETIRED_TEMPLATES, THEME_PRESETS, lFactory } from '../src/core';
import { exportHtml } from '../src/export/html';

const DENY = [
  'Mendeleev', 'Jakarta', 'Yerevan', 'Джакарт', 'Ереван', '#0D7A70', '#128C7E', '#B5E23B', 'Speak Up',
  'Contoso', 'Fabrikam', 'Northwind', 'Globex', 'Initech', 'Ledgerly', 'Lumen', 'Codepath', 'CodePath', 'Flowboard',
  'Fieldnotes', 'Field Notes', 'Congress Centre', 'Конгресс-центр', 'Brightside', 'Shipwise', 'Codecraft', 'Northbank', 'Fleetline', 'Roastery No.9', 'Frontier Summit',
  // Unconfirmed certificates (Part 4): templates must not claim audits or certifications.
  'SOC 2', 'Type II', 'ISO 27001', 'HIPAA', 'PCI DSS',
  // Catalogue expansion: names that turned out to belong to real companies, venues or publications.
  'Lattice', 'Northbeam', 'Carely', 'Fenwick', 'Plotline', 'Nordlys', 'Calm Review', 'Appwise', 'Habitat Quarterly', 'Kleine Zaal', 'Uferkantine', 'Glasshouse Rooms',
];

describe('template provenance', () => {
  for (const t of RETIRED_TEMPLATES) {
    it(`${t.id}: no denied brands, venues or third-party business facts`, () => {
      const json = JSON.stringify(t.build({ locales: ['en', 'ru'] })).toLowerCase();
      for (const d of DENY) expect(json, `${t.id} contains "${d}"`).not.toContain(d.toLowerCase());
    });
  }
  it('registry defaults and theme presets are clean too', () => {
    const L = lFactory(['en', 'ru']);
    const defaults = JSON.stringify(SECTION_TYPES.map((ty) => SECTIONS[ty].defaults(L))) + JSON.stringify(THEME_PRESETS);
    for (const d of DENY) expect(defaults.toLowerCase()).not.toContain(d.toLowerCase());
  });
  it('every export ships the icon licence notice', () => {
    const files = exportHtml(RETIRED_TEMPLATES[0]!.build(), { badge: false, admin: false });
    expect(String(files.get('THIRD_PARTY_NOTICES.txt'))).toContain('Lucide');
    expect(readFileSync('THIRD_PARTY_NOTICES.txt', 'utf8')).toContain('Feather');
  });
});
