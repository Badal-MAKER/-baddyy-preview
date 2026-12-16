import {id,nav,pages,products,needs,ingredients,brands,guides} from './catalogue.js';
import {css} from './styles.js';
import {makeRenderer} from './render.js';
import {runPrism} from './browser.js';
import {photos} from './photos.js';
import { withLegacyThemeStyle } from '../theme-bridge.js';

export const script='(()=>{const run=('+runPrism.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';
const photoPath=key=>'/assets/img/prism-'+key+'.webp';
const photo=(L,key,en,ru)=>({src:photoPath(key),alt:L(en,ru)});
const field=(key,en,ru,type='text',localized=false)=>({key,label:{en,ru},type,localized});
const heading=field('title','Name','Название','text',true);
const summary=field('summary','Description','Описание','text',true);
const productFields=[heading,summary,field('brand','Brand slug','Slug бренда'),
  field('category','Category: skincare or body','Категория: skincare или body'),
  field('needs','Skin need slugs (comma separated)','Slug задач через запятую'),
  field('ingredients','Ingredient slugs (comma separated)','Slug ингредиентов через запятую'),
  field('price','Price in USD','Цена в USD','number'),field('variants','Variants: ml|stock;ml|stock','Варианты: мл|остаток;мл|остаток'),
  field('inci','Full INCI','Полный состав INCI'),field('image','Product photo','Фото товара','image')];
export function prismDraft(L){
  function collection(key,en,ru,fields,rows){
    return {id:'prism-'+key,kind:'generic',label:L(en,ru),fields,items:rows.map(([slug,data])=>({id:slug,slug,draft:false,data}))};
  }
  function directory(key,en,ru,rows){
    return collection(key,en,ru,[heading,summary],rows.map(([slug,title,titleRu,desc='',descRu=''])=>[slug,{title:L(title,titleRu),summary:L(desc,descRu)}]));
  }
  return {
    id,name:'PRISM BEAUTY',preset:'paper',noHeader:true,forms:[],org:{email:'',phone:''},
    themePatch:{colors:{background:'#ffffff',surface:'#faf7ff',text:'#14151d',primary:'#02cfcd',muted:'#484756',secondary:'#e2c5fd',accent:'#02cfcd'}},
    nav:nav.map(([slug,en,ru])=>['/'+slug,en,ru]),
    pages:pages.map(([slug,en,ru,d,r,view,key])=>({slug,title:[en,ru],description:[d,r],
      sections:[['hero',{variant:id,props:{prismSlug:slug,prismView:view,prismItem:key,heading:L(en,ru),subheading:L(d,r),
        prismPromo:L('This Week’s Offers','Предложения недели'),
        ...(view==='home'?{image:photo(L,'hero','Selection of skincare products','Подборка средств для ухода'),
          prismCTA:L('Shop by My Skin Need','Подобрать уход'),prismNote:L('Personalized picks for your routine','Подборка для вашего ухода'),
          ...Object.fromEntries(['dropper','cream','tube','mist','lotion'].map((key,i)=>['prismPhoto'+i,photo(L,'hero-'+key,['Blue serum','Face cream','Skincare tube','Face mist','Body lotion'][i],['Синяя сыворотка','Крем для лица','Средство в тюбике','Мист для лица','Лосьон для тела'][i])]))}:{}),
      }}]]})),
    collections:[
      collection('products','PRISM products','Товары PRISM',productFields,products.map(([key,en,ru,brand,category,needs,ingredients,price,variants,d,r,inci])=>
        [key,{title:L(en,ru),summary:L(d,r),brand,category,needs,ingredients,price,variants,inci,image:photo(L,key,en,ru)}])),
      directory('needs','Skin needs','Задачи ухода',needs),directory('ingredients','Ingredients','Ингредиенты',ingredients),
      directory('brands','Brands','Бренды',brands),directory('guides','Guides','Гайды',guides),
    ],
  };
}
export function registerPrism(core){
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate}=core;
  if(catalogue.some(entry=>entry.id===id))return;
  const original=renderers.hero;
  const render=makeRenderer(h,raw,css,script);
  renderers.hero=(section,ctx)=>section.variant===id?withLegacyThemeStyle(render(section,ctx),h,raw,id,ctx?.site?.theme):original(section,ctx);
  sections.hero.variants.push(id);
  sections.hero.fields.push(
    {key:'prismCTA',label:{en:'Main button label',ru:'Текст главной кнопки'},kind:'text',variants:[id],localized:true},
    {key:'prismNote',label:{en:'Hero note',ru:'Примечание на главной'},kind:'text',variants:[id],localized:true},
    ...['Serum','Cream','Tube','Mist','Lotion'].map((en,i)=>({key:'prismPhoto'+i,label:{en,ru:['Сыворотка','Крем','Тюбик','Мист','Лосьон'][i]},kind:'image',variants:[id]})),
    {key:'prismPromo',label:{en:'Promotional strip',ru:'Текст акционной полосы'},kind:'text',variants:[id],localized:true},
  );
  const template={
    id,category:'ecommerce',name:{en:'PRISM BEAUTY',ru:'PRISM BEAUTY'},
    description:{en:'Beauty and personal care shop with a skin finder and demo checkout.',ru:'Интернет-магазин косметики и ухода с подбором средств и демо-оформлением.'},
    build(settings){
      const site=build(prismDraft,{...settings,defaultLocale:'en',locales:['en','ru']});
      site.meta.defaultLocale='en';
      site.meta.locales=['en','ru'];
      for(const [key,data] of Object.entries(photos))site.assets.push({path:photoPath(key),mime:'image/webp',data});
      return validate(site);
    },
  };
  const index=catalogue.findIndex(x=>x.category==='ecommerce');
  catalogue.splice(index<0?catalogue.length:index,0,template);
  if(templates!==catalogue)templates.unshift(template);
}
