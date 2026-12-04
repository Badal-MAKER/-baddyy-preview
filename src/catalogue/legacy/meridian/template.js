import {networkMap, annualBrief, interimBrief} from './documents.js';
import {port} from './port.js';
import {makeMeridianHero, meridianCSS} from './hero.js';

const id = 'b2b-meridian-commodities';
const variant = 'meridian';
const brand = 'MERIDIAN COMMODITIES';
const photo = '/assets/img/meridian-port.webp';
const mapPath = '/assets/img/meridian-offices.webp';
const annualPath = '/assets/docs/meridian-annual-example.pdf';
const interimPath = '/assets/docs/meridian-interim-example.pdf';
const headline = ['Moving the materials the world depends on.', 'Поставляем сырьё, от которого зависит промышленность.'];
const description = ['Physical commodities, shipping and storage across global trade routes.',
  'Торговля физическим сырьём, фрахт и хранение на международных маршрутах.'];

export function registerMeridian(core) {
  const {b5:catalogue, bx:templates, S:sections, bn:renderers, bX:h, cd:raw, bL:build, bJ:validate, bN:defaultForm} = core;
  if (catalogue.some(template => template.id === id)) return;
  const hero = makeMeridianHero(h, raw, meridianCSS);
  const previousHero = renderers.hero;
  renderers.hero = (section, ctx) => section.variant === variant ? hero(section, ctx) : previousHero(section, ctx);
  sections.hero.variants.push(variant);
  const previousHeader = renderers.header;
  renderers.header = (section, ctx) => {
    const header = previousHeader(section, ctx);
    return section.attrs.className?.split(/\s+/).includes('meridian-masthead')
      ? [h('style', null, raw(meridianCSS)), header] : header;
  };
  const template = {
    id, category:'b2b', name:{en:brand,ru:brand},
    description:{en:description[0],ru:description[1]},
    build(settings) {
      const site = build(t => draft(t, defaultForm), settings);
      site.assets.push(
        {path:photo,mime:'image/webp',data:port.data},
        {path:mapPath,mime:'image/webp',data:networkMap},
        {path:annualPath,mime:'application/pdf',data:annualBrief},
        {path:interimPath,mime:'application/pdf',data:interimBrief},
      );
      return validate(site);
    },
  };
  catalogue.splice(catalogue.findIndex(entry => entry.category === 'b2b'), 0, template);
  templates.unshift(template);
}

