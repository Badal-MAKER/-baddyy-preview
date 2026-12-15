// Catalogue facts of the single-file templates (real estate, the SOLSTICE // PULSE festival in Events and the
// VELA // NILA shop in E-commerce, the MONO // VOLT studio in Agency / services, AZULEJO MAR and KOJI in HoReCa, the ARCLINE
// wire and cable plant in B2B, the AURELIA MEDICAL institute in Medical):
// English first, Russian second in every pair.
type Pair = readonly [string, string];
type Field = readonly [name: string, type: 'text' | 'textarea' | 'email', label: Pair, required: boolean, maxLength: number];

export interface EstateSpec {
  name: string;
  category: 'realestate' | 'events' | 'ecommerce' | 'agency' | 'horeca' | 'b2b' | 'medical';
  summary: Pair;
  title: Pair;
  description: Pair;
  address: string;
  colors: Record<'background' | 'surface' | 'text' | 'primary' | 'accent' | 'secondary' | 'muted', string>;
  form: { id: string; submit: Pair; success: Pair; fields: readonly Field[] };
  /** Photo files: WebP with a `cover` key unless the template ships its own named photos (JPEG or WebP). */
  photos?: { ext: 'jpg' | 'webp'; cover: string };
}

const name: Field = ['name', 'text', ['Name', 'Имя'], true, 100];
const notes = (label: Pair): Field => ['notes', 'textarea', label, false, 1000];

