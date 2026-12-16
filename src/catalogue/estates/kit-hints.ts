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
};
