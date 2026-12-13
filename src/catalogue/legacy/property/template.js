import {designs} from './content.js';
import {propertyPhotos} from './photos.js';
import {makePropertyRenderer} from './render.js';
import {runProperty} from './browser.js';
import {propertyCSS} from './styles.js';

const variant='property-showcase';
export const propertyScript='('+runProperty.toString()+')();';

export function registerProperty(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm}=core;
  if(catalogue.some(item=>item.id==='property-varenne'))return;
  const render=makePropertyRenderer(h,raw,propertyCSS,propertyScript);
  const fallback=renderers.hero;
  renderers.hero=(section,ctx)=>section.variant===variant?shareMedia(render(section,ctx),ctx,h,raw):fallback(section,ctx);
  sections.hero.variants.push(variant);
  const entries=Object.entries(designs).map(([mode,design])=>{
    const id='property-'+mode;
    const photo=propertyPhotos[mode];
    const path='/assets/img/'+id+'.webp';
    const extra=mode==='metrica'?propertyPhotos.metricaBedroom:undefined;
    const extraPath='/assets/img/property-metrica-bedroom.webp';
    return {
      id,category:'realestate',name:{en:design.name,ru:design.name},description:{en:design.description[0],ru:design.description[1]},
      build(settings) {
        const site=build(t=>propertySite(t,mode,design,id,{src:path,width:photo.width,height:photo.height},defaultForm,
          extra?{src:extraPath,width:extra.width,height:extra.height}:null),settings);
        site.assets.push({path,mime:'image/webp',data:photo.data});
        if(extra)site.assets.push({path:extraPath,mime:'image/webp',data:extra.data});
        return validate(site);
      },
    };
  });
  const position=catalogue.findIndex(item=>item.category==='realestate');
  catalogue.splice(position<0?catalogue.length:position,0,...entries);
  templates.unshift(...entries);
}