export const ESTATES = {
  urbankey: {
    name: 'UrbanKey',
    category: 'realestate',
    summary: ['Home search with neighborhood guides: listings with filters and search, property pages, a saved list and viewing requests.',
      'Подбор жилья с гидами по районам: каталог с фильтрами и поиском, карточки объектов, избранное и запись на просмотр.'],
    title: ['UrbanKey — Find the place you’ll call home', 'UrbanKey — найти место, которое станет домом'],
    description: ['UrbanKey — homes and apartments in Bali: verified listings, neighborhood guides, and viewing requests.',
      'UrbanKey — подбор квартир и домов на Бали: проверенные объекты, гиды по районам и запись на просмотр.'],
    address: 'Bali, Indonesia',
    colors: { background: '#F5F8F6', surface: '#FFFFFF', text: '#172525', primary: '#345CFF', accent: '#D8F77A', secondary: '#EAF0ED', muted: '#667472' },
    form: {
      id: 'viewing-request', submit: ['Send request', 'Отправить запрос'],
      success: ['Thank you! A consultant will be in touch within one business day.', 'Спасибо! Консультант свяжется с вами в течение рабочего дня.'],
      fields: [name, ['contact', 'text', ['Email or messaging app', 'Email или мессенджер'], true, 160],
        ['interest', 'text', ['Looking for', 'Что ищете'], false, 80], notes(['Preferences', 'Пожелания']),
        ['listing', 'text', ['Property', 'Объект'], false, 200]],
    },
  },
  'forma-homes': {
    name: 'FORMA PROPERTY',
    category: 'realestate',
    summary: ['Curated architectural homes: an editorial collection, residence pages, a field journal and private viewing requests.',
      'Кураторская коллекция архитектурных домов: редакционный каталог, страницы резиденций, полевой журнал и запись на частный просмотр.'],
    title: ['FORMA — Homes where architecture becomes a way of life', 'FORMA — дома, в которых архитектура становится жизнью'],
    description: ['FORMA — a curated collection of architectural homes in Bali: residences with a sense of place, a field journal, and private viewings.',
      'FORMA — кураторская коллекция архитектурных домов на Бали: резиденции с чувством места, полевой журнал и частные просмотры.'],
    address: 'Ubud, Bali, Indonesia',
    colors: { background: '#F4EFE7', surface: '#FFFDFA', text: '#292923', primary: '#C75A38', accent: '#6E7C65', secondary: '#E8E1D6', muted: '#77756D' },
    form: {
      id: 'private-viewing', submit: ['Start a conversation', 'Начать разговор'],
      success: ['Thank you. A curator will be in touch.', 'Благодарим. Консультант свяжется с вами.'],
      fields: [name, ['contact', 'text', ['Contact', 'Контакт'], true, 160],
        ['area', 'text', ['Location', 'Где ищете'], false, 80], notes(['What matters', 'Что важно']),
        ['listing', 'text', ['Residence', 'Резиденция'], false, 200]],
    },
  },
  'sola-quarter': {
    name: 'SOLA',
    category: 'realestate',
    summary: ['New residential development: launch page, residences, floor plans with a payment calculator, neighborhood and presentation booking.',
      'Новый жилой квартал: старт продаж, резиденции, планировки с калькулятором платежа, район и запись на презентацию.'],
    title: ['SOLA — A new neighborhood on a new wave', 'SOLA — новый квартал на новой волне'],
    description: ['SOLA — a new residential neighborhood: floor plans and prices, an instalment calculator, the area around, and presentation bookings.',
      'SOLA — новый жилой квартал: планировки и цены, калькулятор рассрочки, жизнь вокруг и запись на презентацию проекта.'],
    address: 'Seminyak, Bali, Indonesia',
    colors: { background: '#F5F8FC', surface: '#FFFFFF', text: '#183447', primary: '#FF684D', accent: '#D5F46A', secondary: '#E7F1F3', muted: '#667A87' },
    form: {
      id: 'presentation-request', submit: ['Book a presentation', 'Записаться на презентацию'],
      success: ['Thank you! A sales manager will contact you and send the presentation.', 'Спасибо! Менеджер свяжется с вами и пришлёт презентацию.'],
      fields: [name, ['contact', 'text', ['Phone or email', 'Телефон или email'], true, 160],
        ['interest', 'text', ['Interested in', 'Что интересно'], false, 80], ['time', 'text', ['Preferred time', 'Удобное время'], false, 40],
        notes(['Question', 'Вопрос менеджеру']), ['listing', 'text', ['Residence', 'Резиденция'], false, 200],
        ['estimate', 'text', ['Payment estimate', 'Расчёт платежа'], false, 120]],
    },
  },
  'solstice-pulse': {
    name: 'SOLSTICE // PULSE',
    category: 'events',
    summary: ['Music festival: lineup with sound previews, a schedule that flags clashing sets, a grounds map with a golden-hour mode, a wristband designer with pass requests, and a newsletter.',
      'Музыкальный фестиваль: лайн-ап с превью звука, программа с поиском накладок, карта площадки с режимом «Золотой час», конструктор браслета с заявкой на билеты и подписка.'],
    title: ['SOLSTICE PULSE — Festival of Sound, Light & Kinetic Art', 'SOLSTICE PULSE — фестиваль звука, света и кинетического искусства'],
    description: ['Solstice Pulse 2026 — a multi-sensory festival of sound, light and kinetic art. 21–24 June, Lisbon, Portugal.',
      'Solstice Pulse 2026 — мультисенсорный фестиваль звука, света и кинетического искусства. 21–24 июня, Лиссабон, Португалия.'],
    address: 'Lisbon, Portugal',
    colors: { background: '#FAF8F3', surface: '#FFFFFF', text: '#19142A', primary: '#FF5E3A', accent: '#00E5B0', secondary: '#8A4FFF', muted: '#5E5872' },
    form: {
      id: 'pass-request', submit: ['Request passes', 'Заказать билеты'],
      success: ['Request received. We’ll email payment details and your pass.', 'Заявка принята. Пришлём на почту реквизиты для оплаты и пропуск.'],
      // One form for both requests on the page: passes (with the order) and the newsletter (request = Newsletter).
      fields: [['contact', 'email', ['Email', 'Email'], true, 160], ['request', 'text', ['Request', 'Запрос'], false, 40],
        ['pass', 'text', ['Pass type', 'Тип билета'], false, 40], ['quantity', 'text', ['Quantity', 'Количество'], false, 4],
        ['total', 'text', ['Order total', 'Сумма заказа'], false, 20], ['wristband', 'text', ['Wristband', 'Браслет'], false, 80]],
    },
  },
  'vela-nila': {
    name: 'VELA // NILA',
    category: 'ecommerce',
    summary: ['Botanical skincare shop: a home page with a texture-reveal showcase, a four-product catalogue, product pages with pairings and ingredients, a brand story with ritual scenarios and FAQ, legal pages, and a cart drawer that sends order requests.',
      'Магазин ботанической косметики: главная с витриной текстур, каталог из четырёх средств, карточки товаров с сочетаниями и составом, история бренда со сценариями ухода и FAQ, правовые страницы и корзина с заявкой на заказ.'],
    title: ['VELA // NILA — Honest Minimalism Skincare', 'VELA // NILA — уход в духе честного минимализма'],
    description: ['VELA // NILA — botanical body care with Moroccan Blue Nila: four essentials, product pages, a cart and order requests.',
      'VELA // NILA — ботанический уход за телом с марокканской пудрой Blue Nila: четыре средства, карточки товаров, корзина и заявка на заказ.'],
    address: 'Morocco',
    colors: { background: '#FFFFFF', surface: '#F2F2F2', text: '#000000', primary: '#243DBE', accent: '#668AFF', secondary: '#BFC9FF', muted: '#5C5C5C' },
    // The package ships its photos as JPEGs referenced from manifest.json; they keep their names (cover = hero).
    photos: { ext: 'jpg', cover: 'hero-silk-skin' },
    form: {
      id: 'order-request', submit: ['Proceed to checkout', 'Перейти к оформлению'],
      success: ['Thank you — we’ll confirm your order by email.', 'Спасибо — подтвердим заказ по email.'],
      // The cart drawer sends the basket: items with quantities and the total.
      fields: [['contact', 'email', ['Email', 'Email'], true, 160], ['order', 'textarea', ['Order', 'Заказ'], true, 2000],
        ['total', 'text', ['Order total', 'Сумма заказа'], true, 20]],
    },
  },
  'mono-volt': {
    name: 'MONO // VOLT',
    category: 'agency',
    summary: ['Brand and motion studio: showreel hero, case studies, services, journal, light and dark themes and a five-step brief.',
      'Студия брендинга и моушн-дизайна: шоурил, кейсы, услуги, журнал, светлая и тёмная тема, бриф из пяти шагов.'],
    title: ['MONO // VOLT — Brand & Motion Studio', 'MONO // VOLT — студия брендинга и моушн-дизайна'],
    description: ['MONO // VOLT — independent brand, motion and digital flagship studio: case studies, services and a five-step project brief.',
      'MONO // VOLT — независимая студия брендинга, моушн-дизайна и digital-флагманов: кейсы, услуги и бриф проекта из пяти шагов.'],
    address: 'Paris',
    colors: { background: '#F5F3EE', surface: '#FFFFFF', text: '#0E0E0E', primary: '#FF331F', accent: '#FF331F', secondary: '#0A0A0A', muted: '#5C5C5C' },
    // Photos from the package, re-encoded to WebP 1920×1080 with their names kept (cover = showreel).
    photos: { ext: 'webp', cover: 'showreel-vibrant' },
    form: {
      id: 'brief-request', submit: ['Send brief', 'Отправить бриф'],
      success: ['Brief received! Our directors will reply within 24h.', 'Бриф получен! Ответим в течение 24 часов.'],
      // The five-step brief: one answer per step, the email last.
      fields: [name, ['brand', 'text', ['Brand or product', 'Бренд или продукт'], true, 160], ['goal', 'text', ['Launch goal', 'Цель запуска'], true, 300],
        ['timeline', 'text', ['Timeline', 'Сроки'], true, 100], ['contact', 'email', ['Email', 'Email'], true, 160]],
    },
  },
  'azulejo-mar': {
    name: 'AZULEJO MAR',
    category: 'horeca',
    summary: ['A bright Mediterranean template with living azulejo tiles, table booking on a floor plan, a catch-of-the-day calculator, a wine quiz, a bill planner and gift cards.',
      'Светлый средиземноморский шаблон с живой плиткой азулежу, бронью столов на плане зала, калькулятором улова дня, винным квизом, планировщиком счёта и подарочными сертификатами.'],
    title: ['AZULEJO MAR — Lisbon Seafood Restaurant', 'AZULEJO MAR — морская кухня Лиссабона'],
    description: ['AZULEJO MAR — Lisbon seafood on crushed ice and live coals: catch of the day, table booking on the floor plan, wine list and gift cards.',
      'AZULEJO MAR — морская кухня Лиссабона на колотом льду и живых углях: улов дня, бронь стола по плану зала, винная карта и подарочные сертификаты.'],
    address: 'Lisbon, Portugal',
    colors: { background: '#F7F8FB', surface: '#FFFFFF', text: '#0D1838', primary: '#1B3FA0', accent: '#F3C82B', secondary: '#DCE4F2', muted: '#4A5677' },
    // Photos from the package, WebP 1600 px with their names kept (cover = hero).
    photos: { ext: 'webp', cover: 'hero' },
    form: {
      id: 'table-booking', submit: ['Confirm booking', 'Подтвердить бронь'],
      success: ['Your table is booked — see you soon!', 'Стол забронирован — ждём вас!'],
      // One contract for the three forms: table booking, gift card and newsletter (`request` says which).
      fields: [['name', 'text', ['Name', 'Имя'], false, 100], ['contact', 'text', ['Phone or email', 'Телефон или email'], true, 160],
        ['request', 'text', ['Request', 'Запрос'], false, 60], ['date', 'text', ['Date', 'Дата'], false, 60], ['time', 'text', ['Time', 'Время'], false, 10],
        ['guests', 'text', ['Guests', 'Гости'], false, 4], ['table', 'text', ['Table', 'Стол'], false, 10], ['details', 'textarea', ['Details', 'Подробности'], false, 1000]],
    },
  },
  koji: {
    name: 'KOJI',
    category: 'horeca',
    summary: ['A late-night template with a noren curtain intro, a ramen builder, a sake flavor map, counter seat booking, delivery with live tracking, karaoke and a stamp card.',
      'Ночной шаблон с занавесом-норэн, конструктором рамена, картой вкуса сакэ, бронью мест у стойки, доставкой с трекером, караоке и картой штампов.'],
    title: ['KOJI — Ramen, Grill & Sake Bar', 'KOJI — рамен, угли и сакэ'],
    description: ['KOJI — ramen, charcoal grill and sake until 3 am: build your bowl, book counter seats, order delivery or a karaoke room.',
      'KOJI — рамен, угли и сакэ до трёх ночи: соберите свой рамен, забронируйте места у стойки, закажите доставку или комнату караоке.'],
    address: 'Moscow',
    colors: { background: '#121014', surface: '#241F21', text: '#F2ECE1', primary: '#D7262E', accent: '#F2C14E', secondary: '#241F21', muted: '#A79E95' },
    // Photos from the package, WebP 1600 px with their names kept (cover = hero).
    photos: { ext: 'webp', cover: 'hero' },
    form: {
      id: 'koji-request', submit: ['Book seats', 'Забронировать'],
      success: ['Request received — see you at the counter!', 'Заявка принята — ждём вас у стойки!'],
      // One contract for seat booking, delivery and karaoke (`request` says which).
      fields: [['name', 'text', ['Name', 'Имя'], false, 100], ['contact', 'text', ['Phone', 'Телефон'], true, 160],
        ['request', 'text', ['Request', 'Запрос'], false, 60], ['date', 'text', ['Date', 'Дата'], false, 60], ['time', 'text', ['Time', 'Время'], false, 40],
        ['guests', 'text', ['Guests', 'Гости'], false, 4], ['seats', 'text', ['Seats', 'Места'], false, 60], ['address', 'text', ['Address', 'Адрес'], false, 300],
        ['order', 'textarea', ['Order', 'Заказ'], false, 2000], ['total', 'text', ['Total', 'Сумма'], false, 40]],
    },
  },
  'aurelia-medical': {
    name: 'AURELIA MEDICAL',
    category: 'medical',
    summary: ['An academic medical institute: a conditions A–Z finder, a specialist directory, a clinical trials explorer, an international patient desk and appointment booking.',
      'Медицинский институт: поиск заболеваний от А до Я, каталог врачей, клинические испытания, служба международных пациентов и запись на приём.'],
    title: ['Aurelia Medical Institute — Multidisciplinary Care', 'Аурелия Медикал — многопрофильный медицинский институт'],
    description: ['An international academic medical centre: multidisciplinary diagnostics, a conditions A–Z library, a specialist directory, clinical trials and care for patients from abroad.',
      'Международный академический медицинский центр: диагностика, справочник заболеваний от А до Я, каталог врачей, клинические испытания и приём иностранных пациентов.'],
    address: 'Zurich, Switzerland',
    colors: { background: '#FFFFFF', surface: '#F4F7FA', text: '#0B1B32', primary: '#0057B8', accent: '#0077E6', secondary: '#0A2240', muted: '#4A5A70' },
    // Photos from the package, WebP with their names kept (cover = hero).
    photos: { ext: 'webp', cover: 'hero' },
    form: {
      id: 'aurelia-medical-request', submit: ['Submit request', 'Отправить заявку'],
      success: ['Thank you. An Aurelia clinical coordinator will contact you within 1 business day.', 'Спасибо. Клинический координатор свяжется с вами в течение 1 рабочего дня.'],
      // One contract for the appointment, referral, giving and newsletter forms (`request` says which).
      fields: [['request', 'text', ['Request type', 'Тип заявки'], true, 120], ['name', 'text', ['Full name', 'Имя и фамилия'], false, 120],
        ['email', 'email', ['Email', 'Электронная почта'], true, 160], ['phone', 'text', ['Phone', 'Телефон'], false, 60],
        ['company', 'text', ['Clinic / organisation', 'Клиника / организация'], false, 140], ['campus', 'text', ['Preferred campus', 'Кампус'], false, 80],
        ['topics', 'text', ['Clinical area or fund', 'Направление или фонд'], false, 140], ['details', 'textarea', ['Clinical summary or notes', 'Комментарий или описание'], false, 1000]],
    },
  },
  arcline: {
    name: 'ARCLINE',
    category: 'b2b',
    summary: ['A copper wire and cable manufacturer: a filterable catalogue with spec tables, a wire configurator, the live copper price, engineering calculators and a quote request.',
      'Производитель медного провода и кабеля: каталог с фильтрами и таблицами спецификаций, конфигуратор провода, цена меди, инженерные калькуляторы и запрос котировки.'],
    title: ['ARCLINE — Copper Wire & Cable Manufacturer', 'ARCLINE — медный провод и кабель от производителя'],
    description: ['ARCLINE — copper wire and cable straight from the plant: a filterable catalogue, specifications, a configurator, the live copper price and a quote within 30 minutes.',
      'ARCLINE — медный провод и кабель от производителя: каталог с фильтрами, спецификации, конфигуратор, цена меди и котировка за 30 минут.'],
    address: 'Tver, Russia',
    colors: { background: '#EEF0EE', surface: '#FFFFFF', text: '#16191D', primary: '#D0743C', accent: '#D0743C', secondary: '#8B939B', muted: '#5E646B' },
    // Photos from the package, WebP with their names kept (cover = hero).
    photos: { ext: 'webp', cover: 'hero' },
    form: {
      id: 'quote-request', submit: ['Send request', 'Отправить запрос'],
      success: ['Request received — a manager will reply within 30 minutes.', 'Запрос принят — менеджер ответит в течение 30 минут.'],
      // One contract for the quote request and the two newsletter forms (`request` says which).
      fields: [['request', 'text', ['Request', 'Запрос'], false, 60], ['name', 'text', ['Name', 'Имя'], false, 100],
        ['company', 'text', ['Company', 'Компания'], false, 160], ['email', 'email', ['Email', 'Email'], true, 160], ['phone', 'text', ['Phone', 'Телефон'], false, 40],
        ['product', 'text', ['Product', 'Продукт'], false, 120], ['size', 'text', ['Size', 'Сечение'], false, 60], ['qty', 'text', ['Quantity, m', 'Количество, м'], false, 20],
        ['urgency', 'text', ['Needed by', 'Когда нужно'], false, 40], ['items', 'textarea', ['Quote list', 'Список запроса'], false, 2000],
        ['file', 'text', ['Attached file (name only)', 'Прикреплённый файл (только имя)'], false, 200], ['topics', 'text', ['Topics', 'Темы'], false, 300],
        ['details', 'textarea', ['Comments', 'Комментарий'], false, 2000]],
    },
  },
} satisfies Record<string, EstateSpec>;

export type EstateId = keyof typeof ESTATES;
export const ESTATE_IDS = Object.keys(ESTATES) as EstateId[];
