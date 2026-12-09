// Серия «drop» каталога 2026: два интернет-магазина с реалистичными фото и яркими темами.
// PULSE — стритвир/кроссовки (кислотный лайм на графите, типографика дроп-культуры).
// НЕКТАР — органическая косметика (крем/терракота/листва, тёплый editorial).
import { buildTemplate } from '../../core/templates/build';
import { page, pageHero } from '../../core/templates/helpers';
import { pulseHero, pulseStory, prismPhotos } from './photos.js';

/** Модули-источники отдают data: URL (collection) или сырой base64 (prism); сборщик ассетов ждёт сырой base64.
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

/* ----------------------------------------------------------------- НЕКТАР */

const NECTAR_PRODUCTS = (L) => ({
  id: 'products',
  label: L('Bestsellers', 'Хиты'),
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
    photoProduct(L, 'water-cream', ['Water Cream', 'Крем Water Cream'], ['Weightless gel-cream with triple hyaluronic complex.', 'Невесомый гель-крем с тройным комплексом гиалуроновой кислоты.'], 'Moisturise', '€34', 34, 'EUR', '/assets/img/nectar-water-cream.webp', ['Water Cream jar', 'Баночка крема Water Cream'], 207, 95),
    photoProduct(L, 'vitamin-serum', ['Vitamin C Serum', 'Сыворотка Vitamin C'], ['12% stabilised vitamin C with ferulic acid, glass packaging.', '12% стабилизированного витамина C с феруловой кислотой, стеклянный флакон.'], 'Treat', '€46', 46, 'EUR', '/assets/img/nectar-vitamin-serum.webp', ['Vitamin C serum bottle', 'Флакон сыворотки Vitamin C'], 187, 101),
    photoProduct(L, 'barrier-cream', ['Barrier Cream', 'Крем Barrier Cream'], ['Ceramide-rich cream for stressed and winter skin.', 'Крем с керамидами для напряжённой и зимней кожи.'], 'Moisturise', '€38', 38, 'EUR', '/assets/img/nectar-barrier-cream.webp', ['Barrier Cream jar', 'Баночка крема Barrier'], 205, 117),
    photoProduct(L, 'daily-cleanser', ['Daily Cleanser', 'Гель Daily Cleanser'], ['Low-pH gel wash that never leaves skin tight.', 'Гель с низким pH, который никогда не стягивает кожу.'], 'Cleanse', '€26', 26, 'EUR', '/assets/img/nectar-daily-cleanser.webp', ['Daily Cleanser tube', 'Тюбик геля Daily Cleanser'], 179, 184),
    photoProduct(L, 'rose-mist', ['Rose Mist', 'Мист Rose Mist'], ['Damask rose water in a fine, even spray.', 'Дамасская розовая вода в мелком равном распылении.'], 'Tone', '€24', 24, 'EUR', '/assets/img/nectar-rose-mist.webp', ['Rose Mist spray', 'Спрей Rose Mist'], 136, 173),
    photoProduct(L, 'body-lotion', ['Body Lotion', 'Лосьон Body Lotion'], ['Fast-absorbing shea lotion, non-greasy finish.', 'Быстро впитывающийся лосьон с ши, без жирной плёнки.'], 'Body', '€29', 29, 'EUR', '/assets/img/nectar-body-lotion.webp', ['Body Lotion bottle', 'Флакон лосьона Body Lotion'], 178, 173),
  ],
});

