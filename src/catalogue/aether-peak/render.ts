import type { VNode } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';

export const AETHER_VARIANT = 'aether-peak';

/**
 * Рендерер секции hero для AETHER PEAK. Разметка извлекается из единственного
 * канонического файла `site.html` (те же байты, что в public/aether-peak/index.html)
 * и вставляется без изменений: шрифты, Tailwind CDN + конфиг, свои стили и всё тело
 * документа со встроенным скриптом. «Один в один» — без перерисовки.
 */
export function makeAetherRenderer(h: unknown, raw: unknown, html: string) {
  const style = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1] ?? '';
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const fonts = html.match(/<link href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"[^>]*>/i)?.[1] ?? '';
  const config = html.match(/<script>\s*(tailwind\.config[\s\S]*?)<\/script>/i)?.[1] ?? '';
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
