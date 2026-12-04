/**
 * Catalogue expansion, part 1: two more templates for B2B, SaaS, e-commerce, real estate, agency,
 * HoReCa and medical. Each one solves a different business task with its own composition (layout
 * variants, section mix, theme), not a recolour of the existing template. All companies, people,
 * figures and quotes are fictional; images are generated from theme colours (src/core/art.ts).
 */
import { buildTemplate, contactForm, type TemplateDecl, type TemplateInfo, type Tx } from './build';
import {
  field, formOf, img, item, link, logo, page, pageHero, person, plan, post, postsCol, product, productsCol, qa, quizForm, quizSteps, quote, service, shot, stat, step,
  type QuizStepDecl,
} from './helpers';

// ================================================================== B2B

/** Industrial manufacturer: spec-driven product index, certifications, RFQ process. Swiss grid. */
const coatings = (L: Tx): TemplateDecl => ({
  id: 'b2b-manufacturer',
  name: 'Veltrane Coatings',
  preset: 'signal',
  orgType: 'Corporation',
  adminPreset: 'catalog',
  org: { phone: '+31 10 555 0140', address: 'Europoort Industrial Park, Netherlands' },
  footer: { variant: 'statement', props: { text: L('Protective coatings specified by engineers, tested in our own lab and delivered on a fixed schedule.', 'Защитные покрытия, которые выбирают инженеры: испытаны в нашей лаборатории и поставляются строго по графику.'), legal: L('ISO 9001 · ISO 14001 · Technical data sheets available on request', 'ISO 9001 · ISO 14001 · Технические паспорта — по запросу') } },
  nav: [['/', 'Overview', 'Обзор'], ['/products', 'Product index', 'Продукция'], ['/industries', 'Industries', 'Отрасли'], ['/contact', 'Request a quote', 'Запрос цены']],
  pages: [
    page('', ['Veltrane Coatings — industrial protective coatings', 'Veltrane Coatings — промышленные защитные покрытия'], ['Anti-corrosion, fire-protective and floor coatings for steel, concrete and offshore assets. Technical support, lab testing and quotes within 48 hours.', 'Антикоррозионные, огнезащитные и напольные покрытия для стали, бетона и морских объектов. Техподдержка, испытания и расчёт цены за 48 часов.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('Industrial coatings since 1998', 'Промышленные покрытия с 1998 года'), heading: L('Coatings engineered for twenty years of service', 'Покрытия, рассчитанные на двадцать лет службы'), subheading: L('Epoxy, polyurethane and intumescent systems for bridges, plants, tanks and offshore structures — specified with your engineers, tested in our lab.', 'Эпоксидные, полиуретановые и огнезащитные системы для мостов, заводов, резервуаров и морских сооружений — подбираем с вашими инженерами и испытываем в лаборатории.'), primaryCta: link(L, ['Request a quote', 'Запросить цену'], '/contact'), secondaryCta: link(L, ['Product index', 'Каталог продукции'], '/products'), image: img(L, 'industry', 31, ['Coated steel beams in a fabrication hall', 'Окрашенные стальные балки в цехе'], true) } }],
      ['logos', { variant: 'grid', props: { heading: L('Approved and certified', 'Сертификаты и допуски'), items: ['ISO 9001', 'ISO 14001', 'ISO 12944 C5', 'NORSOK M-501', 'EN 13501-2', 'ATEX zone 1'].map((n) => logo(L, n)) } }],
      ['services', { variant: 'list', props: { eyebrow: L('Systems', 'Системы'), heading: L('Four coating systems, one technical team', 'Четыре системы покрытий — одна техническая команда'), items: [
        service(L, 'shield', ['Anti-corrosion', 'Антикоррозия'], ['Zinc-rich primers and epoxy build coats for C4–CX environments, up to 25 years to first maintenance.', 'Цинконаполненные грунты и эпоксидные слои для сред C4–CX, до 25 лет до первого ремонта.'], [['Specifications', 'Спецификации'], '/products']),
        service(L, 'bolt', ['Fire protection', 'Огнезащита'], ['Intumescent coatings for structural steel, 30 to 120 minutes of fire resistance.', 'Вспучивающиеся покрытия для металлоконструкций, огнестойкость от 30 до 120 минут.'], [['Specifications', 'Спецификации'], '/products']),
        service(L, 'factory', ['Industrial floors', 'Промышленные полы'], ['Chemical-resistant epoxy and polyurethane floors for plants and warehouses.', 'Химстойкие эпоксидные и полиуретановые полы для цехов и складов.'], [['Specifications', 'Спецификации'], '/products']),
        service(L, 'ship', ['Marine & offshore', 'Морские объекты'], ['Splash-zone and immersion systems tested to NORSOK M-501.', 'Системы для зоны переменного смачивания и погружения, испытаны по NORSOK M-501.'], [['Specifications', 'Спецификации'], '/products']),
      ] } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '2.8M m²', ['coated last year', 'покрыто за прошлый год']), stat(L, '41', ['countries supplied', 'страна поставки']), stat(L, '48 h', ['quote turnaround', 'срок расчёта цены']), stat(L, '25 yrs', ['design life (ISO 12944)', 'срок службы (ISO 12944)'])] }, style: { background: 'secondary', paddingY: 'lg', columns: 4, align: 'center' } }],
      ['process', { variant: 'timeline', props: { eyebrow: L('From drawing to delivery', 'От чертежа до поставки'), heading: L('How a request for quotation works', 'Как устроен запрос цены'), intro: L('One technical sales engineer stays with your project from the first drawing to the final inspection report.', 'Один инженер технических продаж ведёт ваш проект от первого чертежа до итогового акта инспекции.'), items: [
        step(L, ['Send drawings and environment', 'Пришлите чертежи и условия'], ['Surface area, substrate, corrosivity category and required design life.', 'Площадь, основание, категория коррозионной агрессивности и требуемый срок службы.'], ['Day 1', 'День 1']),
        step(L, ['System specification', 'Спецификация системы'], ['We propose the coating system, film thickness and consumption with data sheets.', 'Предлагаем систему, толщину слоёв и расход с техническими паспортами.'], ['Day 2', 'День 2']),
        step(L, ['Lab panel test (optional)', 'Испытание образцов (по желанию)'], ['Adhesion and salt-spray tests on your substrate in our lab.', 'Тест адгезии и солевого тумана на вашем основании в нашей лаборатории.'], ['1–3 weeks', '1–3 недели']),
        step(L, ['Production and delivery', 'Производство и поставка'], ['Batch certificates, colour matching and delivery to site or shop.', 'Сертификаты партии, подбор цвета и доставка на объект или в цех.'], ['2–4 weeks', '2–4 недели']),
      ], cta: link(L, ['Start a request', 'Отправить запрос'], '/contact') } }],
      ['faq', { variant: 'two-column', props: { heading: L('Engineers usually ask', 'Инженеры обычно спрашивают'), intro: L('Short answers; full data sheets come with every quote.', 'Короткие ответы; полные паспорта — к каждому расчёту.'), items: [
        qa(L, ['Do you supply small volumes?', 'Поставляете ли вы небольшие объёмы?'], ['Yes — from 200 litres for maintenance work, with the same batch certificates.', 'Да — от 200 литров для ремонтных работ, с теми же сертификатами партии.']),
        qa(L, ['Can you match a RAL or NCS colour?', 'Можно подобрать цвет по RAL или NCS?'], ['Any RAL, NCS or custom colour for topcoats; samples ship within five days.', 'Любой цвет RAL, NCS или по образцу для финишных слоёв; выкрасы — за пять дней.']),
        qa(L, ['Do you send an inspector to site?', 'Присылаете ли вы инспектора на объект?'], ['Our NACE-certified inspectors can audit surface preparation and application.', 'Наши инспекторы с сертификатом NACE проверяют подготовку поверхности и нанесение.']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('Have drawings ready?', 'Чертежи уже готовы?'), text: L('Send them with the environment and target design life — we reply with a specification and price in 48 hours.', 'Пришлите их с условиями эксплуатации и сроком службы — ответим спецификацией и ценой за 48 часов.'), cta: link(L, ['Request a quote', 'Запросить цену'], '/contact') } }],
    ]),
    page('products', ['Product index — Veltrane Coatings', 'Каталог продукции — Veltrane Coatings'], ['Primers, build coats, topcoats and intumescent coatings with volume solids, dry film thickness and approvals. Data sheets on request.', 'Грунты, промежуточные и финишные слои, огнезащита: сухой остаток, толщина плёнки и допуски. Технические паспорта — по запросу.'], [
      pageHero(L, ['Product index', 'Каталог'], ['Products and specifications', 'Продукция и спецификации'], ['Indicative values; every project receives its own specification.', 'Ориентировочные значения; для каждого проекта готовим отдельную спецификацию.'], 'editorial'),
      ['catalog', { variant: 'list', props: { heading: L('All products', 'Вся продукция'), collection: 'products', limit: 0, showPrice: false } }],
    ]),
    page('industries', ['Industries we coat — Veltrane Coatings', 'Отрасли и объекты — Veltrane Coatings'], ['Bridges, energy, oil and gas tanks, food plants and logistics warehouses: proven coating systems and typical service life per industry.', 'Мосты, энергетика, резервуары, пищевые заводы и склады: проверенные системы покрытий и типичный срок службы для каждой отрасли.'], [
      pageHero(L, ['Industries', 'Отрасли'], ['Where our systems work', 'Где работают наши системы'], undefined, 'editorial'),
      ['features', { variant: 'list', props: { heading: L('Typical assets', 'Типичные объекты'), intro: L('Each industry has its own standard system, adjusted to your site.', 'Для каждой отрасли — своя базовая система, адаптированная к объекту.'), items: [
        item(L, 'globe', ['Bridges and infrastructure', 'Мосты и инфраструктура'], ['Three-coat systems, 25 years to first maintenance.', 'Трёхслойные системы, 25 лет до первого ремонта.']),
        item(L, 'bolt', ['Energy and utilities', 'Энергетика'], ['Wind towers, substations and pipe racks.', 'Ветровые башни, подстанции и эстакады.']),
        item(L, 'box', ['Storage tanks', 'Резервуары'], ['Internal linings for fuels, water and chemicals.', 'Внутренние покрытия для топлива, воды и химии.']),
        item(L, 'utensils', ['Food and beverage', 'Пищевая промышленность'], ['Hygienic floors and wall coatings, easy to clean.', 'Гигиеничные полы и стены, легко моются.']),
      ] } }],
      ['gallery', { variant: 'feature', props: { heading: L('Recent projects', 'Недавние проекты'), items: [
        shot(L, 'industry', 32, ['Road bridge after recoating', 'Автомобильный мост после перекраски'], ['Road bridge, 18,000 m²', 'Мост, 18 000 м²']),
        shot(L, 'industry', 33, ['Fuel tank farm', 'Резервуарный парк'], ['Tank farm linings', 'Резервуарный парк']),
        shot(L, 'industry', 34, ['Warehouse epoxy floor', 'Эпоксидный пол склада'], ['Warehouse floor', 'Пол склада']),
        shot(L, 'industry', 35, ['Offshore platform deck', 'Палуба морской платформы'], ['Offshore deck', 'Морская платформа']),
        shot(L, 'industry', 36, ['Steel frame with fire protection', 'Каркас с огнезащитой'], ['Fire protection, R90', 'Огнезащита R90']),
      ] } }],
    ]),
    page('contact', ['Request a quote — Veltrane Coatings', 'Запрос цены — Veltrane Coatings'], ['Send your drawings, surface area and environment. A technical sales engineer replies with a specification and price within 48 hours.', 'Пришлите чертежи, площадь и условия эксплуатации. Инженер ответит спецификацией и ценой в течение 48 часов.'], [
      pageHero(L, ['Request a quote', 'Запрос цены'], ['Tell us about the asset', 'Расскажите об объекте'], ['Drawings can be sent by email after the form.', 'Чертежи можно прислать по почте после отправки формы.']),
      ['contact', { variant: 'cards', props: { heading: L('Quote request', 'Запрос цены'), form: 'contact' } }],
    ]),
  ],
  collections: [
    productsCol(L, 'products', ['Products', 'Продукция'], [
      product(L, 'vt-zinc-primer', ['VT Zinc 80 primer', 'Грунт VT Zinc 80'], ['Zinc-rich epoxy primer, 80% zinc, 60–80 µm.', 'Цинконаполненный эпоксидный грунт, 80% цинка, 60–80 мкм.'], 'Primers', 'On request', 0, 'industry', 41),
      product(L, 'vt-epoxy-build', ['VT Epoxy 300 build coat', 'Промежуточный слой VT Epoxy 300'], ['High-build epoxy, 150–300 µm in one coat.', 'Толстослойный эпоксид, 150–300 мкм за один слой.'], 'Build coats', 'On request', 0, 'industry', 42),
      product(L, 'vt-pu-topcoat', ['VT Polyurethane topcoat', 'Финиш VT Polyurethane'], ['UV-stable gloss topcoat, any RAL colour.', 'Финишный слой, стойкий к УФ, любой цвет RAL.'], 'Topcoats', 'On request', 0, 'industry', 43),
      product(L, 'vt-fireguard-120', ['VT FireGuard 120', 'Огнезащита VT FireGuard 120'], ['Intumescent coating, up to R120 for steel sections.', 'Вспучивающееся покрытие, до R120 для металлоконструкций.'], 'Fire protection', 'On request', 0, 'industry', 44),
      product(L, 'vt-floor-pu', ['VT Floor PU 4 mm', 'Пол VT Floor PU 4 мм'], ['Self-levelling polyurethane floor for food plants.', 'Самовыравнивающийся полиуретановый пол для пищевых производств.'], 'Floors', 'On request', 0, 'industry', 45),
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'company', ['Company', 'Компания']), field.select(L, 'environment', ['Corrosivity category', 'Категория агрессивности'], ['C3', 'C4', 'C5', 'CX', 'Im1–Im3']), field.text(L, 'area', ['Surface area, m²', 'Площадь, м²'], false, 40)])],
});

/** Freight forwarder: instant quote calculator, bento services, testimonials. */
const logistics = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'mode', question: ['How should it travel?', 'Каким транспортом везём?'], options: [[['Sea freight', 'Море'], 0], [['Air freight', 'Авиа'], 1800], [['Road (FTL/LTL)', 'Авто (FTL/LTL)'], 300], [['Rail', 'Ж/д'], 600]] },
    { field: 'volume', question: ['What volume?', 'Какой объём?'], options: [[['Up to 5 m³ (LCL)', 'До 5 м³ (сборный)'], 0], [['20ft container', 'Контейнер 20 футов'], 900], [['40ft container', 'Контейнер 40 футов'], 1500], [['Several containers', 'Несколько контейнеров'], 3200]] },
    { field: 'lane', question: ['Which lane?', 'Какое направление?'], options: [[['Asia → Europe', 'Азия → Европа'], 1200], [['Europe → Middle East', 'Европа → Ближний Восток'], 800], [['Within Europe', 'Внутри Европы'], 200], [['Americas', 'Америка'], 1600]] },
    { field: 'timing', question: ['When is the cargo ready?', 'Когда груз будет готов?'], options: [[['This week', 'На этой неделе'], 0], [['In 2–4 weeks', 'Через 2–4 недели'], 0], [['Planning ahead', 'Планирую заранее'], 0]] },
  ];
  return {
    id: 'b2b-logistics',
    name: 'Corlund Logistics',
    preset: 'graphite',
    themePatch: { colors: { primary: '#1F2937', secondary: '#0F172A', accent: '#B45309', background: '#FFFFFF', surface: '#F4F4F5', text: '#111827', muted: '#4B5563' }, radius: 'md' },
    orgType: 'Corporation',
    adminPreset: 'landing',
    org: { phone: '+48 58 555 0190', address: 'Port of Gdańsk, Poland' },
    header: { variant: 'floating' },
    nav: [['/', 'Freight', 'Перевозки'], ['/#quote', 'Instant quote', 'Расчёт'], ['/services', 'Services', 'Услуги'], ['/contact', 'Contact', 'Контакты']],
    pages: [
      page('', ['Corlund Logistics — freight forwarding with live quotes', 'Corlund Logistics — экспедирование с мгновенным расчётом'], ['Sea, air, road and rail freight between Asia, Europe and the Middle East. Indicative quote in one minute, customs clearance and tracking.', 'Морские, авиа, авто и ж/д перевозки между Азией, Европой и Ближним Востоком. Расчёт за минуту, таможня и отслеживание.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Forwarding for importers and manufacturers', 'Экспедирование для импортёров и производителей'), heading: L('Your cargo, priced in one minute and tracked to the door', 'Цена перевозки за минуту и отслеживание до двери'), subheading: L('Book sea, air, road or rail freight with one team that also handles customs, insurance and warehousing.', 'Морские, авиа, авто и ж/д перевозки, таможня, страхование и склад — одна команда.'), primaryCta: link(L, ['Get an instant quote', 'Рассчитать стоимость'], '#quote'), secondaryCta: link(L, ['Our services', 'Наши услуги'], '/services'), image: img(L, 'industry', 51, ['Container terminal with gantry cranes', 'Контейнерный терминал с кранами'], true) } }],
        ['stats', { variant: 'cards', props: { items: [stat(L, '18,400', ['TEU moved last year', 'TEU перевезено за год']), stat(L, '96%', ['on-time delivery', 'доставок в срок']), stat(L, '64', ['partner ports', 'порта-партнёра']), stat(L, '24/7', ['shipment tracking', 'отслеживание грузов'])] }, style: { background: 'surface', paddingY: 'md', columns: 4, align: 'left' } }],
        ['features', { variant: 'bento', props: { eyebrow: L('One partner', 'Один партнёр'), heading: L('Everything between the factory and your warehouse', 'Всё между заводом и вашим складом'), items: [
          item(L, 'ship', ['Sea freight FCL & LCL', 'Морские перевозки FCL и LCL'], ['Weekly consolidations from Shanghai, Ningbo, Shenzhen and Ho Chi Minh City with fixed transit times.', 'Еженедельные сборные отправки из Шанхая, Нинбо, Шэньчжэня и Хошимина с фиксированным транзитом.']),
          item(L, 'bolt', ['Air freight', 'Авиаперевозки'], ['Urgent parts in 3–5 days door to door.', 'Срочные запчасти за 3–5 дней от двери до двери.']),
          item(L, 'truck', ['Road & rail', 'Авто и ж/д'], ['FTL and LTL across Europe, block trains from China.', 'FTL и LTL по Европе, контейнерные поезда из Китая.']),
          item(L, 'shield', ['Customs & insurance', 'Таможня и страхование'], ['Brokerage in 14 countries and all-risk cargo cover arranged with every booking.', 'Брокеридж в 14 странах и страхование груза от всех рисков при каждом бронировании.']),
          item(L, 'box', ['Warehousing', 'Складская логистика'], ['Bonded storage and pick & pack in Gdańsk.', 'Таможенный склад и комплектация в Гданьске.']),
          item(L, 'chart', ['Live tracking', 'Отслеживание'], ['Milestones and documents in one link.', 'Этапы и документы по одной ссылке.']),
        ] } }],
        ['quiz', { variant: 'wide', attrs: { id: 'quote', className: '', data: {} }, props: { eyebrow: L('Instant quote', 'Мгновенный расчёт'), heading: L('Estimate your shipment', 'Оцените стоимость перевозки'), intro: L('Indicative door-to-door price in EUR; a forwarder confirms the final rate within four working hours.', 'Ориентировочная цена «от двери до двери» в евро; экспедитор подтвердит ставку в течение четырёх рабочих часов.'), form: 'quote', basePrice: 650, currency: L('€'), steps: quizSteps(L, steps), finalTitle: L('Where should we send the confirmed rate?', 'Куда отправить подтверждённую ставку?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How booking works', 'Как проходит бронирование'), heading: L('Four steps, one contact person', 'Четыре шага, один менеджер'), items: [
          step(L, ['Quote', 'Расчёт'], ['Instant estimate, confirmed rate within four hours.', 'Мгновенная оценка, подтверждённая ставка за четыре часа.']),
          step(L, ['Booking', 'Бронирование'], ['We reserve space and send pickup instructions.', 'Резервируем место и отправляем инструкции по забору груза.']),
          step(L, ['Transit', 'Перевозка'], ['Tracking link with milestones and documents.', 'Ссылка на отслеживание с этапами и документами.']),
          step(L, ['Delivery', 'Доставка'], ['Customs cleared and delivered to your dock.', 'Растаможено и доставлено к вашей рампе.']),
        ] } }],
        ['testimonials', { variant: 'spotlight', props: { heading: L('Shippers on working with us', 'Отзывы грузоотправителей'), items: [
          quote(L, ['Corlund moved our whole spring collection from Ningbo during the peak season without a single missed sailing.', 'Corlund перевёз всю нашу весеннюю коллекцию из Нинбо в пиковый сезон — без единого пропущенного рейса.'], ['Joanna Wiśniak', 'Иоанна Вишняк'], ['Supply chain lead, home textiles importer', 'Руководитель цепочки поставок, импортёр домашнего текстиля']),
          quote(L, ['Quotes come back the same morning — that alone saves us a day per order.', 'Ставки приходят в то же утро — это экономит нам день на каждом заказе.'], ['Tomas Berg', 'Томас Берг'], ['Purchasing manager, machinery parts', 'Менеджер по закупкам, запчасти для станков']),
          quote(L, ['Customs paperwork used to be our bottleneck. Now we simply forward the invoice.', 'Таможенные документы были узким местом. Теперь мы просто пересылаем инвойс.'], ['Leyla Arslan', 'Лейла Арслан'], ['Owner, furniture e-commerce', 'Владелец интернет-магазина мебели']),
        ] } }],
        ['faq', { variant: 'grid', props: { heading: L('Shipping questions', 'Вопросы о перевозках'), items: [
          qa(L, ['Is the online price final?', 'Онлайн-цена окончательная?'], ['It is an indicative rate; we confirm the final price in writing before booking.', 'Это ориентировочная ставка; окончательную цену подтверждаем письменно до бронирования.']),
          qa(L, ['Do you handle dangerous goods?', 'Возите ли вы опасные грузы?'], ['Yes, IMDG and IATA DG classes 2–9 with certified staff.', 'Да, классы IMDG и IATA 2–9, с сертифицированными специалистами.']),
          qa(L, ['What documents do I need?', 'Какие документы нужны?'], ['Commercial invoice and packing list; we prepare the rest.', 'Инвойс и упаковочный лист; остальное готовим мы.']),
          qa(L, ['Can you insure the cargo?', 'Можно застраховать груз?'], ['All-risk cover at 0.25% of the cargo value, issued with the booking.', 'Страхование от всех рисков — 0,25% от стоимости груза, оформляется при бронировании.']),
        ] } }],
      ]),
      page('services', ['Freight services — Corlund Logistics', 'Услуги — Corlund Logistics'], ['Sea, air, road and rail freight, customs brokerage, cargo insurance and bonded warehousing in Gdańsk — what is included and typical transit times.', 'Море, авиа, авто и ж/д, таможенное оформление, страхование и таможенный склад в Гданьске — что входит и типичные сроки.'], [
        pageHero(L, ['Services', 'Услуги'], ['Freight services and transit times', 'Услуги и сроки доставки']),
        ['pricing', { variant: 'table', props: { heading: L('What is included', 'Что входит'), intro: L('Typical transit Asia → Central Europe.', 'Типичный транзит Азия → Центральная Европа.'), items: [
          plan(L, ['Sea LCL', 'Море LCL'], ['35–45', '35–45'], ['days', 'дней'], ['Door-to-door\nCustoms clearance\nTracking link', 'От двери до двери\nТаможенное оформление\nСсылка на отслеживание'], [['Get a quote', 'Рассчитать'], '/#quote']),
          plan(L, ['Sea FCL', 'Море FCL'], ['30–38', '30–38'], ['days', 'дней'], ['Door-to-door\nCustoms clearance\nTracking link\nCargo insurance', 'От двери до двери\nТаможенное оформление\nСсылка на отслеживание\nСтрахование груза'], [['Get a quote', 'Рассчитать'], '/#quote'], true),
          plan(L, ['Rail', 'Ж/д'], ['18–24', '18–24'], ['days', 'дня'], ['Door-to-door\nCustoms clearance\nTracking link\nCargo insurance', 'От двери до двери\nТаможенное оформление\nСсылка на отслеживание\nСтрахование груза'], [['Get a quote', 'Рассчитать'], '/#quote']),
          plan(L, ['Air', 'Авиа'], ['3–5', '3–5'], ['days', 'дней'], ['Door-to-door\nCustoms clearance\nTracking link\nCargo insurance\nPriority handling', 'От двери до двери\nТаможенное оформление\nСсылка на отслеживание\nСтрахование груза\nПриоритетная обработка'], [['Get a quote', 'Рассчитать'], '/#quote']),
        ] } }],
        ['about', { variant: 'image-left', props: { eyebrow: L('Bonded warehouse', 'Таможенный склад'), heading: L('12,000 m² next to the container terminal', '12 000 м² рядом с контейнерным терминалом'), body: L('Store goods duty-suspended until they are sold, and ship to customers across the EU from one hub.\n\nPick & pack, labelling and returns handling are available for e-commerce clients.', 'Храните товар без уплаты пошлин до продажи и отправляйте клиентам по всему ЕС из одного хаба.\n\nДля интернет-магазинов — комплектация, маркировка и обработка возвратов.'), image: img(L, 'industry', 52, ['Racks inside the bonded warehouse', 'Стеллажи на таможенном складе']) } }],
      ]),
      page('contact', ['Contact Corlund Logistics', 'Контакты Corlund Logistics'], ['Talk to a freight forwarder about a shipment, a long-term contract or customs clearance. We answer within four working hours.', 'Поговорите с экспедитором о перевозке, долгосрочном контракте или таможне. Отвечаем в течение четырёх рабочих часов.'], [
        pageHero(L, ['Contact', 'Контакты'], ['Talk to a forwarder', 'Свяжитесь с экспедитором']),
        ['contact', { variant: 'split', props: { heading: L('Send a message', 'Написать нам'), intro: L('For a fast quote, include the pickup city, delivery city and cargo volume.', 'Для быстрого расчёта укажите город отправки, город доставки и объём груза.'), form: 'contact' } }],
      ]),
    ],
    forms: [contactForm(L, [field.text(L, 'company', ['Company', 'Компания'])]), quizForm(L, 'quote', steps, ['Send me the rate', 'Получить ставку'], ['Thank you! A forwarder will confirm the rate within four working hours.', 'Спасибо! Экспедитор подтвердит ставку в течение четырёх рабочих часов.'])],
  };
};

