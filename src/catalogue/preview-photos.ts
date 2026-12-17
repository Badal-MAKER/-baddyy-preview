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
export function previewPhotos(id: string, keys: readonly string[], ctx: RenderCtx, ext: 'webp' | 'jpg' = 'webp') {
  const prefix = `/assets/img/${id}-`;
  const map: Record<string, string> = {};
  for (const key of keys) {
    const path = `${prefix}${key}.${ext}`;
    const url = ctx.asset(path);
    if (url !== path) map[path] = url;
  }
  const pattern = new RegExp(`${prefix.replace(/[/-]/g, '\\$&')}[\\w-]+\\.${ext}`, 'g');
  const resolve = (s: string) => (Object.keys(map).length ? s.replace(pattern, (p) => map[p] ?? p) : s);
  // The standalone HTML exporter substitutes virtual asset paths globally.
  // Escape lookup keys, while keeping image values available for deduplication.
  const serializedMap = '{' + Object.entries(map).map(([path, url]) =>
    JSON.stringify(path).replace(/\//g, '\\u002f') + ':' + JSON.stringify(url),
  ).join(',') + '}';
  const script = Object.keys(map).length
    ? `(function(){var m=${serializedMap.replace(/</g, '\\u003c')},r={};for(var k in m)r[m[k]]=k;` +
      // Re-resolve every virtual src AND tag pre-resolved data URIs (JS-rendered cards, e.g. vela-nila 27/27) with data-kit-src.
      'function f(e){var s=e.getAttribute("src");if(!s)return;if(m[s]){e.setAttribute("data-kit-src",s);if(s!==m[s])e.setAttribute("src",m[s]);return;}if(r[s]&&!e.getAttribute("data-kit-src"))e.setAttribute("data-kit-src",r[s]);}' +
      'function w(n){if(n.nodeType!==1)return;if(n.tagName==="IMG")f(n);if(n.querySelectorAll)n.querySelectorAll("img[src]").forEach(f)}' +
      'new MutationObserver(function(recs){recs.forEach(function(x){if(x.type==="attributes")f(x.target);else x.addedNodes.forEach(w)})})' +
      '.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});' +
      'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",function(){w(document.documentElement)},{once:true});else w(document.documentElement);})();'
    : '';
  // The editor canvas is a sandbox without allow-forms: submit buttons are replayed as submit events.
  // Hash links change the page; a template text inside a link card (kit templates) is edited instead of followed.
  const route=Object.keys(map).length && ['aether-peak', 'vibe-cart', 'neo-labs', 'urbankey', 'forma-homes', 'sola-quarter', 'solstice-pulse', 'vela-nila', 'mono-volt', 'azulejo-mar', 'koji', 'arcline', 'aurelia-medical'].includes(id)
    ? '(function(){var id='+JSON.stringify(id)+';window.addEventListener("click",function(event){if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;var control=event.target&&event.target.closest?event.target.closest("button,input"):null,root=document.getElementById(id);if(control&&control.type==="submit"&&control.form&&root&&root.contains(control.form)){event.preventDefault();var form=control.form;if(form.noValidate||control.formNoValidate||form.reportValidity())form.dispatchEvent(new SubmitEvent("submit",{bubbles:true,cancelable:true,submitter:control}));return;}var target=event.target&&event.target.closest?event.target.closest("a[href]"):null,root=document.getElementById(id);if(!target||!root||!root.contains(target))return;var href=target.getAttribute("href");if(!href||href.slice(0,2)!=="#/")return;var text=event.target.closest("[data-wb-field]");if(text&&text!==target&&target.contains(text)&&text.getAttribute("data-wb-field").indexOf("|kit.t.")>0){event.preventDefault();return;}event.preventDefault();event.stopImmediatePropagation();window.location.hash=href;},true);})();'
    : '';
  return { resolve, script: route + script };
}
