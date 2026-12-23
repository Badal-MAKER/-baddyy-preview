import type { B2BSpec, B2BSection } from '../types';

// --- Переиспользуемые секции (home + внутренние страницы) ---

const servicesSec: B2BSection = {
  kind: 'services',
  eyebrow: ['PRODUCTION LINES', 'ПРОИЗВОДСТВЕННЫЕ ЛИНИИ'],
  heading: ['Machining, welding, finishing — one purchase order', 'Обработка, сварка, отделка — один заказ'],
  intro: [
    'Three process lines, one contract, one quality system. Send a drawing — receive a finished part.',
    'Три производственные линии, один договор, одна система качества. Пришлите чертёж — получите готовую деталь.',
  ],
  selectLabel: ['Get quote', 'Рассчитать'],
  rows: [
    {
      icon: '⚙️',
      title: ['CNC machining', 'CNC-обработка'],
      summary: [
        '3–5-axis milling and turning of aluminum, stainless steel and titanium. Tolerances down to ±0.01 mm with a full CMM report.',
        'Фрезерная и токарная обработка алюминия, нержавеющей стали и титана на 3–5-осевых станках. Допуски до ±0,01 мм с полным протоколом КИМ.',
      ],
      tags: ['5-axis|±0.01 mm|CMM report', '5 осей|±0,01 мм|Протокол КИМ'],
      price: 250000,
    },
    {
      icon: '🔥',
      title: ['Welding & fabrication', 'Сварка и металлоконструкции'],
      summary: [
        'MIG/TIG welding of frames and structures to EN 1090 EXC3. Welding jigs and gauges built in-house.',
        'Сварка MIG/TIG рам и конструкций по EN 1090 EXC3. Сварочные кондукторы и калибры изготавливаем сами.',
      ],
      tags: ['EN 1090 EXC3|ISO 3834|MIG/TIG', 'EN 1090 EXC3|ISO 3834|MIG/TIG'],
      price: 180000,
    },
    {
      icon: '🎨',
      title: ['Coating & assembly', 'Окраска и сборка'],
      summary: [
        'Powder coating, e-coat and zinc lines with final assembly, torque-controlled fastening and export packaging.',
        'Линии порошковой окраски, катафореза и цинкования с финальной сборкой, контролем момента затяжки и экспортной упаковкой.',
      ],
      tags: ['Powder|e-coat|zinc', 'Порошок|катафорез|цинк'],
      price: 140000,
    },
  ],
};

const specsSec: B2BSection = {
  kind: 'specs',
  eyebrow: ['TECHNICAL DATA', 'ТЕХНИЧЕСКИЕ ДАННЫЕ'],
  heading: ['Plant capabilities', 'Возможности производства'],
  intro: [
    'Numbers verified during customer audits — not marketing ranges.',
    'Цифры, проверенные аудитами заказчиков, — не маркетинговые вилки.',
  ],
  rows: [
    {
      title: ['Machining envelope', 'Обрабатываемый габарит'],
      value: ['3,000 × 1,500 mm', '3 000 × 1 500 мм'],
      note: ['Travel X × Y, Z 800 mm', 'Ход по X × Y, по Z — 800 мм'],
    },
    {
      title: ['Axes', 'Оси'],
      value: ['3–5 axis', '3–5 осей'],
      note: ['Simultaneous 5-axis milling', 'Одновременная 5-осевая фрезеровка'],
    },
    {
      title: ['Weld certification', 'Сварочная сертификация'],
      value: ['ISO 3834 · EN 1090', 'ISO 3834 · EN 1090'],
      note: ['EXC3 execution class', 'Класс исполнения EXC3'],
    },
    {
      title: ['Coating', 'Покрытие'],
      value: ['Powder · e-coat · zinc', 'Порошок · катафорез · цинк'],
      note: ['In-house lines, salt-spray tested', 'Собственные линии, тест солевого тумана'],
    },
    {
      title: ['Assembly', 'Сборка'],
      value: ['Cell + line', 'Ячейка + линия'],
      note: ['Torque-controlled stations', 'Станции с контролем момента'],
    },
  ],
  certs: [
    ['ISO 9001', 'ISO 9001'],
    ['IATF 16949', 'IATF 16949'],
    ['ISO 14001', 'ISO 14001'],
    ['EN 1090 EXC3', 'EN 1090 EXC3'],
  ],
};

