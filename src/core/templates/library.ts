/**
 * Reference templates. English is the master copy; Russian is a native-quality translation.
 * All templates use only registry sections → any section can be moved between templates.
 */
import type { Collection } from '../schema';
import { EXTRA_TEMPLATES } from './library-extra';
import { PRO_TEMPLATES_1 } from './library-pro';
import { PRO_TEMPLATES_2 } from './library-pro2';
import { X2_TEMPLATES } from './library-x2';
import { W3_TEMPLATES } from './library-w3';
import { art, buildTemplate, contactForm, postFields, productFields, type TemplateDecl, type TemplateInfo, type Tx } from './build';

const post = (L: Tx, slug: string, date: string, t: [string, string], s: [string, string], n: number, body?: [string, string]) => ({
  id: `it_${slug}`,
  slug,
  publishedAt: `${date}T09:00:00.000Z`,
  draft: false,
  data: { title: L(...t), summary: L(...s), body: body ? L(...body) : L(...s), image: art('abstract', n, L(...t)) },
});

const product = (L: Tx, slug: string, t: [string, string], s: [string, string], category: string, price: string, priceValue: number, kind = 'product', n = 1) => ({
  id: `it_${slug}`,
  slug,
  draft: false,
  data: { title: L(...t), summary: L(...s), body: L(...s), category, price, priceValue, currency: 'USD', image: art(kind, n, L(...t)) },
});

/**
 * A B2B product with a real description (typical specification + delivery terms) and a "Request a price"
 * action that opens the contact form with this product already selected (/contact?product=…).
 */
const rfqProduct = (L: Tx, slug: string, t: [string, string], s: [string, string], category: string, n: number, spec: [string, string], terms: [string, string]) => ({
  ...product(L, slug, t, s, category, 'Price on request', 0, 'industry', n),
  data: {
    ...product(L, slug, t, s, category, 'Price on request', 0, 'industry', n).data,
    body: L(`${s[0]}\n\n## Typical specification\n\n${spec[0]}\n\n## Delivery terms\n\n${terms[0]}\n\nEvery offer states its own quality schedule, laycan and payment terms. Send the quantity and delivery port to get an indicative price.`,
      `${s[1]}\n\n## Типовая спецификация\n\n${spec[1]}\n\n## Условия поставки\n\n${terms[1]}\n\nВ каждом предложении фиксируются график качества, лейкан и условия оплаты. Укажите объём и порт доставки, чтобы получить индикативную цену.`),
    cta: { label: L('Request a price', 'Запросить цену'), href: `/contact?product=${encodeURIComponent(t[0])}` },
  },
});

/** The contact page as a price-request page: the form section says what it is for. */
const rfqContact = (p: ReturnType<typeof contactPage>, L: Tx) => ({
  ...p,
  title: ['Request a price — Corvane Trading', 'Запрос цены — Corvane Trading'] as [string, string],
  sections: p.sections.map(([type, o]) => (type === 'contact' ? [type, { ...o, props: { ...o?.props, heading: L('Price request', 'Запрос цены'), intro: L('Choose the product, quantity and delivery port. We reply with an indicative price within two business days.', 'Выберите продукт, объём и порт доставки. Индикативную цену пришлём в течение двух рабочих дней.') } }] : [type, o])) as typeof p.sections,
});

const newsCollection = (L: Tx, items: ReturnType<typeof post>[]): Collection => ({ id: 'news', label: L('News', 'Новости'), kind: 'posts', fields: postFields(L), items });
const productsCollection = (L: Tx, items: ReturnType<typeof product>[], label: [string, string] = ['Catalogue', 'Каталог']): Collection => ({ id: 'products', label: L(...label), kind: 'products', fields: productFields(L), items });

const contactPage = (L: Tx, intro: [string, string], faq?: [string, string, string, string][]) => ({
  slug: 'contact',
  title: ['Contact us', 'Контакты'] as [string, string],
  description: ['Send a request or contact our team by email or phone — we reply within one business day.', 'Оставьте заявку или свяжитесь с командой по почте или телефону — ответим в течение рабочего дня.'] as [string, string],
  sections: [
    ['hero', { variant: 'centered', props: { eyebrow: L('Contact', 'Контакты'), heading: L('Let’s talk about your task', 'Обсудим вашу задачу'), subheading: L(...intro), image: undefined, primaryCta: undefined, secondaryCta: undefined } }],
    ['contact', { props: { heading: L('Send a request', 'Оставить заявку'), form: 'contact' } }],
    ...(faq?.length ? [['faq', { props: { heading: L('Before you write', 'Перед тем как написать'), items: faq.map(([qe, qr, ae, ar]) => ({ q: L(qe, qr), a: L(ae, ar) })) } }] as const] : []),
  ] as TemplateDecl['pages'][number]['sections'],
});

// ------------------------------------------------------------------ 1. B2B / commodities

