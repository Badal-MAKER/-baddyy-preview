import { BOUND_VARIANTS, h, raw, RENDERERS, SECTIONS } from '../../../core';
import type { KitManifest } from '../../estates/kit';
import { registerMainPortAdapter } from '../adapter';
import { buildMainPortSite, makeMainPortRenderer } from '../render';
import { ASSETS } from './assets';
import kit from './kit.json';
import siteHtml from './site.html?raw';

const ID = 'aura-skyline' as const;

export function register(): void {
  if (SECTIONS.hero.variants.includes(ID)) return;
  const previous = RENDERERS.hero;
  // Stage 3.2c pilot: texts and photo of the page script's JS data editable through data keys (kit.json, data-keys.ts).
  const adapter = registerMainPortAdapter(ID, kit as KitManifest);
  const render = makeMainPortRenderer(ID, h, raw, siteHtml, ASSETS, adapter);
  RENDERERS.hero = (section, ctx) => (section.variant === ID ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(ID);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), ID]);
}

export function build(options?: { locales?: string[]; name?: string }) {
  if (!SECTIONS.hero.variants.includes(ID)) throw new Error(`${ID} runtime is not registered yet`);
  return buildMainPortSite(ID, options, ASSETS);
}