// ================================================================== SaaS

/** Developer / AI platform: dark contrast, bento, comparison table, changelog. */
const devPlatform = (L: Tx): TemplateDecl => ({
  id: 'saas-dev-platform',
  name: 'Vantile AI',
  preset: 'carbon',
  orgType: 'SoftwareApplication',
  adminPreset: 'blog',
  header: { variant: 'floating' },
  footer: { variant: 'minimal', props: { legal: L('Status page and security overview on request', 'Страница статуса и описание мер безопасности — по запросу') } },
  nav: [['/', 'Platform', 'Платформа'], ['/pricing', 'Pricing', 'Цены'], ['/changelog', 'Changelog', 'Изменения'], ['/contact', 'Talk to us', 'Связаться']],
  pages: [
    page('', ['Vantile AI — inference API for production apps', 'Vantile AI — API инференса для продакшена'], ['Run open models behind one API with streaming, function calling and per-request cost limits. EU and US regions, 99.95% uptime SLA.', 'Открытые модели за одним API: стриминг, вызов функций и лимит стоимости на запрос. Регионы ЕС и США, SLA 99,95%.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('v4 API · now with batch inference', 'API v4 · теперь с пакетным инференсом'), heading: L('One API for every open model you ship', 'Один API для всех открытых моделей в продакшене'), subheading: L('Streaming, function calling, structured output and hard cost limits per request — deployed in the EU or US in minutes.', 'Стриминг, вызов функций, структурированный ответ и жёсткий лимит стоимости на запрос — запуск в ЕС или США за минуты.'), primaryCta: link(L, ['Get an API key', 'Получить ключ API'], '/pricing'), secondaryCta: link(L, ['Read the changelog', 'Журнал изменений'], '/changelog'), image: img(L, 'abstract', 61, ['Latency chart of the inference API', 'График задержки API инференса'], true) } }],
      ['features', { variant: 'bento', props: { eyebrow: L('Platform', 'Платформа'), heading: L('Built for teams that measure latency in milliseconds', 'Для команд, которые считают задержку в миллисекундах'), items: [
        item(L, 'bolt', ['Streaming in under 180 ms', 'Первый токен быстрее 180 мс'], ['Time to first token at p50 across 40 models, with automatic routing to the closest GPU pool.', 'Время до первого токена (p50) для 40 моделей, с автоматической маршрутизацией к ближайшему пулу GPU.']),
        item(L, 'code', ['OpenAI-compatible', 'Совместим с OpenAI'], ['Change the base URL, keep your SDK.', 'Смените адрес API — SDK оставьте прежним.']),
        item(L, 'lock', ['Zero data retention', 'Без хранения данных'], ['Prompts are never stored or used for training.', 'Запросы не сохраняются и не используются для обучения.']),
        item(L, 'chart', ['Hard cost limits', 'Жёсткие лимиты затрат'], ['Set a maximum spend per key, per user or per request and get alerts before you reach it.', 'Ограничьте расходы на ключ, пользователя или запрос и получайте уведомления заранее.']),
        item(L, 'globe', ['EU and US regions', 'Регионы ЕС и США'], ['Data stays in the region you choose.', 'Данные остаются в выбранном регионе.']),
        item(L, 'cpu', ['Batch inference', 'Пакетный инференс'], ['Half price for jobs that can wait 24 hours.', 'Половина цены для задач, которые могут подождать сутки.']),
      ] } }],
      ['process', { variant: 'cards', props: { eyebrow: L('Quickstart', 'Быстрый старт'), heading: L('From sign-up to first response in three steps', 'От регистрации до первого ответа — три шага'), items: [
        step(L, ['Create a key', 'Создайте ключ'], ['Free tier with 1M tokens per month, no card required.', 'Бесплатный уровень: 1 млн токенов в месяц, без карты.'], ['1 minute', '1 минута']),
        step(L, ['Point your SDK', 'Подключите SDK'], ['Set the base URL in the SDK you already use.', 'Укажите адрес API в SDK, который вы уже используете.'], ['2 minutes', '2 минуты']),
        step(L, ['Choose a model', 'Выберите модель'], ['Switch models with one parameter and compare cost.', 'Меняйте модель одним параметром и сравнивайте цену.'], ['Instant', 'Сразу']),
      ] } }],
      ['columns', { variant: 'wide-left', props: { eyebrow: L('Developers', 'Разработчикам'), heading: L('Everything you need to integrate', 'Всё для интеграции'), cols: [
        { blocks: [{ kind: 'heading', text: L('Official SDKs and tools', 'Официальные SDK и инструменты') }, { kind: 'text', text: L('Use the client you already have: the API speaks the OpenAI wire format, with streaming and function calling.', 'Используйте привычный клиент: API совместим с форматом OpenAI, поддерживает стриминг и вызов функций.') }, { kind: 'list', text: L('Python and TypeScript SDKs\nGo and Rust examples\ncURL and Postman collection\nTerraform provider for keys and limits', 'SDK для Python и TypeScript\nПримеры на Go и Rust\ncURL и коллекция Postman\nTerraform-провайдер для ключей и лимитов') }] },
        { blocks: [{ kind: 'heading', text: L('Operations', 'Эксплуатация') }, { kind: 'list', text: L('Per-key cost limits\nEU or US data region\nUsage export as CSV', 'Лимиты затрат на ключ\nРегион данных ЕС или США\nВыгрузка использования в CSV') }, { kind: 'link', link: { label: L('Compare plans', 'Сравнить тарифы'), href: '/pricing' } }] },
      ] } }],
      ['pricing', { variant: 'table', props: { heading: L('Simple usage pricing', 'Простая оплата за использование'), intro: L('Pay per million tokens; volume discounts start automatically.', 'Оплата за миллион токенов; скидки за объём включаются автоматически.'), items: [
        plan(L, ['Free', 'Бесплатно'], ['$0', '$0'], ['/mo', '/мес'], ['1M tokens per month\nCommunity support\nEU or US region', '1 млн токенов в месяц\nПоддержка сообщества\nРегион ЕС или США'], [['Get a key', 'Получить ключ'], '/contact']),
        plan(L, ['Scale', 'Scale'], ['$0.40', '$0.40'], ['/1M tokens', '/1 млн токенов'], ['1M tokens per month\nEU or US region\nBatch inference\nHard cost limits\nEmail support', '1 млн токенов в месяц\nРегион ЕС или США\nПакетный инференс\nЖёсткие лимиты затрат\nПоддержка по почте'], [['Start Scale', 'Подключить Scale'], '/contact'], true),
        plan(L, ['Enterprise', 'Enterprise'], ['Custom', 'Договорная'], ['', ''], ['EU or US region\nBatch inference\nHard cost limits\nDedicated GPUs\n99.95% SLA\nSSO and audit log', 'Регион ЕС или США\nПакетный инференс\nЖёсткие лимиты затрат\nВыделенные GPU\nSLA 99,95%\nSSO и журнал аудита'], [['Contact sales', 'Связаться с отделом продаж'], '/contact']),
      ] } }],
      ['faq', { variant: 'grid', props: { heading: L('Developer FAQ', 'Вопросы разработчиков'), items: [
        qa(L, ['Do you train on my data?', 'Вы обучаете модели на моих данных?'], ['No. Requests are processed in memory and never stored.', 'Нет. Запросы обрабатываются в памяти и не сохраняются.']),
        qa(L, ['Can I bring my own fine-tuned model?', 'Можно загрузить свою дообученную модель?'], ['Yes, on Scale and Enterprise: upload weights and we serve them on dedicated GPUs.', 'Да, на Scale и Enterprise: загрузите веса, и мы развернём их на выделенных GPU.']),
        qa(L, ['What happens at the cost limit?', 'Что происходит при достижении лимита?'], ['Requests return a clear 402 error; nothing is billed above the limit.', 'Запросы возвращают понятную ошибку 402; сверх лимита ничего не списывается.']),
        qa(L, ['Is there an SLA on the free tier?', 'Есть ли SLA на бесплатном уровне?'], ['The SLA applies to Scale and Enterprise plans.', 'SLA действует на тарифах Scale и Enterprise.']),
      ] } }],
      ['news', { variant: 'list', props: { heading: L('Latest releases', 'Последние релизы'), collection: 'news', limit: 3, allLink: link(L, ['Full changelog', 'Весь журнал изменений'], '/changelog') } }],
      ['cta', { variant: 'card', props: { heading: L('Ship your first request today', 'Отправьте первый запрос уже сегодня'), text: L('Free tier, no credit card, OpenAI-compatible.', 'Бесплатный уровень, без карты, совместимость с OpenAI.'), cta: link(L, ['Get an API key', 'Получить ключ API'], '/pricing'), secondaryCta: link(L, ['Talk to an engineer', 'Поговорить с инженером'], '/contact') } }],
    ]),
    page('pricing', ['Pricing — Vantile AI inference API', 'Цены — API инференса Vantile AI'], ['Free tier with 1M tokens a month, usage pricing from $0.40 per million tokens, enterprise plans with dedicated GPUs and a 99.95% SLA.', 'Бесплатно 1 млн токенов в месяц, оплата от $0,40 за миллион токенов, корпоративные тарифы с выделенными GPU и SLA 99,95%.'], [
      pageHero(L, ['Pricing', 'Цены'], ['Pay for tokens, not for idle GPUs', 'Платите за токены, а не за простаивающие GPU'], ['Batch jobs cost half; volume discounts apply automatically.', 'Пакетные задачи — за полцены; скидки за объём включаются сами.']),
      ['pricing', { variant: 'compact', props: { heading: L('Plans', 'Тарифы'), items: [
        plan(L, ['Free', 'Бесплатно'], ['$0', '$0'], ['/mo', '/мес'], ['1M tokens\nCommunity support', '1 млн токенов\nПоддержка сообщества'], [['Get a key', 'Получить ключ'], '/contact']),
        plan(L, ['Scale', 'Scale'], ['$0.40', '$0.40'], ['/1M tokens', '/1 млн токенов'], ['Batch inference\nCost limits\nEmail support', 'Пакетный инференс\nЛимиты затрат\nПоддержка по почте'], [['Start Scale', 'Подключить Scale'], '/contact'], true),
        plan(L, ['Enterprise', 'Enterprise'], ['Custom', 'Договорная'], ['', ''], ['Dedicated GPUs\n99.95% SLA\nSSO', 'Выделенные GPU\nSLA 99,95%\nSSO'], [['Contact sales', 'Связаться с продажами'], '/contact']),
      ] } }],
      ['faq', { variant: 'accordion', props: { heading: L('Billing questions', 'Вопросы об оплате'), items: [
        qa(L, ['How are tokens counted?', 'Как считаются токены?'], ['Input and output tokens are billed separately at the model’s rate.', 'Входные и выходные токены оплачиваются отдельно по тарифу модели.']),
        qa(L, ['Can I pay by invoice?', 'Можно платить по счёту?'], ['Yes, from $500 per month with annual commitment.', 'Да, от $500 в месяц при годовом обязательстве.']),
      ] } }],
    ]),
    page('changelog', ['Changelog — Vantile AI platform updates', 'Журнал изменений — обновления Vantile AI'], ['Every release of the Vantile AI inference API: new models, latency improvements, SDK changes and deprecations, newest first.', 'Каждый релиз API Vantile AI: новые модели, ускорения, изменения SDK и устаревшие функции — сначала новые.'], [
      pageHero(L, ['Changelog', 'Изменения'], ['What shipped recently', 'Что вышло недавно'], undefined, 'editorial'),
      ['news', { variant: 'list', props: { heading: L('Releases', 'Релизы'), collection: 'news', limit: 0 } }],
    ]),
    page('contact', ['Talk to the Vantile AI team', 'Связаться с командой Vantile AI'], ['Questions about enterprise plans, dedicated GPUs, data residency or migration from another provider — an engineer answers within one business day.', 'Корпоративные тарифы, выделенные GPU, хранение данных или переход от другого провайдера — инженер ответит в течение рабочего дня.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Talk to an engineer, not a script', 'Поговорите с инженером, а не со скриптом']),
      ['contact', { variant: 'centered', props: { heading: L('Tell us about your workload', 'Расскажите о нагрузке'), intro: L('Model, expected tokens per month and target region help us answer faster.', 'Модель, ожидаемый объём токенов и регион помогут ответить быстрее.'), form: 'contact' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'news', ['Changelog', 'Изменения'], [
      post(L, 'batch-inference', '2026-11-18', ['Batch inference at half price', 'Пакетный инференс за полцены'], ['Submit up to 50,000 requests per job and get results within 24 hours.', 'До 50 000 запросов в одном задании, результаты в течение суток.'], 62, ['Batch jobs run on spare capacity and cost 50% of the regular rate. Results are available through the API and as a downloadable file.', 'Пакетные задания выполняются на свободных мощностях и стоят 50% от обычной цены. Результаты доступны через API и в виде файла.']),
      post(L, 'eu-region-latency', '2026-11-04', ['EU region: 22% lower latency', 'Регион ЕС: задержка ниже на 22%'], ['New GPU pool in Frankfurt shortens time to first token for European users.', 'Новый пул GPU во Франкфурте сокращает время до первого токена для пользователей в Европе.'], 63, ['Requests from the EU are now routed to the Frankfurt pool by default. No configuration change is required.', 'Запросы из ЕС теперь по умолчанию идут в пул во Франкфурте. Менять настройки не нужно.']),
      post(L, 'structured-output', '2026-10-21', ['Structured output for every model', 'Структурированный ответ для всех моделей'], ['Pass a JSON schema and receive guaranteed valid JSON.', 'Передайте JSON-схему и получите гарантированно валидный JSON.'], 64, ['Structured output is now supported by all 40 hosted models through constrained decoding.', 'Структурированный ответ теперь поддерживают все 40 моделей благодаря ограниченному декодированию.']),
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'company', ['Company', 'Компания']), field.select(L, 'volume', ['Tokens per month', 'Токенов в месяц'], ['< 10M', '10–100M', '100M–1B', '> 1B'])])],
});

/** B2B analytics: ROI-led, customer stories, compact pricing, cards contact. */
const analytics = (L: Tx): TemplateDecl => ({
  id: 'saas-analytics',
  name: 'Tallyfold',
  preset: 'plum',
  orgType: 'SoftwareApplication',
  adminPreset: 'blog',
  nav: [['/', 'Product', 'Продукт'], ['/customers', 'Customer stories', 'Истории клиентов'], ['/pricing', 'Pricing', 'Цены'], ['/contact', 'Book a demo', 'Демо']],
  pages: [
    page('', ['Tallyfold — revenue analytics for B2B finance teams', 'Tallyfold — аналитика выручки для финансовых команд B2B'], ['Connect billing, CRM and accounting in an afternoon. Forecast revenue, churn and cash with board-ready reports that update themselves.', 'Подключите биллинг, CRM и учёт за полдня. Прогноз выручки, оттока и денег с отчётами для совета директоров, которые обновляются сами.'], [
      ['hero', { variant: 'split', props: { eyebrow: L('For CFOs and RevOps', 'Для финансовых директоров и RevOps'), heading: L('Close the month in two days, not two weeks', 'Закрывайте месяц за два дня, а не за две недели'), subheading: L('Tallyfold reconciles billing, CRM and accounting automatically, so your team spends time on decisions instead of spreadsheets.', 'Tallyfold автоматически сводит биллинг, CRM и бухгалтерию, и команда занимается решениями, а не таблицами.'), primaryCta: link(L, ['Book a demo', 'Заказать демо'], '/contact'), secondaryCta: link(L, ['Read customer stories', 'Истории клиентов'], '/customers'), image: img(L, 'abstract', 71, ['Revenue dashboard with cohort chart', 'Панель выручки с когортным графиком'], true) } }],
      ['stats', { variant: 'cards', props: { heading: L('Measured results across 300+ customers', 'Измеренные результаты у 300+ клиентов'), items: [stat(L, '−78%', ['time spent on month-end close', 'времени на закрытие месяца']), stat(L, '4.1×', ['ROI in the first year', 'окупаемость в первый год']), stat(L, '±2%', ['forecast accuracy', 'точность прогноза']), stat(L, '6 wks', ['median payback', 'медианная окупаемость'])] }, style: { background: 'surface', paddingY: 'lg', columns: 4, align: 'left' } }],
      ['testimonials', { variant: 'spotlight', props: { items: [
        quote(L, ['We replaced 14 spreadsheets and two analysts’ worth of manual work. Board packs now take an hour.', 'Мы заменили 14 таблиц и ручную работу двух аналитиков. Пакет для совета директоров теперь готовится за час.'], ['Rachel Imoru', 'Рэйчел Иморо'], ['CFO, Brightwater Payroll', 'Финансовый директор, Brightwater Payroll']),
        quote(L, ['Churn forecasts were within 1.5% for four quarters in a row.', 'Прогноз оттока четыре квартала подряд отклонялся не более чем на 1,5%.'], ['Daniel Ferreira', 'Даниэл Феррейра'], ['VP Finance, Kestrin Freight', 'Вице-президент по финансам, Kestrin Freight']),
        quote(L, ['Setup took one afternoon with their solutions engineer.', 'Настройка заняла полдня вместе с их инженером.'], ['Hana Sato', 'Хана Сато'], ['RevOps lead, Fernhollow HR', 'Руководитель RevOps, Fernhollow HR']),
      ] } }],
      ['services', { variant: 'list', props: { eyebrow: L('Use cases', 'Сценарии'), heading: L('One model of revenue for every team', 'Единая модель выручки для всех команд'), items: [
        service(L, 'chart', ['Revenue forecasting', 'Прогноз выручки'], ['Driver-based forecasts for ARR, expansion and churn, updated daily from billing.', 'Прогноз ARR, расширений и оттока на основе драйверов, обновляется ежедневно из биллинга.'], [['See a story', 'Пример'], '/customers']),
        service(L, 'clock', ['Month-end close', 'Закрытие месяца'], ['Automatic reconciliation of invoices, payments and journal entries.', 'Автоматическая сверка счетов, платежей и проводок.'], [['See a story', 'Пример'], '/customers']),
        service(L, 'users', ['Board reporting', 'Отчёты для совета'], ['SaaS metrics pack with commentary, exported to slides or PDF.', 'Пакет SaaS-метрик с комментариями, экспорт в слайды или PDF.'], [['See a story', 'Пример'], '/customers']),
        service(L, 'lock', ['Audit trail', 'Аудиторский след'], ['Every number links back to the source invoice or entry.', 'Каждая цифра ведёт к исходному счёту или проводке.'], [['See a story', 'Пример'], '/customers']),
      ] } }],
      ['logos', { variant: 'default', props: { heading: L('Connects to the tools you already use', 'Подключается к вашим инструментам'), items: ['Billing', 'CRM', 'ERP', 'Data warehouse', 'Payroll', 'Banks'].map((n, i) => ({ name: L(n, ['Биллинг', 'CRM', 'ERP', 'Хранилище данных', 'Зарплата', 'Банки'][i]!) })) } }],
      ['news', { variant: 'feature', props: { eyebrow: L('Customer stories', 'Истории клиентов'), heading: L('How finance teams use Tallyfold', 'Как финансовые команды используют Tallyfold'), collection: 'stories', limit: 3, allLink: link(L, ['All stories', 'Все истории'], '/customers') } }],
      ['cta', { variant: 'centered', props: { heading: L('See your own numbers in a 30-minute demo', 'Посмотрите свои цифры за 30 минут демо'), text: L('Bring a billing export — we model your revenue live.', 'Принесите выгрузку из биллинга — построим модель вашей выручки прямо на встрече.'), cta: link(L, ['Book a demo', 'Заказать демо'], '/contact') }, style: { background: 'secondary', paddingY: 'xl', columns: 1, align: 'center' } }],
    ]),
    page('customers', ['Customer stories — Tallyfold revenue analytics', 'Истории клиентов — аналитика Tallyfold'], ['How finance teams at payroll, logistics and HR companies cut their month-end close, improved forecast accuracy and automated board reporting.', 'Как финансовые команды в сферах зарплаты, логистики и HR сократили закрытие месяца, повысили точность прогноза и автоматизировали отчёты.'], [
      pageHero(L, ['Customers', 'Клиенты'], ['Results our customers measured', 'Результаты, которые измерили клиенты']),
      ['news', { variant: 'feature', props: { heading: L('All stories', 'Все истории'), collection: 'stories', limit: 0 } }],
    ]),
    page('pricing', ['Pricing — Tallyfold revenue analytics', 'Цены — аналитика выручки Tallyfold'], ['Plans for startups, scale-ups and enterprises, priced by annual revenue under management. Every plan includes onboarding with a solutions engineer.', 'Тарифы для стартапов, растущих и крупных компаний; цена зависит от годовой выручки. Внедрение с инженером — в каждом тарифе.'], [
      pageHero(L, ['Pricing', 'Цены'], ['Priced by the revenue you manage', 'Цена зависит от вашей выручки']),
      ['pricing', { variant: 'compact', props: { heading: L('Plans for every stage', 'Тарифы для каждого этапа'), items: [
        plan(L, ['Starter', 'Starter'], ['$490', '$490'], ['/month', '/мес'], ['Up to $5M ARR\nBilling + accounting\nStandard reports', 'До $5 млн ARR\nБиллинг + учёт\nСтандартные отчёты'], [['Book a demo', 'Заказать демо'], '/contact']),
        plan(L, ['Growth', 'Growth'], ['$1,290', '$1,290'], ['/month', '/мес'], ['Up to $50M ARR\nCRM + forecasting\nBoard packs', 'До $50 млн ARR\nCRM + прогнозы\nОтчёты для совета'], [['Book a demo', 'Заказать демо'], '/contact'], true),
        plan(L, ['Enterprise', 'Enterprise'], ['Custom', 'Договорная'], ['', ''], ['Unlimited ARR\nSSO and audit\nDedicated analyst', 'ARR без ограничений\nSSO и аудит\nВыделенный аналитик'], [['Contact sales', 'Связаться с продажами'], '/contact']),
      ] } }],
      ['faq', { variant: 'two-column', props: { heading: L('Pricing questions', 'Вопросы о ценах'), items: [
        qa(L, ['Is onboarding included?', 'Внедрение входит в цену?'], ['Yes, every plan includes setup with a solutions engineer.', 'Да, в каждом тарифе — настройка с инженером.']),
        qa(L, ['Can we start with one entity?', 'Можно начать с одного юрлица?'], ['Yes, add entities later at no setup cost.', 'Да, остальные юрлица добавляются позже без платы за настройку.']),
        qa(L, ['Is there a free trial?', 'Есть ли пробный период?'], ['We run a two-week pilot on your own data instead.', 'Вместо пробного периода — двухнедельный пилот на ваших данных.']),
      ] } }],
    ]),
    page('contact', ['Book a Tallyfold demo', 'Заказать демо Tallyfold'], ['Book a 30-minute demo with a solutions engineer. Bring a billing export and see your own revenue model, forecast and board pack.', 'Запишитесь на 30-минутное демо с инженером. Принесите выгрузку биллинга и увидите свою модель выручки, прогноз и отчёт.'], [
      pageHero(L, ['Demo', 'Демо'], ['Book a 30-minute demo', 'Запишитесь на 30-минутное демо']),
      ['contact', { variant: 'cards', props: { heading: L('Request a demo', 'Заявка на демо'), form: 'contact' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'stories', ['Customer stories', 'Истории клиентов'], [
      post(L, 'brightwater-close', '2026-11-12', ['Brightwater Payroll: month-end in two days', 'Brightwater Payroll: закрытие месяца за два дня'], ['How a 120-person payroll company replaced 14 spreadsheets.', 'Как компания из 120 человек заменила 14 таблиц.'], 72, ['Brightwater connected billing and accounting in one afternoon and cut month-end close from nine days to two.', 'Brightwater подключила биллинг и учёт за полдня и сократила закрытие месяца с девяти дней до двух.']),
      post(L, 'kestrin-forecast', '2026-10-28', ['Kestrin Freight: churn forecast within 1.5%', 'Kestrin Freight: прогноз оттока с точностью 1,5%'], ['Driver-based forecasting for a logistics SaaS with 4,000 accounts.', 'Прогноз на основе драйверов для логистического SaaS с 4 000 клиентов.'], 73, ['Kestrin moved from a top-down spreadsheet to a cohort model and hit its forecast within 1.5% for four quarters.', 'Kestrin перешла от таблицы «сверху вниз» к когортной модели и четыре квартала подряд попадала в прогноз с точностью 1,5%.']),
      post(L, 'fernhollow-board', '2026-10-09', ['Fernhollow HR: board pack in one hour', 'Fernhollow HR: отчёт для совета за час'], ['Automated SaaS metrics and commentary for quarterly board meetings.', 'Автоматические SaaS-метрики и комментарии для квартальных заседаний.'], 74, ['Fernhollow’s RevOps team now publishes the board pack the morning after quarter close.', 'Команда RevOps в Fernhollow теперь публикует отчёт для совета наутро после закрытия квартала.']),
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'company', ['Company', 'Компания']), field.select(L, 'arr', ['Annual recurring revenue', 'Годовая выручка (ARR)'], ['< $5M', '$5–20M', '$20–50M', '> $50M'])])],
});

// ================================================================== E-commerce

/** A shop item whose page offers "Request this item" → the order form with the item filled in. */
const orderable = <T extends { data: Record<string, unknown> }>(L: Tx, p: T): T => ({
  ...p,
  data: { ...p.data, cta: { label: L('Request this item', 'Заявка на этот товар'), href: `/order?bundle=${encodeURIComponent('Items from the shop')}&items=${encodeURIComponent(String((p.data.title as Record<string, string>).en))}` } },
});

/** Single-product DTC brand: story-led, bundles instead of a catalogue grid. */
const dtc = (L: Tx): TemplateDecl => ({
  id: 'shop-dtc-product',
  name: 'Emberfold Cookware',
  preset: 'terracotta',
  orgType: 'Organization',
  adminPreset: 'catalog',
  header: { variant: 'centered' },
  nav: [['/', 'The skillet', 'Сковорода'], ['/#bundles', 'Bundles', 'Наборы'], ['/shop', 'Shop', 'Магазин'], ['/order', 'Order', 'Заказ'], ['/contact', 'Help', 'Помощь']],
  pages: [
    page('', ['Emberfold — a carbon-steel skillet for a lifetime', 'Emberfold — сковорода из углеродистой стали на всю жизнь'], ['Hand-finished carbon-steel skillet, pre-seasoned and oven-safe to 300 °C. Free shipping, 100-night home trial and a lifetime warranty.', 'Сковорода из углеродистой стали ручной отделки, прокалена и выдерживает духовку до 300 °C. Доставка бесплатно, 100 дней на пробу, пожизненная гарантия.'], [
      ['hero', { variant: 'image-bg', props: { eyebrow: L('Pre-seasoned · made in Portugal', 'Уже прокалена · сделано в Португалии'), heading: L('The last skillet you will ever buy', 'Последняя сковорода, которую вы купите'), subheading: L('Lighter than cast iron, sears like a restaurant pan and gets better with every meal.', 'Легче чугуна, обжаривает как ресторанная сковорода и с каждым блюдом становится лучше.'), primaryCta: link(L, ['Choose your bundle', 'Выбрать набор'], '#bundles'), secondaryCta: link(L, ['How it is made', 'Как её делают'], '#made'), image: img(L, 'food', 81, ['Seared steak in a carbon-steel skillet', 'Стейк на сковороде из углеродистой стали'], true) } }],
      ['features', { variant: 'list', attrs: { id: 'made', className: '', data: {} }, props: { eyebrow: L('Why carbon steel', 'Почему углеродистая сталь'), heading: L('Professional performance, home-kitchen weight', 'Профессиональные свойства при домашнем весе'), intro: L('Each skillet is spun from a single 2.5 mm sheet and seasoned three times with flaxseed oil.', 'Каждую сковороду формуют из цельного листа 2,5 мм и трижды прокаливают с льняным маслом.'), items: [
        item(L, 'bolt', ['Heats in 90 seconds', 'Нагревается за 90 секунд'], ['Thin, even steel reaches searing temperature fast on gas, electric and induction.', 'Тонкая равномерная сталь быстро набирает температуру на газе, электрической и индукционной плите.']),
        item(L, 'leaf', ['Naturally non-stick', 'Естественное антипригарное покрытие'], ['No PTFE or coatings — the seasoning builds up as you cook.', 'Без тефлона и покрытий — защитный слой нарастает в процессе готовки.']),
        item(L, 'shield', ['Lifetime warranty', 'Пожизненная гарантия'], ['If it warps or cracks, we replace it. Forever.', 'Если деформируется или треснет — заменим. Навсегда.']),
        item(L, 'home', ['Oven-safe to 300 °C', 'В духовку до 300 °C'], ['Riveted steel handle, from hob to oven to table.', 'Стальная ручка на заклёпках: с плиты в духовку и на стол.']),
      ] } }],
      ['gallery', { variant: 'feature', props: { heading: L('Made to be used every day', 'Создана для ежедневной готовки'), items: [
        shot(L, 'food', 82, ['Skillet with roasted vegetables', 'Сковорода с запечёнными овощами']),
        shot(L, 'food', 83, ['Eggs frying in the skillet', 'Яичница на сковороде']),
        shot(L, 'product', 84, ['Skillet hanging on a kitchen rail', 'Сковорода на кухонном рейлинге']),
        shot(L, 'food', 85, ['Pancakes in the skillet', 'Блины на сковороде']),
        shot(L, 'product', 86, ['Close-up of the riveted handle', 'Ручка на заклёпках крупным планом']),
      ] } }],
      ['pricing', { variant: 'cards', attrs: { id: 'bundles', className: '', data: {} }, props: { heading: L('Choose your bundle', 'Выберите набор'), intro: L('Free shipping in the EU and UK · 100-night home trial. No online payment here: send an order request and we confirm stock, delivery date and payment details by email within one working day.', 'Бесплатная доставка по ЕС и Великобритании · 100 дней на пробу. Оплаты на сайте нет: оставьте заявку — в течение рабочего дня подтвердим наличие, срок доставки и реквизиты для оплаты по эл. почте.'), items: [
        plan(L, ['The skillet 26 cm', 'Сковорода 26 см'], ['€89', '€89'], ['', ''], ['26 cm skillet\nCare guide\nLifetime warranty', 'Сковорода 26 см\nИнструкция по уходу\nПожизненная гарантия'], [['Request the skillet', 'Заявка на сковороду'], '/order?bundle=The%20skillet%2026%20cm%20%E2%80%94%20%E2%82%AC89']),
        plan(L, ['Kitchen pair', 'Кухонная пара'], ['€149', '€149'], ['', ''], ['26 cm + 20 cm skillets\nSeasoning oil\nCare guide\nLifetime warranty', 'Сковороды 26 и 20 см\nМасло для прокаливания\nИнструкция по уходу\nПожизненная гарантия'], [['Request the pair', 'Заявка на пару'], '/order?bundle=Kitchen%20pair%20%E2%80%94%20%E2%82%AC149'], true),
        plan(L, ['Chef’s set', 'Набор шефа'], ['€229', '€229'], ['', ''], ['26, 20 cm + 30 cm wok\nSeasoning oil\nLinen handle sleeve\nLifetime warranty', 'Сковороды 26 и 20 см + вок 30 см\nМасло для прокаливания\nЛьняной чехол на ручку\nПожизненная гарантия'], [['Request the set', 'Заявка на набор'], '/order?bundle=Chef%E2%80%99s%20set%20%E2%80%94%20%E2%82%AC229']),
      ] } }],
      ['testimonials', { variant: 'wall', props: { heading: L('Five stars from 4,800 home cooks', 'Пять звёзд от 4 800 домашних поваров'), items: [
        quote(L, ['I sold my non-stick pans after a month. Eggs slide right off.', 'Через месяц продала все сковороды с покрытием. Яйца соскальзывают сами.'], ['Inês M.', 'Инеш М.'], ['Lisbon', 'Лиссабон']),
        quote(L, ['Best crust on a steak I have managed at home.', 'Лучшая корочка на стейке, которую я получал дома.'], ['Oliver K.', 'Оливер К.'], ['Manchester', 'Манчестер']),
        quote(L, ['Light enough to toss vegetables with one hand.', 'Достаточно лёгкая, чтобы подбрасывать овощи одной рукой.'], ['Sofie D.', 'Софи Д.'], ['Ghent', 'Гент']),
        quote(L, ['The care guide made seasoning easy. It is black and glossy after six weeks.', 'По инструкции прокаливать просто. Через полтора месяца — чёрная и блестящая.'], ['Marta R.', 'Марта Р.'], ['Valencia', 'Валенсия']),
        quote(L, ['Gift for my dad — he now refuses to cook with anything else.', 'Подарил отцу — теперь он не готовит ни на чём другом.'], ['Jonas P.', 'Йонас П.'], ['Hamburg', 'Гамбург']),
      ] } }],
      ['faq', { variant: 'accordion', props: { heading: L('Before you order', 'Перед заказом'), items: [
        qa(L, ['Does it work on induction?', 'Подходит для индукции?'], ['Yes, carbon steel is magnetic and works on every hob.', 'Да, углеродистая сталь магнитна и работает на любой плите.']),
        qa(L, ['Can it go in the dishwasher?', 'Можно мыть в посудомойке?'], ['No — rinse with hot water, dry on the hob and wipe with a drop of oil.', 'Нет — ополосните горячей водой, просушите на плите и протрите каплей масла.']),
        qa(L, ['How does the home trial work?', 'Как устроены 100 дней на пробу?'], ['Cook with it for 100 nights; if you do not love it, we collect it for free.', 'Готовьте 100 дней; если не понравится, заберём бесплатно.']),
        qa(L, ['How do I pay?', 'Как оплатить?'], ['We do not take payment on this site. After your order request we email you to confirm stock and delivery, with the payment details.', 'На сайте оплата не принимается. После заявки мы напишем вам, подтвердим наличие и доставку и пришлём реквизиты для оплаты.']),
      ] } }],
      ['cta', { variant: 'banner', props: { heading: L('Free shipping and a 100-night trial', 'Бесплатная доставка и 100 дней на пробу'), text: L('Ships in two working days from Porto.', 'Отправка из Порту за два рабочих дня.'), cta: link(L, ['Choose your bundle', 'Выбрать набор'], '#bundles') } }],
    ]),
    page('shop', ['Shop all cookware — Emberfold', 'Вся посуда — Emberfold'], ['Carbon-steel skillets in three sizes, a wok, seasoning oil and linen accessories. Free EU shipping and a lifetime warranty on every pan.', 'Сковороды из углеродистой стали трёх размеров, вок, масло для прокаливания и льняные аксессуары. Доставка по ЕС бесплатно, гарантия навсегда.'], [
      pageHero(L, ['Shop', 'Магазин'], ['Every piece we make', 'Всё, что мы делаем']),
      ['catalog', { variant: 'feature', props: { heading: L('Cookware and care', 'Посуда и уход'), collection: 'products', limit: 0, showPrice: true } }],
    ]),
    page('order', ['Order request — Emberfold', 'Заявка на заказ — Emberfold'], ['Choose a bundle or items from the shop and tell us where to deliver. We confirm stock, delivery date and payment details by email within one working day.', 'Выберите набор или товары из магазина и укажите адрес доставки. В течение рабочего дня подтвердим наличие, срок доставки и реквизиты для оплаты по эл. почте.'], [
      pageHero(L, ['Order', 'Заказ'], ['Order request', 'Заявка на заказ']),
      ['contact', { variant: 'centered', props: { heading: L('Your order', 'Ваш заказ'), intro: L('No payment is taken on this site. We reply within one working day to confirm the order and send payment details.', 'Оплата на сайте не принимается. Ответим в течение рабочего дня, подтвердим заказ и пришлём реквизиты для оплаты.'), form: 'order' } }],
    ]),
    page('contact', ['Help and orders — Emberfold', 'Помощь и заказы — Emberfold'], ['Questions about an order, seasoning, the home trial or a warranty claim? Our kitchen team replies within one working day.', 'Вопросы о заказе, прокаливании, пробном периоде или гарантии? Наша команда ответит в течение рабочего дня.'], [
      pageHero(L, ['Help', 'Помощь'], ['How can we help?', 'Чем помочь?']),
      ['contact', { variant: 'centered', props: { heading: L('Write to our kitchen team', 'Напишите нашей команде'), form: 'contact' } }],
    ]),
  ],
  collections: [
    productsCol(L, 'products', ['Shop', 'Магазин'], [
      orderable(L, product(L, 'skillet-26', ['Carbon-steel skillet 26 cm', 'Сковорода 26 см, углеродистая сталь'], ['Our everyday pan, pre-seasoned.', 'Сковорода на каждый день, уже прокалена.'], 'Skillets', '€89', 89, 'product', 87, undefined, 'EUR')),
      orderable(L, product(L, 'skillet-20', ['Carbon-steel skillet 20 cm', 'Сковорода 20 см, углеродистая сталь'], ['For eggs, sauces and sides.', 'Для яиц, соусов и гарниров.'], 'Skillets', '€69', 69, 'product', 88, undefined, 'EUR')),
      orderable(L, product(L, 'wok-30', ['Carbon-steel wok 30 cm', 'Вок 30 см, углеродистая сталь'], ['Flat base for home hobs.', 'Плоское дно для домашних плит.'], 'Woks', '€99', 99, 'product', 89, undefined, 'EUR')),
      orderable(L, product(L, 'seasoning-oil', ['Seasoning oil 250 ml', 'Масло для прокаливания, 250 мл'], ['Flaxseed and sunflower blend.', 'Смесь льняного и подсолнечного масла.'], 'Care', '€14', 14, 'product', 90, undefined, 'EUR')),
      orderable(L, product(L, 'linen-sleeve', ['Linen handle sleeve', 'Льняной чехол на ручку'], ['Heat-resistant, washable.', 'Термостойкий, можно стирать.'], 'Care', '€19', 19, 'product', 91, undefined, 'EUR')),
    ]),
  ],
  forms: [
    contactForm(L, [field.text(L, 'order', ['Order number (optional)', 'Номер заказа (необязательно)'], false, 40)]),
    formOf(L, 'order', [
      field.name(L), field.email(L), field.phone(L),
      field.select(L, 'bundle', ['Bundle', 'Набор'], ['The skillet 26 cm — €89', 'Kitchen pair — €149', 'Chef’s set — €229', 'Items from the shop'], true),
      field.text(L, 'items', ['Items from the shop (if any)', 'Товары из магазина (если есть)'], false, 300),
      { name: 'address', type: 'textarea', label: L('Delivery address', 'Адрес доставки'), required: true, maxLength: 600 },
      field.message(L, ['Comments (optional)', 'Комментарий (необязательно)'], false),
    ], ['Send order request', 'Отправить заявку на заказ'], ['Thank you! Your order request has been received — we will email you within one working day to confirm stock, delivery and payment details.', 'Спасибо! Заявка на заказ получена — в течение рабочего дня напишем вам, подтвердим наличие, доставку и реквизиты для оплаты.']),
  ],
});

/** Catalogue store with search and categories: lighting retailer with trade programme. */
const lighting = (L: Tx): TemplateDecl => ({
  id: 'shop-catalogue-search',
  name: 'Fennick Lighting',
  preset: 'paper',
  orgType: 'Organization',
  adminPreset: 'catalog',
  footer: { variant: 'columns', props: { text: L('Design lighting from independent European workshops. Showroom in Antwerp, delivery across the EU.', 'Дизайнерский свет от независимых европейских мастерских. Шоурум в Антверпене, доставка по ЕС.'), legal: L('Prices include VAT · 30-day returns', 'Цены с НДС · возврат 30 дней') } },
  nav: [['/', 'Home', 'Главная'], ['/catalogue', 'Catalogue', 'Каталог'], ['/journal', 'Journal', 'Журнал'], ['/trade', 'Trade', 'Для дизайнеров'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    page('', ['Fennick Lighting — design lamps from European studios', 'Fennick Lighting — дизайнерские светильники из Европы'], ['Pendant, table and wall lamps from 24 independent European studios. Search by room or material, free delivery over €150 and a trade programme.', 'Подвесные, настольные и настенные светильники 24 независимых студий. Поиск по комнатам и материалам, доставка от €150 и программа для дизайнеров.'], [
      ['hero', { variant: 'centered', props: { eyebrow: L('New: autumn collection', 'Новинка: осенняя коллекция'), heading: L('Light that makes a room feel finished', 'Свет, с которым комната выглядит завершённой'), subheading: L('320 lamps from 24 independent studios, chosen for warm light and honest materials.', '320 светильников от 24 независимых студий: тёплый свет и честные материалы.'), primaryCta: link(L, ['Browse the catalogue', 'Открыть каталог'], '/catalogue'), secondaryCta: link(L, ['Trade programme', 'Программа для дизайнеров'], '/trade'), image: img(L, 'product', 101, ['Brass pendant lamps above a dining table', 'Латунные подвесные светильники над столом'], true) } }],
      ['search', { variant: 'sidebar', props: { eyebrow: L('Find a lamp', 'Найти светильник'), heading: L('Search by name, room or material', 'Поиск по названию, комнате или материалу'), collection: 'products', placeholder: L('Try “brass” or “bedroom”…', 'Например, «латунь» или «спальня»…'), emptyText: L('No lamps match yet — try a material or room.', 'Ничего не найдено — попробуйте материал или комнату.') } }],
      ['catalog', { variant: 'feature', props: { eyebrow: L('Bestsellers', 'Бестселлеры'), heading: L('Most loved this season', 'Любимые в этом сезоне'), collection: 'products', limit: 5, showPrice: true, allLink: link(L, ['Full catalogue', 'Весь каталог'], '/catalogue') } }],
      ['services', { variant: 'bento', props: { heading: L('Buying lighting, made simple', 'Покупать свет — просто'), items: [
        service(L, 'truck', ['Free delivery from €150', 'Доставка бесплатно от €150'], ['Insured delivery across the EU in 3–6 working days, fragile items double-boxed.', 'Застрахованная доставка по ЕС за 3–6 рабочих дней, хрупкое — в двойной коробке.'], undefined, img(L, 'product', 102, ['Lamp packed in a double box', 'Светильник в двойной упаковке'])),
        service(L, 'clock', ['30-day returns', 'Возврат 30 дней'], ['Changed your mind? Send it back free.', 'Передумали? Верните бесплатно.']),
        service(L, 'bolt', ['Bulbs included', 'Лампы в комплекте'], ['Warm 2,700 K LED bulbs with every lamp.', 'Тёплые светодиодные лампы 2 700 K к каждому светильнику.']),
        service(L, 'users', ['Lighting advice', 'Консультации по свету'], ['Send a floor plan — we suggest a lighting scheme.', 'Пришлите план — предложим схему освещения.'], [['Ask us', 'Спросить'], '/contact']),
      ] } }],
      ['logos', { variant: 'inline', props: { heading: L('Featured in independent design magazines', 'О нас писали независимые журналы о дизайне'), items: ['Hearthline Quarterly', 'Northern Rooms', 'Atelier Notes', 'Living Craft'].map((n) => logo(L, n)) } }],
      ['news', { variant: 'list', props: { eyebrow: L('Journal', 'Журнал'), heading: L('Guides to lighting a home', 'Как освещать дом'), collection: 'news', limit: 3, allLink: link(L, ['All guides', 'Все статьи'], '/journal') } }],
      ['faq', { variant: 'grid', props: { heading: L('Good to know', 'Полезно знать'), items: [
        qa(L, ['Do the lamps need an electrician?', 'Нужен ли электрик?'], ['Plug-in lamps do not; ceiling pendants should be installed by an electrician.', 'Для настольных — нет; подвесные на потолок лучше устанавливать с электриком.']),
        qa(L, ['Are bulbs dimmable?', 'Лампы диммируемые?'], ['All included bulbs work with standard trailing-edge dimmers.', 'Все лампы из комплекта работают со стандартными диммерами.']),
        qa(L, ['Can I see lamps in person?', 'Можно посмотреть вживую?'], ['Our Antwerp showroom is open Tuesday to Saturday, 10:00–18:00.', 'Шоурум в Антверпене открыт со вторника по субботу, 10:00–18:00.']),
        qa(L, ['Do you ship outside the EU?', 'Доставляете ли за пределы ЕС?'], ['UK, Norway and Switzerland, with duties prepaid.', 'В Великобританию, Норвегию и Швейцарию, пошлины оплачены заранее.']),
      ] } }],
    ]),
    page('catalogue', ['Lighting catalogue — Fennick Lighting', 'Каталог светильников — Fennick Lighting'], ['All pendant, table, wall and floor lamps in stock. Search by name or material and filter by category; prices include VAT.', 'Все подвесные, настольные, настенные и напольные светильники в наличии. Поиск по названию и материалу, фильтр по категориям; цены с НДС.'], [
      pageHero(L, ['Catalogue', 'Каталог'], ['All lamps in stock', 'Все светильники в наличии']),
      ['search', { variant: 'default', props: { heading: L('Search the catalogue', 'Поиск по каталогу'), collection: 'products', placeholder: L('Lamp name or material…', 'Название или материал…'), emptyText: L('Nothing found — try another word.', 'Ничего не найдено — попробуйте другое слово.') } }],
      ['catalog', { variant: 'cards', props: { heading: L('All lamps', 'Все светильники'), collection: 'products', limit: 0, showPrice: true } }],
    ]),
    page('journal', ['Lighting journal — Fennick Lighting', 'Журнал о свете — Fennick Lighting'], ['Practical guides to lighting a home: layering light, choosing colour temperature, pendant heights and caring for brass and linen.', 'Практичные советы: слои света, цветовая температура, высота подвесов и уход за латунью и льном.'], [
      pageHero(L, ['Journal', 'Журнал'], ['Notes on light and rooms', 'Заметки о свете и интерьере']),
      ['news', { variant: 'list', props: { heading: L('All articles', 'Все статьи'), collection: 'news', limit: 0 } }],
    ]),
    page('trade', ['Trade programme for designers — Fennick', 'Программа для дизайнеров — Fennick'], ['Interior designers and architects get trade pricing, project quotes, samples and a dedicated account manager. Apply in two minutes.', 'Дизайнеры интерьеров и архитекторы получают оптовые цены, расчёт проекта, образцы и персонального менеджера. Заявка за две минуты.'], [
      pageHero(L, ['Trade', 'Для дизайнеров'], ['Trade pricing for interior projects', 'Специальные цены для интерьерных проектов'], ['For interior designers, architects and hospitality buyers.', 'Для дизайнеров интерьеров, архитекторов и закупщиков HoReCa.'], 'split'),
      ['features', { variant: 'cards', props: { heading: L('What trade members get', 'Что получают участники'), items: [
        item(L, 'chart', ['15–25% trade discount', 'Скидка 15–25%'], ['Tiered by annual project volume.', 'Зависит от годового объёма проектов.']),
        item(L, 'box', ['Samples in 48 hours', 'Образцы за 48 часов'], ['Finish and fabric samples free of charge.', 'Образцы отделки и тканей бесплатно.']),
        item(L, 'users', ['Account manager', 'Персональный менеджер'], ['One contact for quotes, stock and delivery.', 'Один контакт для расчётов, наличия и доставки.']),
      ] } }],
      ['contact', { variant: 'split', props: { heading: L('Apply for a trade account', 'Заявка на участие'), intro: L('We review applications within one working day.', 'Рассматриваем заявки в течение рабочего дня.'), form: 'contact' } }],
    ]),
    page('contact', ['Contact Fennick Lighting', 'Контакты Fennick Lighting'], ['Questions about a lamp, an order or a lighting plan? Write to our team or visit the Antwerp showroom, Tuesday to Saturday.', 'Вопросы о светильнике, заказе или схеме освещения? Напишите нам или приходите в шоурум в Антверпене со вторника по субботу.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Talk to our lighting team', 'Свяжитесь с нашей командой']),
      ['contact', { variant: 'cards', props: { heading: L('Send a message', 'Написать нам'), form: 'contact' } }],
    ]),
  ],
  collections: [
    productsCol(L, 'products', ['Catalogue', 'Каталог'], [
      product(L, 'orla-pendant', ['Orla brass pendant', 'Подвес Orla, латунь'], ['Spun brass shade, 40 cm, for dining tables.', 'Плафон из латуни, 40 см, для обеденного стола.'], 'Pendant', '€320', 320, 'product', 103, undefined, 'EUR'),
      product(L, 'tove-table-lamp', ['Tove linen table lamp', 'Настольная лампа Tove, лён'], ['Oak base and linen shade for bedrooms.', 'Дубовое основание и льняной абажур для спальни.'], 'Table', '€185', 185, 'product', 104, undefined, 'EUR'),
      product(L, 'saro-wall-light', ['Saro ceramic wall light', 'Бра Saro, керамика'], ['Hand-glazed ceramic, warm up-light.', 'Глазурованная вручную керамика, тёплый свет вверх.'], 'Wall', '€145', 145, 'product', 105, undefined, 'EUR'),
      product(L, 'bryn-floor-lamp', ['Bryn walnut floor lamp', 'Торшер Bryn, орех'], ['Adjustable arm, reading light for living rooms.', 'Регулируемая штанга, свет для чтения в гостиной.'], 'Floor', '€410', 410, 'product', 106, undefined, 'EUR'),
      product(L, 'mira-glass-pendant', ['Mira opal glass pendant', 'Подвес Mira, опаловое стекло'], ['Mouth-blown glass globe, 30 cm.', 'Шар из выдувного стекла, 30 см.'], 'Pendant', '€260', 260, 'product', 107, undefined, 'EUR'),
      product(L, 'nell-desk-lamp', ['Nell steel desk lamp', 'Настольная лампа Nell, сталь'], ['Powder-coated steel, focused task light.', 'Сталь с порошковой окраской, направленный свет для работы.'], 'Table', '€135', 135, 'product', 108, undefined, 'EUR'),
    ]),
    postsCol(L, 'news', ['Journal', 'Журнал'], [
      post(L, 'layering-light', '2026-11-15', ['Layering light in a living room', 'Слои света в гостиной'], ['Ambient, task and accent light — and how many lamps you need.', 'Общий, рабочий и акцентный свет — и сколько нужно светильников.'], 109, ['Start with one ceiling source, add two lamps at seated height and one accent light for art or plants.', 'Начните с одного потолочного источника, добавьте две лампы на уровне сидящего человека и один акцентный свет для картин или растений.']),
      post(L, 'pendant-height', '2026-10-30', ['How high to hang a pendant', 'На какой высоте вешать подвес'], ['The 75 cm rule for dining tables and when to break it.', 'Правило 75 см над обеденным столом и когда его нарушать.'], 110, ['Hang dining pendants 70–80 cm above the table top; go higher for large shades or tall guests.', 'Вешайте подвесы на 70–80 см над столешницей; выше — для больших плафонов или высоких гостей.']),
      post(L, 'colour-temperature', '2026-10-12', ['Choosing colour temperature', 'Как выбрать цветовую температуру'], ['Why 2,700 K feels like home and 4,000 K like an office.', 'Почему 2 700 K ощущается как дом, а 4 000 K — как офис.'], 111, ['Warm 2,700 K suits living spaces; neutral 3,000 K works in kitchens and bathrooms.', 'Тёплые 2 700 K подходят для жилых комнат; нейтральные 3 000 K — для кухни и ванной.']),
    ]),
  ],
  forms: [contactForm(L, [field.select(L, 'topic', ['Topic', 'Тема'], ['Order', 'Lighting plan', 'Trade', 'Showroom visit'])])],
});

// ================================================================== Real estate

/** New-build development sales: dark luxe, apartment finder quiz, residence types. */
const development = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'bedrooms', question: ['How many bedrooms?', 'Сколько спален?'], options: [[['Studio', 'Студия'], 0], [['One bedroom', 'Одна спальня'], 95000], [['Two bedrooms', 'Две спальни'], 210000], [['Three-bedroom penthouse', 'Пентхаус с тремя спальнями'], 520000]] },
    { field: 'view', question: ['Which view?', 'Какой вид из окон?'], options: [[['Courtyard', 'Во двор'], 0], [['City', 'На город'], 25000], [['Harbour', 'На гавань'], 60000]] },
    { field: 'floor', question: ['Which floor range?', 'Какие этажи?'], options: [[['Floors 2–6', 'Этажи 2–6'], 0], [['Floors 7–12', 'Этажи 7–12'], 30000], [['Floors 13–18', 'Этажи 13–18'], 65000]] },
    { field: 'purpose', question: ['What is it for?', 'Для каких целей?'], options: [[['To live in', 'Для жизни'], 0], [['Investment / rental', 'Инвестиция / аренда'], 0]] },
  ];
  return {
    id: 'realestate-development',
    name: 'Solmara Residences',
    preset: 'velvet',
    orgType: 'Organization',
    adminPreset: 'catalog',
    org: { phone: '+351 21 555 0170', address: 'Sales gallery, Harbour Quay, Lisbon' },
    header: { variant: 'centered' },
    footer: { variant: 'statement', props: { text: L('Eighty-four residences on the harbour. Completion in the third quarter of 2027.', 'Восемьдесят четыре резиденции у гавани. Завершение строительства — III квартал 2027 года.'), legal: L('Visualisations are indicative. Prices and availability may change.', 'Визуализации ориентировочные. Цены и наличие могут меняться.') } },
    nav: [['/', 'The building', 'Дом'], ['/residences', 'Residences', 'Резиденции'], ['/#finder', 'Find yours', 'Подбор'], ['/contact', 'Book a viewing', 'Записаться на показ']],
    pages: [
      page('', ['Solmara Residences — harbour apartments, Lisbon', 'Solmara Residences — апартаменты у гавани, Лиссабон'], ['Eighty-four new apartments and penthouses on Lisbon’s harbour: terraces, concierge, spa and parking. Completion Q3 2027, reservations open.', '84 новые квартиры и пентхауса у гавани Лиссабона: террасы, консьерж, спа и паркинг. Сдача в III кв. 2027, бронирование открыто.'], [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Reservations open · completion Q3 2027', 'Бронирование открыто · сдача в III кв. 2027'), heading: L('Wake up above the harbour', 'Просыпайтесь над гаванью'), subheading: L('Eighty-four residences with deep terraces, floor-to-ceiling glass and a private spa.', 'Восемьдесят четыре резиденции с глубокими террасами, панорамным остеклением и собственным спа.'), primaryCta: link(L, ['Find your residence', 'Подобрать резиденцию'], '#finder'), secondaryCta: link(L, ['Book a viewing', 'Записаться на показ'], '/contact'), image: img(L, 'building', 121, ['Residential tower at the harbour at dusk', 'Жилая башня у гавани в сумерках'], true) } }],
        ['stats', { variant: 'band', props: { items: [stat(L, '84', ['residences', 'резиденции']), stat(L, '18', ['floors', 'этажей']), stat(L, '42 m²', ['largest terrace', 'самая большая терраса']), stat(L, 'Q3 2027', ['completion', 'сдача'])] } }],
        ['about', { variant: 'editorial', props: { eyebrow: L('Architecture', 'Архитектура'), heading: L('A quiet building in a lively harbour', 'Тихий дом в оживлённой гавани'), body: L('The façade steps back on every floor, so each residence has a terrace that is sheltered from the wind and open to the water.\n\nInside, oak floors, stone kitchens and full-height glazing keep the palette calm and the light generous.\n\nResidents share a garden on the fourth floor, a 20-metre pool and a concierge who takes deliveries and keys.', 'Фасад отступает на каждом этаже, поэтому у каждой резиденции есть терраса, защищённая от ветра и открытая к воде.\n\nВнутри — дубовый паркет, каменные кухни и остекление в полную высоту: спокойная палитра и много света.\n\nУ жителей общий сад на четвёртом этаже, 20-метровый бассейн и консьерж, который принимает доставки и ключи.'), image: img(L, 'building', 122, ['Terrace overlooking the water', 'Терраса с видом на воду']) } }],
        ['gallery', { variant: 'masonry', props: { heading: L('Inside the residences', 'Интерьеры резиденций'), items: [
          shot(L, 'building', 123, ['Living room with harbour view', 'Гостиная с видом на гавань']),
          shot(L, 'building', 124, ['Stone kitchen island', 'Кухонный остров из камня']),
          shot(L, 'building', 125, ['Primary bedroom', 'Главная спальня']),
          shot(L, 'building', 126, ['Rooftop pool', 'Бассейн на крыше']),
          shot(L, 'building', 127, ['Lobby with concierge desk', 'Лобби со стойкой консьержа']),
          shot(L, 'building', 128, ['Fourth-floor garden', 'Сад на четвёртом этаже']),
        ] } }],
        ['quiz', { variant: 'split', attrs: { id: 'finder', className: '', data: {} }, props: { eyebrow: L('Residence finder', 'Подбор резиденции'), heading: L('Find the residence that fits', 'Подберите подходящую резиденцию'), intro: L('Four questions, an indicative price and a shortlist of available units by email.', 'Четыре вопроса — ориентировочная цена и список свободных вариантов на почту.'), form: 'finder', basePrice: 385000, currency: L('€'), steps: quizSteps(L, steps), finalTitle: L('Where should we send your shortlist?', 'Куда отправить подборку?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') } }],
        ['process', { variant: 'timeline', props: { eyebrow: L('Buying off-plan', 'Покупка на этапе строительства'), heading: L('From reservation to keys', 'От бронирования до ключей'), items: [
          step(L, ['Reservation', 'Бронирование'], ['€10,000 holds your residence for 30 days at the current price.', '€10 000 закрепляют резиденцию за вами на 30 дней по текущей цене.'], ['Week 1', 'Неделя 1']),
          step(L, ['Promissory contract', 'Предварительный договор'], ['20% deposit, held in escrow by an independent bank.', 'Депозит 20% на эскроу-счёте независимого банка.'], ['Within 30 days', 'В течение 30 дней']),
          step(L, ['Construction updates', 'Ход строительства'], ['Quarterly reports and two site visits before completion.', 'Квартальные отчёты и два визита на стройку до сдачи.'], ['2026–2027', '2026–2027']),
          step(L, ['Completion and keys', 'Сдача и ключи'], ['Final 80% at the deed; snagging visit before handover.', 'Оставшиеся 80% — при подписании акта; приёмка с проверкой недочётов.'], ['Q3 2027', 'III кв. 2027']),
        ] } }],
        ['contact', { variant: 'centered', props: { heading: L('Book a private viewing', 'Запишитесь на частный показ'), intro: L('Visit the sales gallery and show apartment, Monday to Saturday.', 'Галерея продаж и шоу-квартира открыты с понедельника по субботу.'), form: 'contact' } }],
      ]),
      page('residences', ['Residence types and prices — Solmara', 'Типы резиденций и цены — Solmara'], ['Studios, one- and two-bedroom apartments and three-bedroom penthouses with terraces. Floor areas, views and starting prices for every type.', 'Студии, квартиры с одной и двумя спальнями и пентхаусы с тремя спальнями. Площади, виды и стартовые цены для каждого типа.'], [
        pageHero(L, ['Residences', 'Резиденции'], ['Four residence types, one standard of finish', 'Четыре типа резиденций — единый стандарт отделки']),
        ['catalog', { variant: 'list', props: { heading: L('Available types', 'Доступные типы'), collection: 'products', limit: 0, showPrice: true } }],
        ['faq', { variant: 'two-column', props: { heading: L('Buyer questions', 'Вопросы покупателей'), items: [
          qa(L, ['Can foreign buyers purchase?', 'Могут ли покупать иностранцы?'], ['Yes; our legal partners handle the tax number and bank account.', 'Да; наши юристы оформят налоговый номер и банковский счёт.']),
          qa(L, ['Is parking included?', 'Паркинг входит в цену?'], ['One space with two- and three-bedroom residences; others can add one.', 'Одно место — для квартир с двумя и тремя спальнями; остальным — опционально.']),
          qa(L, ['Can I rent it out?', 'Можно сдавать в аренду?'], ['Long-term rental is allowed; our partner agency can manage it.', 'Долгосрочная аренда разрешена; управлять может наше агентство-партнёр.']),
        ] } }],
      ]),
      page('contact', ['Book a viewing — Solmara Residences', 'Записаться на показ — Solmara Residences'], ['Visit the Solmara sales gallery and show apartment on Harbour Quay. Choose a time and we confirm by phone within one working day.', 'Посетите галерею продаж и шоу-квартиру Solmara на набережной. Выберите время — мы подтвердим по телефону в течение рабочего дня.'], [
        pageHero(L, ['Viewings', 'Показы'], ['Visit the sales gallery', 'Приходите в галерею продаж']),
        ['contact', { variant: 'split', props: { heading: L('Book a viewing', 'Записаться на показ'), intro: L('Monday to Saturday, 10:00–19:00. Video tours on request.', 'Понедельник — суббота, 10:00–19:00. Видеопоказ — по запросу.'), form: 'contact' } }],
      ]),
    ],
    collections: [
      productsCol(L, 'products', ['Residences', 'Резиденции'], [
        product(L, 'studio-residence', ['Studio residence, 46 m²', 'Студия, 46 м²'], ['Courtyard or city view, 8 m² balcony.', 'Вид во двор или на город, балкон 8 м².'], 'Studio', 'from €385,000', 385000, 'building', 129, undefined, 'EUR'),
        product(L, 'one-bedroom', ['One-bedroom residence, 72 m²', 'Резиденция с одной спальней, 72 м²'], ['City or harbour view, 14 m² terrace.', 'Вид на город или гавань, терраса 14 м².'], 'One bedroom', 'from €480,000', 480000, 'building', 130, undefined, 'EUR'),
        product(L, 'two-bedroom', ['Two-bedroom residence, 104 m²', 'Резиденция с двумя спальнями, 104 м²'], ['Corner layout, 22 m² terrace, parking.', 'Угловая планировка, терраса 22 м², паркинг.'], 'Two bedrooms', 'from €595,000', 595000, 'building', 131, undefined, 'EUR'),
        product(L, 'penthouse', ['Three-bedroom penthouse, 168 m²', 'Пентхаус с тремя спальнями, 168 м²'], ['Floors 17–18, 42 m² terrace, two spaces.', 'Этажи 17–18, терраса 42 м², два машино-места.'], 'Penthouse', 'from €905,000', 905000, 'building', 132, undefined, 'EUR'),
      ]),
    ],
    forms: [contactForm(L, [field.select(L, 'visit', ['Preferred time', 'Удобное время'], ['Weekday morning', 'Weekday afternoon', 'Saturday', 'Video tour'])]), quizForm(L, 'finder', steps, ['Send my shortlist', 'Получить подборку'], ['Thank you! Your shortlist is on its way — a sales advisor will call you within a day.', 'Спасибо! Подборка отправлена — консультант позвонит в течение дня.'])],
  };
};

