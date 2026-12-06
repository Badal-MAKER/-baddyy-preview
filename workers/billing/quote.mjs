const annual = { pro:180, studio:348 };
const founderAnnual = { pro:144, studio:288 };
const monthly = { pro:19, studio:39 };

/** USD catalogue amounts. Checkout must present Paddle's final localised total. */
export function webQuote(plan, billing, founderEndsAt, now) {
  if (!Object.hasOwn(annual, plan) || !['monthly','yearly'].includes(billing)) return null;
  const founder = billing === 'yearly' && Number.isSafeInteger(founderEndsAt) && now < founderEndsAt;
  const amount = billing === 'monthly' ? monthly[plan] : founder ? founderAnnual[plan] : annual[plan];
  return { plan, billing, currency:'USD', amount, monthlyEquivalent:billing === 'yearly' ? amount / 12 : amount, founder };
}
