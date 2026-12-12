// Shared preview adapter for the two static shops. Export paths remain untouched.
export function previewPhotos(id, keys, ctx) {
  const prefix='/assets/img/'+id+'-', map={};
  for(const key of keys){const path=prefix+key+'.webp',url=ctx.asset(path);if(url!==path)map[path]=url;}
  const pattern=new RegExp(prefix.replace(/[/-]/g,'\\$&')+'[\\w-]+\\.webp','g');
  const resolve=text=>Object.keys(map).length?text.replace(pattern,path=>map[path]??path):text;
  const script=Object.keys(map).length
    ? '(function(){var m='+JSON.stringify(map).replace(/</g,'\\u003c')+',d=new WeakMap();'+
      'function f(e){var s=e.getAttribute("src");if(!s||!m[s]||d.get(e)===s)return;d.set(e,s);e.setAttribute("src",m[s])}'+
      'function w(n){if(n.nodeType!==1)return;if(n.tagName==="IMG")f(n);if(n.querySelectorAll)n.querySelectorAll("img[src]").forEach(f)}'+
      'new MutationObserver(function(r){r.forEach(function(x){if(x.type==="attributes")f(x.target);else x.addedNodes.forEach(w)})}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});})();'
    : '';
  return {resolve,script};
}

