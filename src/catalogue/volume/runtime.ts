import { BOUND_VARIANTS, buildTemplate, h, raw, RENDERERS, SECTIONS, type Collection, type CollectionField, type TemplateInfo } from '../../core';
import { createVolumeRenderer } from './render.js';
import { photos } from './photos.js';
import browser from './browser.js?raw';
import leadClient from '../lead-client.js?raw';
import styles from './styles.css.txt?raw';

const id = 'volume-studio';
const pages = [
  ['', 'Book the whole set', 'Забронируйте съёмочную смену', 'Rentable photo and filming spaces for brands and production teams.', 'Павильоны для фото- и видеосъёмок брендов и продакшен-команд.'],
  ['studios', 'Studio availability', 'Доступность павильонов', 'From the menu, filter stages by production type and crew size.', 'Откройте каталог из меню и подберите павильон по типу съёмки и размеру команды.'],
  ['compare', 'Compare stages', 'Сравнение павильонов', 'From the studio catalogue, compare capacity, access and rates.', 'Сравните вместимость, разгрузку и тарифы павильонов из каталога.'],
  ['equipment', 'Equipment', 'Оборудование', 'From the menu, explore lighting, cameras and grip packages.', 'Откройте меню и подберите свет, камеры и съёмочную оснастку.'],
  ['services', 'Production services', 'Услуги для съёмки', 'From the menu, add crew, art or production support.', 'Выберите команду, декорации и поддержку продакшена из меню.'],
  ['calendar', 'Production calendar', 'Календарь съёмок', 'From a studio page, choose a demo date and start time.', 'Со страницы павильона выберите демонстрационную дату и время начала.'],
  ['booking', 'Production booking', 'Конструктор смены', 'From a studio or preset, plan setup, shoot and strike in one timeline.', 'Из карточки или сценария запланируйте монтаж, съёмку и демонтаж на одной шкале.'],
  ['estimate', 'Production estimate', 'Смета съёмки', 'From the planner, review itemised fees and check availability.', 'Из конструктора проверьте расшифровку стоимости и доступность.'],
  ['request', 'Guest request', 'Гостевая заявка', 'From the estimate, submit a demo hold request as a guest.', 'Из сметы отправьте демонстрационную заявку без регистрации.'],
  ['confirmation', 'Request status', 'Статус заявки', 'After submission, follow the request or simulate the next status.', 'После отправки отслеживайте заявку или проверьте следующий статус в демо.'],
  ['account', 'Production account', 'Кабинет продюсера', 'From the footer, open recent requests saved in this browser.', 'Из нижнего меню откройте недавние заявки, сохранённые в браузере.'],
  ['history', 'Request history', 'История заявок', 'From the account, open a previous request or copy its shift.', 'Из кабинета откройте заявку или повторите её параметры.'],
  ['rules', 'Booking rules', 'Правила бронирования', 'From the footer, review timetable, rates and hold rules.', 'Из нижнего меню проверьте правила времени, тарифа и резерва.'],
  ['help', 'Help', 'Помощь', 'From the footer, find answers about requests, access and changes.', 'Из нижнего меню найдите ответы о заявке, доступе и переносе.'],
] as const;

