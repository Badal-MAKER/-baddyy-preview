/** Windows: offline licence keys (sold on the website, e.g. via Paddle / Lemon Squeezy / Stripe). */
import type { BillingState } from '../entitlements';
import { verifyLicense } from '../license';
import type { PlanId } from '../plans';
import { BillingError, type BillingProvider, type PurchaseOutcome, type StoreProduct } from './types';
import { PLANS } from '../plans';

export class LicenseKeyProvider implements BillingProvider {
  id = 'license' as const;
  label = 'Licence key (Windows)';
  /** `load` reads the stored key each time, so refresh() always sees a freshly activated key. */
  constructor(public manageUrl = '', private load: () => string | null | Promise<string | null> = () => null, private publicKey?: string) {}

  async available() { return true; }
  async products(): Promise<StoreProduct[]> {
    return PLANS.filter((p) => p.productId).map((p) => ({ planId: p.id, productId: p.productId, priceLabel: `$${p.priceUsd.toFixed(2)}`, fromStore: false }));
  }
  /** Keys are bought on the website; purchase() opens the store page in the app (see UI). */
  async purchase(_plan: PlanId): Promise<PurchaseOutcome> {
    return { status: 'pending' };
  }
  async activate(key: string): Promise<BillingState> {
    const r = await verifyLicense(key, this.publicKey);
    if (!r.ok) throw new BillingError('invalid_license', r.reason);
    return { plan: r.payload.plan, source: 'license', expiresAt: r.payload.expiresAt, reference: r.payload.id, updatedAt: new Date().toISOString() };
  }
  async restore() {
    const key = await this.load();
    if (!key) return null;
    try { return await this.activate(key); } catch { return null; }
  }
  refresh() { return this.restore(); }
}
