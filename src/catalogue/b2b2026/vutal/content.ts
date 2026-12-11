// Контент-пак b2b-vutal: торговый дом физических сырьевых товаров. Тексты оригинальные, цифры — демонстрационные.
// EN — основной язык, RU — перевод. Фото — 6 слотов (vutal-photos.js), ключи в spec.photos.
import type { B2BSpec, B2BSection } from '../types';

const EXTRA_CSS = `
.b2b-mock-photo{aspect-ratio:16/11;background:var(--b2b-surface)}
.b2b-mock-photo img{display:block;width:100%;height:100%;object-fit:cover}
.b2b-service-photo{margin:-26px -26px 18px;aspect-ratio:16/9;overflow:hidden;border-radius:var(--r) var(--r) 0 0;background:color-mix(in srgb,var(--b2b-text) 8%,var(--b2b-surface))}
.b2b-service-photo img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.b2b-service:hover .b2b-service-photo img{transform:scale(1.04)}
.b2b-case-photo{margin:-30px -30px 20px;aspect-ratio:16/8;overflow:hidden;background:color-mix(in srgb,var(--b2b-text) 8%,var(--b2b-surface))}
.b2b-case-photo img{display:block;width:100%;height:100%;object-fit:cover}
@media (prefers-reduced-motion:reduce){.b2b-service-photo img{transition:none}}
`;

const servicesSec: B2BSection = {
  kind: 'services',
  eyebrow: ['COMMODITIES', 'ТОВАРЫ'],
  heading: ['Physical commodities, delivered', 'Физические сырьевые товары с поставкой'],
  intro: [
    'Five product lines, one counterparty: we buy, finance, ship and deliver — and stand behind quality and quantity at discharge.',
    'Пять товарных линий, один контрагент: мы покупаем, финансируем, перевозим и поставляем — и отвечаем за качество и количество при выгрузке.',
  ],
  selectLabel: ['Request an offer', 'Запросить предложение'],
  rows: [
    {
      icon: '🟡', photo: 'sulphur', price: 0,
      title: ['Sulphur', 'Сера'],
      summary: [
        'Granular and lump sulphur for fertilizer and chemical producers. Independent loading and discharge inspection on every cargo.',
        'Гранулированная и комовая сера для производителей удобрений и химии. Независимая инспекция погрузки и выгрузки на каждой партии.',
      ],
      tags: ['Granular|Lump|Bulk or bagged', 'Гранулы|Комовая|Навалом или в мешках'],
    },
    {
      icon: '⚫', photo: 'terminal', price: 0,
      title: ['Coal and coke', 'Уголь и кокс'],
      summary: [
        'Thermal and metallurgical coal, coke and anthracite from tested mines, shipped from deep-water terminals in Panamax and Capesize parcels.',
        'Энергетический и коксующийся уголь, кокс и антрацит с проверенных шахт, отгрузка с глубоководных терминалов партиями Panamax и Capesize.',
      ],
      tags: ['Thermal|Coking|Panamax / Capesize', 'Энергетический|Коксующийся|Panamax / Capesize'],
    },
    {
      icon: '🟠', photo: 'copper', price: 0,
      title: ['Copper and metals', 'Медь и металлы'],
      summary: [
        'LME-grade copper cathodes and concentrates with strapped, labelled bundles and full mill certificates for every lot.',
        'Катодная медь класса LME и концентраты: обвязанные маркированные пакеты и полный комплект заводских сертификатов на каждый лот.',
      ],
      tags: ['Cathodes|Concentrate|Mill certificates', 'Катоды|Концентрат|Сертификаты завода'],
    },
    {
      icon: '🛢️', photo: 'tanks', price: 0,
      title: ['Fuels and oils', 'Топливо и масла'],
      summary: [
        'Refined products and base oils from storage terminals with road, rail and barge loading, quality-tested before every release.',
        'Нефтепродукты и базовые масла с терминалов хранения: загрузка автоцистерн, вагонов и барж, проверка качества перед каждой отгрузкой.',
      ],
      tags: ['Refined products|Base oils|Terminal storage', 'Нефтепродукты|Базовые масла|Терминальное хранение'],
    },
    {
      icon: '🫘', photo: 'cocoa', price: 0,
      title: ['Cocoa and soft commodities', 'Какао и мягкие товары'],
      summary: [
        'Beans, butter and powder in 60 kg jute sacks, warehoused under controlled humidity and shipped in containers with traceable origin.',
        'Бобы, масло и порошок какао в джутовых мешках по 60 кг: хранение с контролем влажности, контейнерная отгрузка с прослеживаемым происхождением.',
      ],
      tags: ['Beans|Butter|Powder', 'Бобы|Масло|Порошок'],
    },
  ],
};