function draft(t, defaultForm) {
  const markets = [
    ['oil-fuels','Oil and refined products','Нефть и нефтепродукты',
      'Discuss crude grades, blending requirements and delivery windows. Include the destination and requested Incoterms.',
      'Укажите сорт нефти, требования к смешению, окно поставки, пункт назначения и условия Incoterms.'],
    ['metals-minerals','Metals and minerals','Металлы и минералы',
      'Set out the assay, moisture limits and inspection requirements for concentrates or refined metals.',
      'Укажите содержание металла, допустимую влажность и требования к инспекции концентратов или рафинированных металлов.'],
    ['gas-power','Gas and power','Газ и электроэнергия',
      'Describe the LNG or gas delivery point, contract tenor and seasonal volume profile.',
      'Укажите пункт поставки газа или СПГ, срок контракта и сезонный график объёмов.'],
    ['renewables','Renewables and hydrogen','ВИЭ и водород',
      'Outline the technology, project stage and offtake requirements for renewable power or hydrogen derivatives.',
      'Опишите технологию, стадию проекта и требования к закупке электроэнергии ВИЭ или производных водорода.'],
    ['carbon','Carbon markets','Углеродные рынки',
      'Specify eligible standards, vintage, registry and requirements for retiring credits.',
      'Укажите допустимые стандарты, год выпуска, реестр и требования к погашению углеродных единиц.'],
  ];
  const logistics = [
    ['shipping','Shipping and chartering','Морские перевозки и фрахт',
      'Provide loading and discharge ports, parcel size, laycan and vessel constraints.',
      'Укажите порты погрузки и выгрузки, массу партии, окно подачи судна и ограничения по тоннажу.'],
    ['storage','Storage and blending','Хранение и смешение',
      'Provide product grade, storage period, throughputs and the inspection protocol.',
      'Укажите марку продукта, срок хранения, пропускную способность и порядок инспекции.'],
  ];
  const operations = [
    ['responsible-sourcing','Responsible sourcing','Ответственные закупки',
      'Describe how suppliers are screened, how origin is documented and who owns corrective actions.',
      'Опишите проверку поставщиков, подтверждение происхождения и порядок устранения нарушений.'],
    ['compliance','Compliance and conduct','Комплаенс и этика',
      'Publish the code of conduct, counterparty screening policy and a verified reporting channel.',
      'Разместите кодекс поведения, правила проверки контрагентов и проверенный канал для сообщений.'],
    ['safety-climate','Safety and climate','Безопасность и климат',
      'Explain safety governance, environmental priorities and reporting boundaries for your own operations.',
      'Опишите управление безопасностью, экологические приоритеты и границы отчётности для собственных операций.'],
  ];
  const reports = [
    ['financial-reports','Financial reports','Финансовая отчётность',
      'Use this page to publish approved annual and interim reports with their dates, languages and reporting periods.',
      'Публикуйте утверждённые годовые и промежуточные отчёты с датами, языками и отчётными периодами.'],
    ['funding','Funding and disclosures','Финансирование и раскрытие информации',
      'Publish approved funding information and identify the team responsible for investor enquiries.',
      'Разместите утверждённую информацию о финансировании и укажите команду для обращений инвесторов.'],
  ];
  const business = ['Business','Направления'];
  const network = ['Global network','Глобальная сеть'];
  const responsibility = ['Responsibility','Ответственность'];
  const investors = ['Investors','Инвесторам'];
  const newsroom = ['Newsroom','Пресс-центр'];
  const careers = ['Careers','Карьера'];
  const contact = ['Contact','Контакты'];
  const enquire = ['Discuss a shipment','Обсудить поставку'];
  const example = ['Meridian Commodities is a fictional company used to demonstrate this template.',
    'Meridian Commodities — вымышленная компания для демонстрации шаблона.'];
  const newsItems = [
    ['bulk-storage','2025-03-14','Press release','Пресс-релиз','Meridian expands bulk storage in the North Sea',
      'Meridian расширяет складские мощности в Северном море',
      'Sample announcement showing how to describe a terminal investment, the cargoes it serves and when it opens.',
      'Пример объявления об инвестициях в терминал, видах груза и планируемой дате начала работы.'],
    ['copper-supply','2025-03-11','Market insight','Обзор рынка','What is changing in copper supply',
      'Что меняется в поставках меди',
      'Sample market note on concentrate availability, processing capacity and physical delivery lead times.',
      'Пример обзора доступности концентрата, перерабатывающих мощностей и сроков физических поставок.'],
    ['terminal-day','2025-03-06','Journal','Репортаж','A day at the terminal','День на терминале',
      'Sample operations story following a bulk parcel through arrival, weighing and inspection.',
      'Пример репортажа о приёмке, взвешивании и инспекции партии навалочного груза.'],
  ];
  const cityItems = [
    ['north-sea','Rotterdam','Роттердам','Europe','Европа','Bulk storage and marine logistics.','Хранение навалочных грузов и морская логистика.'],
    ['asia-pacific','Singapore','Сингапур','Asia Pacific','Азиатско-Тихоокеанский регион','Energy and vessel operations.','Энергетика и морские операции.'],
    ['americas','Houston','Хьюстон','Americas','Америка','Refined products and terminal coordination.','Нефтепродукты и координация терминалов.'],
  ];
  const link = (label, href) => ({label:t(...label),href});
  const action = link(enquire, '/contact');
  const hero = (title, intro) => ['hero',{variant:'centered',style:{paddingY:'md'},props:{
    eyebrow:undefined, heading:t(...title), subheading:t(...intro), image:undefined, primaryCta:undefined, secondaryCta:undefined,
  }}];
  const page = (slug,title,intro,sections = [hero(title,intro)]) => ({slug,title,description:intro,sections});
  const detailIntro = row => row.slice(3);
  const detailTitle = row => row.slice(1,3);
  const cards = (title,rows) => ['services',{variant:'list',props:{eyebrow:undefined,heading:t(...title),intro:undefined,
    items:rows.map(row => ({title:t(...detailTitle(row)),text:t(...detailIntro(row)),link:link(['Explore','Подробнее'],'/'+row[0])})),
  }}];
  const actionSection = ['cta',{variant:'card',props:{heading:t(...enquire),cta:action,secondaryCta:undefined}}];
  const fields = [
    ['title','Title','Заголовок','text'],['summary','Summary','Описание','text'],
    ['category','Category','Рубрика','text'],['body','Article','Статья','richtext'],
  ].map(([key,en,ru,type]) => ({key,label:t(en,ru),type,localized:true,required:key==='title'}));
  const archive = (id,label,items) => ({id,kind:'posts',label:t(...label),fields,items});
  const news = archive('news',newsroom,newsItems.map(([slug,date,category,ruCategory,title,ruTitle,summary,ruSummary]) => ({
    id:slug,slug,publishedAt:date+'T12:00:00Z',draft:false,
    data:{category:t(category,ruCategory),title:t(title,ruTitle),summary:t(summary,ruSummary),body:t(...example)},
  })));
  const offices = archive('offices',network,cityItems.map(([slug,en,ru,region,ruRegion,summary,ruSummary]) => ({
    id:slug,slug,draft:false,data:{category:t(region,ruRegion),title:t(en,ru),summary:t(summary,ruSummary),body:t(...example)},
  })));
  const newsList = (heading, home) => ['news',{variant:'list',...(home?{attrs:{className:'meridian-news',data:{}}}:{}),
    style:{paddingY:home?'none':'md'},props:{heading:t(...heading),eyebrow:undefined,intro:undefined,collection:'news',
      limit:home?3:0,allLink:home?link(['View newsroom →','В пресс-центр →'],'/newsroom'):undefined},
  }];
  const search = (collection,label,placeholder) => ['search',{variant:'default',props:{
    collection,heading:t(...label),eyebrow:undefined,intro:undefined,placeholder:t(...placeholder),
    emptyText:t('No results. Try a different term.','Ничего не найдено. Попробуйте другой запрос.'),
  }}];
  const route = ['Quick links','Быстрые ссылки'];
  const reportLinks = ['services',{variant:'list',attrs:{className:'meridian-quick',data:{}},style:{background:'surface',paddingY:'sm',columns:2},props:{
    heading:undefined,eyebrow:undefined,intro:undefined,items:[
      {title:t(...detailTitle(reports[0])),link:link(detailTitle(reports[0]),'/financial-reports')},
      {title:t('Find an office','Найти представительство'),link:link(['Find an office','Найти представительство'],'/network')},
    ],
  }}];
  const reportDownloads = ['services',{variant:'list',props:{heading:t('Sample documents','Примеры документов'),eyebrow:undefined,
    items:[
      {title:t('Annual report template','Пример годового отчёта'),text:t('PDF in English','PDF на английском'),
        link:link(['Open PDF','Открыть PDF'],annualPath)},
      {title:t('Interim report template','Пример промежуточного отчёта'),text:t('PDF in English','PDF на английском'),
        link:link(['Open PDF','Открыть PDF'],interimPath)},
    ],
  }}];
  const detailPages = [...markets,...logistics,...operations,...reports].map(row =>
    page(row[0],detailTitle(row),detailIntro(row),[
      hero(detailTitle(row),detailIntro(row)),
      ...(row[0] === 'financial-reports' ? [reportDownloads] : []),
      actionSection,
    ]));
  const contactIntro = ['Send your commodity or logistics requirements to the relevant team.',
    'Передайте требования к сырью или перевозке профильной команде.'];
  const formFields = [
    ['name','Full name','Имя','text',true,120],['email','Work email','Рабочая почта','email',true,200],
    ['company','Company','Компания','text',true,120],['commodity','Commodity and delivery region','Сырьё и регион поставки','text',true,180],
    ['message','Volume and requirements','Объём и требования','textarea',true,1200],
    ['consent','I agree to the processing of my contact details','Согласен на обработку контактных данных','checkbox',true,10],
  ].map(([name,en,ru,type,required,maxLength]) => ({name,label:t(en,ru),type,required,maxLength}));
  const directories = ['Find an office','Найти представительство'];
  return {
    id,name:brand,preset:'paper',adminPreset:'blog',org:{phone:''},
    themePatch:{colors:{background:'#FFFFFF',surface:'#E8EFF4',text:'#0D213C',muted:'#48596A',
      primary:'#16334F',secondary:'#DDE7EF',accent:'#315875'},fonts:{heading:'system-sans',body:'system-sans'},radius:'sm',container:1440},
    header:{variant:'default',attrs:{className:'meridian-masthead',data:{}},props:{
      logoText:t('MERIDIAN\nCOMMODITIES'),logo:undefined,phone:undefined,cta:link(['Search','Поиск'],'/search'),ctaStyle:'outline',
    }},
    footer:{variant:'minimal',props:{text:t(...example),links:[
      link(contact,'/contact'),link(route,'/business'),link(['Legal','Правовая информация'],'/legal'),
    ]}},
    nav:[['/business',...business],['/network',...network],['/responsibility',...responsibility],
      ['/investors',...investors],['/newsroom',...newsroom],['/careers',...careers]],
    pages:[
      page('',[brand,brand],description,[
        ['hero',{variant,props:{eyebrow:undefined,subheading:undefined,heading:t(...headline),
          primaryCta:link(['Explore our business','Направления бизнеса'],'/business'),secondaryCta:undefined,
          image:{src:photo,alt:t('Bulk carrier moored at an industrial terminal','Балкер у причала промышленного терминала'),width:port.width,height:port.height},
        }}],
        newsList(['News & insights','Новости и аналитика'],true),reportLinks,
        cards(business,[...markets,...logistics]),actionSection,
      ]),
      page('business',business,['Explore commodity trading desks and transport capabilities.','Изучите торговые направления и возможности перевозки.'],[hero(business,description),cards(['Trading desks','Торговые направления'],markets),
        cards(['Logistics','Логистика'],logistics),actionSection]),
      page('network',network,directories,[hero(network,['Explore example trading and logistics locations.','Изучите примеры торговых и логистических представительств.']),
        ['gallery',{variant:'feature',attrs:{className:'meridian-map',data:{}},style:{columns:1,paddingY:'sm'},props:{heading:undefined,intro:undefined,items:[{
          image:{src:mapPath,width:1200,height:520,alt:t('Sample office map showing Rotterdam, Singapore and Houston',
            'Карта демонстрационных представительств в Роттердаме, Сингапуре и Хьюстоне')},
          caption:t('Example locations: Rotterdam, Singapore and Houston','Примеры офисов: Роттердам, Сингапур и Хьюстон'),
        }]}}],
        search('offices',directories,['Search by city or region','Поиск по городу или региону']),actionSection]),
      page('responsibility',responsibility,['Supplier standards, conduct and safe operations.','Требования к поставщикам, этика и безопасность.'],[
        hero(responsibility,['Supplier standards, conduct and safe operations.','Требования к поставщикам, этика и безопасность.']),cards(responsibility,operations),
      ]),
      page('investors',investors,['Financial reporting and funding information.','Финансовая отчётность и информация о финансировании.'],[
        hero(investors,['Financial reporting and funding information.','Финансовая отчётность и информация о финансировании.']),cards(investors,reports),
      ]),
      page('newsroom',newsroom,['Press releases and market analysis.','Пресс-релизы и рыночная аналитика.'],[
        hero(newsroom,['Press releases and market analysis.','Пресс-релизы и рыночная аналитика.']),newsList(['Latest publications','Последние публикации'],false),
      ]),
      page('search',['Search publications','Поиск публикаций'],['Find press releases and analysis.','Найдите пресс-релизы и аналитические материалы.'],[
        hero(['Search publications','Поиск публикаций'],['Find press releases and analysis.','Найдите пресс-релизы и аналитические материалы.']),
        search('news',['Search by keyword','Поиск по ключевым словам'],['Search by topic','Искать по теме']),reportLinks,
      ]),
      page('careers',careers,['Explore teams across trading, operations and finance.','Узнайте о командах трейдинга, операций и финансов.'],[
        hero(careers,['Explore teams across trading, operations and finance.','Узнайте о командах трейдинга, операций и финансов.']),
        cards(['Career paths','Направления карьеры'],[
          ['business','Trading','Трейдинг','Explore the trading desks.','Изучите торговые направления.'],
          ['network','Operations','Операции','Explore where terminal teams operate.','Изучите географию работы терминалов.'],
          ['contact','Early careers','Начало карьеры','Ask about graduate opportunities.','Уточните возможности для выпускников.'],
        ]),
      ]),
      page('contact',contact,contactIntro,[hero(contact,contactIntro),['contact',{variant:'split',props:{
        heading:t(...enquire),intro:undefined,form:'request',
      }}]]),
      page('legal',['Legal information','Правовая информация'],example),
      ...detailPages,
    ],
    forms:[{...defaultForm(t),id:'request',fields:formFields,submitLabel:t('Send enquiry','Отправить запрос'),
      successMessage:t('Enquiry received.','Запрос получен.')}],
    collections:[news,offices],
  };
}
