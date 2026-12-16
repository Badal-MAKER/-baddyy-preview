import { expect, it } from 'vitest';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
import { OWN_DESIGN, PREVIEW_ONLY_TEMPLATES } from '../src/app/own-design';

it('names only templates that exist in the catalogue', () => {
  const ids = new Set(TEMPLATES.map((t) => t.id));
  expect([...OWN_DESIGN].filter((id) => !ids.has(id))).toEqual([]);
  expect([...PREVIEW_ONLY_TEMPLATES].filter((id) => !ids.has(id))).toEqual([]);
  expect([...PREVIEW_ONLY_TEMPLATES].filter((id) => !OWN_DESIGN.has(id))).toEqual([]);
  expect(PREVIEW_ONLY_TEMPLATES.size).toBe(0);
  expect(OWN_DESIGN.size).toBe(0);
});