const casesSec: B2BSection = {
  kind: 'cases',
  eyebrow: ['RECENT SHIPMENTS', 'ПОСЛЕДНИЕ ОТГРУЗКИ'],
  heading: ['Cargoes we moved this quarter', 'Грузы, которые мы доставили в этом квартале'],
  intro: [
    'Sample deal summaries (demo content). Replace them with your own references in the editor.',
    'Примеры сделок (демонстрационные данные). Замените их своими референсами в редакторе.',
  ],
  filterAll: ['All', 'Все'],
  filters: [
    { key: 'bulk', label: ['Dry bulk', 'Сухие грузы'] },
    { key: 'metals', label: ['Metals', 'Металлы'] },
    { key: 'liquids', label: ['Liquids', 'Наливные'] },
    { key: 'softs', label: ['Softs', 'Мягкие товары'] },
  ],
  rows: [
    {
      cat: 'bulk', photo: 'port',
      catLabel: ['Dry bulk', 'Сухие грузы'], metric: ['55,000 t · 1 vessel', '55 000 т · 1 судно'],
      title: ['Thermal coal, Kalimantan → South Asia', 'Энергетический уголь, Калимантан → Южная Азия'],
      summary: ['Panamax parcel loaded in 4 days with weather-window planning and independent draft survey.', 'Партия Panamax погружена за 4 дня с планированием по погодным окнам и независимым драфт-сюрвеем.'],
    },
    {
      cat: 'bulk', photo: 'sulphur',
      catLabel: ['Dry bulk', 'Сухие грузы'], metric: ['30,000 t · 2 ports', '30 000 т · 2 порта'],
      title: ['Granulated sulphur to a fertilizer plant', 'Гранулированная сера для завода удобрений'],
      summary: ['Covered storage at origin, dust-controlled loading, quality certificate issued at discharge.', 'Закрытое хранение в порту отправления, погрузка с контролем пыли, сертификат качества при выгрузке.'],
    },
    {
      cat: 'metals', photo: 'copper',
      catLabel: ['Metals', 'Металлы'], metric: ['2,400 t · 96 FEU', '2 400 т · 96 FEU'],
      title: ['Copper cathodes, warehouse to warehouse', 'Катодная медь «от склада до склада»'],
      summary: ['Bundles strapped and labelled by lot; mill certificates and weight lists delivered with the bill of lading.', 'Пакеты обвязаны и маркированы по лотам; сертификаты завода и весовые листы — вместе с коносаментом.'],
    },
    {
      cat: 'liquids', photo: 'tanks',
      catLabel: ['Liquids', 'Наливные'], metric: ['18,000 m³ · 3 grades', '18 000 м³ · 3 марки'],
      title: ['Refined products through a storage terminal', 'Нефтепродукты через терминал хранения'],
      summary: ['Three grades segregated in tank, released against independent quality tests and nomination.', 'Три марки раздельно в резервуарах, отгрузка по результатам независимых испытаний и номинации.'],
    },
    {
      cat: 'softs', photo: 'cocoa',
      catLabel: ['Softs', 'Мягкие товары'], metric: ['1,200 t · 60 kg sacks', '1 200 т · мешки по 60 кг'],
      title: ['Cocoa beans and powder, container programme', 'Какао-бобы и порошок, контейнерная программа'],
      summary: ['Humidity-controlled warehousing with pallet-level traceability from farm gate to destination.', 'Склад с контролем влажности и паллетной прослеживаемостью от фермы до пункта назначения.'],
    },
    {
      cat: 'bulk', photo: 'terminal',
      catLabel: ['Dry bulk', 'Сухие грузы'], metric: ['75,000 t · Capesize', '75 000 т · Capesize'],
      title: ['Coking coal from a deep-water terminal', 'Коксующийся уголь с глубоководного терминала'],
      summary: ['Conveyor loading at 3,000 t/h with blended lots matched to the mill specification.', 'Погрузка конвейерами 3 000 т/ч, смешанные лоты подобраны под спецификацию комбината.'],
    },
  ],
};

