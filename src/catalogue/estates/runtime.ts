import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type FormField } from '../../core';
import leadClient from '../lead-client.js?raw';
import { makeEstateRenderer, type EstatePages } from './render';
import { ESTATES, type EstateId, type EstateSpec } from './specs';
import { registerKit, type KitManifest } from './kit';
import { KIT_HINTS } from './kit-hints';

type Pair = readonly [string, string];
export interface EstateResources { pages: EstatePages; photos: Record<string, string>; kit?: KitManifest }

const registered = new Map<EstateId, EstateResources>();

/** WebP by default; a template delivered as a package of JPEGs (VELA // NILA) keeps its files and names. */
function photoFormat(id: EstateId) {
  const spec: EstateSpec = ESTATES[id];
  const ext: 'webp' | 'jpg' = spec.photos?.ext ?? 'webp';
  return { ext, mime: ext === 'jpg' ? 'image/jpeg' : 'image/webp', cover: spec.photos?.cover ?? 'cover' };
}

/** Adds the template's hero variant (its id) once; resources come from the template's own lazy module. */
export function registerEstate(id: EstateId, resources: EstateResources): void {
  if (registered.has(id)) return;
  registered.set(id, resources);
  const previous = RENDERERS.hero;
  const hints = KIT_HINTS[id];
  const kit = resources.kit && hints ? { manifest: resources.kit, hints } : undefined;
  if (kit) registerKit(id, kit.manifest, kit.hints);
  const render = makeEstateRenderer(id, h, raw, resources.pages, Object.keys(resources.photos), ESTATES[id].form.id, leadClient, photoFormat(id).ext, kit);
  RENDERERS.hero = (section, ctx) => (section.variant === id ? render(section, ctx) : previous(section, ctx));
  SECTIONS.hero.variants.push(id);
  BOUND_VARIANTS.hero = new Set([...(BOUND_VARIANTS.hero ?? []), id]);
}

export function buildEstate(id: EstateId, options: { locales?: string[]; name?: string } = {}) {
  const resources = registered.get(id);
  if (!resources) throw new Error(`${ESTATES[id].name} runtime is not registered yet`);
  const spec = ESTATES[id];
  const format = photoFormat(id);
  const path = (key: string) => `/assets/img/${id}-${key}.${format.ext}`;
  // One hero section renders the whole page, so the platform header and footer are off (as AETHER PEAK / VIBE CART).
  const site = buildTemplate((L) => {
    const t = (pair: Pair) => L(pair[0], pair[1]);
    return {
      id,
      name: spec.name,
      preset: 'paper',
      noHeader: true,
      org: { type: 'Organization', name: spec.name, address: spec.address },
      nav: [],
      pages: [{
        slug: '',
        title: [...spec.title],
        description: [...spec.description],
        sections: [['hero', { variant: id }]],
      }],
      // Lead contract v1: the page's own forms (data-lead-slot) post to this form; owner sees labelled fields in /admin.
      forms: [{
        id: spec.form.id, endpoint: '', notifyEmail: '',
        submitLabel: t(spec.form.submit), successMessage: t(spec.form.success),
        fields: spec.form.fields.map(([name, type, label, required, maxLength]): FormField =>
          ({ name, type, label: t(label), required, maxLength })),
      }],
      themePatch: { colors: { ...spec.colors } },
    };
  }, options);
  site.layout.footer = null;
  for (const [key, data] of Object.entries(resources.photos))
    site.assets.push({ path: path(key), mime: format.mime, data });
  site.seo.ogImage = path(format.cover);
  return site;
}
