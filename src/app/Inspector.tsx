/** Section inspector. Beginner: content fields. Pro: + layout, grid, spacing, attributes and raw JSON. */
import { useState } from 'react';
import {
  findSection, ICONS, touch, isBuiltinArt, isObj, moveSection, duplicateSection, removeSection, Section as SectionSchema, SECTIONS, selectableVariants, setPath,
  slugify, updateSection, type FieldDef, type Section, type Site,
  addBlock, addColumn, BLOCK_KINDS, MAX_COLUMNS, moveBlockInColumn, moveBlockToColumn, readColumns, removeBlock, removeColumn, type Block, type BlockKind,
  confirmDemo, isDemo,
} from '../core';
import { getState, select, update, useApp } from './store';
import { Badge, Button, Field, Input, Section as Group, Select, Textarea, cls } from './ui';
import { workspaceDialog } from '../workspace/workspace-dialog.js';

function lt(v: unknown, locale: string): string { return isObj(v) && typeof v[locale] === 'string' ? (v[locale] as string) : ''; }

/** Upload an image into the project: stored as base64 asset with real intrinsic size (CLS-safe). */
async function uploadImage(): Promise<{ src: string; width: number; height: number } | null> {
  const st = getState();
  const f = await st.platform!.pickFile(['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', '.png', '.jpg', '.jpeg', '.webp', '.svg']);
  if (!f) return null;
  if (f.bytes.length > 4 * 1024 * 1024) { await workspaceDialog('Max 4 MB per image', { notice: true }); return null; }
  let mime = f.mime.startsWith('image/') ? f.mime : 'image/jpeg';
  let bin = '';
  for (let i = 0; i < f.bytes.length; i += 0x8000) bin += String.fromCharCode(...f.bytes.subarray(i, i + 0x8000));
  let data = btoa(bin);
  const load = (src: string) => new Promise<HTMLImageElement | null>((resolve) => { const img = new Image(); img.onload = () => resolve(img); img.onerror = () => resolve(null); img.src = src; });
  const img = await load(`data:${mime};base64,${data}`);
  let dims = { width: img?.naturalWidth || 1600, height: img?.naturalHeight || 1000 };
  // Raster images are resized to ≤ 2400 px and re-encoded (WebP, JPEG fallback) so a 3 MB photo does not
  // bloat site.json and every export (audit F15). SVG stays as is.
  const MAX = 2400;
  if (img && mime !== 'image/svg+xml' && (f.bytes.length > 400_000 || Math.max(dims.width, dims.height) > MAX)) {
    const k = Math.min(1, MAX / Math.max(dims.width, dims.height));
    const c = document.createElement('canvas');
    c.width = Math.round(dims.width * k); c.height = Math.round(dims.height * k);
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    let url = c.toDataURL('image/webp', 0.82);
    if (!url.startsWith('data:image/webp')) url = c.toDataURL('image/jpeg', 0.85);
    mime = url.slice(5, url.indexOf(';'));
    data = url.slice(url.indexOf(',') + 1);
    dims = { width: c.width, height: c.height };
  }
  const ext = mime === 'image/webp' ? 'webp' : mime === 'image/jpeg' ? 'jpg' : (f.name.split('.').pop() ?? 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `/assets/uploads/${slugify(f.name.replace(/\.[^.]+$/, '')) || 'image'}-${Date.now().toString(36)}.${ext}`;
  const site = getState().site!;
  // Transient: the caller sets the image field next, so asset + field are one undo step.
  update({ ...site, assets: [...site.assets, { path, mime, data }] }, { guard: false, transient: true });
  return { src: path, ...dims };
}

export function FieldEditor({ def, value, onChange, site, locale, lang, pro }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void; site: Site; locale: string; lang: 'ru' | 'en'; pro: boolean }) {
  const label = def.label[lang];
  if (def.pro && !pro) return null;
  switch (def.kind) {
    case 'text':
    case 'textarea': {
      const v = lt(value, locale);
      return (
        <Field label={label} count={def.max ? { n: v.length, max: def.max } : undefined}>
          {(id) => def.kind === 'text'
            ? <Input id={id} value={v} onChange={(e) => onChange({ ...(isObj(value) ? value : {}), [locale]: e.target.value })} />
            : <Textarea id={id} value={v} onChange={(e) => onChange({ ...(isObj(value) ? value : {}), [locale]: e.target.value })} />}
        </Field>
      );
    }
    case 'number':
      return <Field label={label}>{(id) => <Input id={id} type="number" value={typeof value === 'number' ? value : ''} onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))} />}</Field>;
    case 'boolean':
      return <label className="mb-3 flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-indigo-500" checked={value === true} onChange={(e) => onChange(e.target.checked)} />{label}</label>;
    case 'icon':
      return <Field label={label}>{(id) => <Select id={id} value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)}>{Object.keys(ICONS).map((k) => <option key={k}>{k}</option>)}</Select>}</Field>;
    case 'collection':
      return <Field label={label}>{(id) => <Select id={id} value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)}>{site.collections.map((c) => <option key={c.id} value={c.id}>{lt(c.label, locale) || c.id}</option>)}</Select>}</Field>;
    case 'form':
      return <Field label={label}>{(id) => <Select id={id} value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)}>{site.forms.map((f) => <option key={f.id}>{f.id}</option>)}</Select>}</Field>;
    case 'link': {
      const l = isObj(value) ? value : { label: {}, href: '' };
      const pages = site.pages.map((p) => (p.slug ? `/${p.slug}` : '/'));
      return (
        <fieldset className="mb-3 rounded-lg border border-slate-800 p-3">
          <legend className="px-1 text-xs font-semibold text-slate-300">{label}</legend>
          <Field label={lang === 'ru' ? 'Текст' : 'Label'} count={{ n: lt(l.label, locale).length, max: 40 }}>{(id) => <Input id={id} value={lt(l.label, locale)} onChange={(e) => onChange({ ...l, label: { ...(isObj(l.label) ? l.label : {}), [locale]: e.target.value } })} />}</Field>
          <Field label={lang === 'ru' ? 'Куда ведёт' : 'Destination'}>{(id) => (
            <>
              <Input id={id} list={`${id}-pages`} value={typeof l.href === 'string' ? l.href : ''} onChange={(e) => onChange({ ...l, href: e.target.value })} placeholder="/contact, #section, https://…" />
              <datalist id={`${id}-pages`}>{pages.map((p) => <option key={p} value={p} />)}</datalist>
            </>
          )}</Field>
          {pro ? <label className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" className="accent-indigo-500" checked={l.external === true} onChange={(e) => onChange({ ...l, external: e.target.checked })} />{lang === 'ru' ? 'Открывать в новой вкладке' : 'Open in a new tab'}</label> : null}
        </fieldset>
      );
    }
    case 'image': {
      const img = isObj(value) ? value : null;
      return (
        <fieldset className="mb-3 rounded-lg border border-slate-800 p-3">
          <legend className="px-1 text-xs font-semibold text-slate-300">{label}</legend>
          {img ? <p className="mb-2 truncate text-[11px] text-slate-400">{String(img.src)} · {String(img.width)}×{String(img.height)} {isBuiltinArt(String(img.src)) ? <Badge>built-in</Badge> : null}</p> : <p className="mb-2 text-xs text-slate-500">—</p>}
          <div className="mb-2 flex flex-wrap gap-2">
            <Button size="sm" variant="secondary" onClick={async () => { const up = await uploadImage(); if (up) onChange({ ...(img ?? {}), ...up, alt: img?.alt ?? {} }); }}>{lang === 'ru' ? 'Загрузить' : 'Upload'}</Button>
            {img ? <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{lang === 'ru' ? 'Убрать' : 'Remove'}</Button> : <Button size="sm" variant="ghost" onClick={() => onChange({ src: '/assets/img/wb-abstract-1.svg', width: 1600, height: 1000, alt: {} })}>{lang === 'ru' ? 'Иллюстрация' : 'Illustration'}</Button>}
          </div>
          {img ? <Field label={lang === 'ru' ? 'Alt-описание (для Google и незрячих)' : 'Alt text (Google & screen readers)'} count={{ n: lt(img.alt, locale).length, max: 125 }}>{(id) => <Input id={id} value={lt(img.alt, locale)} onChange={(e) => onChange({ ...img, alt: { ...(isObj(img.alt) ? img.alt : {}), [locale]: e.target.value } })} />}</Field> : null}
          {img && pro ? <label className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" className="accent-indigo-500" checked={img.priority === true} onChange={(e) => onChange({ ...img, priority: e.target.checked })} />LCP: fetchpriority=high</label> : null}
        </fieldset>
      );
    }
    case 'list': {
      const list = Array.isArray(value) ? (value as unknown[]) : [];
      const max = def.maxItems ?? 12;
      return (
        <fieldset className="mb-3 rounded-lg border border-slate-800 p-3">
          <legend className="px-1 text-xs font-semibold text-slate-300">{label} <span className="text-slate-500">({list.length}/{max})</span></legend>
          {list.map((item, i) => (
            <details key={i} className="mb-2 rounded-lg bg-slate-950/60 ring-1 ring-slate-800" open={list.length <= 2}>
              <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-xs text-slate-300">
                <span className="truncate">{i + 1}. {lt(isObj(item) ? (item.title ?? item.name ?? item.q ?? item.label ?? item.question ?? item.value ?? item.quote) : null, locale) || '—'}</span>
                <span className="flex gap-1">
                  <Button size="sm" variant="ghost" aria-label="Up" disabled={i === 0} onClick={(e) => { e.preventDefault(); const n = [...list]; [n[i - 1], n[i]] = [n[i]!, n[i - 1]!]; onChange(n); }}>↑</Button>
                  <Button size="sm" variant="ghost" aria-label="Delete" onClick={(e) => { e.preventDefault(); onChange(list.filter((_, j) => j !== i)); }}>✕</Button>
                </span>
              </summary>
              <div className="px-3 pb-2">
                {(def.item ?? []).map((sub) => <FieldEditor key={sub.key} def={sub} value={isObj(item) ? item[sub.key] : undefined} onChange={(v) => onChange(list.map((x, j) => (j === i ? { ...(isObj(x) ? x : {}), [sub.key]: v } : x)))} site={site} locale={locale} lang={lang} pro={pro} />)}
              </div>
            </details>
          ))}
          <Button size="sm" variant="secondary" disabled={list.length >= max} onClick={() => onChange([...list, structuredClone(isObj(list[list.length - 1]) ? list[list.length - 1] : {})])}>+ {lang === 'ru' ? 'Добавить' : 'Add'}</Button>
        </fieldset>
      );
    }
    case 'blocks':
      return <BlocksEditor label={label} value={value} onChange={onChange} site={site} locale={locale} lang={lang} pro={pro} />;
    default:
      return null;
  }
}

