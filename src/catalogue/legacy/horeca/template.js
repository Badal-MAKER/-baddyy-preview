import {venues} from './content.js';
import {foodPhotos} from './photos.js';
import {makeHorecaRenderer} from './render.js';
import horecaBrowser from './browser.js?raw';
import {horecaCSS} from './styles.js';

const variant='horeca-service';
export const horecaScript='('+horecaBrowser.trim().replace(/^export /,'')+')();';

export function registerHoreca(core){
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm}=core;
  if(catalogue.some(entry=>entry.id==='horeca-atelier'))return;
  const render=makeHorecaRenderer(h,raw,horecaCSS,horecaScript);
  const fallback=renderers.hero;
  renderers.hero=(section,ctx)=>section.variant===variant?render(section,ctx):fallback(section,ctx);
  sections.hero.variants.push(variant);
  sections.hero.fields.push({key:'bonusGoal',kind:'number',label:{en:'Bonus progress threshold, RUB',ru:'Порог бонуса, ₽'},variants:[variant],min:0,max:1000000});
  const items=Object.entries(venues).map(([mode,venue])=>{
    const id='horeca-'+mode;
    const photo=foodPhotos[mode];
    const src='/assets/img/'+id+'.webp';
    return {
      id,category:'horeca',name:{en:venue.name,ru:venue.name},description:{en:venue.description[0],ru:venue.description[1]},
      build(settings){
        const site=build(t=>draft(t,mode,venue,id,{src,width:photo.width,height:photo.height},defaultForm),settings);
        site.assets.push({path:src,mime:'image/webp',data:photo.data});
        return validate(site);
      },
    };
  });
  const first=catalogue.findIndex(entry=>entry.category==='horeca');
  catalogue.splice(first<0?catalogue.length:first,0,...items);
  templates.unshift(...items);
}

