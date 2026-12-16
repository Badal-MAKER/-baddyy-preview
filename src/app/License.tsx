/**
 * Windows licence screen: enter, validate (offline Ed25519 signature) and activate a key for
 * Pro, Studio or Lifetime. Activation goes through BillingService → entitlements update instantly.
 */
import { useState } from 'react';
import { PLANS, verifyLicense, FEATURE_LABELS, TIER_FEATURES, type LicenseResult } from '../billing';
import { Badge, Button, Field, Modal, Textarea } from './ui';
import { billing, openLicense, openPaywall, saveLicenseKey, toast, useApp } from './store';
import { PRODUCT_SITE } from './product';

const REASONS: Record<Exclude<LicenseResult, { ok: true }>['reason'], { ru: string; en: string }> = {
  format: { ru: 'Это не похоже на ключ Baddy site builder (он начинается с WSB1.).', en: 'This does not look like a Baddy site builder key (it starts with WSB1.).' },
  signature: { ru: 'Подпись ключа не прошла проверку — ключ изменён или выпущен не нами.', en: 'The key signature is invalid — the key was altered or not issued by us.' },
  product: { ru: 'Ключ выпущен для другого продукта.', en: 'The key belongs to another product.' },
  expired: { ru: 'Срок действия ключа истёк. Продлите лицензию на сайте.', en: 'The key has expired. Renew your licence on the website.' },
  unsupported: { ru: 'Эта система не поддерживает проверку Ed25519. Обновите WebView2 / ОС.', en: 'This system cannot verify Ed25519. Update WebView2 / the OS.' },
};

export function LicenseScreen() {
  const open = useApp((s) => s.licenseOpen);
  const lang = useApp((s) => s.lang);
  const ent = useApp((s) => s.ent);
  const platform = useApp((s) => s.platform);
  const [key, setKey] = useState('');
  const [check, setCheck] = useState<LicenseResult | null>(null);
  const [busy, setBusy] = useState(false);
  if (!open) return null;
  if (!platform?.supportsLicenseKeys) {
    return (
      <Modal title={lang === 'ru' ? 'Лицензионный ключ' : 'Licence key'} onClose={() => openLicense(false)}>
        <p className="text-sm text-slate-300">{lang === 'ru' ? 'На iOS и Android доступ открывается покупкой в App Store / Google Play. Ключи используются в версии для Windows.' : 'On iOS and Android access is unlocked by an App Store / Google Play purchase. Keys are for the Windows app.'}</p>
        <Button className="mt-4" onClick={() => { openLicense(false); openPaywall(); }}>{lang === 'ru' ? 'Открыть тарифы' : 'See plans'}</Button>
      </Modal>
    );
  }

  async function validate(k: string) {
    setKey(k);
    setCheck(k.trim().length >= 5 ? await verifyLicense(k) : null);
  }

  async function activate() {
    if (!billing) return;
    setBusy(true);
    try {
      await billing.activateLicense(key, saveLicenseKey);
      toast(lang === 'ru' ? 'Лицензия активирована — функции открыты' : 'Licence activated — features unlocked');
      openLicense(false);
    } catch (e) {
      const r = await verifyLicense(key);
      setCheck(r.ok ? { ok: false, reason: 'format' } : r);
      void e;
    } finally { setBusy(false); }
  }

  const ok = check?.ok ? check.payload : null;
  const plan = ok ? PLANS.find((p) => p.id === ok.plan) : null;
  return (
    <Modal title={lang === 'ru' ? 'Активация лицензии (Windows)' : 'Licence activation (Windows)'} onClose={() => openLicense(false)}>
      <p className="mb-4 text-sm text-slate-400">{lang === 'ru' ? 'Текущий доступ' : 'Current access'}: <Badge tone={ent.active ? 'green' : 'slate'}>{PLANS.find((p) => p.id === ent.plan)?.name[lang]}</Badge> {ent.source === 'license' ? <Badge tone="indigo">{lang === 'ru' ? 'по ключу' : 'licence key'}</Badge> : null}</p>
      <Field label={lang === 'ru' ? 'Лицензионный ключ' : 'Licence key'} hint={lang === 'ru' ? 'Проверка выполняется офлайн по цифровой подписи — интернет не нужен.' : 'Verified offline by digital signature — no internet needed.'}>
        {(id) => <Textarea id={id} value={key} onChange={(e) => void validate(e.target.value)} placeholder="WSB1.xxxxxxxx.yyyyyyyy" spellCheck={false} className="font-mono text-xs" />}
      </Field>
      {check && !check.ok ? <p className="rounded-lg bg-rose-500/10 px-3 py-2 text-sm text-rose-200" role="alert">{REASONS[check.reason][lang]}</p> : null}
      {ok && plan ? (
        <div className="rounded-xl bg-emerald-500/10 p-4 text-sm text-emerald-100" role="status">
          <p className="font-semibold">✓ {plan.name[lang]}{ok.email ? ` · ${ok.email}` : ''}</p>
          <p className="mt-1 text-emerald-200/80">{ok.expiresAt ? `${lang === 'ru' ? 'Действует до' : 'Valid until'} ${new Date(ok.expiresAt).toLocaleDateString()}` : lang === 'ru' ? 'Бессрочная лицензия' : 'Perpetual licence'}</p>
          <ul className="mt-2 space-y-0.5 text-xs text-emerald-100/90">{TIER_FEATURES[plan.tier].map((f) => <li key={f}>• {FEATURE_LABELS[f][lang]}</li>)}</ul>
        </div>
      ) : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <Button onClick={activate} disabled={!ok || busy}>{busy ? '…' : lang === 'ru' ? 'Активировать' : 'Activate'}</Button>
        {PRODUCT_SITE ? <Button variant="secondary" onClick={() => platform.openExternal(`${PRODUCT_SITE}/buy`)}>{lang === 'ru' ? 'Купить ключ' : 'Buy a key'}</Button> : null}
        <Button variant="ghost" onClick={() => { openLicense(false); openPaywall(); }}>{lang === 'ru' ? 'Сравнить тарифы' : 'Compare plans'}</Button>
      </div>
    </Modal>
  );
}
