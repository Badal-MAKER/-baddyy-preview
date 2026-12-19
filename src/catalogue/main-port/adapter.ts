import type { RenderCtx, Section } from '../../core';
import { kitFor, kitRuntime, kitState, registerKit, type KitHints, type KitManifest } from '../estates/kit';
import { KIT_DOM_BRIDGE } from '../estates/kit-dom-bridge';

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
  const state = kitState(section.props);
  const edits = kitRuntime(manifest, hints, state, {
    lang: ctx.locale === 'ru' ? 'ru' : 'en',
    edit: ctx.editable ? section.id : undefined,
    asset: (p) => ctx.asset(p),
    rootId: id,
  });
  const hidden = (state.hidden ?? []).filter((p) => p !== 'home' && manifest.pages.some((x) => x.id === p));
  // main-port routes, by convention of the page copy: `#view-<id>` / `data-view="<id>"` views and
  // `data-route="<id>"`, `data-route="#/<id>"` or `data-route-link="<id>"` navigation.
  const routeRule = (p: string) =>
    [`[data-route="${p}"]`, `[data-route="#/${p}"]`, `[data-route-link="${p}"]`, `[data-view="${p}"]`, `#view-${p}`].map((sel) => `#${id} ${sel}`).join(',');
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
  // In the editor preview the photo paths become data URIs before the bridge runs: tag each slot photo by its file name.
  const slotImg = new RegExp(`(<img\\b[^>]*?)\\ssrc="${escapeRe(prefix)}([\\w-]+)\\.(jpe?g|png|webp|avif)"`, 'g');
  const tagged = manifest.photos.length
    ? body.replace(slotImg, (all, pre: string, slot: string, ext: string) => (manifest.photos.includes(slot) ? `${pre} data-kit-slot="${slot}" src="${prefix}${slot}.${ext}"` : all))
    : body;
  return { emit, body: tagged, css, script: edits.script, bridge: KIT_DOM_BRIDGE };
}
