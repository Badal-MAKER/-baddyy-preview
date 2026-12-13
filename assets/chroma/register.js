import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource} from '../photo-loader-CGKfTwtA.js';
const id='chroma-live';
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function read(response){if(!response.ok)throw Error('CHROMA resource: '+response.status);return response.text();}
function set(object,path,value){const keys=path.split('.'),last=keys.pop();let cursor=object;for(const key of keys)cursor=cursor[key]||(cursor[key]={});cursor[last]=value;}
export function installChroma(){
 if(templates.some(template=>template.id===id))return;
 let buildLoaded;
 registerResource(id,async()=>{
  const base=new URL('../../chroma-live/',import.meta.url);
  const [html,manifest,map,metadata]=await Promise.all([
   fetch(new URL('index.html?v=1',base)).then(read),fetch(new URL('manifest.json',base)).then(read).then(JSON.parse),
   fetch(new URL('edit-map.json',base)).then(read).then(JSON.parse),fetch(new URL('./metadata.json',import.meta.url)).then(read).then(JSON.parse)
  ]);
  if(manifest.entry!=='index.html'||manifest.category!=='events')throw Error('Unsupported CHROMA manifest');
  const document=new DOMParser().parseFromString(html,'text/html');
  const mapped=map.editableElements.map(entry=>({...entry,i18n:document.querySelector(entry.selector)?.getAttribute('data-i18n'),file:document.querySelector(entry.selector)?.getAttribute('src')}));
  const fields=metadata.fields.map(field=>({...field,selector:mapped.find(entry=>entry.type==='text'&&entry.i18n===field.path)?.selector||'[data-i18n="'+field.path+'"],[data-i18n-placeholder="'+field.path+'"]'}));
  const imageFiles=manifest.assets.filter(file=>/\.(?:jpg|jpeg|png|webp|svg)$/i.test(file));
  for(const file of imageFiles){const entry=mapped.find(entry=>entry.type==='image'&&entry.file===file);fields.push({key:'chroma_image_'+file.replace(/[^a-zA-Z0-9]+/g,'_'),file,selector:entry?.selector,kind:'image',label:{en:entry?.key||file,ru:entry?.key||file},initial:{src:'/assets/chroma-live/'+file,alt:{en:entry?document.querySelector(entry.selector).getAttribute('alt')||'CHROMA LIVE':'CHROMA LIVE',ru:'CHROMA LIVE'}}});}
  const initial=Object.fromEntries(fields.map(field=>[field.key,field.initial]));
  const files=[manifest.entry,...manifest.assets,'favicon.svg','manifest.json','edit-map.json','previews/home-en.webp','previews/home-ru.webp'];
  const assets=await Promise.all([...new Set(files)].map(async file=>{
   const response=await fetch(new URL(file,base));if(!response.ok)throw Error('CHROMA asset '+file+': '+response.status);
   const bytes=new Uint8Array(await response.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
   const mime=/\.html$/.test(file)?'application/octet-stream':/\.json$/.test(file)?'application/json':/\.svg$/.test(file)?'image/svg+xml':/\.webp$/.test(file)?'image/webp':'image/jpeg';
   return {file,path:'/assets/chroma-live/'+file,mime,data:btoa(binary)};
  }));
  for(const field of fields)if(!SECTIONS.hero.fields.some(item=>item.key===field.key))SECTIONS.hero.fields.push({key:field.key,label:field.label,kind:field.kind,localized:field.kind==='text',variants:[id],max:10000});
  const css=html.match(/<style>([\s\S]*?)<\/style>/i)[1],source=html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,'');
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const translations={en:{},ru:{}};
   for(const field of fields.filter(f=>f.kind==='text')){const value=section.props[field.key]??field.initial;for(const locale of ['en','ru'])set(translations[locale],field.path,String(typeof value==='string'?value:value[locale]??value.en??'').replace(/[<>]/g,''));}
   const urls=Object.fromEntries(assets.map(asset=>{const field=fields.find(f=>f.file===asset.file),value=field?(section.props[field.key]??field.initial):null;return [asset.file,ctx.asset(value?.src||asset.path).replace(/["<>]/g,'')];}));
   // Resolve runtime copies through Baddy's asset pipeline. The stored package paths remain unchanged.
   let code=source.replace('var I18N=','state.lang='+json(ctx.locale==='ru'?'ru':'en')+';var I18N=');
   code=code.replace('function t(path)', 'I18N='+json(translations)+';function t(path)');
   code=code.replace(/(['"])(images\/[^'"\s]+)\1/g,(match,quote,file)=>urls[file]?json(urls[file]):match);
   const markup=body.replace(/<img\b[^>]*>/g,tag=>{
    const file=tag.match(/\bsrc="([^"]+)"/)?.[1];if(!urls[file])return tag;
    let result=tag.replace(/\bsrc="[^"]*"/,'src="'+esc(urls[file])+'"');
    const field=fields.find(item=>item.file===file),image=field&&section.props[field.key];
    if(image?.alt&&JSON.stringify(image.alt)!==JSON.stringify(field.initial.alt)){
     const alt=typeof image.alt==='string'?image.alt:image.alt[ctx.locale]??image.alt.en??'';
     result=result.replace(/\balt="[^"]*"/,'alt="'+esc(alt)+'"');
    }
    return result;
   });
   const bridge=';('+editorBridge.toString()+')('+json({id,section:section.id,editable:ctx.editable,fields:fields.filter(f=>f.selector).map(({key,selector})=>({key,selector})),mapped:mapped.map(({key,selector,type})=>({key,selector,type}))})+');';
   return h('div',{id,'data-wb-section':ctx.editable?section.id:undefined},h('link',{rel:'icon',type:'image/svg+xml',href:urls['favicon.svg']}),h('style',null,raw(css)),raw(markup),h('script',null,raw(code+bridge)));
  };
  SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  buildLoaded=(options={})=>{
   const p=manifest.palette;
   const site=buildTemplate(()=>({id,name:manifest.name,preset:'paper',noHeader:true,nav:[],forms:[],
    pages:[{slug:'',title:[manifest.name+' — Digital Event Experience',manifest.name+' — цифровое событие'],description:[manifest.description,'Событие с программой, личным треком, спикерами, картой площадки, checkout и QR-билетом.'],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],
    themePatch:{colors:{background:p.bgCanvas,surface:p.bgSurface,text:p.textInk,muted:p.textMuted,primary:p.accentViolet,secondary:p.accentPeach,accent:p.accentMint}}}),{locales:manifest.languages,...options});
   site.layout.footer=null;site.assets.push(...assets.map(({file,...asset})=>({...asset})));return site;
  };
 });
 const template={id,category:'events',name:{en:'CHROMA // LIVE',ru:'CHROMA // LIVE'},description:{en:'Five hash pages: schedule, personal track, speaker profiles, venue map, local checkout and scannable QR pass.',ru:'Пять hash-страниц: программа, личный трек, спикеры, карта, локальный checkout и считываемый QR-билет.'},exports:['html','php'],badge:{en:'5 hash pages · EN / RU',ru:'5 hash-страниц · EN / RU'},build(options={}){if(!buildLoaded)throw Error('CHROMA resources are not loaded');return buildLoaded(options);}};
 const first=templates.findIndex(item=>item.category==='events');templates.splice(first<0?templates.length:first,0,template);
}
function editorBridge(config){
 const root=document.getElementById(config.id);if(!root)return;
 window.addEventListener('click',event=>{
  const link=event.target.closest?.('a[href]');if(!link||!root.contains(link)||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const href=link.getAttribute('href');if(href?.startsWith('#/')){event.preventDefault();event.stopImmediatePropagation();location.hash=href;}
 },true);
 if(!config.editable)return;
 function apply(){
  for(const entry of config.mapped)for(const node of root.querySelectorAll(entry.selector)){if(node.dataset.wbSection!==config.section)node.dataset.wbSection=config.section;}
  for(const field of config.fields)for(const node of root.querySelectorAll(field.selector)){if(node.dataset.wbField!==config.section+'|'+field.key)node.dataset.wbField=config.section+'|'+field.key;}
 }
 new MutationObserver(apply).observe(root,{childList:true,subtree:true});apply();
}
export function installChromaCovers(){
 function update(){const lang=document.documentElement.lang.startsWith('ru')?'ru':'en';for(const card of document.querySelectorAll('.baddyy-template-card')){
  if(card.querySelector('h3')?.textContent?.trim()!=='CHROMA // LIVE')continue;
  let image=card.querySelector(':scope > img');if(!image){image=document.createElement('img');card.prepend(image);}
  const src='./chroma-live/previews/home-'+lang+'.webp?v=1';if(image.getAttribute('src')!==src)image.setAttribute('src',src);
  image.removeAttribute('srcset');image.width=1440;image.height=900;image.loading='lazy';image.decoding='async';image.alt=(lang==='ru'?'Главная страница: ':'Homepage: ')+'CHROMA // LIVE';
 }}
 new MutationObserver(update).observe(document.body,{childList:true,subtree:true});new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});update();
}
