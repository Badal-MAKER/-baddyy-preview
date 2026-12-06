/**
 * Every declared paid channel, two scenarios each (LOCAL TEST ADAPTERS — fake store SDK / plugin, real
 * BillingService, providers and export gate):
 *   (a) after a confirmed purchase access is granted, and on a fresh install it is restored WITHOUT paying again;
 *   (b) without a confirmed right the paid operation (PHP export) is refused.
 * Real store sandboxes and devices are not covered here (see docs/FINAL_REPORT.md §2a).
 */
import { describe, expect, it } from 'vitest';
import { BillingService, entitlementsFor, LicenseKeyProvider, signLicense, type LicensePayload } from '../src/billing';
import { RevenueCatProvider } from '../src/billing/providers/revenuecat';
import { createPlayBillingProvider, createStoreKitProvider, type NativePlugin } from '../src/billing/providers/native';
import { memoryStore } from '../src/platform/shared';
import { exportOptionsFor, FeatureLockedError } from '../src/app/gates';
import { templateById } from '../src/core';

const site = templateById('b2b-commodities')!.build({ locales: ['en'] });
/** The paid operation itself: an export the plan must allow (throws FeatureLockedError otherwise). */
const phpExport = (svc: BillingService) => { try { exportOptionsFor(site, entitlementsFor(svc.billingState), 'php'); return 'done'; } catch (e) { if (e instanceof FeatureLockedError) return 'refused'; throw e; } };
const service = (p: ConstructorParameters<typeof BillingService>[0], kv = memoryStore(), extra: ConstructorParameters<typeof BillingService>[2] = []) =>
  new BillingService(p, { load: () => kv.get('b'), save: (v) => kv.set('b', v) }, extra);

// ---------------------------------------------------------------- RevenueCat (StoreKit 2 / Play Billing)
function fakeRc(productId: string) {
  const st = { owned: null as null | { verification: string; lifetime: boolean }, purchases: 0, outcome: 'ok' as 'ok' | 'pending' | 'cancel' | 'unverified' };
  const info = () => ({ entitlements: { active: st.owned ? { studio: { identifier: 'studio', productIdentifier: productId, expirationDate: st.owned.lifetime ? null : new Date(Date.now() + 30 * 864e5).toISOString(), isActive: true, willRenew: !st.owned.lifetime, verification: st.owned.verification } } : {}, verification: 'VERIFIED' } });
  const sdk = {
    configure: async () => undefined,
    getOfferings: async () => ({ current: { availablePackages: [{ product: { identifier: productId, priceString: '$1' } }] } }),
    purchasePackage: async () => {
      st.purchases++;
      if (st.outcome === 'cancel') throw Object.assign(new Error('cancelled'), { userCancelled: true });
      if (st.outcome === 'ok' || st.outcome === 'unverified') st.owned = { verification: st.outcome === 'ok' ? 'VERIFIED' : 'FAILED', lifetime: productId.endsWith('lifetime') };
      return { customerInfo: info() };
    },
    getCustomerInfo: async () => ({ customerInfo: info() }),
    restorePurchases: async () => ({ customerInfo: info() }),
  };
  return { st, provider: (os: 'ios' | 'android') => new RevenueCatProvider('public_sdk_key_test', os, async () => sdk as never) };
}

const RC_CHANNELS = [
  { name: 'App Store via RevenueCat (iOS) — Studio subscription', os: 'ios' as const, product: 'com.webstudiobaddyy.app.studio.monthly', plan: 'studio_monthly' as const },
  { name: 'Google Play via RevenueCat (Android) — Studio subscription, base plan id', os: 'android' as const, product: 'com.webstudiobaddyy.app.studio.monthly:monthly-autorenew', plan: 'studio_monthly' as const },
  { name: 'App Store via RevenueCat (iOS) — Lifetime one-time purchase', os: 'ios' as const, product: 'com.webstudiobaddyy.app.lifetime', plan: 'lifetime' as const },
  { name: 'Google Play via RevenueCat (Android) — Lifetime one-time purchase', os: 'android' as const, product: 'com.webstudiobaddyy.app.lifetime', plan: 'lifetime' as const },
];

for (const ch of RC_CHANNELS) {
  describe(ch.name, () => {
    it('(a) confirmed purchase → paid export runs; fresh install → Restore Purchases brings it back, no second payment', async () => {
      const rc = fakeRc(ch.product);
      const a = service(rc.provider(ch.os));
      await a.init(); await a.refresh();
      if (ch.plan === 'lifetime') {
        await expect(a.purchase(ch.plan)).rejects.toThrow('unavailable');
        rc.st.owned = { verification: 'VERIFIED', lifetime: true };
        expect(await a.restore()).toBe(true);
      } else {
        expect((await a.purchase(ch.plan)).status).toBe('purchased');
      }
      expect(phpExport(a)).toBe('done');
      const fresh = service(rc.provider(ch.os)); // new device / reinstall: empty storage
      await fresh.init(); await fresh.refresh();
      expect(await fresh.restore()).toBe(true);
      expect(fresh.entitlements.plan).toBe(ch.plan);
      expect(phpExport(fresh)).toBe('done');
      expect(rc.st.purchases).toBe(ch.plan === 'lifetime' ? 0 : 1);
    });
    it('(b) no confirmed right (nothing bought / pending / cancelled / signature check FAILED) → paid export refused', async () => {
      for (const outcome of [null, 'pending', 'cancel', 'unverified'] as const) {
        const rc = fakeRc(ch.product);
        const svc = service(rc.provider(ch.os));
        await svc.init(); await svc.refresh();
        if (outcome) { rc.st.outcome = outcome; await svc.purchase(ch.plan).catch(() => undefined); await svc.refresh(); await svc.restore().catch(() => false); }
        expect(phpExport(svc), String(outcome)).toBe('refused');
      }
    });
  });
}

