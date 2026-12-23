import type { RenderCtx, Section } from '../../core';
import { kitFor, kitOwnPhotoSrc, kitRuntime, kitState, registerKit, type KitHints, type KitManifest } from '../estates/kit';
import { KIT_DOM_BRIDGE } from '../estates/kit-dom-bridge';
import { applyDataEdits, findDataBlocks, isDataKey, resolveDataLeaf, sinkSafe } from './data-keys';

/**
 * Stage 3.2 TemplateAdapter for main-port page copies (legacy-theme engine).
 *
 * A main-port template ships its published page as one static `site.html`. The adapter gives it full editing without
 * copying a per-template runtime: a Kit v1 manifest (`kit.json`, built by `scripts/build-kit-manifest.mjs <id> --stable-only`)
 * lists the texts with stable keys (`data-i18n` keys and `sel:<css>` selectors), the photo slots of the static markup, the
 * colour variables and the routes; the universal Kit DOM bridge applies the owner's edits in the page.
 *
 * Zero diff for untouched sites: the bridge, the edits script and the slot tags are emitted only in the editor or when the
 * owner changed something, so the export of an unedited template stays byte-identical to the static copy.
 */
export interface MainPortAdapter {
  manifest: KitManifest;
  hints: KitHints;
}

const pair = (name: string): readonly [string, string] => {
  // Stage 3.2c data keys (`data:FALLBACK`, `data:ROOMS/0/img`): the path inside the page data, readable.
  if (isDataKey(name)) {
    const label = name.slice(5).replace(/^#/, '').split('/').join(' › ');
    return [label, label] as const;
  }
  const label = name.replace(/^--/, '').replace(/[-_]+/g, ' ').replace(/^./, (c) => c.toUpperCase());
  return [label, label] as const;
};

/** Kit hints derived from the manifest alone: every main-port template gets the same panel without hand-written hints. */
export function mainPortHints(manifest: KitManifest): KitHints {
  return {
    domBridge: true,
    pages: { all: ['Whole page', 'Вся страница'], ...Object.fromEntries(manifest.pages.map((p) => [p.id, [p.en, p.ru] as const])) },
    groups: {},
    colors: manifest.colors.map((c) => ({ var: c.var, label: pair(c.var) })),
    photos: Object.fromEntries(manifest.photos.map((slot) => [slot, pair(slot)])),
    fixed: [],
    locked: [],
    refs: {},
    codes: {},
  };
}

/** Registers the adapter of one main-port template (idempotent) and returns it. */
export function registerMainPortAdapter(id: string, manifest: KitManifest, hints: KitHints = mainPortHints(manifest)): MainPortAdapter {
  const known = kitFor(id);
  if (known) return known;
  registerKit(id, manifest, hints);
  return { manifest, hints };
}

/**
 * Where a slot's template photo lives (`/assets/mp/<id>/<file>`): a fixed slot is named after its file, a data slot holds
 * the path in the page data. Looked up once per slot, when the photo panel asks for it.
 */
export function mainPortPhotoSrc(html: string, prefix: string, files: readonly string[]): (slot: string) => string | undefined {
  const known = new Map<string, string | undefined>();
  let blocks: ReturnType<typeof findDataBlocks> | undefined;
  const find = (slot: string) => {
    if (!isDataKey(slot)) return files.find((f) => f.replace(/\.[^.]+$/, '') === slot && /\.(?:jpe?g|png|webp|avif)$/i.test(f));
    blocks ??= findDataBlocks(html);
    const value = resolveDataLeaf(blocks, slot, 'en')?.node.value;
    const name = value?.split('/').pop();
    return files.find((f) => f === name);
  };
  return (slot) => {
    if (!known.has(slot)) { const file = find(slot); known.set(slot, file && prefix + file); }
    return known.get(slot);
  };
}

/**
 * Some page copies switch EN/RU on their own root element (`<div id="<id>" lang>`), not on `<html>`; the Kit bridge follows
 * `<html lang>`. This mirrors the root's `lang` to `<html>` (a no-op for pages that set `<html lang>` themselves).
 */
function langMirror(id: string): string {
  const sel = JSON.stringify(`[id="${id}"]`);
  return `(function(){var r=document.querySelectorAll(${sel});if(!r.length)return;function s(){for(var i=0;i<r.length;i++){var l=r[i].getAttribute('lang');if(l){if(document.documentElement.getAttribute('lang')!==l)document.documentElement.setAttribute('lang',l);return;}}}s();try{var o=new MutationObserver(s);for(var j=0;j<r.length;j++)o.observe(r[j],{attributes:true,attributeFilter:['lang']});}catch(e){}})();\n`;
}

function pick<T>(o: Record<string, T> | undefined, keep: (k: string) => boolean): Record<string, T> {
  const out: Record<string, T> = {};
  for (const [k, v] of Object.entries(o ?? {})) if (keep(k)) out[k] = v;
  return out;
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\/-]/g, '\\$&');