const nectarDecl = (L) => ({
  id: 'shop-organic-nectar',
  name: 'НЕКТАР — organic skincare',
  preset: 'terracotta',
  themePatch: {
    colors: { background: '#FAF4EA', surface: '#F1E7D6', text: '#2C2118', muted: '#7A6A58', primary: '#E4572E', secondary: '#3E7C4F', accent: '#A8541A' },
    fonts: { heading: 'humanist', body: 'humanist' },
    radius: 'lg', spacing: 'comfortable', container: 1200,
  },
  adminPreset: 'catalog',
  org: { email: 'hello@nectar.example', phone: '+31 20 555 0132' },
  nav: [
    ['/shop', 'Shop', 'Магазин'],
    ['/about', 'Our story', 'О нас'],
    ['/contact', 'Contact', 'Контакты'],
  ],
  header: { props: { cta: { label: L('Cart', 'Корзина'), href: '/shop' } } },
  footer: { props: { text: L('НЕКТАР — slow cosmetics from Amsterdam. 98% ingredients of natural origin, vegan, cruelty-free.', 'НЕКТАР — slow-косметика из Амстердама. 98% ингредиентов натурального происхождения, веганская, без тестов на животных.') } },
  collections: [NECTAR_PRODUCTS(L)],
  pages: [
    page('', ['НЕКТАР — organic skincare', 'НЕКТАР — органический уход за кожей'], ['Creams and serums you can read like a recipe. Made in small batches in Amsterdam.', 'Кремы и сыворотки, которые читаются как рецепт. Малые партии в Амстердаме.'], [
      ['hero', {
        props: {
          eyebrow: L('98% NATURAL ORIGIN · VEGAN', '98% НАТУРАЛЬНОГО СОСТАВА · ВЕГАНСКАЯ'),
          heading: L('Skincare that reads like a recipe.', 'Уход, который читается как рецепт.'),
          subheading: L('Small batches, glass packaging, INCI you can pronounce. Shipped plastic-free.', 'Малые партии, стеклянная упаковка, состав, который произносится. Отправка без пластика.'),
          primaryCta: { label: L('Shop bestsellers', 'Купить хиты'), href: '/shop' },
          secondaryCta: { label: L('Our story', 'Наша история'), href: '/about' },
          image: IMG('/assets/img/nectar-hero.webp', ['Hand holding a jar of НЕКТАР cream', 'Рука с баночкой крема НЕКТАР'], 556, 378)(L),
        },
      }],
      ['features', {
        props: {
          eyebrow: L('Principles', 'Принципы'),
          heading: L('Slow cosmetics, fast results.', 'Медленная косметика, быстрый результат.'),
          items: [
            { icon: 'leaf', title: L('98% natural origin', '98% натурального состава'), text: L('Plant oils, ferments and vitamins — nothing you cannot recognise.', 'Растительные масла, ферменты и витамины — ничего незнакомого.') },
            { icon: 'heart', title: L('Vegan and cruelty-free', 'Веганская, без тестов'), text: L('No animal-derived ingredients and never tested on animals.', 'Без ингредиентов животного происхождения, никогда не тестируется на животных.') },
            { icon: 'check', title: L('Dermatologist reviewed', 'Проверено дерматологами'), text: L('Every formula is reviewed by an independent clinic before launch.', 'Каждая формула проходит независимую дерматологическую экспертизу.') },
          ],
        },
      }],
      ['catalog', {
        style: { background: 'surface', paddingY: 'xl' },
        props: { eyebrow: L('Bestsellers', 'Хиты'), heading: L('The shelf everyone restocks', 'Полка, которую все докупают'), subheading: L('Six formulas, three steps, zero filler.', 'Шесть формул, три шага, ноль наполнителей.'), collection: 'products', limit: 6, showPrice: true, variant: 'cards', allLink: { label: L('Full catalogue', 'Весь каталог'), href: '/shop' } },
      }],
      ['gallery', {
        props: {
          eyebrow: L('Inside the formula', 'Внутри формулы'),
          heading: L('Textures, not promises.', 'Текстуры, а не обещания.'),
          items: [
            { image: IMG('/assets/img/nectar-texture-cream.webp', ['Cream texture close-up', 'Текстура крема крупным планом'], 180, 176)(L), caption: L('Water Cream', 'Water Cream') },
            { image: IMG('/assets/img/nectar-texture-dropper.webp', ['Serum dropper close-up', 'Пипетка сыворотки крупным планом'], 217, 381)(L), caption: L('Vitamin C Serum', 'Сыворотка Vitamin C') },
            { image: IMG('/assets/img/nectar-texture-mist.webp', ['Face mist spray close-up', 'Спрей мист крупным планом'], 179, 196)(L), caption: L('Rose Mist', 'Rose Mist') },
            { image: IMG('/assets/img/nectar-texture-tube.webp', ['Cleanser tube close-up', 'Тюбик геля крупным планом'], 145, 186)(L), caption: L('Daily Cleanser', 'Daily Cleanser') },
          ],
        },
      }],
      ['about', {
        style: { background: 'surface', paddingY: 'xl' },
        props: {
          eyebrow: L('Our story', 'Наша история'),
          heading: L('A kitchen lab that outgrew the kitchen.', 'Кухонная лаборатория, которая переросла кухню.'),
          body: L('НЕКТАР began in 2019 as a shelf of homemade balms in an Amsterdam co-working space. Four years and forty-one formula iterations later, we run a small certified lab — but every batch is still stirred, poured and labelled by hand.\n\nWe release formulas only when they beat the previous one in blind tests. Slow is the whole point.', 'НЕКТАР начался в 2019 году с полки домашних бальзамов в амстердамском коворкинге. Четыре года и сорок одна итерация формул спустя у нас маленькая сертифицированная лаборатория — но каждую партию по-прежнему размешивают, разливают и маркируют вручную.\n\nМы выпускаем формулу только когда она побеждает предыдущую в слепых тестах. Медленность — весь смысл.'),
          image: IMG('/assets/img/nectar-about.webp', ['НЕКТАР body lotion in hand', 'Лосьон НЕКТАР в руке'], 178, 173)(L),
          cta: { label: L('Meet the formulas', 'Познакомиться с формулами'), href: '/shop' },
        },
      }],
      ['testimonials', {
        props: {
          eyebrow: L('Skin diaries', 'Дневники кожи'),
          heading: L('Six weeks in, reviewed.', 'Шесть недель — и отзыв.'),
          items: [
            { quote: L('The vitamin serum faded marks I had stopped noticing. Glass bottle, real results.', 'Сыворотка с витамином осветлила следы, на которые я перестала обращать внимание. Стеклянный флакон, настоящий результат.'), author: L('Sanne V.', 'Санне В.'), role: L('Amsterdam', 'Амстердам') },
            { quote: L('My skin drinks the water cream and asks for nothing else all day.', 'Кожа выпивает water cream и больше ничего не просит весь день.'), author: L('Irina M.', 'Ирина М.'), role: L('Rotterdam', 'Роттердам') },
            { quote: L('Ordered Monday, refilled my empties Friday — plastic-free box, paper tape.', 'Заказал в понедельник, в пятницу пополнила запасы — коробка без пластика, бумажный скотч.'), author: L('Lotte B.', 'Лотте Б.'), role: L('Utrecht', 'Утрехт') },
          ],
        },
      }],
      ['cta', {
        style: { background: 'primary', paddingY: 'xl' },
        props: { heading: L('Find your ritual in three steps.', 'Найдите свой ритуал в три шага.'), text: L('Cleanse, treat, seal — a routine that takes four minutes.', 'Очистить, нанести, запечатать — ритуал занимает четыре минуты.'), cta: { label: L('Build the routine', 'Собрать ритуал'), href: '/shop' } },
      }],
    ]),
    page('shop', ['Shop — НЕКТАР bestsellers', 'Магазин — хиты НЕКТАР'], ['All six formulas with prices. Free shipping from €50.', 'Все шесть формул с ценами. Бесплатная доставка от 50 €.'], [
      pageHero(L, ['Catalogue', 'Каталог'], ['The full shelf', 'Вся полка'], ['Prices include VAT. Free shipping from €50.', 'Цены с НДС. Бесплатная доставка от 50 €.']),
      ['catalog', { props: { collection: 'products', limit: 0, showPrice: true, variant: 'cards' } }],
      ['faq', {
        style: { background: 'surface', paddingY: 'lg' },
        props: {
          eyebrow: L('Good to know', 'Полезно знать'),
          heading: L('Before you order', 'Перед заказом'),
          items: [
            { q: L('How long does a jar last?', 'Как долго хватает баночки?'), a: L('About eight weeks with daily morning and evening use.', 'Около восьми недель при ежедневном использовании утром и вечером.') },
            { q: L('Is the packaging recyclable?', 'Упаковка перерабатывается?'), a: L('Glass, aluminium and paper only. Rinse and toss in the recycling bin.', 'Только стекло, алюминий и бумага. Промойте и отправьте в переработку.') },
            { q: L('What if the formula does not suit me?', 'Что если формула не подошла?'), a: L('30-day open-jar guarantee: a full refund, even if you started it.', '30 дней гарантии на вскрытую банку: полный возврат, даже если вы начали пользоваться.') },
          ],
        },
      }],
    ]),
    page('about', ['About НЕКТАР', 'О НЕКТАР'], ['From a kitchen shelf to a certified lab — the slow story of slow cosmetics.', 'С кухонной полки до сертифицированной лаборатории — медленная история медленной косметики.'], [
      pageHero(L, ['Story', 'История'], ['Slow is the whole point.', 'Медленность — весь смысл.'], ['Why we release fewer formulas than anyone else in the niche.', 'Почему мы выпускаем меньше формул, чем кто-либо в нише.']),
      ['about', {
        props: {
          eyebrow: L('Craft', 'Крафт'),
          heading: L('Stirred, poured, labelled by hand.', 'Размешано, разлито, промаркировано вручную.'),
          body: L('Every batch is under two hundred units. Each jar carries the initials of the person who filled it and the batch number you can trace back to the lab notebook.\n\nWe would rather sell out than scale the formula down.', 'Каждая партия — меньше двухсот единиц. На каждой баночке инициалы того, кто её наполнил, и номер партии, который ведёт в лабораторный журнал.\n\nМы лучше распродадимся, чем упростим формулу.'),
          image: IMG('/assets/img/nectar-about.webp', ['НЕКТАР body lotion in hand', 'Лосьон НЕКТАР в руке'], 178, 173)(L),
        },
      }],
      ['cta', {
        style: { background: 'surface', paddingY: 'lg' },
        props: { heading: L('Taste the textures', 'Попробуйте текстуры'), text: L('Start with the bestseller trio — most people do.', 'Начните с тройки хитов — так делают большинство.'), cta: { label: L('Shop bestsellers', 'Купить хиты'), href: '/shop' } },
      }],
    ]),
    page('contact', ['Contact НЕКТАР', 'Контакты НЕКТАР'], ['Questions about formulas, orders or wholesale — we reply within a day.', 'Вопросы о формулах, заказах или опте — отвечаем в течение дня.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Write to the lab.', 'Напишите в лабораторию.']),
      ['contact', { variant: 'cards', props: { heading: L('Send a message', 'Отправить сообщение'), form: 'contact' } }],
    ]),
  ],
});