const stepsSec: B2BSection = {
  kind: 'steps',
  eyebrow: ['PROCESS', 'ПРОЦЕСС'],
  heading: ['From drawing to delivery', 'От чертежа до поставки'],
  intro: [
    'A fixed four-step route with written confirmation at every stage.',
    'Фиксированный маршрут из четырёх шагов с письменным подтверждением каждого этапа.',
  ],
  rows: [
    {
      title: ['Upload drawings', 'Загрузите чертежи'],
      summary: [
        'STEP, X_T or PDF with tolerances and batch size. NDA signed on request.',
        'STEP, X_T или PDF с допусками и размером партии. NDA — по запросу.',
      ],
    },
    {
      title: ['DFM review', 'DFM-разбор'],
      summary: [
        'Engineers flag cost drivers and over-tight tolerances within 48 hours.',
        'Инженеры за 48 часов укажут драйверы стоимости и избыточные допуски.',
      ],
    },
    {
      title: ['Pilot batch', 'Опытная партия'],
      summary: [
        'First articles with a full dimensional report before serial release.',
        'Первые образцы с полным протоколом размеров до запуска серии.',
      ],
    },
    {
      title: ['Serial production', 'Серийное производство'],
      summary: [
        'Reserved capacity, 97% on-time delivery, kanban or call-off schedules.',
        'Зарезервированные мощности, 97% поставок в срок, канбан или графики call-off.',
      ],
    },
  ],
};

// --- Секции страниц ---

const qualitySpecsSec: B2BSection = {
  kind: 'specs',
  eyebrow: ['METROLOGY', 'МЕТРОЛОГИЯ'],
  heading: ['Inspection you can audit', 'Контроль, который можно аудировать'],
  intro: [
    'Fixed gauges, SPC on critical features and a climate-controlled CMM lab open to customer audits.',
    'Приёмные калибры, SPC по критичным параметрам и климат-лаборатория КИМ, открытая для аудитов заказчиков.',
  ],
  rows: [
    {
      title: ['CMM machines', 'Машины КИМ'],
      value: ['6 × Zeiss CONTURA', '6 × Zeiss CONTURA'],
      note: ['Climate-controlled lab, ±0.001 mm repeatability', 'Климат-лаборатория, повторяемость ±0,001 мм'],
    },
    {
      title: ['Gauge R&R', 'Gauge R&R'],
      value: ['< 10%', '< 10%'],
      note: ['On all critical characteristics', 'По всем критичным характеристикам'],
    },
    {
      title: ['Batch traceability', 'Трейсабилити партий'],
      value: ['Full heat & lot', 'Полная трейсабилити плавок и партий'],
      note: ['Material certificates archived for 10 years', 'Сертификаты на материал хранятся 10 лет'],
    },
    {
      title: ['PPAP level', 'Уровень PPAP'],
      value: ['3 by default', '3 по умолчанию'],
      note: ['Level 5 on request', 'Уровень 5 — по запросу'],
    },
    {
      title: ['First article', 'Первый образец'],
      value: ['ISO 2768-m', 'ISO 2768-m'],
      note: ['Full FAIR with ballooned drawing', 'Полный FAIR с разметкой чертежа'],
    },
  ],
  certs: [
    ['ISO 9001:2015', 'ISO 9001:2015'],
    ['IATF 16949', 'IATF 16949'],
    ['ISO 14001', 'ISO 14001'],
    ['EN 1090 EXC3', 'EN 1090 EXC3'],
    ['ISO 3834-2', 'ISO 3834-2'],
    ['ISO 45001', 'ISO 45001'],
  ],
};

