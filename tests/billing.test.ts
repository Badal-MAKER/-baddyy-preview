import { describe, expect, it } from 'vitest';
import {
  BillingService, entitlementsFor, FREE_STATE, LicenseKeyProvider, PLANS, requiredTier, SandboxProvider, signLicense, TIER_FEATURES, verifyLicense,
  type BillingState, type LicensePayload,
} from '../src/billing';
import { stateFromCustomerInfo } from '../src/billing/providers/revenuecat';
import { createStoreKitProvider } from '../src/billing/providers/native';
import { memoryStore } from '../src/platform/shared';

const keypair = () => crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']) as Promise<CryptoKeyPair>;
const spki = async (k: CryptoKey) => Buffer.from(await crypto.subtle.exportKey('spki', k)).toString('base64');
const payload = (plan: LicensePayload['plan'], expiresAt?: string): LicensePayload => ({ v: 1, id: 'lic_test', plan, issuedAt: new Date().toISOString(), expiresAt, product: 'com.webstudiobaddyy.app' });

describe('plans & entitlements', () => {
  it('defines exactly the six required plans with prices and renewal terms', () => {
    expect(PLANS.map((p) => p.id)).toEqual(['free', 'pro_monthly', 'pro_yearly', 'studio_monthly', 'studio_yearly', 'lifetime']);
    for (const p of PLANS.filter((x) => x.id !== 'free')) { expect(p.priceUsd).toBeGreaterThan(0); expect(p.renewal.ru.length).toBeGreaterThan(20); expect(p.productId).toMatch(/^com\.webstudiobaddyy\.app\./); }
  });
  it('maps every plan to the promised features', () => {
    const e = (plan: BillingState['plan']) => entitlementsFor({ plan, source: 'sandbox', updatedAt: '' });
    // Both editing modes (Simple start and Flexible editing) are free on every plan: no plan sells editing.
    expect(Object.values(TIER_FEATURES).flat().some((f) => String(f).startsWith('mode'))).toBe(false);
    expect(e('free').can('export.html')).toBe(true);
    expect(e('free').limits.projects).toBe(1);
    expect(e('pro_monthly').limits.projects).toBe(7);
    expect(e('pro_monthly').can('export.php')).toBe(true);
    expect(e('pro_yearly').can('export.next')).toBe(false);
    expect(e('studio_monthly').can('admin')).toBe(true);
    expect(e('lifetime').can('export.next')).toBe(true);
    expect([...e('lifetime').features].sort()).toEqual([...TIER_FEATURES.studio].sort());
    expect(requiredTier('qa.autofix')).toBe('pro');
    expect(requiredTier('admin')).toBe('pro');
  });
  it('expired subscriptions fall back to free; lifetime never expires', () => {
    const past = new Date(Date.now() - 1000).toISOString();
    expect(entitlementsFor({ plan: 'studio_yearly', source: 'appstore', expiresAt: past, updatedAt: '' }).tier).toBe('free');
    expect(entitlementsFor({ plan: 'lifetime', source: 'license', expiresAt: past, updatedAt: '' }).tier).toBe('studio');
  });
});

describe('Windows licence keys', () => {
  it('signs and verifies Pro / Studio / Lifetime keys; rejects tampering, foreign keys and expiry', async () => {
    const kp = await keypair();
    const pub = await spki(kp.publicKey);
    for (const plan of ['pro_yearly', 'studio_monthly', 'lifetime'] as const) {
      const key = await signLicense(payload(plan), kp.privateKey);
      const r = await verifyLicense(key, pub);
      expect(r.ok && r.payload.plan).toBe(plan);
    }
    const key = await signLicense(payload('pro_yearly'), kp.privateKey);
    const [h, body, sig] = key.split('.');
    const forged = Buffer.from(JSON.stringify({ ...payload('lifetime') })).toString('base64url');
    expect(await verifyLicense(`${h}.${forged}.${sig}`, pub)).toEqual({ ok: false, reason: 'signature' });
    const other = await keypair();
    expect((await verifyLicense(key, await spki(other.publicKey))).ok).toBe(false);
    expect(await verifyLicense('hello', pub)).toEqual({ ok: false, reason: 'format' });
    const old = await signLicense(payload('pro_monthly', new Date(Date.now() - 1000).toISOString()), kp.privateKey);
    expect(await verifyLicense(old, pub)).toEqual({ ok: false, reason: 'expired' });
    expect(body).toBeTruthy();
  });

  it('activating a key unlocks features instantly and survives refresh() (regression)', async () => {
    const kp = await keypair();
    const pub = await spki(kp.publicKey);
    const kv = memoryStore();
    const provider = new LicenseKeyProvider('https://x', () => kv.get('license-key'), pub);
    const svc = new BillingService(provider, { load: () => kv.get('billing'), save: (v) => kv.set('billing', v) });
    await svc.init();
    const seen: string[] = [];
    svc.subscribe((e) => seen.push(e.tier));
    expect(svc.entitlements.can('admin')).toBe(false);
    await svc.activateLicense(await signLicense(payload('studio_yearly', new Date(Date.now() + 864e5).toISOString()), kp.privateKey), (k) => kv.set('license-key', k));
    expect(svc.entitlements.can('admin')).toBe(true);
    expect(seen).toEqual(['studio']);
    await svc.refresh();
    expect(svc.entitlements.tier).toBe('studio');
    // App restart: cached state + stored key
    const svc2 = new BillingService(new LicenseKeyProvider('https://x', () => kv.get('license-key'), pub), { load: () => kv.get('billing'), save: (v) => kv.set('billing', v) });
    await svc2.init();
    await svc2.refresh();
    expect(svc2.entitlements.can('export.next')).toBe(true);
    await expect(svc.activateLicense('WSB1.bad.key', async () => undefined)).rejects.toThrow();
  });
});

