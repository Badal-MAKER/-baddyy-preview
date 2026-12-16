import { brands, edits, nav, pages, products } from './catalogue.js';
import { makeObjectRenderer } from './render.js';
import { runObjectMobile } from './browser.js';
import { objectCSS, objectTheme } from './styles.js';
import { objectPhotos } from './photos.js';
import { ru } from './ru.js';
import { withLegacyThemeStyle } from '../theme-bridge.js';

export const objectScript='(() => {const run=('+runObjectMobile.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';
const id='object-mobile';
const photoPath=key=>'/assets/img/object-'+key+'.webp';
const image=(L,key,alt)=>({src:photoPath(key),alt:L(alt,ru(alt))});
const definitions={
  products:[
    ['title','Product name','text',true],['summary','Product introduction','text',true],['brand','Brand slug','text'],
    ['category','Category (phones, cases, charging, audio)','text'],['price','Price in USD','number'],['image','Product photo','image'],
    ['detailImage','Optional gallery photo','image'],['details','Material or dimensions','text',true],['fit','Fit and measurements','text',true],
    ['spec','Display|Panel|Battery|Storage|Charging','text'],['compat','Model slug|yes, limited or no|Reason','text'],['variants','Colour|Memory|Stock; use - for accessories','text'],['release','Release status (upcoming, live, sold-out)','text'],['releaseDate','Release time in ISO-8601','text'],
  ],
  brands:[['title','Brand name','text',true],['summary','Brand description','text',true]],
  edits:[['title','Collection title','text',true],['summary','Collection description','text',true],['products','Comma-separated product slugs','text']],
};
function makeCollection(L,key,label,records) {
  return {id:'object-'+key,kind:'generic',label:L(label,ru(label)),
    fields:definitions[key].map(([key,label,type,localized])=>({key,label:L(label,ru(label)),type,localized:Boolean(localized),required:['title','summary'].includes(key)})),
    items:records.map(record=>({id:record.id,slug:record.id,draft:false,data:Object.fromEntries(
      definitions[key].filter(([field])=>field==='image'||(field==='detailImage'&&Object.hasOwn(objectPhotos,record.photo+'-detail'))||Object.hasOwn(record,field)).map(([field,,type,localized])=>[
        field,type==='image'?image(L,record.photo+(field==='detailImage'?'-detail':''),record.title):localized?L(record[field],ru(record[field])):record[field],
      ]))})),
  };
}
export function objectDraft(L) {
  return {
    id,name:'OBJECT MOBILE',preset:'paper',noHeader:true,forms:[],org:{email:'',phone:''},
    themePatch:{colors:{background:'#ffffff',surface:'#f2f1ef',text:'#111214',primary:'#783de8',muted:'#545961',secondary:'#edf1ff',accent:'#783de8'}},
    nav:nav.map(([slug,en,ru])=>['/'+slug,en,ru]),
    pages:pages.map(([slug,title,description,view,item])=>({
      slug,title:[title,ru(title)],description:[description,ru(description)],
      sections:[['hero',{variant:id,props:{
        fieldView:view,fieldSlug:slug,fieldItem:item,heading:L(title,ru(title)),subheading:L(description,ru(description)),
        ...(view==='home'?{image:image(L,'phone','Silver O1 Smartphone'),fieldHeroSecond:image(L,'case','Clear magnetic case'),
          fieldCTA:L('Shop the collection','Смотреть коллекцию'),fieldColour:'#783de8',fieldHeroProduct:'mesh-runner'}:{}),
      }}]],
    })),
    collections:[makeCollection(L,'products','OBJECT MOBILE products',products),
      makeCollection(L,'brands','OBJECT MOBILE brands',brands),makeCollection(L,'edits','OBJECT MOBILE collections',edits)],
  };
}

export function registerObjectMobile(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
  if(catalogue.some(entry=>entry.id===id))return;
  const original=renderers.hero;
  const render=makeObjectRenderer(h,raw,objectCSS+objectTheme,lead.withClient(objectScript));
  renderers.hero=(section,ctx)=>section.variant===id?withLegacyThemeStyle(render(section,ctx),h,raw,id,ctx?.site?.theme):original(section,ctx);
  sections.hero.variants.push(id);
  sections.hero.fields.push(
    {key:'fieldItem',label:{en:'Linked collection record slug',ru:'Slug связанной записи'},kind:'text',variants:[id]},
    {key:'fieldCTA',label:{en:'Main button label',ru:'Текст главной кнопки'},kind:'text',variants:[id],localized:true},
    {key:'fieldColour',label:{en:'Hero background (HEX)',ru:'Фон главного блока (HEX)'},kind:'text',variants:[id]},
    {key:'fieldHeroSecond',label:{en:'Second hero photograph',ru:'Второе фото главного блока'},kind:'image',variants:[id]},
  );
  const template={
    id,category:'ecommerce',lead:{formId:lead.orderFormId},name:{en:'OBJECT MOBILE',ru:'OBJECT MOBILE'},
    description:{en:'Smartphones, exact-model accessory matching, comparison and demo checkout.',ru:'Смартфоны и мобильные аксессуары со сравнением, подбором и демо-заказом.'},
    build(settings) {
      // Lead contract v1: the exported checkout sends the shared order form (no online payment).
      const site=build(L=>({...objectDraft(L),forms:[lead.orderForm(L,{address:true})]}),settings);
      for(const [name,data] of Object.entries(objectPhotos))site.assets.push({path:photoPath(name),mime:'image/webp',data});
      return validate(site);
    },
  };
  const index=catalogue.findIndex(entry=>entry.category==='ecommerce');
  catalogue.splice(index<0?catalogue.length:index,0,template);
  if(templates!==catalogue)templates.unshift(template);
}
