/**
 * Sandbox provider — local plan switcher for development and QA. It is compiled in only for
 * `vite dev` or builds with VITE_BILLING_SANDBOX=1; release store builds never contain it as an option.
 */
import type { BillingState } from '../entitlements';
import { PLANS, planById, type PlanId } from '../plans';
import type { BillingProvider, PurchaseOutcome, StoreProduct } from './types';

export class SandboxProvider implements BillingProvider {
  id = 'sandbox' as const;
  label = 'Sandbox (test)';
  manageUrl = '#';
  private current: BillingState | null = null;
  async available() { return true; }
  async products(): Promise<StoreProduct[]> {
    return PLANS.filter((p) => p.productId).map((p) => ({ planId: p.id, productId: p.productId, priceLabel: `$${p.priceUsd.toFixed(2)} (test)`, fromStore: false }));
  }
  async purchase(plan: PlanId): Promise<PurchaseOutcome> {
    const p = planById(plan)!;
    const days = p.period === 'month' ? 30 : p.period === 'year' ? 365 : 0;
    this.current = { plan, source: 'sandbox', expiresAt: days ? new Date(Date.now() + days * 864e5).toISOString() : undefined, reference: `sandbox-${plan}`, ...(days ? { willRenew: true } : {}), updatedAt: new Date().toISOString() };
    return { status: 'purchased', state: this.current };
  }
  /** Directly set any plan, including an already-expired one (for testing expiry UI). */
  set(plan: PlanId, expired = false): BillingState {
    this.current = plan === 'free' ? null : { plan, source: 'sandbox', expiresAt: expired ? new Date(Date.now() - 1000).toISOString() : this.current?.expiresAt, reference: `sandbox-${plan}`, updatedAt: new Date().toISOString() };
    return this.current ?? { plan: 'free', source: 'none', updatedAt: new Date().toISOString() };
  }
  /** Test adapter: the user switched auto-renew off — access stays until expiresAt. */
  renewOff(): BillingState | null {
    if (this.current?.expiresAt) this.current = { ...this.current, willRenew: false, updatedAt: new Date().toISOString() };
    return this.current;
  }
  async restore() { return this.current; }
  async refresh() { return this.current; }
}

/** Statically replaced by Vite, so release builds (DEV=false, no VITE_BILLING_SANDBOX) never enable it. */
export const sandboxEnabled = (): boolean => import.meta.env.DEV === true || import.meta.env.VITE_BILLING_SANDBOX === '1';