const qualityStepsSec: B2BSection = {
  kind: 'steps',
  eyebrow: ['QUALITY GATES', 'КОНТРОЛЬНЫЕ ТОЧКИ'],
  heading: ['Four gates before the truck', 'Четыре точки контроля до отгрузки'],
  intro: [
    'A part that fails any gate never reaches the next operation.',
    'Деталь, не прошедшая любой этап, не попадает в следующую операцию.',
  ],
  rows: [
    {
      title: ['Incoming QC', 'Входной контроль'],
      summary: [
        'Material certificates verified against heats and lots before cutting.',
        'Сертификаты материала сверяются с плавками и партиями до раскроя.',
      ],
    },
    {
      title: ['In-process', 'Операционный контроль'],
      summary: [
        'SPC charts on critical dimensions with hourly operator checks.',
        'Карты SPC по критичным размерам и почасовой самоконтроль операторов.',
      ],
    },
    {
      title: ['Final CMM', 'Финальная КИМ'],
      summary: [
        '100% scan of critical dimensions; the CMM report ships with the batch.',
        '100% обмер критичных размеров; протокол КИМ отгружается вместе с партией.',
      ],
    },
    {
      title: ['Release', 'Отгрузка'],
      summary: [
        'A quality engineer signs the release; documents land in your portal within 24 hours.',
        'Инженер по качеству подписывает отгрузку; документы появляются в портале за 24 часа.',
      ],
    },
  ],
};

const quoteSec: B2BSection = {
  kind: 'quote',
  data: {
    eyebrow: ['CONFIGURATOR', 'КОНФИГУРАТОР'],
    heading: ['Build your estimate', 'Соберите свою смету'],
    intro: [
      'Base price covers setup, machining and standard packaging of a typical aluminum part.',
      'Базовая цена включает наладку, обработку и стандартную упаковку типовой алюминиевой детали.',
    ],
    basePrice: 250000,
    rows: [
      {
        label: ['Process', 'Процесс'],
        options: [
          { label: ['CNC machining · ×1.0', 'Фрезерование · ×1.0'], mult: 1.0 },
          { label: ['CNC turning · ×0.85', 'Токарная обработка · ×0.85'], mult: 0.85 },
          { label: ['Welded assembly · ×1.2', 'Сварной узел · ×1.2'], mult: 1.2 },
        ],
      },
      {
        label: ['Material', 'Материал'],
        options: [
          { label: ['Aluminum 6061 · ×1.0', 'Алюминий 6061 · ×1.0'], mult: 1.0 },
          { label: ['Stainless 304 · ×1.15', 'Нержавейка 304 · ×1.15'], mult: 1.15 },
          { label: ['Titanium · ×1.6', 'Титан · ×1.6'], mult: 1.6 },
        ],
      },
      {
        label: ['Tolerance', 'Допуск'],
        options: [
          { label: ['ISO 2768-m · ×1.0', 'ISO 2768-m · ×1.0'], mult: 1.0 },
          { label: ['ISO 2768-f · ×1.25', 'ISO 2768-f · ×1.25'], mult: 1.25 },
          { label: ['±0.01 mm · ×1.5', '±0,01 мм · ×1.5'], mult: 1.5 },
        ],
      },
    ],
    volumeLabel: ['Batch size', 'Размер партии'],
    volumeUnit: ['per batch', 'за партию'],
    volumes: [
      { label: ['Prototype · 1 pc', 'Прототип · 1 шт'], mult: 1.0 },
      { label: ['Batch · 100 pcs', 'Партия · 100 шт'], mult: 2.8 },
      { label: ['Serial · 1,000 pcs', 'Серия · 1 000 шт'], mult: 9.5 },
    ],
    estimateLabel: ['Instant estimate', 'Мгновенная смета'],
    cta: ['Send RFQ with this estimate →', 'Отправить RFQ с этой сметой →'],
    note: [
      'Indicative price. Firm quote within 24h after drawings review.',
      'Ориентировочная цена. Твёрдое предложение — за 24 часа после анализа чертежей.',
    ],
  },
};

