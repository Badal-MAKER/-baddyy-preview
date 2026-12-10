// Контент-спека шаблона AURA STUDIO (агентство услуг).
// Все строки — пары [en, ru]. Числа-цены в рублях: английский интерфейс показывает USD по фиксированному курсу RATE (см. runtime.ts).

export const AURA_ID = 'aura-studio';
export const AURA_FORM_ID = 'brief';

/** USD за 1 RUB для английской витрины (статичный курс, округление до 10 USD). */
export const AURA_RATE = 1 / 92;

export interface AuraSpec {
  name: [string, string];
  description: [string, string];
  nav: { label: [string, string]; href: string }[];
  navCta: [string, string];
  drawer: [string, string][];
  hero: {
    pill: [string, string];
    h1a: [string, string];
    h1b: [string, string];
    sub: [string, string];
    ctaPrimary: [string, string];
    ctaSecondary: [string, string];
    metrics: { value: [string, string]; label: [string, string] }[];
    kpiCaption: [string, string];
    kpiValue: [string, string];
    kpiTag: [string, string];
  };
  trust: { label: [string, string]; logos: [string, string][] };
  services: {
    eyebrow: [string, string];
    heading: [string, string];
    intro: [string, string];
    selectLabel: [string, string];
  };
  cases: {
    eyebrow: [string, string];
    heading: [string, string];
    filterAll: [string, string];
    filterWeb: [string, string];
    filterBrand: [string, string];
  };
  calc: {
    eyebrow: [string, string];
    heading: [string, string];
    intro: [string, string];
    paceLabel: [string, string];
    estimateLabel: [string, string];
    timelineLabel: [string, string];
    roiIntro: [string, string];
    roiText: [string, string];
    minModulesNote: [string, string];
    cta: [string, string];
  };
  studio: {
    eyebrow: [string, string];
    heading: [string, string];
    intro: [string, string];
  };
  brief: {
    heading: [string, string];
    text: [string, string];
    namePlaceholder: [string, string];
    contactPlaceholder: [string, string];
    summaryPlaceholder: [string, string];
    submit: [string, string];
    sending: [string, string];
    success: [string, string];
    error: [string, string];
  };
  footer: { note: [string, string] };
  mediaAlts: Record<string, { alt: [string, string]; caption: [string, string] }>;
}