const nectarBuild = (opts = {}) => {
  const site = buildTemplate(nectarDecl, { locales: opts.locales, name: opts.name });
  site.assets.push(
    { path: '/assets/img/nectar-hero.webp', mime: 'image/webp', data: prismPhotos['hero'] },
    { path: '/assets/img/nectar-water-cream.webp', mime: 'image/webp', data: prismPhotos['water-cream'] },
    { path: '/assets/img/nectar-vitamin-serum.webp', mime: 'image/webp', data: prismPhotos['vitamin-serum'] },
    { path: '/assets/img/nectar-barrier-cream.webp', mime: 'image/webp', data: prismPhotos['barrier-cream'] },
    { path: '/assets/img/nectar-daily-cleanser.webp', mime: 'image/webp', data: prismPhotos['daily-cleanser'] },
    { path: '/assets/img/nectar-rose-mist.webp', mime: 'image/webp', data: prismPhotos['rose-mist'] },
    { path: '/assets/img/nectar-body-lotion.webp', mime: 'image/webp', data: prismPhotos['body-lotion'] },
    { path: '/assets/img/nectar-about.webp', mime: 'image/webp', data: prismPhotos['body-lotion'] },
    { path: '/assets/img/nectar-texture-cream.webp', mime: 'image/webp', data: prismPhotos['hero-cream'] },
    { path: '/assets/img/nectar-texture-dropper.webp', mime: 'image/webp', data: prismPhotos['hero-dropper'] },
    { path: '/assets/img/nectar-texture-mist.webp', mime: 'image/webp', data: prismPhotos['hero-mist'] },
    { path: '/assets/img/nectar-texture-tube.webp', mime: 'image/webp', data: prismPhotos['hero-tube'] },
  );
  return site;
};

/** Шаблоны серии «drop». */
export const DROP_TEMPLATES = [
  {
    id: 'shop-street-pulse',
    category: 'ecommerce',
    name: { ru: 'PULSE — магазин стритвира', en: 'PULSE — streetwear store' },
    description: {
      ru: 'Дроп-культура кроссовок и одежды: кислотный лайм на графите, типографика, лимитированные выпуски, список раннего доступа.',
      en: 'Sneaker and apparel drop culture: acid lime on graphite, bold typography, limited runs and an early-access list.',
    },
    build: (opts) => pulseBuild(opts),
  },
  {
    id: 'shop-organic-nectar',
    category: 'ecommerce',
    name: { ru: 'НЕКТАР — органический уход', en: 'НЕКТАР — organic skincare' },
    description: {
      ru: 'Тёплый editorial для косметики: крем и терракота, реальные фото товаров и текстур, ритуал в три шага, 30-дневная гарантия.',
      en: 'Warm editorial for skincare: cream and terracotta, real product and texture photography, a three-step ritual, 30-day guarantee.',
    },
    build: (opts) => nectarBuild(opts),
  },
];
