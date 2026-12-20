/**
 * Paywall (App Store 3.1.2 / Google Play billing policy): every plan shows its name, period, full
 * price (store-localised when available), included features, renewal terms, links to Terms and
 * Privacy, plus "Restore Purchases". Purchases update entitlements instantly via BillingService.
 */
import { useEffect, useState } from 'react';
import { FEATURE_LABELS, PLANS, planStatus, TIER_FEATURES, TIER_LIMITS, sandboxEnabled, type PlanId, type StoreProduct } from '../billing';
import { AccountProvider } from '../billing/providers/account';
import { SandboxProvider } from '../billing/providers/sandbox';
import { Badge, Button, cls, Modal } from './ui';
import { billing, closePaywall, openLicense, toast, useApp } from './store';
import { LegalDoc } from './Legal';
import { storeName } from './product';
import { paywallCopy } from './paywall-copy';
import { loc, pick } from './i18n';

const PERIOD = { none: { ru: 'бесплатно', en: 'free' }, month: { ru: 'в месяц', en: 'per month' }, year: { ru: 'в год', en: 'per year' }, lifetime: { ru: 'один раз', en: 'one-time' } };

export function Paywall() {
  const open = useApp((s) => s.paywall.open);
  return open ? <OpenPaywall /> : null;
}