/** Property management for landlords: fee table, services index, trust. */
const lettings = (L: Tx): TemplateDecl => ({
  id: 'realestate-lettings',
  name: 'Wrenfield Lettings',
  preset: 'sage',
  orgType: 'LocalBusiness',
  adminPreset: 'landing',
  org: { phone: '+44 117 555 0150', address: 'Clifton, Bristol' },
  nav: [['/', 'Landlords', 'Собственникам'], ['/fees', 'Fees', 'Тарифы'], ['/tenants', 'Tenants', 'Арендаторам'], ['/contact', 'Free valuation', 'Оценка']],
  pages: [
    page('', ['Wrenfield Lettings — property management in Bristol', 'Wrenfield Lettings — управление арендой в Бристоле'], ['Tenant-find and full management for Bristol landlords: rent guarantee, legal compliance, maintenance and monthly statements. Free rental valuation.', 'Поиск арендаторов и полное управление для собственников в Бристоле: гарантия аренды, соответствие закону, ремонт и ежемесячные отчёты.'], [
      ['hero', { variant: 'split', props: { eyebrow: L('Independent letting agent since 2009', 'Независимое агентство с 2009 года'), heading: L('Let your property without the 2 a.m. phone calls', 'Сдавайте жильё без звонков посреди ночи'), subheading: L('We find tenants, collect rent, handle repairs and keep you legally compliant — you get a statement every month.', 'Найдём арендаторов, соберём оплату, организуем ремонт и следим за соответствием закону — вы получаете отчёт каждый месяц.'), primaryCta: link(L, ['Get a free valuation', 'Бесплатная оценка'], '/contact'), secondaryCta: link(L, ['See our fees', 'Наши тарифы'], '/fees'), image: img(L, 'building', 141, ['Terraced houses on a quiet street', 'Таунхаусы на тихой улице'], true) } }],
      ['stats', { variant: 'default', props: { items: [stat(L, '640', ['homes under management', 'объектов в управлении']), stat(L, '11 days', ['average time to let', 'среднее время сдачи']), stat(L, '98.6%', ['rent collected on time', 'аренды собрано вовремя']), stat(L, '4.9/5', ['landlord rating', 'оценка собственников'])] } }],
      ['services', { variant: 'cards', props: { eyebrow: L('What we handle', 'Что мы берём на себя'), heading: L('Everything a landlord is responsible for', 'Всё, за что отвечает собственник'), items: [
        service(L, 'users', ['Tenant find & referencing', 'Поиск и проверка арендаторов'], ['Professional photos, viewings, credit and right-to-rent checks.', 'Профессиональные фото, показы, проверка кредитной истории и права на аренду.']),
        service(L, 'shield', ['Legal compliance', 'Соответствие закону'], ['Gas, electrical and EPC certificates, deposit protection, licensing.', 'Сертификаты газа, электрики и энергоэффективности, защита депозита, лицензии.']),
        service(L, 'home', ['Maintenance', 'Обслуживание'], ['Vetted contractors, 24/7 emergency line, photos of every repair.', 'Проверенные подрядчики, аварийная линия 24/7, фото каждого ремонта.']),
        service(L, 'chart', ['Rent and statements', 'Аренда и отчёты'], ['Rent paid out on the 3rd working day with a clear statement.', 'Выплата аренды на третий рабочий день с понятным отчётом.']),
      ] } }],
      ['testimonials', { variant: 'cards', props: { heading: L('Landlords on Wrenfield', 'Собственники о Wrenfield'), items: [
        quote(L, ['I live in Spain and have not had to think about the flat in three years.', 'Я живу в Испании и три года не думаю о квартире.'], ['Graham T.', 'Грэм Т.'], ['Landlord, two flats in Clifton', 'Собственник двух квартир в Клифтоне']),
        quote(L, ['They spotted a licensing change before I did and sorted it.', 'Они заметили изменения в лицензировании раньше меня и всё оформили.'], ['Priya N.', 'Прия Н.'], ['Landlord, HMO in Redland', 'Собственница дома в Редленде']),
      ] }, style: { background: 'surface', paddingY: 'lg', columns: 2, align: 'left' } }],
      ['faq', { variant: 'two-column', props: { heading: L('Landlord questions', 'Вопросы собственников'), intro: L('Still unsure? Book a free call.', 'Остались сомнения? Закажите бесплатный звонок.'), items: [
        qa(L, ['What if the tenant stops paying?', 'Что если арендатор перестанет платить?'], ['With rent guarantee you are paid every month, including legal costs to regain possession.', 'С гарантией аренды вы получаете выплату каждый месяц, включая юридические расходы на выселение.']),
        qa(L, ['Can I approve repairs?', 'Можно согласовывать ремонт?'], ['You set a limit; anything above it waits for your approval.', 'Вы задаёте лимит; всё, что выше, согласуется с вами.']),
        qa(L, ['Is there a minimum contract?', 'Есть ли минимальный срок договора?'], ['No — management is rolling with one month’s notice.', 'Нет — договор бессрочный, расторжение с уведомлением за месяц.']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('What could your property earn?', 'Сколько может приносить ваш объект?'), text: L('A free, no-obligation rental valuation within 48 hours.', 'Бесплатная оценка арендной ставки за 48 часов, без обязательств.'), cta: link(L, ['Get a free valuation', 'Бесплатная оценка'], '/contact') } }],
    ]),
    page('fees', ['Landlord fees — Wrenfield Lettings', 'Тарифы для собственников — Wrenfield Lettings'], ['Transparent landlord fees for tenant-find, rent collection and full management, with optional rent guarantee. All prices include VAT.', 'Прозрачные тарифы на поиск арендатора, сбор аренды и полное управление, с опциональной гарантией аренды. Цены с НДС.'], [
      pageHero(L, ['Fees', 'Тарифы'], ['Clear fees, no surprises', 'Понятные тарифы без сюрпризов'], ['Percentages are of the monthly rent, including VAT.', 'Проценты — от месячной аренды, с НДС.']),
      ['pricing', { variant: 'table', props: { items: [
        plan(L, ['Tenant find', 'Поиск арендатора'], ['60%', '60%'], ['of one month’s rent', 'от месячной аренды'], ['Marketing and photos\nViewings\nReferencing\nTenancy agreement', 'Реклама и фото\nПоказы\nПроверка арендаторов\nДоговор аренды'], [['Choose', 'Выбрать'], '/contact']),
        plan(L, ['Rent collection', 'Сбор аренды'], ['8%', '8%'], ['monthly', 'ежемесячно'], ['Marketing and photos\nViewings\nReferencing\nTenancy agreement\nRent collection\nMonthly statements', 'Реклама и фото\nПоказы\nПроверка арендаторов\nДоговор аренды\nСбор аренды\nЕжемесячные отчёты'], [['Choose', 'Выбрать'], '/contact']),
        plan(L, ['Full management', 'Полное управление'], ['12%', '12%'], ['monthly', 'ежемесячно'], ['Marketing and photos\nViewings\nReferencing\nTenancy agreement\nRent collection\nMonthly statements\nMaintenance and inspections\nLegal compliance', 'Реклама и фото\nПоказы\nПроверка арендаторов\nДоговор аренды\nСбор аренды\nЕжемесячные отчёты\nОбслуживание и осмотры\nСоответствие закону'], [['Choose', 'Выбрать'], '/contact'], true),
      ] } }],
      ['features', { variant: 'list', props: { heading: L('Optional extras', 'Дополнительные услуги'), items: [
        item(L, 'shield', ['Rent guarantee', 'Гарантия аренды'], ['+3% per month: rent paid even if the tenant defaults.', '+3% в месяц: выплата даже при неплатеже арендатора.']),
        item(L, 'check', ['Inventory report', 'Опись имущества'], ['£120 for a photographic check-in inventory.', '£120 за опись с фотографиями при заезде.']),
      ] } }],
    ]),
    page('tenants', ['For tenants — Wrenfield Lettings', 'Арендаторам — Wrenfield Lettings'], ['Report a repair, ask about your deposit or find out how to move out. Our tenant team answers within one working day.', 'Заявка на ремонт, вопрос о депозите или выезде. Команда для арендаторов отвечает в течение рабочего дня.'], [
      pageHero(L, ['Tenants', 'Арендаторам'], ['Help for our tenants', 'Помощь арендаторам']),
      ['faq', { variant: 'grid', props: { heading: L('Common requests', 'Частые вопросы'), items: [
        qa(L, ['How do I report a repair?', 'Как сообщить о поломке?'], ['Use the form on the contact page with photos; emergencies — call 24/7.', 'Через форму на странице контактов с фото; аварии — по телефону 24/7.']),
        qa(L, ['When is my deposit returned?', 'Когда вернут депозит?'], ['Within ten days of agreeing deductions after check-out.', 'В течение десяти дней после согласования удержаний при выезде.']),
        qa(L, ['Can I keep a pet?', 'Можно держать питомца?'], ['Many landlords agree; ask us before signing.', 'Многие собственники не против; уточните до подписания.']),
        qa(L, ['How much notice do I give?', 'За сколько предупреждать о выезде?'], ['Usually one month in writing after the fixed term.', 'Обычно за месяц письменно после окончания срочного периода.']),
      ] } }],
    ]),
    page('contact', ['Free rental valuation — Wrenfield', 'Бесплатная оценка аренды — Wrenfield'], ['Request a free rental valuation for your Bristol property or ask about management. We visit within 48 hours and reply with a written estimate.', 'Закажите бесплатную оценку арендной ставки или задайте вопрос об управлении. Приедем за 48 часов и пришлём письменную оценку.'], [
      pageHero(L, ['Valuation', 'Оценка'], ['Book your free valuation', 'Закажите бесплатную оценку']),
      ['contact', { variant: 'split', props: { heading: L('Tell us about the property', 'Расскажите об объекте'), form: 'contact' } }],
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'postcode', ['Property postcode', 'Индекс объекта'], false, 20), field.select(L, 'bedrooms', ['Bedrooms', 'Спален'], ['Studio', '1', '2', '3', '4+'])])],
});

// ================================================================== Agency

/** Brand & identity studio: Swiss/editorial, work index, studio page. */
const brandStudio = (L: Tx): TemplateDecl => ({
  id: 'agency-brand-studio',
  name: 'Studio Orlath',
  preset: 'signal',
  themePatch: { fonts: { heading: 'system-sans', body: 'system-sans' } },
  orgType: 'Organization',
  adminPreset: 'blog',
  footer: { variant: 'statement', props: { text: L('We design identities that still make sense in ten years.', 'Мы создаём айдентику, которая будет актуальна и через десять лет.'), legal: L('Studio Orlath · Copenhagen & Rotterdam', 'Studio Orlath · Копенгаген и Роттердам') } },
  nav: [['/', 'Index', 'Главная'], ['/work', 'Work', 'Работы'], ['/studio', 'Studio', 'Студия'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    page('', ['Studio Orlath — brand identity and design systems', 'Studio Orlath — айдентика и дизайн-системы'], ['Independent design studio for brand identity, type and design systems. Work for cultural institutions, manufacturers and technology companies.', 'Независимая студия айдентики, шрифтов и дизайн-систем. Проекты для культурных институций, производителей и технологических компаний.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('Independent design studio', 'Независимая дизайн-студия'), heading: L('Identities built on one clear idea', 'Айдентика, построенная на одной ясной идее'), subheading: L('We help organisations find what makes them different and turn it into a system — logo, type, colour, motion and tone of voice.', 'Помогаем найти, чем организация отличается, и превратить это в систему: логотип, шрифт, цвет, движение и интонацию.'), primaryCta: link(L, ['See the work', 'Смотреть работы'], '/work'), secondaryCta: link(L, ['Start a project', 'Начать проект'], '/contact'), image: img(L, 'abstract', 151, ['Identity system grid on a wall', 'Сетка айдентики на стене'], true) } }],
      ['gallery', { variant: 'feature', props: { heading: L('Selected work', 'Избранные проекты'), items: [
        shot(L, 'abstract', 152, ['Wayfinding for a maritime museum', 'Навигация для морского музея'], ['Maritime museum', 'Морской музей']),
        shot(L, 'abstract', 153, ['Packaging for a ceramics maker', 'Упаковка для керамической мастерской'], ['Ceramics maker', 'Керамика']),
        shot(L, 'abstract', 154, ['Type specimen for a city festival', 'Шрифтовой образец для городского фестиваля'], ['City festival', 'Фестиваль']),
        shot(L, 'abstract', 155, ['App icon set for a fintech', 'Иконки приложения для финтеха'], ['Fintech app', 'Финтех']),
        shot(L, 'abstract', 156, ['Annual report spreads', 'Развороты годового отчёта'], ['Annual report', 'Годовой отчёт']),
      ] } }],
      ['services', { variant: 'list', props: { eyebrow: L('Disciplines', 'Направления'), heading: L('What we do', 'Что мы делаем'), items: [
        service(L, 'spark', ['Brand strategy', 'Стратегия бренда'], ['Positioning, naming and the single idea everything else grows from.', 'Позиционирование, нейминг и главная идея, из которой вырастает всё остальное.']),
        service(L, 'star', ['Visual identity', 'Визуальная айдентика'], ['Logo, typography, colour, image style and motion principles.', 'Логотип, типографика, цвет, стиль изображений и принципы анимации.']),
        service(L, 'code', ['Design systems', 'Дизайн-системы'], ['Components and documentation your product team can ship with.', 'Компоненты и документация, с которыми работает продуктовая команда.']),
        service(L, 'pin', ['Environments', 'Пространства'], ['Wayfinding, signage and exhibitions.', 'Навигация, вывески и выставки.']),
      ] } }],
      ['logos', { variant: 'grid', props: { heading: L('Clients', 'Клиенты'), items: ['Harbour Museum', 'Keld Ceramics', 'Skarvik Festival', 'Fjelde Bank', 'Avelin Health', 'Morrow Press'].map((n) => logo(L, n)) } }],
      ['about', { variant: 'image-left', props: { eyebrow: L('Studio', 'Студия'), heading: L('Twelve designers, two cities, one table', 'Двенадцать дизайнеров, два города, один стол'), body: L('We keep the studio small on purpose: the people you meet in the first workshop are the people who design your identity.\n\nEvery project is led by a partner and documented so your team can carry it forward.', 'Мы специально остаёмся небольшой студией: те, кого вы видите на первой встрече, и создают вашу айдентику.\n\nКаждым проектом руководит партнёр, а результат документируется, чтобы ваша команда могла развивать его дальше.'), image: img(L, 'abstract', 157, ['Designers reviewing printed proofs', 'Дизайнеры смотрят печатные пробы']), cta: link(L, ['About the studio', 'О студии'], '/studio') } }],
      ['cta', { variant: 'centered', props: { heading: L('Have a project in mind?', 'Есть идея проекта?'), text: L('Tell us where you are today and where you need to be. We reply within two days.', 'Расскажите, где вы сейчас и куда хотите прийти. Ответим в течение двух дней.'), cta: link(L, ['Start a project', 'Начать проект'], '/contact') } }],
    ]),
    page('work', ['Work — Studio Orlath', 'Работы — Studio Orlath'], ['Identity, packaging, type and wayfinding projects for museums, festivals, manufacturers and financial technology companies.', 'Проекты айдентики, упаковки, шрифтов и навигации для музеев, фестивалей, производителей и финтех-компаний.'], [
      pageHero(L, ['Work', 'Работы'], ['Projects, 2019–2026', 'Проекты 2019–2026'], undefined, 'editorial'),
      ['news', { variant: 'feature', props: { heading: L('Case studies', 'Кейсы'), collection: 'cases', limit: 0 } }],
    ]),
    page('studio', ['The studio — Studio Orlath', 'О студии — Studio Orlath'], ['Who we are, how we work and the twelve people behind Studio Orlath in Copenhagen and Rotterdam. Partners lead every project.', 'Кто мы, как работаем и двенадцать человек Studio Orlath в Копенгагене и Роттердаме. Каждым проектом руководит партнёр.'], [
      pageHero(L, ['Studio', 'Студия'], ['How we work', 'Как мы работаем'], undefined, 'editorial'),
      ['process', { variant: 'numbered', props: { heading: L('Four phases, twelve to fourteen weeks', 'Четыре этапа, двенадцать–четырнадцать недель'), items: [
        step(L, ['Listen', 'Слушаем'], ['Workshops with leadership and customers.', 'Воркшопы с руководством и клиентами.'], ['2 weeks', '2 недели']),
        step(L, ['Define', 'Формулируем'], ['One idea, written down and agreed.', 'Одна идея — записанная и согласованная.'], ['2 weeks', '2 недели']),
        step(L, ['Design', 'Проектируем'], ['Identity system and key applications.', 'Система айдентики и ключевые носители.'], ['6–8 weeks', '6–8 недель']),
        step(L, ['Hand over', 'Передаём'], ['Guidelines, files and team training.', 'Гайдлайны, файлы и обучение команды.'], ['2 weeks', '2 недели']),
      ] } }],
      ['team', { variant: 'cards', props: { heading: L('Partners', 'Партнёры'), items: [
        person(L, 1, ['Freja Holm', 'Фрея Хольм'], ['Partner, strategy', 'Партнёр, стратегия']),
        person(L, 2, ['Ruben de Vries', 'Рубен де Врис'], ['Partner, identity', 'Партнёр, айдентика']),
        person(L, 3, ['Aiko Tanaka', 'Айко Танака'], ['Partner, type design', 'Партнёр, шрифтовой дизайн']),
        person(L, 4, ['Malik Osei', 'Малик Осеи'], ['Partner, digital', 'Партнёр, цифровые продукты']),
      ] } }],
    ]),
    page('contact', ['Start a project — Studio Orlath', 'Начать проект — Studio Orlath'], ['Tell Studio Orlath about your organisation, timeline and budget. A partner replies within two working days to arrange a first conversation.', 'Расскажите Studio Orlath об организации, сроках и бюджете. Партнёр ответит в течение двух рабочих дней и предложит первую встречу.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Start a project', 'Начать проект'], undefined, 'editorial'),
      ['contact', { variant: 'split', props: { heading: L('Project enquiry', 'Заявка на проект'), intro: L('Budgets for identity projects usually start at €40,000.', 'Бюджет проектов по айдентике обычно начинается от €40 000.'), form: 'contact' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'cases', ['Case studies', 'Кейсы'], [
      post(L, 'harbour-museum', '2026-09-20', ['Harbour Museum: wayfinding and identity', 'Harbour Museum: навигация и айдентика'], ['A signal-flag alphabet turned into a complete identity.', 'Алфавит сигнальных флагов превратился в полноценную айдентику.'], 158, ['We built the identity around international maritime signal flags, used for wayfinding, tickets and the museum shop.', 'Мы построили айдентику на международных морских сигнальных флагах — в навигации, билетах и музейном магазине.']),
      post(L, 'keld-ceramics', '2026-06-11', ['Keld Ceramics: packaging that stays', 'Keld Ceramics: упаковка, которую хранят'], ['Recycled-pulp packaging customers keep as storage.', 'Упаковка из переработанной целлюлозы, которую покупатели оставляют для хранения.'], 159, ['A modular pulp box system replaced plastic inserts and became part of the product.', 'Модульная система коробок из целлюлозы заменила пластиковые вкладыши и стала частью продукта.']),
      post(L, 'skarvik-festival', '2026-03-04', ['Skarvik Festival: a variable typeface', 'Skarvik Festival: вариативный шрифт'], ['A typeface that stretches with the northern lights forecast.', 'Шрифт, который меняет ширину вместе с прогнозом северного сияния.'], 160, ['The festival’s variable typeface responds to live aurora data on screens and posters.', 'Вариативный шрифт фестиваля реагирует на данные о сиянии на экранах и афишах.']),
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'company', ['Organisation', 'Организация']), field.select(L, 'budget', ['Budget', 'Бюджет'], ['€40–80k', '€80–150k', '€150k+', 'Not sure yet'])])],
});

/** Performance-marketing agency: ROI proof, audit quiz, retainers. */
const growth = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'spend', question: ['Monthly ad spend?', 'Рекламный бюджет в месяц?'], options: [[['Under €10k', 'До €10 тыс.'], 0], [['€10–50k', '€10–50 тыс.'], 1500], [['€50–200k', '€50–200 тыс.'], 3500], [['Over €200k', 'Более €200 тыс.'], 6500]] },
    { field: 'channels', question: ['Which channels?', 'Какие каналы?'], options: [[['Search only', 'Только поиск'], 0], [['Search + social', 'Поиск + соцсети'], 1200], [['Full funnel incl. video', 'Вся воронка, включая видео'], 2400]] },
    { field: 'goal', question: ['Main goal?', 'Главная цель?'], options: [[['Online sales', 'Онлайн-продажи'], 0], [['Qualified leads', 'Качественные лиды'], 0], [['App installs', 'Установки приложения'], 500]] },
  ];
  return {
    id: 'agency-performance',
    name: 'Brevant Growth',
    preset: 'midnight',
    orgType: 'Organization',
    adminPreset: 'landing',
    header: { variant: 'floating' },
    footer: { variant: 'minimal', props: { legal: L('Certified partner of major ad platforms', 'Сертифицированный партнёр крупных рекламных платформ') } },
    nav: [['/', 'Results', 'Результаты'], ['/#audit', 'Free audit', 'Аудит'], ['/#pricing', 'Retainers', 'Тарифы'], ['/contact', 'Contact', 'Контакты']],
    pages: [
      page('', ['Brevant Growth — performance marketing that pays back', 'Brevant Growth — перформанс-маркетинг с окупаемостью'], ['Paid search, social and video for e-commerce and B2B. Weekly reporting on revenue, not clicks. Free ad account audit in five working days.', 'Платный поиск, соцсети и видео для e-commerce и B2B. Еженедельные отчёты о выручке, а не о кликах. Бесплатный аудит за пять рабочих дней.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Paid search · social · video', 'Поиск · соцсети · видео'), heading: L('We are paid to grow revenue, not impressions', 'Нам платят за рост выручки, а не показов'), subheading: L('A senior team runs your ad accounts, tests creative weekly and reports the one number that matters: profit per euro spent.', 'Опытная команда ведёт рекламные кабинеты, еженедельно тестирует креативы и показывает главную цифру — прибыль на каждый вложенный евро.'), primaryCta: link(L, ['Get a free audit', 'Бесплатный аудит'], '#audit'), secondaryCta: link(L, ['See retainers', 'Тарифы'], '#pricing'), image: img(L, 'abstract', 171, ['Return on ad spend chart rising', 'Растущий график окупаемости рекламы'], true) } }],
        ['stats', { variant: 'cards', props: { heading: L('Average results in the first six months', 'Средние результаты за первые полгода'), items: [stat(L, '+62%', ['revenue from paid channels', 'выручки из платных каналов']), stat(L, '−31%', ['cost per acquisition', 'стоимости привлечения']), stat(L, '4.6×', ['return on ad spend', 'окупаемость рекламы']), stat(L, '93%', ['clients renew after year one', 'клиентов продлевают после года'])] } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('Our method', 'Наш подход'), heading: L('Ninety days to a profitable account', 'Девяносто дней до прибыльного кабинета'), items: [
          step(L, ['Audit', 'Аудит'], ['Tracking, structure and wasted spend, fixed first.', 'Аналитика, структура и потерянный бюджет — исправляем в первую очередь.'], ['Week 1', 'Неделя 1']),
          step(L, ['Rebuild', 'Перестройка'], ['New campaign structure around margin, not volume.', 'Новая структура кампаний вокруг маржи, а не объёма.'], ['Weeks 2–4', 'Недели 2–4']),
          step(L, ['Test', 'Тесты'], ['Five new creatives and two landing variants every week.', 'Пять новых креативов и два варианта посадочной каждую неделю.'], ['Weeks 5–10', 'Недели 5–10']),
          step(L, ['Scale', 'Масштаб'], ['Budget moves to what pays back.', 'Бюджет переходит в то, что окупается.'], ['Week 11+', 'Неделя 11+']),
        ] } }],
        ['services', { variant: 'bento', props: { heading: L('Channels we run', 'Каналы, с которыми работаем'), items: [
          service(L, 'chart', ['Paid search & shopping', 'Поиск и торговые кампании'], ['Product feeds, bidding to margin and search-term mining every week.', 'Товарные фиды, ставки по марже и еженедельная чистка поисковых запросов.'], undefined, img(L, 'abstract', 172, ['Search campaign dashboard', 'Панель поисковых кампаний'])),
          service(L, 'users', ['Paid social', 'Таргетированная реклама'], ['Prospecting and retargeting with weekly creative tests.', 'Привлечение и ретаргетинг с еженедельными тестами креативов.']),
          service(L, 'star', ['Video ads', 'Видеореклама'], ['Short-form video produced and tested in-house.', 'Короткие видео — производим и тестируем сами.']),
          service(L, 'code', ['Tracking & analytics', 'Аналитика'], ['Server-side tracking and a weekly profit dashboard.', 'Серверная аналитика и еженедельная панель прибыли.']),
        ] } }],
        ['testimonials', { variant: 'wall', props: { heading: L('Clients on the numbers', 'Клиенты о цифрах'), items: [
          quote(L, ['ROAS went from 2.1 to 5.4 in four months while we doubled spend.', 'ROAS вырос с 2,1 до 5,4 за четыре месяца при удвоении бюджета.'], ['Nadia K.', 'Надя К.'], ['Founder, outdoor apparel', 'Основатель бренда одежды для туризма']),
          quote(L, ['First agency that reports profit, not clicks.', 'Первое агентство, которое показывает прибыль, а не клики.'], ['Stefan W.', 'Штефан В.'], ['CMO, B2B software', 'Директор по маркетингу, B2B-софт']),
          quote(L, ['Cost per lead halved and sales say the leads are better.', 'Стоимость лида упала вдвое, а продажи говорят, что лиды лучше.'], ['Laura P.', 'Лаура П.'], ['Marketing lead, solar installer', 'Руководитель маркетинга, монтаж солнечных панелей']),
          quote(L, ['Weekly calls are short and every one ends with a decision.', 'Еженедельные созвоны короткие, и каждый заканчивается решением.'], ['Omar H.', 'Омар Х.'], ['E-commerce director, furniture', 'Директор e-commerce, мебель']),
        ] } }],
        ['quiz', { variant: 'steps', attrs: { id: 'audit', className: '', data: {} }, props: { eyebrow: L('Free audit', 'Бесплатный аудит'), heading: L('Get a free ad account audit', 'Бесплатный аудит рекламного кабинета'), intro: L('Three questions — we send an indicative monthly retainer now and the full audit within five working days.', 'Три вопроса — сразу покажем ориентировочную стоимость ведения, а полный аудит пришлём за пять рабочих дней.'), form: 'audit', basePrice: 2500, currency: L('€'), steps: quizSteps(L, steps), finalTitle: L('Where should we send the audit?', 'Куда отправить аудит?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') } }],
        ['pricing', { variant: 'compact', attrs: { id: 'pricing', className: '', data: {} }, props: { heading: L('Monthly retainers', 'Ежемесячное ведение'), intro: L('No setup fees, three-month minimum, then monthly.', 'Без платы за запуск; минимум три месяца, затем помесячно.'), items: [
          plan(L, ['Launch', 'Launch'], ['€2,500', '€2,500'], ['/month', '/мес'], ['One channel\nWeekly report\nMonthly creative test', 'Один канал\nЕженедельный отчёт\nЕжемесячный тест креативов'], [['Start with Launch', 'Выбрать Launch'], '/contact']),
          plan(L, ['Growth', 'Growth'], ['€5,500', '€5,500'], ['/month', '/мес'], ['Three channels\nWeekly creative tests\nProfit dashboard', 'Три канала\nЕженедельные тесты креативов\nПанель прибыли'], [['Start with Growth', 'Выбрать Growth'], '/contact'], true),
          plan(L, ['Scale', 'Scale'], ['€9,500', '€9,500'], ['/month', '/мес'], ['All channels\nIn-house video\nDedicated analyst', 'Все каналы\nСобственное видео\nВыделенный аналитик'], [['Start with Scale', 'Выбрать Scale'], '/contact']),
        ] } }],
        ['faq', { variant: 'grid', props: { heading: L('Questions before signing', 'Вопросы до подписания'), items: [
          qa(L, ['Do you take a percentage of spend?', 'Берёте процент от бюджета?'], ['No — a flat retainer, so we never benefit from wasted spend.', 'Нет — фиксированная оплата, поэтому нам невыгодно тратить лишнее.']),
          qa(L, ['Who owns the ad accounts?', 'Кому принадлежат кабинеты?'], ['You do, always. We work with access you can revoke.', 'Всегда вам. Мы работаем с доступом, который вы можете отозвать.']),
          qa(L, ['What is the minimum budget?', 'Какой минимальный бюджет?'], ['We recommend at least €5,000 per month in ad spend.', 'Рекомендуем от €5 000 в месяц на рекламу.']),
          qa(L, ['How fast will we see results?', 'Когда будут результаты?'], ['Wasted spend is fixed in week one; growth usually shows by month three.', 'Потери убираем в первую неделю; рост обычно виден к третьему месяцу.']),
        ] } }],
      ]),
      page('contact', ['Contact Brevant Growth', 'Контакты Brevant Growth'], ['Talk to a senior strategist about your ad accounts, budget and goals. We reply within one working day and never send junior sales reps.', 'Обсудите со старшим стратегом рекламные кабинеты, бюджет и цели. Отвечаем в течение рабочего дня — без младших менеджеров по продажам.'], [
        pageHero(L, ['Contact', 'Контакты'], ['Talk to a senior strategist', 'Поговорите со старшим стратегом']),
        ['contact', { variant: 'centered', props: { heading: L('Send a message', 'Написать нам'), form: 'contact' } }],
      ]),
    ],
    forms: [contactForm(L, [field.text(L, 'site', ['Company website', 'Сайт компании'], false, 200)]), quizForm(L, 'audit', steps, ['Request my audit', 'Заказать аудит'], ['Thank you! Your audit will arrive within five working days.', 'Спасибо! Аудит придёт в течение пяти рабочих дней.'], [field.name(L), field.email(L), field.text(L, 'site', ['Company website', 'Сайт компании'], false, 200)])],
  };
};

