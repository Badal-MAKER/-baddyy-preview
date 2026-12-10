// Серия «drop» каталога 2026: интернет-магазин с реалистичными фото и яркой темой.
// PULSE — стритвир/кроссовки (кислотный лайм на графите, типографика дроп-культуры).
import { buildTemplate } from '../../core/templates/build';
import { page, pageHero } from '../../core/templates/helpers';
import { pulseHero, pulseStory } from './photos.js';

/** Модули-источники отдают data: URL; сборщик ассетов ждёт сырой base64.
 *  Чтение — только внутри build-функций: после ensurePhotos(id) живые привязки уже заполнены. */
const raw64 = (s) => String(s).replace(/^data:image\/[a-z0-9.+-]+;base64,/, '');

/** Товар с реальным фото: image — объект ассета (src/alt/width/height), а не генерируемый SVG. */
const photoProduct = (L, slug, title, summary, category, price, priceValue, currency, image, alt, width, height, body) => ({
  id: `it_${slug.replace(/-/g, '_')}`,
  slug,
  draft: false,
  data: { title: L(...title), summary: L(...summary), body: L(...(body ?? summary)), category, price, priceValue, currency, image: { src: image, alt: L(...alt), width, height } },
});

const IMG = (src, alt, width, height) => (L) => ({ src, alt: L(...alt), width, height });

/* ------------------------------------------------------------------ PULSE */

const PULSE_PRODUCTS = (L) => ({
  id: 'products',
  label: L('Drop 004', 'Дроп 004'),
  kind: 'products',
  fields: [
    { key: 'title', label: L('Name', 'Название'), type: 'text', required: true, localized: true },
    { key: 'summary', label: L('Summary', 'Описание'), type: 'text', required: true, localized: true },
    { key: 'body', label: L('Text', 'Текст'), type: 'richtext', required: false, localized: true },
    { key: 'category', label: L('Category', 'Категория'), type: 'text', required: false, localized: false },
    { key: 'price', label: L('Price', 'Цена'), type: 'text', required: true, localized: false },
    { key: 'priceValue', label: L('Price (number)', 'Цена (число)'), type: 'number', required: true, localized: false },
    { key: 'currency', label: L('Currency', 'Валюта'), type: 'text', required: false, localized: false },
    { key: 'image', label: L('Photo', 'Фото'), type: 'image', required: false, localized: false },
  ],
  items: [
    photoProduct(L, 'velocity-one', ['Velocity One “Citrus”', 'Velocity One «Citrus»'], ['Nylon ripstop upper, acid overlays, reactive foam midsole.', 'Верх из нейлонового рипстопа, кислотные накладки, пена reactive foam.'], 'Sneakers', '€180', 180, 'EUR', null, ['Velocity One sneakers', 'Кроссовки Velocity One']),
    photoProduct(L, 'court-low-suede', ['Court Low Suede', 'Court Low Suede'], ['Butter-soft suede, gum sole, tonal stitching.', 'Бархатистая замша, подошва гум, тонкая строчка в тон.'], 'Sneakers', '€140', 140, 'EUR', null, ['Court Low Suede sneakers', 'Кеды Court Low Suede']),
    photoProduct(L, 'night-run-jacket', ['Night Run Jacket', 'Куртка Night Run'], ['3M reflective shell, packable, windproof.', 'Светоотражающая ткань 3M, складывается, не продувается.'], 'Apparel', '€220', 220, 'EUR', null, ['Night Run jacket', 'Куртка Night Run']),
    photoProduct(L, 'signal-tee', ['Graphic Tee “Signal”', 'Футболка «Signal»'], ['Heavy 240 gsm cotton, boxy fit, chest print.', 'Плотный хлопок 240 г, свободный крой, принт на груди.'], 'Apparel', '€45', 45, 'EUR', null, ['Signal graphic tee', 'Футболка Signal']),
    photoProduct(L, 'utility-crossbody', ['Utility Crossbody', 'Сумка Utility Crossbody'], ['Ballistic nylon, magnetic buckle, 3 pockets.', 'Баллистический нейлон, магнитная пряжка, 3 отделения.'], 'Accessories', '€85', 85, 'EUR', null, ['Utility crossbody bag', 'Сумка Utility Crossbody']),
    photoProduct(L, 'crew-socks', ['Crew Socks 3-Pack', 'Носки Crew, 3 пары'], ['Ribbed cotton, reinforced heel, embroidered logo.', 'Резинка-рибана, усиленная пятка, вышитый логотип.'], 'Accessories', '€25', 25, 'EUR', null, ['Crew socks 3-pack', 'Носки Crew, 3 пары']),
  ],
});