export const spec: AuraSpec = {
  name: ['AURA STUDIO', 'AURA STUDIO'],
  description: [
    'Full-cycle digital agency: flagship websites, branding and performance marketing with an interactive estimate calculator.',
    'Digital-агентство полного цикла: флагманские сайты, брендинг и перформанс-маркетинг с интерактивным калькулятором сметы.',
  ],
  nav: [
    { label: ['Services', 'Услуги'], href: '#services' },
    { label: ['Case studies', 'Кейсы с ROI'], href: '#cases' },
    { label: ['Calculator', 'Калькулятор'], href: '#calculator' },
    { label: ['Team', 'Команда'], href: '#studio' },
  ],
  navCta: ['Discuss a project →', 'Обсудить проект →'],
  drawer: [
    ['Agency services', 'Услуги агентства'],
    ['Cases with metrics', 'Кейсы с метриками'],
    ['Estimate calculator', 'Калькулятор сметы'],
    ['Team and atmosphere', 'Команда и атмосфера'],
  ],
  hero: {
    pill: ['Full-cycle digital agency • Launch in 14 days', 'Digital-агентство полного цикла • Запуск за 14 дней'],
    h1a: ['We turn brand ambition into ', 'Превращаем амбиции брендов в '],
    h1b: ['multiples of sales growth', 'кратный рост продаж'],
    sub: [
      'We build websites converting up to 11.4%, product packaging and performance marketing that pays back from the first month.',
      'Создаём сайты с конверсией до 11.4%, упаковку продукта и перформанс-маркетинг, который окупается с первого месяца работы.',
    ],
    ctaPrimary: ['Calculate cost and ROI', 'Рассчитать стоимость и ROI'],
    ctaSecondary: ['See case studies ↗', 'Смотреть кейсы ↗'],
    metrics: [
      { value: ['+310%', '+310%'], label: ['Average lead growth', 'Средний рост заявок'] },
      { value: ['4.8x', '4.8x'], label: ['Average ROMI return', 'Средний возврат ROMI'] },
      { value: ['14 days', '14 дней'], label: ['From idea to launch', 'От идеи до запуска'] },
    ],
    kpiCaption: ['CLIENT RESULT IN 60 DAYS', 'РЕЗУЛЬТАТ КЛИЕНТА ЗА 60 ДНЕЙ'],
    kpiValue: ['+$4.2M net revenue', '+4.2 млн ₽ чистой выручки'],
    kpiTag: ['ROMI 480% ↑', 'ROMI 480% ↑'],
  },
  trust: {
    label: ['Trusted by market leaders:', 'Нам доверяют лидеры рынка:'],
    logos: [
      ['FINTECH.IO', 'FINTECH.IO'],
      ['NORDIC HEALTH', 'NORDIC HEALTH'],
      ['VELO DELIVERY', 'VELO DELIVERY'],
      ['AERO HOME', 'AERO HOME'],
      ['SOLAR PAY', 'SOLAR PAY'],
    ],
  },
  services: {
    eyebrow: ['Service ecosystem', 'Экосистема услуг'],
    heading: ['Everything to launch and scale your business in one window', 'Всё для запуска и масштабирования вашего бизнеса в одном окне'],
    intro: [
      'We don’t sell “design” or “clicks” — we engineer the product, packaging and traffic mix around target profit.',
      'Не продаём «просто дизайн» или «клики» — проектируем связку продукта, упаковки и трафика под целевую прибыль.',
    ],
    selectLabel: ['Select →', 'Выбрать →'],
  },
  cases: {
    eyebrow: ['Selected cases 2026', 'Избранные кейсы 2026'],
    heading: ['Projects that brought clients measurable revenue', 'Проекты, которые принесли клиентам измеримую выручку'],
    filterAll: ['All projects', 'Все проекты'],
    filterWeb: ['Websites and web', 'Сайты и Web'],
    filterBrand: ['Branding and growth', 'Брендинг и рост'],
  },
  calc: {
    eyebrow: ['Smart estimate calculator', 'Умный калькулятор сметы'],
    heading: ['Build your launch scope for your goal', 'Соберите состав запуска под вашу задачу'],
    intro: [
      'Pick the modules you need and choose the pace — the system instantly calculates the budget and payback forecast.',
      'Отметьте нужные модули и выберите темп — система мгновенно рассчитает бюджет и прогноз окупаемости.',
    ],
    paceLabel: ['Launch pace:', 'Темп запуска:'],
    estimateLabel: ['Preliminary estimate', 'Предварительная оценка'],
    timelineLabel: ['Timeline:', 'Срок реализации:'],
    roiIntro: ['Payback forecast:', 'Прогноз окупаемости:'],
    roiText: [
      'at an average check of {check}, the project fully pays back with the first {n} {clients}.',
      'при среднем чеке от {check} проект полностью окупается с первых {n} {clients}.',
    ],
    minModulesNote: ['Choose at least one module — we added the AI chatbot as a starting point.',
      'Выберите хотя бы один модуль — мы добавили ИИ-чатбота как отправную точку.'],
    cta: ['Lock this estimate in a request →', 'Зафиксировать расчёт в заявке →'],
  },
  studio: {
    eyebrow: ['People and approach', 'Люди и подход'],
    heading: ['A senior team — no handoffs to juniors', 'С вами работает старшая команда без «передач на стажёров»'],
    intro: [
      'Every project is led by an art director, a product marketer and a development team lead, each with 7+ years of experience.',
      'Каждый проект ведут арт-директор, продуктовый маркетолог и тимлид разработки с опытом от 7 лет.',
    ],
  },
  brief: {
    heading: ['Get a free audit of your website and a growth plan within 24 hours', 'Получите бесплатный разбор вашего сайта и план роста за 24 часа'],
    text: [
      'We will show 5 points where your current site loses leads and prepare a first-screen prototype for your niche.',
      'Покажем 5 точек потери заявок на текущем сайте и подготовим прототип первого экрана под вашу нишу.',
    ],
    namePlaceholder: ['Your name', 'Ваше имя'],
    contactPlaceholder: ['Telegram (@username) or phone', 'Telegram (@username) или телефон'],
    summaryPlaceholder: ['Your task or the calculator total', 'Задача или сумма из калькулятора'],
    submit: ['Get the audit and estimate 🚀', 'Получить разбор и смету 🚀'],
    sending: ['Sending…', 'Отправляем…'],
    success: ['✅ Request received! We will reach out within 15 minutes.', '✅ Заявка принята! Свяжемся в течение 15 минут.'],
    error: ['Failed to send. Please try again.', 'Не получилось отправить. Попробуйте ещё раз.'],
  },
  footer: { note: ['AURA STUDIO • All rights reserved', 'AURA STUDIO • Все права защищены'] },
  mediaAlts: {
    hero: { alt: ['AURA Studio creative agency team', 'Креативная команда агентства AURA Studio'], caption: ['', ''] },
    'case-web': { alt: ['SolarPay case study', 'Кейс SolarPay'], caption: ['', ''] },
    'case-brand': { alt: ['Botanica Lab case study', 'Кейс Botanica Lab'], caption: ['', ''] },
    team: { alt: ['Studio art director', 'Арт-директор студии'], caption: ['Art director and the team in the studio', 'Арт-директор и команда в студии'] },
    process: { alt: ['Strategy session', 'Стратегическая сессия'], caption: ['Strategy session with a client', 'Стратегическая сессия с клиентом'] },
  },
};