// ================================================================== HoReCa

/** Neighbourhood bakery-café: daily menu with prices, pre-orders, opening hours. */
const bakery = (L: Tx): TemplateDecl => ({
  id: 'horeca-bakery',
  name: 'Ollery Bakehouse',
  preset: 'sand',
  themePatch: { colors: { primary: '#7A3E1D', secondary: '#4A2512', accent: '#9A5B13', background: '#FFFBF4', surface: '#F5ECDD', text: '#2A1A10', muted: '#5F4B3C' }, radius: 'lg', fonts: { heading: 'system-serif', body: 'humanist' } },
  orgType: 'LocalBusiness',
  adminPreset: 'catalog',
  org: { phone: '+44 161 555 0120', address: '14 Mill Lane, Manchester' },
  header: { variant: 'centered' },
  nav: [['/', 'Bakehouse', 'Пекарня'], ['/menu', 'Today’s bakes', 'Выпечка'], ['/classes', 'Baking classes', 'Мастер-классы'], ['/contact', 'Pre-order', 'Предзаказ']],
  pages: [
    page('', ['Ollery Bakehouse — sourdough and pastries in Manchester', 'Ollery Bakehouse — хлеб на закваске и выпечка в Манчестере'], ['Neighbourhood bakery and café on Mill Lane: naturally leavened bread, laminated pastries and coffee. Pre-order for collection from 7:30 every morning.', 'Районная пекарня и кафе: хлеб на закваске, слоёная выпечка и кофе. Предзаказ с выдачей с 7:30 каждое утро.'], [
      ['hero', { variant: 'centered', props: { eyebrow: L('Open daily from 7:30', 'Открыто ежедневно с 7:30'), heading: L('Bread baked overnight, gone by lunchtime', 'Хлеб, испечённый ночью, раскупают к обеду'), subheading: L('Sourdough proved for 36 hours, butter croissants laminated by hand and coffee from a roaster down the road.', 'Хлеб на закваске с расстойкой 36 часов, круассаны ручной ламинации и кофе от обжарщика с соседней улицы.'), primaryCta: link(L, ['Pre-order for tomorrow', 'Предзаказ на завтра'], '/contact'), secondaryCta: link(L, ['See today’s bakes', 'Сегодняшняя выпечка'], '/menu'), image: img(L, 'food', 181, ['Loaves of sourdough on a wooden counter', 'Буханки хлеба на закваске на деревянном прилавке'], true) } }],
      ['catalog', { variant: 'cards', props: { eyebrow: L('Today’s bakes', 'Выпечка дня'), heading: L('From the oven this morning', 'Из печи этим утром'), collection: 'products', limit: 4, showPrice: true, allLink: link(L, ['Full menu', 'Всё меню'], '/menu') }, style: { background: 'surface', paddingY: 'lg', columns: 4, align: 'left' } }],
      ['process', { variant: 'timeline', props: { eyebrow: L('How we bake', 'Как мы печём'), heading: L('A baking day at Ollery', 'Один день пекарни Ollery'), intro: L('Slow dough, stone-milled local flour and real butter — nothing else.', 'Медленное тесто, местная мука жернового помола и настоящее масло — и больше ничего.'), items: [
        step(L, ['Mix the dough', 'Замес'], ['Heritage wheat and rye, water, salt and our starter; then 36 hours of cold proving.', 'Старые сорта пшеницы и ржи, вода, соль и закваска; затем 36 часов холодной расстойки.'], ['22:00', '22:00']),
        step(L, ['Shape and laminate', 'Формовка и раскатка'], ['Loaves are shaped by hand; pastries are laminated with cultured butter.', 'Хлеб формуем вручную, слоёное тесто раскатываем со сливочным маслом.'], ['03:30', '03:30']),
        step(L, ['Bake', 'Выпечка'], ['Bread goes into the deck oven first, pastries follow.', 'Сначала хлеб в подовую печь, за ним выпечка.'], ['05:00', '05:00']),
        step(L, ['Doors open', 'Открываемся'], ['Pre-orders are boxed and waiting; whatever is left is gone by lunchtime.', 'Предзаказы уже упакованы; остальное раскупают к обеду.'], ['07:30', '07:30']),
      ] } }],
      ['gallery', { variant: 'masonry', props: { heading: L('Inside the bakehouse', 'В пекарне'), items: [
        shot(L, 'food', 182, ['Croissants cooling on racks', 'Круассаны остывают на решётках']),
        shot(L, 'food', 183, ['Baker shaping dough at dawn', 'Пекарь формует тесто на рассвете']),
        shot(L, 'food', 184, ['Cinnamon buns', 'Булочки с корицей']),
        shot(L, 'food', 185, ['Café tables by the window', 'Столики у окна']),
        shot(L, 'food', 186, ['Rye loaves', 'Ржаные буханки']),
        shot(L, 'food', 187, ['Flat white and a pastry', 'Флэт уайт и выпечка']),
      ] } }],
      ['columns', { variant: 'equal', props: { heading: L('Visit the bakehouse', 'Приходите в пекарню'), cols: [
        { blocks: [{ kind: 'heading', text: L('Opening hours', 'Часы работы') }, { kind: 'list', text: L('Mon–Fri 7:30–16:00\nSat 8:00–15:00\nSun 8:00–13:00', 'Пн–Пт 7:30–16:00\nСб 8:00–15:00\nВс 8:00–13:00') }] },
        { blocks: [{ kind: 'heading', text: L('Find us', 'Как нас найти') }, { kind: 'text', text: L('14 Mill Lane, Manchester — five minutes from the tram stop. Six tables inside, two on the pavement.', 'Манчестер, 14 Mill Lane — пять минут от остановки трамвая. Шесть столиков внутри, два на улице.') }] },
        { blocks: [{ kind: 'heading', text: L('Weekend classes', 'Мастер-классы по выходным') }, { kind: 'text', text: L('Sourdough and croissant classes for six people, everything included.', 'Хлеб на закваске и круассаны, до шести человек, всё включено.') }, { kind: 'link', link: { label: L('See class dates', 'Даты занятий'), href: '/classes' } }] },
      ] } }],
      ['contact', { variant: 'cards', props: { heading: L('Pre-order for collection', 'Предзаказ с самовывозом'), intro: L('Order by 18:00 for the next morning; collect from 7:30.', 'Закажите до 18:00 — заберите следующим утром с 7:30.'), form: 'contact' } }],
    ]),
    page('menu', ['Menu and prices — Ollery Bakehouse', 'Меню и цены — Ollery Bakehouse'], ['Breads, pastries, cakes and drinks with today’s prices. Vegan and rye options every day; ask us about allergens at the counter.', 'Хлеб, выпечка, торты и напитки с ценами. Веганские и ржаные варианты каждый день; об аллергенах спросите у кассы.'], [
      pageHero(L, ['Menu', 'Меню'], ['Breads, pastries and coffee', 'Хлеб, выпечка и кофе']),
      ['catalog', { variant: 'list', props: { heading: L('Everything we bake', 'Всё, что мы печём'), collection: 'products', limit: 0, showPrice: true } }],
    ]),
    page('classes', ['Baking classes — Ollery Bakehouse', 'Мастер-классы — Ollery Bakehouse'], ['Weekend sourdough and croissant classes for six people, with flour, starter and a box of bakes to take home. Book a place online.', 'Мастер-классы по хлебу на закваске и круассанам по выходным, до шести человек, с мукой, закваской и выпечкой с собой.'], [
      pageHero(L, ['Classes', 'Мастер-классы'], ['Learn to bake with our team', 'Научитесь печь с нашей командой'], ['Six people per class, everything included.', 'До шести человек, всё включено.']),
      ['schedule', { variant: 'cards', props: { heading: L('Upcoming classes', 'Ближайшие занятия'), allLabel: L('All classes', 'Все занятия'), days: [
        { label: L('Saturday 6 Feb', 'Суббота, 6 февраля'), sessions: [{ time: L('09:00'), title: L('Sourdough from scratch', 'Хлеб на закваске с нуля'), speaker: L('With head baker Tom', 'С главным пекарем Томом'), room: L('Bread', 'Хлеб') }, { time: L('14:00'), title: L('Croissants and pain au chocolat', 'Круассаны и пен-о-шоколя'), speaker: L('With pastry chef Ana', 'С кондитером Аной'), room: L('Pastry', 'Выпечка') }] },
        { label: L('Saturday 13 Feb', 'Суббота, 13 февраля'), sessions: [{ time: L('09:00'), title: L('Rye and seeded breads', 'Ржаной хлеб и хлеб с семенами'), speaker: L('With head baker Tom', 'С главным пекарем Томом'), room: L('Bread', 'Хлеб') }, { time: L('14:00'), title: L('Cinnamon buns', 'Булочки с корицей'), speaker: L('With pastry chef Ana', 'С кондитером Аной'), room: L('Pastry', 'Выпечка') }] },
      ] } }],
      ['pricing', { variant: 'compact', props: { heading: L('Class prices', 'Стоимость'), items: [
        plan(L, ['Half-day class', 'Полдня'], ['£75', '£75'], ['per person', 'с человека'], ['All ingredients\nStarter to take home\nBox of bakes', 'Все ингредиенты\nЗакваска с собой\nКоробка выпечки'], [['Book a place', 'Записаться'], '/contact']),
        plan(L, ['Gift voucher', 'Подарочный сертификат'], ['£75', '£75'], ['valid 12 months', 'действует 12 месяцев'], ['Any class\nPrinted card', 'Любое занятие\nПечатная открытка'], [['Request a voucher', 'Заявка на сертификат'], '/contact'], true),
      ] } }],
    ]),
    page('contact', ['Pre-order and contact — Ollery Bakehouse', 'Предзаказ и контакты — Ollery Bakehouse'], ['Pre-order bread and pastries for collection, book a baking class or ask about celebration cakes. Order by 18:00 for the next morning.', 'Предзаказ хлеба и выпечки, запись на мастер-класс или вопрос о праздничном торте. Заказ до 18:00 — на следующее утро.'], [
      pageHero(L, ['Pre-order', 'Предзаказ'], ['Order ahead, skip the queue', 'Закажите заранее — без очереди']),
      ['contact', { variant: 'split', props: { heading: L('Your order', 'Ваш заказ'), intro: L('List what you would like and the collection day; we confirm by email.', 'Перечислите, что хотите, и день самовывоза — подтвердим по почте.'), form: 'contact' } }],
    ]),
  ],
  collections: [
    productsCol(L, 'products', ['Menu', 'Меню'], [
      product(L, 'country-sourdough', ['Country sourdough loaf', 'Деревенский хлеб на закваске'], ['800 g, wheat and a little rye.', '800 г, пшеница и немного ржи.'], 'Bread', '£5.20', 5.2, 'food', 188, undefined, 'GBP'),
      product(L, 'butter-croissant', ['Butter croissant, hand-laminated', 'Круассан на сливочном масле'], ['Cultured butter, 27 layers.', 'Масло из сквашенных сливок, 27 слоёв.'], 'Pastry', '£3.40', 3.4, 'food', 189, undefined, 'GBP'),
      product(L, 'cardamom-bun', ['Cardamom knot bun', 'Булочка-узелок с кардамоном'], ['Swedish-style, freshly ground cardamom.', 'По-шведски, со свежемолотым кардамоном.'], 'Pastry', '£3.20', 3.2, 'food', 190, undefined, 'GBP'),
      product(L, 'seeded-rye', ['Seeded rye loaf, 100% rye', 'Ржаной хлеб с семенами'], ['Sunflower, flax and pumpkin seeds.', 'Семена подсолнечника, льна и тыквы.'], 'Bread', '£5.80', 5.8, 'food', 191, undefined, 'GBP'),
      product(L, 'flat-white', ['Flat white, local roast', 'Флэт уайт, местная обжарка'], ['Double shot, whole or oat milk.', 'Двойной эспрессо, коровье или овсяное молоко.'], 'Drinks', '£3.30', 3.3, 'food', 192, undefined, 'GBP'),
    ]),
  ],
  forms: [contactForm(L, [field.select(L, 'collection', ['Collection day', 'День самовывоза'], ['Tomorrow', 'Saturday', 'Sunday', 'Other']), field.text(L, 'items', ['What would you like?', 'Что заказать?'], true, 400)])],
});

