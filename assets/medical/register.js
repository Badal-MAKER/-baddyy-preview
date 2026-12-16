import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h,r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as templates} from '../library-BmaWqP7l.js';
import {b as registerResource,s as rememberSource} from '../photo-loader-CGKfTwtA.js';
import {onCatalogueChange} from '../luxury/dom-observer.js';
// The demo references these files by URL instead of inlining their bytes again (core/render/asset-sources).
const remember=(data,url)=>{if(typeof rememberSource==='function')rememberSource(data,url);return data;};
const ids=['solis-med','lumin-dental','medcore-tech'];
const safe=v=>JSON.stringify(v).replace(/</g,'\\u003c');
const get=(o,p)=>p.split('.').reduce((o,k)=>o?.[k],o);
function set(o,p,v){const ks=p.split('.'),last=ks.pop();let x=o;for(const k of ks)x=x[k];x[last]=v;}
export function installMedical(){
 for(const id of ids){
  if(templates.some(t=>t.id===id))continue;let build;
  registerResource(id,async()=>{
   const base=new URL('../../'+id+'/',import.meta.url),read=async p=>{const r=await fetch(new URL(p,base));if(!r.ok)throw Error(id+' '+p+' '+r.status);return r.text();};
   const [html,manifest,map]=await Promise.all([read('index.html'),read('manifest.json').then(JSON.parse),read('edit-map.json').then(JSON.parse)]);
   const assets=await Promise.all(manifest.assets.filter(p=>/\.(webp|woff2)$/.test(p)).map(async p=>{const r=await fetch(new URL(p,base));if(!r.ok)throw Error(id+' asset '+p);const bytes=new Uint8Array(await r.arrayBuffer());let binary='';for(let n=0;n<bytes.length;n+=8192)binary+=String.fromCharCode(...bytes.subarray(n,n+8192));return {path:'/assets/'+id+'/'+p.split('/').pop(),file:p,mime:p.endsWith('woff2')?'font/woff2':'image/webp',data:remember(btoa(binary),r.url)};}));
   const originalConfig=JSON.parse(html.match(/<script type="application\/json"[^>]*>([\s\S]*?)<\/script>/)[1]);
   const css=html.match(/<style>([\s\S]*?)<\/style>/)[1],script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
   const fields=map.fields.map(f=>{const value=f.type==='image'?{src:'/assets/'+id+'/'+f.default.src.split('/').pop(),alt:f.default.alt}:f.default;return {...f,key:id.replaceAll('-','_')+'_'+f.id.replaceAll('-','_'),kind:f.type==='number'?'number':f.type==='image'?'image':'text',initial:value};});
   const initial=Object.fromEntries(fields.map(f=>[f.key,f.initial]));
   for(const f of fields)if(!SECTIONS.hero.fields.some(x=>x.key===f.key))SECTIONS.hero.fields.push({key:f.key,kind:f.kind,label:{en:f.id,ru:f.id},variants:[id],max:1000000});
   const previous=RENDERERS.hero;
   RENDERERS.hero=(section,ctx)=>{
    if(section.variant!==id)return previous(section,ctx);
    const cfg=structuredClone(originalConfig),assetMap=Object.fromEntries(assets.map(a=>[a.file,ctx.asset(a.path)]));
    for(const f of fields){const value=section.props[f.key];if(value==null)continue;
     if(f.kind==='image'){const old=get(cfg,f.path),changed=value.src!==f.initial.src;set(cfg,f.path,{...old,...value,src:ctx.asset(value.src),alt:value.alt||old.alt,small:changed?undefined:old.small&&assetMap[old.small]});}
     else{set(cfg,f.path,f.kind==='number'?Number(value):typeof value==='object'&&value.en!==undefined?[value.en,value.ru]:value);}
    }
    for(const image of Object.values(cfg.images)){if(image.src in assetMap)image.src=assetMap[image.src];if(image.small in assetMap)image.small=assetMap[image.small];if(!Array.isArray(image.alt)&&typeof image.alt==='object')image.alt=[image.alt.en,image.alt.ru];}
    const resolve=s=>Object.entries(assetMap).reduce((s,[path,url])=>s.split(path).join(url),s);
    const js=script.replace("const query=new URLSearchParams(location.search).get('lang');","const query="+safe(ctx.locale)+";");
    const body='<div id="'+id+'" class="'+cfg.kind+'"></div><script type="application/json" id="'+id+'-data">'+safe(cfg)+'</script>';
    const bridge=';('+editorBridge.toString()+')('+safe({root:id,section:section.id,fields:fields.map(f=>({id:f.id,key:f.key})),editable:ctx.editable})+');';
    return h('div',{'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(resolve(css))),raw(body),h('script',null,raw(js+bridge)));
   };
   if(!SECTIONS.hero.variants.includes(id))SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
   build=(options={})=>{const site=buildTemplate(()=>({id,name:originalConfig.brand,preset:'paper',noHeader:true,nav:[],pages:[{slug:'',title:[originalConfig.brand,originalConfig.brand],description:[manifest.description.en,manifest.description.ru],sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],themePatch:{colors:{background:originalConfig.colors.bg,surface:'#FFFFFF',text:originalConfig.colors.ink,muted:originalConfig.colors.muted,primary:originalConfig.colors.primary,secondary:originalConfig.colors.soft,accent:originalConfig.colors.accent}}}),options);site.layout.footer=null;site.assets.push(...assets.map(({file,...a})=>({...a})));return site;};
  });
  const brands={'solis-med':'SOLIS MED','lumin-dental':'LUMIN DENTAL','medcore-tech':'MEDCORE TECH'};
  const description={'solis-med':{en:'Preventive care: diagnostics, annual checkups, family packages, clinicians and local visit planner.',ru:'Превентивная медицина: диагностика, чекапы, семейные пакеты, врачи и демо-запись.'},'lumin-dental':{en:'Digital dental studio: materials, treatment estimator, illustrative instalments and local booking.',ru:'Цифровая стоматология: материалы, конструктор сметы, пример рассрочки и демо-запись.'},'medcore-tech':{en:'Medical equipment: configurations, engineering comparison, room planner and RFQ specification.',ru:'Медицинское оборудование: комплектации, инженерное сравнение, оснащение кабинета и спецификация.'}};
  const info={id,category:'medical',name:{en:brands[id],ru:brands[id]},description:description[id],exports:['html','php'],badge:{en:(id==='solis-med'?'5':'4')+' interactive views · EN / RU',ru:(id==='solis-med'?'5 интерактивных экранов':'4 интерактивных экрана')+' · EN / RU'},build(options={}){if(!build)throw Error(id+' resources not loaded');return build(options);}};
  const at=templates.findIndex(t=>t.category==='medical'&&!ids.includes(t.id));templates.splice(at<0?templates.length:at,0,info);
 }
}
function editorBridge(config){if(!config.editable)return;const root=document.getElementById(config.root);if(!root)return;function apply(){for(const f of config.fields)for(const el of root.querySelectorAll('[data-baddy-edit="'+f.id+'"]')){el.dataset.wbField=config.section+'|'+f.key;el.dataset.wbSection=config.section;}}let queued=false,busy=false;const run=()=>{queued=false;if(busy)return;busy=true;try{apply();}finally{busy=false;}};new MutationObserver(()=>{if(!busy&&!queued){queued=true;queueMicrotask(run);}}).observe(root,{childList:true,subtree:true});run();}
export function installMedicalCovers(){const brands={'SOLIS MED':'solis-med','LUMIN DENTAL':'lumin-dental','MEDCORE TECH':'medcore-tech'};function update(){const lang=document.documentElement.lang.startsWith('ru')?'ru':'en';for(const card of document.querySelectorAll('.baddyy-template-card')){const name=card.querySelector('h3')?.textContent?.trim(),id=brands[name];if(!id)continue;let img=card.querySelector(':scope > img');if(!img){img=document.createElement('img');card.prepend(img);}const src='./'+id+'/previews/card-'+lang+'.webp?v=c1';if(img.getAttribute('src')!==src)img.setAttribute('src',src);img.removeAttribute('srcset');img.width=1440;img.height=900;img.loading='lazy';img.decoding='async';img.alt=(lang==='ru'?'Главная страница: ':'Homepage: ')+name;img.dataset.medicalPreview=id;img.style.objectFit='cover';}}onCatalogueChange(update);}