export const serviceRows = [
  {
    icon: '🚀',
    title: ['Flagship websites and e-commerce', 'Флагманские сайты и E-commerce'],
    summary: [
      'We craft emotional interfaces on par with world-class design studios, with fast load times and a thought-through funnel.',
      'Проектируем эмоциональные интерфейсы уровня мировых дизайн-студий с высокой скоростью загрузки и продуманной воронкой.',
    ],
    tags: ['UX research|Дизайн-система|iOS/Web responsive', 'UX-исследование|Дизайн-система|Адаптив iOS/Web'],
    price: 120000,
  },
  {
    icon: '💎',
    title: ['Branding and meaning packaging', 'Брендинг и упаковка смыслов'],
    summary: [
      'We create a visual code that sets you apart from competitors and lets you sell at higher prices without discounts.',
      'Создаём визуальный код, который выделяет компанию среди конкурентов и позволяет продавать дороже без скидок.',
    ],
    tags: ['Identity|Tone of voice|Guidelines', 'Айдентика|Tone of Voice|Гайдлайн'],
    price: 95000,
  },
  {
    icon: '📈',
    title: ['Performance marketing and lead gen', 'Перформанс-маркетинг и лидген'],
    summary: [
      'We launch a predictable flow of hot leads from search, social and native integrations with transparent end-to-end analytics.',
      'Запускаем прогнозируемый поток горячих клиентов из поиска, соцсетей и нативных интеграций с прозрачной сквозной аналитикой.',
    ],
    tags: ['360° traffic|End-to-end analytics|A/B tests', 'Трафик 360°|Сквозная аналитика|A/B-тесты'],
    price: 80000,
  },
] as const;

export const caseRows = [
  {
    cat: 'web',
    catLabel: ['SaaS & Fintech', 'SaaS & Fintech'],
    roi: ['Conversion +245%', 'Конверсия +245%'],
    title: ['SolarPay platform redesign: 3.4x registration growth', 'Редизайн платформы SolarPay и рост регистраций в 3.4 раза'],
    summary: [
      'We rebuilt positioning, cut onboarding to two steps and added an interactive pricing calculator.',
      'Пересобрали позиционирование, упростили онбординг до 2 шагов и внедрили интерактивный тарифный калькулятор.',
    ],
    image: 'case-web',
  },
  {
    cat: 'brand',
    catLabel: ['E-commerce & branding', 'E-commerce & Брендинг'],
    roi: ['ROMI 510%', 'ROMI 510%'],
    title: ['Botanica Lab D2C brand: from zero to $110K per month', 'Запуск D2C-бренда Botanica Lab с нуля до 9.8 млн ₽/мес'],
    summary: [
      'We built a bright identity, a mobile store with fast checkout and a series of viral creatives.',
      'Создали яркую айдентику, мобильный интернет-магазин с быстрой оплатой и серию вирусных креативов.',
    ],
    image: 'case-brand',
  },
] as const;

export const calcModules = [
  { icon: '🌐', title: ['Website / landing', 'Сайт / Лендинг'], note: ['Design + build + CRM', 'Дизайн + вёрстка + CRM'], price: 120000 },
  { icon: '🎨', title: ['Branding', 'Брендинг'], note: ['Logo, colors, guidelines', 'Логотип, цвета, гайдлайн'], price: 95000 },
  { icon: '📣', title: ['Traffic and ads', 'Трафик и реклама'], note: ['Leads live in 5 days', 'Запуск лидов за 5 дней'], price: 80000 },
  { icon: '🤖', title: ['AI sales chatbot', 'ИИ-чатбот продаж'], note: ['24/7 qualification', 'Квалификация 24/7'], price: 65000 },
] as const;

export const calcPace = [
  { mult: 1, label: ['Standard (1.0x)', 'Стандарт (1.0x)'], days: ['14–21 days', '14–21 день'] },
  { mult: 1.25, label: ['Turbo sprint (+25%)', 'Турбо-спринт (+25%)'], days: ['7–10 days ⚡', '7–10 дней ⚡'] },
] as const;

/** Средний чек для прогноза окупаемости, RUB. */
export const AURA_AVG_CHECK = 25000;
/** Минимум клиентов в прогнозе окупаемости. */
export const AURA_MIN_CLIENTS = 2;
