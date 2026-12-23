import type { VNode } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';
import { escapeHtml, toHtml } from '../../core/render/vnode';
import { firstPhotoPreload } from '../first-photo';
import { previewPhotos } from '../preview-photos';
import { kitRuntime, kitState, type KitHints, type KitManifest } from './kit';
import { KIT_DOM_BRIDGE } from './kit-dom-bridge';
import { ESTATES, type EstateId } from './specs';

/**
 * Real-estate templates made as single files (UrbanKey, FORMA PROPERTY, SOLA): the hero section renders the whole
 * canonical page (`site.en.html` / `site.ru.html` — the same bytes as the catalogue demo in public/<id>/).
 *
 * - Language: the page for the section's locale; English text is baked in, Russian is the authored source. The page's
 *   own EN/RU toggle switches in place both ways.
 * - Photos: `images/<key>.webp` (or `.jpg` for a template that ships JPEGs) → `/assets/img/<id>-<key>.<ext>` (bytes in
 *   site.assets); the editor preview gets data URIs.
 * - Forms marked `data-lead-slot` get the lead contract attributes and hidden inputs in an export (PHP / static HTML);
 *   the page script sends them with window.siteLead. In the preview there is no binding and the page keeps its local reply.
 */
export function localiseEstatePhotos(id: string, html: string): string {
  return html.replaceAll('images/', `/assets/img/${id}-`);
}

export interface EstatePages { en: string; ru: string }

export function makeEstateRenderer(id: string, h: unknown, raw: unknown, pages: EstatePages, photoKeys: readonly string[], formId: string, leadClient: string, photoExt: 'webp' | 'jpg' = 'webp', kit?: { manifest: KitManifest; hints: KitHints }) {
  const split = (page: string) => {
    const html = localiseEstatePhotos(id, page);
    return {
      style: [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n'),
      body: html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '',
    };
  };
  const parts = { en: split(pages.en), ru: split(pages.ru) };
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  const defaultColors = ESTATES[id as EstateId]?.colors;
  const slotImg = new RegExp(`(<img\\b[^>]*?)\\ssrc="/assets/img/${id.replace(/[-/]/g, '\\$&')}-([\\w-]+)\\.${photoExt}"`, 'g');
  return function renderEstateSection(section: Section, ctx: RenderCtx): VNode {
    const { style, body } = ctx.locale === 'ru' ? parts.ru : parts.en;
    const state = kit ? kitState(section.props) : null;
    // Kit templates: the owner's edits (texts, content, photos, colours, hidden pages) + global Theme overrides.
    const edits = kit && state
      ? kitRuntime(kit.manifest, kit.hints, state, {
          lang: ctx.locale === 'ru' ? 'ru' : 'en',
          edit: ctx.editable ? section.id : undefined,
          asset: (p) => ctx.asset(p),
          theme: ctx.site.theme,
          defaultColors,
          rootId: id,
        })
      : null;
    const hasDomEdits = Boolean(
      state &&
        (Object.keys(state.t ?? {}).length ||
          Object.keys(state.d ?? {}).length ||
          Object.keys(state.photos ?? {}).length ||
          Object.keys(state.colors ?? {}).length ||
          Object.keys(state.links ?? {}).length ||
          (state.hidden ?? []).some((p) => p !== 'home') ||
          edits?.css),
    );
    const emitKitScripts = Boolean(edits && (!kit?.hints.domBridge || ctx.editable || hasDomEdits));
    const oneLanguage = kit && ctx.site.meta.locales.filter((l) => l === 'en' || l === 'ru').length < 2 ? '[data-lang-to]{display:none!important}' : '';
    const photos = previewPhotos(id, photoKeys, ctx, photoExt);
    const lead = ctx.lead(formId);
    const markup = lead
      ? body.replaceAll(' data-lead-slot>', Object.entries(lead.attrs).map(([k, v]) => ` ${k}="${escapeHtml(v)}"`).join('') + '>' + toHtml(lead.hidden))
      : body.replaceAll(' data-lead-slot>', '>');
    // domBridge templates: in the editor the photo paths are already data URIs when the bridge runs, so each <img> that
    // shows a template photo is tagged with its slot (only when the bridge is emitted: unedited exports stay byte-identical).
    const tagged = emitKitScripts && kit?.hints.domBridge
      ? markup.replace(slotImg, (all, pre: string, key: string) => (photoKeys.includes(key) ? `${pre} data-kit-slot="${key}" src="/assets/img/${id}-${key}.${photoExt}"` : all))
      : markup;
    const extraCss = [edits?.css, oneLanguage].filter(Boolean).join('\n');
    return el('div', { id, 'data-wb-section': ctx.editable ? section.id : undefined }, [
      firstPhotoPreload(id, ctx, state?.photos, h),
      photos.script ? el('script', {}, [trusted(photos.script)]) : null,
      style ? el('style', {}, [trusted(photos.resolve(style))]) : null,
      extraCss ? el('style', {}, [trusted(extraCss)]) : null,
      emitKitScripts && edits ? el('script', {}, [trusted(edits.script)]) : null,
      el('script', {}, [trusted(leadClient)]),
      trusted(photos.resolve(tagged)),
      emitKitScripts && kit?.hints.domBridge ? el('script', {}, [trusted(KIT_DOM_BRIDGE)]) : null,
    ]) as VNode;
  };
}