/** What the main-port renderer adds for the owner's edits; `emit: false` = nothing at all (byte-identical export). */
export interface MainPortEdits {
  emit: boolean;
  /** The page body with photo slots tagged (`data-kit-slot`) when the bridge runs; the input otherwise. */
  body: string;
  css: string;
  script: string;
  bridge: string;
}

export function mainPortEdits(id: string, adapter: MainPortAdapter, section: Section, ctx: RenderCtx, body: string, prefix: string): MainPortEdits {
  const { manifest, hints } = adapter;
  const saved = kitState(section.props);
  const state = saved.photos ? { ...saved, photos: Object.fromEntries(Object.entries(saved.photos).map(([slot, p]) => [slot, p?.src ? { ...p, src: kitOwnPhotoSrc(id, slot, p.src) } : p])) } : saved;
  // Stage 3.2c data keys: texts and photos the page script keeps in its JS data are edited in the data itself (see
  // data-keys.ts); the DOM bridge gets only its own keys.
  // Each text is made safe for the place the page script puts it (Kit manifest `esc`, see sinkSafe).
  const dataTexts: Record<string, Record<string, string>> = {};
  // A bridge key with a dictionary alias (`data`) edits the dictionary entry as well (see build-kit-manifest.mjs).
  for (const [k, v] of Object.entries(pick(state.t, (k) => manifest.texts.some((x) => x.k === k && (isDataKey(k) || !!x.data))))) {
    const unit = manifest.texts.find((x) => x.k === k)!;
    const def = (l: string) => (l === 'ru' ? unit.ru : unit.en);
    dataTexts[unit.data ?? k] = Object.fromEntries(Object.entries(v ?? {}).filter(([, x]) => typeof x === 'string').map(([l, x]) => [l, x === def(l) ? x : sinkSafe(x as string, unit.esc)]));
  }
  const dataPhotos: Record<string, string> = {};
  for (const [k, p] of Object.entries(state.photos ?? {})) if (isDataKey(k) && p?.src && manifest.photos.includes(k)) dataPhotos[k] = ctx.asset(p.src);
  const bridgeState = { ...state, t: pick(state.t, (k) => !isDataKey(k)), photos: pick(state.photos, (k) => !isDataKey(k)) };
  const edits = kitRuntime(manifest, hints, bridgeState, {
    lang: ctx.locale === 'ru' ? 'ru' : 'en',
    edit: ctx.editable ? section.id : undefined,
    asset: (p) => ctx.asset(p),
    rootId: id,
  });
  const hidden = (state.hidden ?? []).filter((p) => p !== 'home' && manifest.pages.some((x) => x.id === p));
  // main-port routes, by convention of the page copy: `#view-<id>`, `#<prefix>-view-<id>` or `data-view="<id>"` views and
  // `data-route="<id>"`, `data-route="#/<id>"` or `data-route-link="<id>"` navigation (`a[href="#/<id>"]` is Kit's own rule).
  const routeRule = (p: string) =>
    [`[data-route="${p}"]`, `[data-route="#/${p}"]`, `[data-route-link="${p}"]`, `[data-view="${p}"]`, `[id="view-${p}"]`, `[id$="-view-${p}"]`]
      .map((sel) => `#${id} ${sel}`)
      .join(',');
  const hideRoutes = hidden.length ? `${hidden.map(routeRule).join(',')}{display:none!important}` : '';
  const css = [edits.css, hideRoutes].filter(Boolean).join('\n');
  const changed = Boolean(
    Object.keys(state.t ?? {}).length ||
      Object.keys(state.d ?? {}).length ||
      Object.keys(state.photos ?? {}).length ||
      Object.keys(state.colors ?? {}).length ||
      Object.keys(state.links ?? {}).length ||
      hidden.length ||
      css,
  );
  const emit = ctx.editable || changed;
  if (!emit) return { emit, body, css: '', script: '', bridge: '' };
  if (Object.keys(dataTexts).length || Object.keys(dataPhotos).length) body = applyDataEdits(body, { texts: dataTexts, photos: dataPhotos }).html;
  // In the editor preview the photo paths become data URIs before the bridge runs: tag each slot photo by its file name.
  const slotImg = new RegExp(`(<img\\b[^>]*?)\\ssrc="${escapeRe(prefix)}([\\w-]+)\\.(jpe?g|png|webp|avif)"`, 'g');
  const tagged = manifest.photos.length
    ? body.replace(slotImg, (all, pre: string, slot: string, ext: string) => (manifest.photos.includes(slot) ? `${pre} data-kit-slot="${slot}" src="${prefix}${slot}.${ext}"` : all))
    : body;
  return { emit, body: tagged, css, script: edits.script, bridge: langMirror(id) + KIT_DOM_BRIDGE };
}
