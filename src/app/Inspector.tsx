/** Section inspector. Beginner: content fields. Pro: + layout, grid, spacing, attributes and raw JSON. */
import { OwnTexts } from './OwnTexts';
import { createContext, useContext, useEffect, useState } from 'react';
import {
  findSection, getPath, ICONS, touch, isBuiltinArt, isObj, moveSection, duplicateSection, removeSection, Section as SectionSchema, SECTIONS, selectableVariants, setPath,
  slugify, updateSection, type FieldDef, type Section, type Site,
  addBlock, addColumn, BLOCK_KINDS, MAX_COLUMNS, moveBlockInColumn, moveBlockToColumn, readColumns, removeBlock, removeColumn, type Block, type BlockKind,
  confirmDemo, isDemo, defaultAssetUrl,
} from '../core';
import { FOCUS_EVENT, highlightOnCanvas, PEEK_EVENT, peekFocus, revealPath, slotAspect } from './focus';
import { Picto, layoutName } from './pictos';
import { ReadinessCard } from './readiness';
import { CropDialog } from './CropDialog';
import { getState, goFlexible, select, toast, update, useApp } from './store';
import { Badge, Button, Field, Input, Section as Group, Select, Textarea, cls } from './ui';
import { workspaceDialog } from '../workspace/workspace-dialog.js';
import { fieldOrder, orderFields, unusedFields } from './field-probe';
import { KitEditor } from './KitEditor';
import { kitFor } from '../catalogue/estates/kit';
import { readSectionBg, writeSectionBg, type SectionBgV2 } from '../export/section-bg';
import { loc, pick, type UiLang } from './i18n';

/** Every photo of the selected section (path + readable name), so one photo can trade places with another. */
type SectionPhoto = { path: string; label: string };
const PhotosCtx = createContext<{ photos: SectionPhoto[]; swap: (a: string, b: string) => void } | null>(null);

function sectionPhotos(fields: FieldDef[], props: Record<string, unknown>, lang: UiLang): SectionPhoto[] {
  const out: SectionPhoto[] = [];
  for (const f of fields) {
    if (f.kind === 'image') out.push({ path: f.key, label: loc(lang, f.label).replace(/\s*\([^)]*\)/g, '') });
    if (f.kind === 'list') {
      const list = Array.isArray(props[f.key]) ? (props[f.key] as unknown[]) : [];
      const subs = (f.item ?? []).filter((x) => x.kind === 'image');
      const name = loc(lang, f.label).replace(/\s*\([^)]*\)/g, '');
      list.forEach((_, i) => subs.forEach((sub) => out.push({ path: `${f.key}.${i}.${sub.key}`, label: `${name} ${i + 1}${subs.length > 1 ? ` · ${loc(lang, sub.label)}` : ''}` })));
    }
  }
  return out;
}

/** «⇄ Поменять местами»: the two photos (with their alt text and crop) trade places; texts stay where they are. */
function SwapPhoto({ path, lang }: { path?: string; lang: UiLang }) {
  const ctx = useContext(PhotosCtx);
  if (!ctx || !path) return null;
  const others = ctx.photos.filter((p) => p.path !== path);
  if (!others.length) return null;
  return (
    <label className="mb-2 flex items-center gap-2 text-xs text-slate-300">
      <span aria-hidden="true">⇄</span>
      <select className="min-w-0 flex-1 rounded-lg bg-slate-900 px-2 py-1.5 text-xs ring-1 ring-slate-800" value="" aria-label={pick(lang, 'Поменять это фото местами с другим фото секции', 'Swap this photo with another photo of the section')}
        onChange={(e) => { if (e.target.value) ctx.swap(path, e.target.value); }}>
        <option value="">{pick(lang, 'Поменять местами с…', 'Swap places with…')}</option>
        {others.map((o) => <option key={o.path} value={o.path}>{o.label}</option>)}
      </select>
    </label>
  );
}

// One probe per section layout and language: typing in a field does not change which fields a layout reads.
const probeCache = new Map<string, Set<string>>();
const orderCache = new Map<string, string[]>();

/** A Simple-start control that lives in Flexible editing (free): visible, one tap switches the mode and shows it. */
function Locked({ text, lang }: { text: string; lang: UiLang }) {
  return (
    <button type="button" onClick={goFlexible} className="mb-2 flex w-full items-center justify-between gap-2 rounded-lg border border-dashed border-slate-700 px-3 py-2 text-left text-xs text-slate-400 hover:border-indigo-400 hover:text-slate-200"
      title={pick(lang, 'Откроется в режиме «Гибкая настройка» (бесплатно)', 'Opens in Flexible editing (free)')}>
      <span>{text}</span><span className="shrink-0 text-[11px] text-indigo-300">{pick(lang, 'Открыть →', 'Open →')}</span>
    </button>
  );
}

function lt(v: unknown, locale: string): string { return isObj(v) && typeof v[locale] === 'string' ? (v[locale] as string) : ''; }

/** Pick a photo file and return it as a data URL (phone photos up to 20 MB; they are re-encoded on save). */
async function pickImage(lang: UiLang): Promise<{ dataUrl: string; name: string; svg: boolean } | null> {
  const st = getState();
  const f = await st.platform!.pickFile(['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml', '.png', '.jpg', '.jpeg', '.webp', '.svg']);
  if (!f) return null;
  if (f.bytes.length > 20 * 1024 * 1024) { await workspaceDialog(pick(lang, 'Фото больше 20 МБ. Выберите файл поменьше.', 'The photo is over 20 MB. Choose a smaller file.'), { notice: true }); return null; }
  const mime = f.mime.startsWith('image/') ? f.mime : 'image/jpeg';
  let bin = '';
  for (let i = 0; i < f.bytes.length; i += 0x8000) bin += String.fromCharCode(...f.bytes.subarray(i, i + 0x8000));
  return { dataUrl: `data:${mime};base64,${btoa(bin)}`, name: f.name, svg: mime === 'image/svg+xml' };
}