const b2b = (L: Tx): TemplateDecl => ({
  // Fictional company and facts (audit F1: no real company data in catalogue templates).
  id: 'b2b-commodities',
  name: 'Corvane Trading',
  preset: 'harbor',
  orgType: 'Corporation',
  org: { phone: '+31 10 555 0110', address: 'Wilhelminakade, Rotterdam' },
  header: { props: { phone: L('+31 10 555 0110') } },
  nav: [['/', 'Home', 'Главная'], ['/about', 'Company', 'Компания'], ['/products', 'Products', 'Продукция'], ['/news', 'Market notes', 'Обзоры рынка'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Corvane Trading — steel raw materials and fertilizers', 'Corvane Trading — сырьё для металлургии и удобрения'],
      description: ['Iron ore, coking coal, ferroalloys and nitrogen fertilizers for mills and distributors: contract supply, chartering, inspection and documentary credit.', 'Железная руда, коксующийся уголь, ферросплавы и азотные удобрения для заводов и дистрибьюторов: контрактные поставки, фрахт, инспекция, аккредитивы.'],
      sections: [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Raw materials for heavy industry', 'Сырьё для тяжёлой промышленности'), heading: L('Steady supply of ore, coal and ferroalloys', 'Стабильные поставки руды, угля и ферросплавов'), subheading: L('We buy from audited mines and plants and deliver to steel mills and fertilizer distributors on fixed contract terms.', 'Закупаем у проверенных рудников и заводов и поставляем металлургам и дистрибьюторам удобрений на фиксированных условиях контракта.'), primaryCta: { label: L('Request an offer', 'Запросить предложение'), href: '/contact' }, secondaryCta: { label: L('Product range', 'Ассортимент'), href: '/products' }, image: { ...art('industry', 1, L('Ore stockpile and conveyor at a port terminal', 'Штабель руды и конвейер в порту')), priority: true } } }],
        ['stats', { props: { items: [{ value: L('12'), label: L('supplying countries', 'стран-поставщиков') }, { value: L('2.4 Mt'), label: L('shipped in the last year', 'отгружено за прошлый год') }, { value: L('180+'), label: L('vessels chartered', 'зафрахтованных судов') }, { value: L('2014'), label: L('year founded', 'год основания') }] } }],
        ['services', { props: { eyebrow: L('How we work', 'Как мы работаем'), heading: L('One contract from origin to the mill', 'Один контракт — от источника до завода'), intro: L('Origination, freight, quality control and payment security handled by one team.', 'Закупка, фрахт, контроль качества и защита платежей — одной командой.'), items: [
          { icon: 'factory', title: L('Origination', 'Закупка'), text: L('Term contracts with audited producers, quality agreed per shipment.', 'Срочные контракты с проверенными производителями, качество согласуется на каждую партию.') },
          { icon: 'ship', title: L('Chartering', 'Фрахт'), text: L('Handysize to Capesize, port agency and laytime management.', 'От Handysize до Capesize, портовые агенты и контроль сталийного времени.') },
          { icon: 'check', title: L('Inspection', 'Инспекция'), text: L('Independent sampling at loading and discharge ports.', 'Независимый отбор проб в портах погрузки и выгрузки.') },
          { icon: 'lock', title: L('Payment security', 'Безопасность платежей'), text: L('Letters of credit and escrow structures through partner banks.', 'Аккредитивы и эскроу через банки-партнёры.') },
        ] }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'left' } }],
        ['catalog', { props: { eyebrow: L('Products', 'Продукция'), heading: L('What we supply', 'Что мы поставляем'), collection: 'products', limit: 6, showPrice: false, allLink: { label: L('Full product range', 'Весь ассортимент'), href: '/products' } }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['news', { props: { heading: L('Market notes', 'Обзоры рынка'), limit: 3, allLink: { label: L('All notes', 'Все обзоры'), href: '/news' } } }],
        ['cta', { props: { heading: L('Planning next quarter’s volumes?', 'Планируете объёмы на следующий квартал?'), text: L('Share the grade, tonnage and delivery port — we answer with an indicative offer within two business days.', 'Укажите марку, тоннаж и порт доставки — индикативное предложение пришлём в течение двух рабочих дней.'), cta: { label: L('Request an offer', 'Запросить предложение'), href: '/contact' } } }],
      ],
    },
    {
      slug: 'about',
      title: ['About Corvane Trading', 'О компании Corvane Trading'],
      description: ['A raw-materials trading company with teams in Rotterdam and Singapore: history, leadership, quality control and our code of conduct.', 'Трейдинговая компания с командами в Роттердаме и Сингапуре: история, руководство, контроль качества и кодекс поведения.'],
      sections: [
        ['hero', { variant: 'centered', props: { eyebrow: L('Company', 'Компания'), heading: L('Ten years of contract supply to heavy industry', 'Десять лет контрактных поставок тяжёлой промышленности'), subheading: L('Commercial, shipping and credit specialists in Rotterdam and Singapore.', 'Коммерческая, морская и кредитная команды в Роттердаме и Сингапуре.'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }],
        ['about', { props: { heading: L('Our story', 'Наша история'), body: L('Corvane started in 2014 as a ferroalloys broker for two European steel plants.\n\nToday we arrange around forty shipments a year and keep every contract under independent sampling and surveyor reports.', 'Corvane начинала в 2014 году как брокер ферросплавов для двух европейских сталелитейных заводов.\n\nСегодня мы организуем около сорока отгрузок в год, и каждый контракт сопровождается независимым отбором проб и отчётами сюрвейеров.'), image: art('industry', 2, L('Bulk carrier loading at night', 'Погрузка балкера ночью')) } }],
        ['features', { props: { heading: L('Responsible trading', 'Ответственная торговля'), items: [{ icon: 'shield', title: L('Counterparty checks', 'Проверка контрагентов'), text: L('Ownership and sanctions screening before every first contract.', 'Проверка владельцев и санкционных списков перед первым контрактом.') }, { icon: 'leaf', title: L('Origin traceability', 'Прослеживаемость'), text: L('Mine and plant of origin recorded for every lot.', 'Рудник и завод происхождения фиксируются для каждой партии.') }, { icon: 'users', title: L('Whistleblowing line', 'Линия сообщений о нарушениях'), text: L('An independent, confidential channel for concerns.', 'Независимый конфиденциальный канал для сообщений.') }] } }],
        ['team', { props: { heading: L('Management', 'Руководство'), items: [
          { name: L('Hendrik Vos', 'Хендрик Вос'), role: L('Managing Director', 'Управляющий директор'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Hendrik Vos', 'Портрет: Хендрик Вос'), width: 400, height: 400 } },
          { name: L('Mei Ling Tan', 'Мэй Лин Тан'), role: L('Head of Freight', 'Руководитель фрахта'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Mei Ling Tan', 'Портрет: Мэй Лин Тан'), width: 400, height: 400 } },
          { name: L('Lucas Ferreira', 'Лукас Феррейра'), role: L('Head of Structured Finance', 'Руководитель структурного финансирования'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Lucas Ferreira', 'Портрет: Лукас Феррейра'), width: 400, height: 400 } },
          { name: L('Ingrid Solberg', 'Ингрид Сульберг'), role: L('Compliance Officer', 'Директор по комплаенсу'), photo: { src: '/assets/img/wb-portrait-4.svg', alt: L('Portrait of Ingrid Solberg', 'Портрет: Ингрид Сульберг'), width: 400, height: 400 } },
        ] } }],
      ],
    },
    {
      slug: 'products',
      title: ['Products — Corvane Trading', 'Продукция — Corvane Trading'],
      description: ['Iron ore fines and pellets, coking coal, ferroalloys, urea and steel billets: typical specifications and delivery terms, offers on request.', 'Железорудный концентрат и окатыши, коксующийся уголь, ферросплавы, карбамид и заготовка: типовые спецификации и условия, предложения по запросу.'],
      sections: [
        ['hero', { variant: 'centered', props: { eyebrow: L('Products', 'Продукция'), heading: L('Products we supply', 'Продукция, которую мы поставляем'), subheading: L('Specifications are indicative; every contract fixes its own quality schedule.', 'Спецификации ориентировочные; в каждом контракте фиксируется свой график качества.'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }],
        ['catalog', { props: { heading: L('Product range', 'Ассортимент'), collection: 'products', limit: 0, showPrice: false } }],
      ],
    },
    {
      slug: 'news',
      title: ['Market notes — Corvane Trading', 'Обзоры рынка — Corvane Trading'],
      description: ['Short notes from our desk on iron ore, coking coal, ferroalloys, fertilizers and dry-bulk freight — what changed and why it matters for buyers.', 'Короткие обзоры нашей команды по руде, углю, ферросплавам, удобрениям и фрахту — что изменилось и что это значит для покупателей.'],
      sections: [
        ['hero', { variant: 'centered', props: { eyebrow: L('Insights', 'Аналитика'), heading: L('Market notes', 'Обзоры рынка'), subheading: L('What moved prices and freight this month.', 'Что двигало ценами и фрахтом в этом месяце.'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }],
        ['news', { props: { heading: L('Latest notes', 'Последние обзоры'), limit: 0 } }],
      ],
    },
    rfqContact(contactPage(L, ['Tell us the product, grade, tonnage and delivery port.', 'Укажите продукт, марку, тоннаж и порт доставки.'], [['What is the minimum lot?', 'Какой минимальный объём?', 'Usually 5,000 t for bulk cargoes; smaller containerised lots for ferroalloys.', 'Обычно 5 000 т для навалочных грузов; для ферросплавов — меньшие партии в контейнерах.'], ['Which delivery terms do you offer?', 'Какие базисы поставки вы предлагаете?', 'FOB and CFR to main ports, DAP for selected inland plants.', 'FOB и CFR в основные порты, DAP на отдельные заводы.'], ['How is quality confirmed?', 'Как подтверждается качество?', 'Independent surveyors sample at loading; results are attached to the shipping documents.', 'Независимые сюрвейеры отбирают пробы при погрузке; результаты прилагаются к отгрузочным документам.']]), L),
  ],
  collections: [
    productsCollection(L, [
      rfqProduct(L, 'iron-ore-fines', ['Iron ore fines 62% Fe', 'Железорудный концентрат 62% Fe'], ['Sinter feed, Capesize and Panamax lots, CFR.', 'Аглоруда, партии Capesize и Panamax, CFR.'], 'Iron ore', 3,
        ['Fe 62% basis, SiO₂ ≤ 4.5%, Al₂O₃ ≤ 2.5%, P ≤ 0.09%, moisture ≤ 9% (typical; the contract fixes its own schedule).', 'Fe 62% базис, SiO₂ ≤ 4,5%, Al₂O₃ ≤ 2,5%, P ≤ 0,09%, влажность ≤ 9% (типично; в контракте фиксируется свой график).'],
        ['CFR main Chinese and European ports, Capesize 160–170 kt or Panamax 70–80 kt, ±10% at seller’s option.', 'CFR основные порты Китая и Европы, Capesize 160–170 тыс. т или Panamax 70–80 тыс. т, ±10% по опциону продавца.']),
      rfqProduct(L, 'iron-ore-pellets', ['Blast-furnace pellets', 'Доменные окатыши'], ['65% Fe, low silica, term contracts.', '65% Fe, низкое содержание кремнезёма, срочные контракты.'], 'Iron ore', 4,
        ['Fe ≥ 65%, SiO₂ ≤ 3%, CCS ≥ 250 kg/pellet, size 8–16 mm ≥ 90%.', 'Fe ≥ 65%, SiO₂ ≤ 3%, прочность ≥ 250 кг/окатыш, фракция 8–16 мм ≥ 90%.'],
        ['FOB or CFR, Panamax and Supramax lots, quarterly or annual term contracts.', 'FOB или CFR, партии Panamax и Supramax, квартальные или годовые контракты.']),
      rfqProduct(L, 'coking-coal', ['Hard coking coal', 'Коксующийся уголь'], ['Low-volatile and mid-volatile grades.', 'Марки с низким и средним выходом летучих.'], 'Coal', 5,
        ['Ash ≤ 9.5%, VM 18–26% (adb), sulphur ≤ 0.6%, CSR ≥ 60.', 'Зола ≤ 9,5%, выход летучих 18–26% (adb), сера ≤ 0,6%, CSR ≥ 60.'],
        ['FOB or CFR, Panamax 70–75 kt; blends on request.', 'FOB или CFR, Panamax 70–75 тыс. т; смеси по запросу.']),
      rfqProduct(L, 'ferrochrome', ['High-carbon ferrochrome', 'Высокоуглеродистый феррохром'], ['Cr 60–65%, lumps 10–100 mm.', 'Cr 60–65%, кусок 10–100 мм.'], 'Ferroalloys', 6,
        ['Cr 60–65%, C ≤ 8.5%, Si ≤ 1.5%, lumps 10–100 mm (90% min).', 'Cr 60–65%, C ≤ 8,5%, Si ≤ 1,5%, кусок 10–100 мм (не менее 90%).'],
        ['CIF or DAP, 1 t big bags in containers or breakbulk, from 100 t.', 'CIF или DAP, биг-бэги по 1 т в контейнерах или генгрузом, от 100 т.']),
      rfqProduct(L, 'urea', ['Granular urea 46% N', 'Карбамид гранулированный 46% N'], ['Bulk and big bags, FOB Black Sea and Baltic.', 'Навалом и в биг-бэгах, FOB Чёрное и Балтийское моря.'], 'Fertilizers', 7,
        ['N ≥ 46%, biuret ≤ 1%, moisture ≤ 0.5%, granules 2–4 mm ≥ 90%.', 'N ≥ 46%, биурет ≤ 1%, влага ≤ 0,5%, гранулы 2–4 мм ≥ 90%.'],
        ['FOB Black Sea and Baltic, bulk 10–30 kt or 1 t big bags; CFR on request.', 'FOB Чёрное и Балтийское моря, навалом 10–30 тыс. т или биг-бэги по 1 т; CFR по запросу.']),
      rfqProduct(L, 'steel-billets', ['Steel billets', 'Стальная заготовка'], ['125×125 and 150×150 mm, grades 3SP/5SP.', '125×125 и 150×150 мм, марки 3СП/5СП.'], 'Steel', 8,
        ['Section 125×125 or 150×150 mm, length 6–12 m, grades 3SP/5SP (equivalent to S235/S355), mill test certificate per heat.', 'Сечение 125×125 или 150×150 мм, длина 6–12 м, марки 3СП/5СП, сертификат завода на каждую плавку.'],
        ['FOB or CFR, breakbulk 5–25 kt.', 'FOB или CFR, генгрузом 5–25 тыс. т.']),
    ], ['Products', 'Продукция']),
    newsCollection(L, [
      post(L, 'ore-premiums-q1', '2026-11-20', ['Pellet premiums widen ahead of Q1 contracts', 'Премии на окатыши растут перед контрактами I квартала'], ['Mills secure low-silica feed as blast-furnace margins recover.', 'Заводы закупают сырьё с низким кремнезёмом на фоне восстановления маржи.'], 9),
      post(L, 'capesize-rates', '2026-11-13', ['Capesize rates ease after the harvest season', 'Ставки Capesize снижаются после сезона урожая'], ['Lower freight improves delivered costs for Asian buyers.', 'Снижение фрахта уменьшает стоимость поставки для азиатских покупателей.'], 10),
      post(L, 'urea-tenders', '2026-11-06', ['Urea: tender season sets the tone for spring', 'Карбамид: тендерный сезон задаёт тон весне'], ['Import tenders lift Black Sea netbacks.', 'Импортные тендеры поднимают нетбэки Чёрного моря.'], 11),
    ]),
  ],
  forms: [{
    ...contactForm(L),
    fields: contactForm(L, [
      { name: 'company', type: 'text', label: L('Company', 'Компания'), required: true, maxLength: 160 },
      { name: 'product', type: 'select', label: L('Product', 'Продукт'), required: true, options: ['Iron ore fines 62% Fe', 'Blast-furnace pellets', 'Hard coking coal', 'High-carbon ferrochrome', 'Granular urea 46% N', 'Steel billets', 'Other'], maxLength: 60 },
      { name: 'quantity', type: 'text', label: L('Quantity, t', 'Объём, т'), required: true, maxLength: 60 },
      { name: 'delivery', type: 'text', label: L('Delivery port and terms (e.g. CFR Rotterdam)', 'Порт и базис поставки (например, CFR Роттердам)'), required: true, maxLength: 160 },
    ]).fields.map((f) => (f.name === 'message' ? { ...f, required: false, label: L('Comments: grade, laycan, payment terms', 'Комментарий: марка, лейкан, условия оплаты') } : f)),
    submitLabel: L('Request a price', 'Запросить цену'),
    successMessage: L('Thank you! Your price request has been received — we will send an indicative offer within two business days.', 'Спасибо! Запрос цены получен — индикативное предложение пришлём в течение двух рабочих дней.'),
  }],
});

// ------------------------------------------------------------------ 2. SaaS / IT

const saas = (L: Tx): TemplateDecl => ({
  id: 'saas',
  name: 'Sprintvale',
  preset: 'indigo',
  orgType: 'SoftwareApplication',
  nav: [['/', 'Product', 'Продукт'], ['/pricing', 'Pricing', 'Цены'], ['/news', 'Blog', 'Блог'], ['/about', 'About', 'О нас'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Sprintvale — project planning for fast teams', 'Sprintvale — планирование проектов для быстрых команд'],
      description: ['Plan sprints, track work and ship faster. Sprintvale connects tasks, docs and releases in one calm workspace. Free for small teams.', 'Планируйте спринты, отслеживайте задачи и выпускайте быстрее. Sprintvale объединяет задачи, документы и релизы. Бесплатно для малых команд.'],
      sections: [
        ['hero', { variant: 'split', props: { eyebrow: L('New: AI sprint planning', 'Новое: ИИ-планирование спринтов'), heading: L('Ship your roadmap, not status updates', 'Выпускайте продукт, а не отчёты о статусе'), subheading: L('Sprintvale brings tasks, docs and releases into one calm workspace so your team can focus on the work.', 'Sprintvale объединяет задачи, документы и релизы в одном спокойном пространстве, чтобы команда занималась делом.'), primaryCta: { label: L('See plans', 'Смотреть тарифы'), href: '/pricing' }, secondaryCta: { label: L('Book a demo', 'Заказать демо'), href: '/contact?topic=Product%20demo' }, image: { ...art('ui', 1, L('Sprintvale sprint board: tasks in four columns, sprint progress and the team', 'Доска спринта Sprintvale: задачи в четырёх колонках, прогресс спринта и команда')), priority: true } } }],
        ['logos', { props: { heading: L('Trusted by product teams at', 'Нам доверяют продуктовые команды'), items: [{ name: L('Varnhold') }, { name: L('Quillon Freight') }, { name: L('Orvane Labs') }, { name: L('Tessaly Bank') }, { name: L('Brisk & Lowe') }, { name: L('Kettlemere') }] }, style: { background: 'background', paddingY: 'sm', columns: 1, align: 'center' } }],
        ['features', { props: { eyebrow: L('Features', 'Возможности'), heading: L('Everything a product team needs', 'Всё, что нужно продуктовой команде'), items: [
          { icon: 'bolt', title: L('Instant boards', 'Мгновенные доски'), text: L('Keyboard-first boards that load in milliseconds.', 'Доски с управлением с клавиатуры, загрузка за миллисекунды.') },
          { icon: 'cpu', title: L('AI planning', 'ИИ-планирование'), text: L('Estimate and balance sprints automatically.', 'Автоматическая оценка и балансировка спринтов.') },
          { icon: 'code', title: L('Git integration', 'Интеграция с Git'), text: L('Branches and pull requests update tasks for you.', 'Ветки и pull request сами обновляют задачи.') },
          { icon: 'lock', title: L('Enterprise security', 'Корпоративная безопасность'), text: L('SSO, audit log and data residency.', 'SSO, журнал аудита и выбор региона данных.') },
          { icon: 'chart', title: L('Insights', 'Аналитика'), text: L('Cycle time and throughput without spreadsheets.', 'Время цикла и пропускная способность без таблиц.') },
          { icon: 'users', title: L('Guest access', 'Гостевой доступ'), text: L('Invite clients to review progress safely.', 'Приглашайте клиентов безопасно следить за прогрессом.') },
        ] }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'center' } }],
        ['stats', { props: { items: [{ value: L('12,000+'), label: L('teams use Sprintvale', 'команд работают во Sprintvale') }, { value: L('99.98%'), label: L('uptime over 12 months', 'доступность за 12 месяцев') }, { value: L('<100 ms'), label: L('median board load', 'медианная загрузка доски') }, { value: L('5'), label: L('free seats on every team', 'бесплатных мест в каждой команде') }] }, style: { background: 'surface', paddingY: 'md', columns: 4, align: 'left' } }],
        ['testimonials', { props: { heading: L('Teams that ship with Sprintvale', 'Команды, которые выпускают продукт с Sprintvale'), items: [{ quote: L('We cut our weekly status meeting from an hour to ten minutes.', 'Еженедельная планёрка сократилась с часа до десяти минут.'), author: L('Marta Ruiz', 'Марта Руис'), role: L('VP Engineering, Varnhold', 'VP Engineering, Varnhold') }, { quote: L('Git integration means nobody updates tickets by hand any more.', 'Благодаря интеграции с Git никто больше не обновляет задачи вручную.'), author: L('Tom Becker', 'Том Беккер'), role: L('Staff Engineer, Quillon Freight', 'Staff Engineer, Quillon Freight') }, { quote: L('AI planning finally made our sprint estimates honest.', 'ИИ-планирование наконец сделало наши оценки спринтов честными.'), author: L('Ana Lima', 'Ана Лима'), role: L('Product Lead, Orvane Labs', 'Product Lead, Orvane Labs') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['pricing', { props: { heading: L('Plans that scale with you', 'Тарифы, которые растут вместе с вами'), items: [{ name: L('Free'), price: L('$0'), period: L('/user/month', '/польз./мес'), features: L('Up to 5 users\nUnlimited boards\nGit integration', 'До 5 пользователей\nНеограниченные доски\nИнтеграция с Git'), cta: { label: L('Request free access', 'Запросить бесплатный доступ'), href: '/contact?topic=Free' } }, { name: L('Pro'), price: L('$8'), period: L('/user/month', '/польз./мес'), features: L('Unlimited users\nAI sprint planning\nInsights and reports\nGuest access', 'Без ограничения пользователей\nИИ-планирование спринтов\nАналитика и отчёты\nГостевой доступ'), cta: { label: L('Request a Pro trial', 'Запросить пробный Pro'), href: '/contact?topic=Pro' }, featured: true }, { name: L('Enterprise'), price: L('Custom', 'Индивидуально'), period: L(''), features: L('SSO and SCIM\nAudit log\nData residency\nDedicated success manager', 'SSO и SCIM\nЖурнал аудита\nВыбор региона данных\nПерсональный менеджер'), cta: { label: L('Contact sales', 'Связаться с отделом продаж'), href: '/contact?topic=Enterprise' } }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'center' } }],
        ['faq', { props: { heading: L('Questions about Sprintvale', 'Вопросы о Sprintvale'), items: [{ q: L('Is there a free plan?', 'Есть ли бесплатный тариф?'), a: L('Yes. Teams of up to 5 people use Sprintvale free, with no time limit.', 'Да. Команды до 5 человек пользуются Sprintvale бесплатно и без ограничения по времени.') }, { q: L('Can I import from Jira or Trello?', 'Можно ли импортировать из Jira или Trello?'), a: L('Yes, the importer moves issues, comments and attachments in minutes.', 'Да, импорт переносит задачи, комментарии и вложения за несколько минут.') }, { q: L('Where is our data stored?', 'Где хранятся наши данные?'), a: L('Choose EU or US data residency; data is encrypted at rest and in transit.', 'Выберите регион хранения — ЕС или США; данные шифруются при хранении и передаче.') }, { q: L('Can we cancel at any time?', 'Можно ли отменить подписку в любой момент?'), a: L('Yes. Plans are monthly or yearly and you can export everything before leaving.', 'Да. Тарифы помесячные или годовые, перед уходом можно выгрузить все данные.') }] } }],
        ['cta', { props: { heading: L('Try Sprintvale free for 14 days', 'Попробуйте Sprintvale бесплатно 14 дней'), text: L('No credit card required.', 'Без банковской карты.'), cta: { label: L('See plans', 'Смотреть тарифы'), href: '/pricing' } }, style: { background: 'primary', paddingY: 'lg', columns: 1, align: 'center' } }],
      ],
    },
    { slug: 'pricing', title: ['Pricing — Sprintvale', 'Цены — Sprintvale'], description: ['Simple, transparent pricing for Sprintvale: free for small teams, Pro for growing companies, Enterprise with SSO and audit log.', 'Простые и прозрачные цены Sprintvale: бесплатно для малых команд, Pro для растущих компаний, Enterprise с SSO и аудитом.'], sections: [['hero', { variant: 'centered', props: { heading: L('Simple, transparent pricing', 'Простые и прозрачные цены'), subheading: L('Start free. Upgrade when your team grows.', 'Начните бесплатно. Переходите на тариф, когда команда вырастет.'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['pricing', { props: { heading: L('Plans', 'Тарифы'), items: [{ name: L('Free'), price: L('$0'), period: L('/user/month', '/польз./мес'), features: L('Up to 5 users\nUnlimited boards\nGit integration', 'До 5 пользователей\nНеограниченные доски\nИнтеграция с Git'), cta: { label: L('Request free access', 'Запросить бесплатный доступ'), href: '/contact?topic=Free' } }, { name: L('Pro'), price: L('$8'), period: L('/user/month', '/польз./мес'), features: L('Unlimited users\nAI sprint planning\nInsights and reports\nGuest access', 'Без ограничения пользователей\nИИ-планирование спринтов\nАналитика и отчёты\nГостевой доступ'), cta: { label: L('Request a Pro trial', 'Запросить пробный Pro'), href: '/contact?topic=Pro' }, featured: true }, { name: L('Enterprise'), price: L('Custom', 'Индивидуально'), period: L(''), features: L('SSO and SCIM\nAudit log\nData residency\nDedicated success manager', 'SSO и SCIM\nЖурнал аудита\nВыбор региона данных\nПерсональный менеджер'), cta: { label: L('Contact sales', 'Связаться с отделом продаж'), href: '/contact?topic=Enterprise' } }] }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'center' } }], ['faq', { props: { heading: L('Questions about Sprintvale', 'Вопросы о Sprintvale'), items: [{ q: L('Is there a free plan?', 'Есть ли бесплатный тариф?'), a: L('Yes. Teams of up to 5 people use Sprintvale free, with no time limit.', 'Да. Команды до 5 человек пользуются Sprintvale бесплатно и без ограничения по времени.') }, { q: L('Can I import from Jira or Trello?', 'Можно ли импортировать из Jira или Trello?'), a: L('Yes, the importer moves issues, comments and attachments in minutes.', 'Да, импорт переносит задачи, комментарии и вложения за несколько минут.') }, { q: L('Where is our data stored?', 'Где хранятся наши данные?'), a: L('Choose EU or US data residency; data is encrypted at rest and in transit.', 'Выберите регион хранения — ЕС или США; данные шифруются при хранении и передаче.') }, { q: L('Can we cancel at any time?', 'Можно ли отменить подписку в любой момент?'), a: L('Yes. Plans are monthly or yearly and you can export everything before leaving.', 'Да. Тарифы помесячные или годовые, перед уходом можно выгрузить все данные.') }] } }]] },
    { slug: 'news', title: ['Sprintvale blog', 'Блог Sprintvale'], description: ['Product updates, engineering notes and practical guides on planning and shipping software from the Sprintvale team.', 'Обновления продукта, заметки инженеров и практические руководства по планированию и выпуску ПО от команды Sprintvale.'], sections: [['hero', { variant: 'centered', props: { heading: L('Blog', 'Блог'), subheading: L('Product updates and practical guides.', 'Обновления продукта и практические руководства.'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['news', { props: { heading: L('All articles', 'Все статьи'), limit: 0 } }]] },
    { slug: 'about', title: ['About Sprintvale', 'О Sprintvale'], description: ['We are a remote-first team building calm software for product teams. Learn about our mission, values and the people behind Sprintvale.', 'Мы распределённая команда, создающая спокойный софт для продуктовых команд. Узнайте о миссии, ценностях и людях Sprintvale.'], sections: [['hero', { variant: 'centered', props: { heading: L('Calm software for busy teams', 'Спокойный софт для занятых команд'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['about', { props: { eyebrow: L('Our story', 'Наша история'), heading: L('Built by people who were tired of status meetings', 'Создано теми, кто устал от планёрок'), body: L('Sprintvale started in 2021 as an internal tool at a 30-person product studio.\n\nToday 40 people in 11 countries build it remote-first, and we still use Sprintvale to plan Sprintvale.', 'Sprintvale появился в 2021 году как внутренний инструмент продуктовой студии из 30 человек.\n\nСегодня его создают 40 человек из 11 стран, полностью удалённо, — и мы по-прежнему планируем Sprintvale во Sprintvale.'), image: art('abstract', 34, L('Sprintvale team planning session', 'Команда Sprintvale планирует спринт')) } }], ['team', { props: { heading: L('Leadership', 'Руководство'), items: [{ name: L('Nora Lindqvist', 'Нора Линдквист'), role: L('Co-founder & CEO', 'Сооснователь и CEO'), photo: { src: '/assets/img/wb-portrait-5.svg', alt: L('Portrait of Nora Lindqvist', 'Портрет: Нора Линдквист'), width: 400, height: 400 } }, { name: L('Samuel Adeyemi', 'Сэмюэл Адейеми'), role: L('Co-founder & CTO', 'Сооснователь и CTO'), photo: { src: '/assets/img/wb-portrait-6.svg', alt: L('Portrait of Samuel Adeyemi', 'Портрет: Сэмюэл Адейеми'), width: 400, height: 400 } }, { name: L('Yuki Tanaka', 'Юки Танака'), role: L('Head of Design', 'Руководитель дизайна'), photo: { src: '/assets/img/wb-portrait-7.svg', alt: L('Portrait of Yuki Tanaka', 'Портрет: Юки Танака'), width: 400, height: 400 } }, { name: L('Leo Moreau', 'Лео Моро'), role: L('Head of Customer Success', 'Руководитель клиентского сервиса'), photo: { src: '/assets/img/wb-portrait-8.svg', alt: L('Portrait of Leo Moreau', 'Портрет: Лео Моро'), width: 400, height: 400 } }] } }]] },
    contactPage(L, ['Book a demo or ask about Enterprise.', 'Закажите демо или спросите о тарифе Enterprise.'], [['How long is a demo?', 'Сколько длится демо?', '30 minutes with a product specialist, tailored to your workflow.', '30 минут со специалистом по продукту — под ваш рабочий процесс.'], ['Do you offer discounts for non-profits?', 'Есть ли скидки для некоммерческих организаций?', 'Yes, 50% off Pro for registered non-profits and schools.', 'Да, скидка 50% на Pro для НКО и учебных заведений.']]),
  ],
  collections: [newsCollection(L, [
    post(L, 'ai-sprint-planning', '2026-11-18', ['Introducing AI sprint planning', 'Представляем ИИ-планирование спринтов'], ['Balance sprints automatically using your team’s history.', 'Балансируйте спринты автоматически на основе истории команды.'], 13),
    post(L, 'keyboard-first', '2026-11-02', ['Why we built Sprintvale keyboard-first', 'Почему Sprintvale управляется с клавиатуры'], ['Speed is a feature — here is how we measure it.', 'Скорость — это функция. Рассказываем, как мы её измеряем.'], 14),
    post(L, 'release-notes-3', '2026-10-21', ['Release notes 3.0', 'Обновление 3.0'], ['Docs, guest access and a faster board engine.', 'Документы, гостевой доступ и более быстрый движок досок.'], 15),
  ])],
  forms: [contactForm(L, [
    { name: 'topic', type: 'select', label: L('What do you need?', 'Что вас интересует?'), required: true, options: ['Free', 'Pro', 'Enterprise', 'Product demo', 'Other'], maxLength: 40 },
    { name: 'company', type: 'text', label: L('Company', 'Компания'), required: false, maxLength: 160 },
    { name: 'team', type: 'text', label: L('Team size', 'Размер команды'), required: false, maxLength: 40 },
  ])],
});

// ------------------------------------------------------------------ 3. E-commerce / catalogue

const shop = (L: Tx): TemplateDecl => ({
  id: 'ecommerce',
  name: 'Oak & Thread',
  preset: 'coral',
  orgType: 'Store',
  nav: [['/', 'Home', 'Главная'], ['/products', 'Shop', 'Магазин'], ['/about', 'Our story', 'О нас'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Oak & Thread — handmade home textiles', 'Oak & Thread — текстиль ручной работы'],
      description: ['Handmade linen bedding, throws and table textiles from small European workshops. Free delivery over $100 and 30-day returns.', 'Льняное постельное бельё, пледы и столовый текстиль из небольших европейских мастерских. Бесплатная доставка от $100.'],
      sections: [
        ['hero', { variant: 'split', props: { eyebrow: L('New autumn collection', 'Новая осенняя коллекция'), heading: L('Linen that gets better every year', 'Лён, который с годами становится лучше'), subheading: L('Bedding, throws and table textiles made in small European workshops.', 'Постельное бельё, пледы и столовый текстиль из небольших европейских мастерских.'), primaryCta: { label: L('Shop the collection', 'Смотреть коллекцию'), href: '/products' }, secondaryCta: { label: L('Our story', 'Наша история'), href: '/about' }, image: { ...art('product', 1, L('Folded natural linen bedding', 'Сложенное льняное бельё')), priority: true } } }],
        ['features', { props: { heading: L('Why Oak & Thread', 'Почему Oak & Thread'), items: [{ icon: 'truck', title: L('Free delivery over $100', 'Бесплатная доставка от $100'), text: L('Tracked shipping to 30 countries.', 'Доставка с трекингом в 30 стран.') }, { icon: 'leaf', title: L('Natural materials', 'Натуральные материалы'), text: L('OEKO-TEX certified European flax.', 'Европейский лён с сертификатом OEKO-TEX.') }, { icon: 'heart', title: L('30-day returns', 'Возврат 30 дней'), text: L('Not in love? Send it back for free.', 'Не понравилось? Верните бесплатно.') }] }, style: { background: 'surface', paddingY: 'md', columns: 3, align: 'left' } }],
        ['catalog', { props: { eyebrow: L('Bestsellers', 'Бестселлеры'), heading: L('Most loved this season', 'Любимое в этом сезоне'), collection: 'products', limit: 8, showPrice: true, allLink: { label: L('View all products', 'Все товары'), href: '/products' } }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'left' } }],
        ['testimonials', { props: { heading: L('Loved in 30 countries', 'Нас любят в 30 странах'), items: [{ quote: L('The duvet cover is softer after every wash. Worth every cent.', 'Пододеяльник мягче после каждой стирки. Стоит своих денег.'), author: L('Claire D.', 'Клэр Д.'), role: L('Lyon, France', 'Лион, Франция') }, { quote: L('Beautiful napkins, and the packaging was plastic-free.', 'Прекрасные салфетки, и упаковка без пластика.'), author: L('Jonas K.', 'Йонас К.'), role: L('Hamburg, Germany', 'Гамбург, Германия') }, { quote: L('Fast delivery and a handwritten note from the workshop.', 'Быстрая доставка и записка от мастерской, написанная от руки.'), author: L('Emily R.', 'Эмили Р.'), role: L('Leeds, UK', 'Лидс, Великобритания') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['cta', { props: { heading: L('Get 10% off your first order', 'Скидка 10% на первый заказ'), text: L('Join our newsletter for new collections and workshop stories.', 'Подпишитесь на рассылку о новых коллекциях и мастерских.'), cta: { label: L('Subscribe', 'Подписаться'), href: '/contact' } } }],
      ],
    },
    { slug: 'products', title: ['Shop all — Oak & Thread', 'Все товары — Oak & Thread'], description: ['Shop handmade linen bedding, throws, towels and table textiles. Natural materials, free delivery over $100 and 30-day returns.', 'Льняное постельное бельё, пледы, полотенца и столовый текстиль ручной работы. Бесплатная доставка от $100 и возврат 30 дней.'], sections: [['hero', { variant: 'centered', props: { heading: L('Shop all', 'Все товары'), image: undefined, primaryCta: undefined, secondaryCta: undefined, subheading: L('Every piece is made to order in small batches.', 'Каждое изделие шьётся под заказ небольшими партиями.') } }], ['catalog', { props: { heading: L('Products', 'Товары'), limit: 0, showPrice: true }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'left' } }]] },
    { slug: 'about', title: ['Our story — Oak & Thread', 'Наша история — Oak & Thread'], description: ['Oak & Thread works with family-run linen workshops in Lithuania and Portugal. Meet the makers behind every piece.', 'Oak & Thread работает с семейными льняными мастерскими в Литве и Португалии. Познакомьтесь с мастерами.'], sections: [['hero', { variant: 'centered', props: { heading: L('Made by people, not factories', 'Сделано людьми, а не фабриками'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['about', { props: { eyebrow: L('Our story', 'Наша история'), heading: L('Three workshops, one standard of quality', 'Три мастерские — один стандарт качества'), body: L('We work with family-run linen workshops in Lithuania and Portugal that have woven for three generations.\n\nEvery piece is cut and sewn to order, so we never overproduce.', 'Мы работаем с семейными льняными мастерскими в Литве и Португалии, где ткут уже три поколения.\n\nКаждое изделие кроится и шьётся под заказ, поэтому мы не производим лишнего.'), image: art('product', 10, L('Weaver at a linen loom', 'Ткачиха за льняным станком')) } }], ['gallery', { props: { heading: L('Inside the workshops', 'В мастерских'), items: [11, 12, 13, 14, 15, 16].map((n, i) => ({ image: art('product', n, L(['Linen yarn on spools', 'Cutting table', 'Sewing a duvet cover', 'Quality check', 'Folded bedding ready to ship', 'Plastic-free packaging'][i]!, ['Льняная пряжа на катушках', 'Раскройный стол', 'Пошив пододеяльника', 'Контроль качества', 'Сложенное бельё перед отправкой', 'Упаковка без пластика'][i])), caption: L(['Yarn from Lithuanian flax', 'Cut to order', 'Sewn by hand-finishing', 'Every seam checked', 'Ready to ship', 'Plastic-free'][i]!, ['Пряжа из литовского льна', 'Раскрой под заказ', 'Ручная доводка', 'Проверяем каждый шов', 'Готово к отправке', 'Без пластика'][i]) })) }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'left' } }]] },
    contactPage(L, ['Questions about an order, sizes or wholesale?', 'Вопросы о заказе, размерах или оптовых закупках?'], [['How long does delivery take?', 'Сколько идёт доставка?', '3–5 working days in the EU, 5–10 worldwide, with tracking.', '3–5 рабочих дней по ЕС, 5–10 по миру, с трекингом.'], ['How do returns work?', 'Как оформить возврат?', 'Write to us within 30 days; we send a prepaid label.', 'Напишите нам в течение 30 дней — мы пришлём оплаченную этикетку.'], ['Do you sell wholesale?', 'Продаёте ли вы оптом?', 'Yes, for shops and hotels from 50 pieces.', 'Да, для магазинов и отелей от 50 изделий.']]),
  ],
  collections: [productsCollection(L, [
    product(L, 'linen-duvet', ['Linen duvet cover', 'Льняной пододеяльник'], ['Stone-washed, double size.', 'Стираный лён, двуспальный.'], 'Bedding', '$149', 149, 'product', 2),
    product(L, 'wool-throw', ['Merino wool throw', 'Плед из мериноса'], ['130 × 180 cm, oatmeal.', '130 × 180 см, овсяный.'], 'Throws', '$119', 119, 'product', 3),
    product(L, 'linen-napkins', ['Linen napkins, set of 4', 'Льняные салфетки, 4 шт.'], ['45 × 45 cm, four colours.', '45 × 45 см, четыре цвета.'], 'Table', '$39', 39, 'product', 4),
    product(L, 'waffle-towel', ['Waffle bath towel', 'Вафельное полотенце'], ['Quick-drying linen-cotton.', 'Быстросохнущий лён с хлопком.'], 'Bath', '$45', 45, 'product', 5),
    product(L, 'tablecloth', ['Linen tablecloth', 'Льняная скатерть'], ['150 × 250 cm, natural.', '150 × 250 см, натуральный.'], 'Table', '$89', 89, 'product', 6),
    product(L, 'pillowcases', ['Linen pillowcases, pair', 'Льняные наволочки, пара'], ['50 × 70 cm, envelope closure.', '50 × 70 см, с клапаном.'], 'Bedding', '$49', 49, 'product', 7),
    product(L, 'apron', ['Linen apron', 'Льняной фартук'], ['Adjustable straps, two pockets.', 'Регулируемые лямки, два кармана.'], 'Kitchen', '$35', 35, 'product', 8),
    product(L, 'blanket', ['Summer linen blanket', 'Летнее льняное одеяло'], ['Lightweight, 200 × 220 cm.', 'Лёгкое, 200 × 220 см.'], 'Bedding', '$169', 169, 'product', 9),
  ], ['Shop', 'Магазин'])],
});

// ------------------------------------------------------------------ 4. Real estate / architecture

const estate = (L: Tx): TemplateDecl => ({
  id: 'realestate',
  name: 'Atelier Stone',
  preset: 'sand',
  orgType: 'RealEstateAgent',
  nav: [['/', 'Home', 'Главная'], ['/products', 'Properties', 'Объекты'], ['/about', 'Studio', 'Студия'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Atelier Stone — architecture and property', 'Atelier Stone — архитектура и недвижимость'],
      description: ['Architect-designed homes and residences: design, construction supervision and curated property sales by Atelier Stone.', 'Дома по проектам архитекторов: проектирование, технадзор и продажа отобранных объектов от Atelier Stone.'],
      sections: [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Architecture & property', 'Архитектура и недвижимость'), heading: L('Homes designed around light and silence', 'Дома, созданные вокруг света и тишины'), subheading: L('We design, build and sell residences with lasting architectural value.', 'Проектируем, строим и продаём дома с долговечной архитектурной ценностью.'), primaryCta: { label: L('View properties', 'Смотреть объекты'), href: '/products' }, secondaryCta: { label: L('Book a viewing', 'Записаться на просмотр'), href: '/contact' }, image: { ...art('building', 1, L('Modern residence with large windows', 'Современный дом с панорамными окнами')), priority: true } } }],
        ['catalog', { props: { eyebrow: L('Available now', 'В продаже'), heading: L('Selected properties', 'Избранные объекты'), limit: 3, showPrice: true, allLink: { label: L('All properties', 'Все объекты'), href: '/products' } } }],
        ['about', { variant: 'image-left', props: { heading: L('An architecture studio first', 'Прежде всего — архитектурная студия'), body: L('Every property we sell was designed or reviewed by our architects.\n\nYou get a home with honest materials, thoughtful plans and verified documents.', 'Каждый объект, который мы продаём, спроектирован или проверен нашими архитекторами.\n\nВы получаете дом с честными материалами, продуманной планировкой и проверенными документами.'), image: art('building', 2, L('Architects reviewing a model', 'Архитекторы изучают макет')) } }],
        ['gallery', { props: { heading: L('Recent projects', 'Недавние проекты'), items: ['Hillside villa, Sintra', 'Courtyard house, Cascais', 'Loft conversion, Lisbon', 'Timber pavilion, Comporta', 'Townhouse renovation, Porto', 'Studio residence, Ericeira'].map((cap, i) => ({ image: art('building', 7 + i, L(cap, ['Вилла на холме, Синтра', 'Дом с патио, Кашкайш', 'Лофт, Лиссабон', 'Деревянный павильон, Компорта', 'Реконструкция таунхауса, Порту', 'Дом-студия, Эрисейра'][i])), caption: L(cap, ['Вилла на холме, Синтра', 'Дом с патио, Кашкайш', 'Лофт, Лиссабон', 'Деревянный павильон, Компорта', 'Реконструкция таунхауса, Порту', 'Дом-студия, Эрисейра'][i]) })) }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['stats', { props: { items: [{ value: L('18'), label: L('years of practice', 'лет практики') }, { value: L('140+'), label: L('homes designed', 'спроектированных домов') }, { value: L('9'), label: L('architecture awards', 'архитектурных премий') }, { value: L('100%'), label: L('documents verified before sale', 'документов проверены до продажи') }] }, style: { background: 'background', paddingY: 'md', columns: 4, align: 'left' } }],
        ['cta', { props: { heading: L('Find your next home', 'Найдите свой следующий дом'), text: L('Private viewings seven days a week.', 'Частные просмотры без выходных.'), cta: { label: L('Book a viewing', 'Записаться на просмотр'), href: '/contact' } }, style: { background: 'dark', paddingY: 'lg', columns: 1, align: 'left' } }],
      ],
    },
    { slug: 'products', title: ['Properties for sale — Atelier Stone', 'Объекты в продаже — Atelier Stone'], description: ['Architect-designed houses, villas and apartments for sale. Floor plans, specifications and private viewings on request.', 'Дома, виллы и квартиры по проектам архитекторов. Планировки, характеристики и частные просмотры по запросу.'], sections: [['hero', { variant: 'centered', props: { heading: L('Properties for sale', 'Объекты в продаже'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['catalog', { props: { heading: L('All properties', 'Все объекты'), limit: 0, showPrice: true } }]] },
    { slug: 'about', title: ['Studio — Atelier Stone', 'Студия — Atelier Stone'], description: ['Atelier Stone is an architecture studio and property agency. Meet the team, our approach and our design principles.', 'Atelier Stone — архитектурная студия и агентство недвижимости. Познакомьтесь с командой, подходом и принципами.'], sections: [['hero', { variant: 'centered', props: { heading: L('Our studio', 'Наша студия'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['about', { props: { eyebrow: L('Studio', 'Студия'), heading: L('Architects first, agents second', 'Сначала архитекторы, потом агенты'), body: L('Atelier Stone was founded in 2008 by two architects who wanted to sell only homes they would live in themselves.\n\nOur team designs, supervises construction and handles the sale with full technical due diligence.', 'Atelier Stone основали в 2008 году два архитектора, которые хотели продавать только те дома, где жили бы сами.\n\nМы проектируем, ведём технадзор и сопровождаем продажу с полной технической проверкой.'), image: art('building', 6, L('Architecture studio interior', 'Интерьер архитектурной студии')) } }], ['team', { props: { heading: L('The studio', 'Команда студии'), items: [{ name: L('Isabel Stone', 'Изабель Стоун'), role: L('Founding architect', 'Архитектор, основатель'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Isabel Stone', 'Портрет: Изабель Стоун'), width: 400, height: 400 } }, { name: L('Mateo Alves', 'Матео Алвеш'), role: L('Principal architect', 'Ведущий архитектор'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Mateo Alves', 'Портрет: Матео Алвеш'), width: 400, height: 400 } }, { name: L('Hannah Weiss', 'Ханна Вайс'), role: L('Head of sales', 'Руководитель продаж'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Hannah Weiss', 'Портрет: Ханна Вайс'), width: 400, height: 400 } }, { name: L('Omar Haddad', 'Омар Хаддад'), role: L('Construction supervisor', 'Инженер технадзора'), photo: { src: '/assets/img/wb-portrait-4.svg', alt: L('Portrait of Omar Haddad', 'Портрет: Омар Хаддад'), width: 400, height: 400 } }] } }]] },
    contactPage(L, ['Book a private viewing or discuss a design project.', 'Запишитесь на частный просмотр или обсудите проект.'], [['Can I view a property this week?', 'Можно ли посмотреть объект на этой неделе?', 'Usually yes — private viewings run seven days a week.', 'Обычно да — частные просмотры проходят без выходных.'], ['Do you help with mortgages?', 'Помогаете ли вы с ипотекой?', 'We work with three partner banks and prepare all technical documents.', 'Мы работаем с тремя банками-партнёрами и готовим всю техническую документацию.']]),
  ],
  collections: [productsCollection(L, [
    product(L, 'cliff-house', ['Cliff House', 'Дом на скале'], ['4 bedrooms · 310 m² · sea view.', '4 спальни · 310 м² · вид на море.'], 'Villa', '$2,450,000', 2450000, 'building', 3),
    product(L, 'courtyard-residence', ['Courtyard Residence', 'Резиденция с патио'], ['3 bedrooms · 220 m² · private garden.', '3 спальни · 220 м² · свой сад.'], 'House', '$1,280,000', 1280000, 'building', 4),
    product(L, 'loft-12', ['Loft 12', 'Лофт 12'], ['2 bedrooms · 140 m² · city centre.', '2 спальни · 140 м² · центр города.'], 'Apartment', '$690,000', 690000, 'building', 5),
  ], ['Properties', 'Объекты'])],
});

// ------------------------------------------------------------------ 5. Services / agency

const agency = (L: Tx): TemplateDecl => ({
  id: 'agency',
  name: 'Oakwren Studio',
  preset: 'graphite',
  orgType: 'Organization',
  nav: [['/', 'Home', 'Главная'], ['/about', 'Studio', 'Студия'], ['/news', 'Cases', 'Кейсы'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Oakwren Studio — brand and digital agency', 'Oakwren Studio — брендинг и digital-агентство'],
      description: ['Brand strategy, identity, websites and campaigns for ambitious companies. A senior team, clear process and measurable results.', 'Стратегия бренда, айдентика, сайты и кампании для амбициозных компаний. Сильная команда, понятный процесс, измеримый результат.'],
      sections: [
        ['hero', { variant: 'centered', props: { eyebrow: L('Brand & digital agency', 'Брендинг и digital'), heading: L('We make ambitious brands impossible to ignore', 'Делаем амбициозные бренды заметными'), subheading: L('Strategy, identity, websites and campaigns — by one senior team.', 'Стратегия, айдентика, сайты и кампании — одной сильной командой.'), primaryCta: { label: L('Start a project', 'Обсудить проект'), href: '/contact' }, secondaryCta: { label: L('See our work', 'Наши работы'), href: '/news' }, image: { ...art('abstract', 16, L('Collage of brand identity work', 'Коллаж работ по айдентике')), priority: true } } }],
        ['logos', { props: { heading: L('Brands we have shaped', 'Бренды, которые мы создали'), items: [{ name: L('Varnhold') }, { name: L('Kettlemere Coffee') }, { name: L('Halden Museum of Craft') }, { name: L('Tessaly Bank') }, { name: L('Brisk & Lowe') }] }, style: { background: 'background', paddingY: 'sm', columns: 1, align: 'center' } }],
        ['services', { props: { heading: L('What we do', 'Что мы делаем'), items: [
          { icon: 'spark', title: L('Brand strategy', 'Стратегия бренда'), text: L('Positioning, naming and messaging that sells.', 'Позиционирование, нейминг и сообщения, которые продают.') },
          { icon: 'star', title: L('Identity design', 'Айдентика'), text: L('Logos, systems and guidelines that scale.', 'Логотипы, системы и гайдлайны, которые масштабируются.') },
          { icon: 'code', title: L('Websites', 'Сайты'), text: L('Fast, accessible sites that convert.', 'Быстрые и доступные сайты, которые конвертируют.') },
        ] } }],
        ['news', { props: { eyebrow: L('Case studies', 'Кейсы'), heading: L('Selected work', 'Избранные проекты'), collection: 'news', limit: 3, allLink: { label: L('All case studies', 'Все кейсы'), href: '/news' } } }],
        ['testimonials', { props: { heading: L('Clients on working with us', 'Клиенты о работе с нами'), items: [{ quote: L('They challenged our brief and the result was far better for it.', 'Они оспорили наш бриф — и результат от этого стал намного лучше.'), author: L('Daniel Shaw', 'Дэниел Шоу'), role: L('CEO, Varnhold', 'CEO, Varnhold') }, { quote: L('On time, on budget, and our online sales tripled.', 'В срок, в бюджет, а онлайн-продажи выросли втрое.'), author: L('Lucia Romano', 'Лючия Романо'), role: L('Founder, Kettlemere Coffee', 'Основатель, Kettlemere Coffee') }, { quote: L('A rare agency that understands both design and operations.', 'Редкое агентство, которое понимает и дизайн, и операционную работу.'), author: L('Peter Novak', 'Петер Новак'), role: L('Director, Halden Museum of Craft', 'Директор, Музей ремёсел Халдена') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['cta', { props: { heading: L('Have a launch coming up?', 'Готовите запуск?'), text: L('Tell us your goals and timeline — we reply with a plan and estimate within three working days.', 'Расскажите о целях и сроках — в течение трёх рабочих дней пришлём план и оценку.'), cta: { label: L('Start a project', 'Обсудить проект'), href: '/contact' } }, style: { background: 'dark', paddingY: 'lg', columns: 1, align: 'left' } }],
      ],
    },
    { slug: 'about', title: ['About Oakwren Studio', 'О студии Oakwren'], description: ['A senior team of strategists, designers and engineers. Learn how we work, what we value and who you will work with.', 'Сильная команда стратегов, дизайнеров и инженеров. Узнайте, как мы работаем и с кем вы будете работать.'], sections: [['hero', { variant: 'centered', props: { heading: L('A small senior team', 'Небольшая сильная команда'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['about', { props: { eyebrow: L('Studio', 'Студия'), heading: L('Twelve people, no account managers', 'Двенадцать человек и никаких аккаунт-менеджеров'), body: L('You work directly with the strategists, designers and engineers who do the work.\n\nWe take on six projects a year so every client gets senior attention.', 'Вы работаете напрямую со стратегами, дизайнерами и инженерами, которые делают проект.\n\nМы берём шесть проектов в год, чтобы каждый клиент получал внимание сильной команды.'), image: art('abstract', 35, L('Oakwren Studio team at a workshop', 'Команда Oakwren Studio на воркшопе')) } }], ['stats', { props: { items: [{ value: L('60+'), label: L('brands launched', 'запущенных брендов') }, { value: L('12'), label: L('senior specialists', 'сильных специалистов') }, { value: L('6'), label: L('projects per year', 'проектов в год') }, { value: L('14'), label: L('design awards', 'дизайн-премий') }] }, style: { background: 'surface', paddingY: 'md', columns: 4, align: 'left' } }], ['team', { props: { heading: L('The team', 'Команда'), items: [{ name: L('Chloe Martin', 'Хлоя Мартен'), role: L('Founder, strategy', 'Основатель, стратегия'), photo: { src: '/assets/img/wb-portrait-5.svg', alt: L('Portrait of Chloe Martin', 'Портрет: Хлоя Мартен'), width: 400, height: 400 } }, { name: L('Ravi Kapoor', 'Рави Капур'), role: L('Creative director', 'Креативный директор'), photo: { src: '/assets/img/wb-portrait-6.svg', alt: L('Portrait of Ravi Kapoor', 'Портрет: Рави Капур'), width: 400, height: 400 } }, { name: L('Eva Horvath', 'Ева Хорват'), role: L('Design lead', 'Ведущий дизайнер'), photo: { src: '/assets/img/wb-portrait-7.svg', alt: L('Portrait of Eva Horvath', 'Портрет: Ева Хорват'), width: 400, height: 400 } }, { name: L('Ben Carter', 'Бен Картер'), role: L('Technical director', 'Технический директор'), photo: { src: '/assets/img/wb-portrait-8.svg', alt: L('Portrait of Ben Carter', 'Портрет: Бен Картер'), width: 400, height: 400 } }] } }]] },
    { slug: 'news', title: ['Case studies — Oakwren Studio', 'Кейсы — Oakwren Studio'], description: ['Brand and website case studies: the challenge, our approach and the measurable result for each client.', 'Кейсы по брендингу и сайтам: задача, наш подход и измеримый результат для каждого клиента.'], sections: [['hero', { variant: 'centered', props: { heading: L('Case studies', 'Кейсы'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['news', { props: { heading: L('All projects', 'Все проекты'), limit: 0 } }]] },
    contactPage(L, ['Tell us about your goals, timeline and budget.', 'Расскажите о целях, сроках и бюджете.'], [['What is your typical budget?', 'Какой у вас типичный бюджет проекта?', 'Brand projects start at €25,000; websites at €18,000.', 'Брендинг — от €25 000, сайты — от €18 000.'], ['How long does a project take?', 'Сколько длится проект?', 'Eight to fourteen weeks depending on scope.', 'От восьми до четырнадцати недель в зависимости от объёма.']]),
  ],
  collections: [{ ...newsCollection(L, [
    post(L, 'fintech-rebrand', '2026-10-30', ['Rebranding a fintech for its Series B', 'Ребрендинг финтеха к раунду B'], ['New identity and site lifted demo requests by 64%.', 'Новая айдентика и сайт увеличили запросы демо на 64%.'], 17),
    post(L, 'coffee-roaster', '2026-09-15', ['A coffee roaster goes direct-to-consumer', 'Обжарщик кофе выходит в D2C'], ['Packaging and e-commerce that tripled online sales.', 'Упаковка и магазин, утроившие онлайн-продажи.'], 18),
    post(L, 'city-museum', '2026-08-02', ['Wayfinding for a city museum', 'Навигация для городского музея'], ['A bilingual system for 1.2 million visitors a year.', 'Двуязычная система для 1,2 млн посетителей в год.'], 19),
  ]), label: L('Case studies', 'Кейсы') }],
});

// ------------------------------------------------------------------ 6a. HoReCa

const restaurant = (L: Tx): TemplateDecl => ({
  id: 'restaurant',
  name: 'Saffron Table',
  preset: 'terracotta',
  orgType: 'Restaurant',
  org: { address: '12 Harbour Street, Lisbon', phone: '+351 21 000 0000' },
  nav: [['/', 'Home', 'Главная'], ['/products', 'Menu', 'Меню'], ['/about', 'About', 'О нас'], ['/contact', 'Table request', 'Заявка на столик']],
  pages: [
    {
      slug: '',
      title: ['Saffron Table — seasonal Mediterranean kitchen', 'Saffron Table — сезонная средиземноморская кухня'],
      description: ['Seasonal Mediterranean cooking by the harbour: fresh fish, wood-fired vegetables and natural wines. Open daily from 12:00, book online.', 'Сезонная средиземноморская кухня у гавани: свежая рыба, овощи с огня и натуральные вина. Ежедневно с 12:00, бронь онлайн.'],
      sections: [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Open daily from 12:00', 'Ежедневно с 12:00'), heading: L('Seasonal Mediterranean cooking by the harbour', 'Сезонная средиземноморская кухня у гавани'), subheading: L('Fresh fish, wood-fired vegetables and natural wines.', 'Свежая рыба, овощи с огня и натуральные вина.'), primaryCta: { label: L('Request a table', 'Запросить столик'), href: '/contact' }, secondaryCta: { label: L('See the menu', 'Смотреть меню'), href: '/products' }, image: { ...art('food', 1, L('Grilled fish with herbs on a plate', 'Рыба на гриле с травами')), priority: true } } }],
        ['features', { props: { heading: L('Why guests return', 'Почему гости возвращаются'), items: [{ icon: 'leaf', title: L('Local produce', 'Местные продукты'), text: L('Daily deliveries from farms within 50 km.', 'Ежедневные поставки с ферм в радиусе 50 км.') }, { icon: 'utensils', title: L('Open kitchen', 'Открытая кухня'), text: L('Watch our chefs cook over live fire.', 'Наблюдайте, как шефы готовят на живом огне.') }, { icon: 'star', title: L('Natural wines', 'Натуральные вина'), text: L('120 labels from small producers.', '120 позиций от небольших виноделов.') }] } }],
        ['catalog', { props: { heading: L('From the menu', 'Из меню'), limit: 4, showPrice: true, allLink: { label: L('Full menu', 'Всё меню'), href: '/products' } }, style: { background: 'surface', paddingY: 'lg', columns: 4, align: 'left' } }],
        ['gallery', { props: { heading: L('Inside Saffron Table', 'Атмосфера Saffron Table'), items: ['The open kitchen', 'Wood-fired grill', 'Harbour terrace at sunset', 'Natural wine cellar', 'Seasonal tasting menu', 'Private dining room'].map((cap, i) => ({ image: art('food', 7 + i, L(cap, ['Открытая кухня', 'Гриль на дровах', 'Терраса у гавани на закате', 'Погреб натуральных вин', 'Сезонное дегустационное меню', 'Отдельный зал'][i])), caption: L(cap, ['Открытая кухня', 'Гриль на дровах', 'Терраса у гавани на закате', 'Погреб натуральных вин', 'Сезонное дегустационное меню', 'Отдельный зал'][i]) })) }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['testimonials', { props: { heading: L('Guests about us', 'Гости о нас'), items: [{ quote: L('The best grilled octopus we had in Lisbon — and a wonderful wine list.', 'Лучший осьминог на гриле в Лиссабоне — и прекрасная винная карта.'), author: L('Sarah & Tom', 'Сара и Том'), role: L('London', 'Лондон') }, { quote: L('Warm service, open kitchen, unforgettable almond tart.', 'Тёплый сервис, открытая кухня и незабываемый миндальный тарт.'), author: L('Inês M.', 'Инеш М.'), role: L('Porto', 'Порту') }, { quote: L('We booked for an anniversary and they made it special.', 'Бронировали на годовщину — и нам сделали настоящий праздник.'), author: L('David K.', 'Давид К.'), role: L('Berlin', 'Берлин') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['contact', { props: { heading: L('Request a table', 'Запросить столик'), intro: L('Tables for up to 8 guests online; larger groups by phone.', 'Онлайн — столы до 8 гостей, большие компании — по телефону.'), form: 'booking' } }],
      ],
    },
    { slug: 'products', title: ['Menu — Saffron Table', 'Меню — Saffron Table'], description: ['Our seasonal menu: starters, fish, wood-fired vegetables and desserts. Vegetarian and gluten-free options marked on request.', 'Сезонное меню: закуски, рыба, овощи с огня и десерты. Вегетарианские и безглютеновые блюда по запросу.'], sections: [['hero', { variant: 'centered', props: { heading: L('Seasonal menu', 'Сезонное меню'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['catalog', { props: { heading: L('All dishes', 'Все блюда'), limit: 0, showPrice: true } }]] },
    { slug: 'about', title: ['About Saffron Table', 'О ресторане Saffron Table'], description: ['A family-run restaurant by the harbour since 2014. Meet our chefs, our suppliers and the story behind Saffron Table.', 'Семейный ресторан у гавани с 2014 года. Познакомьтесь с шефами, поставщиками и историей Saffron Table.'], sections: [['hero', { variant: 'centered', props: { heading: L('Our story', 'Наша история'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['about', { props: { eyebrow: L('Since 2014', 'С 2014 года'), heading: L('A family kitchen by the harbour', 'Семейная кухня у гавани'), body: L('Chef Rui Almeida and sommelier Clara Almeida opened Saffron Table in a former fish warehouse.\n\nThe menu changes with the season and the morning catch.', 'Шеф Руй Алмейда и сомелье Клара Алмейда открыли Saffron Table в бывшем рыбном складе.\n\nМеню меняется вместе с сезоном и утренним уловом.'), image: art('food', 6, L('Chef plating a dish in the open kitchen', 'Шеф сервирует блюдо на открытой кухне')) } }], ['team', { props: { heading: L('The people behind the pass', 'Люди за раздачей'), items: [{ name: L('Rui Almeida', 'Руй Алмейда'), role: L('Chef & co-owner', 'Шеф и совладелец'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Rui Almeida', 'Портрет: Руй Алмейда'), width: 400, height: 400 } }, { name: L('Clara Almeida', 'Клара Алмейда'), role: L('Sommelier & co-owner', 'Сомелье и совладелец'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Clara Almeida', 'Портрет: Клара Алмейда'), width: 400, height: 400 } }, { name: L('Tiago Ferreira', 'Тиаго Феррейра'), role: L('Sous-chef', 'Су-шеф'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Tiago Ferreira', 'Портрет: Тиаго Феррейра'), width: 400, height: 400 } }, { name: L('Marta Sousa', 'Марта Соуза'), role: L('Pastry chef', 'Шеф-кондитер'), photo: { src: '/assets/img/wb-portrait-4.svg', alt: L('Portrait of Marta Sousa', 'Портрет: Марта Соуза'), width: 400, height: 400 } }] } }]] },
    { ...contactPage(L, ['Send a table request or call us for groups and events.', 'Оставьте заявку на столик или позвоните — для групп и мероприятий.']), sections: [['hero', { variant: 'centered', props: { heading: L('Request a table', 'Запросить столик'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['contact', { props: { form: 'booking' } }]] },
  ],
  collections: [productsCollection(L, [
    product(L, 'grilled-octopus', ['Grilled octopus', 'Осьминог на гриле'], ['Smoked paprika, potatoes, olive oil.', 'Копчёная паприка, картофель, оливковое масло.'], 'Main', '€24', 24, 'food', 2),
    product(L, 'sea-bream', ['Whole sea bream', 'Дорада целиком'], ['Lemon, capers, charred greens.', 'Лимон, каперсы, зелень с огня.'], 'Main', '€28', 28, 'food', 3),
    product(L, 'burrata', ['Burrata & tomatoes', 'Буррата с томатами'], ['Heirloom tomatoes, basil oil.', 'Фермерские томаты, базиликовое масло.'], 'Starter', '€14', 14, 'food', 4),
    product(L, 'almond-tart', ['Almond tart', 'Миндальный тарт'], ['Orange blossom cream.', 'Крем с апельсиновым цветом.'], 'Dessert', '€9', 9, 'food', 5),
  ], ['Menu', 'Меню'])],
  forms: [{
    ...contactForm(L),
    id: 'booking',
    fields: [
      { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 120 },
      { name: 'phone', type: 'tel', label: L('Phone', 'Телефон'), required: true, maxLength: 40 },
      { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: false, maxLength: 200 },
      { name: 'guests', type: 'select', label: L('Guests', 'Гостей'), required: true, options: ['1', '2', '3', '4', '5', '6', '7', '8'], maxLength: 2 },
      { name: 'date', type: 'text', label: L('Date and time', 'Дата и время'), required: true, maxLength: 60 },
      { name: 'message', type: 'textarea', label: L('Wishes', 'Пожелания'), required: false, maxLength: 1000 },
      { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
    ],
    submitLabel: L('Request booking', 'Запросить бронь'),
    successMessage: L('Thank you! We will confirm your booking by phone.', 'Спасибо! Мы подтвердим бронь по телефону.'),
  }],
});

// ------------------------------------------------------------------ 6b. Medical

const clinic = (L: Tx): TemplateDecl => ({
  id: 'clinic',
  name: 'Clearview Clinic',
  preset: 'ocean',
  orgType: 'MedicalClinic',
  org: { address: '45 Wellness Avenue', phone: '+1 555 010 2000' },
  nav: [['/', 'Home', 'Главная'], ['/products', 'Services', 'Услуги'], ['/about', 'Doctors', 'Врачи'], ['/news', 'Health tips', 'Статьи'], ['/contact', 'Appointment', 'Запись']],
  pages: [
    {
      slug: '',
      title: ['Clearview Clinic — family medicine and diagnostics', 'Clearview Clinic — семейная медицина и диагностика'],
      description: ['Family medicine, diagnostics and specialist care in one clinic. Same-day appointments, modern equipment and doctors who listen.', 'Семейная медицина, диагностика и узкие специалисты в одной клинике. Запись в день обращения, современное оборудование.'],
      sections: [
        ['hero', { variant: 'split', props: { eyebrow: L('Same-day appointments', 'Запись в день обращения'), heading: L('Care that starts with listening', 'Забота начинается с внимания'), subheading: L('Family medicine, diagnostics and specialists under one roof.', 'Семейная медицина, диагностика и узкие специалисты под одной крышей.'), primaryCta: { label: L('Book an appointment', 'Записаться на приём'), href: '/contact' }, secondaryCta: { label: L('Our services', 'Наши услуги'), href: '/products' }, image: { ...art('medical', 1, L('Doctor talking with a patient', 'Врач беседует с пациентом')), priority: true } } }],
        ['features', { props: { heading: L('Why patients choose us', 'Почему нас выбирают'), items: [{ icon: 'clock', title: L('No long waits', 'Без долгого ожидания'), text: L('Appointments start on time, 7 days a week.', 'Приёмы начинаются вовремя, без выходных.') }, { icon: 'medical', title: L('Full diagnostics', 'Полная диагностика'), text: L('Lab, ultrasound and ECG on site.', 'Лаборатория, УЗИ и ЭКГ на месте.') }, { icon: 'heart', title: L('Family doctors', 'Семейные врачи'), text: L('One doctor who knows your history.', 'Один врач, который знает вашу историю.') }] } }],
        ['services', { props: { heading: L('Services', 'Услуги'), items: [{ icon: 'users', title: L('Family medicine', 'Семейная медицина'), text: L('Check-ups, vaccinations and chronic care.', 'Осмотры, вакцинация и наблюдение.') }, { icon: 'medical', title: L('Diagnostics', 'Диагностика'), text: L('Blood tests, ultrasound and ECG.', 'Анализы, УЗИ и ЭКГ.') }, { icon: 'heart', title: L('Cardiology', 'Кардиология'), text: L('Prevention and treatment of heart disease.', 'Профилактика и лечение заболеваний сердца.') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['team', { props: { heading: L('Our doctors', 'Наши врачи'), intro: L('Experienced physicians who take time to explain.', 'Опытные врачи, у которых есть время всё объяснить.'), items: [{ name: L('Dr. Helen Brooks', 'Д-р Хелен Брукс'), role: L('Family physician, 15 years', 'Семейный врач, стаж 15 лет'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Dr. Helen Brooks', 'Портрет: доктор Хелен Брукс'), width: 400, height: 400 } }, { name: L('Dr. Amit Shah', 'Д-р Амит Шах'), role: L('Cardiologist', 'Кардиолог'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Dr. Amit Shah', 'Портрет: доктор Амит Шах'), width: 400, height: 400 } }, { name: L('Dr. Maria Lopez', 'Д-р Мария Лопес'), role: L('Paediatrician', 'Педиатр'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Dr. Maria Lopez', 'Портрет: доктор Мария Лопес'), width: 400, height: 400 } }, { name: L('Dr. James Okoro', 'Д-р Джеймс Окоро'), role: L('Ultrasound specialist', 'Врач УЗИ-диагностики'), photo: { src: '/assets/img/wb-portrait-4.svg', alt: L('Portrait of Dr. James Okoro', 'Портрет: доктор Джеймс Окоро'), width: 400, height: 400 } }] } }],
        ['testimonials', { props: { heading: L('Patients about us', 'Пациенты о нас'), items: [{ quote: L('The doctor explained everything and I was seen exactly on time.', 'Врач всё объяснил, а приём начался минута в минуту.'), author: L('Laura B.', 'Лаура Б.'), role: L('Patient since 2022', 'Пациент с 2022 года') }, { quote: L('Tests, ultrasound and the consultation in one morning.', 'Анализы, УЗИ и консультация — за одно утро.'), author: L('Michael T.', 'Майкл Т.'), role: L('Annual check-up', 'Ежегодный чекап') }, { quote: L('Our family doctor knows all four of us — that matters.', 'Наш семейный врач знает всех четверых — это важно.'), author: L('The Chen family', 'Семья Чен'), role: L('Family medicine', 'Семейная медицина') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['faq', { props: { heading: L('Before your visit', 'Перед визитом'), items: [{ q: L('Do you accept insurance?', 'Принимаете ли вы страховку?'), a: L('Yes, we work with most major insurers. Bring your card to the first visit.', 'Да, мы работаем с большинством крупных страховых. Возьмите полис на первый приём.') }, { q: L('Can I book on the same day?', 'Можно ли записаться в тот же день?'), a: L('Yes, we keep slots for same-day appointments every morning.', 'Да, каждое утро мы оставляем окна для записи в день обращения.') }, { q: L('How do I get my test results?', 'Как получить результаты анализов?'), a: L('Results arrive by email within 24 hours and your doctor calls if anything needs attention.', 'Результаты приходят на почту в течение 24 часов, а при необходимости врач вам позвонит.') }] } }],
        ['cta', { props: { heading: L('Book an appointment today', 'Запишитесь на приём сегодня'), text: L('Send a request in a minute — we confirm the time by phone or email.', 'Оставьте заявку за минуту — время подтвердим по телефону или почте.'), cta: { label: L('Request an appointment', 'Записаться'), href: '/contact' } } }],
      ],
    },
    { slug: 'products', title: ['Services and prices — Clearview Clinic', 'Услуги и цены — Clearview Clinic'], description: ['Family medicine, diagnostics, cardiology and paediatrics: services and prices at Clearview Clinic. Book online in a minute.', 'Семейная медицина, диагностика, кардиология и педиатрия: услуги и цены Clearview Clinic. Онлайн-запись за минуту.'], sections: [['hero', { variant: 'centered', props: { heading: L('Services and prices', 'Услуги и цены'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['catalog', { props: { heading: L('All services', 'Все услуги'), limit: 0, showPrice: true } }]] },
    { slug: 'about', title: ['Our doctors — Clearview Clinic', 'Наши врачи — Clearview Clinic'], description: ['Meet the doctors of Clearview Clinic: experienced family physicians and specialists who take time to explain and listen.', 'Познакомьтесь с врачами Clearview Clinic: опытные семейные врачи и специалисты, которые объясняют и слушают.'], sections: [['hero', { variant: 'centered', props: { heading: L('Our doctors', 'Наши врачи'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['team', { props: { heading: L('Our doctors', 'Наши врачи'), items: [{ name: L('Dr. Helen Brooks', 'Д-р Хелен Брукс'), role: L('Family physician, 15 years', 'Семейный врач, стаж 15 лет'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Dr. Helen Brooks', 'Портрет: доктор Хелен Брукс'), width: 400, height: 400 } }, { name: L('Dr. Amit Shah', 'Д-р Амит Шах'), role: L('Cardiologist', 'Кардиолог'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Dr. Amit Shah', 'Портрет: доктор Амит Шах'), width: 400, height: 400 } }, { name: L('Dr. Maria Lopez', 'Д-р Мария Лопес'), role: L('Paediatrician', 'Педиатр'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Dr. Maria Lopez', 'Портрет: доктор Мария Лопес'), width: 400, height: 400 } }, { name: L('Dr. James Okoro', 'Д-р Джеймс Окоро'), role: L('Ultrasound specialist', 'Врач УЗИ-диагностики'), photo: { src: '/assets/img/wb-portrait-4.svg', alt: L('Portrait of Dr. James Okoro', 'Портрет: доктор Джеймс Окоро'), width: 400, height: 400 } }] } }], ['about', { props: { eyebrow: L('Our approach', 'Наш подход'), heading: L('Thirty minutes per patient, every time', 'Тридцать минут на каждого пациента — всегда'), body: L('We schedule 30-minute appointments so doctors have time to listen and explain.\n\nAll diagnostics are on site, so most questions are answered in one visit.', 'Приём длится 30 минут, чтобы у врача было время выслушать и объяснить.\n\nВся диагностика — на месте, поэтому большинство вопросов решается за один визит.'), image: art('medical', 5, L('Bright waiting room of the clinic', 'Светлый холл клиники')) } }]] },
    { slug: 'news', title: ['Health tips — Clearview Clinic', 'Статьи о здоровье — Clearview Clinic'], description: ['Practical health advice from our doctors: prevention, check-ups, nutrition and when to see a specialist.', 'Практичные советы наших врачей: профилактика, обследования, питание и когда идти к специалисту.'], sections: [['hero', { variant: 'centered', props: { heading: L('Health tips', 'Статьи о здоровье'), image: undefined, primaryCta: undefined, secondaryCta: undefined } }], ['news', { props: { heading: L('All articles', 'Все статьи'), limit: 0 } }]] },
    contactPage(L, ['Choose a convenient time — we will confirm by phone.', 'Выберите удобное время — мы подтвердим по телефону.'], [['What should I bring?', 'Что взять с собой?', 'ID, insurance card and any recent test results.', 'Документ, страховой полис и недавние результаты анализов.'], ['How do I cancel?', 'Как отменить запись?', 'Call or reply to the confirmation SMS at least 2 hours before.', 'Позвоните или ответьте на SMS-подтверждение не позднее чем за 2 часа.']]),
  ],
  collections: [
    productsCollection(L, [
      product(L, 'gp-consultation', ['Family doctor consultation', 'Приём семейного врача'], ['30 minutes, includes examination.', '30 минут, включая осмотр.'], 'Family medicine', '$60', 60, 'medical', 2),
      product(L, 'checkup', ['Annual check-up', 'Ежегодный чекап'], ['Blood tests, ECG and consultation.', 'Анализы, ЭКГ и консультация.'], 'Diagnostics', '$180', 180, 'medical', 3),
      product(L, 'ultrasound', ['Abdominal ultrasound', 'УЗИ брюшной полости'], ['Results the same day.', 'Результат в тот же день.'], 'Diagnostics', '$90', 90, 'medical', 4),
    ], ['Services', 'Услуги']),
    newsCollection(L, [
      post(L, 'annual-checkup', '2026-11-10', ['What an annual check-up should include', 'Что должен включать ежегодный чекап'], ['A practical list from our family doctors.', 'Практический список от наших семейных врачей.'], 20),
      post(L, 'flu-season', '2026-10-25', ['Preparing for flu season', 'Как подготовиться к сезону гриппа'], ['Vaccination, rest and when to call a doctor.', 'Вакцинация, отдых и когда вызывать врача.'], 21),
    ]),
  ],
});

/**
 * Шаблоны первой версии каталога, снятые с публикации 3.12.2026 по решению владельца.
 * В каталоге приложения их нет; они остаются только как тестовые образцы движка и для
 * templateById у старых проектов. Новые шаблоны регистрирует src/catalogue.
 */
export const RETIRED_TEMPLATES: TemplateInfo[] = [
  { id: 'b2b-commodities', category: 'b2b', name: { en: 'B2B · Commodity trading', ru: 'B2B · Сырьевая торговля' }, description: { en: 'Industrial trading house: commodities catalogue, market news, compliance.', ru: 'Промышленный трейдинговый дом: каталог сырья, новости рынка, комплаенс.' }, build: (o) => buildTemplate(b2b, o) },
  { id: 'saas', category: 'saas', name: { en: 'SaaS · Product', ru: 'SaaS · Продукт' }, description: { en: 'Software product: features, pricing, blog, FAQ.', ru: 'Программный продукт: возможности, тарифы, блог, FAQ.' }, build: (o) => buildTemplate(saas, o) },
  { id: 'ecommerce', category: 'ecommerce', name: { en: 'E-commerce · Catalogue', ru: 'Интернет-магазин · Каталог' }, description: { en: 'Product catalogue with prices, bestsellers and reviews.', ru: 'Каталог товаров с ценами, бестселлерами и отзывами.' }, build: (o) => buildTemplate(shop, o) },
  { id: 'realestate', category: 'realestate', name: { en: 'Real estate · Architecture', ru: 'Недвижимость · Архитектура' }, description: { en: 'Property listings, studio story and project gallery.', ru: 'Объекты недвижимости, история студии и галерея проектов.' }, build: (o) => buildTemplate(estate, o) },
  { id: 'agency', category: 'agency', name: { en: 'Services · Agency', ru: 'Услуги · Агентство' }, description: { en: 'Agency with services, case studies and team.', ru: 'Агентство: услуги, кейсы и команда.' }, build: (o) => buildTemplate(agency, o) },
  { id: 'restaurant', category: 'horeca', name: { en: 'HoReCa · Restaurant', ru: 'HoReCa · Ресторан' }, description: { en: 'Restaurant with menu, gallery and table requests.', ru: 'Ресторан: меню, галерея и заявки на столик.' }, build: (o) => buildTemplate(restaurant, o) },
  { id: 'clinic', category: 'medical', name: { en: 'Medical · Clinic', ru: 'Медицина · Клиника' }, description: { en: 'Clinic with services and prices, doctors and appointments.', ru: 'Клиника: услуги и цены, врачи и запись на приём.' }, build: (o) => buildTemplate(clinic, o) },
  ...EXTRA_TEMPLATES,
  ...PRO_TEMPLATES_1,
  ...PRO_TEMPLATES_2,
  ...X2_TEMPLATES,
  ...W3_TEMPLATES,
];

/** Опубликованный каталог. Заполняется при запуске модулем src/catalogue (в порядке опубликованной сборки). */
export const TEMPLATES: TemplateInfo[] = [];

export function templateById(id: string): TemplateInfo | undefined {
  return TEMPLATES.find((t) => t.id === id) ?? RETIRED_TEMPLATES.find((t) => t.id === id);
}

export const isRetiredTemplate = (id: string): boolean => !TEMPLATES.some((t) => t.id === id) && RETIRED_TEMPLATES.some((t) => t.id === id);

/** Minimal valid project (Pro mode: "blank"). */
export const blankTemplate = (locales: string[] = ['en']) =>
  buildTemplate((L) => ({
    id: 'blank',
    name: 'New site',
    preset: 'indigo',
    nav: [['/', 'Home', 'Главная'], ['/contact', 'Contact', 'Контакты']],
    pages: [
      { slug: '', title: ['New site — welcome', 'Новый сайт — добро пожаловать'], description: ['Describe your website in one or two sentences: who it is for and what visitors can do here.', 'Опишите сайт в одном-двух предложениях: для кого он и что здесь можно сделать.'], sections: [['hero', { variant: 'centered' }], ['features', {}], ['cta', {}]] },
      contactPage(L, ['We reply within one business day.', 'Мы отвечаем в течение рабочего дня.']),
    ],
  }), { locales });

/**
 * Empty canvas ("from scratch"): one home page with no sections, a shared header/footer and a
 * ready contact form definition. Everything else is built by the user in the editor.
 */
export const emptyCanvas = (locales: string[] = ['en'], name?: string) =>
  buildTemplate(() => ({
    id: 'scratch',
    name: name || 'My website',
    preset: 'indigo',
    nav: [['/', 'Home', 'Главная']],
    pages: [{ slug: '', title: ['Home — My website', 'Главная — Мой сайт'], description: ['', ''], sections: [] }],
  }), { locales, name });