const contactSpecsSec: B2BSection = {
  kind: 'specs',
  eyebrow: ['RESPONSE STANDARDS', 'СТАНДАРТЫ ОТВЕТА'],
  heading: ['How fast we move', 'Как быстро мы движемся'],
  intro: [
    'Committed response times, measured monthly and shared with every customer.',
    'Обязательные сроки ответа — измеряем ежемесячно и показываем каждому заказчику.',
  ],
  rows: [
    {
      title: ['RFQ response', 'Ответ на запрос'],
      value: ['< 24 hours', '< 24 часов'],
      note: ['Every working day, across time zones', 'Каждый рабочий день, во всех часовых поясах'],
    },
    {
      title: ['NDA', 'NDA'],
      value: ['Standard template available', 'Стандартный шаблон'],
      note: ['Yours or ours — signed the same day', 'Ваш или наш — подписываем в тот же день'],
    },
    {
      title: ['Languages', 'Языки'],
      value: ['EN · 中文 · Bahasa', 'EN · 中文 · Bahasa'],
      note: ['Engineers speak them, not translators', 'Их говорят инженеры, а не переводчики'],
    },
    {
      title: ['Plant tours', 'Экскурсии по заводу'],
      value: ['Booked weekly', 'По записи еженедельно'],
      note: ['Safety briefing and PPE provided', 'Инструктаж и СИЗ предоставляются'],
    },
  ],
  certs: [
    ['ISO 9001', 'ISO 9001'],
    ['IATF 16949', 'IATF 16949'],
    ['ISO 14001', 'ISO 14001'],
    ['EN 1090 EXC3', 'EN 1090 EXC3'],
  ],
};

// --- Спецификация ---