function propertySite(t,mode,design,id,photo,defaultForm,extra) {
  const luxury=mode==='varenne';
  const development=mode==='terrain';
  const routes={
    catalog:luxury?'residences':development?'units':'search',
    about:'about',purchase:development?'investment':luxury?'purchase':'mortgage',
    contacts:'contacts',request:'request',object:'object',documents:'documents',saved:'saved',
  };
  const labels={
    catalog:luxury?['Residences','Резиденции']:development?['Buildings','Корпуса']:['Listings','Объекты'],
    about:development?['The quarter','Квартал']:['About','О компании'],
    purchase:development?['For investors','Инвесторам']:luxury?['Purchase terms','Условия покупки']:['Mortgage','Ипотека'],
    contacts:['Sales offices','Офисы продаж'],request:luxury?['Private viewing','Приватный показ']:development?['Find a floor plan','Подобрать планировку']:['Find a property','Подобрать объект'],
    documents:['Documents','Документы'],saved:['Saved properties','Избранное'],
    object:['Property details','Об объекте'],
  };
  const intro={
    catalog:['Refine the selection and open a property.','Уточните параметры и откройте подходящий объект.'],
    about:['Explore the project, the team and the evidence behind their work.','Познакомьтесь с проектом, командой и подтверждёнными результатами.'],
    purchase:['Review estimated costs and compare purchase options.','Оцените расходы и сравните варианты покупки.'],
    contacts:['Find an office and arrange a visit.','Выберите офис и договоритесь о визите.'],
    request:['Leave your contact details so we can confirm the next step.','Оставьте контакты, чтобы менеджер мог согласовать следующий шаг.'],
    documents:['Review public project documents and dated updates.','Посмотрите документы проекта и датированные обновления.'],
    saved:['Review and compare the properties saved on this device.','Посмотрите и сравните объекты, сохранённые на этом устройстве.'],
    object:['Review the plan, terms and location.','Посмотрите планировку, условия и расположение.'],
  };
  const link=(title,href)=>({label:t(...title),href});
  const art={...photo,alt:t('Illustrative property photography','Иллюстративное изображение недвижимости')};
  const page=(slug,title,description,sections)=>({slug,title,description,sections});
  const hero=(view,title,copy,extra={})=>['hero',{variant,props:{
    heading:t(...title),subheading:t(...copy),image:undefined,eyebrow:undefined,primaryCta:undefined,secondaryCta:undefined,
    propertyMode:mode,propertyView:view,propertyRoutes:routes,...extra,
  }}];
  const fields=(key,en,ru,type='text',localized=false)=>({key,type,label:t(en,ru),localized,required:key==='title'});
  const title=fields('title','Title','Название','text',true);
  const body=fields('summary','Description','Описание','richtext',true);
  const published=(slug,data)=>({id:slug,slug,draft:false,data});
  const collection=(id,en,ru,fields,items=[])=>({id,label:t(en,ru),kind:'generic',fields,items});
  const properties=collection('property-listings','Properties','Объекты',[
    title,body,fields('district','District or building','Район или корпус','text',true),
    fields('group','District or building key','Ключ района или корпуса'),fields('deal','Deal: sale / rent / new','Сделка: sale / rent / new'),
    fields('area','Area, m²','Площадь, м²','number'),fields('rooms','Rooms','Комнаты','number'),
    fields('price','Price in RUB (monthly for rent)','Цена в ₽ (за месяц при аренде)','number'),
    fields('floor','Floor / storeys','Этаж / этажность','number'),fields('year','Completion year','Год сдачи','number'),
    fields('quarter','Quarter, e.g. Q4','Квартал, например Q4'), fields('status','Status: listed / reserved / sold','Статус: listed / reserved / sold'),
    fields('photo','Gallery cover','Обложка галереи','image'),fields('gallery2','Gallery photo 2','Фото галереи 2','image'),
    fields('gallery3','Gallery photo 3','Фото галереи 3','image'),fields('floorplan','Floor plan','Планировка','image'),
    fields('positionX','Map position X, %','Позиция по X, %','number'),fields('positionY','Map position Y, %','Позиция по Y, %','number'),
    fields('verifiedAt','Last verification','Дата проверки','date'),fields('verification','Verification scope','Что проверили','text',true),
    fields('noFee','No commission','Без комиссии','boolean'),
  ],design.units.map(([slug,en,ru,group,placeEn,placeRu,kind,deal,area,rooms,price,floor,year,quarter,status,positionX,positionY])=>
    published(slug,{title:t(en,ru),summary:t('Example listing. Replace the illustration and specifications with verified property information.','Демонстрационный объект. Замените иллюстрацию и характеристики проверенными данными.'),
      group,district:t(placeEn,placeRu),deal,area,rooms,price,floor,year,quarter,status,photo:extra&&slug==='river-7'?{...extra,alt:t('Illustrative bedroom photography','Иллюстративное фото спальни')}:art,positionX,positionY,
      ...(mode==='metrica'&&deal==='sale'?{noFee:true,verifiedAt:'2026-11-01',verification:t('Demo: identity of the listing source and the advertised price.','Демо: источник объявления и указанная цена.')}:{})})));
  const offices=collection('property-offices','Sales offices','Офисы продаж',[
    title,body,fields('address','Address','Адрес','text',true),fields('hours','Opening hours','Часы работы','text',true),
    fields('phone','Phone','Телефон'),fields('map','Directions URL','Ссылка на маршрут','url'),fields('messenger','Messenger URL','Ссылка на мессенджер','url'),
  ],[published('main-office',{title:t('Sales office','Офис продаж'),summary:t('Publish your office address, hours and visit instructions here.','Здесь можно разместить адрес, часы работы и условия визита.')})]);
  const documents=collection('property-documents','Public documents','Публичные документы',[
    title,body,fields('date','Published on','Дата публикации','date'),fields('url','Document URL','Ссылка на документ','url'),
  ]);
  const milestones=collection('property-milestones','Construction updates','Ход строительства',[
    title,body,fields('date','Update date','Дата обновления','date'),fields('group','Building key','Ключ корпуса'),
  ],development?[published('building-a-update',{title:t('Building A · construction','Корпус А · строительство'),summary:t('Example construction update.','Демонстрационный отчёт о ходе строительства.'),date:'2026-11-01',group:'a'})]:[]);
  const evidence=collection('property-evidence','Completed projects, milestones and awards','Проекты, показатели и награды',[
    title,body,fields('date','Published on','Дата публикации','date'),fields('url','Evidence URL','Ссылка на источник','url'),
  ]);
  const team=collection('property-team','Team','Команда',[title,body,fields('photo','Portrait','Портрет','image')]);
  const field=(name,en,ru,type='text',required=true,maxLength=120)=>({name,label:t(en,ru),type,required,maxLength});
  const form={...defaultForm(t),id:'property-request',fields:[
    field('name','Name','Имя'),field('email','Email','Почта','email',true,200),
    field('selection','Request and selected property','Запрос и выбранный объект','text',false,240),
    field('consent','I agree to the processing of contact details','Я согласен на обработку контактных данных','checkbox',true,10),
  ],submitLabel:t('Send request','Отправить заявку'),successMessage:t('Request received. Our team will contact you.','Заявка получена. Менеджер свяжется с вами.')};
  const nav=luxury?[
    ['/'+routes.catalog,...labels.catalog],['/architecture','Architecture','Архитектура'],['/location','Location','Локация'],['/about',...labels.about],
  ]:development?['about','catalog','purchase','documents'].map(key=>['/'+routes[key],...labels[key]]):[
    ['/'+routes.catalog+'?deal=sale','Buy','Купить'],['/'+routes.catalog+'?deal=rent','Rent','Снять'],
    ['/'+routes.catalog+'?deal=new','New homes','Новостройки'],['/saved',...labels.saved],
  ];
  const ordinary=(key,extra=[])=>page(routes[key],labels[key],intro[key],[hero(key,labels[key],intro[key]),...extra]);
  const faq=['faq',{variant:'accordion',props:{heading:t('Questions about a purchase','Вопросы о покупке'),intro:undefined,items:[
    {q:t('Is the calculation a confirmed offer?','Это подтверждённое предложение?'),a:t('The result follows the assumptions shown in the calculator. Confirm terms with the seller or lender.','Результат рассчитан по заданным параметрам. Уточните условия у продавца или кредитора.')},
    {q:t('When is a viewing confirmed?','Когда показ считается согласованным?'),a:t('An agent will contact you and confirm the date and meeting place.','Менеджер свяжется с вами и согласует дату и место встречи.')},
  ]}}];
  return {
    id,name:design.name,preset:luxury?'carbon':'paper',adminPreset:'catalog',org:{type:'RealEstateAgent',phone:'',email:''},
    themePatch:{colors:design.colors,fonts:{heading:luxury?'system-serif':development?'humanist':'system-sans',body:'system-sans'},radius:luxury?'none':'sm',container:1440},
    nav,
    header:{variant:'default',attrs:{className:'bd-property-header bd-property-header-'+mode,data:{}},
      props:{logoText:t(design.name),logo:undefined,phone:undefined,cta:link(labels.request,'/'+routes.request)}},
    footer:{variant:'default',props:{text:t('Illustrative real estate website','Демонстрационный сайт недвижимости'),columns:[{
      title:t('Property information','Информация об объектах'),links:['catalog','about','purchase','contacts','documents','saved'].map(key=>link(labels[key],'/'+routes[key])),
    }]}},
    pages:[
      page('',[design.name+' — '+design.title[0],design.name+' — '+design.title[1]],design.description,[hero('home',design.title,design.description,{image:art}),
        ...(development?[hero('proof',['Project evidence','Данные проекта'],['Open the documents, portfolio and building information.','Откройте документы, портфель и сведения по корпусам.'])]:[]),
        hero('featured',['Featured properties','Избранные объекты'],['Explore the current selection.','Откройте доступную подборку.']),
        hero('progress',['Project updates','Обновления проекта'],['Review dated information and public records.','Посмотрите датированные обновления и документы.'])]),
      ordinary('catalog'),ordinary('about'),ordinary('purchase',[faq]),ordinary('contacts'),ordinary('documents'),ordinary('saved'),
      ordinary('object'),
      ...design.units.map(unit=>page('lot-'+unit[0],[unit[1],unit[2]],[unit[1]+'. '+intro.object[0],unit[2]+'. '+intro.object[1]],[
        hero('object',[unit[1],unit[2]],intro.object,{propertyItem:unit[0]}),
      ])),
      ...(luxury?[
        page('architecture',['Architecture','Архитектура'],['Architecture and project credits.','Архитектура резиденций и авторы проекта.'],[hero('architecture',['Architecture','Архитектура'],design.description,{image:art})]),
        page('location',['Location','Локация'],['Location and visitor directions.','Расположение резиденций и маршрут для посетителей.'],[hero('location',['Location','Локация'],intro.contacts)]),
      ]:[]),
      ordinary('request',[['contact',{variant:'split',props:{heading:t('Your contact details','Контакты для связи'),intro:undefined,form:'property-request'}}]]),
      page('privacy',['Privacy','Конфиденциальность'],['Contact data processing information.','Информация об обработке контактных данных.'],[hero('privacy',['Privacy','Конфиденциальность'],['Publish your organisation’s contact-data processing notice here.','Разместите здесь политику обработки контактных данных вашей компании.'])]),
    ],
    forms:[form],collections:[properties,offices,documents,milestones,evidence,team],
  };
}

