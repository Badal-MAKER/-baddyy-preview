import type { ColorTokens, FontId, Section } from '../core/schema';
import type { RenderCtx } from '../core/render/context';
import { kitRuntime, kitState, type KitHints, type KitManifest } from './estates/kit';
import { KIT_DOM_BRIDGE } from './estates/kit-dom-bridge';

/** Default fonts of the 'midnight' preset used by single-file shops (keeps untouched exports zero-diff). */
export const SHOP_DEFAULT_FONTS: { heading: FontId; body: FontId } = {
  heading: 'geometric',
  body: 'system-sans',
};

export interface ShopKitConfig {
  manifest: KitManifest;
  hints: KitHints;
  defaultColors: ColorTokens;
}

/**
 * Computes zero-diff gated Kit runtime output (CSS overrides, window.__KIT, KIT_DOM_BRIDGE,
 * and `data-kit-slot` image tags) for single-file shop templates.
 *
 * When a shop has no owner edits and is not rendered in editable preview mode, nothing is emitted
 * so unedited HTML/PHP exports stay byte-identical.
 */
export function resolveShopKit(
  id: string,
  section: Section,
  ctx: RenderCtx,
  photoKeys: readonly string[],
  markup: string,
  kit?: ShopKitConfig,
) {
  if (!kit) {
    return { extraCss: '', kitScript: '', bridgeScript: '', markup };
  }
  const state = kitState(section.props);
  const edits = kitRuntime(kit.manifest, kit.hints, state, {
    lang: ctx.locale === 'ru' ? 'ru' : 'en',
    edit: ctx.editable ? section.id : undefined,
    asset: (p) => ctx.asset(p),
    theme: ctx.site.theme,
    defaultColors: kit.defaultColors,
    defaultFonts: SHOP_DEFAULT_FONTS,
    rootId: id,
  });
  const hasDomEdits = Boolean(
    Object.keys(state.t ?? {}).length ||
      Object.keys(state.d ?? {}).length ||
      Object.keys(state.photos ?? {}).length ||
      Object.keys(state.colors ?? {}).length ||
      Object.keys(state.links ?? {}).length ||
      (state.hidden ?? []).some((p) => p !== 'home') ||
      edits.css,
  );
  const emitKit = ctx.editable || hasDomEdits;
  const ext = kit.hints.photoExt ?? 'webp';
  const slotImg = photoKeys.length
    ? new RegExp(`(<img\\b[^>]*?)\\ssrc="/assets/img/${id.replace(/[-/]/g, '\\$&')}-([\\w-]+)\\.${ext}"`, 'g')
    : null;
  const tagged = emitKit && slotImg
    ? markup.replace(slotImg, (all, pre: string, key: string) =>
        photoKeys.includes(key) ? `${pre} data-kit-slot="${key}" src="/assets/img/${id}-${key}.${ext}"` : all,
      )
    : markup;
  return {
    extraCss: edits.css,
    kitScript: emitKit ? edits.script : '',
    bridgeScript: emitKit ? KIT_DOM_BRIDGE : '',
    markup: tagged,
  };
}