export const spec: B2BSpec = {
  id: 'b2b-forgeline',
  name: ['FORGELINE', 'FORGELINE'],
  description: [
    'FORGELINE produces custom parts and welded assemblies from your drawings: 5-axis CNC machining, MIG/TIG welding, powder coating and assembly, from prototype to serial runs.',
    'FORGELINE производит детали и сварные узлы по чертежам заказчика: 5-осевая обработка на станках с ЧПУ, сварка MIG/TIG, порошковая окраска и сборка — от прототипа до серий.',
  ],
  palette: {
    background: '#16181D',
    surface: '#1F232B',
    text: '#F2F4F8',
    primary: '#FF6B1A',
    onPrimary: '#16181D',
    accent: '#FFC53D',
    muted: '#9AA1AD',
  },
  dark: true,
  heroVisual: 'plant',
  brandShort: 'FORGELINE',
  nav: [
    { label: ['Capabilities', 'Возможности'], href: '/capabilities' },
    { label: ['Quality', 'Качество'], href: '/quality' },
    { label: ['Quote', 'Расчёт'], href: '/quote' },
  ],
  navCta: ['Get instant quote', 'Рассчитать мгновенно'],
  hero: {
    pill: [
      'ISO 9001 & IATF 16949 plant • 3 plants, 2 countries',
      'Заводы ISO 9001 и IATF 16949 • 3 площадки, 2 страны',
    ],
    h1a: ['We machine what others ', 'Мы производим то, что другие '],
    h1b: ['call impossible', 'считают невозможным'],
    sub: [
      'Five-axis CNC machining, certified welding and powder coating under one roof. From a single prototype to 10,000-part serial runs for aerospace, automotive and energy — with DFM feedback in 48 hours.',
      'Пятиосевая обработка на станках с ЧПУ, сертифицированная сварка и порошковая окраска под одной крышей. От единичного прототипа до серий до 10 000 деталей для аэрокосмической, автомобильной и энергетической отраслей — с DFM-разбором за 48 часов.',
    ],
    ctaPrimary: ['Configure and price in 60 seconds', 'Сконфигурировать и рассчитать за 60 секунд'],
    ctaPrimaryHref: '/quote',
    ctaSecondary: ['Download capability deck', 'Скачать презентацию возможностей'],
    ctaSecondaryHref: '/capabilities',
    metrics: [
      { value: ['0.01mm', '0,01 мм'], label: ['CMM tolerance', 'допуск КИМ'] },
      { value: ['97%', '97%'], label: ['on-time delivery', 'поставок в срок'] },
      { value: ['48h', '48 ч'], label: ['DFM feedback', 'обратная связь DFM'] },
    ],
    kpi: {
      caption: ['CURRENT PLANT LOAD', 'ТЕКУЩАЯ ЗАГРУЗКА ПРОИЗВОДСТВА'],
      value: ['Line 4 · 88% OEE', 'Линия 4 · OEE 88%'],
      tag: ['Slots open Q1', 'Слоты на 1-й квартал'],
    },
  },
  trust: {
    label: ['Supplying OEMs in:', 'Поставляем OEM в отраслях:'],
    logos: [
      ['AERONAUTIX', 'AERONAUTIX'],
      ['VOLT MOTORS', 'VOLT MOTORS'],
      ['NORDWIND ENERGY', 'NORDWIND ENERGY'],
      ['HELIX MEDICAL', 'HELIX MEDICAL'],
      ['TERRAHEAVY MACHINES', 'TERRAHEAVY MACHINES'],
    ],
  },
  home: [servicesSec, specsSec, stepsSec],
  pages: {
    capabilities: {
      eyebrow: ['CAPABILITIES', 'ВОЗМОЖНОСТИ'],
      title: ['Every process under one roof', 'Все процессы под одной крышей'],
      sub: [
        'Machining, welding, coating and assembly across 3 certified plants — one contract, one quality system, one delivery schedule for your part.',
        'Обработка, сварка, окраска и сборка на 3 сертифицированных площадках — один договор, одна система качества, одно расписание поставок для вашей детали.',
      ],
      sections: [servicesSec, specsSec, stepsSec],
    },
    quality: {
      eyebrow: ['QUALITY', 'КАЧЕСТВО'],
      title: ['Measured twice. Shipped once.', 'Измерено дважды. Отгружено один раз.'],
      sub: [
        'Metrology is a production process here, not a department. Every batch ships with dimensional evidence.',
        'Метрология у нас — производственный процесс, а не отдел. Каждая партия отгружается с размерными подтверждениями.',
      ],
      sections: [qualitySpecsSec, qualityStepsSec],
    },
    quote: {
      eyebrow: ['INSTANT QUOTE', 'МГНОВЕННЫЙ РАСЧЁТ'],
      title: ['Price your part before your coffee cools', 'Рассчитайте деталь, пока остыл кофе'],
      sub: [
        'Three selectors and a batch-size switch give an honest range in seconds. A firm quote follows drawings review within 24 hours.',
        'Три параметра и переключатель размера партии дают честную вилку за секунды. Твёрдое предложение — после разбора чертежей за 24 часа.',
      ],
      sections: [quoteSec, stepsSec],
    },
    contact: {
      eyebrow: ['CONTACT', 'КОНТАКТЫ'],
      title: ['Talk to an engineer, not a call center', 'Говорите с инженером, а не колл-центром'],
      sub: [
        'Your RFQ goes straight to the manufacturing engineer who will run your part — no ticket queues, no scripts.',
        'Ваш запрос сразу попадает к производственному инженеру, который будет вести деталь, — без тикетов и скриптов.',
      ],
      sections: [contactSpecsSec, stepsSec],
    },
  },
  cta: {
    heading: [
      'Send drawings today, get DFM feedback within 48 hours',
      'Пришлите чертежи сегодня — получите DFM-разбор за 48 часов',
    ],
    text: [
      'Attach STEP files or describe the part — an engineer replies with questions and a price range.',
      'Прикрепите STEP-файлы или опишите деталь — инженер ответит с вопросами и вилкой цены.',
    ],
    namePlaceholder: ['Your name', 'Ваше имя'],
    contactPlaceholder: ['Work email', 'Рабочий email'],
    summaryPlaceholder: ['Part or estimate from the configurator', 'Деталь или расчёт из конфигуратора'],
    submit: ['Send request', 'Отправить запрос'],
    sending: ['Sending…', 'Отправляем…'],
    success: ['✅ Received. An engineer replies within 24 hours.', '✅ Принято. Инженер ответит в течение 24 часов.'],
    error: ['Failed to send. Please try again.', 'Не получилось отправить. Попробуйте ещё раз.'],
  },
  footer: ['FORGELINE Manufacturing · All rights reserved.', 'FORGELINE Manufacturing · Все права защищены.'],
};
