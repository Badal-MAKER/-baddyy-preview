// Контент-пак b2b-nova-flow: платформа автоматизации workflows для среднего бизнеса.
// Все строки — пары [en, ru]. Цены в RUB. Строго по контракту B2BSpec (types.ts).
import type { B2BSpec, B2BSection, B2BCaseRow } from '../types';

// --- Общие блоки (переиспользуются на home и внутренних страницах) ---

const calcSection: B2BSection = {
  kind: 'calc',
  eyebrow: ['ROI LAB', 'ROI-ЛАБОРАТОРИЯ'],
  heading: ['ROI lab: build your automation scope', 'ROI-лаборатория: соберите объём автоматизации'],
  intro: [
    'Toggle the modules you need and see the estimate, timeline, and payback instantly. Prices are fixed — no surprises in the invoice.',
    'Отметьте нужные модули и сразу увидьте смету, сроки и окупаемость. Цены фиксированные — без сюрпризов в счёте.',
  ],
  paceLabel: ['Implementation pace:', 'Темп внедрения:'],
  estimateLabel: ['Your estimate', 'Ваша смета'],
  timelineLabel: ['Timeline:', 'Сроки:'],
  roiIntro: ['Payback forecast:', 'Прогноз окупаемости:'],
  roiText: [
    'at an average deal of {check}, the system pays back with the first {n} {clients}.',
    'при среднем чеке {check} система окупается с первых {n} {clients}.',
  ],
  minNote: [
    'Pick at least one module — Process audit is selected by default.',
    'Выберите хотя бы один модуль — аудит процессов выбран по умолчанию.',
  ],
  cta: ['Lock estimate in a demo →', 'Зафиксировать расчёт на демо →'],
  modules: [
    {
      icon: '🧭',
      title: ['Process audit', 'Аудит процессов'],
      note: [
        'We measure where hours leak: approvals, duplicate entry, status chasing.',
        'Замеряем, где утекают часы: согласования, двойной ввод, контроль статусов.',
      ],
      price: 90000,
    },
    {
      icon: '⚙️',
      title: ['Workflow builder', 'Конструктор процессов'],
      note: [
        'Core setup: your top 5 processes rebuilt as tracked automated workflows.',
        'Базовая настройка: топ-5 процессов пересобраны в отслеживаемые workflow.',
      ],
      price: 180000,
    },
    {
      icon: '🔌',
      title: ['Integrations hub', 'Хаб интеграций'],
      note: [
        'CRM, ERP, billing, and telephony connected into one data loop.',
        'CRM, ERP, биллинг и телефония соединены в единый контур данных.',
      ],
      price: 140000,
    },
    {
      icon: '🤖',
      title: ['AI agents', 'AI-агенты'],
      note: [
        'Agents for triage, drafting, and routing — every action logged and reversible.',
        'Агенты для триажа, подготовки документов и маршрутизации — каждое действие в логе и обратимо.',
      ],
      price: 220000,
    },
  ],
  pace: [
    { mult: 1.0, label: ['Standard', 'Стандартный'], days: ['21–30 days', '21–30 дней'] },
    { mult: 1.2, label: ['Fast track', 'Ускоренный'], days: ['14–18 days ⚡', '14–18 дней ⚡'] },
  ],
  avgCheck: 150000,
  minClients: 1,
};

const stepsSection: B2BSection = {
  kind: 'steps',
  eyebrow: ['HOW IT WORKS', 'КАК ЭТО РАБОТАЕТ'],
  heading: ['From audit to autopilot in 4 steps', 'От аудита до автопилота за 4 шага'],
  intro: [
    'A fixed path with named owners and dates. You always know what ships next.',
    'Фиксированный маршрут с ответственными и датами. Вы всегда знаете, что выйдет следующим.',
  ],
  rows: [
    {
      title: ['Audit', 'Аудит'],
      summary: [
        'We shadow your team for a week and measure where hours actually go.',
        'Неделя наблюдения за командой: замеряем, куда реально уходят часы.',
      ],
    },
    {
      title: ['Blueprint', 'Проектирование'],
      summary: [
        'You get a process map, an integration plan, and a fixed-price estimate.',
        'Получаете карту процессов, план интеграций и смету с фиксированной ценой.',
      ],
    },
    {
      title: ['Pilot', 'Пилот'],
      summary: [
        'Two workflows go live on real data within two weeks, with rollback ready.',
        'Два workflow запускаются на реальных данных за две недели, с готовым откатом.',
      ],
    },
    {
      title: ['Autopilot', 'Автопилот'],
      summary: [
        'The full scope ships, the team is trained, and monitoring runs around the clock.',
        'Запускаем полный объём, обучаем команду и включаем круглосуточный мониторинг.',
      ],
    },
  ],
};

