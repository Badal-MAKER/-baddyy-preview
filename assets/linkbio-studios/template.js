import { studios } from './content.js';
import { photos } from './photos.js';

const block=(type,variant,props,style)=>[type,{variant,props,...(style?{style}:{})}];
const surface={background:'surface',paddingY:'md'};
const home=['All links','Все ссылки'];
const formHint=[
  'Use example contact details in the demo. For the static export, configure a form endpoint before collecting requests.',
  'В демо используйте тестовые контакты. Для сбора заявок со статического сайта подключите обработчик формы.',
];

function cards(t,studio,request){
  return block('selection','multiple',{
    heading:t(...studio.tool), intro:t(...studio.prompt), selectionKey:studio.id,
    groupLabel:t('Object','Предмет'), attributeLabel:t('Finish','Глазурь'),
    pickLabel:t('Add to request','В запрос'), selectionTitle:t('Your selection','Ваш выбор'),
    action:request,
    items:studio.items.map(([key,title,spec,group,attribute])=>({
      key,title:t(...title),spec:t(...spec),group:t(...group),attribute:t(...attribute),
    })),
  },surface);
}

function estimate(t,studio){
  return block('quiz','split',{
    heading:t(...studio.tool),intro:t(...studio.prompt),form:'estimate',basePrice:0,currency:t('€'),
    nextLabel:t('Next','Далее'),backLabel:t('Back','Назад'),
    finalTitle:t('Request a date with this estimate','Запросите дату с этим расчётом'),
    steps:studio.steps.map(([field,question,choices])=>({
      field,question:t(...question),options:choices.map(([label,price])=>({label:t(...label),price})),
    })),
  },surface);
}

function issues(t,studio){
  return {
    id:'issues',label:t('Issues','Выпуски'),kind:'posts',
    fields:[
      {key:'title',label:t('Title','Название'),type:'text',required:true,localized:true},
      {key:'summary',label:t('Summary','Кратко'),type:'text',required:true,localized:true},
      {key:'body',label:t('Issue','Выпуск'),type:'richtext',required:true,localized:true},
    ],
    items:studio.articles.map(([slug,title,summary,body])=>({
      id:'issue-'+slug,slug,publishedAt:'2026-11-01T00:00:00.000Z',draft:false,
      data:{title:t(...title),summary:t(...summary),body:t(...body)},
    })),
  };
}

