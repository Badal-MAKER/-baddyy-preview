// Stage 7.1 — the CLS session-window arithmetic of scripts/benchmark-smoke.mjs.
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain ESM helper without type declarations
import { cls } from '../scripts/lib/vitals.mjs';

describe('CLS session windows', () => {
  it('is 0 without shifts and the sum of shifts within one window', () => {
    expect(cls([])).toBe(0);
    expect(cls([[100, 0.05], [600, 0.03], [1500, 0.02]])).toBeCloseTo(0.1);
  });
  it('a gap over 1 s starts a new window; the largest window counts', () => {
    expect(cls([[0, 0.05], [500, 0.05], [2000, 0.02], [2600, 0.02]])).toBeCloseTo(0.1);
    expect(cls([[0, 0.01], [3000, 0.2], [3500, 0.05]])).toBeCloseTo(0.25);
  });
  it('a window is at most 5 s long even without gaps', () => {
    const steady = Array.from({ length: 12 }, (_, i) => [i * 900, 0.01]);
    expect(cls(steady)).toBeCloseTo(0.06);
  });
});
