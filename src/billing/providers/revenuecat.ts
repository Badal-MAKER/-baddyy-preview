/**
 * RevenueCat (StoreKit 2 on iOS, Google Play Billing on Android) via @revenuecat/purchases-capacitor.
 * Entitlement identifiers configured in the RevenueCat dashboard: "pro" and "studio".
 */
import type { BillingState } from '../entitlements';
import { baseProductId, PLANS, planById, planByProduct, type PlanId } from '../plans';
import { BillingError, type BillingProvider, type PurchaseOutcome, type StoreProduct } from './types';

import type { Purchases } from '@revenuecat/purchases-capacitor';

type RC = typeof Purchases;
interface EntitlementLike { productIdentifier: string; expirationDate: string | null; identifier: string; isActive?: boolean; willRenew?: boolean; isSandbox?: boolean; verification?: string }
interface CustomerInfoLike { entitlements: { active: Record<string, EntitlementLike>; verification?: string } }

/**
 * Entitlements come from RevenueCat, which validates every store receipt on its server (trusted service);
 * with entitlement verification on, a response that fails the signature check (FAILED) grants nothing.
 * Pending, cancelled and unverified purchases have no active entitlement here, so they never unlock.
 */
export function stateFromCustomerInfo(info: CustomerInfoLike, source: BillingState['source'] = 'revenuecat'): BillingState | null {
  if (info.entitlements.verification === 'FAILED') return null;
  const active = Object.values(info.entitlements.active).filter((e) => e.isActive !== false && e.verification !== 'FAILED');
  if (!active.length) return null;
  const ranked = active
    .map((e) => ({ e, plan: planByProduct(e.productIdentifier) ?? (e.identifier === 'studio' ? planById('studio_monthly') : planById('pro_monthly')) }))
    .filter((x) => x.plan)
    .sort((a, b) => (b.plan!.tier === 'studio' ? 1 : 0) - (a.plan!.tier === 'studio' ? 1 : 0) || (b.plan!.id === 'lifetime' ? 1 : 0) - (a.plan!.id === 'lifetime' ? 1 : 0));
  const top = ranked[0];
  if (!top) return null;
  return {
    plan: top.plan!.id, source, expiresAt: top.e.expirationDate ?? undefined, reference: top.e.productIdentifier,
    ...(top.plan!.period !== 'lifetime' && typeof top.e.willRenew === 'boolean' ? { willRenew: top.e.willRenew } : {}),
    ...(top.e.isSandbox ? { storeSandbox: true } : {}),
    updatedAt: new Date().toISOString(),
  };
}

export class RevenueCatProvider implements BillingProvider {
  id = 'revenuecat' as const;
  label = 'App Store / Google Play';
  manageUrl: string;
  private rc: RC | null = null;
  private configured = false;

  constructor(private apiKey: string, public readonly platform: 'ios' | 'android', loader?: () => Promise<RC>, private identity?: () => Promise<string>, private authoritative?: () => Promise<BillingState | null>) {
    this.manageUrl = platform === 'ios' ? 'https://apps.apple.com/account/subscriptions' : 'https://play.google.com/store/account/subscriptions';
    this.loader = loader ?? (async () => (await import('@revenuecat/purchases-capacitor')).Purchases);
  }
  private loader: () => Promise<RC>;

  private async sdk(): Promise<RC> {
    if (!this.apiKey) throw new BillingError('not_configured', 'RevenueCat API key is not set (VITE_RC_IOS_KEY / VITE_RC_ANDROID_KEY)');
    if (!this.rc) this.rc = await this.loader();
    // INFORMATIONAL: RevenueCat signs its responses; a failed check is reported (and ignored above) instead of granting.
    if (!this.configured) { await this.rc.configure({ apiKey: this.apiKey, ...(this.identity ? {appUserID:await this.identity()} : {}), entitlementVerificationMode: 'INFORMATIONAL' as never }); this.configured = true; }
    return this.rc;
  }

  async available(): Promise<boolean> {
    try { await this.sdk(); return true; } catch { return false; }
  }

  async products(): Promise<StoreProduct[]> {
    const rc = await this.sdk();
    const offerings = await rc.getOfferings();
    const pkgs = offerings.current?.availablePackages ?? [];
    return PLANS.filter((p) => p.productId).map((p) => {
      const pkg = pkgs.find((x) => baseProductId(x.product.identifier) === p.productId);
      return { planId: p.id, productId: p.productId, priceLabel: pkg ? pkg.product.priceString : `$${p.priceUsd.toFixed(2)}`, fromStore: !!pkg };
    });
  }

  async purchase(plan: PlanId): Promise<PurchaseOutcome> {
    const rc = await this.sdk();
    const p = planById(plan);
    const offerings = await rc.getOfferings();
    const pkg = offerings.current?.availablePackages.find((x) => baseProductId(x.product.identifier) === p?.productId);
    if (!pkg) throw new BillingError('store', `Product ${p?.productId} is not available in the current offering`);
    try {
      const res = await rc.purchasePackage({ aPackage: pkg });
      const state = this.authoritative ? await this.authoritative() : stateFromCustomerInfo(res.customerInfo as unknown as CustomerInfoLike);
      return state ? { status: 'purchased', state } : { status: 'pending' };
    } catch (e) {
      if ((e as { userCancelled?: boolean }).userCancelled) return { status: 'cancelled' };
      throw new BillingError('store', (e as Error).message);
    }
  }

  async restore(): Promise<BillingState | null> {
    const rc = await this.sdk();
    const { customerInfo } = await rc.restorePurchases();
    return this.authoritative ? this.authoritative() : stateFromCustomerInfo(customerInfo as unknown as CustomerInfoLike);
  }

  async refresh(): Promise<BillingState | null> {
    const rc = await this.sdk();
    const { customerInfo } = await rc.getCustomerInfo();
    return this.authoritative ? this.authoritative() : stateFromCustomerInfo(customerInfo as unknown as CustomerInfoLike);
  }
}