/** Boutique hotel: rooms, packages, gallery, booking enquiry. */
const hotel = (L: Tx): TemplateDecl => ({
  id: 'horeca-hotel',
  name: 'Hotel Aldermoor',
  preset: 'paper',
  themePatch: { colors: { primary: '#23412F', secondary: '#152A1E', accent: '#8A5A1C', background: '#FAF8F3', surface: '#EFEBE1', text: '#1B231D', muted: '#545B52' } },
  orgType: 'LocalBusiness',
  adminPreset: 'catalog',
  org: { phone: '+44 15394 555 01', address: 'Lakeside Road, Cumbria' },
  header: { variant: 'floating' },
  footer: { variant: 'statement', props: { text: L('Eighteen rooms between the fells and the lake.', 'Восемнадцать номеров между холмами и озером.'), legal: L('Check-in from 15:00 · Check-out until 11:00', 'Заезд с 15:00 · Выезд до 11:00') } },
  nav: [['/', 'Hotel', 'Отель'], ['/rooms', 'Rooms', 'Номера'], ['/#stays', 'Stays', 'Пакеты'], ['/contact', 'Book', 'Бронирование']],
  pages: [
    page('', ['Hotel Aldermoor — a lakeside boutique hotel', 'Hotel Aldermoor — бутик-отель на берегу озера'], ['Eighteen rooms on the lake shore with a wood-fired sauna, a kitchen garden restaurant and walking routes from the door. Book direct for the best rate.', 'Восемнадцать номеров на берегу озера, сауна на дровах, ресторан с собственным огородом и тропы от порога. Бронируйте напрямую по лучшей цене.'], [
      ['hero', { variant: 'image-bg', props: { eyebrow: L('Book direct · breakfast included', 'Прямое бронирование · завтрак включён'), heading: L('Slow mornings by the water', 'Неспешные утра у воды'), subheading: L('A stone house on the lake with eighteen rooms, a sauna on the jetty and dinner from our own garden.', 'Каменный дом у озера: восемнадцать номеров, сауна на причале и ужин с собственного огорода.'), primaryCta: link(L, ['Check availability', 'Проверить даты'], '/contact'), secondaryCta: link(L, ['See the rooms', 'Посмотреть номера'], '/rooms'), image: img(L, 'building', 201, ['Stone hotel by a misty lake', 'Каменный отель у туманного озера'], true) } }],
      ['about', { variant: 'editorial', props: { eyebrow: L('The house', 'Дом'), heading: L('A Victorian boathouse, gently restored', 'Викторианский лодочный дом, бережно восстановленный'), body: L('Aldermoor was built in 1874 as a summer house for boating parties. We kept the stone walls, oak beams and the view, and added deep baths, good beds and quiet.\n\nThere are no televisions in the rooms — there is a library, a fire and a lake instead.', 'Aldermoor построили в 1874 году как летний дом для лодочных прогулок. Мы сохранили каменные стены, дубовые балки и вид, а добавили глубокие ванны, хорошие кровати и тишину.\n\nТелевизоров в номерах нет — вместо них библиотека, камин и озеро.'), image: img(L, 'building', 202, ['Library with a fireplace', 'Библиотека с камином']) } }],
      ['catalog', { variant: 'feature', props: { eyebrow: L('Rooms', 'Номера'), heading: L('Eighteen rooms, four kinds of view', 'Восемнадцать номеров, четыре вида из окна'), collection: 'products', limit: 4, showPrice: true, allLink: link(L, ['All rooms', 'Все номера'], '/rooms') } }],
      ['gallery', { variant: 'feature', props: { heading: L('Around the lake', 'Вокруг озера'), items: [
        shot(L, 'building', 203, ['Sauna on the jetty', 'Сауна на причале'], ['Jetty sauna', 'Сауна на причале']),
        shot(L, 'food', 204, ['Dinner from the kitchen garden', 'Ужин с огорода'], ['Garden dinner', 'Ужин из сада']),
        shot(L, 'building', 205, ['Rowing boats at dawn', 'Лодки на рассвете'], ['Rowing boats', 'Лодки']),
        shot(L, 'building', 206, ['Walking path on the fells', 'Тропа по холмам'], ['Fell walks', 'Прогулки']),
        shot(L, 'building', 207, ['Bath with a lake view', 'Ванна с видом на озеро'], ['Lake-view bath', 'Ванна с видом']),
      ] } }],
      ['pricing', { variant: 'compact', attrs: { id: 'stays', className: '', data: {} }, props: { heading: L('Stays and packages', 'Пакеты проживания'), intro: L('Prices per room per night for two, breakfast included.', 'Цены за номер в сутки на двоих, завтрак включён.'), items: [
        plan(L, ['Lake break', 'Отдых у озера'], ['£240', '£240'], ['/night', '/ночь'], ['Breakfast\nSauna session\nLate check-out', 'Завтрак\nСеанс в сауне\nПоздний выезд'], [['Request this stay', 'Запросить бронь'], '/contact']),
        plan(L, ['Garden dinner stay', 'С ужином из сада'], ['£330', '£330'], ['/night', '/ночь'], ['Breakfast\nFive-course dinner\nSauna session', 'Завтрак\nУжин из пяти блюд\nСеанс в сауне'], [['Request this stay', 'Запросить бронь'], '/contact'], true),
        plan(L, ['Three nights, pay two', 'Три ночи по цене двух'], ['£480', '£480'], ['/stay', '/за пакет'], ['Sunday to Thursday\nBreakfast\nPacked walking lunch', 'С воскресенья по четверг\nЗавтрак\nЛанч с собой на прогулку'], [['Request this stay', 'Запросить бронь'], '/contact']),
      ] } }],
      ['faq', { variant: 'accordion', props: { heading: L('Before you arrive', 'Перед приездом'), items: [
        qa(L, ['Are dogs welcome?', 'Можно с собакой?'], ['In four garden rooms, £25 per stay with bed and bowls provided.', 'В четырёх номерах с выходом в сад, £25 за проживание, лежанка и миски есть.']),
        qa(L, ['Is there parking?', 'Есть ли парковка?'], ['Free parking for every room and two EV chargers.', 'Бесплатная парковка для каждого номера и две зарядки для электромобилей.']),
        qa(L, ['Can children stay?', 'Можно с детьми?'], ['Children over eight are welcome in family rooms.', 'Дети старше восьми лет — в семейных номерах.']),
      ] } }],
      ['contact', { variant: 'centered', props: { heading: L('Check availability', 'Проверить свободные даты'), intro: L('Send your dates — we reply with availability and the best direct rate within a few hours.', 'Укажите даты — в течение нескольких часов ответим о наличии и лучшей цене.'), form: 'contact' } }],
    ]),
    page('rooms', ['Rooms and suites — Hotel Aldermoor', 'Номера и люксы — Hotel Aldermoor'], ['Garden rooms, lake-view rooms, family rooms and the boathouse suite: sizes, beds, views and nightly rates with breakfast included.', 'Номера с выходом в сад, с видом на озеро, семейные и люкс в лодочном доме: площади, кровати, виды и цены с завтраком.'], [
      pageHero(L, ['Rooms', 'Номера'], ['Choose your room', 'Выберите номер']),
      ['catalog', { variant: 'cards', props: { heading: L('All rooms', 'Все номера'), collection: 'products', limit: 0, showPrice: true } }],
    ]),
    page('contact', ['Book a stay — Hotel Aldermoor', 'Бронирование — Hotel Aldermoor'], ['Send your dates and room preference to book directly with Hotel Aldermoor. Direct bookings get the best rate and free late check-out.', 'Укажите даты и номер, чтобы забронировать напрямую. При прямом бронировании — лучшая цена и бесплатный поздний выезд.'], [
      pageHero(L, ['Booking', 'Бронирование'], ['Book directly with us', 'Бронируйте напрямую']),
      ['contact', { variant: 'cards', props: { heading: L('Booking request', 'Запрос на бронирование'), form: 'contact' } }],
    ]),
  ],
  collections: [
    productsCol(L, 'products', ['Rooms', 'Номера'], [
      product(L, 'garden-room', ['Garden room with terrace', 'Номер с террасой в сад'], ['22 m², king bed, door to the garden, dogs welcome.', '22 м², кровать king-size, выход в сад, можно с собакой.'], 'Garden', 'from £210', 210, 'building', 208, undefined, 'GBP'),
      product(L, 'lake-view-room', ['Lake-view room with bath', 'Номер с видом на озеро'], ['26 m², freestanding bath by the window.', '26 м², отдельно стоящая ванна у окна.'], 'Lake view', 'from £260', 260, 'building', 209, undefined, 'GBP'),
      product(L, 'family-room', ['Family room for four', 'Семейный номер на четверых'], ['34 m², king bed and two singles.', '34 м², кровать king-size и две односпальные.'], 'Family', 'from £290', 290, 'building', 210, undefined, 'GBP'),
      product(L, 'boathouse-suite', ['The boathouse suite', 'Люкс в лодочном доме'], ['48 m², private jetty and wood burner.', '48 м², собственный причал и дровяная печь.'], 'Suite', 'from £420', 420, 'building', 211, undefined, 'GBP'),
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'dates', ['Arrival and departure dates', 'Даты заезда и выезда'], true, 80), field.select(L, 'guests', ['Guests', 'Гостей'], ['1', '2', '3', '4'])])],
});

