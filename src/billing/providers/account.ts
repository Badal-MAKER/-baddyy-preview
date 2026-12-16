import type { BillingState } from '../entitlements';
import { planById } from '../plans';
import type { BillingProvider, PurchaseOutcome } from './types';

interface Storage { get(key: string): Promise<string | null>; set(key: string, value: string): Promise<void> }

export class AccountProvider implements BillingProvider {
  id = 'account' as const;
  label = 'Baddy site builder account';
  manageUrl: string;
  constructor(private origin: string, private storage: Storage, private tokenKey = 'account-reader') {
    this.manageUrl = new URL('/account', origin).href;
  }
  async available() { return true; }
  async products() { return []; }
  async purchase(): Promise<PurchaseOutcome> { return {status:'pending'}; }
  async connect(code: string) {
    const guest = await this.storage.get('guest-reader');
    const response = await fetch(new URL('/billing/sync', this.origin), {method:'POST', headers:{Authorization:'Bearer '+code.trim(),...(guest ? {'X-Guest-Token':guest} : {})}});
    if (!response.ok) throw Error('Invalid or expired connection code');
    const result = await response.json() as {token:string};
    await this.storage.set('account-reader', result.token);
  }
  async refresh(): Promise<BillingState | null> {
    const token = await this.storage.get(this.tokenKey);
    if (!token) return null;
    const response = await fetch(new URL('/billing/rights', this.origin), {headers:{Authorization:'Bearer '+token},cache:'no-store'});
    if (response.status === 401) return null;
    if (!response.ok) throw Error('Account temporarily unavailable');
    const data = await response.json() as {plan:string; end?:number; willRenew?:boolean};
    const plan = planById(data.plan);
    if (!plan || plan.id === 'free') return null;
    if (plan.id !== 'lifetime' && (!data.end || data.end <= Date.now())) return null;
    return {source:'account',plan:plan.id,updatedAt:new Date().toISOString(),expiresAt:data.end ? new Date(data.end).toISOString() : undefined,willRenew:data.willRenew};
  }
  restore() { return this.refresh(); }
}
