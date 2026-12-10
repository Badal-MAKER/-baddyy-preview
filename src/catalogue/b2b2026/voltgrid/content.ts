import type { B2BSpec } from '../types';

export const spec: B2BSpec = {
  id: 'b2b-voltgrid',
  name: ['VOLTGRID', 'VOLTGRID'],
  description: [
    'Multimodal freight forwarding with live tracking on every shipment: ocean, air, rail and road across 40+ trade lanes.',
    'Мультимодальные грузоперевозки с живым трекингом каждой отправки: море, авиа, ж/д и авто по 40+ торговым линиям.',
  ],
  palette: {
    background: '#0A1130',
    surface: '#111A3F',
    text: '#E8ECF8',
    primary: '#4FF0C8',
    accent: '#7AA2FF',
    muted: '#8FA0C9',
  },
  dark: true,
  heroVisual: 'network',
  brandShort: 'VOLTGRID',
  nav: [
    { label: ['Network', 'Сеть'], href: '/network' },
    { label: ['Sustainability', 'Устойчивое развитие'], href: '/sustainability' },
    { label: ['Press', 'Пресса'], href: '/press' },
  ],
  navCta: ['Get a freight quote', 'Рассчитать перевозку'],
  hero: {
    pill: [
      'Live tracking on every shipment • 40+ trade lanes',
      'Живой трекинг каждой отправки • 40+ судоходных линий',
    ],
    h1a: ['Your supply chain, ', 'Ваша цепочка поставок '],
    h1b: ['moving at full visibility', 'в полной видимости'],
    sub: [
      'Voltgrid runs ocean, air, rail and road under one contract — with a 24/7 control tower watching every container. You see what we see: position, ETA, documents, exceptions.',
      'Voltgrid ведёт морские, авиа-, ж/д и автоперевозки по одному договору — диспетчерская 24/7 следит за каждым контейнером. Вы видите то же, что и мы: позицию, ETA, документы, инциденты.',
    ],
    ctaPrimary: ['Track a shipment', 'Отследить груз'],
    ctaPrimaryHref: '/contact',
    ctaSecondary: ['Explore the network', 'Смотреть сеть'],
    ctaSecondaryHref: '/network',
    metrics: [
      { value: ['40+', '40+'], label: ['trade lanes', 'торговых линий'] },
      { value: ['99.2%', '99,2%'], label: ['on-time arrival', 'прибытий в срок'] },
      { value: ['12K', '12 тыс.'], label: ['TEU moved monthly', 'TEU в месяц'] },
    ],
    kpi: {
      caption: ['SHIPMENT VG-7741 · LIVE', 'ОТПРАВКА VG-7741 · ОНЛАЙН'],
      value: ['Jakarta → Rotterdam', 'Джакарта → Роттердам'],
      tag: ['ETA Jan 18 · on time', 'ETA 18 янв · по графику'],
    },
  },
  trust: {
    label: ['Chosen by supply-chain teams at:', 'Их выбирают команды цепочек поставок:'],
    logos: [
      ['NORDCABLE', 'NORDCABLE'],
      ['Helix Appliances', 'Helix Appliances'],
      ['TERRAFOODS', 'TERRAFOODS'],
      ['Kiruna Metals', 'Kiruna Metals'],
      ['Bluepine Paper', 'Bluepine Paper'],
    ],
  },
  home: [
    {
      kind: 'services',
      eyebrow: ['SERVICES', 'УСЛУГИ'],
      heading: ['Freight, customs and fulfillment under one roof', 'Фрахт, таможня и фулфилмент под одной крышей'],
      intro: [
        'Three service lines, one control tower, one invoice. Add any service to your quote and get a single consolidated rate.',
        'Три линии услуг, одна диспетчерская, один счёт. Добавьте любую услугу в расчёт и получите единый консолидированный тариф.',
      ],
      selectLabel: ['Add to quote', 'В расчёт'],
      rows: [
        {
          icon: '🚢',
          title: ['Ocean & air freight', 'Морские и авиаперевозки'],
          summary: [
            'FCL and LCL ocean freight plus consolidated air cargo on 40+ lanes, with guaranteed weekly departures.',
            'Морские FCL и LCL плюс консолидированные авиагрузы по 40+ линиям, с гарантированными еженедельными отправками.',
          ],
          tags: ['FCL · LCL · Air', 'FCL · LCL · Авиа'],
          price: 190000,
        },
        {
          icon: '🛃',
          title: ['Customs & compliance', 'Таможня и комплаенс'],
          summary: [
            'Brokerage, HS classification, permits and digital B/L handling in 42 countries — no cargo stuck at the border.',
            'Брокеридж, классификация HS, разрешения и электронный коносамент в 42 странах — груз не встанет на границе.',
          ],
          tags: ['Brokerage · HS · Digital B/L', 'Брокеридж · HS · Э-коносамент'],
          price: 90000,
        },
        {
          icon: '🏬',
          title: ['Warehousing & fulfillment', 'Склады и фулфилмент'],
          summary: [
            'Bonded warehouses near Jakarta, Singapore and Dubai hubs with same-day pick, pack and dispatch.',
            'Бондырованные склады у хабов Джакарта, Сингапур и Дубай с комплектацией и отправкой в день заказа.',
          ],
          tags: ['Bonded · Same-day dispatch', 'Бондыр. · Отправка в день заказа'],
          price: 130000,
        },
      ],
    },
    {
      kind: 'lanes',
      eyebrow: ['TRADE LANES', 'ТОРГОВЫЕ ЛИНИИ'],
      heading: ['Lanes with guaranteed weekly departures', 'Линии с гарантированными еженедельными отправками'],
      intro: [
        'Fixed rates, fixed schedules, live tracking on every leg. Rates below are per 40ft high-cube container.',
        'Фиксированные ставки, фиксированное расписание, живой трекинг каждого плеча. Ставки указаны за 40-футовый высокий контейнер.',
      ],
      rows: [
        {
          from: ['Jakarta', 'Джакарта'],
          to: ['Singapore', 'Сингапур'],
          time: ['4 days', '4 дня'],
          price: 85000,
          tag: ['Weekly ×3', 'Еженедельно ×3'],
        },
        {
          from: ['Jakarta', 'Джакарта'],
          to: ['Rotterdam', 'Роттердам'],
          time: ['26 days', '26 дней'],
          price: 780000,
          tag: ['Weekly', 'Еженедельно'],
        },
        {
          from: ['Jakarta', 'Джакарта'],
          to: ['Los Angeles', 'Лос-Анджелес'],
          time: ['14 days', '14 дней'],
          price: 1450000,
          tag: ['Bi-weekly', '2 раза в неделю'],
        },
        {
          from: ['Jakarta', 'Джакарта'],
          to: ['Dubai', 'Дубай'],
          time: ['7 days', '7 дней'],
          price: 320000,
          tag: ['Weekly ×2', 'Еженедельно ×2'],
        },
      ],
      stats: [
        { value: ['40+', '40+'], label: ['trade lanes', 'торговых линий'] },
        { value: ['99.2%', '99,2%'], label: ['on-time', 'в срок'] },
        { value: ['−18%', '−18%'], label: ['CO2 vs industry avg', 'CO2 к среднему по отрасли'] },
        { value: ['24/7', '24/7'], label: ['control tower', 'диспетчерская'] },
      ],
      unitLabel: ['per 40ft container', 'за 40-футовый контейнер'],
    },
    {
      kind: 'track',
      data: {
        eyebrow: ['TRACKING', 'ТРЕКИНГ'],
        heading: ['Where is my shipment?', 'Где мой груз?'],
        intro: [
          'Paste a tracking or B/L number and see the live position, completed legs and estimated arrival.',
          'Вставьте номер трекинга или коносамента и увидите живую позицию, пройденные этапы и расчётное прибытие.',
        ],
        placeholder: ['Tracking or B/L number', 'Номер трекинга или коносамента'],
        cta: ['Track now', 'Отследить'],
        invalidNote: ['Enter at least 4 characters.', 'Введите минимум 4 символа.'],
        stages: [
          ['Booking confirmed', 'Бронирование подтверждено'],
          ['Picked up', 'Груз принят'],
          ['In transit', 'В пути'],
          ['Delivered', 'Доставлено'],
        ],
        resultPrefix: ['Estimated arrival:', 'Расчётное прибытие:'],
      },
    },
  ],
  pages: {
    network: {
      eyebrow: ['NETWORK', 'СЕТЬ'],
      title: ['One contract, 40+ lanes, four modes', 'Один договор, 40+ линий, четыре вида транспорта'],
      sub: [
        'Sea, air, rail and road — booked through a single agreement with one control tower and one consolidated invoice.',
        'Море, авиа, ж/д и авто — по единому договору, с одной диспетчерской и одним консолидированным счётом.',
      ],
      sections: [
        {
          kind: 'lanes',
          eyebrow: ['TRADE LANES', 'ТОРГОВЫЕ ЛИНИИ'],
          heading: ['Every lane, fixed schedule and rate', 'Все линии с фиксированным расписанием и ставкой'],
          intro: [
            'Rates per 40ft container. Additional sailings available on request through the control tower.',
            'Ставки за 40-футовый контейнер. Дополнительные отправки — по запросу через диспетчерскую.',
          ],
          rows: [
            {
              from: ['Jakarta', 'Джакарта'],
              to: ['Singapore', 'Сингапур'],
              time: ['4 days', '4 дня'],
              price: 85000,
              tag: ['Weekly ×3', 'Еженедельно ×3'],
            },
            {
              from: ['Jakarta', 'Джакарта'],
              to: ['Rotterdam', 'Роттердам'],
              time: ['26 days', '26 дней'],
              price: 780000,
              tag: ['Weekly', 'Еженедельно'],
            },
            {
              from: ['Jakarta', 'Джакарта'],
              to: ['Los Angeles', 'Лос-Анджелес'],
              time: ['14 days', '14 дней'],
              price: 1450000,
              tag: ['Bi-weekly', '2 раза в неделю'],
            },
            {
              from: ['Jakarta', 'Джакарта'],
              to: ['Dubai', 'Дубай'],
              time: ['7 days', '7 дней'],
              price: 320000,
              tag: ['Weekly ×2', 'Еженедельно ×2'],
            },
            {
              from: ['Jakarta', 'Джакарта'],
              to: ['Hong Kong', 'Гонконг'],
              time: ['5 days', '5 дней'],
              price: 95000,
              tag: ['Weekly ×2', 'Еженедельно ×2'],
            },
            {
              from: ['Jakarta', 'Джакарта'],
              to: ['Sydney', 'Сидней'],
              time: ['9 days', '9 дней'],
              price: 640000,
              tag: ['Weekly', 'Еженедельно'],
            },
          ],
          stats: [
            { value: ['40+', '40+'], label: ['trade lanes', 'торговых линий'] },
            { value: ['99.2%', '99,2%'], label: ['on-time', 'в срок'] },
            { value: ['−18%', '−18%'], label: ['CO2 vs industry avg', 'CO2 к среднему по отрасли'] },
            { value: ['24/7', '24/7'], label: ['control tower', 'диспетчерская'] },
          ],
          unitLabel: ['per 40ft container', 'за 40-футовый контейнер'],
        },
        {
          kind: 'specs',
          eyebrow: ['NETWORK SPECS', 'ПАРАМЕТРЫ СЕТИ'],
          heading: ['How the network operates', 'Как работает сеть'],
          intro: [
            'Standard terms on every lane — no per-country surprises in your invoice.',
            'Стандартные условия на каждой линии — без сюрпризов по странам в счёте.',
          ],
          rows: [
            {
              title: ['Modes', 'Виды транспорта'],
              value: ['Sea · air · rail · road', 'Море · авиа · ж/д · авто'],
              note: ['Any combination under one contract', 'Любая комбинация по одному договору'],
            },
            {
              title: ['Hubs', 'Хабы'],
              value: ['Jakarta · Singapore · Dubai', 'Джакарта · Сингапур · Дубай'],
              note: ['Bonded warehouses at each hub', 'Бондырованные склады в каждом хабе'],
            },
            {
              title: ['Insurance', 'Страхование'],
              value: ['All-risk included', 'Все риски включены'],
              note: ['No waiver below a set cargo value', 'Без отказа ниже заявленной стоимости'],
            },
            {
              title: ['Docs', 'Документы'],
              value: ['Digital B/L', 'Электронный коносамент'],
              note: ['Paperless handover at origin and destination', 'Безбумажная передача на отправлении и доставке'],
            },
          ],
          certs: [
            ['ISO 9001 · ISO 28000', 'ISO 9001 · ISO 28000'],
            ['IATA · FIATA member', 'Член IATA · FIATA'],
            ['AEO certified', 'Сертификат AEO'],
          ],
        },
      ],
    },
    sustainability: {
      eyebrow: ['SUSTAINABILITY', 'УСТОЙЧИВОЕ РАЗВИТИЕ'],
      title: ['Logistics without the carbon hangover', 'Логистика без углеродного похмелья'],
      sub: [
        'Freight does not have to be a climate liability. We measure, cut and disclose emissions on every lane we run.',
        'Перевозки не обязаны быть климатическим пассивом. Мы измеряем, сокращаем и раскрываем выбросы на каждой линии.',
      ],
      sections: [
        {
          kind: 'specs',
          eyebrow: ['EMISSIONS', 'ВЫБРОСЫ'],
          heading: ['Where we stand today', 'Где мы сегодня'],
          intro: [
            'Verified per-lane figures, published annually and aligned with the GHG Protocol.',
            'Проверенные цифры по линиям, публикуем ежегодно по стандарту GHG Protocol.',
          ],
          rows: [
            {
              title: ['CO2 per TEU', 'CO2 на TEU'],
              value: ['−18% vs industry', '−18% к среднему по отрасли'],
              note: ['Verified third-party audit, 2025', 'Независимый аудит, 2025 год'],
            },
            {
              title: ['Biofuel blend', 'Биотопливо'],
              value: ['B24 on 6 lanes', 'B24 на 6 линиях'],
              note: ['Drop-in fuel, no engine retrofits', 'Прямое использование, без переоборудования'],
            },
            {
              title: ['Reporting', 'Отчётность'],
              value: ['GHG Protocol aligned', 'По стандарту GHG Protocol'],
              note: ['Scope 1–3 disclosed per shipment', 'Сферы 1–3 раскрываются на отправку'],
            },
            {
              title: ['Offset', 'Компенсация'],
              value: ['100% optional', '100% опционально'],
              note: ['Recommended only after reduction', 'Рекомендуется только после сокращения'],
            },
          ],
          certs: [
            ['GHG Protocol aligned', 'По стандарту GHG Protocol'],
            ['Smart Freight Centre member', 'Член Smart Freight Centre'],
            ['Science-based targets, 2030', 'Научно обоснованные цели, 2030'],
          ],
        },
        {
          kind: 'steps',
          eyebrow: ['DECARBONIZATION', 'ДЕКАРБОНИЗАЦИЯ'],
          heading: ['Our decarbonization path', 'Путь декарбонизации'],
          intro: [
            'Four steps in fixed order. Offsetting is the last resort, never the first move.',
            'Четыре шага в фиксированном порядке. Компенсация — крайняя мера, а не первый ход.',
          ],
          rows: [
            {
              title: ['Measure', 'Измерить'],
              summary: [
                'Every shipment gets a verified emissions figure before any claims are made.',
                'Каждая отправка получает проверенную цифру выбросов до любых заявлений.',
              ],
            },
            {
              title: ['Shift', 'Переключить'],
              summary: [
                'Move suitable cargo from air to sea and from road to rail where lanes allow.',
                'Переводим подходящие грузы с авиа на море и с авто на ж/д там, где позволяют линии.',
              ],
            },
            {
              title: ['Switch', 'Заменить'],
              summary: [
                'Adopt B24 biofuel and shore power at hubs to cut the residual footprint.',
                'Внедряем биотопливо B24 и береговое питание в хабах, чтобы снизить остаточный след.',
              ],
            },
            {
              title: ['Offset', 'Компенсировать'],
              summary: [
                'Whatever remains can be offset — with certificates shown on the same invoice.',
                'Остаток можно компенсировать — с сертификатами в том же счёте.',
              ],
            },
          ],
        },
        {
          kind: 'news',
          data: {
            eyebrow: ['ESG UPDATES', 'НОВОСТИ ESG'],
            heading: ['Sustainability newsroom', 'Новости устойчивого развития'],
            intro: [
              'Milestones, audits and partnerships — published as they happen, not once a year.',
              'Вехи, аудиты и партнёрства — публикуем по факту, а не раз в год.',
            ],
            rows: [
              {
                date: ['Mar 2026', 'Март 2026'],
                tag: ['ESG', 'ESG'],
                title: ['B24 biofuel extended to two more lanes', 'Биотопливо B24 расширено ещё на две линии'],
                summary: [
                  'The JKT→RTM and JKT→HKG rotations now run on a B24 blend, cutting well-to-wake CO2 by a fifth.',
                  'Рейсы JKT→RTM и JKT→HKG переведены на смесь B24, сокращая CO2 от скважины до выхлопа на пятую часть.',
                ],
              },
              {
                date: ['Jan 2026', 'Январь 2026'],
                tag: ['AUDIT', 'АУДИТ'],
                title: ['Third-party emissions audit confirms −18% per TEU', 'Независимый аудит подтвердил −18% CO2 на TEU'],
                summary: [
                  'An external verifier re-baselined our per-TEU footprint across all 40+ lanes.',
                  'Внешний верификатор пересчитал выбросы на TEU по всем 40+ линиям.',
                ],
              },
              {
                date: ['Nov 2025', 'Ноябрь 2025'],
                tag: ['PARTNERSHIP', 'ПАРТНЁРСТВО'],
                title: ['Shore power live at Singapore hub', 'Береговое питание запущено в хабе Сингапур'],
                summary: [
                  'Vessels at our Singapore berth now switch off auxiliary engines during turnaround.',
                  'Суда у нашего причала в Сингапуре теперь глушат вспомогательные двигатели во время обработки.',
                ],
              },
            ],
          },
        },
      ],
    },
    press: {
      eyebrow: ['PRESS', 'ПРЕССА'],
      title: ['Voltgrid in the news', 'Voltgrid в новостях'],
      sub: [
        'Announcements, coverage and media assets. The press desk answers within one business day.',
        'Анонсы, упоминания в СМИ и материалы для прессы. Пресс-служба отвечает в течение рабочего дня.',
      ],
      sections: [
        {
          kind: 'news',
          data: {
            eyebrow: ['PRESS RELEASES', 'ПРЕСС-РЕЛИЗЫ'],
            heading: ['Latest announcements', 'Последние анонсы'],
            intro: [
              'Official Voltgrid news, newest first.',
              'Официальные новости Voltgrid, сначала свежие.',
            ],
            rows: [
              {
                date: ['Jun 2026', 'Июнь 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['Voltgrid opens Sydney lane with weekly sailings', 'Voltgrid открывает линию в Сидней с еженедельными отправками'],
                summary: [
                  'The ninth-week addition to the network cuts Southeast Asia → Australia transit to 9 days.',
                  'Девятое пополнение сети сокращает транзит Юго-Восточная Азия → Австралия до 9 дней.',
                ],
              },
              {
                date: ['Apr 2026', 'Апрель 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['24/7 control tower upgraded with predictive ETA', 'Диспетчерская 24/7 получила предиктивный ETA'],
                summary: [
                  'Machine learning models now flag late arrivals an average of 46 hours before schedule breaks.',
                  'Модели машинного обучения выявляют задержки в среднем за 46 часов до срыва расписания.',
                ],
              },
              {
                date: ['Feb 2026', 'Февраль 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['Voltgrid and Bluepine Paper sign three-year contract', 'Voltgrid и Bluepine Paper подписали трёхлетний контракт'],
                summary: [
                  'The deal covers 14,000 TEU annually across four lanes, with embedded CO2 reporting.',
                  'Сделка покрывает 14 000 TEU в год по четырём линиям с встроенной отчётностью по CO2.',
                ],
              },
              {
                date: ['Jan 2026', 'Январь 2026'],
                tag: ['PRESS', 'ПРЕССА'],
                title: ['Voltgrid passes ISO 28000 security audit', 'Voltgrid прошёл аудит безопасности ISO 28000'],
                summary: [
                  'The supply-chain security certification covers all three hub warehouses and the control tower.',
                  'Сертификация безопасности цепочек поставок охватила все три складских хаба и диспетчерскую.',
                ],
              },
            ],
          },
        },
        {
          kind: 'specs',
          eyebrow: ['MEDIA', 'СМИ'],
          heading: ['Press desk details', 'Контакты пресс-службы'],
          intro: [
            'Everything a newsroom needs on deadline.',
            'Всё, что нужно редакции в дедлайн.',
          ],
          rows: [
            {
              title: ['Media kit', 'Медиакит'],
              value: ['Download in one click', 'Скачать в один клик'],
              note: ['Logos, photos of record, executive bios', 'Логотипы, фото, биографии руководства'],
            },
            {
              title: ['Press contact', 'Пресс-контакт'],
              value: ['press@voltgrid.example', 'press@voltgrid.example'],
              note: ['Direct line, no ticket queues', 'Прямая линия, без тикетов'],
            },
            {
              title: ['Response', 'Срок ответа'],
              value: ['Same business day', 'В тот же рабочий день'],
              note: ['Urgent requests jump the queue', 'Срочные запросы вне очереди'],
            },
            {
              title: ['Language', 'Языки'],
              value: ['English · Bahasa', 'Английский · индонезийский'],
              note: ['Spokespeople available in both', 'Спикеры доступны на обоих'],
            },
          ],
          certs: [
            ['Brand assets under CC-BY 4.0', 'Материалы бренда под CC-BY 4.0'],
            ['Executive interviews on request', 'Интервью с руководством по запросу'],
          ],
        },
      ],
    },
    contact: {
      eyebrow: ['CONTACT', 'КОНТАКТЫ'],
      title: ['Get a freight quote in 30 minutes', 'Получьте расчёт перевозки за 30 минут'],
      sub: [
        'Send a route or a tracking number — a named route manager replies with a firm rate inside half an hour.',
        'Пришлите маршрут или номер отправки — персональный менеджер направления ответит твёрдой ставкой за полчаса.',
      ],
      sections: [
        {
          kind: 'track',
          data: {
            eyebrow: ['TRACKING', 'ТРЕКИНГ'],
            heading: ['Where is my shipment?', 'Где мой груз?'],
            intro: [
              'Paste a tracking or B/L number and see the live position, completed legs and estimated arrival.',
              'Вставьте номер трекинга или коносамента и увидите живую позицию, пройденные этапы и расчётное прибытие.',
            ],
            placeholder: ['Tracking or B/L number', 'Номер трекинга или коносамента'],
            cta: ['Track now', 'Отследить'],
            invalidNote: ['Enter at least 4 characters.', 'Введите минимум 4 символа.'],
            stages: [
              ['Booking confirmed', 'Бронирование подтверждено'],
              ['Picked up', 'Груз принят'],
              ['In transit', 'В пути'],
              ['Delivered', 'Доставлено'],
            ],
            resultPrefix: ['Estimated arrival:', 'Расчётное прибытие:'],
          },
        },
        {
          kind: 'specs',
          eyebrow: ['SERVICE LEVEL', 'УРОВЕНЬ СЕРВИСА'],
          heading: ['What you get from day one', 'Что вы получаете с первого дня'],
          intro: [
            'No bots, no call centers reading scripts — a named human on every account.',
            'Без ботов и колл-центров по скриптам — персональный менеджер у каждого аккаунта.',
          ],
          rows: [
            {
              title: ['Quote turnaround', 'Срок расчёта'],
              value: ['< 30 minutes', '< 30 минут'],
              note: ['Firm rate, valid for 14 days', 'Твёрдая ставка, действует 14 дней'],
            },
            {
              title: ['Coverage', 'География'],
              value: ['42 countries', '42 страны'],
              note: ['Own offices in 9 of them', 'Собственные офисы в 9 из них'],
            },
            {
              title: ['Support', 'Поддержка'],
              value: ['24/7 control tower', 'Диспетчерская 24/7'],
              note: ['Human answer within 4 minutes', 'Живой ответ за 4 минуты'],
            },
            {
              title: ['Integrations', 'Интеграции'],
              value: ['ERP · API · EDI', 'ERP · API · EDI'],
              note: ['Status webhooks in and out', 'Вебхуки статусов в обе стороны'],
            },
          ],
          certs: [
            ['Onboarding in 48 hours', 'Запуск за 48 часов'],
            ['No minimum volume', 'Без минимального объёма'],
          ],
        },
      ],
    },
  },
  cta: {
    heading: [
      'Move your next shipment with full visibility',
      'Перевезите следующую отправку в полной видимости',
    ],
    text: [
      'Leave a route or a tracking number — a route manager replies with a firm quote within 30 minutes.',
      'Оставьте маршрут или номер отправки — менеджер направления ответит твёрдым расчётом за 30 минут.',
    ],
    namePlaceholder: ['Your name', 'Ваше имя'],
    contactPlaceholder: ['Work email', 'Рабочий email'],
    summaryPlaceholder: ['Route or tracking number', 'Маршрут или номер отправки'],
    submit: ['Get my quote', 'Получить расчёт'],
    sending: ['Sending…', 'Отправляем…'],
    success: [
      '✅ Received. A route manager replies within 30 minutes.',
      '✅ Принято. Менеджер направления ответит за 30 минут.',
    ],
    error: [
      'Failed to send. Please try again.',
      'Не получилось отправить. Попробуйте ещё раз.',
    ],
  },
  footer: [
    'VOLTGRID Logistics · All rights reserved.',
    'VOLTGRID Logistics · Все права защищены.',
  ],
};
