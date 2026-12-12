// Shared preview adapter for the two static shops. Export paths remain untouched.
export function previewPhotos(id, keys, ctx) {
  const prefix='/assets/img/'+id+'-', map={};
  for(const key of keys){const path=prefix+key+'.webp',url=ctx.asset(path);if(url!==path)map[path]=url;}
  const pattern=new RegExp(prefix.replace(/[/-]/g,'\\$&')+'[\\w-]+\\.webp','g');
  const resolve=text=>Object.keys(map).length?text.replace(pattern,path=>map[path]??path):text;
  // Escape virtual-path keys so the HTML exporter's asset substitution cannot
  // rewrite the lookup keys themselves into image data.
  const serializedMap='{'+Object.entries(map).map(([path,url])=>JSON.stringify(path).replace(/\//g,'\\u002f')+':'+JSON.stringify(url)).join(',')+'}';
  const script=Object.keys(map).length
    ? '(function(){var m='+serializedMap.replace(/</g,'\\u003c')+',d=new WeakMap();'+
      'function f(e){var s=e.getAttribute("src");if(!s||!m[s]||d.get(e)===s)return;d.set(e,s);e.setAttribute("src",m[s])}'+
      'function w(n){if(n.nodeType!==1)return;if(n.tagName==="IMG")f(n);if(n.querySelectorAll)n.querySelectorAll("img[src]").forEach(f)}'+
      'new MutationObserver(function(r){r.forEach(function(x){if(x.type==="attributes")f(x.target);else x.addedNodes.forEach(w)})}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["src"]});})();'
    : '';
  const route=Object.keys(map).length
    ? '(function(){var id='+JSON.stringify(id)+';window.addEventListener("click",function(event){if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;var control=event.target&&event.target.closest?event.target.closest("button,input"):null,root=document.getElementById(id);if(control&&control.type==="submit"&&control.form&&root&&root.contains(control.form)){event.preventDefault();var form=control.form;if(form.noValidate||control.formNoValidate||form.reportValidity())form.dispatchEvent(new SubmitEvent("submit",{bubbles:true,cancelable:true,submitter:control}));return;}var target=event.target&&event.target.closest?event.target.closest("a[href]"):null,root=document.getElementById(id);if(!target||!root||!root.contains(target))return;var href=target.getAttribute("href");if(!href||href.slice(0,2)!=="#/")return;event.preventDefault();event.stopImmediatePropagation();window.location.hash=href;},true);})();'
    : '';
  return {resolve,script:route+script};
}
