(() => {
  const brand = 'Baddy site builder';
  const rename = value => value.replace(/(?:webstudio\s+Baddyy|Baddyy\s+(?:website|site) builder|Конструктор сайтов Baddyy|(?<![\w./@-])Baddyy(?![\w./@-]))/gi, brand);
  const logo = new URL('./baddyy-logo.svg?v=baddy1',document.currentScript.src).href;
  const excluded = 'script,style,textarea,input,[contenteditable],iframe,.baddyy-project-list';
  function update(el) {
    if (!el || el.nodeType !== 1 || el.closest(excluded)) return;
    if (el.matches('img') && /baddyy-brand\.jpg(?:[?#]|$)/.test(el.getAttribute('src') || '')) {
      el.src=logo; el.alt=brand;
      el.style.cssText+=';position:static;inset:auto;width:100%;height:100%;max-width:100%;object-fit:contain;object-position:left center';
    }
    for (const key of ['aria-label','title','alt']) {
      const value=el.getAttribute(key);
      if(value && rename(value)!==value) el.setAttribute(key,rename(value));
    }
    for(const n of el.childNodes) {
      if(n.nodeType===3){const v=rename(n.data); if(v!==n.data)n.data=v;}
      else if(n.nodeType===1)update(n);
    }
  }
  update(document.documentElement);
  new MutationObserver(records=>{
    for(const r of records){
      if(r.type==='characterData')update(r.target.parentElement);
      else for(const n of r.addedNodes)update(n.nodeType===3?n.parentElement:n);
    }
  }).observe(document.documentElement,{subtree:true,childList:true,characterData:true});
})();