const KIND_LABEL: Record<BlockKind, [string, string]> = { heading: ['Заголовок', 'Heading'], text: ['Текст', 'Text'], image: ['Фото', 'Image'], button: ['Кнопка', 'Button'], link: ['Ссылка', 'Link'], list: ['Список', 'List'] };
const KIND_DEF: Record<BlockKind, FieldDef> = {
  heading: { key: 'text', label: { ru: 'Текст заголовка', en: 'Heading text' }, kind: 'text', max: 90 },
  text: { key: 'text', label: { ru: 'Текст', en: 'Text' }, kind: 'textarea', max: 1200 },
  list: { key: 'text', label: { ru: 'Пункты (по строке)', en: 'Items (one per line)' }, kind: 'textarea', max: 1200 },
  image: { key: 'image', label: { ru: 'Изображение', en: 'Image' }, kind: 'image' },
  button: { key: 'link', label: { ru: 'Кнопка', en: 'Button' }, kind: 'link' },
  link: { key: 'link', label: { ru: 'Ссылка', en: 'Link' }, kind: 'link' },
};

/** Columns & blocks: the columns are the grid positions; blocks move inside a column and between columns. */
function BlocksEditor({ label, value, onChange, site, locale, lang, pro }: { label: string; value: unknown; onChange: (v: unknown) => void; site: Site; locale: string; lang: 'ru' | 'en'; pro: boolean }) {
  const cols = readColumns({ cols: value });
  const T = (r: string, e: string) => (lang === 'ru' ? r : e);
  const L = (text: string) => Object.fromEntries(site.meta.locales.map((l) => [l, text]));
  const fresh = (kind: BlockKind): Block => {
    if (kind === 'image') return { kind, image: { src: '/assets/img/wb-abstract-1.svg', width: 1600, height: 1000, alt: {} } };
    if (kind === 'button' || kind === 'link') return { kind, link: { label: L(T('Подробнее', 'Learn more')), href: '/' } };
    return { kind, text: L(kind === 'heading' ? T('Новый заголовок', 'New heading') : kind === 'list' ? T('Пункт 1\nПункт 2', 'Item 1\nItem 2') : T('Новый текст', 'New text')) };
  };
  const preview = (b: Block) => lt(b.kind === 'button' || b.kind === 'link' ? b.link?.label : b.kind === 'image' ? (b.image?.alt as Record<string, string> | undefined) : b.text, locale).split('\n')[0] || '—';
  return (
    <fieldset className="mb-3 rounded-lg border border-slate-800 p-3">
      <legend className="px-1 text-xs font-semibold text-slate-300">{label}</legend>
      <p className="mb-2 text-[11px] text-slate-400">{T(`Позиции сетки: ${cols.length} колонк${cols.length === 1 ? 'а' : cols.length < 5 ? 'и' : ''}. На телефоне колонки идут друг под другом.`, `Grid positions: ${cols.length} column${cols.length === 1 ? '' : 's'}. On phones columns stack.`)}</p>
      {cols.map((c, ci) => (
        <div key={ci} className="mb-3 rounded-lg bg-slate-950/60 p-2 ring-1 ring-slate-800" role="group" aria-label={T(`Колонка ${ci + 1}`, `Column ${ci + 1}`)}>
          <div className="mb-1 flex items-center justify-between gap-2">
            <p className="text-xs font-semibold text-indigo-200">{T('Колонка', 'Column')} {ci + 1}</p>
            <Button size="sm" variant="ghost" disabled={cols.length <= 1} onClick={() => onChange(removeColumn(cols, ci))} aria-label={T(`Удалить колонку ${ci + 1} (блоки перейдут в соседнюю)`, `Remove column ${ci + 1} (blocks move to the neighbour)`)}>✕</Button>
          </div>
          {c.blocks.length === 0 ? <p className="mb-1 text-[11px] text-slate-500">{T('Пусто', 'Empty')}</p> : null}
          {c.blocks.map((b, bi) => {
            const def = KIND_DEF[b.kind];
            const field = def.key as 'text' | 'image' | 'link';
            return (
              <details key={bi} className="mb-1 rounded bg-slate-900 ring-1 ring-slate-800">
                <summary className="flex cursor-pointer items-center justify-between gap-1 px-2 py-1.5 text-xs text-slate-300">
                  <span className="truncate"><b>{T(...KIND_LABEL[b.kind])}</b> · {preview(b)}</span>
                  <span className="flex shrink-0 gap-0.5">
                    <Button size="sm" variant="ghost" aria-label={T('Блок выше', 'Block up')} disabled={bi === 0} onClick={(e) => { e.preventDefault(); onChange(moveBlockInColumn(cols, ci, bi, -1)); }}>↑</Button>
                    <Button size="sm" variant="ghost" aria-label={T('Блок ниже', 'Block down')} disabled={bi === c.blocks.length - 1} onClick={(e) => { e.preventDefault(); onChange(moveBlockInColumn(cols, ci, bi, 1)); }}>↓</Button>
                    <Button size="sm" variant="ghost" aria-label={T('В колонку слева', 'To the left column')} disabled={ci === 0} onClick={(e) => { e.preventDefault(); onChange(moveBlockToColumn(cols, ci, bi, ci - 1)); }}>←</Button>
                    <Button size="sm" variant="ghost" aria-label={T('В колонку справа', 'To the right column')} disabled={ci === cols.length - 1} onClick={(e) => { e.preventDefault(); onChange(moveBlockToColumn(cols, ci, bi, ci + 1)); }}>→</Button>
                    <Button size="sm" variant="ghost" aria-label={T('Удалить блок', 'Delete block')} onClick={(e) => { e.preventDefault(); onChange(removeBlock(cols, ci, bi)); }}>✕</Button>
                  </span>
                </summary>
                <div className="px-2 pb-2">
                  <FieldEditor def={def} value={b[field]} site={site} locale={locale} lang={lang} pro={pro} onChange={(v) => onChange(cols.map((x, i) => (i === ci ? { blocks: x.blocks.map((y, j) => (j === bi ? { ...y, [field]: v } : y)) } : x)))} />
                </div>
              </details>
            );
          })}
          <div className="mt-1 flex flex-wrap gap-1" role="group" aria-label={T(`Добавить блок в колонку ${ci + 1}`, `Add a block to column ${ci + 1}`)}>
            {BLOCK_KINDS.map((k) => <Button key={k} size="sm" variant="secondary" onClick={() => onChange(addBlock(cols, ci, fresh(k)))}>+ {T(...KIND_LABEL[k])}</Button>)}
          </div>
        </div>
      ))}
      <Button size="sm" variant="secondary" disabled={cols.length >= MAX_COLUMNS} onClick={() => onChange(addColumn(cols))}>+ {T('Колонка', 'Column')}</Button>
    </fieldset>
  );
}

