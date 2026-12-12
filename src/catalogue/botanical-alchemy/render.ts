import type { VNode } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';

export const BOTANICAL_VARIANT = 'botanical-alchemy';

/**
 * Рендерер секции hero для BOTANICAL ALCHEMY. Разметка извлекается из единственного
 * канонического файла `site.html` (те же байты, что в public/botanical-alchemy/index.html)
 * и вставляется без изменений: шрифты, Tailwind CDN + конфиг, свои стили и всё тело
 * документа со встроенным скриптом. «Один в один» — без перерисовки.
 *
 * В отличие от aether-peak, фото-локализация не нужна: все визуалы — инлайн SVG,
 * внешних http(s)-запросов на ресурсы в шаблоне нет (только Google Fonts + Tailwind CDN).
 */
export function makeBotanicalRenderer(h: unknown, raw: unknown, siteHtml: string) {
  const html = siteHtml;
  const style = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1] ?? '';
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const fonts = html.match(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/i)?.[1] ?? '';
  // В export-окружении CDN скриптов нет: обращение к голому `tailwind` давало ReferenceError
  // (export-corpus считает это ошибкой шаблона). Guard: конфиг применяется только если CDN загрузился.
  const configSrc = html.match(/<script>\s*(tailwind\.config[\s\S]*?)<\/script>/i)?.[1] ?? '';
  const config = configSrc.replace(/tailwind\.config/, 'if (window.tailwind) window.tailwind.config');
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderBotanicalSection(_section: Section, _ctx: RenderCtx): VNode {
    return el('div', { id: BOTANICAL_VARIANT }, [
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