function draft(t,studio,photo,defaultForm){
  const [background,surfaceColor,text,muted,primary,secondary,accent]=studio.colors;
  const image={src:photo.path,width:photo.width,height:photo.height,alt:t(...studio.alt),priority:true};
  const link=(label,href)=>({label:t(...label),href});
  const root=link(home,'/');
  const explore=link(studio.action,'/explore');
  const details=link(studio.detail,'/details');
  const request=link(studio.contact,'/request');
  const actions={explore,details,request};
  const links=(heading,...items)=>block('links',studio.links,{
    heading:t(...heading),avatar:image,bio:t(...studio.intro),
    items:items.map(action=>({...action,icon:'arrow-right'})),
  },{...surface,align:'center'});
  const hero=(title,intro,variant='centered',props={})=>block('hero',variant,{
    heading:t(...title),subheading:t(...intro),...props,
  });
  const lead=studio.hero==='links' ? links(studio.title,explore,details,request)
    : hero(studio.title,studio.intro,studio.hero,{
      eyebrow:t(studio.name),image,primaryCta:explore,secondaryCta:request,
      tabs:studio.tabs?.map(([label,title,copy,route])=>({
        label:t(...label),title:t(...title),text:t(...copy),image,link:actions[route],
      })),
    });
  const list=(title,items,variant='list')=>block('features',variant,{
    heading:t(...title),items:items.map(([name,copy])=>({title:t(...name),text:t(...copy),icon:'check'})),
  },surface);
  const faq=(heading,items)=>block('faq','accordion',{
    heading:t(...heading),items:items.map(([question,answer])=>({q:t(...question),a:t(...answer)})),
  },surface);
  const close=(target=request)=>block('cta','banner',{
    heading:target.label,cta:target,secondaryCta:root,
  });
  const contact=(id,title)=>block('contact','centered',{
    heading:t(...title),intro:t(...formHint),form:id,
  });
  const page=(slug,title,description,sections)=>({slug,title,description,sections});
  const field=(name,type,label,required=true,maxLength=180)=>({name,type,label:t(...label),required,maxLength});
  const email=field('email','email',['Email','Почта'],true,200);
  const consent=field('consent','checkbox',['I agree to the processing of my request','Я согласен на обработку заявки'],true,10);
  const name=field('name','text',['Name','Имя']);
  const message=field('message','textarea',['Your message','Ваше сообщение'],true,1500);
  const date=field('date','text',['Preferred date','Желаемая дата'],true,75);
  const job=field('job','text',['Job number','Номер заказа'],true,80);
  const form=(id,fields,button=['Send request','Отправить заявку'])=>({
    ...defaultForm(t),id,fields,notifyEmail:'',submitLabel:t(...button),
    successMessage:t('Request received.','Заявка принята.'),
  });
  const requestForm=form('request',studio.articles
    ? [email,consent] : [name,email,...(studio.steps?[date]:[]),
      ...(studio.items?[field('selection','text',['Selected pieces','Выбранные предметы'],false,250)]:[]),message,consent],
    studio.articles?['Send subscription request','Отправить запрос на подписку']:undefined);
  const forms=[requestForm];
  if(studio.steps){
    forms.push(form('estimate',[
      ...studio.steps.map(([name,question])=>field(name,'text',question)),name,email,date,message,consent,
    ]));
  }

  let homeSections;
  let exploreSections;
  let detailsSections;
  if(studio.tabs){
    homeSections=[lead,links(['Find what you came for','Выберите нужное'],explore,details,request)];
    exploreSections=[list(['Track notes','Заметки о треках'],studio.notes,'cards')];
    detailsSections=[list(studio.detail,studio.details)];
  }else if(studio.steps){
    homeSections=[lead,links(['Studio shortcuts','Быстрые ссылки'],explore,request,details)];
    exploreSections=[estimate(t,studio)];
    detailsSections=[list(studio.detail,studio.notes)];
  }else if(studio.articles){
    homeSections=[lead,links(['Read first or join now','Читайте или подписывайтесь'],explore,request,details)];
    exploreSections=[block('search','default',{
      heading:t(...studio.tool),collection:'issues',
      placeholder:t('Search trees, market, rain…','Поиск: деревья, рынок, дождь…'),
      emptyText:t('Try another word. The archive has three issues.','Попробуйте другое слово. В архиве три выпуска.'),
    },surface)];
    detailsSections=[list(studio.detail,studio.notes)];
  }else if(studio.items){
    homeSections=[lead,cards(t,studio,request),close(details)];
    exploreSections=[cards(t,studio,request)];
    detailsSections=[list(studio.detail,studio.notes)];
  }else{
    homeSections=[lead,faq(['Before you write','Перед обращением'],studio.routes.map(([,q,a])=>[q,a]))];
    const [,newQuestion,newAnswer]=studio.routes[0];
    const [,jobQuestion,jobAnswer]=studio.routes[1];
    forms.push(form('brief',[name,email,message,consent]),form('support',[email,job,message,consent]));
    exploreSections=[faq(studio.action,[[newQuestion,newAnswer]]),contact('brief',studio.action)];
    detailsSections=[faq(studio.detail,[[jobQuestion,jobAnswer]]),contact('support',studio.detail)];
  }

  return {
    id:studio.id,name:studio.name,preset:'paper',org:{email:'',phone:''},
    themePatch:{colors:{background,surface:surfaceColor,text,muted,primary,secondary,accent},
      fonts:{heading:studio.font,body:'system-sans'},radius:studio.radius,spacing:'compact',container:1080},
    noHeader:studio.hero==='links',header:{variant:'floating',props:{cta:request}},
    footer:{variant:'minimal',props:{text:t(studio.name)}},
    nav:[['/',...home],['/explore',...studio.action],['/details',...studio.detail]],
    pages:[
      page('',studio.title,studio.intro,homeSections),
      page('explore',studio.action,studio.prompt||studio.intro,
        [hero(studio.action,studio.prompt||studio.intro),...exploreSections,close()]),
      page('details',studio.detail,studio.intro,[hero(studio.detail,studio.intro),...detailsSections,close()]),
      page('request',studio.contact,studio.request,[hero(studio.contact,studio.request),contact('request',studio.contact),close(root)]),
    ],
    forms,collections:studio.articles?[issues(t,studio)]:[],
  };
}

export function registerLinkBioStudios({b5:catalogue,bx:templates,bL:build,bJ:validate,bN:defaultForm}){
  const known=new Set(catalogue.map(template=>template.id));
  const entries=studios.filter(studio=>!known.has(studio.id)).map(studio=>{
    const photo=photos[studio.id];
    if(!photo)throw new Error('Missing link-in-bio artwork: '+studio.id);
    return {
      id:studio.id,category:'linkinbio',name:{en:studio.name,ru:studio.name},
      description:{en:studio.intro[0],ru:studio.intro[1]},
      build(settings){
        const site=build(t=>draft(t,studio,photo,defaultForm),settings);
        site.assets.push({path:photo.path,mime:'image/webp',data:photo.data});
        return validate(site);
      },
    };
  });
  const position=catalogue.findIndex(template=>template.category==='linkinbio');
  catalogue.splice(position===-1?catalogue.length:position,0,...entries);
  templates.unshift(...entries);
}
