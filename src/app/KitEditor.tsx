/**
 * Panel of a kit template (AZULEJO MAR, KOJI): texts, lists and prices, photos, colours and pages of the template.
 * Only content and colours change; the template code (booking, cart, calculators, delivery) stays as it is, so every
 * function keeps working. Changes are stored as overrides in the section's `props.kit` (see catalogue/estates/kit.ts).
 */
import { Fragment, useEffect, useMemo, useState, type ReactNode } from 'react';
import { findSection, THEME_PRESETS, updateSection, type ColorTokens, type Section } from '../core';
import { isL, isObj, kitColors, kitOver, kitBrand, kitOwnPhotoSrc, kitPhotoSrc, kitProgress, kitRename, kitState, type KitHints, type KitManifest, type KitState, type LText } from '../catalogue/estates/kit';
import { FOCUS_EVENT, PEEK_EVENT, peekFocus } from './focus';
import { ImageField } from './Inspector';
import { getState, toast, update, useApp } from './store';
import { Button, Field, Input, Select, Textarea, cls } from './ui';
import { pick } from './i18n';

type Pair = readonly [string, string];
type Tab = 'texts' | 'data' | 'photos' | 'colors' | 'pages';

// Readable names of the content fields the templates use.
const FIELD: Record<string, Pair> = {
  name: ['Name', 'Название'], short: ['Short name', 'Короткое название'], tagline: ['Tagline', 'Слоган'], city: ['City / area', 'Город / район'],
  founded: ['Founded', 'Год основания'], currency: ['Currency sign', 'Знак валюты'], phone: ['Phone', 'Телефон'], email: ['Email', 'Email'],
  address: ['Address', 'Адрес'], instagram: ['Instagram', 'Instagram'], telegram: ['Telegram', 'Telegram'], hours: ['Opening hours', 'Часы работы'],
  day: ['Day', 'День'], open: ['Opens', 'Открытие'], close: ['Closes', 'Закрытие'], cat: ['Menu section', 'Раздел меню'], desc: ['Description', 'Описание'],
  price: ['Price', 'Цена'], img: ['Photo', 'Фото'], src: ['Photo', 'Фото'], alt: ['Photo caption', 'Подпись к фото'], tags: ['Labels', 'Метки'],
  allergens: ['Allergens', 'Аллергены'], kcal: ['Calories, kcal', 'Калорийность, ккал'], chef: ['Chef’s pick', 'Выбор шефа'], hit: ['Bestseller', 'Хит'],
  spice: ['Heat (0–3)', 'Острота (0–3)'], veg: ['Vegetarian', 'Вегетарианское'], origin: ['Origin', 'Откуда'], pricePerKg: ['Price per kg', 'Цена за кг'],
  left: ['Left today', 'Осталось сегодня'], extra: ['Extra charge', 'Доплата'], region: ['Region', 'Регион'], type: ['Type', 'Тип'], glass: ['Glass', 'Бокал'],
  bottle: ['Bottle', 'Бутылка'], notes: ['Tasting notes', 'Ноты'], body: ['Body (1–5)', 'Тело (1–5)'], sweet: ['Sweetness (1–5)', 'Сладость (1–5)'],
  pair: ['Goes with', 'Подходит к'], date: ['Date', 'Дата'], time: ['Time', 'Время'], title: ['Title', 'Заголовок'], seats: ['Seats', 'Мест'],
  year: ['Year', 'Год'], text: ['Text', 'Текст'], tall: ['Tall photo', 'Вертикальное фото'], q: ['Question', 'Вопрос'], a: ['Answer', 'Ответ'],
  zone: ['Area', 'Зона'], base: ['Base price', 'Базовая цена'], broths: ['Broths', 'Бульоны'], noodles: ['Noodles', 'Лапша'], firmness: ['Noodle firmness', 'Упругость лапши'],
  toppings: ['Toppings', 'Топпинги'], note: ['Note', 'Пояснение'], color: ['Colour on the bowl', 'Цвет в миске'], freeFrom: ['Free delivery from', 'Бесплатно от'],
  minOrder: ['Minimum order', 'Минимальный заказ'], zones: ['Delivery areas', 'Зоны доставки'], fee: ['Delivery price', 'Цена доставки'], eta: ['Delivery time', 'Время доставки'],
  guests: ['Guests', 'Гостей'], role: ['Role', 'Роль'], stamps: ['Stamps to a reward', 'Штампов до подарка'], reward: ['Reward', 'Подарок'], levels: ['Levels', 'Уровни'],
  counter: ['Counter seats', 'Мест у стойки'], booths: ['Booths', 'Кабинки'], kanji: ['Kanji', 'Иероглиф'],
};
const TITLE_KEYS = ['name', 'title', 'q', 'year', 'day', 'id'];

