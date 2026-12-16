/** Owner decision 3 (billing v1): earlier purchases keep their rights. */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { entitlementsFor, planByProduct, TIER_LIMITS } from '../src/billing';

describe('grandfathering', () => {
  it('Lifetime is Studio forever (no expiry, every Studio feature, unlimited sites)', () => {
    const ent = entitlementsFor({ plan: 'lifetime', source: 'license', updatedAt: '2026-01-01T00:00:00Z' }, new Date('2040-01-01'));
    expect(ent.tier).toBe('studio');
    expect(ent.expired).toBe(false);
    expect(ent.can('admin.whiteLabel') && ent.can('export.next')).toBe(true);
    expect(ent.limits.projects).toBe(Infinity);
  });
  it('Lifetime is off sale but still restorable (store product id and licence keys resolve to it)', () => {
    expect(planByProduct('com.webstudiobaddyy.app.lifetime')?.id).toBe('lifetime');
    const paywall = readFileSync('src/app/Paywall.tsx', 'utf8');
    const groups = paywall.slice(paywall.indexOf('const groups'), paywall.indexOf('];', paywall.indexOf('const groups')));
    expect(groups).not.toContain('lifetime');
  });
  it('an active subscription keeps its tier until it ends, then Free (store product ids unchanged: stores keep the subscriber price)', () => {
    const state = { plan: 'pro_yearly' as const, source: 'revenuecat' as const, expiresAt: '2027-06-01T00:00:00Z', updatedAt: '2026-06-01T00:00:00Z' };
    expect(entitlementsFor(state, new Date('2027-05-31')).tier).toBe('pro');
    expect(entitlementsFor(state, new Date('2027-06-02')).tier).toBe('free');
    expect(planByProduct('com.webstudiobaddyy.app.pro.yearly:yearly')?.id).toBe('pro_yearly');
  });
  it('Free: 2 editable sites, no language limit', () => {
    expect(TIER_LIMITS.free).toEqual({ projects: 2, locales: Infinity });
  });
});
