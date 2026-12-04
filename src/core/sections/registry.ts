/**
 * Section registry: inspector field descriptors, variants, defaults and Design Guardrails limits.
 * Templates and the UI only create sections through `createSection()`, so every section is
 * compatible with every template.
 */
import { uid } from '../ids';
import { withDemo } from '../demo';
import type { LText, Section, SectionType } from '../schema';

export type FieldKind = 'text' | 'textarea' | 'image' | 'link' | 'list' | 'select' | 'number' | 'boolean' | 'icon' | 'collection' | 'form' | 'blocks';

export interface FieldDef {
  key: string;
  label: { ru: string; en: string };
  kind: FieldKind;
  /** Max characters (Guardrails) for text fields. */
  max?: number;
  options?: string[];
  item?: FieldDef[];
  maxItems?: number;
  /** Shown only in Pro mode. */
  pro?: boolean;
}

export interface SectionMeta {
  type: SectionType;
  label: { ru: string; en: string };
  category: 'structure' | 'intro' | 'content' | 'data' | 'conversion';
  variants: string[];
  fields: FieldDef[];
  /** Allowed column counts (desktop). */
  columns: [number, number];
  /** At most one per page (header, hero, footer). */
  single?: boolean;
  position?: 'first' | 'last';
  defaults: (L: (en: string, ru?: string) => LText) => Pick<Section, 'props'> & Partial<Pick<Section, 'variant' | 'style'>>;
}

const f = (key: string, ru: string, en: string, kind: FieldKind, extra: Partial<FieldDef> = {}): FieldDef => ({ key, label: { ru, en }, kind, ...extra });
const linkF = (key: string, ru: string, en: string) => f(key, ru, en, 'link');
const HEAD = f('heading', 'Заголовок', 'Heading', 'text', { max: 90 });
const INTRO = f('intro', 'Вступление', 'Intro', 'textarea', { max: 280 });
const EYEBROW = f('eyebrow', 'Надзаголовок', 'Eyebrow', 'text', { max: 40 });
const ICON_NAMES = ['spark', 'shield', 'globe', 'truck', 'chart', 'bolt', 'leaf', 'clock', 'users', 'star', 'check', 'heart', 'home', 'cpu', 'box', 'phone', 'mail', 'pin', 'code', 'lock', 'ship', 'factory', 'medical', 'utensils', 'key', 'cart'];
/** Built-in art is always 1600×1000 (portraits 400×400) so declared and intrinsic ratios match (CLS). */
const IMG = (n: number, alt?: LText) => ({ src: `/assets/img/wb-abstract-${n}.svg`, alt: alt ?? {}, width: 1600, height: 1000 });