const studios = [
  ['studio-a','Studio A','Павильон A','White cyclorama and overhead lighting grid.','Белая циклорама и подвесная световая ферма.','cyc',4300,7,35,145,'24 × 17 m','24 × 17 м',true],
  ['studio-b','Studio B','Павильон B','Daylight loft with tall industrial windows.','Светлый лофт с высокими промышленными окнами.','daylight',3200,5,24,110,'21 × 14 m','21 × 14 м',false],
  ['studio-c','Studio C','Павильон C','Black-box stage with blackout curtains and acoustic treatment.','Тёмный павильон с затемнением и акустической отделкой.','blackout',2800,6,28,125,'20 × 13 m','20 × 13 м',true],
  ['studio-d','Studio D','Павильон D','Large daylight warehouse with drive-in access.','Большой зал с верхним светом и въездом для транспорта.','daylight',5000,9,55,180,'29 × 16 m','29 × 16 м',true],
] as const;
const equipment = [
  ['light','LED lighting kit','Комплект LED-света','Two fixtures, softboxes and stands.','Два источника, софтбоксы и стойки.',85,2,'light-pro',''],
  ['light-pro','High-output lighting kit','Комплект мощного света','High-output fixtures and diffusion.','Мощные источники и рассеиватели.',135,3,'',''],
  ['camera','Cinema camera kit','Комплект кинокамеры','Cinema body, basic lenses and monitors.','Камера, базовая оптика и мониторы.',245,2,'','cyc,blackout'],
  ['grip','Grip package','Комплект оснастки','C-stands, clamps and sandbags.','С-стойки, зажимы и мешки с песком.',55,5,'',''],
] as const;
const services = [
  ['crew','Lighting technician','Гафер','On-set support to set and adjust studio lighting.','Монтаж и настройка света на площадке.',220],
  ['set','Set preparation','Подготовка декораций','Studio preparation to match your production brief.','Подготовка павильона по вашему брифу.',165],
  ['support','Production assistant','Ассистент продакшена','Help with arrivals, equipment hand-off and wrap.','Помощь с заездом, выдачей техники и завершением смены.',140],
] as const;
const script = leadClient + '\n;(() => {' + browser + '\n})();';