const stepsSec: B2BSection = {
  kind: 'steps',
  eyebrow: ['HOW A DEAL WORKS', 'КАК ПРОХОДИТ СДЕЛКА'],
  heading: ['From inquiry to discharge in four steps', 'От запроса до выгрузки в четыре шага'],
  intro: [
    'A fixed path with a named trader, an operations lead and a documents officer on every deal.',
    'Фиксированный путь: на каждой сделке — трейдер, операционный менеджер и специалист по документам.',
  ],
  rows: [
    { title: ['Specify', 'Спецификация'], summary: ['You send product, volume, delivery basis and laycan. We confirm availability and an indicative price within one business day.', 'Вы присылаете товар, объём, базис поставки и ляйкан. В течение рабочего дня подтверждаем наличие и ориентировочную цену.'] },
    { title: ['Contract and finance', 'Контракт и финансирование'], summary: ['Sales contract, KYC and sanctions screening, payment terms and, where needed, a letter of credit or trade finance line.', 'Контракт, KYC и санкционная проверка, условия оплаты и, при необходимости, аккредитив или торговое финансирование.'] },
    { title: ['Load and ship', 'Погрузка и перевозка'], summary: ['Independent inspector at load port, vessel or container booking, insurance and live status updates to your team.', 'Независимый инспектор в порту погрузки, фрахт судна или контейнера, страхование и актуальные статусы для вашей команды.'] },
    { title: ['Discharge and close', 'Выгрузка и закрытие'], summary: ['Quality and quantity confirmed at discharge, documents released against payment, claims handled by one counterparty.', 'Качество и количество подтверждаются при выгрузке, документы передаются против оплаты, претензии решает один контрагент.'] },
  ],
};

const specsSec: B2BSection = {
  kind: 'specs',
  eyebrow: ['TRADE TERMS', 'УСЛОВИЯ ПОСТАВКИ'],
  heading: ['Typical terms by product line', 'Типовые условия по товарным линиям'],
  intro: [
    'Indicative terms for planning. Final specification and price are fixed in the contract.',
    'Ориентировочные условия для планирования. Итоговая спецификация и цена фиксируются в контракте.',
  ],
  rows: [
    { title: ['Sulphur', 'Сера'], value: ['10,000–60,000 t', '10 000–60 000 т'], note: ['FOB / CFR · purity ≥ 99.9%', 'FOB / CFR · чистота ≥ 99,9%'] },
    { title: ['Coal and coke', 'Уголь и кокс'], value: ['25,000–150,000 t', '25 000–150 000 т'], note: ['FOB / CIF · ash and CV by ISO', 'FOB / CIF · зольность и теплота по ISO'] },
    { title: ['Copper cathodes', 'Катодная медь'], value: ['100–5,000 t', '100–5 000 т'], note: ['CIF / DAP · Grade A, LME-registered', 'CIF / DAP · Grade A, регистрация LME'] },
    { title: ['Fuels and oils', 'Топливо и масла'], value: ['1,000–40,000 m³', '1 000–40 000 м³'], note: ['FCA / DAP · independent quality tests', 'FCA / DAP · независимые испытания качества'] },
    { title: ['Cocoa', 'Какао'], value: ['20–2,000 t', '20–2 000 т'], note: ['FCA / CIF · 60 kg jute sacks', 'FCA / CIF · джутовые мешки 60 кг'] },
  ],
  certs: [
    ['Independent inspection', 'Независимая инспекция'],
    ['KYC and sanctions screening', 'KYC и санкционная проверка'],
    ['Cargo insurance', 'Страхование груза'],
    ['Incoterms 2020', 'Incoterms 2020'],
  ],
};

