/**
 * Plans screen copy by how THIS build actually takes money (owner addendum, Part 6): a store subscription
 * and one-time Lifetime (iOS / Android), an offline licence key paid on the website (Windows / Web), or
 * nothing at all (test build). Pure, so every mode is unit-tested without a device.
 */
import { PLANS, type PlanId } from '../billing';

export type PaywallMode = 'store' | 'license' | 'sandbox';

export function paywallCopy(mode: PaywallMode, store: string | null, lang: 'ru' | 'en', productSite: boolean) {
  const R = (ru: string, en: string) => (lang === 'ru' ? ru : en);
  const term = (period: string) => (period === 'month' ? R('1 месяц', '1 month') : R('1 год', '1 year'));
  const lifetimeScope = R('Все функции Studio, которые есть в приложении, и обновления версий 1.x — для одного пользователя', 'All Studio features in the app and 1.x updates — for one user');
  return {
    describe(id: PlanId): string {
      const plan = PLANS.find((p) => p.id === id)!;
      if (id === 'free') return plan.renewal[lang];
      if (mode === 'sandbox') return R('Тестовая сборка: покупка имитируется, деньги не списываются.', 'Test build: the purchase is simulated, no money is charged.');
      if (mode === 'store') return plan.period === 'lifetime'
        ? R(`Разовая покупка в ${store}, без продления и повторных списаний. ${lifetimeScope}, на устройствах с этим аккаунтом ${store}.`, `One-time purchase in ${store}, no renewal and no further charges. ${lifetimeScope}, on devices with this ${store} account.`)
        : plan.renewal[lang].replace('App Store / Google Play', store ?? '');
      return plan.period === 'lifetime'
        ? R(`Бессрочный ключ, разовая оплата на сайте. ${lifetimeScope}.`, `Perpetual key, one-time payment on the website. ${lifetimeScope}.`)
        : R(`Ключ на ${term(plan.period)}, оплата на сайте. Не продлевается автоматически и не списывает деньги повторно; после окончания срока действует Free, проекты сохраняются.`, `Key for ${term(plan.period)}, paid on the website. Does not renew and never charges again; after it ends Free applies and your projects are kept.`);
    },
    priceNote(fromStore: boolean): string {
      if (mode === 'store' && !fromStore) return R('Ориентировочная цена в USD; точную цену в вашей валюте магазин покажет перед оплатой.', 'Reference price in USD; the store shows the exact price in your currency before you pay.');
      return mode === 'license' ? R('Цена ключа в USD; оплата на сайте продукта.', 'Key price in USD; paid on the product website.') : '';
    },
    buyLabel(id: PlanId, price: string): string {
      if (mode === 'sandbox') return R('Тестовая покупка', 'Test purchase');
      if (mode === 'license') return productSite ? R('Купить ключ на сайте', 'Buy a key on the website') : R('Ввести ключ', 'Enter a key');
      return id === 'lifetime' ? R(`Купить навсегда за ${price}`, `Buy for life for ${price}`) : R(`Оформить подписку за ${price}`, `Subscribe for ${price}`);
    },
    footer: mode === 'store'
      ? R(`Оплата списывается с аккаунта ${store} при подтверждении покупки. Подписка продлевается автоматически, если не отменить её не позднее чем за 24 часа до конца периода; после отмены доступ сохраняется до конца оплаченного периода. Управлять подпиской и отменить её можно в настройках аккаунта ${store}. Покупка «Навсегда» — разовая. Проекты и экспортированные сайты остаются вашими при любом тарифе.`, `Payment is charged to your ${store} account at confirmation of purchase. Subscriptions renew automatically unless cancelled at least 24 hours before the end of the period; after cancelling, access continues until the end of the paid period. Manage or cancel in your ${store} account settings. "Lifetime" is a one-time purchase. Your projects and exported sites remain yours on any plan.`)
      : mode === 'license'
        ? R('Доступ открывается лицензионным ключом, который проверяется офлайн на этом устройстве. Ключи оплачиваются на сайте, не продлеваются автоматически и не списывают деньги повторно. Проекты и экспортированные сайты остаются вашими при любом тарифе.', 'Access is unlocked with a licence key verified offline on this device. Keys are paid on the website, never renew and never charge again. Your projects and exported sites remain yours on any plan.')
        : R('Тестовая сборка для проверки: оплата не подключена, тарифы переключаются без списаний.', 'Test build for QA: no payment is connected; plans switch without any charge.'),
  };
}
