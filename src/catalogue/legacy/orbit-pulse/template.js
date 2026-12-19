import {nodes,descriptionsEn,markupEn} from './defaults.js';
import {markup} from './markup.js';
import {renderer} from './render.js';
import {studioCSS} from './styles.js';
import {runOrbitPulse} from './browser.js';
import {withLegacyThemeStyle} from '../theme-bridge.js';

export const studioScript='('+runOrbitPulse.toString()+')();';
const id='orbit-pulse-explorer',name='ORBIT PULSE EXPLORER';
const palette={bgDeep:'#0B101B',surface:'#111827',emerald:'#00E676',cobalt:'#2979FF',amber:'#FFAB00',textMain:'#F8FAFC'};
const text=(key,ru,en,max=160)=>({key,label:{ru,en},kind:'text',max});
const fields=[
 ...Object.keys(palette).map(key=>text(key,'Цвет '+key+' · HEX','Color '+key+' · HEX',7)),
 {key:'nodes',label:{ru:'Узлы глобуса',en:'Globe nodes'},kind:'list',maxItems:500,item:[
  text('id','Код узла','Node ID',32),text('name','Название','Name',100),text('lat','Широта','Latitude',12),
  text('lon','Долгота','Longitude',12),text('category','Категория','Category',40),
  {...text('description','Описание','Description',1200),kind:'textarea'},text('audioUrl','HTTPS-аудио','HTTPS audio',2000),
 ]},
 text('ctaLabel','Кнопка паспорта','Node action',80),text('ctaNote','Пояснение в паспорте','Passport note',300),
].map(field=>({...field,variants:[id]}));

export function registerOrbitPulse(core){
 const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
 if(catalogue.some(t=>t.id===id))return;
 const render=renderer(h,raw,markup,studioCSS,lead.withClient(studioScript),markupEn),base=renderers.hero;
 renderers.hero=(section,ctx)=>section.variant===id?withLegacyThemeStyle(render(section,ctx),h,raw,id,ctx?.site?.theme):base(section,ctx);
 sections.hero.variants.push(id);sections.hero.fields.push(...fields);
 const template={id,category:'media',lead:{formId:'node-request'},secondaryCategory:'agency',badge:{ru:'Интерактивный глобус',en:'Interactive globe'},
  name:{ru:name,en:name},description:{ru:'Витрина локаций и проектных узлов с поиском, фильтрами и аудиосигналами.',en:'Interactive globe with searchable locations, filters and audio signals.'},
  build(settings){
   return validate(build(t=>{
    const local=obj=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,t(String(v))]));
    return {id,name,preset:'paper',org:{email:'',phone:''},nav:[],
     // Lead contract v1: a request about the selected node (node passport).
     forms:[{id:'node-request',submitLabel:t('Send request','Отправить запрос'),successMessage:t('Request sent. We will reply to the email you gave.','Запрос отправлен. Ответим на указанный email.'),fields:[
      {name:'node',type:'text',label:t('Node','Узел'),maxLength:160},{name:'coordinates',type:'text',label:t('Coordinates','Координаты'),maxLength:40},
      {name:'name',type:'text',label:t('Name','Имя'),required:true,maxLength:100},{name:'email',type:'email',label:t('Email','Email'),required:true,maxLength:160},
      {name:'message',type:'textarea',label:t('Message','Сообщение'),maxLength:1500}]}],
     pages:[{slug:'',title:[name,name],description:['Interactive globe','Интерактивный глобус'],sections:[['hero',{variant:id,props:{
      heading:t(name),...local(palette),nodes:nodes.map(n=>({...local(n),description:t(descriptionsEn[n.id]??n.description,n.description)})),
      ctaLabel:t('Open node passport','Открыть паспорт узла'),ctaNote:t('Coordinates can be copied into a map or catalogue.','Координаты можно перенести в карту или каталог.'),
     }}]]}]};
   },settings));
  }};
 catalogue.splice(catalogue.findIndex(t=>t.category==='media'),0,template);templates.unshift(template);
}
