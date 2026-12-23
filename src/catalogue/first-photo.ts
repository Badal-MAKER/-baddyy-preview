import type { VNode } from '../core/render/vnode';
import type { RenderCtx } from '../core/render/context';
import { kitOwnPhotoSrc } from './estates/kit';

/**
 * The first-screen photo (LCP) of page copies whose script draws it late or whose page queues it behind other photos.
 * An exported page names it before anything else, so the browser fetches it first. Value: [photo slot, path of the template's own photo].
 */
const FIRST_PHOTO: Record<string, readonly [slot: string, path: string]> = {
  arcline: ['hero', '/assets/img/arcline-hero.webp'],
  'aurelia-medical': ['hero', '/assets/img/aurelia-medical-hero.webp'],
  'azulejo-mar': ['hero', '/assets/img/azulejo-mar-hero.webp'],
  'solstice-pulse': ['cover', '/assets/img/solstice-pulse-cover.webp'],
  'aura-skyline': ['data:FALLBACK', '/assets/mp/aura-skyline/aura-hero.jpg'],
  'prism-flow': ['hero-canvas', '/assets/mp/prism-flow/hero-canvas.webp'],
};

/** `<link rel="preload">` for the first-screen photo of an export; the owner's own photo when the slot was replaced. */
export function firstPhotoPreload(id: string, ctx: RenderCtx, photos: Record<string, { src?: string }> | undefined, h: unknown): VNode | null {
  const first = FIRST_PHOTO[id];
  if (!first || ctx.target === 'preview' || ctx.editable) return null;
  const saved = photos?.[first[0]]?.src;
  const href = ctx.asset(saved ? kitOwnPhotoSrc(id, first[0], saved) : first[1]);
  return (h as (t: string, a: Record<string, unknown>) => VNode)('link', { rel: 'preload', as: 'image', href, fetchpriority: 'high' });
}
