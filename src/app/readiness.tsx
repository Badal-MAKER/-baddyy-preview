/**
 * «Готовность сайта»: a short checklist of what a person usually still has to make their own after picking
 * a template (name, main heading, photos, demo examples, contacts, search description). Each line jumps to
 * the place where it is changed. Texts count as «own» when they differ from the template's original texts.
 */
import { useMemo } from 'react';
import { isDemo, isObj, TEMPLATES, t, type Site } from '../core';
import { kitBrand, kitFor, kitState } from '../catalogue/estates/kit';
import { requestFocus } from './focus';
import { select, setPanel, useApp } from './store';
import { cls } from './ui';
import { pick, type UiLang } from './i18n';

export interface ReadyItem { id: string; done: boolean; label: string; detail?: string; go: () => void }

const originals = new Map<string, Set<string>>();

/** Every text of the untouched template (all languages), to tell «still the template's» from «own». */
function templateTexts(site: Site): Set<string> {
  const key = `${site.meta.templateId}|${site.meta.locales.join(',')}`;
  let set = originals.get(key);
  if (set) return set;
  set = new Set();
  try {
    const tpl = TEMPLATES.find((x) => x.id === site.meta.templateId);
    const walk = (v: unknown) => {
      if (typeof v === 'string') { if (v.trim().length >= 3) set!.add(v.trim()); return; }
      if (Array.isArray(v)) v.forEach(walk);
      else if (isObj(v)) Object.values(v).forEach(walk);
    };
    if (tpl) walk(tpl.build({ locales: site.meta.locales }));
  } catch { /* unknown template: every text counts as own */ }
  originals.set(key, set);
  return set;
}

type Photo = { sectionId?: string; path?: string; own: boolean };

function photos(site: Site): Photo[] {
  const out: Photo[] = [];
  const own = (src: string) => src.startsWith('/assets/uploads/');
  const sections = [site.layout.header, ...site.pages.flatMap((p) => p.sections.filter((s) => !s.hidden)), site.layout.footer].filter((s): s is NonNullable<typeof s> => !!s);
  for (const s of sections) {
    const walk = (v: unknown, path: string) => {
      if (Array.isArray(v)) { v.forEach((x, i) => walk(x, `${path}.${i}`)); return; }
      if (!isObj(v)) return;
      if (typeof v.src === 'string' && ('width' in v || 'alt' in v)) { out.push({ sectionId: s.id, path, own: own(v.src) }); return; }
      for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
    };
    walk(s.props, '');
  }
  for (const c of site.collections) for (const f of c.fields.filter((x) => x.type === 'image')) for (const it of c.items) {
    const v = it.data[f.key];
    const src = isObj(v) ? String(v.src ?? '') : typeof v === 'string' ? v : '';
    if (src) out.push({ own: own(src) });
  }
  return out;
}

export function readiness(site: Site, locale: string, lang: UiLang): ReadyItem[] {
  const T = (r: string, e: string) => pick(lang, r, e);
  const orig = templateTexts(site);
  const mine = (v: unknown) => { const s = t(v as Record<string, string>, locale)?.trim() ?? ''; return s.length > 0 && !orig.has(s); };
  const items: ReadyItem[] = [];
  const header = site.layout.header;
  if (header) {
    const logo = isObj(header.props.logo) ? String(header.props.logo.src ?? '') : '';
    items.push({ id: 'name', done: mine(header.props.logoText) || logo.startsWith('/assets/uploads/'), label: T('Название или логотип в шапке', 'Name or logo in the header'),
      go: () => { select(header.id); requestFocus({ panel: 'inspector', path: 'logoText' }); } });
  }
  const home = site.pages[0]!;
  const hero = home.sections.find((s) => s.type === 'hero' && !s.hidden);
  const kit = hero && kitFor(hero.variant);
  if (hero && kit) {
    // A whole-page template: its name, texts and photos are kept as overrides in props.kit (see estates/kit.ts).
    const st = kitState(hero.props);
    const named = kitBrand(kit.manifest, st) !== kitBrand(kit.manifest, {});
    items.push({ id: 'hero', done: named, label: T('Своё название', 'Your own name'),
      go: () => { select(hero.id); requestFocus({ panel: 'inspector', path: 'kit.brand.name' }); } });
    const n = Object.keys(st.photos ?? {}).filter((k) => kit.manifest.photos.includes(k)).length;
    items.push({ id: 'photos', done: n === kit.manifest.photos.length, label: T('Свои фото', 'Your own photos'), detail: `${n} ${T('из', 'of')} ${kit.manifest.photos.length}`,
      go: () => { select(hero.id); requestFocus({ panel: 'inspector', path: `kit.photos.${kit.manifest.photos.find((k) => !st.photos?.[k]) ?? kit.manifest.photos[0]}` }); } });
  }
  if (hero && !kit) items.push({ id: 'hero', done: mine(hero.props.heading), label: T('Свой главный заголовок', 'Your own main heading'),
    go: () => { select(hero.id); requestFocus({ panel: 'inspector', path: 'heading' }); } });
  const ph = kit ? [] : photos(site);
  if (ph.length) {
    const n = ph.filter((p) => p.own).length;
    const next = ph.find((p) => !p.own);
    items.push({ id: 'photos', done: n === ph.length, label: T('Свои фото', 'Your own photos'), detail: `${n} ${T('из', 'of')} ${ph.length}`,
      go: () => { if (next?.sectionId && next.path) { select(next.sectionId); requestFocus({ panel: 'inspector', path: next.path }); } else setPanel('data'); } });
  }
  const demo = site.pages.flatMap((p) => p.sections.filter((s) => !s.hidden && isDemo(s)));
  items.push({ id: 'demo', done: demo.length === 0, label: T('Примеры из шаблона заменены', 'Template examples replaced'), detail: demo.length ? T(`осталось ${demo.length}`, `${demo.length} left`) : undefined,
    go: () => { if (demo[0]) select(demo[0].id); } });
  const org = site.seo.organization;
  items.push({ id: 'contacts', done: !!(org.email || org.phone), label: T('Контакты для поиска (почта или телефон)', 'Contacts for search (email or phone)'), go: () => setPanel('seo') });
  items.push({ id: 'seo', done: mine(home.description), label: T('Своё описание сайта для Google и Яндекса', 'Your own site description for search engines'), go: () => setPanel('seo') });
  return items;
}

