import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource,s as rememberSource} from '../photo-loader-CGKfTwtA.js';
import {onCatalogueChange} from '../luxury/dom-observer.js';
// The demo references these files by URL instead of inlining their bytes again (core/render/asset-sources).
const remember=(data,url)=>{if(typeof rememberSource==='function')rememberSource(data,url);return data;};
const id='nova-pulse-landing';
const escJson=value=>JSON.stringify(value).replace(/</g,'\\u003c');
export function installNovaPulse(){
 if(templates.some(template=>template.id===id))return;
 let buildLoaded;
 registerResource(id,async()=>{
  const base=new URL('../../nova-pulse-landing/',import.meta.url);
  const [html,manifest,metadata]=await Promise.all([
   fetch(new URL('index.html',base)).then(readText),
   fetch(new URL('manifest.json',base)).then(readJson),
   fetch(new URL('./metadata.json',import.meta.url)).then(readJson)
  ]);
  const assets=await Promise.all(metadata.assets.map(async asset=>{
   const response=await fetch(new URL('assets/'+asset.file,base));if(!response.ok)throw Error('NOVA asset: '+response.status);
   const bytes=new Uint8Array(await response.arrayBuffer());let binary='';
   for(let start=0;start<bytes.length;start+=8192)binary+=String.fromCharCode(...bytes.subarray(start,start+8192));
   return {path:'/assets/'+id+'/'+asset.file,mime:asset.mime,data:remember(btoa(binary),response.url)};
  }));
  const css=html.match(/<style>([\s\S]*?)<\/style>/i)[1];
  const source=html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,'');
  const fields=metadata.fields,initial=Object.fromEntries(fields.map(field=>[field.key,field.initial]));
  for(const field of fields)SECTIONS.hero.fields.push({key:field.key,label:{en:field.id,ru:field.id},kind:field.kind,variants:[id],max:5000});
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const resolve=text=>assets.reduce((value,asset)=>value.split('assets/'+asset.path.split('/').pop()).join(ctx.asset(asset.path)),text);
   const edits={};
   for(const field of fields){const value=section.props[field.key];if(value&&JSON.stringify(value)!==JSON.stringify(initial[field.key]))edits[field.key]=field.kind==='image'?{src:ctx.asset(value.src)}:value;}
   const bridge='('+previewBridge.toString()+')('+escJson({id,section:section.id,editable:ctx.editable,locale:ctx.locale,fields,edits})+');';
   const code=resolve(source).replace(/const initialLang = [^\n]+;/,'const initialLang = '+JSON.stringify(ctx.locale)+';');
   return h('div',{'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(resolve(css))),raw(resolve(body)),h('script',null,raw(bridge+code)));
  };
  SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  buildLoaded=(options={})=>{
   const site=buildTemplate(()=>({id,name:'NOVA PULSE',preset:'midnight',noHeader:true,nav:[],pages:[{slug:'',title:[manifest.name.en,manifest.name.ru],description:[manifest.description.en,manifest.description.ru],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],themePatch:{colors:{background:'#080714',surface:'#121026',text:'#F8F9FF',muted:'#B4B8D4',primary:'#B8FF3D',secondary:'#FF4FD8',accent:'#52ECFF'}}}),options);
   site.layout.footer=null;site.assets.push(...assets.map(asset=>({...asset})));return site;
  };
 });
 const info={id,category:'landing',name:{en:'NOVA PULSE',ru:'NOVA PULSE'},description:{en:'Neon growth landing: five views, live ROI, palettes, cases, package bag and local brief.',ru:'Неоновый лендинг: 5 разделов, ROI-калькулятор, палитры, кейсы, корзина пакетов и бриф.'},exports:['html','php'],badge:{en:'5 interactive views · EN / RU',ru:'5 интерактивных экранов · EN / RU'},build(options={}){if(!buildLoaded)throw Error('NOVA resources are not loaded');return buildLoaded(options);}};const at=templates.findIndex(template=>template.category==='landing');templates.splice(at<0?templates.length:at,0,info);
}
async function readText(response){if(!response.ok)throw Error('NOVA source: '+response.status);return response.text();}
async function readJson(response){return JSON.parse(await readText(response));}
function previewBridge(config){
 const root=document.getElementById(config.id);if(!root)return;
 window.addEventListener('click',event=>{
  if(event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const target=event.target.closest?.('a[href],button,input');if(!target||!root.contains(target))return;
  if(target.type==='submit'&&target.form){event.preventDefault();const form=target.form;if(form.noValidate||target.formNoValidate||form.reportValidity())form.dispatchEvent(new SubmitEvent('submit',{bubbles:true,cancelable:true,submitter:target}));return;}
  const href=target.getAttribute('href');if(href?.startsWith('#/')){event.preventDefault();event.stopImmediatePropagation();window.location.hash=href;}
 },true);
 const apply=()=>{
  const lang=document.documentElement.lang==='ru'?'ru':'en';
  for(const field of config.fields){for(const element of root.querySelectorAll('[data-baddy-edit="'+field.id+'"]')){
   if(config.editable){element.dataset.wbField=config.section+'|'+field.key;element.dataset.wbSection=config.section;}
   const edit=config.edits[field.key];if(!edit)continue;
   if(field.kind==='image'){if(edit.src&&element.getAttribute('src')!==edit.src)element.setAttribute('src',edit.src);}
   else{const value=typeof edit==='string'?edit:edit[lang]??edit.en;if(typeof value==='string'&&element.textContent!==value)element.textContent=value;}
  }}
 };
 let queued=false,busy=false;
 const run=()=>{queued=false;if(busy)return;busy=true;try{apply();}finally{busy=false;}};
 const schedule=()=>{if(!busy&&!queued){queued=true;queueMicrotask(run);}};
 new MutationObserver(schedule).observe(root,{childList:true,subtree:true,characterData:true});
 new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
 queueMicrotask(run);
}
export function installNovaCovers(){
 const update=()=>{
  const lang=document.documentElement.lang==='ru'?'ru':'en';
  for(const card of document.querySelectorAll('.baddyy-template-card')){
   if(card.querySelector('h3')?.textContent?.trim()!=='NOVA PULSE')continue;
   let image=card.querySelector(':scope > img');if(!image){image=document.createElement('img');card.prepend(image);}
   const src='./nova-pulse-landing/previews/card-'+lang+'.webp?v=c1';
   if(image.getAttribute('src')!==src)image.setAttribute('src',src);
   image.dataset.novaHomepage=lang;image.width=720;image.height=360;image.loading='lazy';image.decoding='async';image.alt=(lang==='ru'?'Главная страница: ':'Demo homepage: ')+'NOVA PULSE';
  }
 };
 onCatalogueChange(update);
}