const lanesSec: B2BSection = {
  kind: 'lanes',
  eyebrow: ['TRADE LANES', 'ТОРГОВЫЕ МАРШРУТЫ'],
  heading: ['Where our cargoes travel', 'Куда идут наши грузы'],
  intro: [
    'Indicative freight on our core lanes (demo values). Final rates depend on vessel, season and cargo.',
    'Ориентировочный фрахт по основным маршрутам (демонстрационные значения). Итоговая ставка зависит от судна, сезона и груза.',
  ],
  unitLabel: ['/ t', '/ т'],
  stats: [
    { value: ['40+', '40+'], label: ['countries served', 'стран поставки'] },
    { value: ['120+', '120+'], label: ['cargoes per year', 'партий в год'] },
    { value: ['3', '3'], label: ['regional desks', 'региональных деска'] },
  ],
  rows: [
    { from: ['Kalimantan', 'Калимантан'], to: ['Mumbai', 'Мумбаи'], time: ['12–14 days', '12–14 дней'], price: 1850, tag: ['Coal', 'Уголь'] },
    { from: ['Jubail', 'Эль-Джубайль'], to: ['Qingdao', 'Циндао'], time: ['18–21 days', '18–21 день'], price: 2300, tag: ['Sulphur', 'Сера'] },
    { from: ['Callao', 'Кальяо'], to: ['Shanghai', 'Шанхай'], time: ['32–36 days', '32–36 дней'], price: 3400, tag: ['Copper', 'Медь'] },
    { from: ['Rotterdam', 'Роттердам'], to: ['Singapore', 'Сингапур'], time: ['28–31 days', '28–31 день'], price: 2900, tag: ['Fuels', 'Топливо'] },
    { from: ['Abidjan', 'Абиджан'], to: ['Amsterdam', 'Амстердам'], time: ['16–19 days', '16–19 дней'], price: 2650, tag: ['Cocoa', 'Какао'] },
  ],
};

const trackSec: B2BSection = {
  kind: 'track',
  data: {
    eyebrow: ['SHIPMENT STATUS', 'СТАТУС ОТГРУЗКИ'],
    heading: ['Track your cargo', 'Отследите свой груз'],
    intro: [
      'Enter a shipment ID to see the voyage stage. Demo widget: connect it to your own tracking source before launch.',
      'Введите номер отгрузки, чтобы увидеть этап рейса. Демо-виджет: перед запуском подключите его к вашему источнику данных.',
    ],
    placeholder: ['Shipment ID, e.g. VT-24017', 'Номер отгрузки, например VT-24017'],
    cta: ['Check status', 'Проверить статус'],
    invalidNote: ['Enter a valid shipment ID.', 'Введите корректный номер отгрузки.'],
    stages: [['Booked', 'Забронировано'], ['Loading', 'Погрузка'], ['At sea', 'В пути'], ['Arriving', 'Прибытие'], ['Discharged', 'Выгружено']],
    resultPrefix: ['Estimated arrival:', 'Ожидаемое прибытие:'],
  },
};

