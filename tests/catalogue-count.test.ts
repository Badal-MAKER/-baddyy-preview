import { describe, expect, it } from 'vitest';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
// @ts-expect-error -- plain ESM build script without type declarations
import { catalogueCount, HIDDEN_TEMPLATES } from '../scripts/stage-site.mjs';
import photoMap from '../src/catalogue/photo-map.json';

// Stage 2.7: scripts/stage-site.mjs derives "All N templates" from photo-map.json instead of a literal.
describe('catalogue count single source', () => {
  it('equals the number of templates published in the catalogue', () => {
    // Tests run in dev mode, where the hidden templates stay in TEMPLATES (PROD removes them).
    const visible = TEMPLATES.filter((t) => !HIDDEN_TEMPLATES.includes(t.id));
    expect(catalogueCount()).toBe(visible.length);
    expect(new Set(Object.keys(photoMap))).toEqual(new Set(TEMPLATES.map((t) => t.id)));
  });

  it('is 301 for the current release', () => {
    expect(catalogueCount()).toBe(301);
  });
});
