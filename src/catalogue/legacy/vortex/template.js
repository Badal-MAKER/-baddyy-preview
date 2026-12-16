import {markup} from './markup.js';
import {renderer} from './render.js';
import {studioCSS} from './styles.js';
import {runVortex} from './browser.js';
import {ru} from './dict.js';
import {withLegacyThemeStyle} from '../theme-bridge.js';

export const studioScript='('+runVortex.toString()+')();';
export function registerVortex(core){
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
  const id='vortex-labs';
  if(catalogue.some(t=>t.id===id))return;
  const render=renderer(h,raw,markup,studioCSS,lead.withClient(studioScript),ru);
  const base=renderers.hero;
  renderers.hero=(section,ctx)=>section.variant===id?withLegacyThemeStyle(render(section,ctx),h,raw,id,ctx?.site?.theme):base(section,ctx);
  sections.hero.variants.push(id);
  const name='VORTEX LABS';
  const template={id,category:'ecommerce',lead:{formId:'support-request'},name:{ru:name,en:name},description:{ru:'Витрина стайлеров с конфигуратором отделки и обдува, корзиной и поддержкой.',en:'Hair styling store with a finish and airflow configurator, checkout and support.'},
    build(settings){
      return validate(build(t=>({id,name,preset:'paper',org:{email:'',phone:''},
        // Lead contract v1: the support form.
        forms:[{id:'support-request',submitLabel:t('Send request','Отправить запрос'),successMessage:t('Request sent. We will reply by email.','Запрос отправлен. Ответим по электронной почте.'),fields:[
          {name:'model',type:'text',label:t('Model','Модель'),required:true,maxLength:80},{name:'serial',type:'text',label:t('Serial number','Серийный номер'),required:true,maxLength:16},
          {name:'email',type:'email',label:t('Email','Эл. почта'),required:true,maxLength:160},{name:'message',type:'textarea',label:t('Message','Сообщение'),required:true,maxLength:1000}]},
          // The cart drawer sends the order (no online payment).
          lead.orderForm(t,{address:true,phone:true})],nav:[],footer:{variant:'minimal',props:{text:t(name)}},
        pages:[{slug:'',title:[name,name],description:['Hair styling systems','Техника для укладки'],sections:[['hero',{variant:id,props:{heading:t('THE PHYSICS OF PERFECT STYLE','ФИЗИКА ИДЕАЛЬНОЙ УКЛАДКИ'),subheading:t('ENGINEERED AIR-FLOW. ZERO HEAT DAMAGE.','ВЫВЕРЕННЫЙ ПОТОК ВОЗДУХА. БЕЗ ПЕРЕГРЕВА.')}}]]}],
      }),settings));
    }};
  catalogue.splice(catalogue.findIndex(t=>t.category==='ecommerce'),0,template);
  templates.unshift(template);
}