const insightsSec: B2BSection = {
  kind: 'insights',
  data: {
    eyebrow: ['MARKET VIEW', 'ВЗГЛЯД НА РЫНОК'],
    heading: ['Research from our desks', 'Аналитика наших десков'],
    intro: [
      'Short, practical notes on supply, freight and prices. Leave your work email to receive the full PDF.',
      'Короткие практические обзоры по предложению, фрахту и ценам. Оставьте рабочий email, чтобы получить полный PDF.',
    ],
    gateHeading: ['Get the full report', 'Получите полный отчёт'],
    gateText: ['We will send the PDF to your work email.', 'Мы отправим PDF на ваш рабочий email.'],
    gatePlaceholder: ['Work email', 'Рабочий email'],
    gateCta: ['Send me the PDF', 'Отправить PDF'],
    gateSuccess: ['✅ Sent. Check your inbox.', '✅ Отправлено. Проверьте почту.'],
    rows: [
      { tag: ['Sulphur', 'Сера'], date: ['Dec 2026', 'Дек 2026'], title: ['Sulphur: tight supply meets fertilizer demand', 'Сера: дефицит предложения и спрос со стороны удобрений'], summary: ['Where inventories are building and where they are drawing down into the new year.', 'Где запасы растут, а где расходуются к началу нового года.'], cta: ['Get the report', 'Получить отчёт'] },
      { tag: ['Freight', 'Фрахт'], date: ['Nov 2026', 'Ноя 2026'], title: ['Dry bulk freight: what the winter rates imply', 'Сухогрузный фрахт: что означают зимние ставки'], summary: ['Panamax and Capesize outlook for the coal and minerals trade.', 'Прогноз по Panamax и Capesize для торговли углём и минералами.'], cta: ['Get the report', 'Получить отчёт'] },
      { tag: ['Metals', 'Металлы'], date: ['Oct 2026', 'Окт 2026'], title: ['Copper cathodes: premiums and logistics', 'Катодная медь: премии и логистика'], summary: ['How regional premiums move with warehouse stocks and sailing schedules.', 'Как региональные премии зависят от складских запасов и расписания судов.'], cta: ['Get the report', 'Получить отчёт'] },
    ],
  },
};

const newsSec: B2BSection = {
  kind: 'news',
  data: {
    eyebrow: ['NEWS', 'НОВОСТИ'],
    heading: ['Company news', 'Новости компании'],
    intro: ['Demo entries — replace with your announcements.', 'Демонстрационные записи — замените своими анонсами.'],
    rows: [
      { date: ['10 Dec 2026', '10 дек 2026'], tag: ['Operations', 'Операции'], title: ['New regional desk opens in Singapore', 'Открыт новый региональный деск в Сингапуре'], summary: ['The desk covers dry bulk and fuels for Asia-Pacific customers in local time zones.', 'Деск обслуживает сухие грузы и топливо для клиентов Азиатско-Тихоокеанского региона в их часовых поясах.'] },
      { date: ['28 Nov 2026', '28 ноя 2026'], tag: ['Partnership', 'Партнёрство'], title: ['Multi-year copper cathode supply agreement', 'Многолетнее соглашение о поставках катодной меди'], summary: ['Monthly parcels with fixed quality parameters and shared inspection protocol.', 'Ежемесячные партии с фиксированными параметрами качества и единым протоколом инспекции.'] },
      { date: ['15 Nov 2026', '15 ноя 2026'], tag: ['Compliance', 'Комплаенс'], title: ['Counterparty screening upgraded', 'Усовершенствована проверка контрагентов'], summary: ['Sanctions and beneficial-owner checks now run on every inquiry before an offer is issued.', 'Санкционная проверка и проверка бенефициаров теперь выполняются по каждому запросу до выдачи предложения.'] },
    ],
  },
};

const respSec: B2BSection = {
  kind: 'steps',
  eyebrow: ['PRINCIPLES', 'ПРИНЦИПЫ'],
  heading: ['How we operate', 'Как мы работаем'],
  intro: [
    'Four commitments that apply to every counterparty, every cargo and every office.',
    'Четыре обязательства, которые действуют для каждого контрагента, каждой партии и каждого офиса.',
  ],
  rows: [
    { title: ['Safety first', 'Безопасность прежде всего'], summary: ['We work only with terminals and carriers that meet recognised safety standards and report incidents openly.', 'Мы работаем только с терминалами и перевозчиками, соответствующими признанным стандартам безопасности и открыто сообщающими об инцидентах.'] },
    { title: ['Know your counterparty', 'Знай своего контрагента'], summary: ['Every buyer and supplier passes KYC, sanctions and beneficial-owner screening before the first offer.', 'Каждый покупатель и поставщик проходит KYC, санкционную проверку и проверку бенефициаров до первого предложения.'] },
    { title: ['Environment', 'Окружающая среда'], summary: ['Dust-controlled loading, spill prevention at terminals and route planning that avoids unnecessary steaming.', 'Погрузка с контролем пыли, предотвращение проливов на терминалах и планирование маршрутов без лишних переходов.'] },
    { title: ['Transparent documents', 'Прозрачные документы'], summary: ['Certificates, surveys and bills of lading are shared with the customer as they are issued.', 'Сертификаты, сюрвеи и коносаменты передаются клиенту по мере выпуска.'] },
  ],
};