const homeCaseRows: B2BCaseRow[] = [
  {
    cat: 'ops',
    catLabel: ['Operations', 'Операции'],
    metric: ['−62% op costs', '−62% затрат'],
    title: [
      'Regional retailer cut manual order handling across 6 warehouses',
      'Региональный ритейлер сократил ручную обработку заказов на 6 складах',
    ],
    summary: [
      'NOVAFLOW replaced email-and-spreadsheet coordination with tracked workflows. Headcount stayed flat while order volume doubled.',
      'NOVAFLOW заменил координацию через почту и таблицы отслеживаемыми workflow. Штат не вырос, а объём заказов удвоился.',
    ],
  },
  {
    cat: 'finance',
    catLabel: ['Finance', 'Финансы'],
    metric: ['11× faster closing', 'Закрытие месяца в 11× быстрее'],
    title: [
      'Mid-size bank closed month-end in hours instead of days',
      'Средний банк закрывает месяц за часы, а не за дни',
    ],
    summary: [
      'Reconciliation and reporting moved to automated checks with an exception queue. The finance team now reviews anomalies, not raw rows.',
      'Сверка и отчётность переведены на автоматические проверки с очередью исключений. Команда разбирает аномалии, а не сырые строки.',
    ],
  },
];

const casesPageRows: B2BCaseRow[] = [
  ...homeCaseRows,
  {
    cat: 'ops',
    catLabel: ['Operations', 'Операции'],
    metric: ['−38% tickets', '−38% обращений'],
    title: [
      'Logistics provider deflected routine tickets to self-service flows',
      'Логистический оператор перевёл рутинные обращения в self-service-потоки',
    ],
    summary: [
      'Status checks and document requests now resolve through automated flows. Agents handle exceptions only.',
      'Проверки статусов и запросы документов теперь решаются автоматическими потоками. Операторы работают только с исключениями.',
    ],
  },
  {
    cat: 'finance',
    catLabel: ['Finance', 'Финансы'],
    metric: ['−71% manual checks', '−71% ручных проверок'],
    title: [
      'Distributor automated invoice matching for 40 suppliers',
      'Дистрибьютор автоматизировал сверку счетов для 40 поставщиков',
    ],
    summary: [
      'Three-way matching runs nightly with an exception queue for mismatches. The AP team reviews 12 cases a day instead of 400.',
      'Трёхсторонняя сверка проходит ночью с очередью исключений. Отдел платежей разбирает 12 случаев в день вместо 400.',
    ],
  },
];

const caseFilters = [
  { key: 'ops', label: ['Operations', 'Операции'] as [string, string] },
  { key: 'finance', label: ['Finance', 'Финансы'] as [string, string] },
];

// --- Spec ---