// ================================================================== Medical

/** Dental clinic: treatment price table, first-visit steps, treatment finder quiz. */
const dental = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'concern', question: ['What brings you in?', 'Что вас беспокоит?'], options: [[['Check-up and cleaning', 'Осмотр и чистка'], 0], [['Tooth pain', 'Зубная боль'], 60], [['Straighter teeth', 'Выравнивание зубов'], 2900], [['Missing tooth', 'Отсутствует зуб'], 1800]] },
    { field: 'last', question: ['When was your last visit?', 'Когда вы были у стоматолога?'], options: [[['Within a year', 'В течение года'], 0], [['1–3 years ago', '1–3 года назад'], 40], [['More than 3 years', 'Более 3 лет назад'], 80]] },
    { field: 'anxiety', question: ['How do you feel about dentists?', 'Как вы относитесь к стоматологам?'], options: [[['Relaxed', 'Спокойно'], 0], [['A little nervous', 'Немного волнуюсь'], 0], [['Very anxious', 'Очень боюсь'], 90]] },
  ];
  return {
    id: 'medical-dental',
    name: 'Lindqvale Dental',
    preset: 'sage',
    themePatch: { colors: { primary: '#1E5F74', secondary: '#133C4A', accent: '#A04A1E', background: '#FFFFFF', surface: '#EEF5F7', text: '#10242B', muted: '#475C63' } },
    orgType: 'MedicalClinic',
    adminPreset: 'landing',
    org: { phone: '+46 8 555 0160', address: 'Södermalm, Stockholm' },
    nav: [['/', 'Clinic', 'Клиника'], ['/treatments', 'Treatments & prices', 'Лечение и цены'], ['/#finder', 'Which treatment?', 'Подбор'], ['/contact', 'Book', 'Запись']],
    pages: [
      page('', ['Lindqvale Dental — calm dentistry in Stockholm', 'Lindqvale Dental — спокойная стоматология в Стокгольме'], ['Family and cosmetic dentistry with fixed prices, evening appointments and extra care for nervous patients. New patients seen within a week.', 'Семейная и эстетическая стоматология: фиксированные цены, вечерний приём и особое внимание тем, кто боится. Новых пациентов принимаем в течение недели.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('New patients seen within 7 days', 'Новых пациентов принимаем за 7 дней'), heading: L('Dentistry for people who would rather not be here', 'Стоматология для тех, кто сюда идти не хочет'), subheading: L('Longer appointments, prices agreed before treatment and a team trained to help nervous patients feel in control.', 'Долгие приёмы, цена согласуется до лечения, а команда обучена помогать тем, кто волнуется.'), primaryCta: link(L, ['Book a first visit', 'Записаться на первый приём'], '/contact'), secondaryCta: link(L, ['Treatments & prices', 'Лечение и цены'], '/treatments'), image: img(L, 'medical', 221, ['Bright dental treatment room', 'Светлый стоматологический кабинет'], true) } }],
        ['process', { variant: 'cards', props: { eyebrow: L('Your first visit', 'Первый визит'), heading: L('What happens at your first appointment', 'Как проходит первый приём'), items: [
          step(L, ['Talk first', 'Сначала разговор'], ['Ten minutes in a consultation room, not the chair.', 'Десять минут в кабинете для беседы, а не в кресле.'], ['10 min', '10 мин']),
          step(L, ['Gentle exam', 'Бережный осмотр'], ['Low-dose digital X-rays and an intraoral camera.', 'Цифровой рентген с малой дозой и интраоральная камера.'], ['20 min', '20 мин']),
          step(L, ['Your plan', 'Ваш план'], ['Options with fixed prices, in writing.', 'Варианты лечения с фиксированными ценами — письменно.'], ['10 min', '10 мин']),
          step(L, ['Your decision', 'Ваше решение'], ['No treatment starts on the same day unless you ask.', 'Лечение в тот же день начинаем только по вашей просьбе.'], ['No rush', 'Без спешки']),
        ] }, style: { background: 'surface', paddingY: 'lg', columns: 4, align: 'left' } }],
        ['pricing', { variant: 'table', props: { heading: L('Popular treatments', 'Популярные процедуры'), intro: L('Fixed prices in SEK, including follow-up visits.', 'Фиксированные цены в кронах, включая контрольные визиты.'), items: [
          plan(L, ['Check-up', 'Осмотр'], ['950 kr', '950 kr'], ['', ''], ['Examination\nX-rays\nWritten plan', 'Осмотр\nРентген\nПисьменный план'], [['Book', 'Записаться'], '/contact']),
          plan(L, ['Hygiene visit', 'Гигиена'], ['1,250 kr', '1,250 kr'], ['', ''], ['Examination\nScale and polish\nAir-flow stain removal', 'Осмотр\nСнятие зубного камня и полировка\nУдаление налёта Air-Flow'], [['Book', 'Записаться'], '/contact'], true),
          plan(L, ['Whitening', 'Отбеливание'], ['3,900 kr', '3,900 kr'], ['', ''], ['Examination\nCustom trays\nTwo follow-ups', 'Осмотр\nИндивидуальные капы\nДва контрольных визита'], [['Book', 'Записаться'], '/contact']),
        ] } }],
        ['team', { variant: 'cards', props: { heading: L('Your dental team', 'Ваша команда'), items: [
          person(L, 1, ['Dr. Sara Lindqvist', 'Д-р Сара Линдквист'], ['General dentist, nervous patients', 'Стоматолог-терапевт, работа со страхом']),
          person(L, 2, ['Dr. Erik Nyström', 'Д-р Эрик Нюстрём'], ['Implants and surgery', 'Имплантация и хирургия']),
          person(L, 3, ['Dr. Leila Haddad', 'Д-р Лейла Хаддад'], ['Orthodontics, clear aligners', 'Ортодонтия, элайнеры']),
          person(L, 4, ['Johan Berg', 'Юхан Берг'], ['Dental hygienist', 'Гигиенист']),
        ] } }],
        ['testimonials', { variant: 'wall', props: { heading: L('From our patients', 'Отзывы пациентов'), items: [
          quote(L, ['I had not seen a dentist in nine years. Nobody judged me, and the plan was clear.', 'Я не был у стоматолога девять лет. Никто не осуждал, а план был понятный.'], ['Mikael A.', 'Микаэль А.'], ['Patient since 2025', 'Пациент с 2025 года']),
          quote(L, ['Evening appointments mean I do not miss work.', 'Вечерний приём — не нужно отпрашиваться с работы.'], ['Elin S.', 'Элин С.'], ['Patient', 'Пациентка']),
          quote(L, ['The price on the plan was exactly the price on the invoice.', 'Цена в плане совпала с ценой в счёте.'], ['Rana T.', 'Рана Т.'], ['Patient', 'Пациентка']),
        ] } }],
        ['quiz', { variant: 'split', attrs: { id: 'finder', className: '', data: {} }, props: { eyebrow: L('Not sure what you need?', 'Не знаете, что нужно?'), heading: L('Find the right first appointment', 'Подберите первый приём'), intro: L('Three questions — we suggest the appointment type and an indicative price.', 'Три вопроса — подскажем тип приёма и ориентировочную цену.'), form: 'finder', basePrice: 950, currency: L('kr'), steps: quizSteps(L, steps), finalTitle: L('How can we reach you to book?', 'Как с вами связаться для записи?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') } }],
        ['faq', { variant: 'two-column', props: { heading: L('Patient questions', 'Вопросы пациентов'), items: [
          qa(L, ['Do you see emergency patients?', 'Принимаете ли с острой болью?'], ['Yes, same-day emergency slots every weekday morning.', 'Да, ежедневно по утрам в будни есть экстренные окна.']),
          qa(L, ['Is sedation available?', 'Есть ли седация?'], ['Oral and IV sedation for anxious patients, by appointment.', 'Пероральная и внутривенная седация для тревожных пациентов — по записи.']),
          qa(L, ['Can I pay in instalments?', 'Можно оплатить в рассрочку?'], ['Treatment over 5,000 kr can be split into 12 interest-free payments.', 'Лечение дороже 5 000 крон можно разбить на 12 платежей без процентов.']),
        ] } }],
      ]),
      page('treatments', ['Treatments and prices — Lindqvale Dental', 'Лечение и цены — Lindqvale Dental'], ['Fixed prices for check-ups, hygiene, fillings, whitening, implants and clear aligners. Every treatment plan is agreed in writing before we start.', 'Фиксированные цены на осмотр, гигиену, пломбы, отбеливание, импланты и элайнеры. План лечения согласуем письменно до начала.'], [
        pageHero(L, ['Treatments', 'Лечение'], ['Treatments and fixed prices', 'Процедуры и фиксированные цены']),
        ['catalog', { variant: 'list', props: { heading: L('All treatments', 'Все процедуры'), collection: 'products', limit: 0, showPrice: true } }],
      ]),
      page('contact', ['Book an appointment — Lindqvale Dental', 'Запись на приём — Lindqvale Dental'], ['Book a first visit, hygiene appointment or emergency slot. We confirm by text within one working day; evening appointments until 20:00.', 'Запишитесь на первый приём, гигиену или экстренный визит. Подтвердим по SMS в течение рабочего дня; вечерний приём до 20:00.'], [
        pageHero(L, ['Booking', 'Запись'], ['Book an appointment', 'Записаться на приём']),
        ['contact', { variant: 'split', props: { heading: L('Appointment request', 'Заявка на приём'), intro: L('In pain? Call us — emergency slots are kept free every morning.', 'Болит? Позвоните — экстренные окна есть каждое утро.'), form: 'contact' } }],
      ]),
    ],
    collections: [
      productsCol(L, 'products', ['Treatments', 'Процедуры'], [
        product(L, 'dental-checkup', ['Dental check-up with X-rays', 'Осмотр с рентгеном'], ['Exam, two bitewing X-rays and a written plan.', 'Осмотр, два прикусных снимка и письменный план.'], 'Prevention', '950 kr', 950, 'medical', 222, undefined, 'SEK'),
        product(L, 'hygiene-visit', ['Hygiene visit, 45 minutes', 'Профессиональная гигиена, 45 минут'], ['Scale, polish and stain removal.', 'Снятие камня, полировка и удаление налёта.'], 'Prevention', '1,250 kr', 1250, 'medical', 223, undefined, 'SEK'),
        product(L, 'composite-filling', ['Tooth-coloured filling', 'Пломба в цвет зуба'], ['Composite filling, one surface.', 'Композитная пломба, одна поверхность.'], 'Treatment', 'from 1,400 kr', 1400, 'medical', 224, undefined, 'SEK'),
        product(L, 'dental-implant', ['Dental implant with crown', 'Имплант с коронкой'], ['Implant, abutment and ceramic crown.', 'Имплант, абатмент и керамическая коронка.'], 'Implants', '24,900 kr', 24900, 'medical', 225, undefined, 'SEK'),
        product(L, 'clear-aligners', ['Clear aligner treatment', 'Лечение элайнерами'], ['Full course with retainers.', 'Полный курс с ретейнерами.'], 'Orthodontics', 'from 32,000 kr', 32000, 'medical', 226, undefined, 'SEK'),
      ]),
    ],
    forms: [contactForm(L, [field.select(L, 'visit', ['Appointment type', 'Тип приёма'], ['First visit', 'Hygiene', 'Emergency', 'Second opinion'])]), quizForm(L, 'finder', steps, ['Request this appointment', 'Записаться'], ['Thank you! We will text you within one working day to confirm a time.', 'Спасибо! Мы пришлём SMS в течение рабочего дня, чтобы подтвердить время.'], [field.name(L), field.phone(L, true), field.email(L, false)])],
  };
};

