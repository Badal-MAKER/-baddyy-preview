import type { VNode } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';
import { resolveShopKit, type ShopKitConfig } from '../shop-kit';

export const BOTANICAL_VARIANT = 'botanical-alchemy';

/**
 * Рендерер секции hero для BOTANICAL ALCHEMY. Разметка извлекается из единственного
 * канонического файла `site.html` (те же байты, что в public/botanical-alchemy/index.html)
 * и вставляется без изменений: локально скомпилированный Tailwind + шрифтовые стеки и свои стили,
 * а также всё тело документа со встроенным скриптом. Внешних CDN и запросов нет.
 *
 * В отличие от aether-peak, фото-локализация не нужна: все визуалы — инлайн SVG.
 */
export function makeBotanicalRenderer(h: unknown, raw: unknown, siteHtml: string, kit?: ShopKitConfig) {
  const html = siteHtml;
  const style = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map((m) => m[1]).join('\n');
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderBotanicalSection(section: Section, ctx: RenderCtx): VNode {
    const resolved = resolveShopKit(BOTANICAL_VARIANT, section, ctx, [], body, kit);
    return el('div', { id: BOTANICAL_VARIANT, 'data-wb-section': ctx.editable ? section.id : undefined }, [
      style ? el('style', {}, [trusted(style)]) : null,
      resolved.extraCss ? el('style', {}, [trusted(resolved.extraCss)]) : null,
      resolved.kitScript ? el('script', {}, [trusted(resolved.kitScript)]) : null,
      trusted(resolved.markup),
      resolved.bridgeScript ? el('script', {}, [trusted(resolved.bridgeScript)]) : null,
    ]) as VNode;
  };
}
