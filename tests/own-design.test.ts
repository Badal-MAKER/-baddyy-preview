import { expect, it } from 'vitest';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
import { OWN_DESIGN } from '../src/app/own-design';

it('names only templates that exist in the catalogue', () => {
  const ids = new Set(TEMPLATES.map((t) => t.id));
  expect([...OWN_DESIGN].filter((id) => !ids.has(id))).toEqual([]);
});
