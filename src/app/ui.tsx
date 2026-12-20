/** Small, accessible UI kit for the studio (Tailwind). */
import { useEffect, useId, useRef, type ReactNode, type InputHTMLAttributes, type ButtonHTMLAttributes, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import type { Feature } from '../billing';
import { FEATURE_LABELS } from '../billing';
import { openPaywall, requiredTier, useApp } from './store';
import { loc, pick } from './i18n';

export const cls = (...p: (string | false | null | undefined)[]) => p.filter(Boolean).join(' ');

export function Button({ variant = 'primary', size = 'md', className, ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' | 'danger'; size?: 'sm' | 'md' }) {
  return (
    <button
      type="button"
      {...p}
      className={cls(
        'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400 disabled:cursor-not-allowed disabled:opacity-50',
        size === 'sm' ? 'min-h-8 px-2.5 text-xs' : 'min-h-10 px-4 text-sm',
        variant === 'primary' && 'bg-indigo-600 text-white hover:bg-indigo-500',
        variant === 'secondary' && 'bg-slate-800 text-slate-100 ring-1 ring-slate-700 hover:bg-slate-700',
        variant === 'ghost' && 'text-slate-300 hover:bg-slate-800',
        variant === 'danger' && 'bg-rose-700 text-white hover:bg-rose-600',
        className,
      )}
    />
  );
}

export function Field({ label, hint, children, count, path, warn }: { label: string; hint?: string; children: (id: string) => ReactNode; count?: { n: number; min?: number; max: number }; path?: string; warn?: string }) {
  const id = useId();
  const bad = count && (count.n > count.max || (count.min !== undefined && count.n > 0 && count.n < count.min));
  return (
    <div className="mb-3 rounded-lg" data-wb-path={path} data-wb-label={path ? label : undefined}>
      <div className="mb-1 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-xs font-semibold text-slate-300">{label}</label>
        {count ? <span className={cls('text-[11px] tabular-nums', bad ? 'text-amber-400' : 'text-slate-500')}>{count.n}/{count.max}</span> : null}
      </div>
      {children(id)}
      {warn ? <p className="mt-1 text-[11px] leading-snug text-amber-300" role="status">⚠ {warn}</p> : null}
      {hint ? <p className="mt-1 text-[11px] leading-snug text-slate-500">{hint}</p> : null}
    </div>
  );
}

const inputCls = 'w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30';
export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={cls(inputCls, p.className)} />;
export const Textarea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea rows={3} {...p} className={cls(inputCls, 'min-h-20', p.className)} />;
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={cls(inputCls, p.className)} />;

export function Section({ title, children, actions }: { title: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="border-b border-slate-800 px-4 py-4">
      <div className="mb-3 flex items-center justify-between gap-2"><h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</h3>{actions}</div>
      {children}
    </section>
  );
}

/** Wraps a plan-gated control: shows what plan unlocks it and opens the Paywall. */
export function Gate({ feature, children }: { feature: Feature; children: ReactNode }) {
  const can = useApp((s) => s.ent.can(feature));
  const lang = useApp((s) => s.lang);
  if (can) return <>{children}</>;
  const tier = requiredTier(feature);
  return (
    <div className="rounded-xl border border-dashed border-indigo-500/40 bg-indigo-500/5 p-4 text-sm">
      <p className="font-semibold text-indigo-200">🔒 {loc(lang, FEATURE_LABELS[feature])}</p>
      <p className="mt-1 text-slate-400">{pick(lang, 'Доступно в тарифе', 'Available on')} <strong className="text-slate-200">{tier === 'pro' ? 'Pro' : 'Studio'}</strong>.</p>
      <Button size="sm" className="mt-3" onClick={() => openPaywall(feature)}>{pick(lang, 'Открыть тарифы', 'See plans')}</Button>
    </div>
  );
}

export function Badge({ children, tone = 'slate' }: { children: ReactNode; tone?: 'slate' | 'green' | 'amber' | 'red' | 'indigo' }) {
  const t = { slate: 'bg-slate-800 text-slate-300', green: 'bg-emerald-500/15 text-emerald-300', amber: 'bg-amber-500/15 text-amber-300', red: 'bg-rose-500/15 text-rose-300', indigo: 'bg-indigo-500/15 text-indigo-200' }[tone];
  return <span className={cls('inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold', t)}>{children}</span>;
}

export function Modal({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  useEffect(() => { close.current = onClose; }, [onClose]);
  // Focus moves into the dialog, Tab stays inside, Escape closes, focus returns to the trigger (audit F12).
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    const el = ref.current;
    const focusables = () => Array.from(el?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])') ?? []).filter((x) => x.offsetParent !== null);
    (focusables().find((x) => x.tagName !== 'BUTTON' || !x.getAttribute('aria-label')) ?? focusables()[0])?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { e.stopPropagation(); close.current(); return; }
      if (e.key !== 'Tab') return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0]!, last = f[f.length - 1]!;
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); prev?.focus?.(); };
  }, []); // once per opening: re-renders while typing must not move focus
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-6" role="dialog" aria-modal="true" aria-label={title}>
      <div ref={ref} className={cls('max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-slate-900 shadow-2xl ring-1 ring-slate-700 sm:rounded-2xl', wide ? 'max-w-5xl' : 'max-w-lg')}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-800 bg-slate-900/95 px-5 py-3 backdrop-blur">
          <h2 className="text-base font-semibold text-white">{title}</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close">✕</Button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export async function copyText(s: string) {
  try { await navigator.clipboard.writeText(s); } catch { /* clipboard blocked */ }
}
