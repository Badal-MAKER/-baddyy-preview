import { brands, edits, nav, pages, products } from './catalogue.js';
import { makeFieldRenderer } from './render.js';
import { runFieldStandard } from './browser.js';
import { fieldCSS } from './styles.js';
import { fieldPhotos } from './photos.js';
import { ru } from './ru.js';
import { withLegacyThemeStyle } from '../theme-bridge.js';

export const fieldScript='(() => {const run=('+runFieldStandard.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';
const id='field-standard';
const photoPath=key=>'/assets/img/field-'+key+'.webp';
const image=(L,key,alt)=>({src:photoPath(key),alt:L(alt,ru(alt))});
const definitions={
  products:[
    ['title','Product name','text',true],['summary','Product introduction','text',true],['brand','Brand slug','text'],
    ['category','Category (clothing, footwear, accessories)','text'],['price','Price in GBP','number'],['image','Product photo','image'],
    ['detailImage','Optional gallery photo','image'],['details','Material or dimensions','text',true],['fit','Fit and measurements','text',true],
    ['variants','Colour|Size|Stock; use - for one size','text'],['release','Release status (upcoming, live, sold-out)','text'],['releaseDate','Release time in ISO-8601','text'],
  ],
  brands:[['title','Brand name','text',true],['summary','Brand description','text',true]],
  edits:[['title','Collection title','text',true],['summary','Collection description','text',true],['products','Comma-separated product slugs','text']],
};
function makeCollection(L,key,label,records) {
  return {id:'field-'+key,kind:'generic',label:L(label,ru(label)),
    fields:definitions[key].map(([key,label,type,localized])=>({key,label:L(label,ru(label)),type,localized:Boolean(localized),required:['title','summary'].includes(key)})),
    items:records.map(record=>({id:record.id,slug:record.id,draft:false,data:Object.fromEntries(
      definitions[key].filter(([field])=>field==='image'||(field==='detailImage'&&Object.hasOwn(fieldPhotos,record.photo+'-detail'))||Object.hasOwn(record,field)).map(([field,,type,localized])=>[
        field,type==='image'?image(L,record.photo+(field==='detailImage'?'-detail':''),record.title):localized?L(record[field],ru(record[field])):record[field],
      ]))})),
  };
}
export function fieldDraft(L) {
  return {
    id,name:'FIELD STANDARD',preset:'paper',noHeader:true,forms:[],org:{email:'',phone:''},
    themePatch:{colors:{background:'#ffffff',surface:'#f2f1ef',text:'#111214',primary:'#1742f5',muted:'#545961',secondary:'#edf1ff',accent:'#1742f5'}},
    nav:nav.map(([slug,en,ru])=>['/'+slug,en,ru]),
    pages:pages.map(([slug,title,description,view,item])=>({
      slug,title:[title,ru(title)],description:[description,ru(description)],
      sections:[['hero',{variant:id,props:{
        fieldView:view,fieldSlug:slug,fieldItem:item,heading:L(title,ru(title)),subheading:L(description,ru(description)),
        ...(view==='home'?{image:image(L,'hero','Track jacket from the seasonal collection'),fieldHeroSecond:image(L,'runner','Off-white mesh runner'),
          fieldCTA:L('Shop New In','Смотреть новинки'),fieldColour:'#1742f5',fieldHeroProduct:'mesh-runner'}:{}),
      }}]],
    })),
    collections:[makeCollection(L,'products','FIELD STANDARD products',products),
      makeCollection(L,'brands','FIELD STANDARD brands',brands),makeCollection(L,'edits','FIELD STANDARD collections',edits)],
  };
}

export function registerFieldStandard(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
  if(catalogue.some(entry=>entry.id===id))return;
  const original=renderers.hero;
  const render=makeFieldRenderer(h,raw,fieldCSS,lead.withClient(fieldScript));
  renderers.hero=(section,ctx)=>section.variant===id?withLegacyThemeStyle(render(section,ctx),h,raw,id,ctx?.site?.theme):original(section,ctx);
  sections.hero.variants.push(id);
  sections.hero.fields.push(
    {key:'fieldItem',label:{en:'Linked collection record slug',ru:'Slug связанной записи'},kind:'text',variants:[id]},
    {key:'fieldCTA',label:{en:'Main button label',ru:'Текст главной кнопки'},kind:'text',variants:[id],localized:true},
    {key:'fieldColour',label:{en:'Hero background (HEX)',ru:'Фон главного блока (HEX)'},kind:'text',variants:[id]},
    {key:'fieldHeroSecond',label:{en:'Second hero photograph',ru:'Второе фото главного блока'},kind:'image',variants:[id]},
  );
  const template={
    id,category:'ecommerce',lead:{formId:lead.orderFormId},name:{en:'FIELD STANDARD',ru:'FIELD STANDARD'},
    description:{en:'Sport, streetwear and sneakers with selectable sizes, release pages and guest checkout demo.',ru:'Мультибрендовый магазин одежды, обуви и аксессуаров с релизами и демо-заказом.'},
    build(settings) {
      // Lead contract v1: the exported checkout sends the shared order form (no online payment).
      const site=build(L=>({...fieldDraft(L),forms:[lead.orderForm(L,{address:true})]}),settings);
      for(const [name,data] of Object.entries(fieldPhotos))site.assets.push({path:photoPath(name),mime:'image/webp',data});
      return validate(site);
    },
  };
  const index=catalogue.findIndex(entry=>entry.category==='ecommerce');
  catalogue.splice(index<0?catalogue.length:index,0,template);
  if(templates!==catalogue)templates.unshift(template);
}
