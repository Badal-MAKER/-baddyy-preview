import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource,s as rememberSource} from '../photo-loader-CGKfTwtA.js';
import {onCatalogueChange} from '../luxury/dom-observer.js';
// The demo references these files by URL instead of inlining their bytes again (core/render/asset-sources).
const remember=(data,url)=>{if(typeof rememberSource==='function')rememberSource(data,url);return data;};
import {l as leadClient} from '../lead-client-C2lMs7fM.js';
const id='soiree-atelier';
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const read=async response=>{if(!response.ok)throw Error('SOIRÉE asset: '+response.status);return response.text();};
export function installSoiree(){
 if(templates.some(t=>t.id===id))return;
 let buildLoaded;
 registerResource(id,async()=>{
  const base=new URL('../../soiree-atelier/',import.meta.url);
  const [html,metadata]=await Promise.all([fetch(new URL('index.html?v=soiree-4',base)).then(read),fetch(new URL('./metadata.json',import.meta.url)).then(read).then(JSON.parse)]);
  const assets=await Promise.all(metadata.images.map(async file=>{
   const response=await fetch(new URL(file,base));if(!response.ok)throw Error('SOIRÉE photo: '+response.status);
   const bytes=new Uint8Array(await response.arrayBuffer());let binary='';
   for(let n=0;n<bytes.length;n+=8192)binary+=String.fromCharCode(...bytes.subarray(n,n+8192));
   return {file,path:'/assets/'+id+'/'+file.split('/').pop(),mime:'image/jpeg',data:remember(btoa(binary),response.url)};
  }));
  const css=html.match(/<style>([\s\S]*?)<\/style>/i)[1];
  const source=html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,'');
  const fields=metadata.fields,initial=Object.fromEntries(fields.map(f=>[f.key,f.initial]));
  for(const f of fields)if(!SECTIONS.hero.fields.some(x=>x.key===f.key))SECTIONS.hero.fields.push({key:f.key,kind:f.kind,label:f.label,localized:f.kind==='text',variants:[id],max:10000});
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const text={en:{},ru:{}};
   for(const f of fields.filter(f=>f.kind==='text')){
    const value=section.props[f.key]??f.initial;
    for(const lang of ['en','ru'])text[lang][f.id]=String(typeof value==='string'?value:value[lang]??value.en??'').replace(/<[^>]*>/g,tag=>/^<\/?(?:br|span|em|strong)\s*\/?\s*>$/i.test(tag)?tag:'');
   }
   const resolved=Object.fromEntries(assets.map(a=>{
    const f=fields.find(f=>f.file===a.file),value=section.props[f.key]??f.initial;
    return [a.file,ctx.asset(value.src||a.path)];
   }));
   // Editor and demo previews get photos as data URIs: keep one copy per photo (a map in the script) instead of one per <img>.
   const inline=Object.values(resolved).some(url=>String(url).startsWith('data:'));
   const resolve=s=>inline?Object.keys(resolved).reduce((s,file)=>s.split("'"+file+"'").join('__soireeImg['+json(file)+']'),s):Object.entries(resolved).reduce((s,[file,url])=>s.split(file).join(url),s);
   const photoMap=inline?'var __soireeImg='+json(resolved)+';document.querySelectorAll("#soiree-atelier img[data-soiree-file]").forEach(function(i){var u=__soireeImg[i.getAttribute("data-soiree-file")];if(u)i.src=u});\n':'';
   const code=resolve(source)
    .replace("const KEY='soiree-language'",'Object.assign(I18N.en,'+json(text.en)+');Object.assign(I18N.ru,'+json(text.ru)+");const KEY='soiree-language'")
    .replace(/lang=new URLSearchParams\(location.search\).get\('lang'\)==='ru'\?'ru':safeGet\(KEY\)==='ru'\?'ru':'en'/,'lang='+json(ctx.locale==='ru'?'ru':'en'));
   const bridge=';('+editorBridge.toString()+')('+json({section:section.id,editable:ctx.editable,fields:fields.map(({id,key,file})=>({id,key,file}))})+');';
   const chunks=[];let end=0;
   const escapeAttr=value=>String(value).replace(/[&<>\"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',"'":'&#39;'}[char]));
   const markup=body.replace(/src="(images\/[^"]+)"/g,(match,file)=>resolved[file]?'src="'+escapeAttr(inline?'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==':resolved[file])+'"':match);
   for(const match of markup.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)){
    chunks.push(raw(markup.slice(end,match.index)));
    const formId=match[1].includes('booking-form')?'soiree-request':'soiree-newsletter';
    const binding=ctx.lead?.(formId);
    const attrs=Object.fromEntries([...match[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
    chunks.push(h('form',{...attrs,...binding?.attrs},...(binding?.hidden||[]),raw(match[2])));end=match.index+match[0].length;
   }
   chunks.push(raw(markup.slice(end)));
   return h('div',{id,'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(css)),...chunks,h('script',null,raw(leadClient+'\n;'+photoMap+code+bridge)));
  };
  SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  buildLoaded=(options={})=>{
   const site=buildTemplate(()=>({id,name:'SOIRÉE // ATELIER',preset:'paper',noHeader:true,nav:[],forms:soireeForms(),
    pages:[{slug:'',title:['SOIRÉE ATELIER — The Architecture of Celebration','SOIRÉE ATELIER — Архитектура торжества'],description:['Wedding and event atelier with portfolio, services and an interactive event budget planner.','Ателье свадеб и мероприятий: портфолио, услуги и интерактивный расчёт бюджета.'],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],
    themePatch:{colors:{background:'#FAF7F2',surface:'#FFFFFF',text:'#221A1D',muted:'#6E6266',primary:'#E86A58',secondary:'#5E8B7E',accent:'#D4A373'}}}),options);
   site.layout.footer=null;site.assets.push(...assets.map(({file,...asset})=>({...asset})));return site;
  };
 });
 const info={id,category:'events',name:{en:'SOIRÉE // ATELIER',ru:'SOIRÉE // ATELIER'},description:{en:'Wedding and event atelier: portfolio, services, budget calculator and a local booking demo.',ru:'Ателье свадеб и мероприятий: портфолио, услуги, калькулятор бюджета и демо-запись.'},exports:['html','php'],lead:{formId:'soiree-request'},badge:{en:'5 interactive views · EN / RU',ru:'5 интерактивных экранов · EN / RU'},build(options={}){if(!buildLoaded)throw Error('SOIRÉE resources are not loaded');return buildLoaded(options);}};
 const at=templates.findIndex(t=>t.category==='events');templates.splice(at<0?templates.length:at,0,info);
}
function editorBridge(config){
 const root=document.getElementById('soiree-atelier');if(!root)return;
 // The editor normally intercepts links and form buttons. Retain the template's hash views and local demo forms.
 window.addEventListener('click',event=>{
  const target=event.target.closest?.('a[href],button,input');if(!target||!root.contains(target)||event.button||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
  const href=target.getAttribute('href');if(href?.startsWith('#/')){event.preventDefault();event.stopImmediatePropagation();location.hash=href;}
  if(target.type==='submit'&&target.form){event.preventDefault();if(target.form.reportValidity())target.form.dispatchEvent(new SubmitEvent('submit',{bubbles:true,cancelable:true,submitter:target}));}
 },true);
 if(!config.editable)return;
 const apply=()=>{for(const f of config.fields){
  const selector=f.file?'img[data-soiree-file$="'+f.file.split('/').pop()+'"]':f.id==='heroTitle'?'[data-baddy-edit="hero-title"]':'[data-i18n="'+f.id+'"]';
  for(const el of root.querySelectorAll(selector)){el.dataset.wbField=config.section+'|'+f.key;el.dataset.wbSection=config.section;}
 }};
 let queued=false,busy=false;const run=()=>{queued=false;if(busy)return;busy=true;try{apply();}finally{busy=false;}};new MutationObserver(()=>{if(!busy&&!queued){queued=true;queueMicrotask(run);}}).observe(root,{childList:true,subtree:true});run();
}
export function installSoireeCovers(){
 const update=()=>{const lang=document.documentElement.lang.startsWith('ru')?'ru':'en';for(const card of document.querySelectorAll('.baddyy-template-card')){
  if(card.querySelector('h3')?.textContent?.trim()!=='SOIRÉE // ATELIER')continue;
  let image=card.querySelector(':scope > img');if(!image){image=document.createElement('img');card.prepend(image);}
  const src='./soiree-atelier/previews/card-'+lang+'.webp?v=c1';if(image.getAttribute('src')!==src)image.setAttribute('src',src);
  image.removeAttribute('srcset');image.width=1440;image.height=900;image.loading='lazy';image.decoding='async';image.alt=(lang==='ru'?'Главная страница: ':'Homepage: ')+'SOIRÉE // ATELIER';
 }};
 onCatalogueChange(update);
}

function soireeForms(){
 const L=(en,ru)=>({en,ru});
 const field=(name,en,ru,type='text',required=false,maxLength=200)=>({name,type,label:L(en,ru),required,maxLength});
 return [
  {id:'soiree-request',fields:[field('name','Name','Имя','text',true,120),field('email','Email','Эл. почта','email',true),field('notes','Details','Подробности','textarea',false,4000),field('event','Event type','Тип мероприятия'),field('guests','Guests','Гости'),field('date','Requested date','Желаемая дата'),field('style','Decor style','Стиль'),field('estimate','Budget estimate','Оценка бюджета')],submitLabel:L('Request Consultation','Запросить консультацию'),successMessage:L('Your request has been sent.','Заявка отправлена.'),endpoint:'',notifyEmail:''},
  {id:'soiree-newsletter',fields:[field('email','Email','Эл. почта','email',true)],submitLabel:L('Subscribe','Подписаться'),successMessage:L('Your subscription request has been sent.','Заявка на подписку отправлена.'),endpoint:'',notifyEmail:''}
 ];
}
