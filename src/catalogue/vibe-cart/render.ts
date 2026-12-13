import type { VNode } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';
import { previewPhotos } from '../preview-photos';

export const VIBE_CART_VARIANT = 'vibe-cart';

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
export function makeVibeCartRenderer(h: unknown, raw: unknown, siteHtml: string, photoKeys: readonly string[] = []) {
  const html = localiseVibeCartPhotos(siteHtml);
  const style = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  // Язык при открытии = язык страницы сайта (ctx.locale), а не прошлый выбор из localStorage:
  // в RU-конструкторе и в /ru/ экспорта магазин сразу на русском; переключатель EN/RU работает как прежде.
  const LANG_INIT = "safeGet('vc_lang', 'en')";
  if (!body.includes(LANG_INIT)) throw new Error('vibe-cart: language init marker not found');
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderVibeCartSection(_section: Section, ctx: RenderCtx): VNode {
    // Превью редактора: фото как data URI (см. preview-photos.ts); в экспорте разметка не меняется.
    const photos = previewPhotos('vibe-cart', photoKeys, ctx);
    return el('div', { id: 'vibe-cart' }, [
      photos.script ? el('script', {}, [trusted(photos.script)]) : null,
      style ? el('style', {}, [trusted(photos.resolve(style))]) : null,
      trusted(photos.resolve(body.replace(LANG_INIT, ctx.locale === 'ru' ? "'ru'" : "'en'"))),
    ]) as VNode;
  };
}
