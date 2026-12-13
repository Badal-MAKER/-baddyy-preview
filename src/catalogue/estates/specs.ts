// Catalogue facts of the single-file templates (real estate, plus the SOLSTICE // PULSE festival in Events):
// English first, Russian second in every pair.
type Pair = readonly [string, string];
type Field = readonly [name: string, type: 'text' | 'textarea' | 'email', label: Pair, required: boolean, maxLength: number];

export interface EstateSpec {
  name: string;
  category: 'realestate' | 'events';
  summary: Pair;
  title: Pair;
  description: Pair;
  address: string;
  colors: Record<'background' | 'surface' | 'text' | 'primary' | 'accent' | 'secondary' | 'muted', string>;
  form: { id: string; submit: Pair; success: Pair; fields: readonly Field[] };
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
} satisfies Record<string, EstateSpec>;

export type EstateId = keyof typeof ESTATES;
export const ESTATE_IDS = Object.keys(ESTATES) as EstateId[];
