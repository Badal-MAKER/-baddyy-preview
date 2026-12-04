/**
 * Direct StoreKit 2 / Google Play Billing adapters (alternative to RevenueCat).
 * They talk to a native Capacitor plugin named "WebstudioBilling" with this contract:
 *   getProducts({ ids }) → { products: [{ id, displayPrice }] }
 *   purchase({ id })     → { status: 'purchased'|'cancelled'|'pending', productId, expiresAt? }
 *   currentEntitlements() / restore() → { purchases: [{ productId, expiresAt?, willRenew?, verified? }] }
 * The plugin must verify each transaction (StoreKit 2 JWS / Play purchase token, ideally on a server) and
 * report verified:false otherwise; on Android it must acknowledge a PURCHASED purchase within 3 days and
 * never report PENDING ones. Unverified purchases grant nothing here.
 * Until that plugin is added to ios/ / android/, `available()` is false and the UI hides the provider.
 * Server-side receipt validation (App Store Server API / Play Developer API) is recommended.
 */
import type { BillingState } from '../entitlements';
import { PLANS, planById, planByProduct, type PlanId } from '../plans';
import { BillingError, type BillingProvider, type PurchaseOutcome, type StoreProduct } from './types';

interface NativePlugin {
  getProducts(o: { ids: string[] }): Promise<{ products: { id: string; displayPrice: string }[] }>;
  purchase(o: { id: string }): Promise<{ status: 'purchased' | 'cancelled' | 'pending'; productId: string; expiresAt?: string; willRenew?: boolean; verified?: boolean }>;
  currentEntitlements(): Promise<{ purchases: NativePurchase[] }>;
  restore(): Promise<{ purchases: NativePurchase[] }>;
}

interface NativePurchase { productId: string; expiresAt?: string; willRenew?: boolean; verified?: boolean }

function plugin(): NativePlugin | undefined {
  const cap = (globalThis as { Capacitor?: { Plugins?: Record<string, unknown> } }).Capacitor;
  return cap?.Plugins?.WebstudioBilling as NativePlugin | undefined;
}

function best(source: BillingState['source'], list: NativePurchase[]): BillingState | null {
  const plans = list.filter((p) => p.verified !== false).map((p) => ({ p, plan: planByProduct(p.productId) })).filter((x) => x.plan);
  plans.sort((a, b) => (b.plan!.tier === 'studio' ? 2 : 1) - (a.plan!.tier === 'studio' ? 2 : 1));
  const top = plans[0];
  return top ? { plan: top.plan!.id, source, expiresAt: top.p.expiresAt, reference: top.p.productId, ...(typeof top.p.willRenew === 'boolean' ? { willRenew: top.p.willRenew } : {}), updatedAt: new Date().toISOString() } : null;
}

class NativeStoreProvider implements BillingProvider {
  constructor(public id: 'appstore' | 'playstore', public label: string, public manageUrl: string, private getPlugin: () => NativePlugin | undefined = plugin) {}
  private p(): NativePlugin {
    const p = this.getPlugin();
    if (!p) throw new BillingError('not_configured', `Native billing plugin "WebstudioBilling" is not installed (${this.label})`);
    return p;
  }
  async available() { return !!this.getPlugin(); }
  async products(): Promise<StoreProduct[]> {
    const ids = PLANS.filter((x) => x.productId).map((x) => x.productId);
    const { products } = await this.p().getProducts({ ids });
    return PLANS.filter((x) => x.productId).map((x) => {
      const sp = products.find((p) => p.id === x.productId);
      return { planId: x.id, productId: x.productId, priceLabel: sp?.displayPrice ?? `$${x.priceUsd.toFixed(2)}`, fromStore: !!sp };
    });
  }
  async purchase(plan: PlanId): Promise<PurchaseOutcome> {
    const id = planById(plan)?.productId;
    if (!id) throw new BillingError('store', 'unknown plan');
    const r = await this.p().purchase({ id });
    if (r.status !== 'purchased') return { status: r.status };
    const state = best(this.id, [{ productId: r.productId, expiresAt: r.expiresAt, willRenew: r.willRenew, verified: r.verified }]);
    return state ? { status: 'purchased', state } : { status: 'pending' };
  }
  async restore() { return best(this.id, (await this.p().restore()).purchases); }
  async refresh() { return best(this.id, (await this.p().currentEntitlements()).purchases); }
}

export const createStoreKitProvider = (getPlugin?: () => NativePlugin | undefined) => new NativeStoreProvider('appstore', 'App Store (StoreKit 2)', 'https://apps.apple.com/account/subscriptions', getPlugin);
export const createPlayBillingProvider = (getPlugin?: () => NativePlugin | undefined) => new NativeStoreProvider('playstore', 'Google Play Billing', 'https://play.google.com/store/account/subscriptions', getPlugin);
export type { NativePlugin };
