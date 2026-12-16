import type { VNode } from '../../core/render/vnode';
import { escapeHtml, toHtml } from '../../core/render/vnode';
import type { Section } from '../../core/schema';
import type { RenderCtx } from '../../core/render/context';

export const AETHER_VARIANT = 'aether-peak';
export const AETHER_FORM_ID = 'aether-dispatch';

// site.html is offline: Tailwind compiled ahead of time and self-hosted fonts sit inline in its <style>, photos are
// relative files (images/<key>.webp next to public/aether-peak/index.html). In the builder the photos are the
// template's assets /assets/img/aether-peak-<key>.webp (bytes in site.assets, see runtime.ts); exports ship them.
export function localiseAetherPhotos(html: string): string {
  return html.replaceAll('images/', '/assets/img/aether-peak-');
}

/**
 * Рендерер секции hero для AETHER PEAK. Разметка извлекается из единственного
 * канонического файла `site.html` (те же байты, что в public/aether-peak/index.html)
 * и вставляется без изменений: стили (с Tailwind и шрифтами) и всё тело документа
 * со встроенным скриптом. Внешних запросов нет. «Один в один» — без перерисовки.
 */
export function makeAetherRenderer(h: unknown, raw: unknown, siteHtml: string, leadClient = '') {
  const html = localiseAetherPhotos(siteHtml);
  const style = html.match(/<style[^>]*>([\s\S]*?)<\/style>/i)?.[1] ?? '';
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] ?? '';
  const el = h as (t: string, a?: Record<string, unknown>, c?: unknown[]) => VNode;
  const trusted = raw as (s: string) => VNode;
  return function renderAetherSection(_section: Section, ctx: RenderCtx): VNode {
    const lead = ctx.lead(AETHER_FORM_ID);
    const markup = lead
      ? body.replaceAll(' data-lead-slot>', Object.entries(lead.attrs).map(([k, v]) => ` ${k}="${escapeHtml(v)}"`).join('') + '>' + toHtml(lead.hidden))
      : body.replaceAll(' data-lead-slot>', '>');
    return el('div', { id: AETHER_VARIANT }, [
      style ? el('style', {}, [trusted(style)]) : null,
      leadClient ? el('script', {}, [trusted(leadClient)]) : null,
      trusted(markup),
    ]) as VNode;
  };
}