/** Store a photo as a project asset: rasters are resized to ≤ 2400 px and re-encoded (WebP, JPEG fallback). */
async function saveImage(dataUrl: string, name: string): Promise<{ src: string; width: number; height: number }> {
  let mime = dataUrl.slice(5, dataUrl.indexOf(';'));
  let data = dataUrl.slice(dataUrl.indexOf(',') + 1);
  const img = await new Promise<HTMLImageElement | null>((resolve) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = () => resolve(null); i.src = dataUrl; });
  let dims = { width: img?.naturalWidth || 1600, height: img?.naturalHeight || 1000 };
  const MAX = 2400;
  if (img && mime !== 'image/svg+xml' && (data.length > 540_000 || Math.max(dims.width, dims.height) > MAX)) {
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
  const ext = mime === 'image/webp' ? 'webp' : mime === 'image/jpeg' ? 'jpg' : mime === 'image/svg+xml' ? 'svg' : (name.split('.').pop() ?? 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
  const path = `/assets/uploads/${slugify(name.replace(/\.[^.]+$/, '')) || 'image'}-${Date.now().toString(36)}.${ext}`;
  const site = getState().site!;
  // Transient: the caller sets the image field next, so asset + field are one undo step.
  update({ ...site, assets: [...site.assets, { path, mime, data }] }, { guard: false, transient: true });
  return { src: path, ...dims };
}

type Img = Record<string, unknown>;

/** Photo field: preview with focal point, replace (with crop), crop, remove, fill / whole photo, alt text. */
export function ImageField({ label, value, onChange, site, locale, lang, pro, path, reset, slot }: { label: string; value: unknown; onChange: (v: unknown) => void; site: Site; locale: string; lang: UiLang; pro: boolean; path?: string; /** Kit photo slots keep only the photo (`source`) and its focal point (`focus`): the controls that would change nothing are not shown. */ slot?: 'source' | 'focus'; /** Kit photo slots: the button brings back the template photo instead of removing it. */ reset?: string }) {
  const T = (r: string, e: string) => pick(lang, r, e);
  const img = isObj(value) ? (value as Img) : null;
  const [crop, setCrop] = useState<{ src: string; name: string; fresh: boolean } | null>(null);
  let thumb = '';
  try { thumb = img ? defaultAssetUrl(site, 'preview')(String(img.src)) : ''; } catch { thumb = ''; }
  const aspect = thumb ? slotAspect(thumb) : undefined;
  const fit = img?.fit === 'contain' ? 'contain' : 'cover';
  const focus = isObj(img?.focus) ? (img!.focus as { x: number; y: number }) : { x: 50, y: 50 };
  const keep = (extra: Img) => ({ ...(img ?? {}), ...extra, alt: img?.alt ?? {} });
  const replace = async () => {
    const picked = await pickImage(lang);
    if (!picked) return;
    if (picked.svg) { onChange(keep({ ...(await saveImage(picked.dataUrl, picked.name)), focus: undefined })); return; }
    setCrop({ src: picked.dataUrl, name: picked.name, fresh: true });
  };
  return (
    <fieldset className="mb-3 rounded-lg border border-slate-800 p-3" data-wb-path={path} data-wb-label={label}>
      <legend className="px-1 text-xs font-semibold text-slate-300">📷 {label}</legend>
      {img && thumb ? (
        <>
          <button type="button" className="relative mb-1 block w-full overflow-hidden rounded-md bg-slate-800 ring-1 ring-slate-700" style={{ aspectRatio: String(aspect ? clampAspect(aspect) : 16 / 10) }}
            onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); onChange(keep({ focus: { x: Math.round(((e.clientX - r.left) / r.width) * 100), y: Math.round(((e.clientY - r.top) / r.height) * 100) } })); }}
            disabled={slot === 'source'}
            aria-label={T('Точка фокуса: нажмите на главное место фото', 'Focal point: tap the most important part of the photo')}>
            <img src={thumb} alt="" className="h-full w-full" style={{ objectFit: fit, objectPosition: `${focus.x}% ${focus.y}%` }} />
            {fit === 'cover' && slot !== 'source' ? <span aria-hidden="true" className="absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-indigo-600 shadow" style={{ left: `${focus.x}%`, top: `${focus.y}%` }} /> : null}
          </button>
          <p className="mb-2 text-[11px] text-slate-400">{slot === 'source' ? T('Так фото выглядит сейчас. Кадр задаётся кнопкой «Кадрировать».', 'This is the current photo. Use Crop to choose the part to show.') : fit === 'cover' ? T('Так фото выглядит в блоке. Нажмите на главное место — оно всегда останется в кадре на телефоне и компьютере.', 'This is how the block shows the photo. Tap the key part and it stays in frame on phones and computers.') : T('Фото показано целиком, без обрезки.', 'The whole photo is shown, nothing is cropped.')} {img.width && img.height ? `${String(img.width)}×${String(img.height)} px` : ''}{pro ? ` · ${String(img.src)}` : ''} {isBuiltinArt(String(img.src)) ? <Badge>{T('иллюстрация', 'illustration')}</Badge> : null}</p>
        </>
      ) : img ? null : <p className="mb-2 text-xs text-slate-400">{T('Фото нет — блок показывается без него.', 'No photo — the block is shown without one.')}</p>}
      <div className="mb-2 flex flex-wrap gap-2">
        <Button size="sm" variant="secondary" onClick={() => void replace()}>{img ? T('Заменить фото', 'Replace photo') : T('Добавить фото', 'Add photo')}</Button>
        {img && thumb ? <Button size="sm" variant="secondary" onClick={() => setCrop({ src: thumb, name: String(img.src).split('/').pop() ?? 'photo', fresh: false })}>{T('Кадрировать', 'Crop')}</Button> : null}
        {img && reset ? <Button size="sm" variant="ghost" onClick={() => onChange(undefined)}>{reset}</Button> : img ? <Button size="sm" variant="ghost" onClick={() => { onChange(undefined); toast(T('Фото удалено. Вернуть — кнопка ↶ вверху.', 'Photo removed. Undo with ↶ at the top.')); }}>{T('Удалить фото', 'Remove photo')}</Button> : <Button size="sm" variant="ghost" onClick={() => onChange({ src: '/assets/img/wb-abstract-1.svg', width: 1600, height: 1000, alt: {} })}>{T('Вставить иллюстрацию', 'Insert illustration')}</Button>}
      </div>
      {img && !slot ? (
        <div className="mb-2 flex rounded-lg bg-slate-900 p-0.5 ring-1 ring-slate-800" role="group" aria-label={T('Как фото вписано в блок', 'How the photo fits the block')}>
          {([['cover', T('Заполнить блок', 'Fill the block')], ['contain', T('Фото целиком', 'Whole photo')]] as const).map(([id, text]) => (
            <button key={id} type="button" aria-pressed={fit === id} onClick={() => onChange(keep({ fit: id === 'cover' ? undefined : 'contain' }))} className={cls('flex-1 rounded-md px-2 py-1.5 text-xs font-semibold', fit === id ? 'bg-indigo-600 text-white' : 'text-slate-300')}>{text}</button>
          ))}
        </div>
      ) : null}
      <p className="mb-2 text-[11px] text-slate-400">{T('JPG, PNG, WebP или SVG до 20 МБ. После выбора фото откроется кадрирование под размер блока.', 'JPG, PNG, WebP or SVG up to 20 MB. After you pick a photo, cropping opens at the block’s proportions.')}</p>
      {img ? <SwapPhoto path={path} lang={lang} /> : null}
      {img && !slot ? <Field label={pick(lang, 'Alt-описание (для Google и незрячих)', 'Alt text (Google & screen readers)')} count={{ n: lt(img.alt, locale).length, max: 125 }}>{(id) => <Input id={id} value={lt(img.alt, locale)} onChange={(e) => onChange({ ...img, alt: { ...(isObj(img.alt) ? img.alt : {}), [locale]: e.target.value } })} />}</Field> : null}
      {img && pro && !slot ? <label className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" className="accent-indigo-500" checked={img.priority === true} onChange={(e) => onChange({ ...img, priority: e.target.checked })} />LCP: fetchpriority=high</label> : null}
      {crop ? (
        <CropDialog src={crop.src} slotAspect={aspect} lang={lang} onClose={() => setCrop(null)}
          onKeep={crop.fresh ? async () => { const saved = await saveImage(crop.src, crop.name); setCrop(null); onChange(keep({ ...saved, focus: undefined })); } : undefined}
          onApply={async (r) => { const saved = await saveImage(r.dataUrl, crop.name.replace(/\.[^.]+$/, '') + '-crop.webp'); setCrop(null); onChange(keep({ ...saved, width: r.width, height: r.height, focus: undefined, fit: undefined })); toast(T('Кадр применён. Вернуть прежний — кнопка ↶.', 'Crop applied. Undo with ↶.')); }} />
      ) : null}
    </fieldset>
  );
}

