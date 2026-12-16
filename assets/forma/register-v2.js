// FORMA adapter: original template files are fetched verbatim and never rewritten on disk.
import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource,s as rememberSource} from '../photo-loader-CGKfTwtA.js';
import {onCatalogueChange} from '../luxury/dom-observer.js';
// The demo references these files by URL instead of inlining their bytes again (catalogue/asset-sources).
const remember=(data,url)=>{if(typeof rememberSource==='function')rememberSource(data,url);return data;};
const id='forma-atelier',json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
async function text(response){if(!response.ok)throw Error('FORMA resource: '+response.status);return response.text();}
export function installForma(){
 if(templates.some(template=>template.id===id))return;
 let buildLoaded;
 registerResource(id,async()=>{
  const base=new URL('../../forma-atelier/',import.meta.url);
  const [html,manifest,metadata,sprite]=await Promise.all([
   fetch(new URL('index.html',base)).then(text),fetch(new URL('manifest.json',base)).then(text).then(JSON.parse),
   fetch(new URL('./metadata.json',import.meta.url)).then(text).then(JSON.parse),fetch(new URL('assets/icons.svg',base)).then(text)
  ]);
  const assets=await Promise.all(metadata.assets.map(async asset=>{
   const response=await fetch(new URL('assets/'+asset.file,base));if(!response.ok)throw Error('FORMA asset: '+response.status);
   const bytes=new Uint8Array(await response.arrayBuffer());let value='';for(let start=0;start<bytes.length;start+=8192)value+=String.fromCharCode(...bytes.subarray(start,start+8192));
   return {path:'/assets/'+id+'/'+asset.file,mime:asset.mime,data:remember(btoa(value),response.url)};
  }));
  const css=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(match=>match[1]).join('\n');
  const body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,'').replaceAll('assets/icons.svg#','#forma-symbol-');
  const originalScript=html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const inlineSprite=sprite.replace('<svg ','<svg aria-hidden="true" style="position:absolute;width:0;height:0;overflow:hidden" ').replace(/id="([^"]+)"/g,'id="forma-symbol-$1"');
  const fields=metadata.fields,initial=Object.fromEntries(fields.map(field=>[field.key,field.initial]));
  for(const field of fields)SECTIONS.hero.fields.push({key:field.key,label:{en:field.id,ru:field.id},kind:field.kind,variants:[id],max:6000});
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const assetMap=Object.fromEntries(assets.map(asset=>['assets/'+asset.path.split('/').pop(),ctx.asset(asset.path)]));
   const resolve=value=>Object.entries(assetMap).reduce((value,[path,url])=>value.split(path).join(url),value);
   // Escape map keys so the standalone exporter's global URL deduplication cannot corrupt them.
   const map='{'+Object.entries(assetMap).map(([key,value])=>JSON.stringify(key).replace(/\//g,'\\u002f')+':'+JSON.stringify(value)).join(',')+'}';
   const helper='const __formaMap='+map+';const __formaAsset=file=>__formaMap["assets/"+file]||("assets/"+file);';
   let script=originalScript.replace("if(!root)return;","if(!root)return;"+helper)
    .replace("let lang=store.get('lang','en');","let lang="+JSON.stringify(ctx.locale)+';')
    .replaceAll('assets/icons.svg#','#forma-symbol-')
    .replace(/src="assets\/\$\{([^}]+)\}"/g,(_match,expression)=>'src="${__formaAsset('+expression+')}"')
    .replace("main.src='assets/'+b.dataset.gallery","main.src=__formaAsset(b.dataset.gallery)");
   const edits={};for(const field of fields){const value=section.props[field.key];if(value&&JSON.stringify(value)!==JSON.stringify(initial[field.key]))edits[field.key]=field.kind==='image'?{...value,src:ctx.asset(value.src)}:value;}
   const bridge='('+formaBridge.toString()+')('+json({id,section:section.id,editable:ctx.editable,fields,edits})+');';
   return h('div',{'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(resolve(css))),raw(inlineSprite+body),h('script',null,raw(bridge+script)));
  };
  SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  buildLoaded=(options={})=>{
   const site=buildTemplate(()=>({id,name:manifest.name.en,preset:'paper',noHeader:true,nav:[],pages:[{slug:'',title:[manifest.name.en,manifest.name.ru],description:[manifest.description.en,manifest.description.ru],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],themePatch:{colors:{background:'#F7F5EC',surface:'#EAE7DD',text:'#25291F',muted:'#64695C',primary:'#D7FF58',secondary:'#171A16',accent:'#D7FF58'}}}),options);
   site.layout.footer=null;site.assets.push(...assets.map(asset=>({...asset})));return site;
  };
 });
 const info={id,category:'ecommerce',name:{en:'FORMA Atelier',ru:'FORMA — ателье'},description:{en:'Collectible furniture: interactive object, eight products, finishes, wishlist and local demo checkout.',ru:'Коллекционная мебель: интерактивный объект, восемь товаров, отделки, избранное и локальный демо-заказ.'},exports:['html','php'],badge:{en:'5 interactive views · EN / RU',ru:'5 интерактивных экранов · EN / RU'},build(options={}){if(!buildLoaded)throw Error('FORMA resources have not loaded');return buildLoaded(options);}};
 // Run after the existing category ordering; older releases retain their order.
 const at=templates.findIndex(template=>template.category==='ecommerce');templates.splice(at<0?templates.length:at,0,info);
}
function formaBridge(config){
 const root=document.getElementById(config.id);if(!root)return;
 // Fragment navigation is allowed for opaque srcdoc origins; history.replaceState is not.
 if(!location.hash)location.hash='#/home';
 window.addEventListener('click',event=>{
  if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const target=event.target.closest?.('a[href],button,input');if(!target||!root.contains(target))return;
  if(target.type==='submit'&&target.form){event.preventDefault();const form=target.form;if(form.noValidate||target.formNoValidate||form.reportValidity())form.dispatchEvent(new SubmitEvent('submit',{bubbles:true,cancelable:true,submitter:target}));return;}
  const href=target.getAttribute('href');if(href?.startsWith('#/')){event.preventDefault();event.stopImmediatePropagation();location.hash=href;}
 },true);
 const apply=()=>{
  const lang=root.lang==='ru'?'ru':'en';
  for(const field of config.fields){for(const element of root.querySelectorAll('[data-baddy-edit="'+field.id+'"]')){
   if(config.editable){const key=config.section+'|'+field.key;if(element.dataset.wbField!==key)element.dataset.wbField=key;if(element.dataset.wbSection!==config.section)element.dataset.wbSection=config.section;}
   const edit=config.edits[field.key];if(!edit)continue;
   if(field.kind==='image'){
    if(edit.src&&element.getAttribute('src')!==edit.src)element.setAttribute('src',edit.src);
    const alt=typeof edit.alt==='string'?edit.alt:edit.alt?.[lang];if(alt&&element.alt!==alt)element.alt=alt;
   }else{const value=typeof edit==='string'?edit:edit[lang]??edit.en;if(typeof value==='string'&&element.textContent!==value)element.textContent=value;}
  }}
  const labels=lang==='ru'?{language:'Переключить язык',cart:'Открыть корзину',menu:'Открыть меню'}:{language:'Switch language',cart:'Open shopping bag',menu:'Open menu'};
  for(const [action,label]of Object.entries(labels)){const element=root.querySelector('[data-action="'+action+'"]');if(element&&element.getAttribute('aria-label')!==label)element.setAttribute('aria-label',label);}
 };
 let queued=false,busy=false;
 const run=()=>{queued=false;if(busy)return;busy=true;try{apply();}finally{busy=false;}};
 new MutationObserver(()=>{if(!busy&&!queued){queued=true;queueMicrotask(run);}}).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['lang']});queueMicrotask(run);
}
export function installFormaCovers(){
 const update=()=>{
  const lang=document.documentElement.lang==='ru'?'ru':'en';
  for(const card of document.querySelectorAll('.baddyy-template-card')){
   if(!['FORMA Atelier','FORMA — ателье'].includes(card.querySelector('h3')?.textContent?.trim()))continue;
   let image=card.querySelector(':scope > img');if(!image){image=document.createElement('img');card.prepend(image);}
   const src='./forma-atelier/previews/card-'+lang+'.webp?v=c1';if(image.getAttribute('src')!==src)image.setAttribute('src',src);
   image.dataset.formaHomepage=lang;image.width=1440;image.height=900;image.loading='lazy';image.decoding='async';image.alt=(lang==='ru'?'Главная страница: ':'Demo homepage: ')+'FORMA';image.style.objectFit='contain';image.style.background='#1B1E18';
  }
 };
 onCatalogueChange(update);
}