export function useReadiness() {
  const site = useApp((s) => s.site)!;
  const locale = useApp((s) => s.locale);
  const lang = useApp((s) => s.lang);
  return useMemo(() => readiness(site, locale, lang), [site, locale, lang]);
}

export function ReadinessCard() {
  const lang = useApp((s) => s.lang);
  const items = useReadiness();
  const done = items.filter((i) => i.done).length;
  const pct = Math.round((done / Math.max(1, items.length)) * 100);
  const T = (r: string, e: string) => pick(lang, r, e);
  return (
    <section className="mb-4 rounded-xl bg-slate-800/50 p-3 ring-1 ring-slate-800" aria-labelledby="wb-ready-h">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <h3 id="wb-ready-h" className="text-sm font-semibold text-white">{T('Готовность сайта', 'Site readiness')}</h3>
        <span className="text-xs font-semibold tabular-nums text-indigo-200">{pct}%</span>
      </div>
      <div className="mb-3 h-2 overflow-hidden rounded-full" style={{ background: '#cbd5e1' }} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={T('Готовность сайта', 'Site readiness')}>
        <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, background: '#10b981' }} />
      </div>
      <ul className="space-y-1">
        {items.map((i) => (
          <li key={i.id}>
            <button type="button" onClick={i.go} className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-xs hover:bg-slate-800">
              <span aria-hidden="true" className={cls('grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] font-bold', i.done ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-slate-300')}>{i.done ? '✓' : ''}</span>
              <span className={cls('flex-1', i.done ? 'text-slate-400' : 'text-slate-100')}>{i.label}{i.detail ? <span className="text-slate-400"> · {i.detail}</span> : null}<span className="sr-only">{i.done ? T(' — готово', ' — done') : T(' — ещё не сделано', ' — not done yet')}</span></span>
              {!i.done ? <span aria-hidden="true" className="text-indigo-300">→</span> : null}
            </button>
          </li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] text-slate-500">{T('Нажмите на пункт — откроется место, где это меняется.', 'Tap a line to open the place where it is changed.')}</p>
    </section>
  );
}

/** Compact percentage for the editor header; opens the checklist. */
export function ReadinessPill({ onOpen }: { onOpen: () => void }) {
  const lang = useApp((s) => s.lang);
  const items = useReadiness();
  const pct = Math.round((items.filter((i) => i.done).length / Math.max(1, items.length)) * 100);
  return (
    <button type="button" onClick={onOpen} className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-slate-200 ring-1 ring-slate-800 hover:bg-slate-800" title={pick(lang, 'Что ещё сделать своим', 'What is left to make your own')}>
      <span aria-hidden="true" className="relative h-1.5 w-10 overflow-hidden rounded-full" style={{ background: '#cbd5e1' }}><span className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${pct}%`, background: '#10b981' }} /></span>
      {pick(lang, 'Готовность', 'Ready')} {pct}%
    </button>
  );
}
