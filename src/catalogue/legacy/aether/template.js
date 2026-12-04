import { mapData } from './map.js';
import { aetherCSS } from './styles.js';
import { runAether } from './browser.js';
import { makeAetherRenderer } from './render.js';

const variant = 'aether';
const mapPath = '/assets/img/aether-network.webp';
const browserScript = '('+runAether.toString()+')();';

export function registerAether(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,bL:build,bJ:validate,bN:defaultForm,cd:raw} = core;
  const exists = catalogue.find(template=>template.id==='b2b-aether-supply-chain');
  if(exists) return exists;
  const render = makeAetherRenderer(h,raw,aetherCSS,browserScript);
  for(const type of ['header','hero','footer']) {
    const fallback=renderers[type];
    renderers[type]=(section,context)=>section.variant===variant?render(section,context):fallback(section,context);
    sections[type].variants.push(variant);
  }
  const fields = [
    ['accentText','Акцент заголовка','Headline accent',35],['ports','Портов','Ports',16],
    ['markets','Рынков','Markets',16],['capacity','Рост пропускной способности','Capacity change',16],
    ['fleet','Судов в пути','Vessels in transit',16],['delayed','С задержкой','Delayed vessels',16],
  ];
  sections.hero.fields.push(...fields.map(([key,ru,en,max])=>({key,label:{ru,en},kind:'text',variants:[variant],max})));
  const template = {
    id:'b2b-aether-supply-chain',category:'b2b',
    name:{en:'AETHER Supply Chain Platform',ru:'AETHER · Платформа поставок'},
    description:{en:'Global freight workspace with a live RFQ calculator, route map, fleet and warehouse status.',ru:'Платформа глобальной логистики с калькулятором, заявкой на расчёт, картой маршрутов, статусом флота и складов.'},
    build(settings) {
      const site=build(t=>draft(t,template,defaultForm),settings);
      site.assets.push({path:mapPath,mime:'image/webp',data:mapData});
      return validate(site);
    },
  };
  templates.unshift(template);
  catalogue.unshift(template);
  return template;
}