function draft(t,mode,venue,id,photo,defaultForm){
  const atelier=mode==='atelier',express=mode==='express';
  const action=atelier?['Reserve a table','Забронировать стол']:express?['Checkout','К оформлению']:['Preorder','Предзаказ'];
  const routes={menu:'menu',about:'about',reviews:'reviews',locations:'locations',action:atelier?'reserve':express?'checkout':'pickup',policy:'terms',privacy:'privacy',extras:express?'loyalty':atelier?'waitlist':'pass'};
  const labels={
    menu:atelier?['The menu','Кухня']:['Menu','Меню'],about:atelier?['Chef and team','Шеф и команда']:['About and team','О проекте и команде'],
    reviews:['Guest reviews','Отзывы гостей'],locations:express?['Delivery and pickup','Условия доставки']:atelier?['Location','Локация']:['Our shops','Наши точки'],
    action,policy:['Terms','Условия'],privacy:['Privacy','Конфиденциальность'],
    extras:atelier?['Waiting list','Лист ожидания']:express?['Loyalty','Бонусы']:['Coffee pass','Абонемент'],
  };
  const text={
    menu:atelier?['Select a seasonal set. Prices are per guest.','Выберите сезонный сет. Цены указаны на одного гостя.']:['Explore the menu, ingredients and example prices.','Меню, состав и демонстрационные цены.'],
    about:['Meet the people and discover what goes into the menu.','Познакомьтесь с командой и узнайте, как создаётся меню.'],
    reviews:['Read published guest feedback and find the venue’s support contact.','Читайте опубликованные отзывы гостей или свяжитесь с заведением.'],
    locations:['Choose a location and review opening times.','Выберите точку и уточните часы работы.'],
    action:atelier?['Request a table and wait for the restaurant to confirm the details.','Отправьте заявку и дождитесь подтверждения ресторана.']:
      ['Review your selections, then send a request. The venue will confirm availability and payment arrangements.','Проверьте состав и отправьте заявку. Точка подтвердит наличие и условия оплаты.'],
    policy:['Publish the terms that apply to your venue here.','Здесь публикуются условия работы вашего заведения.'],
    privacy:['Publish the actual contact-data notice before going live.','Перед запуском разместите политику обработки контактных данных заведения.'],
    extras:atelier?['If your preferred time is unavailable, leave a request for the waiting list.','Если удобное время занято, оставьте заявку в лист ожидания.']:
      express?['Explore the example rewards threshold. Publish your real points and redemption rules before opening the programme.','Посмотрите пример бонусного порога. Перед запуском укажите правила начисления и списания.']:
      ['See participating shops and the conditions of a coffee pass.','Посмотрите участвующие точки и условия абонемента.'],
  };
  const art={...photo,alt:t('Illustrative food photography','Иллюстративная фотография блюда')};
  const hero=(view,title,subtitle,extra={})=>['hero',{variant,props:{heading:t(...title),subheading:t(...subtitle),image:undefined,eyebrow:undefined,
    primaryCta:undefined,secondaryCta:undefined,foodMode:mode,foodView:view,foodRoutes:routes,...extra}}];
  const page=(key,title,description,sections)=>({slug:key,title,description,sections});
  const link=(key)=>({label:t(...labels[key]),href:'/'+routes[key]});
  const field=(key,en,ru,type='text',localized=false)=>({key,type,label:t(en,ru),localized,required:key==='title'});
  const title=field('title','Title','Название','text',true), summary=field('summary','Description','Описание','richtext',true);
  const entry=(slug,data)=>({id:slug,slug,draft:false,data});
  const collection=(id,en,ru,fields,items=[])=>({id,kind:'generic',label:t(en,ru),fields,items});
  const menu=collection('food-menu','Menu items','Позиции меню',[
    title,summary,field('category','Category key','Ключ категории'),field('price','Price, RUB','Цена, ₽','number'),
    field('size','Weight or volume','Вес или объём','text',true),field('allergens','Published allergens','Указанные аллергены','text',true),
    field('locations','Location keys, comma separated','Ключи точек через запятую'),field('available','Available','В наличии','boolean'),
    field('photo','Photo','Фото','image'),field('modifiers','Modifier choices: label | surcharge per line','Добавки: название | доплата на строку','richtext',true),
  ],venue.menu.map(([slug,en,ru,copyEn,copyRu,category,price,sizeEn,sizeRu,locations],index)=>
    entry(slug,{title:t(en,ru),summary:t(copyEn,copyRu),category,price,size:t(sizeEn,sizeRu),locations,available:true,
      ...(express?{photo:art,photoPanel:index+1}:{}),
      ...(slug==='cappuccino'?{modifiers:t('Extra shot | 70\nOat drink | 50','Дополнительный шот | 70\nОвсяный напиток | 50')}:{}),
    })));
  const locations=collection('food-locations','Locations and times','Точки и время',[
    title,field('hours','Opening hours','Часы работы','text',true),field('slots','Example times, HH:MM','Примеры времени, ЧЧ:ММ'),
    field('address','Public address','Адрес','text',true),field('map','Directions URL','Ссылка на маршрут','url'),
    field('phone','Phone','Телефон'),field('instructions','Pickup or entrance instructions','Инструкция по выдаче или входу','text',true),
  ],venue.locations.map(([slug,en,ru,hoursEn,hoursRu,slots])=>entry(slug,{title:t(en,ru),hours:t(hoursEn,hoursRu),slots})));
  const zones=collection('food-zones','Delivery estimates by zone','Расчёт доставки по зонам',[
    title,field('fee','Delivery fee, RUB','Доставка, ₽','number'),field('minimum','Minimum order, RUB','Минимальная сумма, ₽','number'),
    field('eta','Estimated time','Примерное время','text',true),field('kitchen','Kitchen location key','Ключ точки кухни'),
  ],express?[
    entry('central',{title:t('Central zone','Центральная зона'),fee:149,minimum:500,kitchen:'central',eta:t('25–40 min','25–40 мин')}),
    entry('outer',{title:t('Outer zone','Дальняя зона'),fee:249,minimum:800,kitchen:'garden',eta:t('45–65 min','45–65 мин')}),
  ]:[]);
  const team=collection('food-team','Team','Команда',[title,summary,field('photo','Portrait','Портрет','image')]);
  const press=collection('food-press','Awards and publications','Награды и публикации',[title,summary,field('date','Publication date','Дата публикации','date'),field('url','Source URL','Ссылка на источник','url')]);
  const reviews=collection('food-reviews','Published feedback','Опубликованные отзывы',[title,summary,field('date','Date','Дата','date'),field('score','Rating out of five','Оценка из пяти','number'),field('url','Source URL','Ссылка на источник','url')]);
  const extras=collection('food-extras','Offers and loyalty rules','Предложения и правила бонусов',[
    title,summary,field('url','Public terms URL','Ссылка на условия','url'),
  ],express?[entry('goal',{title:t('Bonus threshold','Порог бонуса'),summary:t('Demo: the progress bar counts the value of menu items and excludes delivery. Publish the real rewards before activating your programme.','Демо: шкала учитывает стоимость блюд без доставки. Перед запуском опубликуйте реальные условия бонусной программы.')})]
    :atelier?[]:[entry('five-drinks',{title:t('Five-drink pass','Абонемент на пять напитков'),summary:t('Demo: choose a pickup location and ask about a pass for five drinks. The venue confirms the price, included drinks and validity.','Демо: выберите точку и оставьте запрос на абонемент. Стоимость, доступные напитки и срок действия подтвердит кофейня.')})]);
  const makeField=(name,en,ru,type='text',required=true,maxLength=120)=>({name,label:t(en,ru),type,required,maxLength});
  const form=(id,submit,fields)=>({...defaultForm(t),id,fields:[
    makeField('name','Name','Имя'),makeField('email','Email','Электронная почта','email',true,200),...fields,
    makeField('consent','I agree to the processing of my contact details','Я согласен на обработку контактных данных','checkbox',true,10),
  ],submitLabel:t(...submit),successMessage:t('Request sent. The venue will contact you to confirm.','Заявка отправлена. Заведение свяжется с вами для подтверждения.')});
  const orderForm=form('food-request',atelier?['Send reservation request','Отправить заявку на бронь']:['Send order request','Отправить заявку на заказ'],[
    ...(express?[makeField('address','Delivery address, if applicable','Адрес, если нужна доставка','text',false,240)]:[]),
    makeField('selection',atelier?'Chosen session and menu':'Order summary',atelier?'Выбранное время и сет':'Состав заказа','textarea',true,8000),
    makeField('notes',atelier?'Dietary requests for the venue to confirm':'Order notes',atelier?'Пожелания к меню для согласования':'Пожелания к заказу','textarea',false,400),
  ]);
  const waitForm=form('food-waitlist',['Request the waiting list','Запросить место в листе ожидания'],[
    makeField('selection','Preferred date and party size','Желаемая дата и число гостей','text',true,160),
  ]);
  const passForm=form('food-pass',['Ask about the pass','Запросить условия абонемента'],[
    makeField('selection','Preferred location','Предпочтительная точка','text',true,160),
  ]);
  const contact=(formId,label)=>['contact',{variant:'split',props:{heading:t(...label),intro:undefined,form:formId}}];
  const generic=(key,more=[])=>page(routes[key],labels[key],text[key],[hero(key,labels[key],text[key]),...more]);
  const nav=(atelier?['menu','about','locations']:express?['menu','locations','extras']:['menu','locations','extras','reviews'])
    .map(key=>['/'+routes[key],...labels[key]]);
  return {
    id,name:venue.name,preset:express?'paper':'carbon',adminPreset:'catalog',org:{type:'Restaurant',phone:'',email:''},
    themePatch:{colors:mode==='morning'?{...venue.colors,surface:'#271B29'}:venue.colors,
      fonts:{heading:atelier?'system-serif':'system-sans',body:'system-sans'},radius:atelier?'none':'sm',container:1440},
    nav,
    header:{variant:'default',attrs:{className:'bd-food-header bd-food-header-'+mode,data:{}},
      props:{logoText:t(venue.name),logo:undefined,phone:undefined,cta:link('action')}},
    footer:{variant:'default',props:{text:t('Demonstration venue','Демонстрационное заведение'),columns:[{
      title:t('Guest information','Информация для гостей'),links:['menu','about','reviews','locations','extras','policy','privacy'].map(link),
    }]}},
    pages:[
      page('',[venue.name+' — '+venue.heading[0],venue.name+' — '+venue.heading[1]],venue.description,[
        hero('home',venue.heading,atelier?['Seasonal tasting · 7 courses','Дегустационный сет · 7 подач']:venue.description,{image:art,bonusGoal:express?1000:undefined}),
        hero('trust',['Good to know','Гостям'],['Explore the venue, published feedback and contact details.','Познакомьтесь с заведением, отзывами и контактами.']),
      ]),
      ...['menu','about','reviews','locations','policy','privacy'].map(key=>generic(key)),
      generic('extras',atelier?[contact('food-waitlist',labels.extras)]:express?[]:[contact('food-pass',labels.extras)]),
      generic('action',[contact('food-request',['Your contact details','Контакты для связи'])]),
    ],
    forms:atelier?[orderForm,waitForm]:express?[orderForm]:[orderForm,passForm],collections:[menu,locations,zones,team,press,reviews,extras],
  };
}
