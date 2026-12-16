import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource,s as rememberSource} from '../photo-loader-CGKfTwtA.js';
import {onCatalogueChange} from '../luxury/dom-observer.js';
// The demo references these files by URL instead of inlining their bytes again (core/render/asset-sources).
const remember=(data,url)=>{if(typeof rememberSource==='function')rememberSource(data,url);return data;};
const id='prism-flow',json=value=>JSON.stringify(value).replace(/</g,'\\u003c');
export function installPrismFlow(){
 if(templates.some(t=>t.id===id))return;let build;
 registerResource(id,async()=>{
  const base=new URL('../../prism-flow/',import.meta.url);
  const read=async file=>{const response=await fetch(new URL(file,base));if(!response.ok)throw Error('PRISM resource '+file+': '+response.status);return response.text();};
  const [html,manifest,meta]=await Promise.all([read('index.html'),read('manifest.json').then(JSON.parse),fetch(new URL('./metadata.json',import.meta.url)).then(r=>{if(!r.ok)throw Error('PRISM metadata');return r.json();})]);
  const assets=await Promise.all(meta.assets.map(async a=>{const response=await fetch(new URL('assets/'+a.file,base));if(!response.ok)throw Error('PRISM asset '+a.file);const bytes=new Uint8Array(await response.arrayBuffer());let value='';for(let n=0;n<bytes.length;n+=8192)value+=String.fromCharCode(...bytes.subarray(n,n+8192));return {path:'/assets/'+id+'/'+a.file,mime:a.mime,data:remember(btoa(value),response.url)};}));
  const css=[...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m=>m[1]).join('\n');
  const body=html.match(/<body[^>]*>([\s\S]*?)<\/body>/i)[1].replace(/<script>[\s\S]*?<\/script>/gi,'');
  const original=html.match(/<script>([\s\S]*?)<\/script>/i)[1],fields=meta.fields,initial=Object.fromEntries(fields.map(f=>[f.key,f.initial]));
  for(const f of fields)if(!SECTIONS.hero.fields.some(x=>x.key===f.key))SECTIONS.hero.fields.push({key:f.key,label:{en:f.id,ru:f.id},kind:f.kind,variants:[id],max:6000});
  const previous=RENDERERS.hero;
  RENDERERS.hero=(section,ctx)=>{
   if(section.variant!==id)return previous(section,ctx);
   const edits={};for(const f of fields){const value=section.props[f.key];if(value&&JSON.stringify(value)!==JSON.stringify(f.initial))edits[f.key]=f.kind==='image'?{...value,src:ctx.asset(value.src)}:value;}
   const assetMap=Object.fromEntries(assets.map(a=>['assets/'+a.path.split('/').pop(),ctx.asset(a.path)]));
   for(const f of fields)if(f.kind==='image'&&edits[f.key]?.src)assetMap['assets/'+f.initial.src.split('/').pop()]=edits[f.key].src;
   const resolve=value=>Object.entries(assetMap).reduce((value,[path,url])=>value.split(path).join(url),value);
   const mapCode='{'+Object.entries(assetMap).map(([key,value])=>JSON.stringify(key).replace(/\//g,'\\u002f')+':'+JSON.stringify(value)).join(',')+'}';
   let script=original.replace('function asset(path) { return path; }','var __pfAssets='+mapCode+';function asset(path){return __pfAssets[path]||path;}')
    .replace("var savedLang=window.localStorage.getItem('pf_lang');",'var savedLang='+JSON.stringify(ctx.locale)+';')
    .replace('  var state=','  var __pfEdits='+json(edits)+';MODULES.forEach(function(mod){var edit=__pfEdits["prism_"+mod.editTitleId.replace(/-/g,"_")];if(edit)mod.name=typeof edit==="string"?{en:edit,ru:edit}:edit;});\n  var state=');
   script+=';('+bridge.toString()+')('+json({fields,edits,section:section.id,editable:ctx.editable})+');';
   return h('div',{'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(resolve(css))),raw(resolve(body)),h('script',null,raw(script)));
  };
  if(!SECTIONS.hero.variants.includes(id))SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
  build=(options={})=>{const site=buildTemplate(()=>({id,name:'PRISM FLOW',preset:'paper',noHeader:true,nav:[],pages:[{slug:'',title:['PRISM FLOW — Visual Workflow SaaS','PRISM FLOW — визуальная SaaS-платформа'],description:[manifest.description.en,manifest.description.ru],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],themePatch:{colors:{background:'#FAFBFD',surface:'#FFFFFF',text:'#0F172A',muted:'#475569',primary:'#FF4F5A',secondary:'#2563EB',accent:'#10B981'}}}),options);site.layout.footer=null;site.assets.push(...assets.map(a=>({...a})));return site;};
 });
 const info={id,category:'saas',name:{en:'PRISM FLOW',ru:'PRISM FLOW'},description:{en:'Visual workflow SaaS: pipeline inspector, modules, workspace plans, ROI simulator and local demo activation.',ru:'Визуальная SaaS-платформа: инспектор процессов, модули, тарифы, калькулятор экономии и локальная демо-активация.'},exports:['html','php'],badge:{en:'5 interactive views · EN / RU',ru:'5 интерактивных экранов · EN / RU'},build(options={}){if(!build)throw Error('PRISM resources have not loaded');return build(options);}};
 const at=templates.findIndex(t=>t.category==='saas');templates.splice(at<0?templates.length:at,0,info);
}
function bridge(config){
 const root=document.getElementById('prism-flow');if(!root)return;
 function apply(){const lang=root.lang==='ru'?'ru':'en';for(const field of config.fields)for(const el of root.querySelectorAll('[data-baddy-edit="'+field.id+'"]')){if(config.editable){el.dataset.wbField=config.section+'|'+field.key;el.dataset.wbSection=config.section;}const edit=config.edits[field.key];if(!edit)continue;if(field.kind==='image'){if(edit.src&&el.getAttribute('src')!==edit.src)el.setAttribute('src',edit.src);const alt=typeof edit.alt==='string'?edit.alt:edit.alt?.[lang];if(alt&&el.alt!==alt)el.alt=alt;}else{const value=typeof edit==='string'?edit:edit[lang]??edit.en;if(typeof value==='string'&&el.textContent!==value)el.textContent=value;}}}
 let queued=false,busy=false;const run=()=>{queued=false;if(busy)return;busy=true;try{apply();}finally{busy=false;}};new MutationObserver(()=>{if(!busy&&!queued){queued=true;queueMicrotask(run);}}).observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['lang']});run();
}
export function installPrismCovers(){
 const update=()=>{const lang=document.documentElement.lang==='ru'?'ru':'en';for(const card of document.querySelectorAll('.baddyy-template-card')){if(card.querySelector('h3')?.textContent?.trim()!=='PRISM FLOW')continue;let img=card.querySelector(':scope > img');if(!img){img=document.createElement('img');card.prepend(img);}const src='./prism-flow/previews/card-'+lang+'.webp?v=c1';if(img.getAttribute('src')!==src)img.setAttribute('src',src);img.removeAttribute('srcset');img.dataset.prismHomepage=lang;img.width=1440;img.height=900;img.loading='lazy';img.decoding='async';img.alt=(lang==='ru'?'Главная страница: ':'Demo homepage: ')+'PRISM FLOW';img.style.objectFit='cover';}};
 onCatalogueChange(update);
}