function draft(t,template,defaultForm) {
  const labels = {
    network:['Global Network','Глобальная сеть'],ocean:['Ocean Freight','Морской фрахт'],
    air:['Air Cargo','Авиагруз'],warehousing:['Warehousing','Склады'],compliance:['Compliance','Комплаенс'],
    track:['Track Order','Отслеживание'],request:['Request Quote','Запросить расчёт'],
  };
  const destinations=[
    ['network',['Map ocean gateways and review sample routing options.','Изучите портовые направления и примеры маршрутов.'],[
      ['Europe gateway','Европейский узел','Rotterdam and Hamburg · entry points for EU shipments.','Роттердам и Гамбург · точки входа в ЕС.'],
      ['Asia Pacific corridor','Маршруты АТР','Shanghai, Busan and Singapore · consolidation and ocean departures.','Шанхай, Пусан и Сингапур · консолидация и морские отправления.'],
      ['Americas network','Сеть в Америке','Los Angeles and New York · connections to inland destinations.','Лос-Анджелес и Нью-Йорк · связь с внутренними направлениями.']]],
    ['ocean',['Plan a container movement from port to port.','Спланируйте контейнерную перевозку между портами.'],[
      ['Full container','Полный контейнер','Estimate the number of TEUs and confirm cargo dimensions.','Укажите число TEU и размеры груза.'],
      ['Consolidated freight','Сборные грузы','Provide volume and weight for consolidation.','Укажите объём и массу для консолидации.'],
      ['Transit estimates','Оценка транзита','Compare estimates based on route and target lead time.','Сравните оценки по маршруту и сроку.']]],
    ['air',['Specify time-sensitive loads for airport-to-airport routing.','Передайте параметры срочных грузов для подбора авиамаршрута.'],[
      ['General cargo','Генеральные грузы','Provide origin, destination and chargeable weight for a quote.','Укажите отправление, назначение и тарифицируемый вес.'],
      ['Priority shipment','Приоритетные грузы','Share the delivery window and handoff requirements.','Укажите окно доставки и условия передачи.']]],
    ['warehousing',['Plan inbound slots and storage by region.','Планируйте окна приёмки и хранение по регионам.'],[
      ['Asia Pacific','АТР','89% illustrative utilization.','89% демонстрационной загрузки.'],
      ['Europe','Европа','96% illustrative utilization.','96% демонстрационной загрузки.'],
      ['Americas','Америка','91% illustrative utilization.','91% демонстрационной загрузки.']]],
    ['compliance',['Prepare shipment documents and check carrier requirements before booking.','Подготовьте документы и проверьте требования перевозчика до бронирования.'],[
      ['Commercial invoice','Коммерческий инвойс','Confirm the buyer, seller and goods details with your broker.','Уточните данные сторон и товара у брокера.'],
      ['Bill of lading','Коносамент','Check that ports, parties and cargo descriptions match the booking.','Сверьте порты, стороны и описание груза с бронированием.'],
      ['Carrier verification','Проверка перевозчика','Replace demo badges with your verified certifications.','Замените демонстрационные значки подтверждёнными сертификатами.']]],
    ['track',['Sample milestone timeline for shipment SG-4182.','Демонстрационная история поставки SG-4182.'],[
      ['Booking confirmed','Бронирование подтверждено','Shanghai · 06:45 UTC.','Шанхай · 06:45 UTC.'],
      ['Cleared for departure','Выпуск разрешён','Customs clearance recorded · 08:16 UTC.','Таможенное оформление · 08:16 UTC.'],
      ['Berth confirmed','Причал подтверждён','Rotterdam · 08:42 UTC.','Роттердам · 08:42 UTC.']]],
  ];
  const description=[template.description.en,template.description.ru];
  const page=(slug,title,desc,sections)=>({slug,title,description:desc,sections});
  const hero=(heading,intro)=>['hero',{variant:'centered',props:{heading:t(...heading),subheading:t(...intro),image:undefined,eyebrow:undefined,primaryCta:undefined,secondaryCta:undefined}}];
  const link=(label,href)=>({label:t(...label),href});
  const quote=link(labels.request,'/request');
  const contactLabel=['Send enquiry','Отправить запрос'];
  const formLabel=['Request a shipment quote','Запросить расчёт поставки'];
  const formIntro=['Share the route and contact information. Freight shown in the calculator is illustrative.','Оставьте маршрут и контактные данные. Калькулятор показывает ориентировочные демо-значения.'];
  const fields=[
    {name:'selection',label:t('Shipment details','Параметры поставки'),type:'text',required:false,maxLength:240},
    {name:'name',label:t('Name','Имя'),type:'text',required:true,maxLength:120},
    {name:'email',label:t('Work email','Рабочая почта'),type:'email',required:true,maxLength:200},
    {name:'message',label:t('Cargo or document requirements','Требования к грузу или документам'),type:'textarea',required:false,maxLength:1000},
    {name:'consent',label:t('I consent to the processing of my contact details','Согласен на обработку контактных данных'),type:'checkbox',required:true,maxLength:10},
  ];
  const form={...defaultForm(t),id:'request',fields,submitLabel:t(...contactLabel),successMessage:t('Enquiry received.','Запрос принят.')};
  return {
    id:template.id,name:template.name.en,preset:'carbon',adminPreset:'landing',org:{phone:''},
    themePatch:{colors:{background:'#090D16',surface:'#101824',text:'#F3F7FB',muted:'#A8B9C9',primary:'#5EE9B8',secondary:'#2D6C5D',accent:'#10B981'},container:1320},
    header:{variant,props:{logoText:t('AETHER'),cta:undefined}},
    footer:{variant,props:{text:t('Trusted by Industry Leaders','Доверие лидеров отрасли')}},
    nav:Object.keys(labels).slice(0,5).map(key=>['/'+key,...labels[key]]),
    pages:[
      page('',[template.name.en,template.name.ru],description,[['hero',{variant,props:{
        eyebrow:t('GLOBAL FREIGHT & INDUSTRIAL SUPPLY','ГРУЗОПЕРЕВОЗКИ И ПОСТАВКИ'),
        heading:t('Supply chains,','Цепочки поставок —'),accentText:t('in sync.','в унисон.'),
        subheading:t('Plan with precision. Quote, book and track shipments with partners you can verify.','Точно планируйте, бронируйте и отслеживайте поставки с проверяемыми партнёрами.'),
        primaryCta:quote,ports:t('184'),markets:t('62'),capacity:t('+8%'),fleet:t('240'),delayed:t('03'),
        image:{src:mapPath,alt:t('Map of example global shipping routes','Карта демонстрационных маршрутов поставок'),width:840,height:320},
      }}]]),
      ...destinations.map(([slug,desc,details])=>page(slug,labels[slug],desc,[
        hero(labels[slug],desc),['services',{variant:'cards',props:{heading:t(...labels[slug]),items:details.map(([en,ru,enText,ruText])=>({title:t(en,ru),text:t(enText,ruText),icon:'check'}))}}],
        ['cta',{variant:'card',props:{heading:t(...formLabel),cta:quote}}],
      ])),
      page('request',labels.request,formIntro,[hero(formLabel,formIntro),['contact',{variant:'split',props:{heading:t(...contactLabel),intro:t(...formIntro),form:'request'}}]]),
    ],
    forms:[form],
  };
}