/** `*.id` matches the end of a path; `tables.*.x` matches segment by segment. */
function matches(pattern: string, path: string): boolean {
  const p = pattern.split('.'), s = path.split('.');
  if (p[0] === '*' && p.length < s.length) return matches(p.join('.'), s.slice(s.length - p.length).join('.'));
  return p.length === s.length && p.every((x, i) => x === '*' || x === s[i]);
}
const norm = (path: string) => path.replace(/\.\d+(?=\.|$)/g, '.*');

/** Every code value (tags, zones…) at each normalised path of the template content: the options of a code field. */
function codeOptions(content: unknown): Map<string, Set<string>> {
  const out = new Map<string, Set<string>>();
  const walk = (v: unknown, path: string) => {
    if (typeof v === 'string' && /^[a-z][a-z0-9-]*$/.test(v)) { const k = norm(path); if (!out.has(k)) out.set(k, new Set()); out.get(k)!.add(v); }
    else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${path}.${i}`));
    else if (isObj(v) && !isL(v)) for (const [k, x] of Object.entries(v)) walk(x, path ? `${path}.${k}` : k);
  };
  walk(content, '');
  return out;
}

function fresh(item: unknown, list: unknown[]): unknown {
  const copy = structuredClone(item);
  if (isObj(copy)) {
    if (typeof copy.id === 'string') {
      const ids = new Set(list.map((x) => (isObj(x) ? x.id : undefined)));
      const stem = copy.id.replace(/\d+$/, '') || 'item';
      let n = list.length + 1;
      while (ids.has(`${stem}${n}`)) n++;
      copy.id = `${stem}${n}`;
    }
    for (const k of ['name', 'title', 'q']) if (k in copy) copy[k] = isL(copy[k]) || typeof copy[k] === 'string' ? { en: 'New item', ru: 'Новая позиция' } : copy[k];
  }
  return copy;
}

export function KitEditor({ section, kit }: { section: Section; kit: { manifest: KitManifest; hints: KitHints } }) {
  const site = useApp((s) => s.site)!;
  const locale = useApp((s) => s.locale);
  const lang = useApp((s) => s.lang);
  const pro = useApp((s) => s.mode) === 'pro';
  const { manifest, hints } = kit;
  const loc = locale === 'ru' ? 'ru' : 'en';
  const T = (r: string, e: string) => pick(lang, r, e);
  const P = (pair: Pair | undefined, fallback = '') => (pair ? pick(lang, pair[1], pair[0]) : fallback);
  const state = kitState(section.props);
  const [tab, setTab] = useState<Tab>('texts');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState('');
  const options = useMemo(() => codeOptions(manifest.content), [manifest]);
  const id = section.variant;

  // A text or photo picked on the canvas opens its tab and scrolls the matching field into view.
  useEffect(() => {
    const scrollToField = (path: string) => {
      requestAnimationFrame(() => {
        const el = document.querySelector(`[data-wb-path="${CSS.escape(path)}"]`);
        if (!el) return;
        const details = el.closest('details');
        if (details && !details.open) details.open = true;
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    };
    const open = (path: string | undefined) => {
      if (!path) return;
      if (path.startsWith('kit.t.') || path.startsWith('kit.brand.')) { setTab('texts'); setQuery(''); setPage(''); scrollToField(path); }
      if (path.startsWith('kit.photos.')) { setTab('photos'); scrollToField(path); }
    };
    const f = peekFocus(); if (f?.panel === 'inspector') open(f.path);
    const onFocus = (e: Event) => { const d = (e as CustomEvent<{ panel: string; path?: string }>).detail; if (d?.panel === 'inspector') open(d.path); };
    const onPeek = (e: Event) => open((e as CustomEvent<string>).detail);
    window.addEventListener(FOCUS_EVENT, onFocus);
    window.addEventListener(PEEK_EVENT, onPeek);
    return () => { window.removeEventListener(FOCUS_EVENT, onFocus); window.removeEventListener(PEEK_EVENT, onPeek); };
  }, []);

  /** Always edits the latest version of the section (several fields can be committed one after another). */
  const save = (change: (kit: KitState) => KitState) => {
    const cur = getState().site!;
    const sec = findSection(cur, section.id)?.section;
    if (!sec) return;
    update(updateSection(cur, section.id, { props: { ...sec.props, kit: change(structuredClone(kitState(sec.props))) } }));
  };

  const progress = kitProgress(manifest, state);
  const hasData = Object.keys(manifest.content).length > 0;
  const hasPages = manifest.pages.some((p) => p.id !== 'home');
  const tabs: [Tab, string][] = [
    ['texts', T('Тексты', 'Texts')],
    ...(hasData ? ([['data', T('Меню и цены', 'Menu & prices')]] as [Tab, string][]) : []),
    ['photos', T('Фото', 'Photos')],
    ['colors', T('Цвета', 'Colours')],
    ...(hasPages ? ([['pages', T('Страницы', 'Pages')]] as [Tab, string][]) : []),
  ];

  // ---------------- texts ----------------
  const textValue = (k: string, def: string) => { const o = state.t?.[k]; return (o && (o[loc] ?? (typeof o === 'string' ? o : undefined))) ?? def; };
  const setText = (k: string, def: string, v: string) => save((s) => {
    const t = { ...(s.t ?? {}) };
    const next: LText = { ...(t[k] ?? {}) };
    if (v === def) delete next[loc]; else next[loc] = v;
    if (Object.keys(next).length) t[k] = next; else delete t[k];
    return { ...s, t };
  });
  const q = query.trim().toLowerCase();
  const texts = manifest.texts.filter((x) => (!page || x.page === page) && (!q || `${x.en} ${x.ru} ${textValue(x.k, x[loc])}`.toLowerCase().includes(q)));
  const byPage = new Map<string, typeof texts>();
  for (const x of texts) { if (!byPage.has(x.page)) byPage.set(x.page, []); byPage.get(x.page)!.push(x); }
  const pageIds = [...new Set(manifest.texts.map((x) => x.page))];

  // ---------------- content ----------------
  const top = (key: string) => kitOver(manifest.content[key], state.d?.[key]);
  const setTop = (key: string, value: unknown) => save((s) => ({ ...s, d: { ...(s.d ?? {}), [key]: value } }));
  const resetTop = (key: string) => save((s) => { const d = { ...(s.d ?? {}) }; delete d[key]; return { ...s, d }; });

  function leaf(path: string, value: unknown, onChange: (v: unknown) => void) {
    const key = path.split('.').filter((x) => !/^\d+$/.test(x)).pop() ?? path;
    const label = P(FIELD[key], key);
    const n = norm(path);
    const refKey = Object.entries(hints.refs).find(([p]) => matches(p, n))?.[1];
    if (refKey) {
      const list = (top(refKey) as unknown[]).filter((x) => isObj(x) && x.id !== 'all') as Record<string, unknown>[];
      return <Field label={label}>{(fid) => <Select id={fid} value={String(value)} onChange={(e) => onChange(e.target.value)}>{list.map((x) => <option key={String(x.id)} value={String(x.id)}>{String(isL(x.name) ? x.name[loc] ?? x.id : x.name ?? x.id)}</option>)}</Select>}</Field>;
    }
    if (isL(value)) {
      const v = value[loc] ?? '';
      const long = Math.max(v.length, value.en?.length ?? 0) > 70;
      return <Field label={label}>{(fid) => long
        ? <Textarea id={fid} key={v} defaultValue={v} onBlur={(e) => e.target.value !== v && onChange({ ...value, [loc]: e.target.value })} />
        : <Input id={fid} key={v} defaultValue={v} onBlur={(e) => e.target.value !== v && onChange({ ...value, [loc]: e.target.value })} />}</Field>;
    }
    if (typeof value === 'boolean') return <label className="mb-3 flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" className="accent-indigo-500" checked={value} onChange={(e) => onChange(e.target.checked)} />{label}</label>;
    if (typeof value === 'number') return <Field label={label}>{(fid) => <Input id={fid} key={value} type="number" defaultValue={value} step="any" onBlur={(e) => { const x = Number(e.target.value); if (e.target.value !== '' && Number.isFinite(x) && x !== value) onChange(x); }} />}</Field>;
    if (typeof value === 'string' && value.startsWith('@img:')) {
      return <Field label={label} hint={T('Само фото меняется во вкладке «Фото».', 'The photo itself is changed in the Photos tab.')}>{(fid) => <Select id={fid} value={value.slice(5).replace(/\.(?:webp|jpg)$/, '')} onChange={(e) => onChange(`@img:${e.target.value}.${hints.photoExt ?? 'webp'}`)}>{manifest.photos.map((p) => <option key={p} value={p}>{p}</option>)}</Select>}</Field>;
    }
    if (typeof value === 'string' && options.get(n) && /^[a-z][a-z0-9-]*$/.test(value)) {
      return <Field label={label}>{(fid) => <Select id={fid} value={value} onChange={(e) => onChange(e.target.value)}>{[...options.get(n)!].map((c) => <option key={c} value={c}>{P(hints.codes[c], c)}</option>)}</Select>}</Field>;
    }
    if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) return <Field label={label}>{(fid) => <input id={fid} type="color" className="h-9 w-14 rounded border border-slate-700 bg-slate-900" value={value} onChange={(e) => onChange(e.target.value.toUpperCase())} />}</Field>;
    if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return <Field label={label}>{(fid) => <Input id={fid} type="date" value={value} onChange={(e) => e.target.value && onChange(e.target.value)} />}</Field>;
    const text = value === null ? '' : String(value ?? '');
    return <Field label={label} hint={value === null || /^(open|close)$/.test(key) ? T('Пусто — выходной.', 'Empty — closed that day.') : T('Одно значение для всех языков.', 'One value for every language.')}>{(fid) => <Input id={fid} key={text} defaultValue={text} onBlur={(e) => { const x = e.target.value.trim(); if (x !== text) onChange(x === '' && (value === null || /^(open|close)$/.test(key)) ? null : x); }} />}</Field>;
  }

  function node(path: string, value: unknown, onChange: (v: unknown) => void, depth: number): ReactNode {
    const n = norm(path);
    if (hints.locked.some((p) => matches(p, n) || matches(p, path))) return null;
    if (Array.isArray(value)) {
      const key = path.split('.').pop() ?? '';
      const codes = options.get(`${n}.*`);
      const refKey = Object.entries(hints.refs).find(([p]) => matches(p, `${n}.*`))?.[1];
      if (refKey || (codes && value.every((x) => typeof x === 'string'))) {
        const all = refKey ? (top(refKey) as Record<string, unknown>[]).filter((x) => x.id !== 'all').map((x) => [String(x.id), String(isL(x.name) ? x.name[loc] : x.name)] as const) : [...codes!].map((c) => [c, P(hints.codes[c], c)] as const);
        return (
          <fieldset className="mb-3"><legend className="mb-1 text-xs font-semibold text-slate-300">{P(FIELD[key], key)}</legend>
            <div className="flex flex-wrap gap-1.5">{all.map(([c, name]) => { const on = value.includes(c); return <button key={c} type="button" aria-pressed={on} onClick={() => onChange(on ? value.filter((x) => x !== c) : [...value, c])} className={cls('rounded-full px-2.5 py-1 text-xs ring-1', on ? 'bg-indigo-600 text-white ring-indigo-500' : 'text-slate-300 ring-slate-700')}>{name}</button>; })}</div>
          </fieldset>
        );
      }
      const fixed = !pro || hints.fixed.some((p) => matches(p, n));
      const objects = value.some((x) => isObj(x) && !isL(x));
      return (
        <div className={cls(depth > 0 && 'mb-3 rounded-lg border border-slate-800 p-2')}>
          {depth > 0 ? <p className="mb-2 text-xs font-semibold text-slate-300">{P(FIELD[key], key)}</p> : null}
          {value.map((item, i) => {
            const title = objects && isObj(item) ? TITLE_KEYS.map((k) => item[k]).find((v) => v !== undefined && v !== null) : undefined;
            const name = title === undefined ? `${i + 1}` : String(isL(title) ? title[loc] ?? '' : title);
            const set = (v: unknown) => { const next = value.slice(); next[i] = v; onChange(next); };
            const tools = fixed ? null : (
              <span className="flex shrink-0 gap-0.5">
                <Button size="sm" variant="ghost" disabled={i === 0} aria-label={T('Выше', 'Up')} onClick={() => { const next = value.slice(); [next[i - 1], next[i]] = [next[i], next[i - 1]]; onChange(next); }}>↑</Button>
                <Button size="sm" variant="ghost" disabled={i === value.length - 1} aria-label={T('Ниже', 'Down')} onClick={() => { const next = value.slice(); [next[i + 1], next[i]] = [next[i], next[i + 1]]; onChange(next); }}>↓</Button>
                <Button size="sm" variant="ghost" aria-label={T('Копия', 'Duplicate')} onClick={() => { const next = value.slice(); next.splice(i + 1, 0, fresh(item, value)); onChange(next); }}>⧉</Button>
                <Button size="sm" variant="ghost" disabled={value.length <= 1} aria-label={T('Удалить', 'Delete')} onClick={() => { onChange(value.filter((_, j) => j !== i)); toast(T('Удалено. Вернуть — кнопка ↶.', 'Deleted. Undo with ↶.')); }}>✕</Button>
              </span>
            );
            if (!objects) return <div key={i} className="flex items-start gap-1"><div className="min-w-0 flex-1">{node(`${path}.${i}`, item, set, depth + 1)}</div>{tools}</div>;
            return (
              <details key={i} className="mb-1.5 rounded-lg bg-slate-900/60 ring-1 ring-slate-800">
                <summary className="flex cursor-pointer items-center gap-2 px-2 py-1.5 text-sm text-slate-200"><span className="min-w-0 flex-1 truncate">{name}</span>{tools}</summary>
                <div className="px-2 pb-1">{node(`${path}.${i}`, item, set, depth + 1)}</div>
              </details>
            );
          })}
          {fixed ? null : <Button size="sm" variant="secondary" className="mt-1" onClick={() => onChange([...value, fresh(value[value.length - 1] ?? {}, value)])}>+ {T('Добавить', 'Add')}</Button>}
        </div>
      );
    }
    if (isObj(value) && !isL(value)) {
      return <>{Object.entries(value).map(([k, v]) => <Fragment key={k}>{node(`${path}.${k}`, v, (x) => onChange({ ...value, [k]: x }), depth + 1)}</Fragment>)}</>;
    }
    return leaf(path, value, onChange);
  }

  // ---------------- colours ----------------
  const chosen = state.colors ?? {};
  const effective = kitColors(manifest, hints, chosen);
  const colorOf = (v: string) => effective[v] ?? chosen[v] ?? manifest.colors.find((c) => c.var === v)?.value ?? '#000000';

  return (
    <div className="pb-6">
      <div className="border-b border-slate-800 px-4 py-3">
        <p className="text-sm font-semibold text-white">{T('Шаблон', 'Template')}: {site.meta.name}</p>
        <p className="mt-1 text-[11px] leading-snug text-slate-400">{T('Нажмите на текст на холсте и печатайте. Меню, цены, часы, фото и цвета — во вкладках ниже. Бронь, корзина, калькуляторы и заявки продолжают работать: меняется только содержимое.', 'Click any text on the canvas and type. Menu, prices, hours, photos and colours are in the tabs below. Booking, cart, calculators and requests keep working: only the content changes.')}</p>
        <p className="mt-2 text-[11px] text-slate-300">{T('Заменено своим', 'Replaced with yours')}: {T('тексты', 'texts')} {progress.changedTexts}/{progress.texts} · {T('фото', 'photos')} {progress.changedPhotos}/{progress.photos} · {T('списки', 'lists')} {progress.lists}</p>
      </div>
      <nav className="sticky top-0 z-10 flex flex-wrap gap-1 border-b border-slate-800 bg-slate-900 px-3 py-2" aria-label={T('Разделы шаблона', 'Template sections')}>
        {tabs.map(([t, label]) => <button key={t} type="button" aria-pressed={tab === t} onClick={() => setTab(t)} className={cls('shrink-0 rounded-md px-2.5 py-1 text-xs font-semibold', tab === t ? 'bg-indigo-600 text-white' : 'text-slate-300 hover:bg-slate-800')}>{label}</button>)}
      </nav>

      {tab === 'texts' ? (
        <div className="px-4 py-3">
          {isObj(manifest.content.brand) ? (
            <div className="mb-3 rounded-lg bg-slate-900/60 p-2 ring-1 ring-slate-800">
              {(['name', 'kanji'] as const).filter((f) => f === 'name' || (manifest.content.brand as Record<string, unknown> | undefined)?.kanji).map((f) => {
                const v = kitBrand(manifest, state, f);
                return (
                  <Field key={f} label={f === 'name' ? T('Название заведения', 'Venue name') : T('Знак (иероглиф)', 'Sign (character)')} path={`kit.brand.${f}`}
                    hint={f === 'name' ? T('Меняется сразу везде: заголовок, шапка, подвал, чеки и письма.', 'Changes everywhere at once: heading, header, footer, receipts and messages.') : undefined}>
                    {(fid) => <Input id={fid} key={v} defaultValue={v} maxLength={f === 'name' ? 40 : 4} onBlur={(e) => { const x = e.target.value.trim(); if (x && x !== v) save((k) => kitRename(manifest, hints, k, x, f)); }} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />}
                  </Field>
                );
              })}
            </div>
          ) : null}
          <div className="mb-3 flex gap-2">
            <Input type="search" placeholder={T('Найти текст…', 'Find text…')} value={query} onChange={(e) => setQuery(e.target.value)} aria-label={T('Найти текст', 'Find text')} />
            {pageIds.length > 1 ? (
              <Select value={page} onChange={(e) => setPage(e.target.value)} aria-label={T('Страница', 'Page')} className="max-w-[45%]">
                <option value="">{T('Все страницы', 'All pages')}</option>
                {pageIds.map((p) => <option key={p} value={p}>{P(hints.pages[p], p)}</option>)}
              </Select>
            ) : null}
          </div>
          {texts.length === 0 ? <p className="text-xs text-slate-400">{T('Ничего не найдено.', 'Nothing found.')}</p> : null}
          {[...byPage].map(([p, list]) => (
            <details key={p} open={!!q || !!page || byPage.size === 1} className="mb-2 rounded-lg ring-1 ring-slate-800">
              <summary className="cursor-pointer px-3 py-2 text-xs font-bold uppercase tracking-wider text-slate-400">{P(hints.pages[p], p)} · {list.length}</summary>
              <div className="px-3 pb-1">
                {list.map((x) => {
                  const def = x[loc];
                  const v = textValue(x.k, def);
                  const changed = v !== def;
                  const long = def.length > 70 || def.includes('\n');
                  return (
                    <Field key={x.k} path={`kit.t.${x.k}`} label={def.length > 48 ? `${def.slice(0, 46)}…` : def}>
                      {(fid) => (
                        <div className="flex items-start gap-1">
                          {long
                            ? <Textarea id={fid} key={v} defaultValue={v} onBlur={(e) => e.target.value !== v && setText(x.k, def, e.target.value)} />
                            : <Input id={fid} key={v} defaultValue={v} onBlur={(e) => e.target.value !== v && setText(x.k, def, e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') (e.target as HTMLInputElement).blur(); }} />}
                          {changed ? <Button size="sm" variant="ghost" title={T('Вернуть текст шаблона', 'Back to the template text')} aria-label={T('Вернуть текст шаблона', 'Back to the template text')} onClick={() => setText(x.k, def, def)}>↺</Button> : null}
                        </div>
                      )}
                    </Field>
                  );
                })}
              </div>
            </details>
          ))}
        </div>
      ) : null}

      {tab === 'data' && hasData ? (
        <div className="px-4 py-3">
          <p className="mb-3 text-[11px] text-slate-400">
            {pro
              ? T('Позиции можно добавлять, удалять и переставлять. Цены, фильтры, корзина и счёт пересчитываются сами.', 'Items can be added, removed and reordered. Prices, filters, cart and bill update by themselves.')
              : T('Редактируйте названия, цены и контакты. Добавление, удаление и перестановка позиций доступны в режиме «Гибкая настройка».', 'Edit names, prices and contacts. Adding, removing and reordering items is available in Flexible editing.')}
          </p>
          {Object.keys(manifest.content).map((key) => (
            <details key={key} className="mb-2 rounded-lg ring-1 ring-slate-800">
              <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-sm font-semibold text-slate-200">
                <span>{P(hints.groups[key], key)}</span>
                {state.d?.[key] !== undefined ? <Button size="sm" variant="ghost" title={T('Вернуть как в шаблоне', 'Back to the template')} onClick={(e) => { e.preventDefault(); resetTop(key); }}>↺</Button> : null}
              </summary>
              <div className="px-3 pb-2">{node(key, top(key), (v) => setTop(key, v), 0)}</div>
            </details>
          ))}
        </div>
      ) : null}

      {tab === 'photos' ? (
        <div className="px-4 py-3">
          <p className="mb-3 text-[11px] text-slate-400">{T('Каждое фото заменяется везде, где шаблон его показывает. Кадр подстраивается под блок.', 'Each photo is replaced everywhere the template shows it. The crop fits the block.')}</p>
          {manifest.photos.map((name) => {
            const own = state.photos?.[name];
            const value = own ? { src: kitOwnPhotoSrc(id, name, own.src), focus: own.focus, alt: {} } : { src: kitPhotoSrc(id, hints, name), alt: {} };
            return (
              <ImageField slot={name.startsWith('data:') ? 'source' : 'focus'} key={name} label={P(hints.photos?.[name], name)} value={value} site={site} locale={locale} lang={lang} pro={pro} path={`kit.photos.${name}`}
                reset={own ? T('Вернуть фото шаблона', 'Back to the template photo') : undefined}
                onChange={(v) => save((s) => {
                  const photos = { ...(s.photos ?? {}) };
                  const img = isObj(v) ? v : null;
                  if (!img || (img.src === value.src && !img.focus && !own)) delete photos[name];
                  else photos[name] = { src: String(img.src), focus: isObj(img.focus) ? (img.focus as { x: number; y: number }) : undefined };
                  return { ...s, photos };
                })} />
            );
          })}
        </div>
      ) : null}

      {tab === 'colors' ? (
        <div className="px-4 py-3">
          <p className="mb-3 text-[11px] text-slate-400">{T('Текст остаётся читаемым: если сочетание слишком бледное, цвет текста подправляется сам. Шрифты меняются во вкладке «Тема».', 'Text stays readable: if a pair is too pale, the text colour is adjusted automatically. Fonts can be changed in the Theme tab.')}</p>
          {hints.themeMap ? (
            <div className="mb-4">
              <p className="mb-2 text-xs font-semibold text-slate-300">{T('Готовые палитры в 1 клик', 'One-click colour palettes')}</p>
              <div className="grid grid-cols-2 gap-2">
                {THEME_PRESETS.slice(0, 8).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      const nextColors: Record<string, string> = {};
                      for (const [token, cssVar] of Object.entries(hints.themeMap!) as [keyof ColorTokens, string | undefined][]) {
                        if (cssVar && preset.theme.colors[token]) nextColors[cssVar] = preset.theme.colors[token].toUpperCase();
                      }
                      save((s) => ({ ...s, colors: { ...(s.colors ?? {}), ...nextColors } }));
                    }}
                    className="rounded-xl p-2 text-left ring-1 ring-slate-800 transition hover:ring-indigo-400"
                    style={{ background: preset.theme.colors.background }}
                  >
                    <span className="flex gap-1">
                      {(['primary', 'secondary', 'accent', 'surface'] as const).map((c) => (
                        <span key={c} className="h-4 w-4 rounded-full ring-1 ring-black/10" style={{ background: preset.theme.colors[c] }} />
                      ))}
                    </span>
                    <span className="mt-1 block text-xs font-semibold" style={{ color: preset.theme.colors.text }}>{preset.label}</span>
                  </button>
                ))}
              </div>
              {Object.keys(chosen).length > 0 ? (
                <Button
                  size="sm"
                  variant="secondary"
                  className="mt-2.5 w-full"
                  onClick={() => {
                    save((s) => {
                      const next = { ...s };
                      delete next.colors;
                      return next;
                    });
                    toast(T('Цвета сброшены к оригиналу шаблона. Вернуть — ↶.', 'Colours reset to template default. Undo with ↶.'));
                  }}
                >
                  {T('Сбросить цвета шаблона', 'Reset template colours')}
                </Button>
              ) : null}
            </div>
          ) : null}

          {pro ? (
            <>
              <p className="mb-2 text-xs font-semibold text-slate-300">{T('Точная настройка каждого цвета (Про)', 'Individual colour tokens (Pro)')}</p>
              {hints.colors.map((c) => {
                const v = colorOf(c.var);
                const adjusted = chosen[c.var] && effective[c.var] && effective[c.var] !== chosen[c.var]!.toUpperCase();
                return (
                  <Field key={c.var} label={P(c.label)} hint={adjusted ? T('Подправлен для читаемости.', 'Adjusted for readability.') : undefined}>
                    {(fid) => (
                      <div className="flex items-center gap-2">
                        <input id={fid} type="color" className="h-9 w-12 shrink-0 rounded border border-slate-700 bg-slate-900" value={v} onChange={(e) => { const x = e.target.value.toUpperCase(); save((s) => ({ ...s, colors: { ...(s.colors ?? {}), [c.var]: x } })); }} />
                        <Input aria-label={`${c.var} hex`} value={v} onChange={(e) => { const x = e.target.value.trim().toUpperCase(); if (/^#[0-9A-F]{6}$/.test(x)) save((s) => ({ ...s, colors: { ...(s.colors ?? {}), [c.var]: x } })); }} />
                        {chosen[c.var] ? <Button size="sm" variant="ghost" aria-label={T('Сбросить цвет', 'Reset colour')} onClick={() => save((s) => { const colors = { ...(s.colors ?? {}) }; delete colors[c.var]; return { ...s, colors }; })}>↺</Button> : null}
                      </div>
                    )}
                  </Field>
                );
              })}
            </>
          ) : (
            <p className="rounded-lg bg-slate-900/60 p-2.5 text-[11px] text-slate-400 ring-1 ring-slate-800">
              {T('Точные hex-пикеры каждого цвета доступны в режиме «Гибкая настройка» вверху. Уже выбранные цвета при переключении режима сохраняются.', 'Exact hex pickers for each colour are available in Flexible editing at the top. Switching modes keeps all your colour choices.')}
            </p>
          )}
        </div>
      ) : null}

      {tab === 'pages' && hasPages ? (
        <div className="px-4 py-3">
          <p className="mb-3 text-[11px] text-slate-400">{T('Скрытая страница пропадает из меню и с кнопок, а её адрес ведёт на главную. Вернуть можно в любой момент.', 'A hidden page leaves the menu and the buttons, and its address leads home. You can bring it back any time.')}</p>
          {manifest.pages.filter((p) => p.id !== 'home').map((p) => {
            const hidden = (state.hidden ?? []).includes(p.id);
            return (
              <label key={p.id} className="mb-2 flex items-center gap-2 text-sm text-slate-200">
                <input type="checkbox" className="accent-indigo-500" checked={!hidden} onChange={(e) => save((s) => ({ ...s, hidden: e.target.checked ? (s.hidden ?? []).filter((x) => x !== p.id) : [...(s.hidden ?? []), p.id] }))} />
                {P(hints.pages[p.id], p.id)}
              </label>
            );
          })}
          <p className="mt-3 text-[11px] text-slate-400">{T('Языки сайта — во вкладке «Проект». Если язык один, переключатель EN/RU на сайте скрывается сам.', 'Site languages are in the Project tab. With one language the EN/RU switch hides by itself.')}</p>
        </div>
      ) : null}
    </div>
  );
}

/** The kit section of a site (the whole page of a kit template), if the site is one. */
export function kitSectionOf(sections: Section[], kitFor: (variant: string) => unknown): Section | undefined {
  return sections.find((s) => s.type === 'hero' && !!kitFor(s.variant));
}

