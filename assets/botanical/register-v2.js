import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource} from '../photo-loader-CGKfTwtA.js';
import {onCatalogueChange} from '../luxury/dom-observer.js';
const id='botanical-alchemy',json=v=>JSON.stringify(v).replace(/</g,'\\u003c');
export function installBotanical(){
 const template=templates.find(t=>t.id===id);if(!template)return;let build;
 registerResource(id,async()=>{
  const base=new URL('../../botanical-alchemy/',import.meta.url),read=async file=>{const r=await fetch(new URL(file,base));if(!r.ok)throw Error('Botanical resource '+file+': '+r.status);return r.text();};
  const [html,metadata]=await Promise.all([read('index.html'),fetch(new URL('./metadata.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('Botanical metadata');return r.json();})]);
  const assets=await Promise.all(metadata.assets.map(async a=>{const r=await fetch(new URL('assets/'+a.file,base));if(!r.ok)throw Error('Botanical asset '+a.file);const bytes=new Uint8Array(await r.arrayBuffer());let value='';for(let n=0;n<bytes.length;n+=8192)value+=String.fromCharCode(...bytes.subarray(n,n+8192));return {path:'/assets/'+id+'/'+a.file,mime:a.mime,data:btoa(value)};}));
  const css=html.match(/<style>([\s\S]*?)<\/style>/i)[1],body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,''),script=html.match(/<script>([\s\S]*?)<\/script>/i)[1];
  const fields=metadata.fields,initial=Object.fromEntries(fields.map(f=>[f.key,f.initial]));
  for(const f of fields)if(!SECTIONS.hero.fields.some(x=>x.key===f.key))SECTIONS.hero.fields.push({key:f.key,label:{en:f.id,ru:f.id},kind:f.kind,variants:[id],max:6000});
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const map=Object.fromEntries(assets.map(a=>['assets/'+a.path.split('/').pop(),ctx.asset(a.path)]));
   const resolve=s=>Object.entries(map).reduce((s,[path,url])=>s.split(path).join(url),s);
   const mapCode='{'+Object.entries(map).map(([k,v])=>JSON.stringify(k).replace(/\//g,'\\u002f')+':'+JSON.stringify(v)).join(',')+'}';
   const code=script.replace('const asset=file=>file;','const __botMap='+mapCode+';const asset=file=>__botMap[file]||file;').replace("let lang=safe.get('lang','en');",'let lang='+JSON.stringify(ctx.locale)+';');
   const edits={};for(const f of fields){const value=section.props[f.key];if(value&&JSON.stringify(value)!==JSON.stringify(f.initial))edits[f.key]=f.kind==='image'?{...value,src:ctx.asset(value.src)}:value;}
   return h('div',{'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(resolve(css))),raw(resolve(body)),h('script',null,raw(code+';('+bridge.toString()+')('+json({fields,edits,section:section.id,editable:ctx.editable})+');')));
  };
  if(!SECTIONS.hero.variants.includes(id))SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  build=(options={})=>{const site=buildTemplate(()=>({id,name:'BOTANICAL ALCHEMY',preset:'paper',noHeader:true,nav:[],pages:[{slug:'',title:['BOTANICAL ALCHEMY — Sculptural Taste','BOTANICAL ALCHEMY — Скульптура вкуса'],description:['Botanical gastronomy: curated ingredients, sensory filters and local demo checkout.','Ботаническая гастрономия: коллекция ингредиентов, сенсорные фильтры и локальный демо-заказ.'],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],themePatch:{colors:{background:'#F4F6EF',surface:'#E4ECE6',text:'#21112E',muted:'#647269',primary:'#00DEC4',secondary:'#21112E',accent:'#FF3C66'}}}),options);site.layout.footer=null;site.assets.push(...assets.map(a=>({...a})));return site;};
 });
 template.build=options=>{if(!build)throw Error('Botanical resources not loaded');return build(options);};
 template.description={en:'Botanical gastronomy: high-resolution ingredient photography, sensory catalog, interactive orbit and local demo checkout.',ru:'Ботаническая гастрономия: изображения высокого разрешения, сенсорный каталог, интерактивная орбита и локальный демо-заказ.'};
 template.badge={en:'5 interactive views · EN / RU',ru:'5 интерактивных экранов · EN / RU'};
}
function bridge(config){const root=document.getElementById('botanical-alchemy');if(!root)return;function apply(){const lang=root.lang==='ru'?'ru':'en';for(const f of config.fields)for(const e of root.querySelectorAll('[data-baddy-edit="'+f.id+'"]')){if(config.editable){e.dataset.wbField=config.section+'|'+f.key;e.dataset.wbSection=config.section;}const edit=config.edits[f.key];if(!edit)continue;if(f.kind==='image'){if(edit.src&&e.getAttribute('src')!==edit.src)e.setAttribute('src',edit.src);}else{const v=typeof edit==='string'?edit:edit[lang]??edit.en;if(typeof v==='string'&&e.textContent!==v)e.textContent=v;}}}let queued=false,busy=false;const run=()=>{queued=false;if(busy)return;busy=true;try{apply();}finally{busy=false;}};new MutationObserver(()=>{if(!busy&&!queued){queued=true;queueMicrotask(run);}}).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['lang']});run();}
export function installBotanicalCovers(){const update=()=>{const lang=document.documentElement.lang==='ru'?'ru':'en';for(const card of document.querySelectorAll('.baddyy-template-card')){if(card.querySelector('h3')?.textContent?.trim()!=='BOTANICAL ALCHEMY')continue;let image=card.querySelector(':scope > img');if(!image){image=document.createElement('img');card.prepend(image);}const src='./botanical-alchemy/previews/card-'+lang+'.webp?v=c1';if(image.getAttribute('src')!==src)image.setAttribute('src',src);image.removeAttribute('srcset');image.dataset.botanicalHomepage=lang;image.width=1440;image.height=900;image.loading='lazy';image.alt=(lang==='ru'?'Главная страница: ':'Demo homepage: ')+'BOTANICAL ALCHEMY';image.style.objectFit='cover';}};onCatalogueChange(update);}
