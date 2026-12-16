import type { KitHints } from './kit';

/** Names and rules for the panel of the kit templates (English first, Russian second). */
const ALL: [string, string] = ['On every page', 'На всех страницах'];
const MESSAGES: [string, string] = ['Messages and requests', 'Сообщения и заявки'];

export const KIT_HINTS: Record<string, KitHints> = {
  'azulejo-mar': {
    title: ['azulejo', 'mar'],
    photos: {
      hero: ['Cover', 'Обложка'], catch: ['Catch of the day', 'Улов дня'], chef: ['Chef', 'Шеф'], event: ['Events', 'События'], nata: ['Pastel de nata', 'Паштел-де-ната'],
      octopus: ['Octopus', 'Осьминог'], oysters: ['Oysters', 'Устрицы'], sardines: ['Sardines', 'Сардины'], terrace: ['Terrace', 'Терраса'], wine: ['Wine', 'Вино'],
    },
    pages: {
      all: ALL, messages: MESSAGES, home: ['Home', 'Главная'], menu: ['Menu', 'Меню'], catch: ['Catch of the day', 'Улов дня'], wine: ['Wine', 'Вино'],
      events: ['Events', 'События'], story: ['Our story', 'История'], gallery: ['Gallery', 'Галерея'], reserve: ['Book a table', 'Бронь стола'],
      gift: ['Gift cards', 'Сертификаты'], faq: ['FAQ', 'Вопросы'], contacts: ['Contact', 'Контакты'],
    },
    groups: {
      brand: ['Restaurant', 'Ресторан'], contacts: ['Contacts and opening hours', 'Контакты и часы работы'], categories: ['Menu sections', 'Разделы меню'],
      menu: ['Menu', 'Меню'], catch: ['Catch of the day', 'Улов дня'], cookStyles: ['Ways to cook the catch', 'Способы приготовления улова'],
      wines: ['Wine list', 'Винная карта'], events: ['Events', 'События'], timeline: ['Story by year', 'История по годам'], gallery: ['Gallery', 'Галерея'],
      faq: ['Questions and answers', 'Вопросы и ответы'], tables: ['Tables on the floor plan', 'Столы на плане зала'],
    },
    colors: [
      { var: '--cobalt', label: ['Main colour', 'Основной цвет'], on: '--white', ratio: 4.5 },
      { var: '--cobalt-deep', label: ['Main colour, dark', 'Основной, тёмный'], on: '--white', ratio: 4.5 },
      { var: '--lemon', label: ['Accent', 'Акцент'] },
      { var: '--white', label: ['Page background', 'Фон страницы'] },
      { var: '--mist', label: ['Soft background', 'Мягкий фон блоков'] },
      { var: '--ink', label: ['Text', 'Текст'], on: '--white', ratio: 4.5 },
      { var: '--muted', label: ['Secondary text', 'Второстепенный текст'], on: '--white', ratio: 4.5 },
    ],
    themeMap: { primary: '--cobalt', accent: '--lemon', background: '--white', surface: '--mist', text: '--ink', muted: '--muted' },
    fixed: ['contacts.hours', 'tables', 'categories'],
    locked: ['*.id', 'tables.*.x', 'tables.*.y', 'categories.0', 'contacts.hours.*.day', 'brand.short'],
    refs: { 'menu.*.cat': 'categories', 'wines.*.pair.*': 'categories' },
    codes: {
      veg: ['Vegetarian', 'Вегетарианское'], gf: ['Gluten-free', 'Без глютена'], spicy: ['Spicy', 'Острое'],
      white: ['White', 'Белое'], red: ['Red', 'Красное'], rose: ['Rosé', 'Розовое'], sparkling: ['Sparkling', 'Игристое'], fortified: ['Fortified', 'Креплёное'],
      hall: ['Dining room', 'Зал'], terrace: ['Terrace', 'Терраса'], bar: ['Oyster bar', 'Устричный бар'],
    },
  },
  koji: {
    title: ['ko', 'ji'],
    photos: {
      hero: ['Cover', 'Обложка'], chef: ['Chef', 'Шеф'], entrance: ['Entrance', 'Вход'], gyoza: ['Gyoza', 'Гёдза'], highball: ['Highball', 'Хайбол'],
      mochi: ['Mochi', 'Моти'], ramen: ['Ramen', 'Рамен'], room: ['Karaoke room', 'Комната караоке'], sake: ['Sake', 'Сакэ'], yakitori: ['Yakitori', 'Якитори'],
    },
    pages: {
      all: ALL, messages: MESSAGES, home: ['Home', 'Главная'], menu: ['Menu', 'Меню'], ramen: ['Ramen builder', 'Собрать рамен'], sake: ['Sake', 'Сакэ'],
      reserve: ['Counter seats', 'Места у стойки'], delivery: ['Delivery', 'Доставка'], karaoke: ['Karaoke', 'Караоке'], nights: ['Nights', 'Ночи'],
      loyalty: ['Stamp card', 'Карта штампов'], gallery: ['Gallery', 'Галерея'], about: ['About', 'О нас'], contacts: ['Contact', 'Контакты'],
    },
    groups: {
      brand: ['Bar', 'Бар'], contacts: ['Contacts and opening hours', 'Контакты и часы работы'], categories: ['Menu sections', 'Разделы меню'],
      menu: ['Menu', 'Меню'], ramen: ['Ramen builder', 'Конструктор рамена'], sake: ['Sake list', 'Карта сакэ'], delivery: ['Delivery', 'Доставка'],
      karaoke: ['Karaoke rooms', 'Комнаты караоке'], karaokePacks: ['Karaoke packages', 'Пакеты караоке'], nights: ['Nights of the week', 'Ночи недели'],
      team: ['Team', 'Команда'], gallery: ['Gallery', 'Галерея'], loyalty: ['Stamp card', 'Карта штампов'], seats: ['Counter and booths', 'Стойка и кабинки'],
    },
    colors: [
      { var: '--red', label: ['Main colour', 'Основной цвет'], on: '--ink', ratio: 3 },
      { var: '--yuzu', label: ['Accent', 'Акцент'], on: '--ink', ratio: 3 },
      { var: '--ink', label: ['Page background', 'Фон страницы'] },
      { var: '--smoke', label: ['Cards', 'Карточки'] },
      { var: '--paper', label: ['Text', 'Текст'], on: '--ink', ratio: 4.5 },
      { var: '--dim', label: ['Secondary text', 'Второстепенный текст'], on: '--ink', ratio: 4.5 },
    ],
    themeMap: { primary: '--red', accent: '--yuzu', background: '--ink', surface: '--smoke', text: '--paper', muted: '--dim' },
    fixed: ['contacts.hours', 'seats.booths', 'categories', 'loyalty.levels', 'nights'],
    locked: ['*.id', 'categories.0', 'contacts.hours.*.day', 'nights.*.day', 'delivery.promo', 'brand.kanji'],
    refs: { 'menu.*.cat': 'categories' },
    codes: {},
  },
  arcline: {
    domBridge: true,
    photos: {
      hero: ['Cover', 'Обложка'], industrial: ['Industrial', 'Производство'], lab: ['Laboratory', 'Лаборатория'],
      pipeline: ['Pipeline', 'Линия'], solar: ['Solar cable', 'Солнечный кабель'], spools: ['Spools', 'Катушки'],
      strands: ['Copper strands', 'Медные жилы'], team: ['Engineering team', 'Команда инженеров'],
      utility: ['Utility grid', 'Энергосети'], warehouse: ['Warehouse', 'Склад'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], products: ['Catalogue', 'Каталог'], industries: ['Industries', 'Отрасли'],
      custom: ['Made to order', 'Под заказ'], copper: ['Copper price', 'Цена меди'], tools: ['Calculators', 'Калькуляторы'],
      quote: ['Get a quote', 'Котировка'], insights: ['Insights', 'Аналитика'], news: ['News', 'Новости'],
      about: ['About', 'О заводе'], careers: ['Careers', 'Карьера'], faq: ['FAQ', 'Вопросы'], contacts: ['Contacts', 'Контакты'],
    },
    groups: {},
    colors: [
      { var: '--copper', label: ['Main colour (copper)', 'Основной цвет (медь)'], on: '--paper', ratio: 3 },
      { var: '--fog', label: ['Page background', 'Фон страницы'] },
      { var: '--paper', label: ['Cards & surface', 'Карточки и поверхности'] },
      { var: '--graphite', label: ['Text', 'Текст'], on: '--fog', ratio: 4.5 },
      { var: '--steel', label: ['Secondary text', 'Второстепенный текст'], on: '--fog', ratio: 3 },
    ],
    themeMap: { primary: '--copper', accent: '--copper', background: '--fog', surface: '--paper', text: '--graphite', muted: '--steel' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  'aurelia-medical': {
    domBridge: true,
    photos: {
      hero: ['Cover', 'Обложка'], 'campus-zurich': ['Zurich campus', 'Кампус в Цюрихе'], 'care-team': ['Care team', 'Команда врачей'],
      diagnostics: ['Diagnostics', 'Диагностика'], 'global-desk': ['International desk', 'Международный отдел'],
      'research-lab': ['Research lab', 'Исследовательская лаборатория'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], conditions: ['Conditions', 'Заболевания'], specialists: ['Specialists', 'Врачи'],
      research: ['Research', 'Исследования'], locations: ['Campuses', 'Кампусы'], appointment: ['Appointment', 'Запись'],
    },
    groups: {},
    colors: [
      { var: '--primary', label: ['Main colour', 'Основной цвет'], on: '--bg', ratio: 4.5 },
      { var: '--accent', label: ['Accent', 'Акцент'], on: '--bg', ratio: 3 },
      { var: '--bg', label: ['Page background', 'Фон страницы'] },
      { var: '--surface-alt', label: ['Soft background', 'Мягкий фон блоков'] },
      { var: '--ink', label: ['Text', 'Текст'], on: '--bg', ratio: 4.5 },
      { var: '--muted', label: ['Secondary text', 'Второстепенный текст'], on: '--bg', ratio: 4.5 },
      { var: '--dark-bg', label: ['Dark sections', 'Тёмные секции'] },
    ],
    themeMap: { primary: '--primary', accent: '--accent', background: '--bg', surface: '--surface-alt', text: '--ink', muted: '--muted', secondary: '--dark-bg' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  'mono-volt': {
    domBridge: true,
    photos: {
      'showreel-vibrant': ['Showreel cover', 'Обложка шоурила'], 'sky-leap': ['Campaign visual', 'Кампания'],
      'case-branding': ['Branding case', 'Кейс брендинга'], 'agency-rooftop': ['Studio rooftop', 'Студия'],
      'studio-motion': ['Motion studio', 'Моушн-студия'], 'interview-duo': ['Team portrait', 'Портрет команды'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], 'view-projects': ['Projects', 'Проекты'], 'view-studio': ['Studio', 'Студия'],
      'view-services': ['Services', 'Услуги'], 'view-journal': ['Journal', 'Журнал'], 'view-brief': ['Brief', 'Бриф'],
      'view-contact': ['Contact', 'Контакты'],
    },
    groups: {},
    colors: [
      { var: '--accent-volt', label: ['Accent colour', 'Акцентный цвет'], on: '--bg-canvas', ratio: 3 },
      { var: '--bg-canvas', label: ['Page background', 'Фон страницы'] },
      { var: '--bg-surface', label: ['Cards', 'Карточки'] },
      { var: '--ink-primary', label: ['Text', 'Текст'], on: '--bg-canvas', ratio: 4.5 },
      { var: '--ink-muted', label: ['Secondary text', 'Второстепенный текст'], on: '--bg-canvas', ratio: 4.5 },
    ],
    themeMap: { primary: '--accent-volt', accent: '--accent-volt', background: '--bg-canvas', surface: '--bg-surface', text: '--ink-primary', muted: '--ink-muted' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  'vela-nila': {
    domBridge: true,
    photoExt: 'jpg',
    photos: {
      'hero-silk-skin': ['Cover', 'Обложка'], 'product-cream-jar': ['Cream jar', 'Баночка крема'],
      'texture-blue-nila': ['Blue Nila texture', 'Текстура Blue Nila'], 'story-morocco-mask': ['Brand story', 'История бренда'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], 'view-shop': ['Shop', 'Каталог'],
      'view-story': ['Story', 'История'], 'view-legal': ['Legal', 'Правовая информация'],
    },
    groups: {},
    colors: [
      { var: '--persian', label: ['Main colour', 'Основной цвет'], on: '--white', ratio: 4.5 },
      { var: '--cornflower', label: ['Accent', 'Акцент'] },
      { var: '--lavender', label: ['Soft accent', 'Мягкий акцент'] },
      { var: '--white', label: ['Page background', 'Фон страницы'] },
      { var: '--grey', label: ['Cards & surface', 'Карточки и поверхности'] },
      { var: '--black', label: ['Text', 'Текст'], on: '--white', ratio: 4.5 },
    ],
    themeMap: { primary: '--persian', accent: '--cornflower', secondary: '--lavender', background: '--white', surface: '--grey', text: '--black' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  urbankey: {
    domBridge: true,
    photos: {
      cover: ['Cover', 'Обложка'], listing1: ['Listing 1', 'Объект 1'], listing2: ['Listing 2', 'Объект 2'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], listings: ['Listings', 'Каталог'], detail: ['Property page', 'Карточка объекта'], story: ['Our story', 'О нас'], favorites: ['Saved', 'Избранное'], contact: ['Contact', 'Контакты'],
    },
    groups: {},
    colors: [
      { var: '--blue', label: ['Main colour', 'Основной цвет'], on: '--paper', ratio: 3 },
      { var: '--lime', label: ['Accent', 'Акцент'] },
      { var: '--paper', label: ['Page background', 'Фон страницы'] },
      { var: '--white', label: ['Cards & surface', 'Карточки и поверхности'] },
      { var: '--soft', label: ['Soft background', 'Мягкий фон блоков'] },
      { var: '--ink', label: ['Text', 'Текст'], on: '--paper', ratio: 4.5 },
      { var: '--gray', label: ['Secondary text', 'Второстепенный текст'], on: '--paper', ratio: 4.5 },
    ],
    themeMap: { primary: '--blue', accent: '--lime', secondary: '--soft', background: '--paper', surface: '--white', text: '--ink', muted: '--gray' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  'forma-homes': {
    domBridge: true,
    photos: {
      cover: ['Cover', 'Обложка'], listing1: ['Listing 1', 'Объект 1'], listing2: ['Listing 2', 'Объект 2'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], homes: ['Residences', 'Резиденции'], 'home-detail': ['Residence page', 'Страница резиденции'], story: ['Our story', 'О нас'], journal: ['Field journal', 'Журнал'], contact: ['Contact', 'Контакты'],
    },
    groups: {},
    colors: [
      { var: '--terra', label: ['Main colour', 'Основной цвет'], on: '--paper', ratio: 3 },
      { var: '--sage', label: ['Accent', 'Акцент'] },
      { var: '--paper', label: ['Page background', 'Фон страницы'] },
      { var: '--white', label: ['Cards & surface', 'Карточки и поверхности'] },
      { var: '--soft', label: ['Soft background', 'Мягкий фон блоков'] },
      { var: '--ink', label: ['Text', 'Текст'], on: '--paper', ratio: 4.5 },
      { var: '--muted', label: ['Secondary text', 'Второстепенный текст'], on: '--paper', ratio: 4.5 },
    ],
    themeMap: { primary: '--terra', accent: '--sage', secondary: '--soft', background: '--paper', surface: '--white', text: '--ink', muted: '--muted' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  'sola-quarter': {
    domBridge: true,
    photos: {
      cover: ['Cover', 'Обложка'], listing1: ['Listing 1', 'Объект 1'], listing2: ['Listing 2', 'Объект 2'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], residences: ['Residences', 'Квартиры'], plans: ['Floor plans', 'Планировки'], unit: ['Unit page', 'Страница квартиры'], neighborhood: ['Neighborhood', 'Район'], contact: ['Contact', 'Контакты'],
    },
    groups: {},
    colors: [
      { var: '--coral', label: ['Main colour', 'Основной цвет'], on: '--paper', ratio: 3 },
      { var: '--sky', label: ['Accent, sky', 'Акцент, небо'] },
      { var: '--lime', label: ['Accent, lime', 'Акцент, лайм'] },
      { var: '--paper', label: ['Page background', 'Фон страницы'] },
      { var: '--white', label: ['Cards & surface', 'Карточки и поверхности'] },
      { var: '--soft', label: ['Soft background', 'Мягкий фон блоков'] },
      { var: '--ink', label: ['Text', 'Текст'], on: '--paper', ratio: 4.5 },
      { var: '--muted', label: ['Secondary text', 'Второстепенный текст'], on: '--paper', ratio: 4.5 },
    ],
    themeMap: { primary: '--coral', accent: '--lime', secondary: '--soft', background: '--paper', surface: '--white', text: '--ink', muted: '--muted' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
  'solstice-pulse': {
    domBridge: true,
    photos: {
      cover: ['Cover', 'Обложка'], dome: ['Main stage', 'Главная сцена'], 'artist-1': ['Artist 1', 'Артист 1'], 'artist-2': ['Artist 2', 'Артист 2'], 'artist-3': ['Artist 3', 'Артист 3'], 'artist-4': ['Artist 4', 'Артист 4'],
    },
    pages: {
      all: ALL, home: ['Home', 'Главная'], lineup: ['Lineup', 'Лайн-ап'], schedule: ['Schedule', 'Программа'], map: ['Map', 'Карта'], passes: ['Passes', 'Билеты'],
    },
    groups: {},
    colors: [
      { var: '--accent-tangerine', label: ['Main colour', 'Основной цвет'], on: '--bg-canvas', ratio: 3 },
      { var: '--accent-lilac', label: ['Accent, lilac', 'Акцент, сирень'] },
      { var: '--accent-mint', label: ['Accent, mint', 'Акцент, мята'] },
      { var: '--bg-canvas', label: ['Page background', 'Фон страницы'] },
      { var: '--bg-surface-solid', label: ['Cards & surface', 'Карточки и поверхности'] },
      { var: '--text-ink', label: ['Text', 'Текст'], on: '--bg-canvas', ratio: 4.5 },
      { var: '--text-muted', label: ['Secondary text', 'Второстепенный текст'], on: '--bg-canvas', ratio: 4.5 },
    ],
    themeMap: { primary: '--accent-tangerine', accent: '--accent-mint', secondary: '--accent-lilac', background: '--bg-canvas', surface: '--bg-surface-solid', text: '--text-ink', muted: '--text-muted' },
    fixed: [], locked: [], refs: {}, codes: {},
  },
};