const pulseDecl = (L) => ({
  id: 'shop-street-pulse',
  name: 'PULSE — streetwear store',
  preset: 'carbon',
  themePatch: {
    colors: { background: '#0B0B0F', surface: '#15151C', text: '#F5F4EF', muted: '#9C9CA6', primary: '#D4FF3F', secondary: '#8B7CFF', accent: '#FF6A3D' },
    fonts: { heading: 'geometric', body: 'system-sans' },
    radius: 'sm', spacing: 'compact', container: 1280,
  },
  adminPreset: 'catalog',
  org: { email: 'crew@pulse.example', phone: '+49 30 5550 0100' },
  nav: [
    ['/shop', 'Shop', 'Магазин'],
    ['/drop', 'Drops', 'Дропы'],
    ['/contact', 'Contact', 'Контакты'],
  ],
  header: { props: { cta: { label: L('Cart (0)', 'Корзина (0)'), href: '/shop' } } },
  footer: { props: { text: L('PULSE — street uniform for night cities. Every drop is limited; nothing restocks.', 'PULSE — униформа ночного города. Каждый дроп лимитирован; повторных выпусков нет.') } },
  collections: [PULSE_PRODUCTS(L)],
  pages: [
    page('', ['PULSE — limited streetwear drops', 'PULSE — лимитированные дропы стритвира'], ['Sneakers and apparel in limited runs. New drop every Friday, members buy first.', 'Кроссовки и одежда лимитированными тиражами. Новый дроп каждую пятницу, участники покупают раньше.'], [
      ['hero', {
        props: {
          eyebrow: L('DROP 004 · LIVE NOW', 'ДРОП 004 · УЖЕ В ПРОДАЖЕ'),
          heading: L('Night-city uniform.', 'Униформа ночного города.'),
          subheading: L('Limited runs of sneakers and apparel. When the size is gone, it is gone for good.', 'Лимитированные тиражи кроссовок и одежды. Размер закончился — он не вернётся.'),
          primaryCta: { label: L('Shop the drop', 'Купить дроп'), href: '/shop' },
          secondaryCta: { label: L('How drops work', 'Как устроены дропы'), href: '/drop' },
          image: IMG('/assets/img/pulse-hero.webp', ['Sneaker wall at the PULSE store', 'Стена кроссовок в магазине PULSE'], 480, 480)(L),
        },
      }],
      ['logos', { props: { heading: L('Stocked at', 'Продаётся в'), items: ['GR8', 'SOHO', 'K11', 'FOOTPATROL', 'NAKED', 'BSTN'].map((n) => ({ name: L(n, n) })) } }],
      ['catalog', {
        style: { background: 'surface', paddingY: 'xl' },
        props: { eyebrow: L('This week', 'На этой неделе'), heading: L('Drop 004 — “Overdrive”', 'Дроп 004 — «Overdrive»'), subheading: L('Six pieces. No restocks, no exceptions.', 'Шесть позиций. Без повторов и исключений.'), collection: 'products', limit: 6, showPrice: true, variant: 'list', allLink: { label: L('Full catalogue', 'Весь каталог'), href: '/shop' } },
      }],
      ['features', {
        props: {
          eyebrow: L('Why PULSE', 'Почему PULSE'),
          heading: L('Built for people who hate waiting.', 'Сделано для тех, кто не любит ждать.'),
          items: [
            { icon: 'shield', title: L('Authenticity checked', 'Проверка подлинности'), text: L('Every pair is verified by our team before it ships to you.', 'Каждая пара проверяется нашей командой перед отправкой.') },
            { icon: 'truck', title: L('Ships in 48 hours', 'Отправка за 48 часов'), text: L('Orders leave the Berlin warehouse within two working days.', 'Заказы уходят из берлинского склада за два рабочих дня.') },
            { icon: 'bolt', title: L('Members buy first', 'Участники покупают раньше'), text: L('The list gets the link 24 hours before the public drop.', 'Список получает ссылку за 24 часа до публичного дропа.') },
          ],
        },
      }],
      ['about', {
        style: { background: 'surface', paddingY: 'xl' },
        props: {
          eyebrow: L('Story', 'История'),
          heading: L('From the court to the street.', 'С корта — на улицу.'),
          body: L('PULSE started in 2022 as a resale rack outside a Berlin basketball court. Three years later we design our own runs — small, sharp and numbered.\n\nWe release six pieces at a time. Each one is tested on court before it ever touches a shelf.', 'PULSE начался в 2022 году с витрины перепродажи у берлинской баскетбольной площадки. Три года спустя мы сами проектируем тиражи — маленькие, точные и с нумерацией.\n\nМы выпускаем по шесть позиций за раз. Каждая тестируется на корте до того, как попадёт на полку.'),
          image: IMG('/assets/img/pulse-story.webp', ['Runner lacing PULSE sneakers at the track', 'Бегунья застёгивает кроссовки PULSE на дорожке'], 480, 480)(L),
          cta: { label: L('Read about the drops', 'Как устроены дропы'), href: '/drop' },
        },
      }],
      ['testimonials', {
        props: {
          eyebrow: L('Worn by', 'На ком носят'),
          heading: L('People who got the pair.', 'Те, кто успел.'),
          items: [
            { quote: L('Ordered at 13:02, sold out by 13:20. The Velocity Ones fit like they were molded.', 'Заказал в 13:02, к 13:20 всё раскупили. Velocity One сидят как отлитые.'), author: L('Denis K.', 'Денис К.'), role: L('Berlin', 'Берлин') },
            { quote: L('The jacket is reflective enough to bike in at night and sharp enough for the office.', 'Куртка настолько светоотражающая, что на ней безопасно ездить ночью, и настолько чистая, что можно в офис.'), author: L('Marta S.', 'Марта С.'), role: L('Warsaw', 'Варшава') },
            { quote: L('Numbered pair, real verification card in the box. This is how drops should work.', 'Пронумерованная пара, в коробке карточка проверки. Вот так дропы и должны работать.'), author: L('Aiko T.', 'Айко Т.'), role: L('Osaka', 'Осака') },
          ],
        },
      }],
      ['cta', {
        style: { background: 'primary', paddingY: 'xl' },
        props: { heading: L('Join the list — get the link 24 h early.', 'Вступай в список — ссылка на 24 часа раньше.'), text: L('One email per drop. No spam, no reselling of your data.', 'Одно письмо на дроп. Без спама и перепродажи данных.'), cta: { label: L('Get early access', 'Получить ранний доступ'), href: '/contact' } },
      }],
    ]),
    page('shop', ['Shop — Drop 004 “Overdrive”', 'Магазин — дроп 004 «Overdrive»'], ['All six pieces of Drop 004 with prices and sizes.', 'Все шесть позиций дропа 004 с ценами и размерами.'], [
      pageHero(L, ['Catalogue', 'Каталог'], ['Drop 004 — “Overdrive”', 'Дроп 004 — «Overdrive»'], ['Prices include VAT. Shipping calculated at checkout.', 'Цены с НДС. Доставка считается при оформлении.']),
      ['catalog', { props: { collection: 'products', limit: 0, showPrice: true, variant: 'list' } }],
      ['faq', {
        style: { background: 'surface', paddingY: 'lg' },
        props: {
          eyebrow: L('Good to know', 'Полезно знать'),
          heading: L('Questions before you buy', 'Вопросы перед покупкой'),
          items: [
            { q: L('When do drops go live?', 'Когда стартуют дропы?'), a: L('Every Friday at 13:00 CET. The list gets the link on Thursday at the same time.', 'Каждую пятницу в 13:00 CET. Список получает ссылку в четверг в это же время.') },
            { q: L('Do sizes restock?', 'Размеры появляются снова?'), a: L('No. Every run is numbered and closed once sold out.', 'Нет. Каждый тираж пронумерован и закрывается после продажи.') },
            { q: L('How do I return an item?', 'Как вернуть вещь?'), a: L('You have 14 days from delivery. The pair must be unworn outdoors.', 'У вас 14 дней с момента доставки. Пара должна быть неношеной на улице.') },
          ],
        },
      }],
    ]),
    page('drop', ['How PULSE drops work', 'Как устроены дропы PULSE'], ['The mechanics of a limited release: announcement, member window, public sale, archive.', 'Механика лимитированного выпуска: анонс, окно для участников, публичная продажа, архив.'], [
      pageHero(L, ['The mechanics', 'Механика'], ['One drop. Six pieces. Zero restocks.', 'Один дроп. Шесть позиций. Ноль повторов.'], ['Here is exactly how a release unfolds, hour by hour.', 'Вот как проходит выпуск, по часам.']),
      ['process', {
        props: {
          eyebrow: L('Timeline', 'Таймлайн'),
          heading: L('A week in the life of a drop', 'Неделя жизни дропа'),
          items: [
            { title: L('Thursday — announcement', 'Четверг — анонс'), text: L('The six pieces go live in the lookbook with full specs and prices.', 'Шесть позиций появляются в лукбуке с полными спецификациями и ценами.') },
            { title: L('Thursday 13:00 — member window', 'Четверг 13:00 — окно для участников'), text: L('The list gets a private link with a cart reserved for 30 minutes.', 'Список получает личную ссылку с корзиной, зарезервированной на 30 минут.') },
            { title: L('Friday 13:00 — public drop', 'Пятница 13:00 — публичный дроп'), text: L('The catalogue opens to everyone. First come, first served.', 'Каталог открывается для всех. Кто первый, тот и успел.') },
            { title: L('Sold out — archived', 'Распродано — в архив'), text: L('The run is numbered, sealed and moved to the archive forever.', 'Тираж нумеруется, печатается и навсегда уходит в архив.') },
          ],
        },
      }],
      ['cta', {
        style: { background: 'surface', paddingY: 'lg' },
        props: { heading: L('Want the Thursday link?', 'Хотите ссылку в четверг?'), text: L('Join 12 000 members who never miss a drop.', 'Вступайте к 12 000 участников, которые не пропускают дропы.'), cta: { label: L('Join the list', 'Вступить в список'), href: '/contact' } },
      }],
    ]),
    page('contact', ['Contact PULSE', 'Контакты PULSE'], ['Questions about orders, sizing or the list — we answer within a day.', 'Вопросы о заказах, размерах или списке — отвечаем в течение дня.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Talk to the crew.', 'Напишите команде.']),
      ['contact', { variant: 'cards', props: { heading: L('Send a message', 'Отправить сообщение'), form: 'contact' } }],
    ]),
  ],
});

const pulseBuild = (opts = {}) => {
  const site = buildTemplate(pulseDecl, { locales: opts.locales, name: opts.name });
  site.assets.push(
    { path: '/assets/img/pulse-hero.webp', mime: 'image/webp', data: raw64(pulseHero) },
    { path: '/assets/img/pulse-story.webp', mime: 'image/webp', data: raw64(pulseStory) },
  );
  return site;
};

/** Шаблоны серии «drop». */
export const pulseTemplate = {
  id: 'shop-street-pulse',
  category: 'ecommerce',
  name: { ru: 'PULSE — магазин стритвира', en: 'PULSE — streetwear store' },
  description: {
    ru: 'Дроп-культура кроссовок и одежды: кислотный лайм на графите, типографика, лимитированные выпуски, список раннего доступа.',
    en: 'Sneaker and apparel drop culture: acid lime on graphite, bold typography, limited runs and an early-access list.',
  },
  build: (opts) => pulseBuild(opts),
};

export const DROP_TEMPLATES = [pulseTemplate];