// ---------------------------------------------------------------- direct native adapters (plugin "WebstudioBilling")
function fakePlugin(productId: string) {
  const st = { owned: [] as { productId: string; verified: boolean }[], purchases: 0, outcome: 'purchased' as 'purchased' | 'pending' | 'cancelled' | 'unverified' };
  const plugin: NativePlugin = {
    getProducts: async () => ({ products: [{ id: productId, displayPrice: '$1' }] }),
    purchase: async ({ id }) => {
      st.purchases++;
      if (st.outcome === 'pending' || st.outcome === 'cancelled') return { status: st.outcome, productId: id };
      const verified = st.outcome === 'purchased';
      st.owned = [{ productId: id, verified }];
      return { status: 'purchased', productId: id, verified };
    },
    currentEntitlements: async () => ({ purchases: st.owned }),
    restore: async () => ({ purchases: st.owned }),
  };
  return { st, plugin };
}
const NATIVE = [
  { name: 'App Store — direct StoreKit 2 adapter (declared alternative; plugin not installed in the app)', make: createStoreKitProvider },
  { name: 'Google Play — direct Play Billing adapter (declared alternative; plugin not installed in the app)', make: createPlayBillingProvider },
];
for (const ch of NATIVE) {
  describe(ch.name, () => {
    it('(a) verified purchase → paid export runs; fresh install restores it without a second purchase', async () => {
      const f = fakePlugin('com.webstudiobaddyy.app.studio.yearly');
      const a = service(ch.make(() => f.plugin));
      await a.init(); await a.refresh();
      expect((await a.purchase('studio_yearly')).status).toBe('purchased');
      expect(phpExport(a)).toBe('done');
      const fresh = service(ch.make(() => f.plugin));
      await fresh.init(); await fresh.refresh();
      expect(await fresh.restore()).toBe(true);
      expect(phpExport(fresh)).toBe('done');
      expect(f.st.purchases).toBe(1);
    });
    it('(b) pending / cancelled / unverified purchase, or no plugin at all → paid export refused', async () => {
      for (const outcome of ['pending', 'cancelled', 'unverified'] as const) {
        const f = fakePlugin('com.webstudiobaddyy.app.studio.yearly');
        f.st.outcome = outcome;
        const svc = service(ch.make(() => f.plugin));
        await svc.init(); await svc.refresh();
        await svc.purchase('studio_yearly');
        await svc.refresh();
        expect(phpExport(svc), outcome).toBe('refused');
      }
      const none = service(ch.make(() => undefined));
      await none.init(); await none.refresh();
      expect(phpExport(none)).toBe('refused');
    });
  });
}

// ---------------------------------------------------------------- licence keys (Windows / Web)
const pair = () => crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']) as Promise<CryptoKeyPair>;
const spki = async (k: CryptoKey) => Buffer.from(await crypto.subtle.exportKey('spki', k)).toString('base64');
const payload = (plan: LicensePayload['plan'], days?: number): LicensePayload => ({ v: 1, id: 'lic_t', plan, issuedAt: new Date().toISOString(), ...(days !== undefined ? { expiresAt: new Date(Date.now() + days * 864e5).toISOString() } : {}), product: 'com.webstudiobaddyy.app' });
const KEY_CHANNELS = [
  { name: 'Licence key, Windows / Web — Studio key for a term (paid on the website)', plan: 'studio_monthly' as const, days: 30 },
  { name: 'Licence key, Windows / Web — Lifetime (perpetual key)', plan: 'lifetime' as const, days: undefined },
];
for (const ch of KEY_CHANNELS) {
  describe(ch.name, () => {
    it('(a) a valid key unlocks the paid export (offline check); after a restart / reinstall the same key restores it — nothing is paid again', async () => {
      const k = await pair();
      const pub = await spki(k.publicKey);
      const key = await signLicense(payload(ch.plan, ch.days), k.privateKey);
      const kv = memoryStore();
      const svc = service(new LicenseKeyProvider('', () => kv.get('license-key'), pub), kv);
      await svc.init(); await svc.refresh();
      await svc.activateLicense(key, (v) => kv.set('license-key', v));
      expect(phpExport(svc)).toBe('done');
      const restarted = service(new LicenseKeyProvider('', () => kv.get('license-key'), pub), kv); // app restart: key stored
      await restarted.init(); await restarted.refresh();
      expect(phpExport(restarted)).toBe('done');
      const kv2 = memoryStore(); // reinstall: the user enters the same key again
      const reinstalled = service(new LicenseKeyProvider('', () => kv2.get('license-key'), pub), kv2);
      await reinstalled.init();
      await reinstalled.activateLicense(key, (v) => kv2.set('license-key', v));
      expect(phpExport(reinstalled)).toBe('done');
    });
    it('(b) no key, a forged / foreign / expired key → refused, paid export stays locked', async () => {
      const k = await pair();
      const other = await pair();
      const pub = await spki(k.publicKey);
      const kv = memoryStore();
      const svc = service(new LicenseKeyProvider('', () => kv.get('license-key'), pub), kv);
      await svc.init(); await svc.refresh();
      expect(phpExport(svc)).toBe('refused');
      const forged = (await signLicense(payload(ch.plan, ch.days), k.privateKey)).replace(/\.([^.]+)$/, '.AAAA');
      const foreign = await signLicense(payload(ch.plan, ch.days), other.privateKey);
      const expired = await signLicense(payload(ch.plan, -1), k.privateKey);
      for (const bad of [forged, foreign, expired]) await expect(svc.activateLicense(bad, (v) => kv.set('license-key', v))).rejects.toThrow();
      expect(phpExport(svc)).toBe('refused');
    });
  });
}
