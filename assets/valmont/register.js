import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {l as leadClient} from '../lead-client-C2lMs7fM.js';
import {b as registerResource,s as rememberSource} from '../photo-loader-CGKfTwtA.js';
// The demo references these files by URL instead of inlining their bytes again (core/render/asset-sources).
const remember=(data,url)=>{if(typeof rememberSource==='function')rememberSource(data,url);return data;};
const id='valmont-palace';
const description={"en":"Alpine chalets and resort residences: booking bar with bonus nights, suites catalogue, spa, dining and an inquiry form.","ru":"Альпийские шале и курортные резиденции: бронирование с бонусными ночами, каталог сьютов, спа, ресторан и форма заявки."};
const longDescription={"en": "VALMONT // PALACE — a luxury multi-page template for resort real estate, private chalets, villas, serviced residences, and boutique alpine hotels. Features a floating booking bar with Stay Longer complimentary-night calculation, filterable Suites, Apartments & Chalet catalog, property detail views, a 1,500 sq. m private chalet page, amenities sections (Dining, Bar, 800 sq. m Spa), an interactive inquiry drawer, and instant EN / RU localization.", "ru": "VALMONT // PALACE — премиальный многостраничный шаблон для курортной и загородной недвижимости, частных шале, вилл, апарт-отелей и резиденций. Включает плавающую панель бронирования с авторасчётом бонусных ночей (Stay Longer), фильтруемый каталог сьютов, апартаментов и шале, детальные карточки объектов, страницу резиденции 1 500 кв. м, разделы инфраструктуры (ресторан, бар, спа-комплекс 800 кв. м), выдвижную форму заявки и полную локализацию EN / RU"};
const json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const esc=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function read(response){if(!response.ok)throw Error('VALMONT resource: '+response.status);return response.text();}
function set(object,path,value){const keys=path.split('.'),last=keys.pop();let cursor=object;for(const key of keys)cursor=cursor[key]||(cursor[key]={});cursor[last]=value;}
export function installValmont(){
 if(templates.some(template=>template.id===id))return;
 let buildLoaded,previewBuild,previewPending,packagePending,assetsReady=false;
 const base=new URL('../../valmont-palace/',import.meta.url);
 const preparePreview=()=>previewPending||(previewPending=loadPreview().catch(error=>{previewPending=null;throw error;}));
 async function loadPreview(){
  const {html,manifest,map,fields,variants}=await fetch(new URL('./preview-data.json?v=1',import.meta.url)).then(read).then(JSON.parse);
  if(manifest.entry!=='index.html'||manifest.category!=='realestate')throw Error('Unsupported VALMONT manifest');
  const document=new DOMParser().parseFromString(html,'text/html');
  const mapped=[...map.sections,...map.editableElements];
  const initial=Object.fromEntries(fields.map(field=>[field.key,field.initial]));
  const files=[manifest.entry,...manifest.assets,'manifest.json','edit-map.json','previews/home-en.webp','previews/home-ru.webp'];
  let assets=[];
  const loadPackage=()=>packagePending||(packagePending=(async()=>{
   return Promise.all([...new Set(files)].map(async file=>{
   const response=await fetch(new URL(file,base));if(!response.ok)throw Error('VALMONT asset '+file+': '+response.status);
   const bytes=new Uint8Array(await response.arrayBuffer());let binary='';for(let i=0;i<bytes.length;i+=8192)binary+=String.fromCharCode(...bytes.subarray(i,i+8192));
   const mime=/\.html$/.test(file)?'application/octet-stream':/\.json$/.test(file)?'application/json':/\.svg$/.test(file)?'image/svg+xml':/\.webp$/.test(file)?'image/webp':'image/jpeg';
   return {file,path:'/assets/valmont-palace/'+file,mime,data:remember(btoa(binary),response.url)};
  }));
  })().then(result=>{assets=result;assetsReady=true;}).catch(error=>{packagePending=null;throw error;}));
  for(const field of fields)if(!SECTIONS.hero.fields.some(item=>item.key===field.key))SECTIONS.hero.fields.push({key:field.key,label:field.label,kind:field.kind,localized:field.kind==='text',variants:[id],max:10000});
  const css=html.match(/<style>([\s\S]*?)<\/style>/i)[1],source=html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,'');
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const translations={en:{},ru:{}};
   for(const field of fields.filter(f=>f.kind==='text')){const value=section.props[field.key]??field.initial;for(const locale of ['en','ru'])translations[locale][field.path]=String(typeof value==='string'?value:value[locale]??value.en??'').replace(/[<>]/g,'');}
   const urls=Object.fromEntries(files.map(file=>{const path='/assets/valmont-palace/'+file,field=fields.find(f=>f.file===file),value=field?(section.props[field.key]??field.initial):null;const original=value?.src||path;const preview=!ctx.site?.assets?.length||ctx.editable;const optimized=variants[file];const url=preview&&original===path?(optimized?new URL(optimized[0].file,import.meta.url).href:new URL(file,base).href):ctx.asset(original);return [file,url.replace(/["<>]/g,'')];}));
   // Resolve runtime copies through Baddy's asset pipeline. The stored package paths remain unchanged.
   let code=source.replace('function t(k)', 'Object.assign(I18N.en,'+json(translations.en)+');Object.assign(I18N.ru,'+json(translations.ru)+');state.lang='+json(ctx.locale==='ru'?'ru':'en')+';function t(k)');
   code=code.replace(/(['"])(images\/[^'"\s]+)\1/g,(match,quote,file)=>urls[file]?json(urls[file]):match);
   const responsive=(!ctx.site?.assets?.length||ctx.editable)?Object.entries(variants).map(([file,list])=>({src:urls[file],desktop:new URL(list[0].file,import.meta.url).href,mobile:new URL(list[1].file,import.meta.url).href,widths:list.map(item=>item.width)})).filter(item=>item.src===item.desktop):[];
   let markup=body.replace(/<img\b[^>]*>/g,tag=>{
    const file=tag.match(/\bsrc="([^"]+)"/)?.[1];if(!urls[file])return tag;
    let result=tag.replace(/\bsrc="[^"]*"/,'src="'+esc(urls[file])+'"');
    const field=fields.find(item=>item.file===file),image=field&&section.props[field.key];
    if(image?.alt&&JSON.stringify(image.alt)!==JSON.stringify(field.initial.alt)){
     const alt=typeof image.alt==='string'?image.alt:image.alt[ctx.locale]??image.alt.en??'';
     result=result.replace(/\balt="[^"]*"/,'alt="'+esc(alt)+'"');
    }
    const item=responsive.find(item=>item.src===urls[file]);
    if(item){const sizes=item.widths[0]>480?'(max-width: 640px) 100vw, 70vw':'(max-width: 640px) 50vw, 320px';result=result.replace(/>$/, ' decoding="async"'+(file==='images/hero-alpine-palace.jpg'?' fetchpriority="high"':' loading="lazy"')+(item.widths[0]===item.widths[1]?'':' srcset="'+esc(item.mobile)+' '+item.widths[1]+'w, '+esc(item.desktop)+' '+item.widths[0]+'w" sizes="'+sizes+'"')+'>');}
    return result;
   });
   const brand=section.props.valmont_brand??initial.valmont_brand;markup=markup.replace(/(data-baddy-text="brand-name">)[^<]*/,(_,prefix)=>prefix+esc(typeof brand==='string'?brand:brand[ctx.locale]??brand.en));
   const bridge=';('+editorBridge.toString()+')('+json({id,section:section.id,editable:ctx.editable,responsive,fields:fields.filter(f=>f.selector).map(({key,selector})=>({key,selector})),mapped:mapped.map(({key,selector,type})=>({key,selector,type}))})+');';
   const chunks=[];let end=0;
   for(const match of markup.matchAll(/<form\b([^>]*)>([\s\S]*?)<\/form>/gi)){
    chunks.push(raw(markup.slice(end,match.index)));
    const formId=match[1].includes('bookForm')?'valmont-inquiry':'valmont-newsletter',binding=ctx.lead?.(formId);
    const attrs=Object.fromEntries([...match[1].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));
    chunks.push(h('form',{...attrs,...binding?.attrs},...(binding?.hidden||[]),raw(match[2])));end=match.index+match[0].length;
   }
   chunks.push(raw(markup.slice(end)));
   return h('div',{id,'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(css)),...chunks,h('script',null,raw(leadClient+'\n;'+code+bridge)));
  };
  SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  buildLoaded=(options={})=>{
   const p=manifest.palette;
   const site=buildTemplate(()=>({id,name:manifest.name,preset:'paper',noHeader:true,nav:[],forms:valmontForms(),
    pages:[{slug:'',title:[manifest.name+' — Alpine Real Estate',manifest.name+' — альпийская недвижимость'],description:[longDescription.en,longDescription.ru],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],
    themePatch:{colors:{background:p.alpineChalk,surface:p.limestoneMist,text:p.espressoBronze,muted:p.glacierSlate,primary:p.champagneGold,secondary:p.glacierSlate,accent:p.champagneGold}}}),{locales:manifest.languages,...options});
   site.layout.footer=null;if(!options.preview)site.assets.push(...assets.map(({file,...asset})=>({...asset})));return site;
  };
  previewBuild=options=>buildLoaded({...options,preview:true});
  return loadPackage;
 }
 registerResource(id,async()=>{const loadPackage=await preparePreview();await loadPackage();});
 const template={id,preparePreview,buildPreview(options={}){if(!previewBuild)throw Error('VALMONT preview not prepared');return previewBuild(options);},category:'realestate',name:{en:'VALMONT // PALACE',ru:'VALMONT // PALACE'},description,exports:['html','php'],lead:{formId:'valmont-inquiry'},badge:{en:'7 interactive views · EN / RU',ru:'7 интерактивных экранов · EN / RU'},build(options={}){if(!buildLoaded||!packagePending||!assetsReady)throw Error('VALMONT resources are not loaded');return buildLoaded(options);}};
 const first=templates.findIndex(item=>item.category==='realestate');templates.splice(first<0?templates.length:first,0,template);
}
function editorBridge(config){
 const root=document.getElementById(config.id);if(!root)return;
 window.addEventListener('click',event=>{
  const link=event.target.closest?.('a[href],button,input');if(!link||!root.contains(link)||event.button||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const href=link.getAttribute('href');if(href?.startsWith('#/')){event.preventDefault();event.stopImmediatePropagation();location.hash=href;}
  if(link.type==='submit'&&link.form){event.preventDefault();if(link.form.reportValidity())link.form.dispatchEvent(new SubmitEvent('submit',{bubbles:true,cancelable:true,submitter:link}));}
 },true);
 function responsive(){for(const image of root.querySelectorAll('img')){const item=config.responsive.find(item=>item.src===image.getAttribute('src'));if(!item)continue;image.decoding='async';if(image.getAttribute('data-baddy-image')!=='hero-image')image.loading='lazy';if(item.widths[0]!==item.widths[1]){image.srcset=item.mobile+' '+item.widths[1]+'w, '+item.desktop+' '+item.widths[0]+'w';image.sizes=item.widths[0]>480?'(max-width: 640px) 100vw, 70vw':'(max-width: 640px) 50vw, 320px';}}}
 new MutationObserver(responsive).observe(root,{childList:true,subtree:true});responsive();
 if(!config.editable)return;
 function apply(){
  for(const entry of config.mapped)for(const node of root.querySelectorAll(entry.selector)){if(node.dataset.wbSection!==config.section)node.dataset.wbSection=config.section;}
  for(const field of config.fields)for(const node of root.querySelectorAll(field.selector)){if(node.dataset.wbField!==config.section+'|'+field.key)node.dataset.wbField=config.section+'|'+field.key;}
 }
 new MutationObserver(apply).observe(root,{childList:true,subtree:true});apply();
}
export function installValmontCovers(){
 function update(){const lang=document.documentElement.lang.startsWith('ru')?'ru':'en';for(const card of document.querySelectorAll('.baddyy-template-card')){
  if(card.querySelector('h3')?.textContent?.trim()!=='VALMONT // PALACE')continue;
  let image=card.querySelector(':scope > img');if(!image){image=document.createElement('img');card.prepend(image);}
  const src='./valmont-palace/previews/card-'+lang+'.webp?v=c1';if(image.getAttribute('src')!==src)image.setAttribute('src',src);
  image.removeAttribute('srcset');image.width=1440;image.height=900;image.loading='lazy';image.decoding='async';image.alt=(lang==='ru'?'Главная страница: ':'Homepage: ')+'VALMONT // PALACE';
 }}
 new MutationObserver(update).observe(document.body,{childList:true,subtree:true});new MutationObserver(update).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});update();
}

function valmontForms(){
 const L=(en,ru)=>({en,ru});
 const field=(name,en,ru,type='text',required=false)=>({name,type,label:L(en,ru),required,maxLength:500});
 return [
 {id:'valmont-inquiry',fields:[field('name','Full name','Имя и фамилия','text',true),field('email','Email','Эл. почта','email',true),field('selection','Property','Объект'),field('arrival','Arrival','Заезд'),field('guests','Guests','Гости'),field('nights','Nights','Ночей'),field('complimentary','Complimentary nights','Подарочные ночи')],submitLabel:L('Request Reservation','Отправить заявку'),successMessage:L('Your request has been sent.','Заявка отправлена.'),endpoint:'',notifyEmail:''},
 {id:'valmont-newsletter',fields:[field('email','Email','Эл. почта','email',true)],submitLabel:L('Subscribe','Подписаться'),successMessage:L('Subscription request sent.','Заявка на подписку отправлена.'),endpoint:'',notifyEmail:''}
 ];
}
