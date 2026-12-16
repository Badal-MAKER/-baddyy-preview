import type { VNode } from '../../core/render/vnode';
import { escapeHtml, toHtml } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';
import { previewPhotos } from '../preview-photos';
import { resolveShopKit, type ShopKitConfig } from '../shop-kit';

export const ARCHIVE_OBJECTS_VARIANT = 'archive-objects';
export const ARCHIVE_OBJECTS_FORM_ID = 'archive-order';

// Фото лежат рядом со страницей (images/<key>.webp) в public/archive-objects/; в редакторе и экспорте
// они подменяются на /assets/img/archive-objects-<key>.webp, байты кладутся в site.assets (runtime.ts).
export function localiseArchiveObjectsPhotos(html: string): string {
  return html.replaceAll('images/', '/assets/img/archive-objects-');
}

/**
 * Рендерер секции hero для ARCHIVE OBJECTS: разметка берётся из канонического файла `site.html`
 * (те же байты, что в public/archive-objects/index.html) и вставляется без изменений — стили со
 * встроенными шрифтами и всё тело документа со скриптом. Внешних запросов нет.
 */
export function makeArchiveObjectsRenderer(h: unknown, raw: unknown, siteHtml: string, photoKeys: readonly string[] = [], leadClient = '', kit?: ShopKitConfig) {
  const html = localiseArchiveObjectsPhotos(siteHtml);
  const style = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderArchiveObjectsSection(section: Section, ctx: RenderCtx): VNode {
    // Превью редактора: фото как data URI (см. preview-photos.ts); в экспорте разметка не меняется.
    const photos = previewPhotos('archive-objects', photoKeys, ctx);
    const lead = ctx.lead(ARCHIVE_OBJECTS_FORM_ID);
    const withLead = lead
      ? body.replaceAll(' data-lead-slot>', Object.entries(lead.attrs).map(([k, v]) => ` ${k}="${escapeHtml(v)}"`).join('') + '>' + toHtml(lead.hidden))
      : body.replaceAll(' data-lead-slot>', '>');
    const resolved = resolveShopKit('archive-objects', section, ctx, photoKeys, withLead, kit);
    return el('div', { id: 'archive-objects', 'data-wb-section': ctx.editable ? section.id : undefined }, [
      photos.script ? el('script', {}, [trusted(photos.script)]) : null,
      style ? el('style', {}, [trusted(photos.resolve(style))]) : null,
      resolved.extraCss ? el('style', {}, [trusted(resolved.extraCss)]) : null,
      resolved.kitScript ? el('script', {}, [trusted(resolved.kitScript)]) : null,
      leadClient ? el('script', {}, [trusted(leadClient)]) : null,
      trusted(photos.resolve(resolved.markup)),
      resolved.bridgeScript ? el('script', {}, [trusted(resolved.bridgeScript)]) : null,
    ]) as VNode;
  };
}
