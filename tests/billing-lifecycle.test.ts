/**
 * Part 6.2 — subscription lifecycle on the TEST ADAPTER: a fake RevenueCat SDK behind the real
 * RevenueCatProvider + BillingService + export gates. (Store sandbox purchases need App Store / Play
 * test accounts and devices — reported separately in the worklog.)
 */
import { describe, expect, it } from 'vitest';
import { BillingService, entitlementsFor, planStatus, type BillingState } from '../src/billing';
import { RevenueCatProvider } from '../src/billing/providers/revenuecat';
import { memoryStore } from '../src/platform/shared';
import { exportOptionsFor, FeatureLockedError } from '../src/app/gates';
import { templateById } from '../src/core';

const PRO_M = 'com.webstudiobaddyy.app.pro.monthly';
const DAY = 864e5;

/** Fake RevenueCat backend: one customer, a clock, store outcomes per purchase. */
function fakeRc() {
  const st = {
    now: Date.now(),
    online: true,
    outcome: 'ok' as 'ok' | 'pending' | 'cancel' | 'error' | 'unverified' | 'network-after-charge',
    ent: null as null | { productIdentifier: string; expiresMs: number; willRenew: boolean; verification: string },
    purchases: 0,
    configured: null as null | Record<string, unknown>,
  };
  const info = () => {
    const e = st.ent && st.ent.expiresMs > st.now ? st.ent : null;
    return { entitlements: { active: e ? { pro: { identifier: 'pro', productIdentifier: e.productIdentifier, expirationDate: new Date(e.expiresMs).toISOString(), isActive: true, willRenew: e.willRenew, isSandbox: true, verification: e.verification } } : {}, verification: 'VERIFIED' } };
  };
  const net = () => { if (!st.online) throw new Error('network'); };
  const sdk = {
    configure: async (o: Record<string, unknown>) => { st.configured = o; },
    getOfferings: async () => { net(); return { current: { availablePackages: [{ product: { identifier: PRO_M, priceString: '9,99 €' } }] } }; },
    purchasePackage: async () => {
      net();
      st.purchases++;
      switch (st.outcome) {
        case 'cancel': throw Object.assign(new Error('cancelled'), { userCancelled: true });
        case 'error': throw new Error('STORE_PROBLEM');
        case 'pending': return { customerInfo: info() }; // Ask to Buy / slow card: no entitlement yet
        case 'unverified': st.ent = { productIdentifier: PRO_M, expiresMs: st.now + 30 * DAY, willRenew: true, verification: 'FAILED' }; return { customerInfo: info() };
        case 'network-after-charge': st.ent = { productIdentifier: PRO_M, expiresMs: st.now + 30 * DAY, willRenew: true, verification: 'VERIFIED' }; throw new Error('NETWORK_ERROR'); // charged, answer lost
        default: st.ent = { productIdentifier: PRO_M, expiresMs: st.now + 30 * DAY, willRenew: true, verification: 'VERIFIED' }; return { customerInfo: info() };
      }
    },
    getCustomerInfo: async () => { net(); return { customerInfo: info() }; },
    restorePurchases: async () => { net(); return { customerInfo: info() }; },
  };
  return { st, sdk };
}

function setup(rc = fakeRc(), kv = memoryStore()) {
  const provider = new RevenueCatProvider('appl_test_public_key', 'ios', async () => rc.sdk as never);
  const svc = new BillingService(provider, { load: () => kv.get('billing'), save: (v) => kv.set('billing', v) });
  return { rc, kv, svc };
}
const site = templateById('b2b-commodities')!.build({ locales: ['en'] });
const canPhp = (svc: BillingService, now = new Date()) => { try { exportOptionsFor(site, entitlementsFor(svc.billingState, now), 'php'); return true; } catch (e) { if (e instanceof FeatureLockedError) return false; throw e; } };

describe('test adapter: purchase outcomes', () => {
  it('confirmed purchase → Pro, the paid export runs; RevenueCat is configured with entitlement verification', async () => {
    const { rc, svc } = setup();
    await svc.init();
    expect(canPhp(svc)).toBe(false);
    expect((await svc.purchase('pro_monthly')).status).toBe('purchased');
    expect(svc.entitlements.tier).toBe('pro');
    expect(canPhp(svc)).toBe(true);
    expect(rc.st.configured).toMatchObject({ entitlementVerificationMode: 'INFORMATIONAL' });
    expect(svc.billingState.storeSandbox).toBe(true);
  });
  for (const [outcome, status] of [['pending', 'pending'], ['cancel', 'cancelled']] as const) {
    it(`${outcome} purchase → no access`, async () => {
      const { rc, svc } = setup();
      rc.st.outcome = outcome;
      await svc.init();
      expect((await svc.purchase('pro_monthly')).status).toBe(status);
      expect(svc.entitlements.tier).toBe('free');
      expect(canPhp(svc)).toBe(false);
    });
  }
  it('store error → error shown, no access', async () => {
    const { rc, svc } = setup();
    rc.st.outcome = 'error';
    await svc.init();
    await expect(svc.purchase('pro_monthly')).rejects.toThrow(/STORE_PROBLEM/);
    expect(svc.entitlements.tier).toBe('free');
  });
  it('unverified result (signature check FAILED) → no access, also on refresh and restore', async () => {
    const { rc, svc } = setup();
    rc.st.outcome = 'unverified';
    await svc.init();
    expect((await svc.purchase('pro_monthly')).status).toBe('pending');
    await svc.refresh();
    expect(await svc.restore()).toBe(false);
    expect(svc.entitlements.tier).toBe('free');
  });
});

