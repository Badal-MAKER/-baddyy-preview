import type { VNode } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';

export const AETHER_VARIANT = 'aether-peak';

// Локальные ассеты вместо CDN: экспорт (export-corpus) грузит страницу в offline-контексте
// и падает на любом внешнем http(s)-запросе. Каждое фото Unsplash заменяется на
// /assets/img/aether-peak-<key>.webp; байты кладутся в site.assets в runtime.ts,
// экспорт подставляет data URI (механизм как у aura-studio).
const PHOTO_KEYS: Record<string, string> = {
  '1518609878373-06d740f60d8b': 'detail',
  '1520209759809-a9bcb6cb3241': 'camp',
  '1551524559-8af4e6624178': 'gear',
  '1551698618-1dfe5d97d256': 'lookbook',
  '1565992441121-4367c2967103': 'ridge',
  '1605540436563-5bca919ae766': 'storm',
};

export function localiseAetherPhotos(html: string): string {
  return html.replace(/https:\/\/images\.unsplash\.com\/(photo-([0-9a-f-]+))\?[^"'\s)]+/g, (url, _path, id: string) => {
    const key = PHOTO_KEYS[id];
    return key ? `/assets/img/aether-peak-${key}.webp` : url;
  });
}

/**
 * Рендерер секции hero для AETHER PEAK. Разметка извлекается из единственного
 * канонического файла `site.html` (те же байты, что в public/aether-peak/index.html)
 * и вставляется без изменений: свои стили и всё тело документа со встроенным скриптом.
 * Шрифты и Tailwind — локальные (fonts.css, tailwind.css). «Один в один» — без перерисовки.
 */
/** The original page fell back to placehold.co when a photo failed: the fallback is now a local photo. */
export function localiseAetherFallbacks(html: string): string {
  return html.replace(/this\.src='https:\/\/placehold\.co\/[^']*'/g, "this.onerror=null;this.src='/assets/img/aether-peak-ridge.webp'");
}

/**
 * Offline styles: Tailwind compiled ahead of time (tailwind.css.txt) and self-hosted fonts (fonts.css.txt) replace the
 * Play CDN script and Google Fonts, so the demo and exports make no external request and render without a network.
 */
export function makeAetherRenderer(h: unknown, raw: unknown, siteHtml: string, css: { tailwind: string; fonts: string }) {
  const html = localiseAetherFallbacks(localiseAetherPhotos(siteHtml));
  const style = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1] ?? '';
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderAetherSection(_section: Section, _ctx: RenderCtx): VNode {
    return el('div', { id: AETHER_VARIANT }, [
      el('style', {}, [trusted(css.fonts + '\n' + css.tailwind)]),
      style ? el('style', {}, [trusted(style)]) : null,
      trusted(body),
    ]) as VNode;
  };
}