export const spec: B2BSpec = {
  id: 'b2b-nova-flow',
  name: ['NOVAFLOW', 'NOVAFLOW'],
  description: [
    'NOVAFLOW is an automation platform for mid-market teams: workflows, integrations, and AI agents in one console. Fixed-price implementation, payback measured in weeks.',
    'NOVAFLOW — платформа автоматизации для среднего бизнеса: процессы, интеграции и AI-агенты в одной консоли. Внедрение за фиксированную цену, окупаемость за недели.',
  ],
  palette: {
    background: '#0B0F1E',
    surface: '#131A30',
    text: '#E8ECF8',
    primary: '#C6F432',
    onPrimary: '#0B0F1E',
    accent: '#4FF0C8',
    muted: '#9AA6CF',
  },
  dark: true,
  heroVisual: 'dashboard',
  brandShort: 'NOVAFLOW',
  nav: [
    { label: ['Platform', 'Платформа'], href: '/platform' },
    { label: ['Pricing', 'Тарифы'], href: '/pricing' },
    { label: ['Cases', 'Кейсы'], href: '/cases' },
  ],
  navCta: ['Book a demo', 'Запросить демо'],
  hero: {
    pill: ['Automation platform • SOC 2 Type II', 'Платформа автоматизации • SOC 2 Type II'],
    h1a: ['Automate the work that ', 'Избавьте команду от работы, которая '],
    h1b: ['eats 30 hours a week', 'съедает 30 часов в неделю'],
    sub: [
      'NOVAFLOW replaces manual routines with reliable automated workflows across sales, finance, and operations. Your team gets hours back every week — without hiring more people.',
      'NOVAFLOW заменяет ручные операции надёжными автоматизированными процессами в продажах, финансах и операционке. Команда возвращает часы каждую неделю — без новых наймов.',
    ],
    ctaPrimary: ['Book a live demo', 'Запросить живое демо'],
    ctaPrimaryHref: '/contact',
    ctaSecondary: ['See pricing', 'Смотреть тарифы'],
    ctaSecondaryHref: '/pricing',
    metrics: [
      { value: ['30h', '30 ч'], label: ['saved per team weekly', 'экономии команде в неделю'] },
      { value: ['−62%', '−62%'], label: ['ops cost after 90 days', 'затрат на операционку через 90 дней'] },
      { value: ['11×', '11×'], label: ['faster month-end close', 'быстрее закрытие месяца'] },
    ],
    kpi: {
      caption: ['CLIENT RESULT / 90 DAYS', 'РЕЗУЛЬТАТ КЛИЕНТА ЗА 90 ДНЕЙ'],
      value: ['−62% ops costs', '−62% операционных затрат'],
      tag: ['Payback 3.4 mo', 'Окупаемость 3.4 мес'],
    },
  },
  trust: {
    label: ['Trusted by operations teams at', 'Операционные команды доверяют:'],
    logos: [
      ['ACME RETAIL', 'ACME RETAIL'],
      ['NORDWIND LOGISTICS', 'NORDWIND LOGISTICS'],
      ['HELIOS BANK', 'HELIOS BANK'],
      ['VECTOR MANUFACTURING', 'VECTOR MANUFACTURING'],
      ['DELTA PHARMA', 'DELTA PHARMA'],
    ],
  },
  home: [
    {
      kind: 'services',
      eyebrow: ['WHAT WE AUTOMATE', 'ЧТО МЫ АВТОМАТИЗИРУЕМ'],
      heading: ['Pick your automation scope', 'Выберите объём автоматизации'],
      intro: [
        'Every module ships with documentation, monitoring, and a named engineer on call.',
        'Каждый модуль поставляется с документацией, мониторингом и закреплённым инженером.',
      ],
      selectLabel: ['Add to estimate', 'В расчёт'],
      rows: [
        {
          icon: '⚙️',
          title: ['Workflow automation', 'Автоматизация процессов'],
          summary: [
            'We map your current processes and rebuild the repetitive ones as tracked, monitored workflows. Approvals, handoffs, and status updates run without manual chasing.',
            'Картографируем текущие процессы и пересобираем рутинные в отслеживаемые workflow. Согласования, передачи задач и статусы выполняются без ручного контроля.',
          ],
          tags: ['approvals|SLA|reporting', 'согласования|SLA|отчётность'],
          price: 180000,
        },
        {
          icon: '🔌',
          title: ['Integrations', 'Интеграции'],
          summary: [
            'We connect your CRM, ERP, billing, and messengers into one data loop. No more copy-paste between systems or spreadsheets that disagree with each other.',
            'Соединяем CRM, ERP, биллинг и мессенджеры в единый контур данных. Больше никакого копирования между системами и расхождений в таблицах.',
          ],
          tags: ['CRM|ERP|API', 'CRM|ERP|API'],
          price: 140000,
        },
        {
          icon: '🤖',
          title: ['AI agents', 'AI-агенты'],
          summary: [
            'Deploy agents that triage requests, draft documents, and route tasks with human approval where it matters. Every action is logged and reversible.',
            'Запускайте агентов, которые разбирают заявки, готовят документы и маршрутизируют задачи с человеческим контролем там, где это важно. Каждое действие логируется и обратимо.',
          ],
          tags: ['LLM|triage|audit', 'LLM|триаж|аудит'],
          price: 220000,
        },
      ],
    },
    calcSection,
    {
      kind: 'cases',
      eyebrow: ['CASE STUDIES', 'КЕЙСЫ'],
      heading: ['Proof, not promises', 'Доказательства, а не обещания'],
      intro: [
        'Two teams, two departments, one pattern: fewer manual hours, faster cycles.',
        'Две команды, два отдела, один паттерн: меньше ручных часов, быстрее циклы.',
      ],
      filterAll: ['All cases', 'Все кейсы'],
      filters: caseFilters,
      rows: homeCaseRows,
    },
    stepsSection,
  ],
  pages: {
    platform: {
      eyebrow: ['PLATFORM', 'ПЛАТФОРМА'],
      title: ['One platform, every workflow on autopilot', 'Одна платформа — все процессы на автопилоте'],
      sub: [
        'Design, run, and monitor every automated process from a single console. Your team sees one status, not fifteen tools.',
        'Проектируйте, запускайте и контролируйте все автоматизированные процессы из одной консоли. Команда видит один статус, а не пятнадцать инструментов.',
      ],
      sections: [
        {
          kind: 'services',
          eyebrow: ['CAPABILITIES', 'ВОЗМОЖНОСТИ'],
          heading: ['The platform toolkit', 'Инструменты платформы'],
          intro: [
            'Every capability is included in implementation and billed once — no per-seat traps.',
            'Каждая возможность включена во внедрение и оплачивается один раз — без ловушек за место.',
          ],
          selectLabel: ['Add to estimate', 'В расчёт'],
          rows: [
            {
              icon: '⛏️',
              title: ['Process mining', 'Процесс-майнинг'],
              summary: [
                'Event logs are turned into a factual map of how work really flows. Bottlenecks become visible in days, not quarters.',
                'Журналы событий превращаются в фактическую карту потоков работ. Узкие места видны за дни, а не за кварталы.',
              ],
              tags: ['logs|bottlenecks|map', 'логи|узкие места|карта'],
              price: 120000,
            },
            {
              icon: '🧱',
              title: ['No-code builder', 'No-code конструктор'],
              summary: [
                'Analysts assemble workflows from blocks: conditions, approvals, API calls. Developers step in only for custom logic.',
                'Аналитики собирают процессы из блоков: условия, согласования, API-вызовы. Разработчики нужны только для кастомной логики.',
              ],
              tags: ['blocks|roles|versions', 'блоки|роли|версии'],
              price: 180000,
            },
            {
              icon: '📈',
              title: ['Analytics', 'Аналитика'],
              summary: [
                'Dashboards track cycle time, error rates, and savings per process. The ROI of automation is a number, not a guess.',
                'Дашборды отслеживают cycle time, долю ошибок и экономию по каждому процессу. ROI автоматизации — это цифра, а не предположение.',
              ],
              tags: ['KPI|dashboards|export', 'KPI|дашборды|экспорт'],
              price: 100000,
            },
          ],
        },
        {
          kind: 'specs',
          eyebrow: ['TECHNICAL PROFILE', 'ТЕХНИЧЕСКИЙ ПРОФИЛЬ'],
          heading: ['Built for regulated, high-load operations', 'Создана для регулируемых нагруженных операций'],
          intro: [
            'Standard deployment options and guarantees we sign into the contract.',
            'Стандартные варианты развёртывания и гарантии, которые фиксируем в договоре.',
          ],
          rows: [
            {
              title: ['Deployment', 'Развёртывание'],
              value: ['Cloud / VPC', 'Облако / VPC'],
              note: ['Your cloud or ours, isolated from other tenants.', 'Ваше облако или наше, изолированно от других клиентов.'],
            },
            {
              title: ['Throughput', 'Пропускная способность'],
              value: ['10K events/sec', '10 тыс. событий/сек'],
              note: ['Horizontal scaling beyond that on request.', 'Горизонтальное масштабирование выше — по запросу.'],
            },
            {
              title: ['Uptime SLA', 'SLA доступности'],
              value: ['99.95%', '99.95%'],
              note: ['Financially backed by the service agreement.', 'Закреплено финансовыми обязательствами в SLA.'],
            },
            {
              title: ['Security', 'Безопасность'],
              value: ['SOC 2 · GDPR', 'SOC 2 · GDPR'],
              note: ['Annual audits and data residency of your choice.', 'Ежегодные аудиты и локация данных на ваш выбор.'],
            },
          ],
          certs: [
            ['SOC 2 Type II', 'SOC 2 Type II'],
            ['GDPR ready', 'Соответствие GDPR'],
            ['ISO 27001', 'ISO 27001'],
            ['SSO / SAML', 'SSO / SAML'],
          ],
        },
        stepsSection,
      ],
    },
    pricing: {
      eyebrow: ['PRICING', 'ТАРИФЫ'],
      title: ['Pricing that scales with your automation', 'Тарифы, которые растут вместе с автоматизацией'],
      sub: [
        'Start on a monthly plan, switch to annual once the volume is proven. Every tier includes onboarding and Slack support.',
        'Начните с помесячного плана, переходите на годовой, когда объёмы подтверждены. Каждый тариф включает онбординг и поддержку в Slack.',
      ],
      sections: [
        {
          kind: 'pricing',
          data: {
            eyebrow: ['PLANS', 'ТАРИФЫ'],
            heading: ['Choose your tier', 'Выберите тариф'],
            intro: [
              'All prices in RUB. Annual billing saves 20% and locks the rate.',
              'Все цены в рублях. Годовая оплата экономит 20% и фиксирует ставку.',
            ],
            monthlyLabel: ['Monthly', 'Месяц'],
            annualLabel: ['Annual', 'Год'],
            annualNote: ['−20% billed annually', '−20% при оплате за год'],
            tiers: [
              {
                name: ['Starter', 'Starter'],
                blurb: ['For teams automating their first process.', 'Для команд, автоматизирующих первый процесс.'],
                monthly: 29000,
                annual: 278000,
                cta: ['Start trial', 'Начать пробный'],
                features: [
                  ['3 active workflows', '3 активных workflow'],
                  ['Up to 5 integrations', 'До 5 интеграций'],
                  ['2 seats included', '2 места включены'],
                  ['Email support', 'Поддержка по email'],
                  ['Monthly analytics report', 'Ежемесячный отчёт по аналитике'],
                ],
              },
              {
                name: ['Growth', 'Growth'],
                blurb: ['For operations that run on automated routines.', 'Для операционки, работающей на автоматических рутинах.'],
                monthly: 79000,
                annual: 758000,
                cta: ['Book demo', 'Запросить демо'],
                hot: true,
                features: [
                  ['25 active workflows', '25 активных workflow'],
                  ['Unlimited integrations', 'Безлимитные интеграции'],
                  ['10 seats included', '10 мест включено'],
                  ['AI agents module', 'Модуль AI-агентов'],
                  ['Priority Slack support', 'Приоритетная поддержка в Slack'],
                ],
              },
              {
                name: ['Enterprise', 'Enterprise'],
                blurb: ['For regulated teams with custom requirements.', 'Для регулируемых команд с особыми требованиями.'],
                monthly: 189000,
                annual: 1814000,
                cta: ['Contact sales', 'Связаться с отделом продаж'],
                features: [
                  ['Unlimited workflows', 'Безлимитные workflow'],
                  ['VPC or on-premise deployment', 'Развёртывание в VPC или on-premise'],
                  ['Unlimited seats', 'Безлимитные места'],
                  ['Custom SLA and audit access', 'Кастомный SLA и доступ к аудиту'],
                  ['Dedicated success manager', 'Выделенный менеджер успеха'],
                ],
              },
            ],
          },
        },
        calcSection,
      ],
    },
    cases: {
      eyebrow: ['CASES', 'КЕЙСЫ'],
      title: ['Results you can audit', 'Результаты, которые можно проверить'],
      sub: [
        'Every number below comes from a client dashboard, shared with permission.',
        'Каждая цифра ниже — из клиентского дашборда, опубликована с разрешения.',
      ],
      sections: [
        {
          kind: 'cases',
          eyebrow: ['CASE STUDIES', 'КЕЙСЫ'],
          heading: ['Four teams, four departments, one pattern', 'Четыре команды, четыре отдела, один паттерн'],
          intro: [
            'Fewer manual hours, faster cycles, calmer teams.',
            'Меньше ручных часов, быстрее циклы, спокойнее команды.',
          ],
          filterAll: ['All cases', 'Все кейсы'],
          filters: caseFilters,
          rows: casesPageRows,
        },
        stepsSection,
      ],
    },
    contact: {
      eyebrow: ['CONTACT', 'КОНТАКТЫ'],
      title: ['Book your live demo', 'Запросите живое демо'],
      sub: [
        '45 minutes on a video call: your process, our platform, a concrete estimate. No slides, no generic pitch.',
        '45 минут по видеосвязи: ваш процесс, наша платформа, конкретная смета. Без слайдов и шаблонной презентации.',
      ],
      sections: [
        {
          kind: 'specs',
          eyebrow: ['WHAT TO EXPECT', 'КАК ПРОХОДИТ'],
          heading: ['Clear next steps, fixed timelines', 'Понятные следующие шаги, фиксированные сроки'],
          intro: [
            'Here is exactly what happens after you send the form.',
            'Вот что происходит после отправки формы — точно.',
          ],
          rows: [
            {
              title: ['Response time', 'Время ответа'],
              value: ['< 2 hours', '< 2 часов'],
              note: ['A named specialist replies within business hours.', 'Именованный специалист отвечает в рабочие часы.'],
            },
            {
              title: ['Demo format', 'Формат демо'],
              value: ['45 min · video call', '45 мин · видеозвонок'],
              note: ['We show the platform on a process similar to yours.', 'Показываем платформу на процессе, похожем на ваш.'],
            },
            {
              title: ['Pilot', 'Пилот'],
              value: ['14 days free', '14 дней бесплатно'],
              note: ['Pilot scope is fixed and agreed before kickoff.', 'Объём пилота фиксируется до старта.'],
            },
            {
              title: ['Support', 'Поддержка'],
              value: ['24/7 Slack', '24/7 в Slack'],
              note: ['Direct channel with engineers, not a ticket queue.', 'Прямой канал с инженерами, а не очередь тикетов.'],
            },
          ],
          certs: [
            ['Reply < 2h', 'Ответ < 2 ч'],
            ['NDA on request', 'NDA по запросу'],
            ['Free pilot', 'Бесплатный пилот'],
          ],
        },
        stepsSection,
      ],
    },
  },
  cta: {
    heading: [
      'See NOVAFLOW running on your process in 14 days',
      'Увидьте NOVAFLOW на вашем процессе за 14 дней',
    ],
    text: [
      'Send us one routine process — we will show it automated live on a call.',
      'Пришлите один рутинный процесс — покажем его автоматизированным на созвоне.',
    ],
    namePlaceholder: ['Your name', 'Ваше имя'],
    contactPlaceholder: ['Work email', 'Рабочий email'],
    summaryPlaceholder: ['Process or estimate from the ROI lab', 'Процесс или расчёт из ROI-лаборатории'],
    submit: ['Book the demo', 'Запросить демо'],
    sending: ['Sending…', 'Отправляем…'],
    success: [
      '✅ Request received. Our team replies within 2 hours.',
      '✅ Заявка принята. Команда ответит в течение 2 часов.',
    ],
    error: ['Failed to send. Please try again.', 'Не получилось отправить. Попробуйте ещё раз.'],
  },
  footer: [
    'NOVAFLOW · Automation platform. All rights reserved.',
    'NOVAFLOW · Платформа автоматизации. Все права защищены.',
  ],
};
