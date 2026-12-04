/** Part 6.4 — plans screen copy matches how each build actually charges (owner addendum). */
import { describe, expect, it } from 'vitest';
import { PLANS } from '../src/billing';
import { paywallCopy } from '../src/app/paywall-copy';

const ALL = PLANS.map((p) => p.id);
const text = (c: ReturnType<typeof paywallCopy>) => [...ALL.map((id) => c.describe(id)), ...ALL.filter((id) => id !== 'free').map((id) => c.buyLabel(id, '$1')), c.priceNote(false), c.priceNote(true), c.footer].join('\n');

describe('plans screen copy per payment method', () => {
  for (const lang of ['en', 'ru'] as const) {
    it(`${lang}: App Store build — subscriptions renew via the store, Lifetime is one-time; no keys, no other store`, () => {
      const c = paywallCopy('store', 'App Store', lang, false);
      const t = text(c);
      expect(t).not.toMatch(/Google Play|licen[cs]e|лиценз|ключ\b|key\b/i);
      expect(c.describe('pro_monthly')).toMatch(/App Store/);
      expect(c.describe('pro_monthly')).toMatch(lang === 'en' ? /renews automatically/ : /продлевается автоматически/);
      expect(c.describe('lifetime')).toMatch(lang === 'en' ? /One-time purchase in App Store, no renewal/ : /Разовая покупка в App Store, без продления/);
      expect(c.buyLabel('lifetime', '$349.99')).toMatch(lang === 'en' ? /^Buy for life/ : /^Купить навсегда/);
      expect(c.buyLabel('pro_yearly', '79,99 €')).toMatch(/79,99 €/);
    });
    it(`${lang}: Google Play build mentions only Google Play`, () => {
      expect(text(paywallCopy('store', 'Google Play', lang, false))).not.toMatch(/App Store/);
    });
    it(`${lang}: licence-key build (Windows/Web) — keys for a term, no auto-renew, no app-store claims`, () => {
      const c = paywallCopy('license', null, lang, true);
      const t = text(c);
      expect(t).not.toMatch(/App Store|Google Play|магазин покажет|store shows|renews automatically|(?<![Нн]е )продлевается автоматически/);
      expect(c.describe('pro_monthly')).toMatch(lang === 'en' ? /Key for 1 month.*Does not renew/ : /Ключ на 1 месяц.*Не продлевается/);
      expect(c.describe('lifetime')).toMatch(lang === 'en' ? /Perpetual key/ : /Бессрочный ключ/);
      expect(c.buyLabel('pro_monthly', '$9.99')).toBe(lang === 'en' ? 'Buy a key on the website' : 'Купить ключ на сайте');
      expect(paywallCopy('license', null, lang, false).buyLabel('pro_monthly', '$9.99')).toBe(lang === 'en' ? 'Enter a key' : 'Ввести ключ');
    });
    it(`${lang}: test build says purchases are simulated`, () => {
      const c = paywallCopy('sandbox', null, lang, false);
      expect(c.describe('pro_monthly')).toMatch(lang === 'en' ? /simulated, no money is charged/ : /имитируется, деньги не списываются/);
      expect(text(c)).not.toMatch(/App Store|Google Play/);
    });
    it(`${lang}: Free never talks about keys or buying in any mode`, () => {
      for (const mode of ['store', 'license', 'sandbox'] as const) expect(paywallCopy(mode, 'App Store', lang, true).describe('free')).toMatch(lang === 'en' ? /^Free, no time limit\.$/ : /^Бесплатно, без ограничения по времени\.$/);
    });
  }
});
