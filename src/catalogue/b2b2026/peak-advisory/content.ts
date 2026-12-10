import type { B2BSpec } from '../types';
import type { B2BServiceRow, B2BStepRow, B2BInsightRow } from '../types';

// ── Shared rows ──────────────────────────────────────────────────────────────

const serviceRows: B2BServiceRow[] = [
  {
    icon: '🧭',
    title: ['Strategy & growth', 'Стратегия и рост'],
    summary: [
      'Where to play and how to win: portfolio choices, new P&L engines, market entry. A strategy that survives contact with the numbers.',
      'Где играть и как выигрывать: выбор портфеля, новые источники прибыли, выход на рынки. Стратегия, которая выдерживает проверку цифрами.',
    ],
    tags: ['Strategy|Growth|Market entry', 'Стратегия|Рост|Выход на рынки'],
    price: 450000,
  },
  {
    icon: '⚙️',
    title: ['Operations excellence', 'Операционная эффективность'],
    summary: [
      'End-to-end work on cost and throughput: procurement, supply chain, footprint, lean operations. Margin recovered without breaking the machine.',
      'Сквозная работа с затратами и производительностью: закупки, цепочки поставок, сеть площадок, бережливое производство. Маржа без поломки машины.',
    ],
    tags: ['Cost|Supply chain|Lean', 'Затраты|Цепочки поставок|Бережливость'],
    price: 380000,
  },
  {
    icon: '🏛',
    title: ['Transformation office', 'Офис трансформации'],
    summary: [
      'A standing senior team that runs the change agenda: sequencing, governance, weekly cadence, capability handover to your people.',
      'Постоянная старшая команда, ведущая повестку изменений: последовательность, управление, еженедельный ритм, передача компетенций вашим людям.',
    ],
    tags: ['PMO|Change|Governance', 'ПМО|Изменения|Управление'],
    price: 520000,
  },
];

const stepRows: B2BStepRow[] = [
  {
    title: ['Diagnostic', 'Диагностика'],
    summary: [
      'Three weeks inside your data, operations and P&L. We leave with a fact base and a quantified map of where the value sits.',
      'Три недели в ваших данных, процессах и отчёте о прибыли. На выходе — база фактов и оценённая карта, где лежит ценность.',
    ],
  },
  {
    title: ['Design', 'Проектирование'],
    summary: [
      'We size each lever, sequence the work and fix the governance. You approve a plan with named owners and dates.',
      'Оцениваем каждый рычаг, выстраиваем последовательность и фиксируем управление. Вы утверждаете план с ответственными и датами.',
    ],
  },
  {
    title: ['Delivery', 'Внедрение'],
    summary: [
      'Partners stay in the room while changes land in the operating business. Weekly cadence, no drift into slideware.',
      'Партнёры остаются в процессе, пока изменения входят в операционную работу. Еженедельный ритм, без скольжения в презентации.',
    ],
  },
  {
    title: ['Capability handover', 'Передача компетенций'],
    summary: [
      'Your team runs the playbook before we leave. Handover is a project milestone, not an afterthought.',
      'Ваша команда ведёт методику до нашего ухода. Передача компетенций — этап проекта, а не дежурная мысль в конце.',
    ],
  },
];

const insightRows: B2BInsightRow[] = [
  {
    tag: ['ANNUAL OUTLOOK', 'ЕЖЕГОДНЫЙ ОБЗОР'],
    date: ['Dec 2026', 'Дек 2026'],
    title: ['The 2027 Operations Agenda', 'Повестка операционной эффективности 2027'],
    summary: [
      'Where operations leaders plan to find the next margin point: procurement resets, footprint logic and AI in the back office. Based on 140 executive interviews.',
      'Где операционные директора ищут следующий пункт маржи: пересборка закупок, логика площадок и ИИ в бэк-офисе. Основано на 140 интервью с руководителями.',
    ],
    cta: ['Download report', 'Скачать отчёт'],
  },
  {
    tag: ['MID-MARKET M&A', 'M&A СРЕДНЕГО СЕГМЕНТА'],
    date: ['Sep 2026', 'Сен 2026'],
    title: ['Mid-market M&A: the integration ledger', 'M&A среднего сегмента: реестр интеграции'],
    summary: [
      'Why most mid-market deals miss their synergy case, and the integration ledger that closes the gap. Includes a 100-day template.',
      'Почему большинство сделок среднего сегмента недобирают синергию и как реестр интеграции закрывает разрыв. С шаблоном на 100 дней.',
    ],
    cta: ['Download report', 'Скачать отчёт'],
  },
  {
    tag: ['AI IN THE BACK OFFICE', 'ИИ В БЭК-ОФИСЕ'],
    date: ['Jun 2026', 'Июн 2026'],
    title: ['AI in the back office: a CFO field guide', 'ИИ в бэк-офисе: полевое руководство CFO'],
    summary: [
      'Twelve proved deployments in finance operations, ranked by payback period and failure modes. What to fund first.',
      'Двенадцать проверенных внедрений в финансовых операциях — по сроку окупаемости и рискам. С чего начинать.',
    ],
    cta: ['Download report', 'Скачать отчёт'],
  },
];

