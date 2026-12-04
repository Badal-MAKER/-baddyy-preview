import type { BillingState, PurchaseSource } from '../entitlements';
import type { PlanId } from '../plans';

export interface StoreProduct {
  planId: PlanId;
  productId: string;
  /** Localised price from the store, or the reference USD price when the store is unavailable. */
  priceLabel: string;
  fromStore: boolean;
}

export type PurchaseOutcome = { status: 'purchased'; state: BillingState } | { status: 'cancelled' } | { status: 'pending' };

export class BillingError extends Error {
  constructor(public code: 'not_configured' | 'unavailable' | 'store' | 'network' | 'invalid_license', message: string) {
    super(message);
    this.name = 'BillingError';
  }
}

export interface BillingProvider {
  id: PurchaseSource;
  label: string;
  available(): Promise<boolean>;
  products(): Promise<StoreProduct[]>;
  purchase(plan: PlanId): Promise<PurchaseOutcome>;
  /** "Restore Purchases": re-reads purchases from the store account. Returns null if nothing to restore. */
  restore(): Promise<BillingState | null>;
  /** Current state from the store (on launch). */
  refresh(): Promise<BillingState | null>;
  /** Where the user manages / cancels the subscription. */
  manageUrl: string;
}
