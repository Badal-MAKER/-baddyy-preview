import type { ColorTokens, FontId, Theme } from '../../core/schema';
import type { AttrValue, VElement, VNode, VRaw } from '../../core/render/vnode';

export type LegacyStoreId =
  | 'field-standard'
  | 'forgefield'
  | 'object-mobile'
  | 'prism-beauty'
  | 'pop-arcade-studio'
  | 'orbit-pulse-explorer'
  | 'vortex-labs';

export interface LegacyThemeDefaults {
  colors: ColorTokens;
  fonts: { heading: FontId; body: FontId };
}

export declare const LEGACY_STORE_DEFAULTS: Record<LegacyStoreId, LegacyThemeDefaults>;

export declare function legacyThemeBridgeCss(id: LegacyStoreId, theme: Theme | undefined): string;

export declare function withLegacyThemeStyle(
  node: VNode,
  h: (t: string, a?: Record<string, AttrValue> | null, ...c: VNode[]) => VElement,
  raw: (s: string) => VRaw,
  id: LegacyStoreId,
  theme: Theme | undefined,
): VNode;