describe('test adapter: connectivity, restart, restore', () => {
  it('network lost after the store charged → no access yet; once online the status is reconciled without a second purchase', async () => {
    const { rc, svc } = setup();
    rc.st.outcome = 'network-after-charge';
    await svc.init();
    await svc.refresh(); // let the start-up reconciliation finish first
    await expect(svc.purchase('pro_monthly')).rejects.toThrow();
    expect(svc.entitlements.tier).toBe('free');
    await svc.refresh(); // app comes back / network restored
    expect(svc.entitlements.tier).toBe('pro');
    expect(rc.st.purchases).toBe(1);
  });
  it('restart: cached Pro alone cannot unlock offline; reconciled with the store when online', async () => {
    const rc = fakeRc();
    const kv = memoryStore();
    const a = setup(rc, kv);
    await a.svc.init();
    await a.svc.purchase('pro_monthly');
    rc.st.online = false;
    const b = setup(rc, kv); // app restarted without network
    await b.svc.init();
    await b.svc.refresh();
    expect(b.svc.entitlements.tier).toBe('free');
    rc.st.online = true;
    await b.svc.refresh();
    expect(b.svc.entitlements.tier).toBe('pro');
    expect(rc.st.purchases).toBe(1);
  });
  it('restore on a fresh install (empty storage) brings the purchase back', async () => {
    const rc = fakeRc();
    await setup(rc).svc.purchase('pro_monthly');
    const fresh = setup(rc, memoryStore());
    await fresh.svc.init();
    expect(fresh.svc.entitlements.tier).toBe('pro');
    expect(await fresh.svc.restore()).toBe(true);
    expect(fresh.svc.entitlements.tier).toBe('pro');
  });
});

describe('test adapter: auto-renew off, expiry, refund', () => {
  it('auto-renew off keeps Pro until the provider expiry date with the required message; then Free, projects kept', async () => {
    const { rc, svc } = setup();
    await svc.init();
    await svc.purchase('pro_monthly');
    rc.st.ent!.willRenew = false; // user switched auto-renew off in the store
    await svc.refresh();
    const ent = svc.entitlements;
    expect(ent.tier).toBe('pro');
    expect(ent.willRenew).toBe(false);
    expect(planStatus(ent, 'ru')).toMatch(/^Pro активен до .+\. Автопродление отключено\.$/);
    expect(planStatus(ent, 'en')).toMatch(/^Pro is active until .+\. Auto-renew is off\.$/);
    // One minute before the provider's expiry: still Pro.
    const expires = new Date(ent.expiresAt!).getTime();
    expect(canPhp(svc, new Date(expires - 60_000))).toBe(true);
    // Period over, no renewal: no new charge (no purchase call), Free applies even before the next refresh.
    rc.st.now = expires + 1000;
    expect(entitlementsFor(svc.billingState, new Date(rc.st.now)).tier).toBe('free');
    await svc.refresh();
    expect(svc.entitlements.tier).toBe('free');
    expect(rc.st.purchases).toBe(1);
    expect(canPhp(svc)).toBe(false);
    // Free still exports HTML of the existing project.
    expect(() => exportOptionsFor(site, svc.entitlements, 'html')).not.toThrow();
  });
  it('refund / revoked by the store → Free on the next refresh', async () => {
    const { rc, svc } = setup();
    await svc.init();
    await svc.purchase('pro_monthly');
    rc.st.ent = null; // refunded
    await svc.refresh();
    expect(svc.entitlements.tier).toBe('free');
  });
  it('status lines for lifetime, keys and renewing subscriptions', () => {
    const mk = (s: Partial<BillingState>) => entitlementsFor({ plan: 'pro_monthly', source: 'revenuecat', updatedAt: '', ...s } as BillingState);
    expect(planStatus(mk({ plan: 'lifetime' }), 'en')).toBe('Studio for life (one-time purchase)');
    expect(planStatus(mk({ source: 'license', expiresAt: '2099-01-01T00:00:00Z' }), 'en')).toMatch(/The key does not renew automatically/);
    expect(planStatus(mk({ expiresAt: '2099-01-01T00:00:00Z', willRenew: true }), 'en')).toMatch(/renews on/);
    expect(planStatus(mk({ expiresAt: '2000-01-01T00:00:00Z' }), 'ru')).toMatch(/Подписка закончилась/);
  });
});