const clampAspect = (a: number) => Math.min(3, Math.max(0.5, a));

// Recommended lengths (shown as a counter) and examples (shown in empty fields) for common text fields.
const REC: Record<string, number> = { eyebrow: 40, heading: 70, heading2: 50, subheading: 180, intro: 220, title: 60, name: 50, logoText: 30, text: 300, legal: 160, quote: 280, question: 120, q: 120 };
const EXAMPLE: Record<string, [string, string]> = {
  heading: ['Например: Свежая выпечка к завтраку', 'e.g. Fresh bread for breakfast'],
  heading2: ['Например: каждый день', 'e.g. every day'],
  subheading: ['Например: Печём с 6 утра и привозим за 30 минут', 'e.g. Baked from 6 am, delivered in 30 minutes'],
  eyebrow: ['Например: Пекарня в центре', 'e.g. Downtown bakery'],
  intro: ['Одно-два предложения о том, что в этом блоке', 'One or two sentences about this block'],
  title: ['Коротко: что это', 'In brief: what it is'],
  text: ['Коротко о главном', 'The key point in brief'],
  body: ['Расскажите о себе: чем занимаетесь, для кого и почему вам доверяют', 'Who you are, who you serve and why people trust you'],
  logoText: ['Название компании', 'Company name'],
  phone: ['+7 900 000-00-00', '+1 555 000 0000'],
  legal: ['© 2026 Ваша компания', '© 2026 Your company'],
};
const SHORT_KEYS = new Set(['heading', 'heading2', 'title', 'logoText', 'eyebrow', 'name']);

/** A warning when a short text will not sit well on a phone screen (≈360 px). */
function phoneWarn(key: string, v: string, lang: UiLang): string | undefined {
  if (!SHORT_KEYS.has(key) || !v) return undefined;
  const longest = Math.max(...v.split(/\s+/).map((w) => w.length));
  if (longest > 14) return pick(lang, 'Длинное слово может не поместиться в строку на телефоне.', 'A long word may not fit on one line on phones.');
  if (key.startsWith('heading') && v.length > 70) return pick(lang, 'На телефоне такой заголовок займёт много строк — короче читается лучше.', 'On phones this heading takes many lines; shorter reads better.');
  return undefined;
}