export const SECTIONS: Record<SectionType, SectionMeta> = {
  header: {
    type: 'header', label: { ru: 'Шапка', en: 'Header' }, category: 'structure', variants: ['default', 'centered', 'floating'], columns: [1, 1], single: true, position: 'first',
    fields: [f('logoText', 'Название', 'Brand name', 'text', { max: 40 }), f('logo', 'Логотип', 'Logo', 'image', { pro: true }), f('phone', 'Телефон в шапке (пусто — скрыт)', 'Phone in header (empty = hidden)', 'text', { max: 30 }), linkF('cta', 'Кнопка', 'Button'), f('ctaStyle', 'Стиль кнопки', 'Button style', 'select', { options: ['solid', 'outline'] })],
    defaults: (L) => ({ props: { logoText: L('Brand', 'Бренд'), cta: { label: L('Contact us', 'Связаться'), href: '/contact' } }, style: { background: 'background', paddingY: 'none', columns: 1, align: 'left' } }),
  },
  hero: {
    type: 'hero', label: { ru: 'Первый экран', en: 'Hero' }, category: 'intro', variants: ['split', 'centered', 'image-bg', 'editorial', 'tabs', 'photo-panel'], columns: [1, 1], single: true,
    fields: [EYEBROW, f('heading', 'Главный заголовок (H1)', 'Main heading (H1)', 'text', { max: 80 }), f('subheading', 'Подзаголовок', 'Subheading', 'textarea', { max: 220 }), linkF('primaryCta', 'Основная кнопка', 'Primary button'), linkF('secondaryCta', 'Вторая кнопка', 'Secondary button'), f('image', 'Изображение', 'Image', 'image'),
      // Variant "tabs": up to four tabs, each switching the photo, description, link and photo annotations.
      f('tabs', 'Вкладки (вариант «tabs»)', 'Tabs (variant “tabs”)', 'list', { maxItems: 4, item: [f('label', 'Вкладка', 'Tab', 'text', { max: 30 }), f('title', 'Заголовок', 'Title', 'text', { max: 80 }), f('text', 'Описание', 'Description', 'textarea', { max: 280 }), f('image', 'Фото', 'Photo', 'image'), linkF('link', 'Ссылка', 'Link'), f('notes', 'Аннотации на фото', 'Photo annotations', 'list', { maxItems: 4, item: [f('label', 'Подпись', 'Label', 'text', { max: 30 }), f('value', 'Значение', 'Value', 'text', { max: 40 })] })] })],
    defaults: (L) => ({
      variant: 'split',
      props: {
        eyebrow: L('Welcome', 'Добро пожаловать'),
        heading: L('A clear promise in one strong sentence', 'Чёткое обещание в одном сильном предложении'),
        subheading: L('Explain who you help and what changes for them — in two short lines.', 'Объясните, кому вы помогаете и что для них изменится, — в двух коротких строках.'),
        primaryCta: { label: L('Get started', 'Начать'), href: '#contact' },
        secondaryCta: { label: L('Learn more', 'Подробнее'), href: '/about' },
        image: { ...IMG(1, L('Abstract illustration', 'Абстрактная иллюстрация')), priority: true },
      },
    }),
  },
  logos: {
    type: 'logos', label: { ru: 'Логотипы клиентов', en: 'Logo cloud' }, category: 'content', variants: ['default', 'grid', 'inline'], columns: [1, 1],
    fields: [f('heading', 'Подпись', 'Caption', 'text', { max: 60 }), f('items', 'Логотипы', 'Logos', 'list', { maxItems: 12, item: [f('name', 'Название', 'Name', 'text', { max: 30 }), f('image', 'Логотип', 'Logo', 'image')] })],
    defaults: (L) => ({ props: { heading: L('Trusted by', 'Нам доверяют'), items: ['Aurelsen', 'Quillon Freight', 'Tessaly Bank', 'Orvane Labs', 'Brisk & Lowe'].map((n) => ({ name: L(n, n) })) }, style: { background: 'background', paddingY: 'sm', columns: 1, align: 'center' } }),
  },
  features: {
    type: 'features', label: { ru: 'Преимущества', en: 'Features' }, category: 'content', variants: ['cards', 'list', 'bento'], columns: [1, 4],
    fields: [EYEBROW, HEAD, INTRO, f('items', 'Пункты', 'Items', 'list', { maxItems: 12, item: [f('icon', 'Иконка', 'Icon', 'icon', { options: ICON_NAMES }), f('title', 'Заголовок', 'Title', 'text', { max: 60 }), f('text', 'Текст', 'Text', 'textarea', { max: 220 })] })],
    defaults: (L) => ({
      props: {
        heading: L('Why choose us', 'Почему мы'),
        intro: L('Three reasons customers stay with us.', 'Три причины, по которым клиенты остаются с нами.'),
        items: [
          { icon: 'shield', title: L('Reliable', 'Надёжно'), text: L('Proven processes and clear responsibility at every step.', 'Отлаженные процессы и понятная ответственность на каждом шаге.') },
          { icon: 'bolt', title: L('Fast', 'Быстро'), text: L('Quick answers and short lead times.', 'Быстрые ответы и короткие сроки.') },
          { icon: 'users', title: L('Personal', 'Лично'), text: L('A dedicated manager who knows your business.', 'Персональный менеджер, который знает ваш бизнес.') },
        ],
      },
    }),
  },
  stats: {
    type: 'stats', label: { ru: 'Цифры', en: 'Stats' }, category: 'content', variants: ['default', 'cards', 'band'], columns: [2, 4],
    fields: [HEAD, INTRO, f('items', 'Показатели', 'Figures', 'list', { maxItems: 8, item: [f('value', 'Значение', 'Value', 'text', { max: 12 }), f('label', 'Подпись', 'Label', 'text', { max: 60 })] })],
    defaults: (L) => ({ props: { items: [{ value: L('10+', '10+'), label: L('years of experience', 'лет опыта') }, { value: L('500', '500'), label: L('projects delivered', 'реализованных проектов') }, { value: L('24/7', '24/7'), label: L('support', 'поддержка') }, { value: L('98%', '98%'), label: L('repeat clients', 'повторных клиентов') }] }, style: { background: 'surface', paddingY: 'md', columns: 4, align: 'left' } }),
  },
  about: {
    type: 'about', label: { ru: 'О компании', en: 'About' }, category: 'content', variants: ['image-right', 'image-left', 'editorial'], columns: [1, 1],
    fields: [EYEBROW, HEAD, f('body', 'Текст (абзацы через пустую строку)', 'Body (blank line = new paragraph)', 'textarea', { max: 2400 }), f('image', 'Изображение', 'Image', 'image'), linkF('cta', 'Кнопка', 'Button')],
    defaults: (L) => ({ variant: 'image-right', props: { eyebrow: L('About us', 'О нас'), heading: L('Our story', 'Наша история'), body: L('Tell your story in two or three short paragraphs.\n\nFocus on facts: who you are, where you work and what you are proud of.', 'Расскажите свою историю в двух-трёх коротких абзацах.\n\nОпирайтесь на факты: кто вы, где работаете и чем гордитесь.'), image: IMG(2, L('Team at work', 'Команда за работой')) } }),
  },
  services: {
    type: 'services', label: { ru: 'Услуги / направления', en: 'Services' }, category: 'content', variants: ['cards', 'list', 'bento'], columns: [1, 4],
    fields: [EYEBROW, HEAD, INTRO, f('items', 'Карточки', 'Cards', 'list', { maxItems: 12, item: [f('icon', 'Иконка', 'Icon', 'icon', { options: ICON_NAMES }), f('title', 'Название', 'Title', 'text', { max: 60 }), f('text', 'Описание', 'Description', 'textarea', { max: 240 }), f('image', 'Изображение', 'Image', 'image'), linkF('link', 'Ссылка', 'Link')] })],
    defaults: (L) => ({ props: { heading: L('What we do', 'Что мы делаем'), items: [1, 2, 3].map((n) => ({ icon: 'check', title: L(`Service ${n}`, `Услуга ${n}`), text: L('A short, concrete description of the service and its result.', 'Короткое конкретное описание услуги и её результата.') })) } }),
  },
  gallery: {
    type: 'gallery', label: { ru: 'Галерея', en: 'Gallery' }, category: 'content', variants: ['grid', 'masonry', 'feature'], columns: [2, 4],
    fields: [HEAD, INTRO, f('items', 'Изображения', 'Images', 'list', { maxItems: 24, item: [f('image', 'Изображение', 'Image', 'image'), f('caption', 'Подпись', 'Caption', 'text', { max: 100 })] })],
    defaults: (L) => ({ props: { heading: L('Gallery', 'Галерея'), items: [3, 4, 5, 6, 7, 8].map((n) => ({ image: IMG(n, L(`Project photo ${n - 2}`, `Фото проекта ${n - 2}`)), caption: L('', '') })) } }),
  },
  catalog: {
    type: 'catalog', label: { ru: 'Каталог', en: 'Catalogue' }, category: 'data', variants: ['cards', 'list', 'feature'], columns: [2, 4],
    fields: [EYEBROW, HEAD, INTRO, f('collection', 'Коллекция', 'Collection', 'collection'), f('limit', 'Сколько показывать (0 = все)', 'How many (0 = all)', 'number'), f('showPrice', 'Показывать цену', 'Show price', 'boolean'), linkF('allLink', 'Ссылка «Весь каталог»', '"All products" link')],
    defaults: (L) => ({ props: { heading: L('Catalogue', 'Каталог'), collection: 'products', limit: 6, showPrice: true } }),
  },
  news: {
    type: 'news', label: { ru: 'Новости', en: 'News' }, category: 'data', variants: ['cards', 'list', 'feature'], columns: [2, 4],
    fields: [EYEBROW, HEAD, INTRO, f('collection', 'Коллекция', 'Collection', 'collection'), f('limit', 'Сколько показывать (0 = все)', 'How many (0 = all)', 'number'), linkF('allLink', 'Ссылка «Все новости»', '"All news" link')],
    defaults: (L) => ({ props: { heading: L('Latest news', 'Последние новости'), collection: 'news', limit: 3 } }),
  },
  testimonials: {
    type: 'testimonials', label: { ru: 'Отзывы', en: 'Testimonials' }, category: 'content', variants: ['cards', 'spotlight', 'wall'], columns: [1, 3],
    fields: [HEAD, INTRO, f('items', 'Отзывы', 'Quotes', 'list', { maxItems: 9, item: [f('quote', 'Цитата', 'Quote', 'textarea', { max: 320 }), f('author', 'Автор', 'Author', 'text', { max: 60 }), f('role', 'Должность', 'Role', 'text', { max: 80 })] })],
    defaults: (L) => ({ props: { heading: L('What clients say', 'Что говорят клиенты'), items: [{ quote: L('Clear communication and the result we expected.', 'Понятная коммуникация и тот результат, который мы ждали.'), author: L('Alex P.', 'Алексей П.'), role: L('Operations director', 'Операционный директор') }, { quote: L('Fast, careful and honest. We will work together again.', 'Быстро, аккуратно и честно. Будем работать снова.'), author: L('Maria K.', 'Мария К.'), role: L('Founder', 'Основатель') }] }, style: { background: 'surface', paddingY: 'lg', columns: 2, align: 'left' } }),
  },
  pricing: {
    type: 'pricing', label: { ru: 'Тарифы', en: 'Pricing' }, category: 'conversion', variants: ['cards', 'table', 'compact'], columns: [1, 4],
    fields: [HEAD, INTRO, f('items', 'Тарифы', 'Plans', 'list', { maxItems: 4, item: [f('name', 'Название', 'Name', 'text', { max: 30 }), f('price', 'Цена', 'Price', 'text', { max: 16 }), f('period', 'Период', 'Period', 'text', { max: 20 }), f('features', 'Возможности (по строке)', 'Features (one per line)', 'textarea', { max: 600 }), linkF('cta', 'Кнопка', 'Button'), f('featured', 'Выделить', 'Highlight', 'boolean')] })],
    defaults: (L) => ({ props: { heading: L('Simple pricing', 'Простые тарифы'), items: [{ name: L('Start', 'Старт'), price: L('$0', '0 ₽'), period: L('/month', '/мес'), features: L('1 project\nCommunity support', '1 проект\nПоддержка сообщества'), cta: { label: L('Start free', 'Начать бесплатно'), href: '#contact' } }, { name: L('Pro', 'Про'), price: L('$29', '2 900 ₽'), period: L('/month', '/мес'), features: L('Unlimited projects\nPriority support\nCustom domain', 'Без ограничений\nПриоритетная поддержка\nСвой домен'), cta: { label: L('Choose Pro', 'Выбрать Про'), href: '#contact' }, featured: true }] }, style: { background: 'background', paddingY: 'lg', columns: 2, align: 'center' } }),
  },
  team: {
    type: 'team', label: { ru: 'Команда', en: 'Team' }, category: 'content', variants: ['grid', 'cards', 'list'], columns: [2, 4],
    fields: [HEAD, INTRO, f('items', 'Люди', 'People', 'list', { maxItems: 16, item: [f('name', 'Имя', 'Name', 'text', { max: 50 }), f('role', 'Роль', 'Role', 'text', { max: 60 }), f('photo', 'Фото', 'Photo', 'image')] })],
    defaults: (L) => ({ props: { heading: L('Our team', 'Наша команда'), items: [1, 2, 3, 4].map((n) => ({ name: L(`Team member ${n}`, `Сотрудник ${n}`), role: L('Role', 'Роль'), photo: { src: `/assets/img/wb-portrait-${n}.svg`, alt: L(`Portrait of team member ${n}`, `Портрет сотрудника ${n}`), width: 400, height: 400 } })) }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'center' } }),
  },
  faq: {
    type: 'faq', label: { ru: 'Вопросы и ответы', en: 'FAQ' }, category: 'content', variants: ['accordion', 'two-column', 'grid'], columns: [1, 1],
    fields: [HEAD, INTRO, f('items', 'Вопросы', 'Questions', 'list', { maxItems: 20, item: [f('q', 'Вопрос', 'Question', 'text', { max: 140 }), f('a', 'Ответ', 'Answer', 'textarea', { max: 800 })] })],
    defaults: (L) => ({ props: { heading: L('Frequently asked questions', 'Частые вопросы'), items: [{ q: L('How do we start?', 'Как начать работу?'), a: L('Send a request — we reply within one business day.', 'Оставьте заявку — мы ответим в течение одного рабочего дня.') }, { q: L('Do you work internationally?', 'Работаете ли вы с другими странами?'), a: L('Yes, we work with clients worldwide.', 'Да, мы работаем с клиентами по всему миру.') }] }, style: { background: 'background', paddingY: 'lg', columns: 1, align: 'center' } }),
  },
  cta: {
    type: 'cta', label: { ru: 'Призыв к действию', en: 'Call to action' }, category: 'conversion', variants: ['banner', 'centered', 'card'], columns: [1, 1],
    fields: [HEAD, f('text', 'Текст', 'Text', 'textarea', { max: 220 }), linkF('cta', 'Кнопка', 'Button'), linkF('secondaryCta', 'Вторая кнопка', 'Secondary button')],
    defaults: (L) => ({ props: { heading: L('Ready to talk?', 'Готовы обсудить?'), text: L('Tell us about your task — we will propose a solution.', 'Расскажите о задаче — мы предложим решение.'), cta: { label: L('Contact us', 'Связаться'), href: '/contact' } }, style: { background: 'primary', paddingY: 'lg', columns: 1, align: 'left' } }),
  },
  contact: {
    type: 'contact', label: { ru: 'Контакты и форма', en: 'Contact & form' }, category: 'conversion', variants: ['split', 'centered', 'cards'], columns: [1, 1],
    fields: [HEAD, INTRO, f('form', 'Форма', 'Form', 'form')],
    defaults: (L) => ({ props: { heading: L('Contact us', 'Свяжитесь с нами'), intro: L('Leave a request and we will get back to you within one business day.', 'Оставьте заявку, и мы ответим в течение одного рабочего дня.'), form: 'contact' }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }),
  },
  footer: {
    type: 'footer', label: { ru: 'Подвал', en: 'Footer' }, category: 'structure', variants: ['columns', 'minimal', 'statement'], columns: [1, 1], single: true, position: 'last',
    fields: [f('text', 'Описание', 'Description', 'textarea', { max: 240 }), f('columns', 'Колонки ссылок', 'Link columns', 'list', { maxItems: 3, item: [f('title', 'Заголовок', 'Title', 'text', { max: 30 }), f('links', 'Ссылки', 'Links', 'list', { maxItems: 8, item: [f('label', 'Текст', 'Label', 'text'), f('href', 'Адрес', 'URL', 'text')] })] }), f('legal', 'Юридическая строка', 'Legal line', 'text', { max: 140 })],
    defaults: (L) => ({ props: { text: L('Short description of the company.', 'Краткое описание компании.'), columns: [{ title: L('Company', 'Компания'), links: [{ label: L('About', 'О нас'), href: '/about' }, { label: L('Contact', 'Контакты'), href: '/contact' }] }] }, style: { background: 'dark', paddingY: 'md', columns: 1, align: 'left' } }),
  },
  quiz: {
    type: 'quiz', label: { ru: 'Квиз-калькулятор', en: 'Quiz calculator' }, category: 'conversion', variants: ['steps', 'split', 'wide'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('form', 'Форма заявки', 'Lead form', 'form'), f('basePrice', 'Базовая цена', 'Base price', 'number'), f('currency', 'Валюта', 'Currency', 'text', { max: 6 }),
      f('steps', 'Шаги', 'Steps', 'list', { maxItems: 8, item: [f('field', 'Поле формы', 'Form field', 'text', { pro: true }), f('question', 'Вопрос', 'Question', 'text', { max: 120 }), f('options', 'Варианты', 'Options', 'list', { maxItems: 8, item: [f('label', 'Вариант', 'Option', 'text', { max: 60 }), f('price', 'Надбавка к цене', 'Price add-on', 'number')] })] }),
      f('finalTitle', 'Заголовок последнего шага', 'Final step title', 'text', { max: 80 }), f('nextLabel', 'Кнопка «Далее»', '"Next" button', 'text', { max: 20 }), f('backLabel', 'Кнопка «Назад»', '"Back" button', 'text', { max: 20 })],
    defaults: (L) => ({ props: { heading: L('Get an estimate in 1 minute', 'Узнайте стоимость за 1 минуту'), form: 'quiz', basePrice: 0, currency: L('$', '₽'), finalTitle: L('Where should we send the estimate?', 'Куда отправить расчёт?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад'), steps: [] }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }),
  },
  curriculum: {
    type: 'curriculum', label: { ru: 'Программа курса', en: 'Curriculum' }, category: 'content', variants: ['accordion', 'timeline', 'grid'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('modules', 'Модули', 'Modules', 'list', { maxItems: 24, item: [f('title', 'Название модуля', 'Module title', 'text', { max: 90 }), f('duration', 'Длительность', 'Duration', 'text', { max: 40 }), f('lessons', 'Уроки (по строке)', 'Lessons (one per line)', 'textarea', { max: 1200 })] })],
    defaults: (L) => ({ props: { heading: L('Programme', 'Программа'), modules: [1, 2, 3].map((n) => ({ title: L(`Module ${n}`, `Модуль ${n}`), duration: L('2 weeks', '2 недели'), lessons: L('Lesson 1\nLesson 2\nPractice', 'Урок 1\nУрок 2\nПрактика') })) } }),
  },
  schedule: {
    type: 'schedule', label: { ru: 'Расписание', en: 'Schedule' }, category: 'data', variants: ['list', 'cards', 'timeline'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('allLabel', 'Кнопка «Все залы»', '"All halls" chip', 'text', { max: 20 }), f('days', 'Дни', 'Days', 'list', { maxItems: 10, item: [f('label', 'День', 'Day', 'text', { max: 60 }), f('sessions', 'Сессии', 'Sessions', 'list', { maxItems: 30, item: [f('time', 'Время', 'Time', 'text', { max: 20 }), f('title', 'Тема', 'Title', 'text', { max: 120 }), f('speaker', 'Спикер', 'Speaker', 'text', { max: 80 }), f('room', 'Зал', 'Hall', 'text', { max: 40 })] })] })],
    defaults: (L) => ({ props: { heading: L('Schedule', 'Расписание'), allLabel: L('All halls', 'Все залы'), days: [{ label: L('Day 1', 'День 1'), sessions: [{ time: L('10:00'), title: L('Opening keynote', 'Открытие'), speaker: L('Host', 'Ведущий'), room: L('Main hall', 'Главный зал') }] }] } }),
  },
  links: {
    type: 'links', label: { ru: 'Мультиссылка (Link-in-Bio)', en: 'Link in bio' }, category: 'intro', variants: ['stack', 'grid', 'card'], columns: [1, 1], single: true,
    fields: [f('avatar', 'Аватар', 'Avatar', 'image'), f('heading', 'Имя (H1)', 'Name (H1)', 'text', { max: 60 }), f('bio', 'О себе', 'Bio', 'textarea', { max: 200 }), f('items', 'Ссылки', 'Links', 'list', { maxItems: 12, item: [f('icon', 'Иконка', 'Icon', 'icon', { options: ICON_NAMES }), f('label', 'Текст', 'Label', 'text', { max: 40 }), f('href', 'Адрес', 'URL', 'text')] })],
    defaults: (L) => ({ props: { heading: L('Your name', 'Ваше имя'), bio: L('One line about what you do.', 'Одна строка о том, чем вы занимаетесь.'), avatar: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait', 'Портрет'), width: 400, height: 400 }, items: [] }, style: { background: 'primary', paddingY: 'xl', columns: 1, align: 'center' } }),
  },
  search: {
    type: 'search', label: { ru: 'Поиск и рубрики', en: 'Search & categories' }, category: 'data', variants: ['default', 'hero', 'sidebar'], columns: [1, 1],
    fields: [EYEBROW, HEAD, INTRO, f('collection', 'Коллекция', 'Collection', 'collection'), f('placeholder', 'Подсказка в поле', 'Placeholder', 'text', { max: 60 }), f('emptyText', 'Текст «Ничего не найдено»', '"Nothing found" text', 'text', { max: 80 })],
    defaults: (L) => ({ props: { heading: L('Search the knowledge base', 'Поиск по базе знаний'), collection: 'news', placeholder: L('Search articles…', 'Поиск статей…'), emptyText: L('Nothing found. Try another word.', 'Ничего не найдено. Попробуйте другое слово.') }, style: { background: 'surface', paddingY: 'md', columns: 1, align: 'center' } }),
  },
  process: {
    type: 'process', label: { ru: 'Этапы работы', en: 'Process / steps' }, category: 'content', variants: ['numbered', 'timeline', 'cards'], columns: [2, 4],
    fields: [EYEBROW, HEAD, INTRO, f('items', 'Этапы', 'Steps', 'list', { maxItems: 8, item: [f('title', 'Название этапа', 'Step title', 'text', { max: 60 }), f('text', 'Описание', 'Description', 'textarea', { max: 240 }), f('duration', 'Срок', 'Duration', 'text', { max: 30 })] }), linkF('cta', 'Кнопка', 'Button')],
    defaults: (L) => ({ props: { eyebrow: L('How it works', 'Как мы работаем'), heading: L('From first call to result in four steps', 'От первого звонка до результата — четыре шага'), items: [
      { title: L('Brief', 'Бриф'), text: L('A short call to understand the task, constraints and deadline.', 'Короткий созвон: задача, ограничения и сроки.'), duration: L('Day 1', 'День 1') },
      { title: L('Proposal', 'Предложение'), text: L('A fixed scope, price and plan you can approve in writing.', 'Фиксированный объём, цена и план, которые вы согласуете письменно.'), duration: L('Days 2–3', 'Дни 2–3') },
      { title: L('Delivery', 'Работа'), text: L('Weekly check-ins and visible progress at every stage.', 'Еженедельные встречи и видимый прогресс на каждом этапе.'), duration: L('Weeks 1–4', 'Недели 1–4') },
      { title: L('Handover', 'Сдача'), text: L('Final review, documentation and support after launch.', 'Финальная проверка, документация и поддержка после запуска.'), duration: L('Week 5', 'Неделя 5') },
    ] }, style: { background: 'background', paddingY: 'lg', columns: 4, align: 'left' } }),
  },
  status: {
    type: 'status', label: { ru: 'Панель статуса (доступность и инциденты)', en: 'Status board (uptime & incidents)' }, category: 'data', variants: ['hero', 'panel', 'stacked'], columns: [1, 1], single: true,
    fields: [EYEBROW, f('heading', 'Заголовок (строка 1)', 'Heading (line 1)', 'text', { max: 80 }), f('heading2', 'Заголовок (строка 2, акцент; вариант «hero»)', 'Heading line 2 (accent; “hero”)', 'text', { max: 80 }), f('subheading', 'Подзаголовок', 'Subheading', 'textarea', { max: 240 }), INTRO,
      linkF('primaryCta', 'Основная кнопка', 'Primary button'), linkF('secondaryCta', 'Вторая кнопка', 'Secondary button'),
      f('boardTitle', 'Название панели', 'Board title', 'text', { max: 40 }), f('demoLabel', 'Пометка данных', 'Data label', 'text', { max: 40 }),
      f('state', 'Общее состояние', 'Overall state', 'select', { options: ['operational', 'degraded', 'outage'] }), f('stateLabel', 'Подпись состояния', 'State label', 'text', { max: 60 }), f('stateText', 'Пояснение', 'State note', 'text', { max: 120 }),
      f('periodLabel', 'Подпись переключателя периода', 'Period switch label', 'text', { max: 30 }), f('threshold', 'Порог выделения столбца, %', 'Bar highlight threshold, %', 'number'), f('historyTitle', 'Заголовок истории', 'History title', 'text', { max: 40 }),
      f('periods', 'Периоды (2)', 'Periods (2)', 'list', { maxItems: 2, item: [f('label', 'Кнопка', 'Button', 'text', { max: 20 }), f('caption', 'Подпись', 'Caption', 'text', { max: 60 }), f('uptime', 'Доступность', 'Uptime', 'text', { max: 12 }), f('uptimeLabel', 'Подпись доступности', 'Uptime label', 'text', { max: 20 }), f('values', 'Значения по дням, % (через запятую)', 'Daily values, % (comma-separated)', 'textarea', { max: 800 }), f('from', 'Начало оси', 'Axis start', 'text', { max: 20 }), f('to', 'Конец оси', 'Axis end', 'text', { max: 20 }), f('summary', 'Сводка текстом', 'Text summary', 'text', { max: 200 })] }),
      f('services', 'Сервисы', 'Services', 'list', { maxItems: 4, item: [f('name', 'Сервис', 'Service', 'text', { max: 30 }), f('state', 'Состояние', 'State', 'select', { options: ['operational', 'degraded', 'outage'] }), f('stateText', 'Подпись состояния', 'State label', 'text', { max: 30 }), f('uptime', 'Доступность', 'Uptime', 'text', { max: 12 })] }),
      f('incidentsTitle', 'Заголовок хронологии', 'Timeline title', 'text', { max: 40 }), f('incidentsText', 'Подзаголовок хронологии', 'Timeline subtitle', 'text', { max: 80 }), f('filterLabel', 'Подпись фильтра', 'Filter label', 'text', { max: 30 }), f('allLabel', 'Кнопка «Все»', '“All” chip', 'text', { max: 20 }), f('emptyText', 'Пустое состояние', 'Empty state', 'text', { max: 120 }),
      f('incidents', 'Инциденты', 'Incidents', 'list', { maxItems: 12, item: [f('service', 'Сервис', 'Service', 'text', { max: 30 }), f('time', 'Дата и время UTC', 'Date and time UTC', 'text', { max: 30 }), f('stage', 'Этап', 'Stage', 'select', { options: ['detected', 'fixing', 'resolved'] }), f('stageText', 'Подпись этапа', 'Stage label', 'text', { max: 20 }), f('text', 'Описание', 'Description', 'textarea', { max: 240 }), linkF('link', 'Ссылка', 'Link')] })],
    defaults: (L) => ({
      variant: 'panel',
      props: {
        heading: L('System status', 'Статус систем'), boardTitle: L('Status', 'Статус'), demoLabel: L('Demo data', 'Демо-данные'), state: 'operational', stateLabel: L('All systems operational', 'Все системы работают'), stateText: L('All monitored services are healthy.', 'Все сервисы в норме.'),
        historyTitle: L('Status history', 'История доступности'), threshold: 99.9,
        periods: [
          { label: L('7 days', '7 дней'), caption: L('Uptime over the last 7 days', 'Доступность за 7 дней'), uptime: L('100%'), uptimeLabel: L('Uptime', 'Доступность'), values: '100,100,100,100,100,100,100', from: L('Day 1', 'День 1'), to: L('Today', 'Сегодня'), summary: L('100% uptime over 7 days.', '100% доступности за 7 дней.') },
          { label: L('30 days', '30 дней'), caption: L('Uptime over the last 30 days', 'Доступность за 30 дней'), uptime: L('99.98%'), uptimeLabel: L('Uptime', 'Доступность'), values: Array.from({ length: 30 }, (_, i) => (i === 21 ? '99.72' : '100')).join(','), from: L('Day 1', 'День 1'), to: L('Today', 'Сегодня'), summary: L('99.98% uptime over 30 days; one day below 99.9%.', '99,98% доступности за 30 дней; один день ниже 99,9%.') },
        ],
        services: [{ name: L('API'), state: 'operational', stateText: L('Operational', 'Работает'), uptime: L('99.97%') }, { name: L('App', 'Приложение'), state: 'operational', stateText: L('Operational', 'Работает'), uptime: L('100%') }],
        incidentsTitle: L('Incident timeline', 'Хронология инцидентов'), allLabel: L('All', 'Все'), emptyText: L('No incidents for this service in the period.', 'Для этого сервиса инцидентов нет.'),
        incidents: [{ service: L('API'), time: L('Jan 1, 10:24 UTC'), stage: 'resolved', stageText: L('Resolved', 'Устранён'), text: L('Latency returned to normal.', 'Задержка вернулась к норме.') }],
      },
      style: { background: 'background', paddingY: 'lg', columns: 1, align: 'left' },
    }),
  },
  selection: {
    type: 'selection', label: { ru: 'Карточки с выбором', en: 'Selectable cards' }, category: 'conversion', variants: ['single', 'multiple', 'compact'], columns: [1, 1],
    fields: [HEAD, INTRO, f('groupLabel', 'Первый фильтр', 'First filter', 'text'), f('attributeLabel', 'Второй фильтр', 'Second filter', 'text'), f('selectionKey', 'Общий ключ выбора', 'Shared selection key', 'text', { pro: true }), f('pickLabel', 'Кнопка выбора', 'Select button', 'text'), f('selectionTitle', 'Заголовок выбора', 'Selection heading', 'text'), linkF('action', 'Продолжить', 'Continue'),
      f('items', 'Карточки', 'Cards', 'list', { maxItems: 12, item: [f('key', 'Идентификатор (уникальный)', 'Unique identifier', 'text'), f('title', 'Название', 'Title', 'text'), f('spec', 'Характеристики', 'Specification', 'textarea'), f('group', 'Первая группа', 'First filter value', 'text'), f('attribute', 'Вторая группа', 'Second filter value', 'text'), f('image', 'Фотография', 'Photo', 'image'), linkF('detail', 'Подробнее', 'Details')] })],
    defaults: (L) => ({ variant: 'multiple', props: { heading: L('Explore options', 'Посмотрите варианты'), groupLabel: L('Type', 'Тип'), attributeLabel: L('Size', 'Размер'), pickLabel: L('Select', 'Выбрать'), selectionTitle: L('Your selection', 'Ваш выбор'), items: [] } }),
  },
  shop: {
    type: 'shop', label: { ru: 'Магазин: каталог, сборка комплекта, корзина', en: 'Shop: catalogue, set builder, cart' }, category: 'conversion', variants: ['builder', 'catalog', 'cart'], columns: [1, 1], single: true,
    fields: [EYEBROW, HEAD, INTRO,
      f('fabrics', 'Ткани', 'Fabrics', 'list', { maxItems: 4, item: [f('key', 'Ключ', 'Key', 'text', { max: 20 }), f('label', 'Название', 'Name', 'text', { max: 30 }), f('colors', 'Цвета (через запятую)', 'Colours (comma-separated)', 'text', { max: 160 }), f('sheetPrice', 'Цена простыни', 'Sheet price', 'number'), f('duvetPrice', 'Цена пододеяльника', 'Duvet cover price', 'number'), f('pillowPrice', 'Цена наволочки', 'Pillowcase price', 'number')] }),
      f('sizes', 'Размеры кровати', 'Bed sizes', 'list', { maxItems: 6, item: [f('key', 'Ключ', 'Key', 'text', { max: 20 }), f('label', 'Название', 'Name', 'text', { max: 30 }), f('mattress', 'Матрас, см', 'Mattress, cm', 'text', { max: 30 }), f('sheet', 'Простыня, см', 'Sheet, cm', 'text', { max: 30 }), f('duvet', 'Пододеяльник, см', 'Duvet cover, cm', 'text', { max: 30 }), f('pillow', 'Наволочка, см', 'Pillowcase, cm', 'text', { max: 30 }), f('factor', 'Коэффициент цены', 'Price factor', 'number')] }),
      f('items', 'Изделия комплекта', 'Set items', 'list', { maxItems: 3, item: [f('key', 'Ключ (sheet / duvet / pillow)', 'Key (sheet / duvet / pillow)', 'select', { options: ['sheet', 'duvet', 'pillow'] }), f('label', 'Название', 'Name', 'text', { max: 30 }), f('qty', 'Кол-во по умолчанию', 'Default quantity', 'number'), f('max', 'Максимум', 'Maximum', 'number')] }),
      f('rules', 'Недоступные сочетания', 'Unavailable combinations', 'list', { maxItems: 12, item: [f('fabric', 'Ткань (ключ)', 'Fabric (key)', 'text', { max: 20 }), f('size', 'Размер (ключ)', 'Size (key)', 'text', { max: 20 }), f('item', 'Изделие (ключ, пусто — любое)', 'Item (key, empty = any)', 'text', { max: 20 }), f('reason', 'Пояснение', 'Explanation', 'text', { max: 160 })] }),
      f('step1Label', 'Шаг 1', 'Step 1', 'text', { max: 40 }), f('step2Label', 'Шаг 2', 'Step 2', 'text', { max: 40 }), f('step3Label', 'Шаг 3', 'Step 3', 'text', { max: 40 }), f('colorLabel', 'Подпись цветов', 'Colour label', 'text', { max: 30 }),
      f('guideText', 'Подсказка о размерах', 'Size hint', 'text', { max: 160 }), linkF('guideLink', 'Ссылка на гид', 'Guide link'), f('summaryTitle', 'Заголовок итога', 'Summary title', 'text', { max: 40 }), f('pickText', 'Текст до выбора', 'Text before choice', 'text', { max: 160 }), f('noItemsText', 'Нет изделий', 'No items', 'text', { max: 120 }),
      f('addLabel', 'Кнопка «В корзину»', 'Add button', 'text', { max: 40 }), f('updateLabel', 'Кнопка «Обновить»', 'Update button', 'text', { max: 40 }), f('addedText', 'Сообщение о добавлении', 'Added message', 'text', { max: 120 }), f('totalLabel', 'Подпись суммы', 'Total label', 'text', { max: 40 }), f('currency', 'Валюта', 'Currency', 'text', { max: 6 }), f('demoNote', 'Пометка о демо-ценах', 'Demo price note', 'text', { max: 200 }), f('cartHref', 'Адрес корзины', 'Cart URL', 'text', { max: 60 }),
      f('fabricLabel', 'Фильтр: ткань', 'Filter: fabric', 'text', { max: 30 }), f('typeLabel', 'Фильтр: тип', 'Filter: type', 'text', { max: 30 }), f('allLabel', 'Кнопка «Все»', '“All” chip', 'text', { max: 20 }), f('emptyText', 'Пустое состояние', 'Empty state', 'text', { max: 160 }),
      f('types', 'Типы изделий (каталог)', 'Item types (catalogue)', 'list', { maxItems: 4, item: [f('key', 'Ключ', 'Key', 'text', { max: 20 }), f('label', 'Название', 'Name', 'text', { max: 30 })] }),
      f('products', 'Товары (каталог)', 'Products (catalogue)', 'list', { maxItems: 16, item: [f('name', 'Название', 'Name', 'text', { max: 60 }), f('fabric', 'Ткань (ключ)', 'Fabric (key)', 'text', { max: 20 }), f('type', 'Тип (ключ)', 'Type (key)', 'text', { max: 20 }), f('price', 'Цена', 'Price', 'text', { max: 40 }), f('image', 'Фото', 'Photo', 'image'), linkF('link', 'Ссылка', 'Link')] }),
      f('editLabel', 'Корзина: «Изменить»', 'Cart: “Edit”', 'text', { max: 30 }), f('removeLabel', 'Корзина: «Удалить»', 'Cart: “Remove”', 'text', { max: 30 }), f('qtyLabel', 'Корзина: «шт.»', 'Cart: “pcs”', 'text', { max: 10 }), linkF('orderLink', 'Корзина: кнопка заявки', 'Cart: order button'), linkF('backLink', 'Корзина: вторая кнопка', 'Cart: second button'), f('builderHref', 'Адрес сборки', 'Builder URL', 'text', { max: 60 })],
    defaults: (L) => ({
      variant: 'builder',
      props: {
        heading: L('Build your set', 'Соберите комплект'), step1Label: L('Bed size', 'Размер кровати'), step2Label: L('Fabric and colour', 'Ткань и цвет'), step3Label: L('What goes in the set', 'Состав комплекта'),
        fabrics: [{ key: 'cotton', label: L('Cotton', 'Хлопок'), colors: L('White, Grey', 'Белый, Серый'), sheetPrice: 40, duvetPrice: 80, pillowPrice: 15 }],
        sizes: [{ key: 'double', label: L('Double', 'Двуспальный'), mattress: L('160 × 200 cm', '160 × 200 см'), sheet: L('160 × 200 × 30 cm', '160 × 200 × 30 см'), duvet: L('200 × 220 cm', '200 × 220 см'), pillow: L('50 × 70 cm', '50 × 70 см'), factor: 1 }],
        items: [{ key: 'sheet', label: L('Fitted sheet', 'Простыня на резинке'), qty: 1, max: 2 }, { key: 'duvet', label: L('Duvet cover', 'Пододеяльник'), qty: 1, max: 2 }, { key: 'pillow', label: L('Pillowcases', 'Наволочки'), qty: 2, max: 4 }],
        rules: [], summaryTitle: L('Your set', 'Ваш комплект'), pickText: L('Choose a size, fabric and colour — the list and total update here.', 'Выберите размер, ткань и цвет — перечень и сумма обновятся здесь.'), noItemsText: L('Add at least one item.', 'Добавьте хотя бы одно изделие.'),
        addLabel: L('Add set to cart', 'Добавить комплект в корзину'), updateLabel: L('Update set in cart', 'Обновить комплект в корзине'), addedText: L('Set saved in the cart.', 'Комплект сохранён в корзине.'), totalLabel: L('Demo total', 'Демо-сумма'), currency: L('€'), demoNote: L('Demo prices; delivery is quoted separately.', 'Демо-цены; доставка рассчитывается отдельно.'), cartHref: '/cart',
        emptyText: L('Nothing here yet.', 'Пока пусто.'), allLabel: L('All', 'Все'), editLabel: L('Edit', 'Изменить'), removeLabel: L('Remove', 'Удалить'),
      },
      style: { background: 'background', paddingY: 'lg', columns: 1, align: 'left' },
    }),
  },
  columns: {
    type: 'columns', label: { ru: 'Колонки с блоками', en: 'Columns & blocks' }, category: 'content', variants: ['equal', 'wide-left', 'wide-right'], columns: [1, 4],
    fields: [EYEBROW, HEAD, INTRO, f('cols', 'Колонки и блоки', 'Columns & blocks', 'blocks')],
    defaults: (L) => ({ variant: 'equal', props: { cols: [
      { blocks: [
        { kind: 'heading', text: L('A heading for this column', 'Заголовок колонки') },
        { kind: 'text', text: L('Write a short paragraph. Add, move or remove blocks in the inspector.', 'Короткий абзац. Добавляйте, переносите и удаляйте блоки в панели свойств.') },
        { kind: 'button', link: { label: L('Get in touch', 'Связаться'), href: '#contact' } },
      ] },
      { blocks: [
        { kind: 'image', image: IMG(4, L('Illustration', 'Иллюстрация')) },
        { kind: 'list', text: L('First point\nSecond point\nThird point', 'Первый пункт\nВторой пункт\nТретий пункт') },
      ] },
    ] }, style: { background: 'background', paddingY: 'lg', columns: 2, align: 'left' } }),
  },
};

export const SECTION_TYPES = Object.keys(SECTIONS) as SectionType[];

/**
 * Раскладки, привязанные к своим шаблонам (их добавляют пакеты каталога 2026: hero «aether», «flagship» и т. п.).
 * Они рисуются только с данными своего шаблона, поэтому в выборе раскладки показываются лишь секции,
 * которые уже в ней. Схема и guardrails по-прежнему принимают их как допустимые значения.
 */
export const BOUND_VARIANTS: Partial<Record<SectionType, Set<string>>> = {};

/** Раскладки, которые можно предложить секции в редакторе. */
export function selectableVariants(type: SectionType, current: string): string[] {
  const bound = BOUND_VARIANTS[type];
  return SECTIONS[type].variants.filter((v) => !bound?.has(v) || v === current);
}

/** Build an LText factory for a site's locales from en/ru seeds (other locales get the English text). */
export function lFactory(locales: string[]) {
  return (en: string, ru?: string): LText => Object.fromEntries(locales.map((l) => [l, l === 'ru' ? (ru ?? en) : en]));
}

export function createSection(type: SectionType, locales: string[], overrides: Partial<Section> = {}): Section {
  const meta = SECTIONS[type];
  const d = meta.defaults(lFactory(locales));
  const base: Section = {
    id: uid('sec'),
    type,
    variant: d.variant ?? meta.variants[0] ?? 'default',
    props: d.props,
    style: d.style ?? { background: 'background', paddingY: 'lg', columns: Math.min(3, meta.columns[1]), align: 'left' },
    attrs: { className: '', data: {} },
    hidden: false,
  };
  const props: Record<string, unknown> = { ...base.props, ...(overrides.props ?? {}) };
  for (const k of Object.keys(props)) if (props[k] === undefined) delete props[k];
  return withDemo({ ...base, ...overrides, props, style: { ...base.style, ...(overrides.style ?? {}) } });
}