describe('store purchases', () => {
  it('sandbox purchase → instant unlock; restore finds it; plan switcher can expire', async () => {
    const sb = new SandboxProvider();
    const kv = memoryStore();
    const svc = new BillingService(sb, { load: () => kv.get('b'), save: (v) => kv.set('b', v) });
    await svc.init();
    expect((await svc.purchase('pro_monthly')).status).toBe('purchased');
    expect(svc.entitlements.can('qa.autofix')).toBe(true);
    expect(svc.entitlements.can('export.next')).toBe(false);
    expect(await svc.restore()).toBe(true);
    await svc.forceState(sb.set('studio_yearly', true));
    expect(svc.entitlements.tier).toBe('free');
  });
  it('maps RevenueCat customer info (highest tier wins)', () => {
    const s = stateFromCustomerInfo({ entitlements: { active: {
      pro: { identifier: 'pro', productIdentifier: 'com.webstudiobaddyy.app.pro.yearly', expirationDate: '2030-01-01T00:00:00Z' },
      studio: { identifier: 'studio', productIdentifier: 'com.webstudiobaddyy.app.lifetime', expirationDate: null },
    } } });
    expect(s?.plan).toBe('lifetime');
    expect(stateFromCustomerInfo({ entitlements: { active: {} } })).toBeNull();
  });
  it('native StoreKit adapter: unavailable without plugin, works with one', async () => {
    expect(await createStoreKitProvider(() => undefined).available()).toBe(false);
    const p = createStoreKitProvider(() => ({
      getProducts: async () => ({ products: [{ id: 'com.webstudiobaddyy.app.pro.monthly', displayPrice: '9,99 €' }] }),
      purchase: async ({ id }) => ({ status: 'purchased', productId: id, expiresAt: '2030-01-01T00:00:00Z' }),
      currentEntitlements: async () => ({ purchases: [] }),
      restore: async () => ({ purchases: [{ productId: 'com.webstudiobaddyy.app.studio.yearly' }] }),
    }));
    expect((await p.products()).find((x) => x.planId === 'pro_monthly')?.priceLabel).toBe('9,99 €');
    expect(await p.purchase('pro_monthly')).toMatchObject({ status: 'purchased', state: { plan: 'pro_monthly' } });
    expect((await p.restore())?.plan).toBe('studio_yearly');
  });
  it('a corrupted cache never crashes and means free', async () => {
    const svc = new BillingService(new SandboxProvider(), { load: async () => '{not json', save: async () => undefined });
    expect((await svc.init()).tier).toBe('free');
    expect(FREE_STATE.plan).toBe('free');
  });
});

describe('entitlement integrity (audit F-BILL-1/3/5 regressions)', () => {
  it('an edited cache cannot grant a plan; it is re-derived from providers', async () => {
    const kv = memoryStore();
    await kv.set('billing', JSON.stringify({ plan: 'lifetime', source: 'none', updatedAt: '' }));
    const svc = new BillingService(new LicenseKeyProvider('https://x', () => kv.get('license-key')), { load: () => kv.get('billing'), save: (v) => kv.set('billing', v) });
    await svc.init();
    await svc.refresh();
    expect(svc.entitlements.tier).toBe('free');
    await kv.set('billing', JSON.stringify({ plan: 'studio_yearly', source: 'license', updatedAt: '' })); // no key stored
    const svc2 = new BillingService(new LicenseKeyProvider('https://x', () => kv.get('license-key')), { load: () => kv.get('billing'), save: (v) => kv.set('billing', v) });
    await svc2.init(); await svc2.refresh();
    expect(svc2.entitlements.tier).toBe('free');
  });
  it('a refunded purchase is removed when the store stops reporting it; offline keeps the cache', async () => {
    let active: { productId: string }[] = [{ productId: 'com.webstudiobaddyy.app.lifetime' }];
    let online = true;
    const plugin = {
      getProducts: async () => ({ products: [] }),
      purchase: async () => ({ status: 'cancelled' as const, productId: '' }),
      currentEntitlements: async () => { if (!online) throw new Error('offline'); return { purchases: active }; },
      restore: async () => ({ purchases: active }),
    };
    const kv = memoryStore();
    const svc = new BillingService(createStoreKitProvider(() => plugin), { load: () => kv.get('b'), save: (v) => kv.set('b', v) });
    await svc.init(); await svc.refresh();
    expect(svc.entitlements.plan).toBe('lifetime');
    online = false; await svc.refresh();
    expect(svc.entitlements.plan).toBe('lifetime'); // offline start keeps the cached purchase
    online = true; active = []; await svc.refresh();
    expect(svc.entitlements.tier).toBe('free'); // refund reflected
  });
  it('Google Play base-plan product ids map to the right plan', () => {
    expect(stateFromCustomerInfo({ entitlements: { active: { pro: { identifier: 'pro', productIdentifier: 'com.webstudiobaddyy.app.pro.yearly:yearly-autorenew', expirationDate: '2030-01-01T00:00:00Z' } } } })?.plan).toBe('pro_yearly');
  });
});