export function FieldEditor({ def, value, onChange, site, locale, lang, pro, path }: { def: FieldDef; value: unknown; onChange: (v: unknown) => void; site: Site; locale: string; lang: UiLang; pro: boolean; path?: string }) {
  const label = loc(lang, def.label);
  if (def.pro && !pro) return null;
  switch (def.kind) {
    case 'text':
    case 'textarea': {
      const v = lt(value, locale);
      const max = def.max ?? REC[def.key];
      const ex = EXAMPLE[def.key];
      const placeholder = ex ? pick(lang, ex[0], ex[1]) : undefined;
      return (
        <Field label={label} path={path} count={max ? { n: v.length, max } : undefined} warn={phoneWarn(def.key, v, lang)}>
          {(id) => def.kind === 'text'
            ? <Input id={id} value={v} placeholder={placeholder} onChange={(e) => onChange({ ...(isObj(value) ? value : {}), [locale]: e.target.value })} />
            : <Textarea id={id} value={v} placeholder={placeholder} onChange={(e) => onChange({ ...(isObj(value) ? value : {}), [locale]: e.target.value })} />}
        </Field>
      );
    }
    case 'number':
      return <Field label={label} path={path}>{(id) => <Input id={id} type="number" value={typeof value === 'number' ? value : ''} onChange={(e) => onChange(e.target.value === '' ? undefined : Number(e.target.value))} />}</Field>;
    case 'boolean':
      return <label className="mb-3 flex items-center gap-2 text-sm text-slate-200" data-wb-path={path} data-wb-label={label}><input type="checkbox" className="h-4 w-4 accent-indigo-500" checked={value === true} onChange={(e) => onChange(e.target.checked)} />{label}</label>;
    case 'icon':
      return <Field label={label} path={path}>{(id) => <Select id={id} value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)}>{Object.keys(ICONS).map((k) => <option key={k}>{k}</option>)}</Select>}</Field>;
    case 'collection':
      return <Field label={label} path={path}>{(id) => <Select id={id} value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)}>{site.collections.map((c) => <option key={c.id} value={c.id}>{lt(c.label, locale) || c.id}</option>)}</Select>}</Field>;
    case 'form':
      return <Field label={label} path={path}>{(id) => <Select id={id} value={typeof value === 'string' ? value : ''} onChange={(e) => onChange(e.target.value)}>{site.forms.map((f) => <option key={f.id}>{f.id}</option>)}</Select>}</Field>;
    case 'link': {
      const l = isObj(value) ? value : { label: {}, href: '' };
      const hrefVal = typeof l.href === 'string' ? l.href : '';
      const unsafeHref = /^\s*(?:javascript|data|vbscript):/i.test(hrefVal);
      const pages = site.pages.map((p) => (p.slug ? `/${p.slug}` : '/'));
      const anchors = site.pages.flatMap((p) => p.sections.map((sec) => sec.attrs.id).filter(Boolean).map((aid) => `#${aid}`));
      const suggestions = [...new Set([...pages, ...anchors])];
      return (
        <fieldset className="mb-3 rounded-lg border border-slate-800 p-3" data-wb-path={path} data-wb-label={label}>
          <legend className="px-1 text-xs font-semibold text-slate-300">🔘 {label}</legend>
          <Field label={pick(lang, 'Текст на кнопке', 'Button text')} count={{ n: lt(l.label, locale).length, max: 40 }}>{(id) => <Input id={id} value={lt(l.label, locale)} placeholder={pick(lang, 'Например: Записаться', 'e.g. Book now')} onChange={(e) => onChange({ ...l, label: { ...(isObj(l.label) ? l.label : {}), [locale]: e.target.value } })} />}</Field>
          <Field label={pick(lang, 'Куда ведёт', 'Destination')}>{(id) => (
            <>
              <Input id={id} list={`${id}-pages`} value={hrefVal} onChange={(e) => onChange({ ...l, href: e.target.value })} placeholder="/contact, #section, https://…, mailto:, tel:" />
              <datalist id={`${id}-pages`}>{suggestions.map((p) => <option key={p} value={p} />)}</datalist>
              {unsafeHref ? <p className="mt-1 text-[11px] text-rose-300" role="alert">{pick(lang, 'Небезопасная ссылка (javascript:/data:) будет заменена на #.', 'Unsafe link scheme (javascript:/data:) will be replaced with #.')}</p> : null}
            </>
          )}</Field>
          {pro ? <label className="flex items-center gap-2 text-xs text-slate-300"><input type="checkbox" className="accent-indigo-500" checked={l.external === true} onChange={(e) => onChange({ ...l, external: e.target.checked })} />{pick(lang, 'Открывать в новой вкладке', 'Open in a new tab')}</label> : null}
        </fieldset>
      );
    }
    case 'image':
      return <ImageField label={label} value={value} onChange={onChange} site={site} locale={locale} lang={lang} pro={pro} path={path} />;
    case 'list': {
      const list = Array.isArray(value) ? (value as unknown[]) : [];
      const max = def.maxItems ?? 12;
      return (
        <fieldset className="mb-3 rounded-lg border border-slate-800 p-3" data-wb-path={path} data-wb-label={label}>
          <legend className="px-1 text-xs font-semibold text-slate-300">{label} <span className="text-slate-500">({list.length}/{max})</span></legend>
          {list.map((item, i) => (
            <details key={i} className="mb-2 rounded-lg bg-slate-950/60 ring-1 ring-slate-800" open={list.length <= 2} data-wb-path={path ? `${path}.${i}` : undefined} data-wb-label={`${label} ${i + 1}`}>
              <summary className="flex cursor-pointer items-center justify-between gap-2 px-3 py-2 text-xs text-slate-300">
                <span className="truncate">{i + 1}. {lt(isObj(item) ? (item.title ?? item.name ?? item.q ?? item.label ?? item.question ?? item.value ?? item.quote) : null, locale) || '—'}</span>
                <span className="flex gap-1">
                  <Button size="sm" variant="ghost" aria-label={pick(lang, 'Выше', 'Move up')} title={pick(lang, 'Выше', 'Move up')} disabled={i === 0} onClick={(e) => { e.preventDefault(); const n = [...list]; [n[i - 1], n[i]] = [n[i]!, n[i - 1]!]; onChange(n); }}>↑</Button>
                  <Button size="sm" variant="ghost" aria-label={pick(lang, 'Ниже', 'Move down')} title={pick(lang, 'Ниже', 'Move down')} disabled={i === list.length - 1} onClick={(e) => { e.preventDefault(); const n = [...list]; [n[i], n[i + 1]] = [n[i + 1]!, n[i]!]; onChange(n); }}>↓</Button>
                  <Button size="sm" variant="ghost" aria-label={pick(lang, 'Удалить пункт', 'Delete item')} title={pick(lang, 'Удалить пункт', 'Delete item')} onClick={(e) => { e.preventDefault(); onChange(list.filter((_, j) => j !== i)); }}>✕</Button>
                </span>
              </summary>
              <div className="px-3 pb-2">
                {(def.item ?? []).map((sub) => <FieldEditor key={sub.key} path={path ? `${path}.${i}.${sub.key}` : undefined} def={sub} value={isObj(item) ? item[sub.key] : undefined} onChange={(v) => onChange(list.map((x, j) => (j === i ? { ...(isObj(x) ? x : {}), [sub.key]: v } : x)))} site={site} locale={locale} lang={lang} pro={pro} />)}
              </div>
            </details>
          ))}
          <Button size="sm" variant="secondary" disabled={list.length >= max} onClick={() => onChange([...list, structuredClone(isObj(list[list.length - 1]) ? list[list.length - 1] : {})])}>+ {pick(lang, 'Добавить', 'Add')}</Button>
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
function BlocksEditor({ label, value, onChange, site, locale, lang, pro }: { label: string; value: unknown; onChange: (v: unknown) => void; site: Site; locale: string; lang: UiLang; pro: boolean }) {
  const cols = readColumns({ cols: value });
  const T = (r: string, e: string) => pick(lang, r, e);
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
  const [crumbState, setCrumb] = useState<{ sec: string; path: string; label: string } | null>(null);
  useEffect(() => {
    const go = () => { const f = peekFocus(); if (f?.panel === 'inspector') revealPath(f.path); };
    const peek = (e: Event) => revealPath((e as CustomEvent<string>).detail, 12, { focus: false });
    go();
    window.addEventListener(FOCUS_EVENT, go);
    window.addEventListener(PEEK_EVENT, peek);
    return () => { window.removeEventListener(FOCUS_EVENT, go); window.removeEventListener(PEEK_EVENT, peek); highlightOnCanvas(null); };
  }, [sectionId]);
  // A kit template (one page made as a whole, e.g. AZULEJO MAR): its own panel of texts, lists, photos, colours and pages.
  const kitTarget = found
    ? (found.section.type === 'hero' && kitFor(found.section.variant) ? found.section : undefined)
    : (site.pages.find((p) => p.id === getState().pageId) ?? site.pages[0]!).sections.find((x) => x.type === 'hero' && kitFor(x.variant));
  if (kitTarget) return <KitEditor key={kitTarget.id} section={kitTarget} kit={kitFor(kitTarget.variant)!} />;
  if (!found) return <EditGuide lang={lang} pro={pro} />;
  const s = found.section;
  const meta = SECTIONS[s.type];
  const layouts = selectableVariants(s.type, s.variant);
  const set = (patch: Partial<Section>) => update(updateSection(getState().site!, s.id, patch));
  const setProp = (key: string, v: unknown) => update(setSectionProp(getState().site!, s.id, key, v));
  const probeKey = `${s.id}|${s.type}|${s.variant}|${locale}`;
  let unused = probeCache.get(probeKey);
  if (!unused) {
    const page = found.loc.where === 'page' ? site.pages[found.loc.pageIndex]! : (site.pages.find((p) => p.id === getState().pageId) ?? site.pages[0]!);
    unused = unusedFields(site, page, s, meta.fields, locale);
    if (probeCache.size > 200) probeCache.clear();
    probeCache.set(probeKey, unused);
  }
  let order = orderCache.get(probeKey);
  if (!order) {
    const page = found.loc.where === 'page' ? site.pages[found.loc.pageIndex]! : (site.pages.find((p) => p.id === getState().pageId) ?? site.pages[0]!);
    order = fieldOrder(site, page, s, meta.fields, locale);
    if (orderCache.size > 200) orderCache.clear();
    orderCache.set(probeKey, order);
  }
  const fields = orderFields(meta.fields.filter((f) => (!f.variants || f.variants.includes(s.variant)) && !unused.has(f.key)), order);
  const crumb = crumbState?.sec === s.id ? crumbState : null;
  const pageOf = found.loc.where === 'page' ? site.pages[found.loc.pageIndex]! : (site.pages.find((p) => p.id === getState().pageId) ?? site.pages[0]!);
  // Hovering or focusing a field outlines on the canvas exactly what it changes.
  const track = (el: EventTarget | null) => {
    const f = (el as HTMLElement | null)?.closest?.('[data-wb-path]') as HTMLElement | null;
    const path = f?.getAttribute('data-wb-path');
    if (!f || !path) return;
    if (crumb?.path !== path) setCrumb({ sec: s.id, path, label: f.getAttribute('data-wb-label') ?? '' });
    highlightOnCanvas(`${s.id}|${path}`);
  };
  const T = (r: string, e: string) => pick(lang, r, e);
  const myNotes = notes.filter((n) => n.path.includes(s.id) || (found.loc.where === 'page' && n.path.startsWith(`pages.${found.loc.pageIndex}.sections.${found.loc.index}`)));

  return (
    <div onMouseOver={(e) => track(e.target)} onFocus={(e) => track(e.target)} onMouseLeave={() => highlightOnCanvas(null)}>
      <nav aria-label={T('Где вы сейчас', 'Where you are')} className="flex flex-wrap items-center gap-1 border-b border-slate-800 px-4 pt-3 text-[11px] text-slate-400">
        <button type="button" className="rounded px-1 hover:bg-slate-800 hover:text-white" onClick={() => select(null)} title={T('Все секции страницы', 'All sections of the page')}>{found.loc.where === 'layout' ? T('Все страницы', 'All pages') : (lt(pageOf.title, locale) || T('Главная', 'Home'))}</button>
        <span aria-hidden="true">›</span>
        <button type="button" className={cls('rounded px-1 hover:bg-slate-800 hover:text-white', !crumb && 'font-semibold text-slate-200')} onClick={(e) => { setCrumb(null); (e.currentTarget.closest('.overflow-y-auto') as HTMLElement | null)?.scrollTo({ top: 0, behavior: 'smooth' }); }}>{loc(lang, meta.label)}</button>
        {crumb?.label ? <><span aria-hidden="true">›</span><span className="max-w-[45%] truncate font-semibold text-slate-200" aria-current="location">{crumb.label}</span></> : null}
      </nav>
      <div className="flex items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2"><Picto variant={s.variant} type={s.type} /><div className="min-w-0"><p className="truncate text-sm font-semibold text-white">{loc(lang, meta.label)}</p><p className="text-[11px] text-slate-500">{found.loc.where === 'layout' ? T('Общая для всех страниц', 'Shared on all pages') : pro ? `${s.type} · ${s.id}` : T('Секция страницы', 'Page section')}</p></div></div>
        {found.loc.where === 'page' ? (
          <div className="flex shrink-0 gap-1">
            <Button size="sm" variant="ghost" aria-label={T('Секцию выше', 'Move section up')} title={T('Секцию выше', 'Move section up')} onClick={() => update(moveSection(site, s.id, -1))}>↑</Button>
            <Button size="sm" variant="ghost" aria-label={T('Секцию ниже', 'Move section down')} title={T('Секцию ниже', 'Move section down')} onClick={() => update(moveSection(site, s.id, 1))}>↓</Button>
            {pro ? <>
              <Button size="sm" variant="ghost" aria-label={T('Дублировать секцию', 'Duplicate section')} title={T('Дублировать секцию', 'Duplicate section')} onClick={() => update(duplicateSection(site, s.id))}>⧉</Button>
              <Button size="sm" variant="ghost" aria-label={T('Удалить секцию', 'Delete section')} title={T('Удалить секцию (можно отменить ↶)', 'Delete section (undo with ↶)')} onClick={() => { update(removeSection(site, s.id)); select(null); }}>🗑</Button>
            </> : <>
              <Button size="sm" variant="ghost" onClick={() => { goFlexible(); update(duplicateSection(site, s.id)); }} aria-label={T('Дублировать секцию', 'Duplicate section')} title={T('Дублировать секцию (включит «Гибкую настройку»)', 'Duplicate section (turns on Flexible editing)')}>⧉</Button>
              <Button size="sm" variant="ghost" onClick={() => { goFlexible(); update(removeSection(site, s.id)); select(null); }} aria-label={T('Удалить секцию', 'Delete section')} title={T('Удалить секцию (можно отменить ↶; включит «Гибкую настройку»)', 'Delete section (undo with ↶; turns on Flexible editing)')}>🗑</Button>
            </>}
          </div>
        ) : null}
      </div>
      {isDemo(s) ? (
        <div role="note" aria-label={pick(lang, 'Демоданные', 'Demo data')} className="border-b border-slate-800 bg-amber-500/10 px-4 py-3">
          <p className="text-xs text-amber-200">{pick(lang, 'Здесь вымышленные примеры (цифры, отзывы или клиенты из шаблона). Замените их своими. Пока пометка стоит, «Проверка» предупреждает, а на холсте видна метка; на сайт она не попадает.', 'This holds invented examples (figures, reviews or clients from the template). Replace them with your own. While marked, QA warns and the canvas shows a label; the published site never does.')}</p>
          <Button size="sm" variant="secondary" className="mt-2" onClick={() => update(confirmDemo(getState().site!, s.id))}>{pick(lang, 'Это мои данные', 'These are my data')}</Button>
        </div>
      ) : null}
      {myNotes.length ? <div className="space-y-1 border-b border-slate-800 px-4 py-3">{myNotes.slice(0, 6).map((n, i) => <p key={i} className={cls('text-[11px]', n.level === 'fixed' ? 'text-emerald-300' : 'text-amber-300')}>{n.level === 'fixed' ? '✓' : '!'} {n.message}</p>)}</div> : null}
      <Group title={pick(lang, 'Содержимое', 'Content')}>
        <p className="mb-3 text-[11px] text-slate-400 max-md:hidden">{T('Поля идут в том же порядке, что на странице. Наведите на поле — на холсте подсветится то, что оно меняет. Текст можно править и прямо на холсте.', 'Fields follow the order of the page. Hover a field and the canvas outlines what it changes. You can also edit text right on the canvas.')}</p>
        {layouts.length > 1 ? (pro ? (
          <div className="mb-3">
            <p className="mb-1 text-xs font-semibold text-slate-300">{T('Раскладка', 'Layout')}</p>
            <div className="grid grid-cols-3 gap-1.5" role="radiogroup" aria-label={T('Раскладка секции', 'Section layout')}>
              {layouts.map((v) => (
                <button key={v} type="button" role="radio" aria-checked={s.variant === v} onClick={() => set({ variant: v })} title={variantName(v, s.variant, lang)}
                  className={cls('flex flex-col items-center gap-1 rounded-lg p-1.5 text-[10px] leading-tight ring-1', s.variant === v ? 'bg-indigo-600/20 text-white ring-indigo-500' : 'text-slate-400 ring-slate-800 hover:ring-slate-600')}>
                  <Picto variant={v} type={s.type} className="h-9 w-14" /><span className="line-clamp-2 text-center">{layoutName(v, lang)}</span>
                </button>
              ))}
            </div>
            <p className="mt-1 text-[11px] text-slate-500">{T('Меняет расположение блоков. Тексты и фото сохраняются.', 'Changes how blocks are arranged. Text and photos are kept.')}</p>
          </div>
        ) : <Locked lang={lang} text={T(`Другая раскладка секции (${layouts.length} варианта)`, `Another section layout (${layouts.length} options)`)} />) : null}
        <PhotosCtx.Provider value={{ photos: sectionPhotos(fields, s.props, lang), swap: (a, b) => {
          const cur = getState().site!; const sec = findSection(cur, s.id)?.section; if (!sec) return;
          const va = getPath(sec.props, a), vb = getPath(sec.props, b);
          update(updateSection(cur, s.id, { props: setPath(setPath(sec.props, a, vb), b, va) }));
          toast(T('Фото поменялись местами. Вернуть — кнопка ↶.', 'Photos swapped. Undo with ↶.'));
        } }}>
          {fields.map((f) => <FieldEditor key={f.key} path={f.key} def={f} value={s.props[f.key]} onChange={(v) => setProp(f.key, v)} site={site} locale={locale} lang={lang} pro={pro} />)}
        </PhotosCtx.Provider>
      </Group>
      <OwnTexts key={`${s.id}|${locale}`} site={site} pageId={pageOf.id} section={s} locale={locale} lang={lang} />
      <Group title={pick(lang, 'Оформление', 'Style')}>
        {(() => {
          const bg2 = readSectionBg(s);
          const hasBg2 = Boolean(bg2.bgColor || bg2.bgGradient || bg2.bgImage?.src);
          const setBg2 = (next: SectionBgV2 | null) => set({ attrs: { ...s.attrs, data: writeSectionBg(s, next) } });
          return (
            <>
              <Field label={pick(lang, 'Фон', 'Background')}>{(id) => <Select id={id} value={s.style.background} onChange={(e) => set({ style: { ...s.style, background: e.target.value as Section['style']['background'] }, attrs: { ...s.attrs, data: writeSectionBg(s, null) } })}>{BG.map(([b, ru, en]) => <option key={b} value={b}>{T(ru, en)}</option>)}</Select>}</Field>
              <div className="mb-3 rounded-lg border border-slate-800/80 bg-slate-950/50 p-2.5">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-slate-300">{T('Фон секции v2', 'Section background v2')}</span>
                  {hasBg2 ? (
                    <Button size="sm" variant="ghost" onClick={() => setBg2(null)}>{T('Сбросить', 'Reset')}</Button>
                  ) : null}
                </div>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {([
                    [T('Светлый градиент', 'Soft gradient'), { bgGradient: { from: site.theme.colors.background, to: site.theme.colors.surface, angle: 135 } }],
                    [T('Акцентный градиент', 'Brand gradient'), { bgGradient: { from: site.theme.colors.primary, to: site.theme.colors.secondary, angle: 135 } }],
                    [T('Тёмный акцент', 'Deep night'), { bgGradient: { from: '#0F172A', to: '#1E293B', angle: 135 } }],
                  ] as const).map(([label, patch]) => (
                    <button key={label} type="button" onClick={() => setBg2(patch)}
                      className="rounded-md bg-slate-900 px-2 py-1 text-[11px] text-slate-200 ring-1 ring-slate-700 hover:ring-indigo-400">
                      {label}
                    </button>
                  ))}
                </div>
                {pro ? (
                  <div className="space-y-2 border-t border-slate-800/80 pt-2">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-300">
                      <label htmlFor={`bg-color-${s.id}`}>{T('Свой цвет (HEX)', 'Custom colour (HEX)')}</label>
                      <input id={`bg-color-${s.id}`} type="color" className="h-7 w-10 cursor-pointer rounded border border-slate-700 bg-transparent"
                        value={bg2.bgColor ?? site.theme.colors.background}
                        onChange={(e) => setBg2({ bgColor: e.target.value.toUpperCase() })} />
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 text-[11px] text-slate-300">
                      <label className="flex flex-col gap-1">
                        <span>{T('От', 'From')}</span>
                        <input type="color" className="h-7 w-full cursor-pointer rounded border border-slate-700 bg-transparent"
                          value={bg2.bgGradient?.from ?? site.theme.colors.primary}
                          onChange={(e) => setBg2({ bgGradient: { from: e.target.value.toUpperCase(), to: bg2.bgGradient?.to ?? site.theme.colors.secondary, angle: bg2.bgGradient?.angle ?? 135 } })} />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span>{T('До', 'To')}</span>
                        <input type="color" className="h-7 w-full cursor-pointer rounded border border-slate-700 bg-transparent"
                          value={bg2.bgGradient?.to ?? site.theme.colors.secondary}
                          onChange={(e) => setBg2({ bgGradient: { from: bg2.bgGradient?.from ?? site.theme.colors.primary, to: e.target.value.toUpperCase(), angle: bg2.bgGradient?.angle ?? 135 } })} />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span>{T('Угол', 'Angle')} ({bg2.bgGradient?.angle ?? 135}°)</span>
                        <input type="range" min={0} max={360} step={15} className="mt-1.5 w-full accent-indigo-500"
                          value={bg2.bgGradient?.angle ?? 135}
                          onChange={(e) => setBg2({ bgGradient: { from: bg2.bgGradient?.from ?? site.theme.colors.primary, to: bg2.bgGradient?.to ?? site.theme.colors.secondary, angle: Number(e.target.value) } })} />
                      </label>
                    </div>
                    {bg2.bgImage?.src ? (
                      <label className="block text-[11px] text-slate-300">
                        <span>{T('Затемнение фото', 'Photo overlay')}: {Math.round((bg2.bgImage.overlay ?? 0.45) * 100)}%</span>
                        <input type="range" min={0} max={85} step={5} className="mt-1 w-full accent-indigo-500"
                          value={Math.round((bg2.bgImage.overlay ?? 0.45) * 100)}
                          onChange={(e) => setBg2({ bgImage: { ...bg2.bgImage!, overlay: Number(e.target.value) / 100 } })} />
                      </label>
                    ) : null}
                  </div>
                ) : null}
                <div className="mt-2 border-t border-slate-800/80 pt-2">
                  <ImageField label={T('Фоновое фото секции', 'Section background photo')}
                    value={bg2.bgImage?.src ? { src: bg2.bgImage.src, alt: {} } : undefined}
                    site={site} locale={locale} lang={lang} pro={pro}
                    onChange={(v) => {
                      const img = isObj(v) && typeof v.src === 'string' && v.src ? v : null;
                      setBg2(img ? { bgImage: { src: String(img.src), overlay: bg2.bgImage?.overlay ?? 0.45 } } : null);
                    }} />
                </div>
                <p className="text-[10px] text-slate-500">{T('Контраст текста подбирается автоматически.', 'Text contrast adjusts automatically.')}</p>
              </div>
            </>
          );
        })()}
        {pro && meta.columns[1] > 1 && s.type !== 'columns' ? <Field label={`${pick(lang, 'Колонки на десктопе', 'Desktop columns')}: ${s.style.columns}`} hint={pick(lang, 'На телефонах сетка автоматически перестраивается в 1–2 колонки.', 'On phones the grid collapses to 1–2 columns automatically.')}>{(id) => <input id={id} type="range" className="w-full accent-indigo-500" min={pro ? 1 : meta.columns[0]} max={pro ? 6 : meta.columns[1]} value={s.style.columns} onChange={(e) => set({ style: { ...s.style, columns: Number(e.target.value) } })} />}</Field> : null}
        {pro ? (
          <>
            <Field label={pick(lang, 'Вертикальные отступы', 'Vertical padding')}>{(id) => <Select id={id} value={s.style.paddingY} onChange={(e) => set({ style: { ...s.style, paddingY: e.target.value as Section['style']['paddingY'] } })}>{PAD.map(([b, ru, en]) => <option key={b} value={b}>{T(ru, en)}</option>)}</Select>}</Field>
            <Field label={pick(lang, 'Выравнивание', 'Alignment')}>{(id) => <Select id={id} value={s.style.align} onChange={(e) => set({ style: { ...s.style, align: e.target.value as 'left' | 'center' } })}><option value="left">{T('По левому краю', 'Left')}</option><option value="center">{T('По центру', 'Centre')}</option></Select>}</Field>
            <Field label={pick(lang, 'Уровень заголовка', 'Heading level')}>{(id) => <Select id={id} value={String(s.style.headingLevel ?? '')} onChange={(e) => set({ style: { ...s.style, headingLevel: e.target.value ? (Number(e.target.value) as 1 | 2 | 3) : undefined } })}><option value="">{T('Автоматически', 'Automatic')}</option><option value="1">H1</option><option value="2">H2</option><option value="3">H3</option></Select>}</Field>
          </>
        ) : null}
        <label className="flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-indigo-500" checked={s.hidden} onChange={(e) => set({ hidden: e.target.checked })} />{pick(lang, 'Скрыть секцию', 'Hide section')}</label>
        <p className="mb-3 mt-1 text-[11px] text-slate-400">{T('Скрытая секция остаётся в проекте, но не попадает на сайт. Снимите галочку, чтобы вернуть.', 'A hidden section stays in the project but is left off the site. Untick to bring it back.')}</p>
        {!pro ? <div className="mt-3"><Locked lang={lang} text={T('Отступы, выравнивание, колонки, уровень заголовка', 'Spacing, alignment, columns, heading level')} /><Locked lang={lang} text={T('Скрыть секцию только на телефоне', 'Hide the section on phones only')} /></div> : null}
        {pro ? <label className="flex items-center gap-2 text-sm text-slate-200"><input type="checkbox" className="h-4 w-4 accent-indigo-500" checked={!!s.style.responsive?.phone?.hidden} onChange={(e) => set({ style: { ...s.style, responsive: { ...s.style.responsive, phone: { ...s.style.responsive?.phone, hidden: e.target.checked || undefined } } } })} />{pick(lang, 'Скрыть на телефоне', 'Hide on phones')}</label> : null}
      </Group>
      {pro ? (
        <Group title={pick(lang, 'Атрибуты (Профи)', 'Attributes (Pro)')}>
          <Field label="id (anchor)" hint="#id">{(id) => <Input id={id} value={s.attrs.id ?? ''} onChange={(e) => set({ attrs: { ...s.attrs, id: e.target.value.replace(/[^A-Za-z0-9_-]/g, '') || undefined } })} />}</Field>
          <Field label="class">{(id) => <Input id={id} value={s.attrs.className} onChange={(e) => set({ attrs: { ...s.attrs, className: e.target.value } })} placeholder="e.g. scroll-mt-24" />}</Field>
          <Field label="data-* (key=value per line)">{(id) => <Textarea id={id} value={Object.entries(s.attrs.data).map(([k, v]) => `${k}=${v}`).join('\n')} onChange={(e) => set({ attrs: { ...s.attrs, data: Object.fromEntries(e.target.value.split('\n').map((l) => l.split('=')).filter(([k]) => k && /^[a-z][a-z0-9-]*$/.test(k.trim())).map(([k, ...v]) => [k!.trim(), v.join('=').trim()])) } })} />}</Field>
          <Field label="JSON" hint={pick(lang, 'Изменения применяются только после проверки схемой.', 'Applied only after schema validation.')}>{(id) => (
            <>
              <Textarea id={id} className="font-mono text-[11px]" rows={10} value={json?.id === s.id ? json.text : JSON.stringify(s, null, 2)} onChange={(e) => setJson({ id: s.id, text: e.target.value })} />
              {json?.error ? <p className="mt-1 text-[11px] text-rose-300" role="alert">{json.error}</p> : null}
              <Button size="sm" className="mt-2" disabled={json?.id !== s.id} onClick={() => {
                try {
                  const r = SectionSchema.safeParse({ ...JSON.parse(json!.text), id: s.id });
                  if (!r.success) { setJson({ ...json!, error: r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`).join('; ') }); return; }
                  update(replaceSection(getState().site!, s.id, r.data)); setJson(null);
                } catch (e) { setJson({ ...json!, error: (e as Error).message }); }
              }}>{pick(lang, 'Применить JSON', 'Apply JSON')}</Button>
            </>
          )}</Field>
        </Group>
      ) : null}
    </div>
  );
}

const BG: [string, string, string][] = [['background', 'Основной фон', 'Page background'], ['surface', 'Светлая подложка', 'Surface'], ['primary', 'Основной цвет', 'Primary colour'], ['secondary', 'Дополнительный цвет', 'Secondary colour'], ['dark', 'Тёмный', 'Dark']];
const PAD: [string, string, string][] = [['none', 'Без отступов', 'None'], ['sm', 'Маленькие', 'Small'], ['md', 'Средние', 'Medium'], ['lg', 'Большие', 'Large'], ['xl', 'Очень большие', 'Extra large']];

/** Layout ids are technical (`split`, `fieldstand-exhibits`); the template's own layout is named as such. */
function variantName(v: string, current: string, lang: UiLang): string {
  const own = /-/.test(v) && v !== 'default';
  const name = v.replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase());
  if (own && v === current) return pick(lang, `${name} — раскладка шаблона`, `${name} — template layout`);
  return name;
}

/** First thing people see in Properties: where each kind of change lives, in both modes. */
function EditGuide({ lang, pro }: { lang: UiLang; pro: boolean }) {
  const T = (r: string, e: string) => pick(lang, r, e);
  const steps: [string, string, string][] = [
    ['✏️', T('Текст', 'Text'), T('Нажмите на любой текст на холсте и печатайте. Готово — нажмите в стороне. Справа подсветится поле этого текста.', 'Tap any text on the canvas and type. Tap elsewhere when done. Its field lights up in the panel.')],
    ['🧰', T('Панель у секции', 'Section toolbar'), T('У выбранной секции на холсте появляется панель: настройки, выше и ниже, скрыть.', 'A selected section gets a toolbar on the canvas: settings, up and down, hide.')],
    ['📷', T('Фото', 'Photos'), T('Нажмите на фото на холсте — откроется поле с кнопками «Заменить фото» и «Удалить фото».', 'Tap a photo on the canvas — its field opens with Replace photo and Remove photo.')],
    ['☰', T('Секции', 'Sections'), T('Список «Секции страницы» (на телефоне — вкладка «Структура»): выберите секцию, чтобы поменять порядок, кнопки или скрыть её.', 'The Page sections list (on phones, the Structure tab): pick a section to reorder it, edit buttons or hide it.')],
    ['🗂', T('Карточки и каталог', 'Cards and catalogue'), T('Товары, проекты, услуги и новости — во вкладке «Данные». Нажатие на фото карточки откроет её запись.', 'Products, projects, services and news live in Data. Tapping a card photo opens its record.')],
    ['🎨', T('Цвета и шрифты', 'Colours and fonts'), T('Вкладка «Тема»: готовые темы и шрифты для всего сайта.', 'The Theme tab: ready themes and fonts for the whole site.')],
    ['⬇️', T('Готовый сайт', 'Your site'), T('«Экспорт» скачивает сайт, «Домен» помогает его опубликовать.', 'Export downloads the site; Domain helps you publish it.')],
  ];
  if (pro) steps.splice(3, 0, ['➕', T('Страницы и секции', 'Pages and sections'), T('В «Структуре»: «+ Страница», «+ Добавить секцию», копирование и удаление. Раскладки и отступы — в свойствах секции.', 'In Structure: + Page, + Add section, duplicate and delete. Layouts and spacing are in section properties.')]);
  return (
    <div className="p-4">
      <ReadinessCard />
      <p className="mb-1 text-sm font-semibold text-white">{T('Как менять сайт', 'How to edit your site')}</p>
      <p className="mb-3 text-xs text-slate-400">{T('Выберите секцию на холсте или в списке — здесь появятся её поля. Всё сохраняется само, любое действие отменяется кнопкой ↶.', 'Pick a section on the canvas or in the list and its fields appear here. Everything saves itself; undo anything with ↶.')}</p>
      <ol className="space-y-2">
        {steps.map(([icon, title, text]) => <li key={title} className="flex gap-2 rounded-lg bg-slate-800/50 p-2 text-xs text-slate-300"><span aria-hidden="true">{icon}</span><span><b className="text-slate-100">{title}.</b> {text}</span></li>)}
      </ol>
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

