/**
 * Entitlements — the ONLY place that decides what the user may do. UI gates, exporters, QA and AI
 * calls all read this object, so what the Paywall promises is exactly what gets unlocked.
 */
import { PLANS, TIER_FEATURES, TIER_LIMITS, planById, type Feature, type Limits, type PlanId, type Tier } from './plans';

export type PurchaseSource = 'none' | 'account' | 'appstore' | 'playstore' | 'revenuecat' | 'license' | 'sandbox';

export interface BillingState {
  plan: PlanId;
  source: PurchaseSource;
  /** ISO date; absent for free and lifetime. */
  expiresAt?: string;
  /** Store transaction / licence id, for support. */
  reference?: string;
  /** Subscription will renew at expiresAt (false = auto-renew switched off by the user). Absent = unknown / not a subscription. */
  willRenew?: boolean;
  /** Bought in a store test environment (App Store sandbox, Play licence tester) — reported separately. */
  storeSandbox?: boolean;
  updatedAt: string;
}

export const FREE_STATE: BillingState = { plan: 'free', source: 'none', updatedAt: new Date(0).toISOString() };

export interface Entitlements {
  plan: PlanId;
  tier: Tier;
  active: boolean;
  expired: boolean;
  expiresAt?: string;
  /** false: auto-renew is off — access continues until expiresAt, then Free. */
  willRenew?: boolean;
  source: PurchaseSource;
  features: ReadonlySet<Feature>;
  limits: Limits;
  can(f: Feature): boolean;
}

export function entitlementsFor(state: BillingState, now: Date = new Date()): Entitlements {
  const plan = planById(state.plan) ?? PLANS[0]!;
  const expired = !!state.expiresAt && plan.period !== 'lifetime' && new Date(state.expiresAt).getTime() <= now.getTime();
  const tier: Tier = expired ? 'free' : plan.tier;
  const features = new Set<Feature>(TIER_FEATURES[tier]);
  return {
    plan: expired ? 'free' : plan.id,
    tier,
    active: tier !== 'free',
    expired,
    expiresAt: state.expiresAt,
    willRenew: state.willRenew,
    source: state.source,
    features,
    limits: TIER_LIMITS[tier],
    can: (f) => features.has(f),
  };
}

/** Lowest plan tier that unlocks a feature (used by the Paywall "unlock with …" hint). */
export function requiredTier(f: Feature): Tier {
  return (['free', 'pro', 'studio'] as Tier[]).find((t) => TIER_FEATURES[t].includes(f)) ?? 'studio';
}

export class FeatureLockedError extends Error {
  constructor(public feature: Feature) {
    super(`Feature "${feature}" requires the ${requiredTier(feature)} plan`);
    this.name = 'FeatureLockedError';
  }
}

export function assertCan(ent: Entitlements, f: Feature): void {
  if (!ent.can(f)) throw new FeatureLockedError(f);
}

/** Pick the better of two states (e.g. store purchase vs Windows licence). */
export function bestState(a: BillingState, b: BillingState, now = new Date()): BillingState {
  const rank = (s: BillingState) => {
    const e = entitlementsFor(s, now);
    return (e.tier === 'studio' ? 200 : e.tier === 'pro' ? 100 : 0) + (s.plan === 'lifetime' ? 50 : 0) + (s.expiresAt ? new Date(s.expiresAt).getTime() / 1e13 : 0);
  };
  return rank(b) > rank(a) ? b : a;
}

/**
 * The line the user sees about the current plan, e.g. "Pro is active until 12 March 2027. Auto-renew is off."
 * Dates are shown in the user's locale; the expiry time is the provider's.
 */
export function planStatus(ent: Entitlements, lang: 'ru' | 'en', locale?: string): string {
  const plan = PLANS.find((p) => p.id === ent.plan) ?? PLANS[0]!;
  const tier = ent.tier === 'studio' ? 'Studio' : 'Pro';
  if (ent.expired) return lang === 'ru' ? 'Подписка закончилась — действует Free. Проекты и данные сохранены.' : 'Your subscription has ended — Free applies. Your projects and data are kept.';
  if (!ent.active) return lang === 'ru' ? 'Бесплатный тариф' : 'Free plan';
  if (plan.period === 'lifetime') return lang === 'ru' ? `${tier} навсегда (разовая покупка)` : `${tier} for life (one-time purchase)`;
  if (!ent.expiresAt) return lang === 'ru' ? `${tier} активен` : `${tier} is active`;
  const d = new Date(ent.expiresAt).toLocaleString(locale ?? (lang === 'ru' ? 'ru-RU' : 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  if (ent.source === 'license') return lang === 'ru' ? `${tier} активен до ${d}. Ключ не продлевается автоматически.` : `${tier} is active until ${d}. The key does not renew automatically.`;
  if (ent.willRenew === false) return lang === 'ru' ? `${tier} активен до ${d}. Автопродление отключено.` : `${tier} is active until ${d}. Auto-renew is off.`;
  if (ent.willRenew === true) return lang === 'ru' ? `${tier} активен, следующее продление ${d}.` : `${tier} is active, renews on ${d}.`;
  return lang === 'ru' ? `${tier} активен до ${d}.` : `${tier} is active until ${d}.`;
}