export function Inspector() {
  const site = useApp((s) => s.site)!;
  const sectionId = useApp((s) => s.sectionId);
  const locale = useApp((s) => s.locale);
  const lang = useApp((s) => s.lang);
  const mode = useApp((s) => s.mode);
  const notes = useApp((s) => s.notes);
  const pro = mode === 'pro';
  const found = sectionId ? findSection(site, sectionId) : undefined;
  const [json, setJson] = useState<{ id: string; text: string; error?: string } | null>(null);
  if (!found) return <p className="p-4 text-sm text-slate-400">{lang === 'ru' ? 'Выберите секцию на холсте или в списке слева. Кликните по тексту на холсте, чтобы изменить его.' : 'Select a section on the canvas or in the list. Click any text on the canvas to edit it.'}</p>;
  const s = found.section;
  const meta = SECTIONS[s.type];
  const layouts = selectableVariants(s.type, s.variant);
  const set = (patch: Partial<Section>) => update(updateSection(getState().site!, s.id, patch));
  const setProp = (key: string, v: unknown) => update(setSectionProp(getState().site!, s.id, key, v));
  const myNotes = notes.filter((n) => n.path.includes(s.id) || (found.loc.where === 'page' && n.path.startsWith(`pages.${found.loc.pageIndex}.sections.${found.loc.index}`)));

  return (
    <div>
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
        <div><p className="text-sm font-semibold text-white">{meta.label[lang]}</p><p className="text-[11px] text-slate-500">{s.type} · {s.id}</p></div>
        {found.loc.where === 'page' ? (
          <div className="flex gap-1">
            <Button size="sm" variant="ghost" aria-label="Up" onClick={() => update(moveSection(site, s.id, -1))}>↑</Button>
            <Button size="sm" variant="ghost" aria-label="Down" onClick={() => update(moveSection(site, s.id, 1))}>↓</Button>
            {pro ? <>
              <Button size="sm" variant="ghost" aria-label="Duplicate" onClick={() => update(duplicateSection(site, s.id))}>⧉</Button>
              <Button size="sm" variant="ghost" aria-label="Delete" onClick={() => { update(removeSection(site, s.id)); select(null); }}>🗑</Button>
            </> : null}
          </div>
        ) : null}
      </div>
      {isDemo(s) ? (
        <div role="note" aria-label={lang === 'ru' ? 'Демоданные' : 'Demo data'} className="border-b border-slate-800 bg-amber-500/10 px-4 py-3">
          <p className="text-xs text-amber-200">{lang === 'ru' ? 'Здесь вымышленные примеры (цифры, отзывы или клиенты из шаблона). Замените их своими. Пока пометка стоит, «Проверка» предупреждает, а на холсте видна метка; на сайт она не попадает.' : 'This holds invented examples (figures, reviews or clients from the template). Replace them with your own. While marked, QA warns and the canvas shows a label; the published site never does.'}</p>
          <Button size="sm" variant="secondary" className="mt-2" onClick={() => update(confirmDemo(getState().site!, s.id))}>{lang === 'ru' ? 'Это мои данные' : 'These are my data'}</Button>
        </div>
      ) : null}
      {myNotes.length ? <div className="space-y-1 border-b border-slate-800 px-4 py-3">{myNotes.slice(0, 6).map((n, i) => <p key={i} className={cls('text-[11px]', n.level === 'fixed' ? 'text-emerald-300' : 'text-amber-300')}>{n.level === 'fixed' ? '✓' : '!'} {n.message}</p>)}</div> : null}
      <Group title={lang === 'ru' ? 'Содержимое' : 'Content'}>
        {pro && layouts.length > 1 ? <Field label={lang === 'ru' ? 'Вариант раскладки' : 'Layout variant'}>{(id) => <Select id={id} value={s.variant} onChange={(e) => set({ variant: e.target.value })}>{layouts.map((v) => <option key={v}>{v}</option>)}</Select>}</Field> : null}
        {meta.fields.filter((f) => !f.variants || f.variants.includes(s.variant)).map((f) => <FieldEditor key={f.key} def={f} value={s.props[f.key]} onChange={(v) => setProp(f.key, v)} site={site} locale={locale} lang={lang} pro={pro} />)}
      </Group>
      <Group title={lang === 'ru' ? 'Оформление' : 'Style'}>
        <Field label={lang === 'ru' ? 'Фон' : 'Background'}>{(id) => <Select id={id} value={s.style.background} onChange={(e) => set({ style: { ...s.style, background: e.target.value as Section['style']['background'] } })}>{['background', 'surface', 'primary', 'secondary', 'dark'].map((b) => <option key={b}>{b}</option>)}</Select>}</Field>
        {pro && meta.columns[1] > 1 && s.type !== 'columns' ? <Field label={`${lang === 'ru' ? 'Колонки на десктопе' : 'Desktop columns'}: ${s.style.columns}`} hint={lang === 'ru' ? 'На телефонах сетка автоматически перестраивается в 1–2 колонки.' : 'On phones the grid collapses to 1–2 columns automatically.'}>{(id) => <input id={id} type="range" className="w-full accent-indigo-500" min={pro ? 1 : meta.columns[0]} max={pro ? 6 : meta.columns[1]} value={s.style.columns} onChange={(e) => set({ style: { ...s.style, columns: Number(e.target.value) } })} />}</Field> : null}
        {pro ? (
          <>
            <Field label={lang === 'ru' ? 'Вертикальные отступы' : 'Vertical padding'}>{(id) => <Select id={id} value={s.style.paddingY} onChange={(e) => set({ style: { ...s.style, paddingY: e.target.value as Section['style']['paddingY'] } })}>{['none', 'sm', 'md', 'lg', 'xl'].map((b) => <option key={b}>{b}</option>)}</Select>}</Field>
            <Field label={lang === 'ru' ? 'Выравнивание' : 'Alignment'}>{(id) => <Select id={id} value={s.style.align} onChange={(e) => set({ style: { ...s.style, align: e.target.value as 'left' | 'center' } })}><option>left</option><option>center</option></Select>}</Field>
            <Field label={lang === 'ru' ? 'Уровень заголовка' : 'Heading level'}>{(id) => <Select id={id} value={String(s.style.headingLevel ?? '')} onChange={(e) => set({ style: { ...s.style, headingLevel: e.target.value ? (Number(e.target.value) as 1 | 2 | 3) : undefined } })}><option value="">auto</option><option value="1">H1</option><option value="2">H2</option><option value="3">H3</option></Select>}</Field>
          </>
        ) : null}
        <label className="flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-indigo-500" checked={s.hidden} onChange={(e) => set({ hidden: e.target.checked })} />{lang === 'ru' ? 'Скрыть секцию' : 'Hide section'}</label>
        {pro ? <label className="flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-indigo-500" checked={!!s.style.responsive?.phone?.hidden} onChange={(e) => set({ style: { ...s.style, responsive: { ...s.style.responsive, phone: { ...s.style.responsive?.phone, hidden: e.target.checked || undefined } } } })} />{lang === 'ru' ? 'Скрыть на телефоне' : 'Hide on phones'}</label> : null}
      </Group>
      {pro ? (
        <Group title={lang === 'ru' ? 'Атрибуты (Профи)' : 'Attributes (Pro)'}>
          <Field label="id (anchor)" hint="#id">{(id) => <Input id={id} value={s.attrs.id ?? ''} onChange={(e) => set({ attrs: { ...s.attrs, id: e.target.value.replace(/[^A-Za-z0-9_-]/g, '') || undefined } })} />}</Field>
          <Field label="class">{(id) => <Input id={id} value={s.attrs.className} onChange={(e) => set({ attrs: { ...s.attrs, className: e.target.value } })} placeholder="e.g. scroll-mt-24" />}</Field>
          <Field label="data-* (key=value per line)">{(id) => <Textarea id={id} value={Object.entries(s.attrs.data).map(([k, v]) => `${k}=${v}`).join('\n')} onChange={(e) => set({ attrs: { ...s.attrs, data: Object.fromEntries(e.target.value.split('\n').map((l) => l.split('=')).filter(([k]) => k && /^[a-z][a-z0-9-]*$/.test(k.trim())).map(([k, ...v]) => [k!.trim(), v.join('=').trim()])) } })} />}</Field>
          <Field label="JSON" hint={lang === 'ru' ? 'Изменения применяются только после проверки схемой.' : 'Applied only after schema validation.'}>{(id) => (
            <>
              <Textarea id={id} className="font-mono text-[11px]" rows={10} value={json?.id === s.id ? json.text : JSON.stringify(s, null, 2)} onChange={(e) => setJson({ id: s.id, text: e.target.value })} />
              {json?.error ? <p className="mt-1 text-[11px] text-rose-300" role="alert">{json.error}</p> : null}
              <Button size="sm" className="mt-2" disabled={json?.id !== s.id} onClick={() => {
                try {
                  const r = SectionSchema.safeParse({ ...JSON.parse(json!.text), id: s.id });
                  if (!r.success) { setJson({ ...json!, error: r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') }); return; }
                  update(replaceSection(getState().site!, s.id, r.data)); setJson(null);
                } catch (e) { setJson({ ...json!, error: (e as Error).message }); }
              }}>{lang === 'ru' ? 'Применить JSON' : 'Apply JSON'}</Button>
            </>
          )}</Field>
        </Group>
      ) : null}
    </div>
  );
}

function setSectionProp(site: Site, id: string, key: string, v: unknown): Site {
  const f = findSection(site, id);
  if (!f) return site;
  const props = { ...setPath(f.section.props, key, v) };
  if (v === undefined) delete props[key];
  return touch(replaceSection(site, id, { ...f.section, props }));
}

function replaceSection(site: Site, id: string, next: Section): Site {
  const f = findSection(site, id);
  if (!f) return site;
  if (f.loc.where === 'layout') return { ...site, layout: { ...site.layout, [f.loc.slot]: next } };
  const { pageIndex, index } = f.loc;
  return { ...site, pages: site.pages.map((p, pi) => (pi !== pageIndex ? p : { ...p, sections: p.sections.map((x, si) => (si === index ? next : x)) })) };
}

