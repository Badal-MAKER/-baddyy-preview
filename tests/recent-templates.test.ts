import { describe, expect, it } from 'vitest';
import { prioritizeRecentTemplates } from '../src/catalogue/recent-templates';

describe('recent releases stay first in their own categories', () => {
 it('preserves every template object and the relative order of older releases', () => {
  const items = [
   { id: 'old-shop-1', category: 'ecommerce' },
   { id: 'old-property', category: 'realestate' },
   { id: 'aether-peak', category: 'ecommerce' },
   { id: 'vibe-cart', category: 'ecommerce' },
   { id: 'neo-labs', category: 'ecommerce' },
   { id: 'old-shop-2', category: 'ecommerce' },
   { id: 'solaris-riviera', category: 'realestate' },
   { id: 'botanical-alchemy', category: 'ecommerce' },
   { id: 'aura-skyline', category: 'realestate' },
  ];
  const before = [...items];
  prioritizeRecentTemplates(items);
  expect(items.filter(item => item.category === 'ecommerce').map(item => item.id))
   .toEqual(['botanical-alchemy', 'neo-labs', 'vibe-cart', 'aether-peak', 'old-shop-1', 'old-shop-2']);
  expect(items.filter(item => item.category === 'realestate').map(item => item.id))
   .toEqual(['aura-skyline', 'solaris-riviera', 'old-property']);
  expect(new Set(items)).toEqual(new Set(before));
  const ordered = [...items];
  prioritizeRecentTemplates(items);
  expect(items).toEqual(ordered);
 });
 it('ignores not-yet-published IDs instead of creating extra templates', () => {
  const items = [{ id: 'existing', category: 'ecommerce' }];
  expect(prioritizeRecentTemplates(items)).toEqual([{ id: 'existing', category: 'ecommerce' }]);
 });
});