// ── Spec ─────────────────────────────────────────────────────────────────────

export const spec: B2BSpec = {
  id: 'b2b-peak-advisory',
  name: ['MERIDIAN PEAK', 'MERIDIAN PEAK'],
  description: [
    'Strategy and operations advisory for companies that have outgrown improvisation: margin recovery, transformation and growth, run end-to-end by senior partners.',
    'Стратегический и операционный консалтинг для компаний, переросших импровизацию: восстановление маржи, трансформация и рост под руководством старших партнёров.',
  ],
  palette: {
    background: '#FAF7F0',
    surface: '#FFFFFF',
    text: '#1C2420',
    primary: '#166B52',
    accent: '#E8A33D',
    muted: '#6B7268',
  },
  heroVisual: 'editorial',
  brandShort: 'MERIDIAN PEAK',
  nav: [
    { label: ['Services', 'Услуги'], href: '/services' },
    { label: ['Cases', 'Кейсы'], href: '/cases' },
    { label: ['Insights', 'Исследования'], href: '/insights' },
    { label: ['Firm', 'О компании'], href: '/firm' },
  ],
  navCta: ['Request a proposal', 'Запросить предложение'],
  hero: {
    pill: ['Strategy & operations advisory • Est. 2009', 'Стратегический и операционный консалтинг • Основано в 2009'],
    h1a: ['Clarity is a competitive ', 'Ясность — конкурентное '],
    h1b: ['advantage', 'преимущество'],
    sub: [
      'Meridian Peak advises companies past the growth-at-all-costs stage. Senior partners do the work; the P&L does the talking.',
      'Meridian Peak работает с компаниями, переросшими стадию роста любой ценой. Работу ведут старшие партнёры; говорит отчёт о прибыли.',
    ],
    ctaPrimary: ['Request a proposal', 'Запросить предложение'],
    ctaPrimaryHref: '/contact',
    ctaSecondary: ['Explore insights', 'Читать исследования'],
    ctaSecondaryHref: '/insights',
    metrics: [
      { value: ['340+', '340+'], label: ['engagements delivered', 'проектов выполнено'] },
      { value: ['$2.1B', '$2.1B'], label: ['client value created', 'стоимости создано клиентам'] },
      { value: ['96%', '96%'], label: ['clients return', 'клиентов возвращаются'] },
    ],
    kpi: {
      caption: ['FLAGSHIP ENGAGEMENT / 12 MONTHS', 'ФЛАГМАНСКИЙ ПРОЕКТ / 12 МЕСЯЦЕВ'],
      value: ['+38% EBITDA margin', '+38% к марже EBITDA'],
      tag: ['Fortune-scale retailer', 'Ритейлер уровня Fortune'],
    },
  },
  trust: {
    label: ['Trusted by category leaders:', 'Им доверяют лидеры категорий:'],
    logos: [
      ['NORDVIK GROUP', 'NORDVIK GROUP'],
      ['CARTWRIGHT & CO.', 'CARTWRIGHT & CO.'],
      ['AURELIA FOODS', 'AURELIA FOODS'],
      ['HELIX ENERGY', 'HELIX ENERGY'],
      ['VANTAGE STEEL', 'VANTAGE STEEL'],
    ],
  },
  home: [
    {
      kind: 'services',
      eyebrow: ['PRACTICES', 'ПРАКТИКИ'],
      heading: ['Three practices, one standard', 'Три практики, один стандарт'],
      intro: [
        'Every engagement is partner-led, fixed-fee and measured against the P&L. Pick a practice; we shape the scope together.',
        'Каждый проект ведёт партнёр, цена фиксируется заранее, результат измеряется по отчёту о прибыли. Выберите практику — состав определим вместе.',
      ],
      selectLabel: ['Discuss scope', 'Обсудить состав'],
      rows: serviceRows,
    },
    {
      kind: 'cases',
      eyebrow: ['SELECTED ENGAGEMENTS', 'ИЗБРАННЫЕ ПРОЕКТЫ'],
      heading: ['Results, not narratives', 'Результаты, а не истории'],
      intro: [
        'A sample of recent work. Names stay under NDA; numbers are verified by client finance teams.',
        'Примеры недавних проектов. Названия под NDA, цифры подтверждены финансовыми командами клиентов.',
      ],
      filterAll: ['All engagements', 'Все проекты'],
      filters: [
        { key: 'retail', label: ['Retail', 'Ритейл'] },
        { key: 'manufacturing', label: ['Manufacturing', 'Производство'] },
      ],
      rows: [
        {
          cat: 'retail',
          catLabel: ['Retail', 'Ритейл'],
          metric: ['+38% EBITDA', '+38% EBITDA'],
          title: ['Margin recovery for a Fortune-scale retailer', 'Восстановление маржи ритейлера уровня Fortune'],
          summary: [
            'Twelve-month engagement across 240 stores: assortment reset, private-label economics and a new labor model.',
            'Двенадцать месяцев и 240 магазинов: пересборка ассортимента, экономика собственных марок и новая модель труда.',
          ],
        },
        {
          cat: 'manufacturing',
          catLabel: ['Manufacturing', 'Производство'],
          metric: ['−41% time-to-market', '−41% time-to-market'],
          title: ['Faster launches for an industrial manufacturer', 'Ускорение вывода продукции у промышленного производителя'],
          summary: [
            'Stage-gate redesign and tooling standardization cut launch cycles from 14 months to a little over 8.',
            'Пересборка stage-gate и стандартизация оснастки сократили цикл запуска с 14 месяцев до чуть больше 8.',
          ],
        },
      ],
    },
    {
      kind: 'steps',
      eyebrow: ['METHOD', 'МЕТОД'],
      heading: ['How an engagement runs', 'Как устроен проект'],
      intro: [
        'Four phases, one senior team, no handoffs between analysts and partners.',
        'Четыре фазы, одна старшая команда, без передач между аналитиками и партнёрами.',
      ],
      rows: stepRows,
    },
    {
      kind: 'insights',
      data: {
        eyebrow: ['INSIGHTS', 'ИССЛЕДОВАНИЯ'],
        heading: ['Research your board will quote next quarter', 'Исследования, которые совет процитирует в следующем квартале'],
        intro: [
          'Long-form reports from our practices. Leave a work email — the full PDF arrives instantly.',
          'Развёрнутые отчёты наших практик. Оставьте рабочий email — полный PDF придёт мгновенно.',
        ],
        gateHeading: ['Get the full report (PDF)', 'Получить полный отчёт (PDF)'],
        gateText: ['Leave your work email — the PDF arrives instantly.', 'Оставьте рабочий email — PDF придёт мгновенно.'],
        gatePlaceholder: ['Work email', 'Рабочий email'],
        gateCta: ['Send me the report', 'Прислать отчёт'],
        gateSuccess: ['✅ Sent. Check your inbox.', '✅ Отправлено. Проверьте входящие.'],
        rows: insightRows,
      },
    },
  ],
  pages: {
    services: {
      eyebrow: ['SERVICES', 'УСЛУГИ'],
      title: ['Advisory built for decisions, not decks', 'Консалтинг для решений, а не для презентаций'],
      sub: [
        'Three practices cover the full arc from strategy to execution. Every engagement is partner-led and priced as a fixed fee.',
        'Три практики закрывают полный путь от стратегии до исполнения. Каждый проект ведёт партнёр, цена фиксируется заранее.',
      ],
      sections: [
        {
          kind: 'services',
          eyebrow: ['PRACTICES', 'ПРАКТИКИ'],
          heading: ['Three practices, one standard', 'Три практики, один стандарт'],
          intro: [
            'Scope and fee are fixed before we start. The partner who signs the proposal runs the work.',
            'Состав и цена фиксируются до старта. Партнёр, подписавший предложение, лично ведёт проект.',
          ],
          selectLabel: ['Discuss scope', 'Обсудить состав'],
          rows: serviceRows,
        },
        {
          kind: 'steps',
          eyebrow: ['METHOD', 'МЕТОД'],
          heading: ['How an engagement runs', 'Как устроен проект'],
          intro: [
            'Four phases, one senior team, no handoffs between analysts and partners.',
            'Четыре фазы, одна старшая команда, без передач между аналитиками и партнёрами.',
          ],
          rows: stepRows,
        },
      ],
    },
    cases: {
      eyebrow: ['CASES', 'КЕЙСЫ'],
      title: ['Engagements we can discuss, results we can quantify', 'Проекты, о которых можно говорить, результаты, которые можно измерить'],
      sub: [
        'A selection across retail, manufacturing and financial services. Full references and client names are available under NDA.',
        'Подборка по ритейлу, производству и финансовым услугам. Полные рекомендации и названия клиентов доступны под NDA.',
      ],
      sections: [
        {
          kind: 'cases',
          eyebrow: ['SELECTED ENGAGEMENTS', 'ИЗБРАННЫЕ ПРОЕКТЫ'],
          heading: ['Results, not narratives', 'Результаты, а не истории'],
          filterAll: ['All engagements', 'Все проекты'],
          filters: [
            { key: 'retail', label: ['Retail', 'Ритейл'] },
            { key: 'manufacturing', label: ['Manufacturing', 'Производство'] },
            { key: 'finance', label: ['Finance', 'Финансы'] },
          ],
          rows: [
            {
              cat: 'retail',
              catLabel: ['Retail', 'Ритейл'],
              metric: ['+38% EBITDA', '+38% EBITDA'],
              title: ['Margin recovery for a Fortune-scale retailer', 'Восстановление маржи ритейлера уровня Fortune'],
              summary: [
                'Twelve-month engagement across 240 stores: assortment reset, private-label economics and a new labor model.',
                'Двенадцать месяцев и 240 магазинов: пересборка ассортимента, экономика собственных марок и новая модель труда.',
              ],
            },
            {
              cat: 'manufacturing',
              catLabel: ['Manufacturing', 'Производство'],
              metric: ['−41% time-to-market', '−41% time-to-market'],
              title: ['Faster launches for an industrial manufacturer', 'Ускорение вывода продукции у промышленного производителя'],
              summary: [
                'Stage-gate redesign and tooling standardization cut launch cycles from 14 months to a little over 8.',
                'Пересборка stage-gate и стандартизация оснастки сократили цикл запуска с 14 месяцев до чуть больше 8.',
              ],
            },
            {
              cat: 'finance',
              catLabel: ['Financial services', 'Финансовые услуги'],
              metric: ['−28% cost-to-serve', '−28% к стоимости обслуживания'],
              title: ['Cost-to-serve reduction for a regional bank', 'Снижение стоимости обслуживания в региональном банке'],
              summary: [
                'Branch network segmentation and process automation took unit costs down 28% while keeping service levels flat.',
                'Сегментация сети отделений и автоматизация процессов снизили удельные затраты на 28% без снижения уровня сервиса.',
              ],
            },
            {
              cat: 'manufacturing',
              catLabel: ['Manufacturing', 'Производство'],
              metric: ['+19% OEE', '+19% OEE'],
              title: ['Throughput reset across four plants', 'Пересборка производительности на четырёх площадках'],
              summary: [
                'Common operating model, shared maintenance planning and a single performance room lifted OEE within two quarters.',
                'Единая операционная модель, общее планирование обслуживания и одна диспетчерская подняли OEE за два квартала.',
              ],
            },
          ],
        },
        {
          kind: 'specs',
          eyebrow: ['ENGAGEMENT ECONOMICS', 'ЭКОНОМИКА ПРОЕКТОВ'],
          heading: ['What a typical engagement looks like', 'Как выглядит типичный проект'],
          intro: [
            'Transparent terms before any data changes hands.',
            'Прозрачные условия до передачи любых данных.',
          ],
          rows: [
            {
              title: ['Average ROI', 'Средняя окупаемость'],
              value: ['4.2×', '4.2×'],
              note: ['Median across 2023–2026 engagements', 'Медиана по проектам 2023–2026'],
            },
            {
              title: ['Diagnostic', 'Диагностика'],
              value: ['3 weeks', '3 недели'],
              note: ['Fact base and quantified opportunity map', 'База фактов и оценённая карта возможностей'],
            },
            {
              title: ['Team', 'Команда'],
              value: ['2 partners + 4 consultants', '2 партнёра + 4 консультанта'],
              note: ['Partner-led, no handoffs', 'Ведут партнёры, без передач'],
            },
            {
              title: ['References', 'Рекомендации'],
              value: ['Available on request', 'По запросу'],
              note: ['Client names under NDA', 'Названия клиентов под NDA'],
            },
          ],
          certs: [
            ['Figures verified by client finance teams', 'Цифры подтверждены финансовыми командами клиентов'],
            ['Written references on request', 'Письменные рекомендации по запросу'],
          ],
        },
      ],
    },
    insights: {
      eyebrow: ['INSIGHTS', 'ИССЛЕДОВАНИЯ'],
      title: ['Research that moves the boardroom', 'Исследования, которые двигают совет директоров'],
      sub: [
        'Annual outlooks and field guides from our practices — written for decision-makers, not for algorithms.',
        'Ежегодные обзоры и полевые руководства наших практик — для тех, кто принимает решения, а не для алгоритмов.',
      ],
      sections: [
        {
          kind: 'insights',
          data: {
            eyebrow: ['INSIGHTS', 'ИССЛЕДОВАНИЯ'],
            heading: ['Research that moves the boardroom', 'Исследования, которые двигают совет директоров'],
            intro: [
              'Leave a work email and the full PDF is yours. No follow-up sequences, no newsletters you never asked for.',
              'Оставьте рабочий email — и полный PDF ваш. Без цепочек дожима и рассылок, на которые вы не подписывались.',
            ],
            gateHeading: ['Get the full report (PDF)', 'Получить полный отчёт (PDF)'],
            gateText: ['Leave your work email — the PDF arrives instantly.', 'Оставьте рабочий email — PDF придёт мгновенно.'],
            gatePlaceholder: ['Work email', 'Рабочий email'],
            gateCta: ['Send me the report', 'Прислать отчёт'],
            gateSuccess: ['✅ Sent. Check your inbox.', '✅ Отправлено. Проверьте входящие.'],
            rows: insightRows,
          },
        },
      ],
    },
    firm: {
      eyebrow: ['THE FIRM', 'О КОМПАНИИ'],
      title: ['Senior people. No handoffs.', 'Старшие люди. Без передач junior-ам.'],
      sub: [
        'Twelve partners, three offices, one rule: the people who pitch do the work.',
        'Двенадцать партнёров, три офиса, одно правило: кто презентует, тот и работает.',
      ],
      sections: [
        {
          kind: 'specs',
          eyebrow: ['THE FIRM', 'О КОМПАНИИ'],
          heading: ['Meridian Peak in numbers', 'Meridian Peak в цифрах'],
          intro: [
            'An independent partnership built to stay small and senior.',
            'Независимое партнёрство, которое намеренно остаётся небольшим и старшим.',
          ],
          rows: [
            {
              title: ['Founded', 'Год основания'],
              value: ['2009', '2009'],
              note: ['Independent partnership since day one', 'Независимое партнёрство с первого дня'],
            },
            {
              title: ['Partners', 'Партнёры'],
              value: ['12', '12'],
              note: ['Average 18 years in advisory', 'В среднем 18 лет в консалтинге'],
            },
            {
              title: ['Offices', 'Офисы'],
              value: ['London · Dubai · Singapore', 'Лондон · Дубай · Сингапур'],
              note: ['One team across three hubs', 'Одна команда в трёх хабах'],
            },
            {
              title: ['Alumni network', 'Сеть выпускников'],
              value: ['900+ executives', '900+ топ-менеджеров'],
              note: ['Leaders trained on our engagements now run the industry', 'Выпускники наших проектов сегодня ведут отрасль'],
            },
          ],
          certs: [
            ['Partner-led on every engagement', 'Каждый проект ведут партнёры'],
            ['No leveraged junior teams', 'Без команд, собранных из junior-ов'],
          ],
        },
        {
          kind: 'steps',
          eyebrow: ['METHOD', 'МЕТОД'],
          heading: ['How an engagement runs', 'Как устроен проект'],
          intro: [
            'Four phases, one senior team, no handoffs between analysts and partners.',
            'Четыре фазы, одна старшая команда, без передач между аналитиками и партнёрами.',
          ],
          rows: stepRows,
        },
        {
          kind: 'news',
          data: {
            eyebrow: ['PRESS', 'ПРЕССА'],
            heading: ['The firm in the press', 'Компания в прессе'],
            intro: [
              'Rankings, report launches and office news — as covered by the business press.',
              'Рейтинги, выход отчётов и новости офисов — в бизнесной прессе.',
            ],
            rows: [
              {
                date: ['Nov 2026', 'Ноя 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['Meridian Peak ranked among top boutique advisories in EMEA', 'Meridian Peak вошла в число лучших бутиковых консультантов EMEA'],
                summary: [
                  'The annual EMEA advisory league table placed the firm in the top tier for operations and transformation work.',
                  'Ежегодный рейтинг консультантов EMEA включил компанию в высший тир по операционной работе и трансформации.',
                ],
              },
              {
                date: ['Sep 2026', 'Сен 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['Partners publish The 2027 Operations Agenda', 'Партнёры выпустили отчёт «Повестка операционной эффективности 2027»'],
                summary: [
                  'Based on 140 executive interviews, the report maps where operations leaders expect the next margin point.',
                  'На основе 140 интервью с руководителями отчёт показывает, где операционные директора ждут следующий пункт маржи.',
                ],
              },
              {
                date: ['Jun 2026', 'Июн 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['Dubai office opens under new senior partner', 'Открыт офис в Дубае во главе с новым старшим партнёром'],
                summary: [
                  'The Gulf hub extends partner coverage for clients between London and Singapore.',
                  'Хаб в Персидском заливе продлевает партнёрское покрытие для клиентов между Лондоном и Сингапуром.',
                ],
              },
            ],
          },
        },
      ],
    },
    contact: {
      eyebrow: ['CONTACT', 'КОНТАКТЫ'],
      title: ['Start with a 30-minute diagnostic call', 'Начните с 30-минутного диагностического звонка'],
      sub: [
        'Describe the challenge in two sentences. A partner — not a sales team — replies within one business day.',
        'Опишите задачу в двух предложениях. Партнёр, а не отдел продаж, ответит в течение рабочего дня.',
      ],
      sections: [
        {
          kind: 'steps',
          eyebrow: ['WHAT HAPPENS NEXT', 'ЧТО ДАЛЬШЕ'],
          heading: ['How an engagement runs', 'Как устроен проект'],
          intro: [
            'If the call shows a fit, this is the path from first data to delivered result.',
            'Если звонок покажет совпадение интересов, это путь от первых данных до результата.',
          ],
          rows: stepRows,
        },
        {
          kind: 'specs',
          eyebrow: ['CONTACT', 'КОНТАКТЫ'],
          heading: ['Terms of the first conversation', 'Условия первого разговора'],
          intro: [
            'A short list of commitments on our side.',
            'Короткий список обязательств с нашей стороны.',
          ],
          rows: [
            {
              title: ['Response', 'Ответ'],
              value: ['< 24 hours', '< 24 часа'],
              note: ['A partner replies personally', 'Лично отвечает партнёр'],
            },
            {
              title: ['NDA', 'NDA'],
              value: ['Signed before any data', 'Подписывается до любых данных'],
              note: ['Standard two-way template', 'Стандартный двусторонний шаблон'],
            },
            {
              title: ['Format', 'Формат'],
              value: ['Video or on-site', 'Видео или выезд'],
              note: ['Your choice of setting', 'Формат на ваш выбор'],
            },
            {
              title: ['Fee model', 'Модель оплаты'],
              value: ['Fixed or success-based', 'Фикс или success fee'],
              note: ['Aligned with your risk appetite', 'Согласуется с вашим риском'],
            },
          ],
          certs: [
            ['No obligation after the call', 'Никаких обязательств после звонка'],
          ],
        },
      ],
    },
  },
  cta: {
    heading: ['Bring a senior team to your hardest problem', 'Привлеките старшую команду к самой сложной задаче'],
    text: [
      'Describe the challenge in one sentence — a partner replies within one business day.',
      'Опишите задачу в одном предложении — партнёр ответит в течение рабочего дня.',
    ],
    namePlaceholder: ['Your name', 'Ваше имя'],
    contactPlaceholder: ['Work email or phone', 'Рабочий email или телефон'],
    summaryPlaceholder: ['Challenge or report you need', 'Задача или нужный отчёт'],
    submit: ['Request a proposal', 'Запросить предложение'],
    sending: ['Sending…', 'Отправляем…'],
    success: ['✅ Received. A partner replies within one business day.', '✅ Принято. Партнёр ответит в течение рабочего дня.'],
    error: ['Failed to send. Please try again.', 'Не получилось отправить. Попробуйте ещё раз.'],
  },
  footer: ['MERIDIAN PEAK Advisory · All rights reserved.', 'MERIDIAN PEAK Advisory · Все права защищены.'],
};
