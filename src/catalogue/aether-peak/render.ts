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
  const localised = html.replace(/https:\/\/images\.unsplash\.com\/(photo-([0-9a-f-]+))\?[^"'\s)]+/g, (url, _path, id: string) => {
    const key = PHOTO_KEYS[id];
    return key ? `/assets/img/aether-peak-${key}.webp` : url;
  });
  // В WebKit img с пустым src иногда отдаёт currentSrc = URL страницы с naturalWidth 0 —
  // lazy-photos-smoke считает такую картинку битой. Quick-view получает src из JS по клику,
  // поэтому ставим прозрачный пиксель как начальное значение.
  return localised.replace('id="qv-img" src=""', 'id="qv-img" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"');
}

/**
 * Рендерер секции hero для AETHER PEAK. Разметка извлекается из единственного
 * канонического файла `site.html` (те же байты, что в public/aether-peak/index.html)
 * и вставляется без изменений: шрифты, Tailwind CDN + конфиг, свои стили и всё тело
 * документа со встроенным скриптом. «Один в один» — без перерисовки.
 */
export function makeAetherRenderer(h: unknown, raw: unknown, siteHtml: string) {
  const html = localiseAetherPhotos(siteHtml);
  const style = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1] ?? '';
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const fonts = html.match(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/i)?.[1] ?? '';
  // В export-окружении CDN скриптов нет: обращение к голому `tailwind` давало ReferenceError
  // (export-corpus считает это ошибкой шаблона). Guard: конфиг применяется только если CDN загрузился.
  const configSrc = html.match(/<script>\s*(tailwind\.config[\s\S]*?)<\/script>/i)?.[1] ?? '';
  const config = configSrc.replace(/tailwind\.config/, 'if (window.tailwind) window.tailwind.config');
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderAetherSection(_section: Section, _ctx: RenderCtx): VNode {
    return el('div', { id: AETHER_VARIANT }, [
      fonts ? el('link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }) : null,
      fonts ? el('link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true }) : null,
      fonts ? el('link', { rel: 'stylesheet', href: fonts }) : null,
      el('script', { src: 'https://cdn.tailwindcss.com' }),
      config ? el('script', {}, [trusted(config)]) : null,
      style ? el('style', {}, [trusted(style)]) : null,
      trusted(body),
    ]) as VNode;
  };
}
