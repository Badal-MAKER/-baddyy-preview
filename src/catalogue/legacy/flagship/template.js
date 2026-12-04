import { briefs, rows } from './content.js';
import { duos } from './duos/index.js';
import reelData from './photos/showreel.js';
import structureReel from './duos/showreel.js';
import { makeFlagshipRenderer } from './render.js';
import { flagshipCSS } from './styles.js';
import { runFlagship } from './client.js';

const variant='flagship';
// Геттеры вместо копий: в сборке видео загружаются по требованию (build/external-photos.ts), значение читается при сборке шаблона.
const reels={frame:{path:'/assets/img/frame-showreel.webm',get data(){return reelData;}},'soft-structure':{path:'/assets/img/soft-structure.webm',get data(){return structureReel;}}};
const script='('+runFlagship.toString()+')();';
const textField=(key,ru,en,max=120,kind='text')=>({key,label:{ru,en},kind,max});
export function registerFlagships(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm}=core;
  if(catalogue.some(template=>template.id==='flagship-relay')) return;
  const render=makeFlagshipRenderer(h,raw,flagshipCSS,script);
  const previous=renderers.hero;
  renderers.hero=(section,ctx)=>section.variant===variant?render(section,ctx):previous(section,ctx);
  sections.hero.variants.push(variant);
  sections.hero.fields.push(
    {...textField('widgetTitle','Название виджета','Widget title',60),variants:[variant]},
    {...textField('evidence','Условия и доверие','Proof and conditions'),variants:[variant]},
    {key:'items',label:{ru:'Элементы виджета',en:'Widget items'},kind:'list',variants:[variant],maxItems:12,item:[
      textField('id','Идентификатор страницы','Page identifier',65),
      textField('title','Заголовок','Title',70),textField('group','Группа','Group',60),
      textField('detail','Параметры','Details',100),textField('body','Описание','Description',450,'textarea'),
      textField('amount','Цена или вместимость','Price or capacity',18),
      textField('value','Базовая ставка (для расчёта)','Base fee (for estimate)',18),
      textField('start','Начало (ISO 8601)','Start (ISO 8601)',36),
      textField('end','Окончание (ISO 8601)','End (ISO 8601)',36),
    ]},
  );
  const duoIds=new Set(duos.map(brief=>'flagship-'+brief.key));
  const additions=[...briefs,...duos].map(brief=>{
    const id='flagship-'+brief.key;
    const path='/assets/img/'+id+'.webp';
    return {
      id,category:brief.category,name:{en:brief.name,ru:brief.name},
      description:{en:brief.intro[0],ru:brief.intro[1]},
      build(settings) {
        const site=build(t=>makeDraft(t,brief,id,path,defaultForm),settings);
        site.assets.push({path,mime:'image/webp',data:brief.image.base64});
        const reel=reels[brief.key];
        if(reel)site.assets.push({...reel,mime:'video/webm'});
        return validate(site);
      },
    };
  });
  for(const entry of additions) {
    templates.unshift(entry);
    const displayIndex=catalogue.findIndex(existing=>existing.category===entry.category&&!duoIds.has(existing.id));
    catalogue.splice(displayIndex===-1?catalogue.length:displayIndex,0,entry);
  }
}
function makeDraft(t,brief,id,path,defaultForm) {
  const options=rows(brief);
  const [background,surface,text,muted,primary,secondary,accent]=brief.colors;
  const brightness = background.slice(1).match(/../g).reduce((sum,byte)=>sum+parseInt(byte,16),0)/3;
  const dark=brightness<116;
  const privateSelection=brief.category==='medical';
  const units={alloy:['Units in the run','Деталей в партии'],meterline:['Team members','Участников команды'],'window-warmth':['Windows','Количество окон']};
  const headingFont=['product','architecture','editorial','cover','profile','gallery','retreat','zine'].includes(brief.look)?'system-serif':'geometric';
  const photo={src:path,alt:t(...brief.alt),width:brief.image.width,height:brief.image.height};
  const localizedLink=(pair,href)=>({label:t(...pair),href});
  const request=localizedLink(brief.action,'/request');
  const hero=(title,description)=>['hero',{variant:'centered',props:{heading:t(...title),subheading:t(...description),
    image:undefined,eyebrow:undefined,primaryCta:undefined,secondaryCta:undefined}}];
  const page=(slug,title,description,sections)=>({slug,title,description,sections});
  const actionSection=['cta',{variant:'card',props:{heading:t(...brief.action),cta:request}}];
  const startLabel=['Home','Главная'];
  const requestLabel=['Contact','Связаться'];
  const navigation=[['/',...startLabel],...brief.extra.map(([slug,en,ru])=>['/'+slug,en,ru]),['/request',...requestLabel]];
  const field=(name,label,type='text',required=false,maxLength=240)=>({name,label:t(...label),type,required,maxLength});
  const form={
    ...defaultForm(t),id:'request',
    fields:[
      ...(privateSelection?[]:[field('selection',['Selected options','Выбранные варианты'])]),
      field('name',['Name','Имя'],'text',true,120),
      field('email',['Email','Электронная почта'],'email',true,200),
      ...(privateSelection?[field('time',['Good time to call','Подходящее время звонка'],'text',false,80)]:
        [field('message',['What should we know?','Что нужно уточнить?'],'textarea',false,1000)]),
      field('consent',['I agree to the processing of my contact details','Согласен на обработку контактных данных'],'checkbox',true,10),
    ],
    submitLabel:t('Send enquiry','Отправить запрос'),
    successMessage:t('We received your enquiry.','Запрос получен.'),
  };
  const itemFields=options.map(row=>({id:row.id,title:t(...row.title),group:t(...row.group),detail:t(...row.detail),
    body:t(...row.body),amount:String(row.amount),value:String(row.value),start:row.start,end:row.end}));
  const requestCopy=privateSelection?
    ['Leave a contact and a convenient time. Use the clinic’s official channel for any health information.','Оставьте контакт и удобное время. Медицинские сведения передавайте через официальный канал клиники.']:
    ['Share your contact details and what you would like to confirm. Sample prices and available options are illustrative.','Оставьте контакт и уточните, что нужно подтвердить. Цены и наличие в демо приведены для примера.'];
  return {
    id,name:brief.name,preset:dark?'carbon':'paper',org:{phone:''},
    themePatch:{colors:{background,surface,text,muted,primary,secondary,accent},fonts:{heading:headingFont,body:'system-sans'},container:1280,
      radius:['profile','clinic','syllabus'].includes(brief.look)?'lg':'sm'},
    nav:navigation,header:{variant:brief.look==='editorial'?'centered':'default',props:{cta:request}},
    footer:{variant:'minimal',props:{text:t(brief.name)}},
    pages:[
      page('',brief.heading.map(value=>(brief.name+' — '+value).slice(0,60)),brief.intro,[['hero',{variant,props:{
        eyebrow:t(brief.name),heading:t(...brief.heading),subheading:t(...brief.intro),widgetTitle:t(...brief.section),
        primaryCta:request,secondaryCta:undefined,evidence:t(...brief.evidence),image:photo,look:brief.look,
        palette:brief.colors,dark,mode:brief.mode,items:itemFields,privateSelection,
        unitLabel:units[brief.key]?t(...units[brief.key]):undefined,
        comparisonLabel:brief.category==='b2b'?t('Handling option','Формат перевозки'):undefined,
      }}]]),
      ...options.map(row=>page('entry-'+row.id,row.title,row.body,[
        hero(row.title,row.detail),
        ['about',{variant:'image-right',props:{heading:t(...row.group),body:t(...row.body),image:photo,
          eyebrow:undefined,cta:undefined,video:undefined}}],
        ['cta',{variant:'card',props:{heading:t(...brief.action),
          cta:localizedLink(brief.action,privateSelection?'/request':'/request?selection='+encodeURIComponent(row.id)),
          secondaryCta:localizedLink(['Back to options','К вариантам'],'/')}}],
      ])),
      ...brief.extra.map(([slug,en,ru,textEn,textRu])=>page(slug,[en,ru],[textEn,textRu],[
        hero([en,ru],[textEn,textRu]),
        ...(reels[brief.key]&&slug==='reel'?[['about',{variant:'editorial',props:{
          heading:t('Selected architecture frames','Избранные кадры архитектуры'),eyebrow:undefined,cta:undefined,image:photo,video:t(reels[brief.key].path),
          body:t('A silent sample reel assembled from illustrative photography. Replace it with your own licensed work and credits.','Демонстрационный шоурил без звука из иллюстративных фотографий. Замените его своими работами с указанием авторства.'),
        }}]]:[]),
        ['services',{variant:'list',props:{heading:t(...brief.section),intro:undefined,
          items:options.map(row=>({title:t(...row.title),text:t(...row.detail),link:localizedLink(['View details','Подробнее'],'/entry-'+row.id)}))}}],
        actionSection,
      ])),
      page('request',requestLabel,requestCopy,[hero(brief.action,requestCopy),
        ['contact',{variant:'split',props:{heading:t(...requestLabel),intro:t(...requestCopy),form:'request'}}]]),
    ],
    forms:[form],
  };
}
