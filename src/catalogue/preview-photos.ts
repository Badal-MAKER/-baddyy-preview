import type { RenderCtx } from '../core/render/context';

/**
 * Фото статических магазинов (VIBE CART, NEO / LABS, ARCHIVE OBJECTS) записаны в разметке и в скрипте
 * строками `/assets/img/<id>-<key>.webp`, часть путей скрипт собирает на ходу (`'/assets/img/x-' + file`). В экспорте
 * эти файлы лежат рядом со страницей, а в превью редактора (srcdoc) путь не открывается — фото пустые.
 *
 * В превью ctx.asset возвращает data URI: литеральные пути заменяются сразу, а для собранных скриптом добавляется
 * маленький скрипт с картой «путь → data URI», который один раз подменяет src у появляющихся картинок. В экспорте ctx.asset
 * возвращает путь без изменений, поэтому разметка экспорта не меняется и скрипт не добавляется.
 */
export function previewPhotos(id: string, keys: readonly string[], ctx: RenderCtx) {
  const prefix = `/assets/img/${id}-`;
  const map: Record<string, string> = {};
  for (const key of keys) {
    const path = `${prefix}${key}.webp`;
    const url = ctx.asset(path);
    if (url !== path) map[path] = url;
  }
  const pattern = new RegExp(`${prefix.replace(/[/-]/g, '\\$&')}[\\w-]+\\.webp`, 'g');
  const resolve = (s: string) => (Object.keys(map).length ? s.replace(pattern, (p) => map[p] ?? p) : s);
  const script = Object.keys(map).length
    ? `(function(){var m=${JSON.stringify(map).replace(/</g, '\\u003c')},d=new WeakMap();` +
      // Каждый адрес картинки меняется не больше одного раза: выгрузка одним файлом сама переписывает src,
      // и без этой метки скрипт и выгрузка перебрасывали адрес друг другу бесконечно (страница не загружалась).
      'function f(e){var s=e.getAttribute("src");if(!s||!m[s]||d.get(e)===s)return;d.set(e,s);e.setAttribute("src",m[s])}' +
      'function w(n){if(n.nodeType!==1)return;if(n.tagName==="IMG")f(n);if(n.querySelectorAll)n.querySelectorAll("img[src]").forEach(f)}' +
      'new MutationObserver(function(r){r.forEach(function(x){if(x.type==="attributes")f(x.target);else x.addedNodes.forEach(w)})})' +
      '.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});})();'
    : '';
  return { resolve, script };
}
