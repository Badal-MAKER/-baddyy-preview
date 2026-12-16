import {S as SECTIONS,B as BOUND,R as RENDERERS,b as buildTemplate,h, r as raw} from '../catalogue-variants-C3NDyviM.js';
import {T as TEMPLATES} from '../library-BmaWqP7l.js';
import {b as registerResource} from '../photo-loader-CGKfTwtA.js';

// The standalone sources are also used by the editor and HTML exporter.
// No iframe or external dependency is needed in exported projects.
export function installLuxuryTemplates(){
  for(const id of ['solaris-riviera','aura-skyline']){
    if(TEMPLATES.some(t=>t.id===id))continue;
    const aura=id==='aura-skyline';
    const manifest={name:{en:aura?'AURA SKYLINE':'SOLARIS RIVIERA',ru:aura?'AURA SKYLINE':'SOLARIS RIVIERA'},description:{en:aura?'Urban sky residences: floorplans, comparison, mortgage simulator and private tours.':'Luxury coastal villas: split map, comparison, rental yield and private visits.',ru:aura?'Городские пентхаусы: планировки, сравнение, ипотечный калькулятор и приватные туры.':'Прибрежные виллы: карта, сравнение, арендная доходность и приватные просмотры.'}};
    let buildLoaded;
    registerResource(id,async()=>{
      const response=await fetch(new URL('../../'+id+'/index.html',import.meta.url));
      if(!response.ok)throw Error(id+': '+response.status);
      const html=await response.text();
    const script=html.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'';
    const config=JSON.parse(script.match(/const CONFIG=(.*);\n/)?.[1]||'{}');
    const dict=JSON.parse(script.match(/const DICT=(.*);\n/)?.[1]||'{}');
    const css=html.match(/<style>([\s\S]*?)<\/style>/)?.[1]||'';
    const initial={...Object.fromEntries(Object.entries(dict).map(([k,v])=>[k,{en:v[0],ru:v[1]}])),brand:{en:config.brand,ru:config.brand},heroTitle:{en:config.title[0],ru:config.title[1]},heroIntro:{en:config.intro[0],ru:config.intro[1]},eyebrow:{en:config.eyebrow[0],ru:config.eyebrow[1]}};
    for(const lot of config.items){
      initial['lot_'+lot.id+'_name']={en:lot.name[0],ru:lot.name[1]};
      initial['lot_'+lot.id+'_location']={en:lot.location,ru:lot.location};
      for(const k of ['price','area','beds','yield'])initial['lot_'+lot.id+'_'+k]={en:String(lot[k]),ru:String(lot[k])};
    }
    const keys=Object.keys(initial);
    const previous=RENDERERS.hero;
    RENDERERS.hero=(section,ctx)=>{
      if(section.variant!==id)return previous(section,ctx);
      const edits={};for(const key of keys){const value=section.props[key];if(value&&JSON.stringify(value)!==JSON.stringify(initial[key]))edits[key]=value;}
      for(const [key,value] of Object.entries(section.props))if(key.startsWith('image_')&&value?.src)edits[key]={src:ctx.asset(value.src)};
      // Inline edits contain formatted currency and localized percentages.
      for(const key of Object.keys(edits))if(/^lot_.*_(price|area|beds|yield)$/.test(key)){
        const normalize=value=>{
          let text=String(value).replace(/[^0-9.,-]/g,'');
          const last=Math.max(text.lastIndexOf('.'),text.lastIndexOf(','));
          const decimal=last>=0&&text.length-last-1<=2;
          text=decimal?text.slice(0,last).replace(/[.,]/g,'')+'.'+text.slice(last+1):text.replace(/[.,]/g,'');
          const number=Number(text);return Number.isFinite(number)?String(number):String(value);
        };
        edits[key]=typeof edits[key]==='object'?Object.fromEntries(Object.entries(edits[key]).map(([locale,value])=>[locale,normalize(value)])):normalize(edits[key]);
      }
      const json=JSON.stringify(edits).replace(/</g,'\\u003c');
      const start=JSON.stringify(ctx.page.slug||'home');
      const code=script.replace('const EDIT={};','const EDIT='+json+';').replace("let lang=(new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'en')", "let lang=(new URLSearchParams(location.search).get('lang')||"+JSON.stringify(ctx.locale)+")")
        .replace("if(push)history.pushState(null,'','#'+page+(page==='detail'?'?lot='+selected:''));","if(push){try{history.pushState(null,'','#'+page+(page==='detail'?'?lot='+selected:''));}catch{}}")
        .replace('readHash();render(false);','page='+start+";if(!['home','catalog','detail','invest','booking'].includes(page))page='home';render(false);");
      const setup=ctx.editable?'document.body.dataset.baddySection='+JSON.stringify(section.id)+';':'';
      return h('div',{'data-wb-section':ctx.editable?section.id:undefined},h('style',null,raw(css)),h('div',{id:'app'}),h('script',null,raw(setup+code)));
    };
    SECTIONS.hero.variants.push(id);BOUND.hero=new Set([...(BOUND.hero||[]),id]);
    for(const key of keys)SECTIONS.hero.fields.push({key,label:{en:key,ru:key},kind:'text',variants:[id],max:2000});
    const imageKeys=['hero',...config.items.flatMap(i=>[i.id,i.id+'-0',i.id+'-1',i.id+'-2'])];
    for(const key of imageKeys)SECTIONS.hero.fields.push({key:'image_'+key,label:{en:'Image: '+key,ru:'Изображение: '+key},kind:'image',variants:[id]});
    buildLoaded=(options={})=>{
      const site=buildTemplate(()=>({id,name:config.brand,preset:'paper',noHeader:true,nav:[],pages:[{slug:'',title:[config.brand,config.brand],description:config.intro,sections:[['hero',{variant:id,props:structuredClone(initial)}]]}],themePatch:{colors:{background:id==='aura-skyline'?'#F7F8FA':'#FAF8F5',surface:'#FFFFFF',text:'#122332',muted:'#586875',primary:id==='aura-skyline'?'#10B981':'#E85D4A',secondary:'#1D63DC',accent:'#F59E0B'}}}),options);
      site.layout.footer=null;return site;
    };
    });
    const info={id,category:'realestate',name:manifest.name,description:manifest.description,exports:['html','php'],badge:{en:'5 interactive views · EN / RU',ru:'5 интерактивных экранов · EN / RU'},build(options={}){
      if(!buildLoaded)throw Error('Template resources have not loaded: '+id);
      return buildLoaded(options);
    }};
    const first=TEMPLATES.findIndex(t=>t.category==='realestate');
    TEMPLATES.splice(first<0?TEMPLATES.length:first,0,info);
  }
}
