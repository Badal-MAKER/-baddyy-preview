import type { VNode } from '../../core/render/vnode';
import { escapeHtml, toHtml } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';
import { previewPhotos } from '../preview-photos';
import { resolveShopKit, type ShopKitConfig } from '../shop-kit';

export const VIBE_CART_VARIANT = 'vibe-cart';
export const VIBE_CART_FORM_ID = 'vibe-order';

// Фото лежат рядом со страницей (images/<key>.webp) в public/vibe-cart/; в редакторе и экспорте
// они подменяются на /assets/img/vibe-cart-<key>.webp, байты кладутся в site.assets (runtime.ts).
export function localiseVibeCartPhotos(html: string): string {
  return html.replaceAll('images/', '/assets/img/vibe-cart-');
}

/**
 * Рендерер секции hero для VIBE CART: разметка берётся из канонического файла `site.html`
 * (те же байты, что в public/vibe-cart/index.html) и вставляется без изменений — стили со
 * встроенными шрифтами и всё тело документа со скриптом. Внешних запросов нет.
 */
export function makeVibeCartRenderer(h: unknown, raw: unknown, siteHtml: string, photoKeys: readonly string[] = [], leadClient = '', kit?: ShopKitConfig) {
  const html = localiseVibeCartPhotos(siteHtml);
  const style = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  // Язык при открытии = язык страницы сайта (ctx.locale), а не прошлый выбор из localStorage:
  // в RU-конструкторе и в /ru/ экспорта магазин сразу на русском; переключатель EN/RU работает как прежде.
  const LANG_INIT = "safeGet('vc_lang', 'en')";
  if (!body.includes(LANG_INIT)) throw new Error('vibe-cart: language init marker not found');
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderVibeCartSection(section: Section, ctx: RenderCtx): VNode {
    // Превью редактора: фото как data URI (см. preview-photos.ts); в экспорте разметка не меняется.
    const photos = previewPhotos('vibe-cart', photoKeys, ctx);
    const lead = ctx.lead(VIBE_CART_FORM_ID);
    const localized = body.replace(LANG_INIT, ctx.locale === 'ru' ? "'ru'" : "'en'");
    const withLead = lead
      ? localized.replaceAll(' data-lead-slot>', Object.entries(lead.attrs).map(([k, v]) => ` ${k}="${escapeHtml(v)}"`).join('') + '>' + toHtml(lead.hidden))
      : localized.replaceAll(' data-lead-slot>', '>');
    const resolved = resolveShopKit('vibe-cart', section, ctx, photoKeys, withLead, kit);
    return el('div', { id: 'vibe-cart', 'data-wb-section': ctx.editable ? section.id : undefined }, [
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
