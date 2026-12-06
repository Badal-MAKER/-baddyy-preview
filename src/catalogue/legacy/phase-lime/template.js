import { photos } from './photos.js';
import { markup } from './markup.js';
import { renderer } from './render.js';
import { studioCSS } from './styles.js';
import { runStudio } from './browser.js';

export const studioScript = '(' + runStudio.toString() + ')();';
const items = [
  {id:'phase-shift',name:'PHASE SHIFT',category:'events',title:'Сдвиг фазы.',copy:'Два дня о том, как команды превращают исследования в технологии, которыми пользуются.',eyebrow:'3–4 сентября 2027 · Таллин',nav:['program','Programme','Программа'],background:'#ecf3f8',text:'#102340',primary:'#0053c7'},
  {id:'lime-current',name:'LIME CURRENT',category:'ecommerce',title:'Утро в чистом цвете.',copy:'Лёгкая водная текстура. Два объёма для знакомства и ежедневного ухода.',eyebrow:'Уход · Ампула 01',nav:['bag','Bag','Корзина'],background:'#e3e5e4',text:'#17201a',primary:'#183a27'},
];

export function registerPhaseLime(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead} = core;
  if (catalogue.some(template => template.id === 'phase-shift')) return;
  const render = renderer(h,raw,markup,studioCSS,lead.withClient(studioScript));
  const baseHero = renderers.hero;
  renderers.hero = (section,ctx) => Object.hasOwn(markup,section.variant) ? render(section,ctx) : baseHero(section,ctx);
  sections.hero.variants.push(...items.map(item=>item.id));
  for (const {id,name,category,title,copy,eyebrow,nav,background,text,primary} of items) {
    const template = {
      id,category,name:{ru:name,en:name},lead:{formId:id==='lime-current'?lead.orderFormId:'registration'},description:{ru:copy,en:category==='events'?'Conference programme and sample session registration.':'Skincare shop with size selection and a sample cart.'},
      build(settings) {
        const photo=photos[id];
        const site=build(t=>({
          id,name,preset:'paper',org:{email:'',phone:''},
          // Lead contract v1: LIME CURRENT sends the shared order form (no online payment).
          // PHASE SHIFT: session registration.
          forms:id==='lime-current'?[lead.orderForm(t,{address:true,phone:true})]:[{id:'registration',submitLabel:t('Зарегистрироваться'),
            successMessage:t('Регистрация отправлена. Мы свяжемся с вами по электронной почте.'),fields:[
              {name:'session',type:'text',label:t('Сессия'),required:true,maxLength:200},{name:'email',type:'email',label:t('Электронная почта'),required:true,maxLength:180}]}],
          themePatch:{colors:{background,surface:background,text,primary,muted:text,secondary:background,accent:primary},fonts:{heading:'system-sans',body:'system-sans'},container:1280},
          nav:[['#'+nav[0],nav[1],nav[2]]],header:{variant:'default',props:{}},
          footer:{variant:'minimal',props:{text:t(name)}},
          pages:[{slug:'',title:[title,title],description:[copy,copy],sections:[['hero',{variant:id,props:{
            heading:t(title),subheading:t(copy),eyebrow:t(eyebrow),
            image:photo?{src:photo.path,alt:t('Матовый лаймовый флакон'),width:photo.width,height:photo.height}:undefined,
          }}]]}],
        }),settings);
        if(photo)site.assets.push({path:photo.path,mime:'image/webp',data:photo.data});
        return validate(site);
      },
    };
    catalogue.splice(catalogue.findIndex(entry=>entry.category===category),0,template);
    templates.unshift(template);
  }
}