// Editor and demo previews inline photos as data URIs, and one photo sits on many cards of every property section:
// the terrain demo carried 18 copies (10 MB). Ship each photo once per page and expand the references in the page.
// Exports keep plain paths, so they are unchanged (and the renderer itself stays as the Next.js export copies it).
const PAGE_MEDIA=new WeakMap();
const MEDIA_EXPAND='(function(root){var c=root.querySelector("[data-re-config]"),e=root.querySelector("[data-re-media]"),'+
  'w=window.__reMedia||(window.__reMedia=[]),at=+e.getAttribute("data-re-media");'+
  'JSON.parse(e.textContent).forEach(function(v,i){w[at+i]=v});'+
  'c.textContent=c.textContent.replace(/"bd-media:(\\d+)"/g,function(_,i){return JSON.stringify(w[+i])});})(document.currentScript.parentNode);';
function shareMedia(node,ctx,h,raw) {
  const kids=node&&node.c;
  const at=Array.isArray(kids)?kids.findIndex(k=>k&&k.t==='script'&&k.a&&'data-re-config' in k.a):-1;
  const text=at<0?'':kids[at].c?.[0]?.raw;
  if(typeof text!=='string'||!text.includes('"data:'))return node;
  const media=PAGE_MEDIA.get(ctx)||[];PAGE_MEDIA.set(ctx,media);
  const first=media.length;let used=false;
  const json=JSON.stringify(JSON.parse(text),(key,value)=>{
    if(key!=='src'||typeof value!=='string'||!value.startsWith('data:')||value.length<2048)return value;
    used=true;const found=media.indexOf(value);return 'bd-media:'+(found<0?media.push(value)-1:found);
  }).replace(/</g,'\\u003c');
  if(!used)return node;
  kids[at]=h('script',kids[at].a,raw(json));
  kids.splice(at+1,0,h('script',{type:'application/json','data-re-media':String(first)},raw(JSON.stringify(media.slice(first)).replace(/</g,'\\u003c'))),
    h('script',null,raw(MEDIA_EXPAND)));
  return node;
}