function draft(L: Parameters<Parameters<typeof buildTemplate>[0]>[0]) {
  const field = (key:string, en:string, ru:string, type:CollectionField['type']='text', localized=false): CollectionField => ({key,label:L(en,ru),type,localized,required:false});
  const title=field('title','Name','Название','text',true);
  const summary=field('summary','Description','Описание','richtext',true);
  const number=(key:string,en:string,ru:string)=>field(key,en,ru,'number');
  const collection=(key:string,en:string,ru:string,fields:CollectionField[], items:Collection['items']):Collection=>({id:'volume-'+key,kind:'generic',label:L(en,ru),fields,items});
  const item=(slug:string,data:Collection['items'][number]['data'])=>({id:slug,slug,draft:false,data});
  const photo=(slug:string,en:string,ru:string)=>({src:'/assets/img/volume-'+slug+'.webp',alt:L(en,ru),width:836,height:470});
  const itemPages = [
    ...studios.map(([slug,en,ru,d,r])=>['stage-'+slug,en,ru,d,r] as const),
    ...equipment.map(([slug,en,ru,d,r])=>['gear-'+slug,en,ru,d,r] as const),
    ...services.map(([slug,en,ru,d,r])=>['service-'+slug,en,ru,d,r] as const),
  ];
  return {
    id,name:'VOLUME STUDIO',preset:'paper',noHeader:true,org:{email:'',phone:''},
    // Exports send the hold request to the lead pipeline (src/catalogue/lead-client.js).
    forms:[{id:'volume-request',endpoint:'',notifyEmail:'',submitLabel:{},successMessage:L('Request received.','Заявка получена.'),
      fields:[
        {name:'name',type:'text' as const,label:L('Name','Имя'),required:true,maxLength:120},
        {name:'company',type:'text' as const,label:L('Company','Компания'),required:false,maxLength:120},
        {name:'email',type:'email' as const,label:L('Email','Электронная почта'),required:true,maxLength:160},
        {name:'notes',type:'textarea' as const,label:L('Comment','Комментарий'),required:false,maxLength:600},
        {name:'studio',type:'text' as const,label:L('Studio','Павильон'),required:false,maxLength:160},
        {name:'date',type:'text' as const,label:L('Date','Дата'),required:false,maxLength:40},
        {name:'start',type:'text' as const,label:L('Start time','Начало'),required:false,maxLength:20},
        {name:'estimate',type:'text' as const,label:L('Estimate','Расчёт'),required:false,maxLength:60},
      ]}],
    themePatch:{colors:{background:'#EDF0FF',surface:'#FFFFFF',text:'#13182F',primary:'#243FEA',accent:'#F54055',secondary:'#DCE2FF',muted:'#505B76'}},
    nav:[['/studios','Studios','Павильоны'],['/equipment','Equipment','Оборудование'],['/services','Production services','Услуги для съёмки'],['/booking','Book a studio','Забронировать']] as [string,string,string][],
    pages:[...pages,...itemPages].map(([slug,en,ru,d,r])=>({
      slug,title:[en,ru] as [string,string], description:[d,r] as [string,string],
      sections:[['hero',{variant:id,props:{volumeView:slug,heading:L(en,ru),subheading:L(d,r),
        ...(slug===''?{image:photo('studio-a','White cyclorama stage','Павильон с белой циклорамой'),volumeAction:L('Build a production booking','Собрать съёмочную смену')}:{}),
        ...(slug==='request'?{volumeAction:L('Request a hold','Запросить резерв')}:{}),
      }}]] as ReturnType<Parameters<typeof buildTemplate>[0]>['pages'][number]['sections'],
    })),
    collections:[
      collection('studios','Studios','Павильоны',[title,summary,field('image','Photo','Фото','image'),field('kind','Stage type (cyc, daylight, blackout)','Тип (cyc, daylight, blackout)'),number('area','Area, sq ft','Площадь, кв. фт'),number('height','Height, m','Высота, м'),number('crew','Crew capacity','Лимит команды'),number('rate','Hourly rate, USD','Часовой тариф, USD'),field('dimensions','Floor plan dimensions','Размеры плана','text',true),field('access','Load-in','Разгрузка','text',true),field('included','Included equipment','Включённая техника','text',true)],
        studios.map(([slug,en,ru,d,r,kind,area,height,crew,rate,dims,dimsRu,drive])=>item(slug,{title:L(en,ru),summary:L(d,r),image:photo(slug,en,ru),kind,area,height,crew,rate,dimensions:L(dims,dimsRu),access:drive?L('Drive-in / ground floor','Въезд с уровня земли'):L('Freight lift / book access','Грузовой лифт по записи'),included:L('Basic stands, power and Wi-Fi','Базовые стойки, питание и Wi-Fi')}))),
      collection('gear','Equipment','Оборудование',[title,summary,number('price','Price per unit per shift','Цена за единицу на смену'),number('stock','Demo stock','Демо-остаток'),field('replacement','Replacement slug','Ключ аналога'),field('kinds','Compatible stage types','Совместимые типы павильонов')],
        equipment.map(([slug,en,ru,d,r,price,stock,replacement,kinds])=>item(slug,{title:L(en,ru),summary:L(d,r),price,stock,replacement,kinds}))),
      collection('services','Services','Услуги',[title,summary,number('price','Per shift, USD','За смену, USD')],services.map(([slug,en,ru,d,r,price])=>item(slug,{title:L(en,ru),summary:L(d,r),price}))),
      collection('presets','Production presets','Сценарии съёмки',[title,field('studio','Studio slug','Ключ павильона'),field('gear','Equipment slug','Ключ оборудования'),number('setup','Setup hours','Монтаж, ч'),number('shoot','Shoot hours','Съёмка, ч'),number('strike','Strike hours','Демонтаж, ч')],[
        item('product',{title:L('Product photography','Предметная съёмка'),studio:'studio-a',gear:'light',setup:1,shoot:4,strike:1}),
        item('commercial',{title:L('Commercial shoot','Рекламный ролик'),studio:'studio-c',gear:'camera',setup:2,shoot:6,strike:1}),
        item('fashion',{title:L('Fashion catalogue','Каталог одежды'),studio:'studio-b',gear:'grip',setup:1,shoot:6,strike:1}),
      ]),
      collection('rules','Booking & statuses','Бронирование и статусы',[title,summary,number('minimum','Minimum shift, hours','Минимальная смена, ч'),number('opening','Opening hour','Час открытия'),number('closing','Closing hour','Час закрытия'),number('premiumAfter','Surcharge starts at hour','Час начала доплаты'),number('premium','Surcharge per hour, USD','Часовая доплата, USD'),number('holdHours','Hold validity, hours','Срок резерва, ч'),field('requested','Request label','Статус заявки','text',true),field('held','Hold label','Статус резерва','text',true),field('confirmed','Confirmed label','Статус подтверждения','text',true)],[
        item('standard',{title:L('Standard booking','Стандартное бронирование'),summary:L('A shift covers setup, shooting and strike. Parking and load-in should be coordinated before arrival.','Смена включает монтаж, съёмку и демонтаж. Парковку и разгрузку согласуйте до приезда.'),minimum:4,opening:7,closing:23,premiumAfter:20,premium:55,holdHours:24,requested:L('Request received','Заявка получена'),held:L('Temporary hold','Временный резерв'),confirmed:L('Confirmed','Подтверждено')})]),
      collection('blocks','Calendar blocks','Занятые интервалы',[title,field('studio','Studio slug','Ключ павильона'),number('weekday','Weekday (0–6, Sunday = 0)','День недели (0–6, вс = 0)'),field('date','Specific date (YYYY-MM-DD, optional)','Дата (ГГГГ-ММ-ДД, необязательно)'),number('start','Start hour','Час начала'),number('end','End hour','Час окончания')],[
        item('stage-a-saturday',{title:L('Recurring Saturday block','Занято по субботам'),studio:'studio-a',weekday:6,start:12,end:16}),
        item('stage-c-daily',{title:L('Recurring studio block','Ежедневный интервал'),studio:'studio-c',weekday:-1,start:9,end:12}),
      ]),
    ],
  };
}