/** Physiotherapy practice: conditions index, recovery timeline, class timetable. */
const physio = (L: Tx): TemplateDecl => ({
  id: 'medical-physio',
  name: 'Evenkeel Physio',
  preset: 'ocean',
  themePatch: { colors: { primary: '#0F5C55', secondary: '#0A3F3A', accent: '#9C4A12', background: '#FFFFFF', surface: '#EEF6F4', text: '#0D2321', muted: '#45605C' }, radius: 'md', spacing: 'comfortable' },
  orgType: 'MedicalClinic',
  adminPreset: 'landing',
  org: { phone: '+353 1 555 0180', address: 'Ranelagh, Dublin' },
  footer: { variant: 'minimal', props: { legal: L('Chartered physiotherapists · Insurance receipts provided', 'Дипломированные физиотерапевты · Документы для страховой') } },
  nav: [['/', 'Physio', 'Физиотерапия'], ['/conditions', 'Conditions', 'Что лечим'], ['/classes', 'Classes', 'Занятия'], ['/contact', 'Book', 'Запись']],
  pages: [
    page('', ['Evenkeel Physio — physiotherapy and rehab in Dublin', 'Evenkeel Physio — физиотерапия и реабилитация в Дублине'], ['Chartered physiotherapists for back pain, sports injuries and post-surgery rehab. Same-week appointments, clinical Pilates classes and home exercise plans.', 'Дипломированные физиотерапевты: боль в спине, спортивные травмы, реабилитация после операций. Приём на этой неделе, клинический пилатес.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('Chartered physiotherapists', 'Дипломированные физиотерапевты'), heading: L('Move without thinking about it again', 'Двигайтесь, не думая о боли'), subheading: L('Hands-on treatment, a clear diagnosis and an exercise plan you can actually keep — with appointments this week.', 'Мануальное лечение, понятный диагноз и план упражнений, которого реально придерживаться, — приём уже на этой неделе.'), primaryCta: link(L, ['Book an assessment', 'Записаться на оценку'], '/contact'), secondaryCta: link(L, ['What we treat', 'Что мы лечим'], '/conditions'), image: img(L, 'medical', 241, ['Physiotherapist guiding a knee exercise', 'Физиотерапевт помогает с упражнением для колена'], true) } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '4.2', ['sessions on average to discharge', 'сеанса в среднем до выписки']), stat(L, '91%', ['report less pain after 3 sessions', 'отмечают меньше боли после 3 сеансов']), stat(L, '45 min', ['every appointment', 'каждый приём']), stat(L, '6', ['chartered physios', 'физиотерапевтов'])] } }],
      ['services', { variant: 'list', props: { eyebrow: L('What we treat', 'Что мы лечим'), heading: L('Common reasons people come to us', 'С чем к нам приходят чаще всего'), items: [
        service(L, 'medical', ['Back and neck pain', 'Боль в спине и шее'], ['Desk-related pain, disc problems and sciatica.', 'Боль от сидячей работы, проблемы с дисками и ишиас.'], [['Read more', 'Подробнее'], '/conditions']),
        service(L, 'bolt', ['Sports injuries', 'Спортивные травмы'], ['Runners’ knee, ankle sprains, shoulder and hamstring injuries.', 'Колено бегуна, растяжения голеностопа, травмы плеча и задней поверхности бедра.'], [['Read more', 'Подробнее'], '/conditions']),
        service(L, 'shield', ['After surgery', 'После операций'], ['ACL, hip and knee replacement rehabilitation.', 'Реабилитация после пластики связок и эндопротезирования.'], [['Read more', 'Подробнее'], '/conditions']),
        service(L, 'heart', ['Pregnancy and postnatal', 'Беременность и после родов'], ['Pelvic girdle pain and return to exercise.', 'Боль в тазовом поясе и возвращение к нагрузкам.'], [['Read more', 'Подробнее'], '/conditions']),
      ] } }],
      ['process', { variant: 'timeline', props: { eyebrow: L('Your recovery', 'Ваше восстановление'), heading: L('A plan with an end date', 'План с понятной датой завершения'), intro: L('Most patients are discharged within five sessions with a plan they continue at home.', 'Большинство пациентов завершают лечение за пять сеансов с планом для дома.'), items: [
        step(L, ['Assessment', 'Оценка'], ['History, movement tests and a clear diagnosis.', 'Анамнез, двигательные тесты и понятный диагноз.'], ['Session 1', 'Сеанс 1']),
        step(L, ['Treatment', 'Лечение'], ['Manual therapy and targeted exercise.', 'Мануальная терапия и целевые упражнения.'], ['Sessions 2–3', 'Сеансы 2–3']),
        step(L, ['Strength', 'Сила'], ['Progressive loading to prevent recurrence.', 'Постепенная нагрузка, чтобы проблема не вернулась.'], ['Sessions 3–5', 'Сеансы 3–5']),
        step(L, ['Independence', 'Самостоятельность'], ['A home plan and a check-in after six weeks.', 'План для дома и контрольная встреча через шесть недель.'], ['Discharge', 'Выписка']),
      ], cta: link(L, ['Book an assessment', 'Записаться на оценку'], '/contact') } }],
      ['team', { variant: 'list', props: { heading: L('Our physiotherapists', 'Наши физиотерапевты'), intro: L('All chartered, all with ongoing postgraduate training.', 'Все дипломированные и постоянно повышают квалификацию.'), items: [
        person(L, 1, ['Aoife Brennan', 'Ифа Бреннан'], ['Clinical lead, spinal pain', 'Руководитель, боль в спине']),
        person(L, 2, ['Ciarán Doyle', 'Киран Дойл'], ['Sports injuries', 'Спортивные травмы']),
        person(L, 3, ['Marta Kowalska', 'Марта Ковальская'], ['Post-surgical rehab', 'Реабилитация после операций']),
        person(L, 4, ['Niamh Walsh', 'Нив Уолш'], ['Women’s health', 'Женское здоровье']),
      ] } }],
      ['contact', { variant: 'cards', props: { heading: L('Book an assessment', 'Записаться на оценку'), intro: L('Same-week appointments, early mornings and evenings.', 'Приём на этой неделе, рано утром и вечером.'), form: 'contact' } }],
    ]),
    page('conditions', ['Conditions we treat — Evenkeel Physio', 'Что мы лечим — Evenkeel Physio'], ['Back and neck pain, sports injuries, post-surgery rehabilitation and pregnancy-related pain: how physiotherapy helps and typical number of sessions.', 'Боль в спине и шее, спортивные травмы, реабилитация после операций и боль при беременности: как помогает физиотерапия и сколько нужно сеансов.'], [
      pageHero(L, ['Conditions', 'Что лечим'], ['How physiotherapy can help', 'Чем поможет физиотерапия'], undefined, 'editorial'),
      ['faq', { variant: 'grid', props: { heading: L('By condition', 'По состояниям'), items: [
        qa(L, ['Lower back pain', 'Боль в пояснице'], ['Usually 3–5 sessions: mobility, strength and advice on work set-up.', 'Обычно 3–5 сеансов: подвижность, сила и советы по рабочему месту.']),
        qa(L, ['Runner’s knee', 'Колено бегуна'], ['4–6 sessions with a graded return-to-running plan.', '4–6 сеансов с поэтапным возвращением к бегу.']),
        qa(L, ['After knee replacement', 'После замены коленного сустава'], ['8–12 sessions over three months, starting two weeks after surgery.', '8–12 сеансов за три месяца, начиная через две недели после операции.']),
        qa(L, ['Neck pain and headaches', 'Боль в шее и головные боли'], ['3–4 sessions of manual therapy and posture exercises.', '3–4 сеанса мануальной терапии и упражнений для осанки.']),
      ] } }],
    ]),
    page('classes', ['Clinical Pilates classes — Evenkeel Physio', 'Клинический пилатес — Evenkeel Physio'], ['Small-group clinical Pilates and strength classes led by physiotherapists, for rehab and prevention. Six people per class, beginners welcome.', 'Клинический пилатес и силовые занятия в малых группах с физиотерапевтом — для реабилитации и профилактики. До шести человек, можно новичкам.'], [
      pageHero(L, ['Classes', 'Занятия'], ['Weekly classes, six people each', 'Еженедельные занятия до шести человек']),
      ['schedule', { variant: 'cards', props: { heading: L('Timetable', 'Расписание'), allLabel: L('All studios', 'Все залы'), days: [
        { label: L('Monday', 'Понедельник'), sessions: [{ time: L('07:15'), title: L('Clinical Pilates — beginners', 'Клинический пилатес — начальный'), speaker: L('Aoife Brennan', 'Ифа Бреннан'), room: L('Studio 1', 'Зал 1') }, { time: L('18:30'), title: L('Strength for runners', 'Сила для бегунов'), speaker: L('Ciarán Doyle', 'Киран Дойл'), room: L('Studio 2', 'Зал 2') }] },
        { label: L('Wednesday', 'Среда'), sessions: [{ time: L('12:30'), title: L('Back care lunchtime class', 'Здоровая спина в обед'), speaker: L('Marta Kowalska', 'Марта Ковальская'), room: L('Studio 1', 'Зал 1') }, { time: L('19:00'), title: L('Postnatal Pilates', 'Пилатес после родов'), speaker: L('Niamh Walsh', 'Нив Уолш'), room: L('Studio 2', 'Зал 2') }] },
        { label: L('Saturday', 'Суббота'), sessions: [{ time: L('09:30'), title: L('Clinical Pilates — intermediate', 'Клинический пилатес — средний'), speaker: L('Aoife Brennan', 'Ифа Бреннан'), room: L('Studio 1', 'Зал 1') }] },
      ] } }],
      ['pricing', { variant: 'cards', props: { heading: L('Class passes', 'Абонементы'), items: [
        plan(L, ['Single class', 'Разовое занятие'], ['€22', '€22'], ['', ''], ['Any class\nMat and equipment', 'Любое занятие\nКоврик и инвентарь'], [['Book a class', 'Записаться'], '/contact']),
        plan(L, ['Six-class pass', 'Абонемент на 6 занятий'], ['€114', '€114'], ['8 weeks', '8 недель'], ['Any class\nMat and equipment\nFree technique check', 'Любое занятие\nКоврик и инвентарь\nБесплатная проверка техники'], [['Request a pass', 'Заявка на абонемент'], '/contact'], true),
      ] } }],
    ]),
    page('contact', ['Book physiotherapy — Evenkeel Physio', 'Запись на физиотерапию — Evenkeel Physio'], ['Book a 45-minute physiotherapy assessment or a Pilates class. Same-week appointments, early mornings and evenings; receipts for health insurers.', 'Запишитесь на 45-минутную оценку или занятие пилатесом. Приём на этой неделе, утром и вечером; документы для страховой.'], [
      pageHero(L, ['Booking', 'Запись'], ['Book your appointment', 'Запишитесь на приём']),
      ['contact', { variant: 'centered', props: { heading: L('Appointment request', 'Заявка на приём'), form: 'contact' } }],
    ]),
  ],
  forms: [contactForm(L, [field.select(L, 'reason', ['Reason', 'Причина обращения'], ['Back or neck', 'Sports injury', 'After surgery', 'Pregnancy', 'Pilates class'])])],
});