function OpenPaywall() {
  const feature = useApp((s) => s.paywall.feature);
  const lang = useApp((s) => s.lang);
  const ent = useApp((s) => s.ent);
  const platform = useApp((s) => s.platform);
  const [products, setProducts] = useState<StoreProduct[]>([]);
  const [consented, setConsented] = useState(false);
  const [busy, setBusy] = useState<string | null>(null);
  const [doc, setDoc] = useState<'terms' | 'privacy' | null>(null);
  const [syncCode,setSyncCode] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!billing) return;
    billing.products().then(setProducts).catch(() => setProducts([]));
  }, []);

  const priceOf = (id: PlanId) => {
    const p = products.find((x) => x.planId === id);
    const plan = PLANS.find((x) => x.id === id)!;
    return { label: p?.priceLabel ?? `$${plan.priceUsd.toFixed(2)}`, fromStore: !!p?.fromStore };
  };
  const accountOrigin = import.meta.env.VITE_BILLING_ACCOUNT_ORIGIN as string | undefined;
  const isLicenseOnly = platform?.supportsLicenseKeys && billing?.provider.id === 'license';
  const store = storeName(platform?.id);
  /** How THIS build actually takes money: a store subscription / one-time purchase, an offline key, or nothing (test build). */
  const mode: 'store' | 'license' | 'sandbox' = billing?.provider.id === 'sandbox' ? 'sandbox' : store && !isLicenseOnly ? 'store' : 'license';
  const copy = paywallCopy(mode, store, lang, !!accountOrigin);
  const R = (ru: string, en: string) => pick(lang, ru, en);
  const manageUrl = isLicenseOnly && accountOrigin ? new URL('/account',accountOrigin).href : billing?.provider.manageUrl;
  const describe = (id: PlanId) => isLicenseOnly && id !== 'free' ? R('Подписка продлевается автоматически до отмены.', 'Renews automatically until cancelled.') : copy.describe(id);
  const priceNote = (fromStore: boolean) => isLicenseOnly ? '' : copy.priceNote(fromStore);
  const buyLabel = (id: PlanId, price: string) => isLicenseOnly
    ? (accountOrigin ? R('Продолжить', 'Continue') : R('Оплата скоро откроется', 'Checkout unavailable'))
    : copy.buyLabel(id,price);

  async function buy(id: PlanId) {
    if (!billing) return;
    setError('');
    if (isLicenseOnly) {
      if (!accountOrigin) return;
      const plan = PLANS.find(p => p.id === id)!;
      const url = new URL('/account', accountOrigin);
      url.search = new URLSearchParams({plan:plan.tier, billing:plan.period === 'year' ? 'yearly' : 'monthly', channel:platform?.shell === 'tauri' ? 'desktop' : 'web'}).toString();
      await platform!.openExternal(url.href);
      return;
    }
    setBusy(id);
    try {
      const r = await billing.purchase(id);
      if (r.status === 'purchased') { toast(pick(lang, 'Готово! Функции открыты.', 'Done! Features unlocked.')); closePaywall(); }
      if (r.status === 'pending') toast(pick(lang, 'Покупка ожидает подтверждения магазином', 'Purchase pending store approval'));
    } catch (e) {
      setError((e as Error).message);
    } finally { setBusy(null); }
  }

  async function restore() {
    if (!billing) return;
    setBusy('restore'); setError('');
    try {
      const found = await billing.restore();
      toast(found ? (pick(lang, 'Покупки восстановлены', 'Purchases restored')) : (pick(lang, 'Активных покупок не найдено', 'No active purchases found')));
    } catch (e) { setError((e as Error).message); } finally { setBusy(null); }
  }

  const groups: { tier: 'free' | 'pro' | 'studio'; plans: PlanId[]; title: string }[] = [
    { tier: 'free', plans: ['free'], title: 'Free' },
    { tier: 'pro', plans: ['pro_monthly', 'pro_yearly'], title: 'Pro' },
    { tier: 'studio', plans: ['studio_monthly', 'studio_yearly'], title: 'Studio' },
  ];

  return (
    <Modal title={pick(lang, 'Тарифы Baddy site builder', 'Baddy site builder plans')} onClose={closePaywall} wide>
      {feature ? <p className="mb-4 rounded-lg bg-indigo-500/10 px-4 py-3 text-sm text-indigo-100">{pick(lang, 'Чтобы открыть', 'To unlock')}: <strong>{loc(lang, FEATURE_LABELS[feature])}</strong></p> : null}
      <p className="mb-4 text-sm text-slate-300" data-testid="plan-status">{pick(lang, 'Текущий тариф', 'Current plan')}: <Badge tone={ent.active ? 'green' : 'slate'}>{loc(lang, PLANS.find((p) => p.id === ent.plan)?.name)}</Badge> <span className="ml-1">{pick(lang, planStatus(ent, 'ru'), planStatus(ent, 'en'))}</span></p>
      {mode === 'sandbox' ? <p className="mb-4 rounded-lg bg-amber-500/10 px-4 py-2 text-xs text-amber-200">{R('Тестовая сборка: цены с пометкой (test), покупки только имитируются.', 'Test build: prices marked (test), purchases are only simulated.')}</p> : null}
      <div className="grid gap-4 md:grid-cols-3">
        <label className="col-span-full flex items-center gap-2 text-sm"><input type="checkbox" checked={consented} onChange={(e) => setConsented(e.target.checked)} />{R('Я принимаю условия использования и политику конфиденциальности.', 'I accept the Terms of Use and Privacy Policy.')}</label>
        {groups.map((g) => (
          <div key={g.tier} className={cls('flex flex-col rounded-2xl p-5 ring-1', g.tier === 'studio' ? 'bg-indigo-950/40 ring-indigo-500/50' : 'bg-slate-950 ring-slate-800')}>
            <h3 className="text-lg font-bold text-white">{g.title}</h3>
            <p className="text-xs text-slate-400">{pick(lang, 'Проектов', 'Projects')}: {TIER_LIMITS[g.tier].projects === Infinity ? '∞' : TIER_LIMITS[g.tier].projects} · {pick(lang, 'языков', 'languages')}: {TIER_LIMITS[g.tier].locales === Infinity ? '∞' : TIER_LIMITS[g.tier].locales}</p>
            <ul className="mt-3 flex-1 space-y-1.5 text-sm text-slate-200">
              <li className="flex gap-2"><span className="text-emerald-400" aria-hidden="true">✓</span>{pick(lang, 'Оба режима редактирования: «Простой старт» и «Гибкая настройка»', 'Both editing modes: Simple start and Flexible editing')}</li>
              {TIER_FEATURES[g.tier].map((f) => <li key={f} className="flex gap-2"><span className="text-emerald-400" aria-hidden="true">✓</span>{loc(lang, FEATURE_LABELS[f])}</li>)}
            </ul>
            <div className="mt-4 space-y-2">
              {g.plans.map((id) => {
                const plan = PLANS.find((p) => p.id === id)!;
                const price = priceOf(id);
                const current = ent.plan === id;
                return (
                  <div key={id} className="rounded-xl bg-slate-900 p-3 ring-1 ring-slate-800">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-white">{loc(lang, plan.name)}</span>
                      <span className="text-right"><span className="text-lg font-bold text-white">{id === 'free' ? '0' : mode === 'store' && !price.fromStore ? '—' : price.label}</span> <span className="text-xs text-slate-400">{loc(lang, PERIOD[plan.period])}</span></span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-400">{describe(id)}</p>
                    {id !== 'free' ? (
                      <Button className="mt-2 w-full" variant={g.tier === 'studio' ? 'primary' : 'secondary'} disabled={!!busy || current || !consented || (isLicenseOnly && !accountOrigin) || (mode === 'store' && !price.fromStore)} onClick={() => buy(id)}>
                        {current ? (pick(lang, 'Активен', 'Active')) : busy === id ? '…' : mode === 'store' && !price.fromStore ? R('Цена недоступна', 'Price unavailable') : buyLabel(id, price.label)}
                      </Button>
                    ) : null}
                    {id !== 'free' && priceNote(price.fromStore) ? <p className="mt-1 text-[10px] text-slate-500">{priceNote(price.fromStore)}</p> : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {accountOrigin && <p className="my-3 flex flex-wrap gap-3">
        {(['terms','privacy','refunds'] as const).map((doc,i)=><button key={doc} onClick={()=>void platform?.openExternal(new URL('/legal/'+lang+'/'+doc,accountOrigin).href)}>{(lang==='ru'?['Условия','Конфиденциальность','Возвраты']:['Terms','Privacy','Refunds'])[i]}</button>)}
        <button onClick={()=>void platform?.openExternal(new URL('/account/delete',accountOrigin).href)}>{R('Удалить аккаунт','Delete account')}</button>
      </p>}
      {accountOrigin && <details className="mt-4"><summary>{R('Синхронизация аккаунта', 'Account sync')}</summary>
        <button type="button" onClick={()=>void platform?.openExternal(new URL('/account',accountOrigin).href)}>{R('Открыть аккаунт','Open account')}</button>
        <label>{R('Одноразовый код из аккаунта', 'One-time account code')} <input value={syncCode} autoComplete="off" onChange={e=>setSyncCode(e.target.value)} /></label>
        <Button disabled={!syncCode.trim()} onClick={async()=>{
          const provider = billing?.extra.find(p=>p instanceof AccountProvider);
          if (!provider) return;
          try { await provider.connect(syncCode); setSyncCode(''); await billing?.refresh(); toast(R('Аккаунт подключён', 'Account connected')); }
          catch { setError(R('Проверьте код и соединение.', 'Check the code and connection.')); }
        }}>{R('Подключить', 'Connect')}</Button>
      </details>}
      {error ? <p className="mt-4 rounded-lg bg-rose-500/10 px-4 py-3 text-sm text-rose-200" role="alert">{error}</p> : null}

      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
        <Button variant="secondary" onClick={restore} disabled={!!busy}>{busy === 'restore' ? '…' : pick(lang, 'Восстановить покупки', 'Restore Purchases')}</Button>
        {platform?.supportsLicenseKeys ? <Button variant="secondary" onClick={() => openLicense(true)}>{pick(lang, 'Ввести лицензионный ключ', 'Enter a licence key')}</Button> : null}
        {ent.active && manageUrl && manageUrl !== '#' ? <Button variant="ghost" onClick={() => platform?.openExternal(manageUrl)}>{pick(lang, 'Управление подпиской', 'Manage subscription')}</Button> : null}
        <span className="flex-1" />
        {!accountOrigin && <><button type="button" className="text-xs text-slate-400 underline hover:text-white" onClick={() => setDoc('terms')}>{pick(lang, 'Условия использования', 'Terms of Use')}</button>
        <button type="button" className="text-xs text-slate-400 underline hover:text-white" onClick={() => setDoc('privacy')}>{pick(lang, 'Политика конфиденциальности', 'Privacy Policy')}</button></>}
      </div>
      <p className="mt-3 text-[11px] leading-snug text-slate-500">{isLicenseOnly ? R('Готовый код можно передать клиенту на любом тарифе.', 'You may transfer exported code to clients on every plan.') : copy.footer}</p>

      {sandboxEnabled() && billing?.provider instanceof SandboxProvider ? <SandboxSwitcher provider={billing.provider} /> : null}
      {doc ? <LegalDoc doc={doc} onClose={() => setDoc(null)} /> : null}
    </Modal>
  );
}

/** Developer-only plan switcher (never present in release store builds — see STORE_COMPLIANCE.md). */
function SandboxSwitcher({ provider }: { provider: SandboxProvider }) {
  const ent = useApp((s) => s.ent);
  return (
    <div className="mt-5 rounded-xl border border-amber-500/40 bg-amber-500/5 p-4">
      <p className="text-xs font-bold uppercase tracking-wider text-amber-300">Sandbox · test plans (dev build only)</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {PLANS.map((p) => <Button key={p.id} size="sm" variant={ent.plan === p.id ? 'primary' : 'secondary'} onClick={() => billing?.forceState(provider.set(p.id))}>{p.id}</Button>)}
        <Button size="sm" variant="secondary" onClick={() => { const st = provider.renewOff(); if (st) void billing?.forceState(st); }}>auto-renew off</Button>
        <Button size="sm" variant="danger" onClick={() => billing?.forceState(provider.set('pro_monthly', true))}>expired pro</Button>
      </div>
    </div>
  );
}