export function buildVolume(settings?: Parameters<TemplateInfo['build']>[0]) {
  const locale=settings?.locales?.[0]==='ru'?'ru':'en';
  const site=buildTemplate(draft,{...settings,locales:[locale,locale==='ru'?'en':'ru']});
  site.layout.footer=null;
  for(const [slug,data] of Object.entries(photos)) site.assets.push({path:'/assets/img/volume-'+slug+'.webp',mime:'image/webp',data});
  for(const page of site.pages) if(['calendar','booking','estimate','request','confirmation','account','history'].includes(page.slug)) page.noindex=true;
  return site;
}

export function registerVolume() {
  if(SECTIONS.hero.variants.includes(id)) return;
  const original=RENDERERS.hero;
  const render=createVolumeRenderer(h,raw,styles,script);
  RENDERERS.hero=(section,context)=>section.variant===id?render(section,context):original(section,context);
  SECTIONS.hero.variants.splice(1, 0, id);
  SECTIONS.hero.fields.push({key:'volumeAction',label:{en:'Primary action',ru:'Главное действие'},kind:'text',variants:[id]});
  BOUND_VARIANTS.hero=new Set([...(BOUND_VARIANTS.hero??[]),id]);
}

export function addVolumeToNext(files: Map<string,string|Uint8Array>) {
  const path='lib/core/sections/library.ts';
  const library=files.get(path);
  const hook='  if (s.hidden) return null;';
  if(typeof library!=='string'||!library.includes(hook)) throw new Error('Next.js renderer is incompatible with VOLUME STUDIO');
  files.set(path,"import { renderVolume } from './volume.mjs';\n"+library.replace(hook,hook+"\n  if (s.type === 'hero' && s.variant === 'volume-studio') return renderVolume(s, ctx);"));
  files.set('lib/core/sections/volume.mjs',"import { h, raw } from '../render/vnode';\nexport const renderVolume = ("+createVolumeRenderer.toString()+")(h, raw, '', '');\n");
  files.set('lib/core/sections/volume.d.mts',"import type { Section } from '../schema';\nimport type { RenderCtx } from '../render/context';\nimport type { VNode } from '../render/vnode';\nexport function renderVolume(section: Section, context: RenderCtx): VNode;\n");
  files.set('app/globals.css',String(files.get('app/globals.css'))+'\n'+styles);
  files.set('public/site.js',String(files.get('public/site.js'))+'\n;'+script);
}