export const PRO_TEMPLATES_1: TemplateInfo[] = [
  { id: 'b2b-manufacturer', category: 'b2b', name: { en: 'B2B · Industrial manufacturer', ru: 'B2B · Промышленный производитель' }, description: { en: 'Spec-driven product index, certifications and an RFQ process — Swiss grid.', ru: 'Каталог со спецификациями, сертификаты и запрос цены — швейцарская сетка.' }, build: (o) => buildTemplate(coatings, o) },
  { id: 'b2b-logistics', category: 'b2b', name: { en: 'B2B · Freight & logistics', ru: 'B2B · Логистика и экспедирование' }, description: { en: 'Instant freight quote calculator, bento services and transit table.', ru: 'Калькулятор стоимости перевозки, сервисы в bento-сетке и таблица сроков.' }, build: (o) => buildTemplate(logistics, o) },
  { id: 'saas-dev-platform', category: 'saas', name: { en: 'SaaS · AI / developer platform', ru: 'SaaS · ИИ / платформа для разработчиков' }, description: { en: 'Dark bento layout, usage pricing table and a changelog.', ru: 'Тёмная bento-сетка, тарифы за использование и журнал изменений.' }, build: (o) => buildTemplate(devPlatform, o) },
  { id: 'saas-analytics', category: 'saas', name: { en: 'SaaS · B2B analytics (ROI)', ru: 'SaaS · B2B-аналитика (ROI)' }, description: { en: 'ROI figures, customer stories and demo booking for finance teams.', ru: 'Цифры окупаемости, истории клиентов и запись на демо для финансистов.' }, build: (o) => buildTemplate(analytics, o) },
  { id: 'shop-dtc-product', category: 'ecommerce', name: { en: 'Shop · Single-product brand', ru: 'Магазин · Бренд одного продукта' }, description: { en: 'Story-led DTC page with bundles, reviews wall and a small shop.', ru: 'Продающая история продукта, наборы, стена отзывов и небольшой магазин.' }, build: (o) => buildTemplate(dtc, o) },
  { id: 'shop-catalogue-search', category: 'ecommerce', name: { en: 'Shop · Catalogue with search', ru: 'Магазин · Каталог с поиском' }, description: { en: 'Searchable catalogue, journal and a trade programme for designers.', ru: 'Каталог с поиском, журнал и программа для дизайнеров.' }, build: (o) => buildTemplate(lighting, o) },
  { id: 'realestate-development', category: 'realestate', name: { en: 'Real estate · New development', ru: 'Недвижимость · Новостройка' }, description: { en: 'Off-plan sales: residence finder quiz, gallery and buying timeline.', ru: 'Продажи на этапе стройки: квиз-подбор, галерея и этапы покупки.' }, build: (o) => buildTemplate(development, o) },
  { id: 'realestate-lettings', category: 'realestate', name: { en: 'Real estate · Lettings & management', ru: 'Недвижимость · Аренда и управление' }, description: { en: 'Landlord services, fee comparison table and tenant help.', ru: 'Услуги для собственников, таблица тарифов и помощь арендаторам.' }, build: (o) => buildTemplate(lettings, o) },
  { id: 'agency-brand-studio', category: 'agency', name: { en: 'Agency · Brand & design studio', ru: 'Агентство · Студия брендинга' }, description: { en: 'Editorial work index, disciplines list, studio and partners.', ru: 'Редакционный список работ, направления, студия и партнёры.' }, build: (o) => buildTemplate(brandStudio, o) },
  { id: 'agency-performance', category: 'agency', name: { en: 'Agency · Performance marketing', ru: 'Агентство · Перформанс-маркетинг' }, description: { en: 'ROI proof, 90-day method, audit quiz and monthly retainers.', ru: 'Доказательства ROI, метод на 90 дней, квиз-аудит и тарифы.' }, build: (o) => buildTemplate(growth, o) },
  { id: 'horeca-bakery', category: 'horeca', name: { en: 'HoReCa · Bakery & café', ru: 'HoReCa · Пекарня и кафе' }, description: { en: 'Daily bakes with prices, pre-orders and weekend baking classes.', ru: 'Выпечка дня с ценами, предзаказ и мастер-классы по выходным.' }, build: (o) => buildTemplate(bakery, o) },
  { id: 'horeca-hotel', category: 'horeca', name: { en: 'HoReCa · Boutique hotel', ru: 'HoReCa · Бутик-отель' }, description: { en: 'Rooms, stay packages, gallery and a direct booking request.', ru: 'Номера, пакеты проживания, галерея и прямое бронирование.' }, build: (o) => buildTemplate(hotel, o) },
  { id: 'medical-dental', category: 'medical', name: { en: 'Medical · Dental clinic', ru: 'Медицина · Стоматология' }, description: { en: 'Fixed-price treatment table, first-visit steps and a treatment finder.', ru: 'Таблица цен, этапы первого визита и подбор приёма.' }, build: (o) => buildTemplate(dental, o) },
  { id: 'medical-physio', category: 'medical', name: { en: 'Medical · Physiotherapy', ru: 'Медицина · Физиотерапия' }, description: { en: 'Conditions index, recovery timeline and a class timetable.', ru: 'Что лечим, этапы восстановления и расписание занятий.' }, build: (o) => buildTemplate(physio, o) },
];
