/** Part 5: three unique working templates per category; actions named by what they actually do. */
import { describe, expect, it } from 'vitest';
import { RETIRED_TEMPLATES, type Site } from '../src/core';

const CATEGORIES = ['b2b', 'saas', 'ecommerce', 'realestate', 'agency', 'horeca', 'medical', 'landing', 'education', 'media', 'events', 'portfolio', 'linkinbio'] as const;

/** Longest common subsequence ratio of two sequences (1 = identical order and content). */
function similarity(a: string[], b: string[]): number {
  const m = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 0; i < a.length; i++) for (let j = 0; j < b.length; j++) m[i + 1]![j + 1] = a[i] === b[j] ? m[i]![j]! + 1 : Math.max(m[i]![j + 1]!, m[i + 1]![j]!);
  return m[a.length]![b.length]! / Math.max(a.length, b.length, 1);
}
const home = (s: Site) => s.pages[0]!.sections.filter((x) => !x.hidden);

describe('catalogue uniqueness (recolours and text swaps on the same layout count as variants)', () => {
  for (const cat of CATEGORIES) {
    it(`${cat}: at least 3 templates with their own home composition`, () => {
      const list = RETIRED_TEMPLATES.filter((t) => t.category === cat).map((t) => ({ id: t.id, site: t.build() }));
      expect(list.length).toBeGreaterThanOrEqual(3);
      for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
        const [a, b] = [home(list[i]!.site), home(list[j]!.site)];
        const layout = similarity(a.map((x) => `${x.type}:${x.variant}`), b.map((x) => `${x.type}:${x.variant}`));
        const types = similarity(a.map((x) => x.type), b.map((x) => x.type));
        expect(layout, `${list[i]!.id} vs ${list[j]!.id}: same sections with the same layouts`).toBeLessThan(0.5);
        expect(types, `${list[i]!.id} vs ${list[j]!.id}: same section sequence`).toBeLessThan(0.8);
      }
    });
  }
});

/** Every button/link label of a site (EN and RU). */
function labels(site: Site): string[] {
  const out: string[] = [];
  const walk = (v: unknown) => {
    if (Array.isArray(v)) return v.forEach(walk);
    if (!v || typeof v !== 'object') return;
    const o = v as Record<string, unknown>;
    if (typeof o.href === 'string' && o.label && typeof o.label === 'object') out.push(...Object.values(o.label as Record<string, string>));
    Object.values(o).forEach(walk);
  };
  site.pages.forEach((p) => walk(p.sections));
  site.collections.forEach((c) => walk(c.items));
  for (const f of site.forms) out.push(...Object.values(f.submitLabel));
  return out;
}

describe('no payment or instant-booking wording without a payment/booking integration', () => {
  const BAD = /\b(buy|checkout|add to cart|pay now|get tickets|book now)\b|купить|оплатить|в корзину|забронировать/i;
  for (const t of RETIRED_TEMPLATES) {
    it(`${t.id}: buttons say what they do (send a request)`, () => {
      expect(labels(t.build()).filter((l) => BAD.test(l))).toEqual([]);
    });
  }
});