export const spec: B2BSpec = {
  id: 'b2b-vutal',
  name: ['VUTAL', 'VUTAL'],
  description: [
    'VUTAL is a physical commodities trading house template: sulphur, coal, copper, fuels and cocoa, trade lanes, a shipment tracker and gated market research.',
    'VUTAL — шаблон торгового дома физических сырьевых товаров: сера, уголь, медь, топливо и какао, торговые маршруты, трекер отгрузки и аналитика по email.',
  ],
  palette: {
    background: '#F7F4EE',
    surface: '#FFFFFF',
    text: '#17202B',
    primary: '#0E5A6B',
    accent: '#B8651B',
    muted: '#5C6672',
  },
  heroVisual: 'photo',
  heroPhoto: 'port',
  photos: {
    port: ['Bulk carrier loading at a coal port with quay cranes', 'Балкер под погрузкой в угольном порту, портальные краны'],
    sulphur: ['Granular sulphur pile in a covered warehouse', 'Гранулированная сера в закрытом складе'],
    terminal: ['Aerial view of a coal terminal with conveyors and a loaded bulk carrier', 'Угольный терминал сверху: конвейеры и загруженный балкер'],
    copper: ['Strapped copper cathode bundles in a warehouse with a forklift', 'Обвязанные пакеты катодной меди на складе, рядом погрузчик'],
    tanks: ['White storage tanks and a loading gantry at a fuel terminal', 'Белые резервуары и эстакада налива на топливном терминале'],
    cocoa: ['Jute sacks of cocoa beans on pallets in a warehouse', 'Джутовые мешки с какао-бобами на паллетах на складе'],
  },
  extraCss: EXTRA_CSS,
  brandShort: 'VUTAL',
  nav: [
    { label: ['Commodities', 'Товары'], href: '/commodities' },
    { label: ['Trade lanes', 'Маршруты'], href: '/trade-lanes' },
    { label: ['Responsibility', 'Ответственность'], href: '/responsibility' },
    { label: ['Insights', 'Аналитика'], href: '/insights' },
    { label: ['Contact', 'Контакты'], href: '/contact' },
  ],
  navCta: ['Request an offer', 'Запросить предложение'],
  hero: {
    pill: ['Physical commodities · 40+ countries', 'Физические сырьевые товары · 40+ стран'],
    h1a: ['Commodities that move ', 'Сырьё, которое идёт '],
    h1b: ['the world forward', 'в нужный порт'],
    sub: [
      'Sulphur, coal, copper, fuels and cocoa — sourced, financed, shipped and delivered by one counterparty, with independent inspection on every cargo.',
      'Сера, уголь, медь, топливо и какао: закупка, финансирование, перевозка и поставка у одного контрагента, с независимой инспекцией каждой партии.',
    ],
    ctaPrimary: ['Request an offer', 'Запросить предложение'],
    ctaPrimaryHref: '/contact',
    ctaSecondary: ['See commodities', 'Смотреть товары'],
    ctaSecondaryHref: '/commodities',
    metrics: [
      { value: ['40+', '40+'], label: ['countries served', 'стран поставки'] },
      { value: ['5', '5'], label: ['product lines', 'товарных линий'] },
      { value: ['24 h', '24 ч'], label: ['to a first offer', 'до первого предложения'] },
    ],
    kpi: {
      caption: ['Live cargo', 'Груз в пути'],
      value: ['55,000 t', '55 000 т'],
      tag: ['On schedule', 'По графику'],
    },
  },
  trust: {
    label: ['Trusted by producers and industrial buyers:', 'Нам доверяют производители и промышленные покупатели:'],
    logos: [
      ['NORTHGATE FERTILIZERS', 'NORTHGATE FERTILIZERS'],
      ['AURELIA STEEL', 'AURELIA STEEL'],
      ['BLUEHARBOR POWER', 'BLUEHARBOR POWER'],
      ['KESTREL REFINING', 'KESTREL REFINING'],
      ['MERIDIAN CHOCOLATE', 'MERIDIAN CHOCOLATE'],
    ],
  },
  home: [servicesSec, casesSec, stepsSec],
  pages: {
    commodities: {
      eyebrow: ['COMMODITIES', 'ТОВАРЫ'],
      title: ['Five product lines, one counterparty', 'Пять товарных линий, один контрагент'],
      sub: [
        'From bulk minerals to soft commodities — physical supply with inspection, insurance and documents handled for you.',
        'От навалочных минералов до мягких товаров: физическая поставка с инспекцией, страхованием и документами «под ключ».',
      ],
      sections: [servicesSec, specsSec],
    },
    'trade-lanes': {
      eyebrow: ['TRADE LANES', 'МАРШРУТЫ'],
      title: ['Routes that connect origin to market', 'Маршруты от источника до рынка'],
      sub: [
        'Regular lanes, planned laycans and live shipment status for your logistics team.',
        'Регулярные маршруты, планирование ляйканов и актуальный статус отгрузки для вашей логистики.',
      ],
      sections: [lanesSec, trackSec],
    },
    responsibility: {
      eyebrow: ['RESPONSIBILITY', 'ОТВЕТСТВЕННОСТЬ'],
      title: ['Safe, compliant and transparent', 'Безопасно, законно и прозрачно'],
      sub: [
        'Trading physical cargo means managing real risks. This is how we manage them.',
        'Торговля физическими грузами — это управление реальными рисками. Так мы ими управляем.',
      ],
      sections: [respSec, specsSec],
    },
    insights: {
      eyebrow: ['INSIGHTS', 'АНАЛИТИКА'],
      title: ['Market research and company news', 'Обзоры рынка и новости компании'],
      sub: [
        'What our desks see in supply, freight and prices — and what is new at Vutal.',
        'Что наши дески видят в предложении, фрахте и ценах — и что нового в Vutal.',
      ],
      sections: [insightsSec, newsSec],
    },
    contact: {
      eyebrow: ['CONTACT', 'КОНТАКТЫ'],
      title: ['Tell us what you need to buy or sell', 'Расскажите, что вам нужно купить или продать'],
      sub: [
        'Send product, volume, delivery basis and timing. A trader replies within one business day.',
        'Укажите товар, объём, базис поставки и сроки. Трейдер ответит в течение рабочего дня.',
      ],
      sections: [stepsSec],
    },
  },
  cta: {
    heading: ['Send your inquiry — get an offer within a day', 'Отправьте запрос — получите предложение за сутки'],
    text: [
      'Product, volume, delivery basis, laycan. A trader replies with availability and an indicative price.',
      'Товар, объём, базис поставки, ляйкан. Трейдер ответит с наличием и ориентировочной ценой.',
    ],
    namePlaceholder: ['Your name', 'Ваше имя'],
    contactPlaceholder: ['Work email or phone', 'Рабочий email или телефон'],
    summaryPlaceholder: ['Product, volume, delivery basis', 'Товар, объём, базис поставки'],
    submit: ['Send inquiry', 'Отправить запрос'],
    sending: ['Sending…', 'Отправляем…'],
    success: ['✅ Received. A trader replies within one business day.', '✅ Принято. Трейдер ответит в течение рабочего дня.'],
    error: ['Failed to send. Please try again.', 'Не получилось отправить. Попробуйте ещё раз.'],
  },
  footer: ['VUTAL Commodities · All rights reserved.', 'VUTAL Commodities · Все права защищены.'],
};
