/**
 * BillingService — owns the BillingState, persists it, talks to the active provider and notifies
 * subscribers so entitlements change instantly after purchase / restore / licence activation.
 */
import { bestState, entitlementsFor, FREE_STATE, type BillingState, type Entitlements } from './entitlements';
import type { PlanId } from './plans';
import { LicenseKeyProvider } from './providers/license';
import { BillingError, type BillingProvider, type PurchaseOutcome, type StoreProduct } from './providers/types';

export interface BillingStorage { load(): Promise<string | null>; save(v: string): Promise<void> }

export class BillingService {
  private state: BillingState = FREE_STATE;
  private listeners = new Set<(e: Entitlements) => void>();
  private ent: Entitlements = entitlementsFor(FREE_STATE);

  constructor(public provider: BillingProvider, private storage: BillingStorage, public extra: BillingProvider[] = []) {}

  get entitlements(): Entitlements { return this.ent; }
  get billingState(): BillingState { return this.state; }

  subscribe(fn: (e: Entitlements) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private async set(state: BillingState): Promise<void> {
    this.state = state;
    this.ent = entitlementsFor(state);
    await this.storage.save(JSON.stringify(state)).catch(() => undefined);
    this.listeners.forEach((l) => l(this.ent));
  }

  /** Load cached state (works offline), then refresh from the store in the background. */
  async init(): Promise<Entitlements> {
    try {
      const raw = await this.storage.load();
      if (raw) { const s = JSON.parse(raw) as BillingState; if (s && typeof s.plan === 'string') { this.state = s; this.ent = entitlementsFor(s); } }
    } catch { /* corrupted cache → free */ }
    void this.refresh();
    return this.ent;
  }

  /**
   * Re-derive entitlements from the providers. The cached state is NEVER trusted on its own:
   * - every reachable provider answers what is active now (store receipt, verified licence key);
   * - the cache is used only while its own provider is unreachable (offline start);
   * so an edited cache file or a refunded purchase falls back to what the providers really report.
   * (Server-side receipt validation is still recommended for stores — see STORE_COMPLIANCE.md.)
   */
  async refresh(): Promise<Entitlements> {
    const answers: BillingState[] = [];
    const unreachable = new Set<string>();
    for (const p of [this.provider, ...this.extra]) {
      try {
        if (!(await p.available())) continue;
        const s = await p.refresh();
        if (s) answers.push(s);
      } catch {
        unreachable.add(p.id);
      }
    }
    let next: BillingState = answers.length ? answers.reduce((a, b) => bestState(a, b)) : FREE_STATE;
    if (unreachable.has(this.state.source)) next = bestState(next, this.state);
    if (JSON.stringify(next) !== JSON.stringify(this.state)) await this.set(next);
    return this.ent;
  }

  products(): Promise<StoreProduct[]> { return this.provider.products(); }

  async purchase(plan: PlanId): Promise<PurchaseOutcome> {
    const r = await this.provider.purchase(plan);
    if (r.status === 'purchased') await this.set(bestState(this.state, r.state));
    return r;
  }

  /** Restore Purchases — checks every provider; returns true if something was restored. */
  async restore(): Promise<boolean> {
    let found: BillingState | null = null;
    for (const p of [this.provider, ...this.extra]) {
      try {
        if (!(await p.available())) continue;
        const s = await p.restore();
        if (s) found = found ? bestState(found, s) : s;
      } catch (e) {
        if (p === this.provider && !(e instanceof BillingError && e.code === 'not_configured')) throw e;
      }
    }
    if (found) await this.set(bestState(this.state.source === 'none' ? FREE_STATE : this.state, found));
    return !!found;
  }

  async activateLicense(key: string, saveKey: (k: string) => Promise<void>): Promise<Entitlements> {
    const lp = [this.provider, ...this.extra].find((p): p is LicenseKeyProvider => p instanceof LicenseKeyProvider);
    if (!lp) throw new BillingError('unavailable', 'Licence keys are not available on this platform');
    const s = await lp.activate(key);
    await saveKey(key.trim());
    await this.set(bestState(this.state, s));
    return this.ent;
  }

  /** Sandbox only: force a state (plan switcher). */
  async forceState(state: BillingState): Promise<void> { await this.set(state); }
}
