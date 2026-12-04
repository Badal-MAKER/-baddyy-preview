/**
 * Catalogue wave 3 (30.11.2026): owner-specified templates, +2 per category, one brief per template
 * (see docs/CATALOG_W3.md). Companies, parts, prices and terms are fictional and marked as demo;
 * images are generated from theme colours (src/core/art.ts) and can be replaced in the editor.
 */
import { buildTemplate, type TemplateDecl, type TemplateInfo, type Tx } from './build';
import type { Site } from '../schema';
import { field, formOf, img, item, link, page, pageHero, person, plan, post, postsCol, product, productsCol, qa, service, stat, step, type P, type SectionDecl } from './helpers';

type Colors = Site['theme']['colors'];
const palette = (bg: string, surface: string, text: string, muted: string, primary: string, secondary: string, accent: string): Colors =>
  ({ background: bg, surface, text, muted, primary, secondary, accent });
const q = (v: string) => encodeURIComponent(v);

// ================================================================== B2B

/**
 * Components supplier (brief 1): light technical showcase, large part photo, dense card grid.
 * Pages (exactly 5): / · /catalog · /catalog/<part> (one fully filled part) · /delivery · /quote.
 * Categories → quote with the category pre-filled; article-number search over the catalogue;
 * part card with units and an editable photo; the card's action passes article + quantity to the quote form.
 */
const ARTICLE = 'KMP-LB20-P';
const components = (L: Tx): TemplateDecl => {
  const quoteHref = `/quote?article=${q(ARTICLE)}&qty=100`;
  const base = product(L, 'lb20-polymer-linear-bearing',
      [`${ARTICLE} · Polymer linear bearing, Ø 20 mm`, `${ARTICLE} · Полимерный линейный подшипник, Ø 20 мм`],
      [`Article ${ARTICLE}. Self-lubricating plain bearing for Ø 20 mm shafts, aluminium housing. Unit: piece (pcs). Demo data.`, `Артикул ${ARTICLE}. Самосмазывающийся подшипник скольжения для валов Ø 20 мм, алюминиевый корпус. Единица: штука (шт.). Демо-данные.`],
      'Linear bearings', '€4.80 / pcs · demo price', 4.8, 'product', 701,
      [
        `Article ${ARTICLE}. Self-lubricating plain bearing for Ø 20 mm shafts, aluminium housing. Unit: piece (pcs). Demo data.\n\n` +
        '## Dimensions (mm)\n\n' +
        'Shaft diameter d1 — 20 mm · Outer diameter d2 — 32 mm · Length L — 45 mm · Mounting hole pitch — 25 mm · Weight — 38 g per piece\n\n' +
        '## Materials\n\n' +
        'Liner — polymer blend KM-P7 (self-lubricating, no grease) · Housing — anodised aluminium EN AW-6082 · Seal — none (dust-tolerant liner)\n\n' +
        '## Operating limits\n\n' +
        'Temperature −40 … +90 °C · Max. surface speed 1.5 m/s · Max. static load 2,400 N\n\n' +
        '## Ordering\n\n' +
        'Sold per piece (pcs). Minimum order 10 pcs; packs of 10. Lead time from stock 2 working days. Prices on request depend on quantity — the figure shown is a demo value.',
        `Артикул ${ARTICLE}. Самосмазывающийся подшипник скольжения для валов Ø 20 мм, алюминиевый корпус. Единица: штука (шт.). Демо-данные.\n\n` +
        '## Размеры (мм)\n\n' +
        'Диаметр вала d1 — 20 мм · Наружный диаметр d2 — 32 мм · Длина L — 45 мм · Шаг крепёжных отверстий — 25 мм · Масса — 38 г на штуку\n\n' +
        '## Материалы\n\n' +
        'Вкладыш — полимерная смесь KM-P7 (самосмазывающаяся, без смазки) · Корпус — анодированный алюминий EN AW-6082 · Уплотнение — нет (вкладыш устойчив к пыли)\n\n' +
        '## Условия работы\n\n' +
        'Температура −40 … +90 °C · Макс. скорость скольжения 1,5 м/с · Макс. статическая нагрузка 2400 Н\n\n' +
        '## Заказ\n\n' +
        'Продаётся поштучно (шт.). Минимальный заказ 10 шт.; упаковка по 10. Срок со склада 2 рабочих дня. Цена зависит от количества и даётся по запросу — показанная цифра демонстрационная.',
      ], 'EUR');
  const part = { ...base, data: { ...base.data, cta: { label: L('Request a price for this part', 'Запросить цену на деталь'), href: quoteHref } } };
  const catalogue = productsCol(L, 'catalog', ['Catalogue', 'Каталог'], [part]);
  const cat = (icon: string, en: string, ru: string, text: P) => service(L, icon, [en, ru], text, [['Request parts in this category', 'Запросить детали этой категории'], `/quote?category=${q(en)}`]);
  const categories = [
    cat('box', 'Linear bearings', 'Линейные подшипники', ['Polymer and ball bearings for Ø 6–50 mm shafts.', 'Полимерные и шариковые подшипники для валов Ø 6–50 мм.']),
    cat('cpu', 'Shafts and rails', 'Валы и рельсы', ['Hardened shafts and aluminium rails cut to length.', 'Закалённые валы и алюминиевые рельсы в размер.']),
    cat('bolt', 'Drive components', 'Приводные компоненты', ['Lead screws, nuts, couplings and belts.', 'Ходовые винты, гайки, муфты и ремни.']),
    cat('spark', 'Plain bearings', 'Подшипники скольжения', ['Sleeve and flange bushings, metric and inch.', 'Втулки и фланцевые втулки, метрические и дюймовые.']),
    cat('factory', 'Cable carriers', 'Кабель-каналы', ['Energy chains and strain-relief clamps.', 'Энергоцепи и зажимы для разгрузки кабеля.']),
    cat('check', 'Fasteners and mounts', 'Крепёж и кронштейны', ['Brackets, end supports and mounting kits.', 'Кронштейны, опоры валов и монтажные наборы.']),
  ];
  return {
    id: 'b2b-components-supplier',
    name: 'Kestrel Motion Parts',
    preset: 'paper',
    themePatch: { colors: palette('#F7F5F0', '#FFFFFF', '#20252B', '#545A61', '#A53F22', '#2A3038', '#A53F22'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'sm', spacing: 'compact', container: 1320 },
    orgType: 'Store',
    adminPreset: 'catalog',
    org: { phone: '+49 221 555 0710', address: 'Industriestraße 12, Köln (demo address)' },
    header: { variant: 'default', props: { phone: L('+49 221 555 0710') } },
    footer: { variant: 'columns', props: { text: L('Motion components for machine builders. Demo content: company, parts, prices and terms are fictional.', 'Компоненты движения для машиностроителей. Демо-контент: компания, детали, цены и условия вымышлены.') } },
    nav: [['/catalog', 'Catalogue', 'Каталог'], ['/delivery', 'Delivery', 'Доставка'], ['/quote', 'Request a price', 'Запрос цены']],
    pages: [
      page('', ['Kestrel Motion Parts — linear bearings, shafts and drives', 'Kestrel Motion Parts — подшипники, валы и приводы'], ['Motion components for machine builders: linear bearings, shafts, drives and cable carriers. Search by article number and request a price for your quantity.', 'Компоненты движения для машиностроителей: подшипники, валы, приводы и кабель-каналы. Поиск по артикулу и запрос цены на нужное количество.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Motion components · from stock', 'Компоненты движения · со склада'), heading: L('Parts for moving machines, shipped in two days', 'Детали для подвижных механизмов — отгрузка за два дня'), subheading: L('Bearings, shafts, drives and cable carriers for machine builders. Find a part by article number and request a price for your quantity.', 'Подшипники, валы, приводы и кабель-каналы для машиностроителей. Найдите деталь по артикулу и запросите цену на ваше количество.'), primaryCta: link(L, ['Open the catalogue', 'Открыть каталог'], '/catalog'), secondaryCta: link(L, ['Request a price', 'Запросить цену'], '/quote'), image: img(L, 'product', 700, ['Polymer linear bearing on an aluminium shaft', 'Полимерный линейный подшипник на алюминиевом валу'], true) } }],
        ['search', { variant: 'default', props: { eyebrow: L('Article search', 'Поиск по артикулу'), heading: L('Know the article number? Start here', 'Знаете артикул? Начните отсюда'), collection: 'catalog', placeholder: L(`Article number, e.g. ${ARTICLE}`, `Артикул, например ${ARTICLE}`), emptyText: L('No part with this article yet — send the number with a price request and we check stock.', 'Детали с таким артикулом пока нет — пришлите номер в запросе цены, мы проверим наличие.') }, style: { background: 'surface', paddingY: 'md', columns: 1, align: 'left' } }],
        ['services', { variant: 'cards', props: { eyebrow: L('Categories', 'Категории'), heading: L('Six product families', 'Шесть товарных групп'), items: categories }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['catalog', { variant: 'cards', props: { eyebrow: L('Featured part', 'Деталь в фокусе'), heading: L('From the catalogue', 'Из каталога'), collection: 'catalog', limit: 3, showPrice: true, allLink: link(L, ['Full catalogue', 'Весь каталог'], '/catalog') } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How ordering works', 'Как устроен заказ'), heading: L('Request, confirm, dispatch', 'Запрос, подтверждение, отгрузка'), items: [
          step(L, ['Send article and quantity', 'Пришлите артикул и количество'], ['From a part card or the request form.', 'С карточки детали или через форму запроса.']),
          step(L, ['Get a confirmed price', 'Получите подтверждённую цену'], ['By email within one working day, with stock and lead time.', 'По эл. почте в течение рабочего дня, с наличием и сроком.']),
          step(L, ['Confirm the order', 'Подтвердите заказ'], ['Reply to the quote; we send an invoice.', 'Ответьте на предложение — пришлём счёт.']),
          step(L, ['Dispatch', 'Отгрузка'], ['Parts from stock leave within two working days.', 'Детали со склада уходят в течение двух рабочих дней.']),
        ] } }],
        ['cta', { variant: 'centered', props: { heading: L('Need a part that is not listed?', 'Нужной детали нет в каталоге?'), text: L('Send a drawing or an article number from another supplier; we suggest an equivalent.', 'Пришлите чертёж или артикул другого поставщика — предложим аналог.'), cta: link(L, ['Request a price', 'Запросить цену'], '/quote') } }],
      ]),
      page('catalog', ['Catalogue — Kestrel Motion Parts', 'Каталог — Kestrel Motion Parts'], ['Search the Kestrel Motion Parts catalogue by article number or category: linear bearings, shafts and rails, drives, plain bearings, cable carriers and mounts.', 'Поиск по каталогу Kestrel Motion Parts по артикулу или категории: подшипники, валы и рельсы, приводы, втулки, кабель-каналы и крепёж.'], [
        pageHero(L, ['Catalogue', 'Каталог'], ['Find a part', 'Найдите деталь'], ['Search by article number or filter by category. Open a part for dimensions, materials and units.', 'Ищите по артикулу или фильтруйте по категории. Откройте деталь — там размеры, материалы и единицы измерения.']),
        ['search', { variant: 'sidebar', props: { heading: L('Parts', 'Детали'), collection: 'catalog', placeholder: L('Search by article number or name', 'Поиск по артикулу или названию'), emptyText: L('Nothing found. Send the article number with a price request and we check stock.', 'Ничего не найдено. Пришлите артикул в запросе цены — проверим наличие.') } }],
        ['services', { variant: 'cards', props: { heading: L('Browse by category', 'Категории'), intro: L('Each category opens a price request with the category filled in.', 'Каждая категория открывает запрос цены с уже указанной категорией.'), items: categories }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
      ]),
      page('delivery', ['Delivery and terms — Kestrel Motion Parts', 'Доставка и условия — Kestrel Motion Parts'], ['How Kestrel Motion Parts delivers: dispatch from stock in two working days, carriers and costs, minimum order, packaging and returns. Demo terms.', 'Как доставляет Kestrel Motion Parts: отгрузка со склада за два рабочих дня, перевозчики и стоимость, минимальный заказ, упаковка и возврат. Демо-условия.'], [
        pageHero(L, ['Delivery', 'Доставка'], ['Delivery and terms', 'Доставка и условия'], ['Demo terms — replace them with your own in the editor.', 'Демо-условия — замените своими в редакторе.']),
        ['features', { variant: 'cards', props: { heading: L('Shipping', 'Отправка'), items: [
          item(L, 'truck', ['Dispatch in 2 working days', 'Отгрузка за 2 рабочих дня'], ['For parts in stock; custom lengths 5 working days.', 'Для деталей со склада; нестандартная длина — 5 рабочих дней.']),
          item(L, 'globe', ['EU and UK by parcel carrier', 'ЕС и Великобритания — курьером'], ['Tracked parcels up to 30 kg; pallets on request.', 'Отслеживаемые посылки до 30 кг; паллеты по запросу.']),
          item(L, 'box', ['Packed per article', 'Упаковка по артикулу'], ['Bags of 10 pcs, labelled with article and quantity.', 'Пакеты по 10 шт. с этикеткой артикула и количества.']),
          item(L, 'clock', ['Order cut-off 14:00 CET', 'Приём заказов до 14:00 CET'], ['Confirmed orders after the cut-off ship the next day.', 'Заказы, подтверждённые позже, уходят на следующий день.']),
        ] } }],
        ['faq', { variant: 'two-column', props: { heading: L('Terms', 'Условия'), items: [
          qa(L, ['What does delivery cost?', 'Сколько стоит доставка?'], ['Quoted with your price: by weight and country. Demo example: €9 for a parcel to Germany.', 'Указывается вместе с ценой: по весу и стране. Демо-пример: €9 за посылку по Германии.']),
          qa(L, ['Is there a minimum order?', 'Есть ли минимальный заказ?'], ['10 pcs per article for most parts; one pack.', 'Для большинства деталей 10 шт. на артикул — одна упаковка.']),
          qa(L, ['How do I pay?', 'Как оплатить?'], ['By invoice after you confirm the quote. Nothing is charged on this site.', 'По счёту после подтверждения предложения. На сайте оплата не принимается.']),
          qa(L, ['Can I return parts?', 'Можно вернуть детали?'], ['Unopened packs within 30 days; custom lengths cannot be returned.', 'Невскрытые упаковки — в течение 30 дней; детали нестандартной длины не возвращаются.']),
        ] } }],
      ]),
      page('quote', ['Request a price — Kestrel Motion Parts', 'Запрос цены — Kestrel Motion Parts'], ['Request a price from Kestrel Motion Parts: article number, quantity and delivery country. A confirmed price with stock and lead time comes by email.', 'Запросите цену в Kestrel Motion Parts: артикул, количество и страна доставки. Подтверждённая цена с наличием и сроком придёт по эл. почте за рабочий день.'], [
        pageHero(L, ['Request a price', 'Запрос цены'], ['Request a price', 'Запросите цену']),
        ['contact', { variant: 'split', props: { heading: L('Article and quantity', 'Артикул и количество'), intro: L('The request goes to the sales desk by email (and to the site admin on PHP / Next.js hosting). We reply with a confirmed price; nothing is ordered or charged until you confirm.', 'Запрос уходит в отдел продаж по эл. почте (и в админку сайта на хостинге PHP / Next.js). Мы ответим подтверждённой ценой; ничего не заказывается и не списывается, пока вы не подтвердите.'), form: 'quote' } }],
      ]),
    ],
    collections: [catalogue],
    forms: [formOf(L, 'quote', [
      field.name(L), field.email(L), field.text(L, 'company', ['Company', 'Компания'], true),
      field.text(L, 'article', ['Article number', 'Артикул'], true, 60),
      field.select(L, 'qty', ['Quantity, pcs', 'Количество, шт.'], ['10', '50', '100', '250', '500', '1000', 'Other'], true),
      field.text(L, 'qty_other', ['Other quantity, pcs (if “Other”)', 'Другое количество, шт. (если «Other»)'], false, 20),
      field.select(L, 'category', ['Category', 'Категория'], ['Linear bearings', 'Shafts and rails', 'Drive components', 'Plain bearings', 'Cable carriers', 'Fasteners and mounts']),
      field.text(L, 'country', ['Delivery country', 'Страна доставки'], true, 60),
      field.message(L, ['Notes (drawing reference, deadline…)', 'Комментарий (номер чертежа, срок…)'], false),
    ], ['Request a price', 'Запросить цену'], ['Thank you! Your request was received; the sales desk will email a confirmed price within one working day.', 'Спасибо! Запрос получен; отдел продаж пришлёт подтверждённую цену по эл. почте в течение рабочего дня.'])],
  };
};

/**
 * ArcVanta (brief 2): automation integrator, dark technical look. Home = hero variant "tabs" (42/58, three
 * working tabs: quality control, line control, modernisation; each switches photo, description, solution link
 * and editable photo annotations marked as demo). Exactly 6 pages: / · /solutions (anchors) · /industries ·
 * /projects (cases → related solution and request) · /about · /contact (request form; ?solution= pre-fills).
 */
const SOL = [
  { id: 'quality-control', en: 'Quality control', ru: 'Контроль качества' },
  { id: 'line-control', en: 'Line control', ru: 'Управление линией' },
  { id: 'modernisation', en: 'Modernisation', ru: 'Модернизация' },
] as const;
const arcvanta = (L: Tx): TemplateDecl => {
  const ask = (en: string) => `/contact?solution=${q(en)}`;
  const H = (t: P) => ({ kind: 'heading' as const, text: L(...t) });
  const T = (t: P) => ({ kind: 'text' as const, text: L(...t) });
  const B = (label: P, href: string, kind: 'button' | 'link' = 'button') => ({ kind, link: { label: L(...label), href } });
  const note = (label: P, value: P) => ({ label: L(...label), value: L(...value) });
  const tab = (i: number, title: P, text: P, n: number, alt: P, notes: ReturnType<typeof note>[]) => ({
    label: L(SOL[i]!.en, SOL[i]!.ru), title: L(...title), text: L(...text),
    image: img(L, 'industry', n, alt, i === 0), link: link(L, ['Open the solution', 'Открыть решение'], `/solutions#${SOL[i]!.id}`), notes,
  });
  /** One solution with its editable fields: task, line type, existing equipment, integration, expected result. */
  const solution = (i: number, summary: P, task: P, line: P, equipment: P, integration: P, result: P): SectionDecl => ['columns', {
    variant: 'wide-right', attrs: { id: SOL[i]!.id, className: '', data: {} },
    props: { eyebrow: L(`0${i + 1} · Solution`, `0${i + 1} · Решение`), heading: L(SOL[i]!.en, SOL[i]!.ru), cols: [
      { blocks: [T(summary), B(['Discuss the project', 'Обсудить проект'], ask(SOL[i]!.en))] },
      { blocks: [H(['Task', 'Задача']), T(task), H(['Line type', 'Тип линии']), T(line), H(['Existing equipment', 'Существующее оборудование']), T(equipment), H(['Integration', 'Способ интеграции']), T(integration), H(['Expected result (demo figures)', 'Ожидаемый результат (демо-показатели)']), T(result)] },
    ] },
    style: { background: i % 2 ? 'surface' : 'background', paddingY: 'lg', columns: 2, align: 'left' },
  }];
  /** One case: industry, initial task, implementation, demo result; links to the related solution and the request. */
  const caseStudy = (k: number, sol: number, title: P, intro: P, industry: P, task: P, impl: P, result: P): SectionDecl => ['columns', {
    variant: 'wide-right', attrs: { id: `case-${k}`, className: '', data: {} },
    props: { eyebrow: L(`Case 0${k}`, `Кейс 0${k}`), heading: L(...title), cols: [
      { blocks: [T(intro), B([`Related solution: ${SOL[sol]!.en}`, `Связанное решение: ${SOL[sol]!.ru}`], `/solutions#${SOL[sol]!.id}`, 'link'), B(['Discuss a similar project', 'Обсудить похожий проект'], ask(SOL[sol]!.en))] },
      { blocks: [H(['Industry', 'Отрасль']), T(industry), H(['Initial task', 'Исходная задача']), T(task), H(['Implementation', 'Внедрение']), T(impl), H(['Result (demo)', 'Результат (демо)']), T(result)] },
    ] },
    style: { background: k % 2 ? 'background' : 'surface', paddingY: 'lg', columns: 2, align: 'left' },
  }];
  return {
    id: 'b2b-automation-integrator',
    name: 'ArcVanta',
    preset: 'midnight',
    themePatch: { colors: palette('#081E22', '#0E2A2F', '#EDF8F4', '#A3C2B9', '#76E8C2', '#123A40', '#76E8C2'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'none', spacing: 'comfortable', container: 1360 },
    orgType: 'Corporation',
    org: { phone: '+31 40 555 0820', address: 'Strijp-T, Eindhoven (demo address)' },
    header: { variant: 'default' },
    footer: { variant: 'columns', props: { text: L('Inspection, line control and retrofit for production lines. Demo content: company, figures and cases are fictional.', 'Контроль качества, управление и модернизация производственных линий. Демо-контент: компания, показатели и кейсы вымышлены.') } },
    nav: [['/solutions', 'Solutions', 'Решения'], ['/industries', 'Industries', 'Отрасли'], ['/projects', 'Projects', 'Кейсы'], ['/about', 'About', 'О компании'], ['/contact', 'Discuss a project', 'Обсудить проект']],
    pages: [
      page('', ['ArcVanta — inspection, line control and retrofit', 'ArcVanta — контроль, управление и модернизация линий'], ['ArcVanta integrates machine-vision inspection, line control software and retrofits into running production lines. Pick a solution and discuss your project.', 'ArcVanta внедряет машинное зрение, управление линией и модернизацию на работающих производствах. Выберите решение и обсудите проект.'], [
        ['hero', { variant: 'tabs', props: {
          eyebrow: L('Automation integrator · EU', 'Интегратор автоматизации · ЕС'),
          heading: L('Production lines that check, steer and upgrade themselves', 'Линии, которые сами проверяют, управляют и обновляются'),
          subheading: L('We add inspection, control and new equipment to lines that are already running — without stopping your output for weeks.', 'Добавляем контроль, управление и новое оборудование на уже работающие линии — без многонедельной остановки выпуска.'),
          tabs: [
            tab(0, ['Inline machine-vision inspection', 'Машинное зрение прямо на линии'], ['Cameras and an inspection station check every part at line speed and reject defects before packing.', 'Камеры и станция контроля проверяют каждую деталь на скорости линии и отбраковывают дефекты до упаковки.'], 800, ['Robotic line with an inspection station', 'Роботизированная линия со станцией контроля'], [note(['Station', 'Станция'], ['QC-02 vision', 'QC-02 зрение']), note(['Cycle', 'Цикл'], ['0.8 s · demo', '0,8 с · демо']), note(['Defects caught', 'Найдено дефектов'], ['99.2 % · demo', '99,2 % · демо'])]),
            tab(1, ['One view of the whole line', 'Вся линия в одном окне'], ['Line control software links PLCs, robots and conveyors, balances buffers and shows OEE live.', 'ПО управления связывает ПЛК, роботов и конвейеры, балансирует буферы и показывает OEE в реальном времени.'], 801, ['Control room screen over a robotic line', 'Экран управления над роботизированной линией'], [note(['Line', 'Линия'], ['L3 · 6 cells', 'L3 · 6 ячеек']), note(['OEE', 'OEE'], ['78 % → 86 % · demo', '78 % → 86 % · демо'])]),
            tab(2, ['Retrofit instead of replacement', 'Модернизация вместо замены'], ['New drives, sensors and robot cells added to existing machines in planned shutdown windows.', 'Новые приводы, датчики и роботизированные ячейки на существующих станках — в плановые окна остановки.'], 802, ['Older machine with a new robot cell', 'Станок с новой роботизированной ячейкой'], [note(['Shutdown', 'Остановка'], ['2 weekends · demo', '2 выходных · демо']), note(['Machines kept', 'Станков сохранено'], ['14 of 16 · demo', '14 из 16 · демо'])]),
          ],
        } }],
        ['stats', { variant: 'band', props: { items: [stat(L, '120+', ['lines automated', 'автоматизированных линий']), stat(L, '0.8 s', ['typical inspection cycle', 'типовой цикл контроля']), stat(L, '6 wks', ['median go-live', 'медианный срок запуска']), stat(L, '24/7', ['remote support', 'удалённая поддержка'])] }, style: { background: 'secondary', paddingY: 'lg', columns: 4, align: 'center' } }],
        ['services', { variant: 'cards', props: { eyebrow: L('Solutions', 'Решения'), heading: L('Three ways we improve a running line', 'Три способа улучшить работающую линию'), items: [
          service(L, 'check', ['Quality control', 'Контроль качества'], ['Machine vision and measurement stations inline.', 'Машинное зрение и измерительные станции на линии.'], [['Quality control', 'Контроль качества'], '/solutions#quality-control']),
          service(L, 'chart', ['Line control', 'Управление линией'], ['Software that links machines, buffers and people.', 'ПО, которое связывает станки, буферы и людей.'], [['Line control', 'Управление линией'], '/solutions#line-control']),
          service(L, 'bolt', ['Modernisation', 'Модернизация'], ['Retrofits that keep the machines you trust.', 'Модернизация, которая сохраняет проверенные станки.'], [['Modernisation', 'Модернизация'], '/solutions#modernisation']),
        ] } }],
        ['process', { variant: 'timeline', props: { eyebrow: L('From brief to go-live', 'От задачи до запуска'), heading: L('How a project runs', 'Как идёт проект'), items: [
          step(L, ['Line audit', 'Аудит линии'], ['Two days on site: cycle times, stops, defects.', 'Два дня на площадке: циклы, остановки, дефекты.'], ['Week 1', 'Неделя 1']),
          step(L, ['Concept and fixed price', 'Концепция и фиксированная цена'], ['Layout, equipment list and a go-live date.', 'Схема, перечень оборудования и дата запуска.'], ['Weeks 2–3', 'Недели 2–3']),
          step(L, ['Build and test', 'Сборка и испытания'], ['Factory acceptance test in our workshop.', 'Заводские испытания в нашей мастерской.'], ['Weeks 4–8', 'Недели 4–8']),
          step(L, ['Install in a shutdown window', 'Монтаж в окно остановки'], ['Weekend installation, ramp-up support on site.', 'Монтаж в выходные, сопровождение выхода на режим.'], ['Week 9', 'Неделя 9']),
        ] } }],
        ['cta', { variant: 'banner', props: { heading: L('Have a line that needs to do more?', 'Линии нужно делать больше?'), text: L('Tell us the line type and the task; an engineer replies within two working days.', 'Опишите тип линии и задачу — инженер ответит в течение двух рабочих дней.'), cta: link(L, ['Discuss a project', 'Обсудить проект'], '/contact') } }],
      ]),
      page('solutions', ['Solutions — ArcVanta', 'Решения — ArcVanta'], ['ArcVanta solutions: inline quality control with machine vision, line control software and retrofits — task, line type, integration and expected result.', 'Решения ArcVanta: контроль качества машинным зрением, ПО управления линией и модернизация станков — задача, тип линии, интеграция и ожидаемый результат.'], [
        pageHero(L, ['Solutions', 'Решения'], ['Three solutions for running lines', 'Три решения для работающих линий'], ['Jump to: quality control · line control · modernisation. Every solution starts with a two-day line audit.', 'Перейти: контроль качества · управление линией · модернизация. Каждое решение начинается с двухдневного аудита линии.']),
        solution(0, ['Inspection stations with cameras, lighting and measurement that check every part at line speed and reject defects automatically.', 'Станции контроля с камерами, подсветкой и измерением: проверяют каждую деталь на скорости линии и автоматически отбраковывают дефекты.'],
          ['Catch surface and dimension defects before packing, without slowing the line.', 'Ловить дефекты поверхности и размеров до упаковки, не замедляя линию.'],
          ['Discrete assembly and packaging lines, 20–120 parts per minute.', 'Дискретная сборка и упаковка, 20–120 деталей в минуту.'],
          ['Existing conveyors and PLCs stay; we add a station and a reject gate.', 'Конвейеры и ПЛК остаются; добавляем станцию и отбраковщик.'],
          ['Station connects to the PLC over industrial Ethernet; results go to your MES or a CSV export.', 'Станция подключается к ПЛК по промышленному Ethernet; результаты — в MES или выгрузку CSV.'],
          ['Demo: 99.2 % of defects caught, 0.8 s inspection cycle, false rejects under 0.5 %.', 'Демо: 99,2 % дефектов найдено, цикл 0,8 с, ложная отбраковка менее 0,5 %.']),
        solution(1, ['Software that links machines, robots and conveyors, balances buffers and shows OEE and stops in real time.', 'ПО, которое связывает станки, роботов и конвейеры, балансирует буферы и показывает OEE и простои в реальном времени.'],
          ['See where the line loses time and steer it from one screen.', 'Видеть, где линия теряет время, и управлять ею с одного экрана.'],
          ['Multi-cell lines with robots, conveyors and buffers.', 'Многоячеечные линии с роботами, конвейерами и буферами.'],
          ['PLCs from several vendors, robots, existing SCADA.', 'ПЛК разных производителей, роботы, существующая SCADA.'],
          ['Read-only connection first, then control functions after sign-off.', 'Сначала подключение только на чтение, затем функции управления после согласования.'],
          ['Demo: OEE from 78 % to 86 % within three months.', 'Демо: OEE с 78 % до 86 % за три месяца.']),
        solution(2, ['New drives, sensors and robot cells added to machines you already trust, installed in planned shutdown windows.', 'Новые приводы, датчики и роботизированные ячейки на станках, которым вы доверяете, — монтаж в плановые окна остановки.'],
          ['Extend machine life and add automation without buying a new line.', 'Продлить жизнь станков и добавить автоматизацию без покупки новой линии.'],
          ['Older machining, pressing and assembly equipment.', 'Старое оборудование для обработки, прессования и сборки.'],
          ['Machines 10–30 years old with obsolete controls.', 'Станки 10–30 лет с устаревшим управлением.'],
          ['New control cabinet and safety, robot cell docked to the machine.', 'Новый шкаф управления и безопасность, робот-ячейка пристыкована к станку.'],
          ['Demo: 14 of 16 machines kept, installation over two weekends.', 'Демо: 14 из 16 станков сохранены, монтаж за два выходных.']),
      ]),
      page('industries', ['Industries — ArcVanta', 'Отрасли — ArcVanta'], ['Industries ArcVanta automates: automotive suppliers, food and beverage packaging, electronics, pharmaceuticals, metalworking and logistics centres.', 'Отрасли, которые автоматизирует ArcVanta: автокомпоненты, упаковка продуктов и напитков, электроника, фармацевтика, металлообработка и логистика.'], [
        pageHero(L, ['Industries', 'Отрасли'], ['Where our lines run', 'Где работают наши линии']),
        ['services', { variant: 'cards', props: { heading: L('Industries and typical solutions', 'Отрасли и типовые решения'), items: [
          service(L, 'truck', ['Automotive suppliers', 'Автокомпоненты'], ['Dimension checks and traceability for safety parts.', 'Контроль размеров и прослеживаемость для деталей безопасности.'], [['Quality control', 'Контроль качества'], '/solutions#quality-control']),
          service(L, 'utensils', ['Food and beverage', 'Продукты и напитки'], ['Label, seal and fill-level inspection.', 'Контроль этикеток, укупорки и уровня наполнения.'], [['Quality control', 'Контроль качества'], '/solutions#quality-control']),
          service(L, 'cpu', ['Electronics', 'Электроника'], ['Line balancing for high-mix assembly.', 'Балансировка линий для мелкосерийной сборки.'], [['Line control', 'Управление линией'], '/solutions#line-control']),
          service(L, 'medical', ['Pharmaceuticals', 'Фармацевтика'], ['Validated inspection and batch records.', 'Валидируемый контроль и записи по партиям.'], [['Quality control', 'Контроль качества'], '/solutions#quality-control']),
          service(L, 'factory', ['Metalworking', 'Металлообработка'], ['Robot loading for existing machine tools.', 'Роботизированная загрузка существующих станков.'], [['Modernisation', 'Модернизация'], '/solutions#modernisation']),
          service(L, 'box', ['Logistics centres', 'Логистические центры'], ['Conveyor control and sorting.', 'Управление конвейерами и сортировкой.'], [['Line control', 'Управление линией'], '/solutions#line-control']),
        ] } }],
      ]),
      page('projects', ['Projects — ArcVanta', 'Кейсы — ArcVanta'], ['ArcVanta projects: inspection for a brake-parts supplier, line control at a beverage plant and a press-shop retrofit — task, implementation, demo results.', 'Кейсы ArcVanta: контроль для поставщика тормозных деталей, управление линией на заводе напитков и модернизация прессового цеха — задача и демо-результат.'], [
        pageHero(L, ['Projects', 'Кейсы'], ['Selected projects', 'Избранные кейсы'], ['Projects and figures are demo examples.', 'Кейсы и показатели — демонстрационные примеры.']),
        caseStudy(1, 0, ['Inline inspection for brake components', 'Контроль тормозных компонентов на линии'], ['A supplier needed every caliper bracket checked without slowing a 60-parts-per-minute line.', 'Поставщику нужно было проверять каждый кронштейн суппорта без замедления линии на 60 деталей в минуту.'],
          ['Automotive supplier', 'Поставщик автокомпонентов'], ['Manual sampling missed porosity defects that customers found.', 'Выборочный ручной контроль пропускал поры, которые находили клиенты.'], ['Two vision stations and a reject gate, connected to the existing PLC; installed over one weekend.', 'Две станции зрения и отбраковщик, подключённые к существующему ПЛК; монтаж за выходные.'], ['Demo: customer complaints down 90 % in six months.', 'Демо: жалобы клиентов −90 % за полгода.']),
        caseStudy(2, 1, ['One screen for a bottling hall', 'Один экран для цеха розлива'], ['A beverage plant ran four filling lines with separate controls and no shared view of stops.', 'На заводе напитков четыре линии розлива управлялись отдельно, без общей картины простоев.'],
          ['Food and beverage', 'Продукты и напитки'], ['Stops were logged by hand; nobody knew which machine limited output.', 'Простои записывали вручную; никто не знал, какая машина ограничивает выпуск.'], ['Line control software over the existing PLCs, buffer balancing and an OEE board per shift.', 'ПО управления поверх существующих ПЛК, балансировка буферов и табло OEE по сменам.'], ['Demo: OEE from 74 % to 84 %.', 'Демо: OEE с 74 % до 84 %.']),
        caseStudy(3, 2, ['Retrofit of a press shop', 'Модернизация прессового цеха'], ['A metal stamping plant wanted robot loading without replacing twelve working presses.', 'Штамповочный завод хотел роботизированную загрузку без замены двенадцати исправных прессов.'],
          ['Metalworking', 'Металлообработка'], ['Manual loading limited output and caused injuries.', 'Ручная загрузка ограничивала выпуск и приводила к травмам.'], ['New safety controls and four robot cells docked to existing presses during planned shutdowns.', 'Новая система безопасности и четыре роботизированные ячейки у существующих прессов в плановые остановки.'], ['Demo: output +22 %, no lost-time injuries since go-live.', 'Демо: выпуск +22 %, без травм с потерей времени с момента запуска.']),
      ]),
      page('about', ['About ArcVanta — automation integrator', 'О компании ArcVanta — интегратор автоматизации'], ['About ArcVanta: an independent automation integrator with engineers in Eindhoven, how we work on running lines and the people who lead our projects.', 'О компании ArcVanta: независимый интегратор автоматизации с инженерами в Эйндховене, как мы работаем на действующих линиях и кто ведёт проекты.'], [
        pageHero(L, ['About', 'О компании'], ['Engineers who work on running lines', 'Инженеры, которые работают на действующих линиях'], undefined, 'editorial'),
        ['about', { variant: 'editorial', props: { heading: L('Independent of any one equipment brand', 'Независимы от производителей оборудования'), body: L('ArcVanta was founded by controls engineers who spent years on night shifts fixing lines. We choose cameras, robots and PLCs for your task, not for a quota, and we stay for the ramp-up.\n\nCompany facts on this page are demo content.', 'ArcVanta основали инженеры по автоматике, которые годами чинили линии в ночные смены. Мы подбираем камеры, роботов и ПЛК под вашу задачу, а не под план продаж, и остаёмся до выхода на режим.\n\nСведения о компании на этой странице — демо-контент.') } }],
        ['team', { variant: 'grid', props: { heading: L('Project leads', 'Руководители проектов'), items: [
          person(L, 23, ['Noor Haddad', 'Нур Хаддад'], ['Head of machine vision', 'Руководитель направления машинного зрения']),
          person(L, 24, ['Jesper Vos', 'Йеспер Вос'], ['Line control software', 'ПО управления линией']),
          person(L, 25, ['Ilse de Ruiter', 'Ильзе де Рёйтер'], ['Retrofit and safety', 'Модернизация и безопасность']),
        ] } }],
      ]),
      page('contact', ['Discuss a project — ArcVanta', 'Обсудить проект — ArcVanta'], ['Discuss an automation project with ArcVanta: choose a solution, describe the line and the task, and an engineer replies within two working days.', 'Обсудите проект автоматизации с ArcVanta: выберите решение, опишите линию и задачу — инженер ответит в течение двух рабочих дней.'], [
        pageHero(L, ['Discuss a project', 'Обсудить проект'], ['Tell us about your line', 'Расскажите о вашей линии']),
        ['contact', { variant: 'split', props: { heading: L('Project request', 'Заявка на проект'), intro: L('The request goes to our engineering team by email (and to the site admin on PHP / Next.js hosting). Success is shown only after the server confirms it.', 'Заявка уходит инженерам по эл. почте (и в админку сайта на хостинге PHP / Next.js). Успех показывается только после подтверждения сервера.'), form: 'project' } }],
      ]),
    ],
    forms: [formOf(L, 'project', [
      field.select(L, 'solution', ['Solution', 'Решение'], ['Quality control', 'Line control', 'Modernisation', 'Not sure yet'], true),
      field.select(L, 'industry', ['Industry', 'Отрасль'], ['Automotive', 'Food and beverage', 'Electronics', 'Pharmaceuticals', 'Metalworking', 'Logistics', 'Other'], true),
      field.text(L, 'line_type', ['Line type', 'Тип линии'], true, 120),
      field.message(L, ['Describe the task', 'Описание задачи'], true),
      field.text(L, 'deadline', ['Desired deadline', 'Желаемый срок'], false, 60),
      { ...field.email(L), label: L('Work email', 'Рабочий e-mail') },
    ], ['Discuss the project', 'Обсудить проект'], ['Thank you! Your request was received; an engineer will reply within two working days.', 'Спасибо! Заявка получена; инженер ответит в течение двух рабочих дней.'])],
  };
};

// ================================================================== SaaS / IT

/** Wave mark for Uptidal: original inline SVG (two strokes, turquoise → lavender), editable as the header logo. */
const WAVE_SVG = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 32"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#6DE0DC"/><stop offset="1" stop-color="#B7A9F7"/></linearGradient></defs><path d="M3 13c7-7 13-7 19 0s12 7 19 0 13-7 20 0" fill="none" stroke="url(#g)" stroke-width="4.5" stroke-linecap="round"/><path d="M3 23c7-7 13-7 19 0s12 7 19 0 13-7 20 0" fill="none" stroke="url(#g)" stroke-width="4.5" stroke-linecap="round" opacity=".75"/></svg>');

/**
 * Uptidal (brief SaaS-1): uptime monitoring + incident tracking + public status page, dark night theme.
 * Exactly 6 pages: / · /platform · /status (demo status) · /status/api-delay (one incident) · /pricing · /access.
 * Status board section (period 7/30 days, service filter, empty state) with local demo data marked as such;
 * real checks, live monitoring and notifications need a separate integration (not part of the template).
 */
const uptidal = (L: Tx): TemplateDecl => {
  const days30 = ['100', '99.99', '100', '100', '100', '100', '100', '100', '100', '100', '100', '100', '100', '99.95', '100', '100', '100', '100', '100', '100', '100', '99.72', '100', '100', '100', '100', '100', '100', '100', '100'].join(',');
  const days7 = ['100', '100', '100', '99.97', '100', '100', '100'].join(',');
  const svc = (name: P, uptime: string) => ({ name: L(...name), state: 'operational', stateText: L('Operational', 'Работает'), uptime: L(uptime) });
  const inc = (service: P, time: P, stage: 'detected' | 'fixing' | 'resolved', stageText: P, text: P, withLink: boolean) => ({
    service: L(...service), time: L(...time), stage, stageText: L(...stageText), text: L(...text),
    ...(withLink ? { link: link(L, ['Incident details', 'Подробности инцидента'], '/status/api-delay') } : {}),
  });
  const board = (variant: 'hero' | 'panel') => ({
    boardTitle: L('Uptidal status', 'Статус Uptidal'), demoLabel: L('Demonstration data', 'Демонстрационные данные'),
    state: 'operational', stateLabel: L('All systems operational', 'Все системы работают'), stateText: L('All monitored services are healthy.', 'Все отслеживаемые сервисы в норме.'),
    periodLabel: L('Period', 'Период'), threshold: 99.9, historyTitle: L('Status history', 'История доступности'),
    periods: [
      { label: L('7 days', '7 дней'), caption: L('Uptime over the last 7 days', 'Доступность за последние 7 дней'), uptime: L('99.996%', '99,996%'), uptimeLabel: L('Uptime', 'Доступность'), values: days7, from: L('Dec 26'), to: L('Jan 1'), summary: L('Demo: 99.996% uptime over 7 days; lowest day Dec 29 at 99.97%.', 'Демо: 99,996% за 7 дней; худший день 29 дек — 99,97%.') },
      { label: L('30 days', '30 дней'), caption: L('Uptime over the last 30 days', 'Доступность за последние 30 дней'), uptime: L('99.98%', '99,98%'), uptimeLabel: L('Uptime', 'Доступность'), values: days30, from: L('Dec 2'), to: L('Jan 1'), summary: L('Demo: 99.98% uptime over 30 days; one day below 99.9% (Dec 23, 99.72%).', 'Демо: 99,98% за 30 дней; один день ниже 99,9% (23 дек — 99,72%).') },
    ],
    services: [svc(['API', 'API'], '99.97%'), svc(['App', 'Приложение'], '100%'), svc(['Status page', 'Статус-страница'], '99.98%')],
    incidentsTitle: L('Incident timeline', 'Хронология инцидентов'), incidentsText: L('Recent incidents and resolutions', 'Последние инциденты и их устранение'),
    filterLabel: L('Service', 'Сервис'), allLabel: L('All services', 'Все сервисы'), emptyText: L('No incidents for this service in the demo period.', 'Для этого сервиса в демо-периоде инцидентов нет.'),
    incidents: [
      inc(['API', 'API'], ['Jan 1, 10:24 UTC', '1 янв, 10:24 UTC'], 'resolved', ['Resolved', 'Устранён'], ['API latency returned to normal. All systems healthy.', 'Задержка API вернулась к норме. Все системы в порядке.'], true),
      inc(['API', 'API'], ['Jan 1, 09:52 UTC', '1 янв, 09:52 UTC'], 'fixing', ['Fixing', 'Исправление'], ['Elevated latency on the API. A fix was applied and we are monitoring recovery.', 'Повышенная задержка API. Исправление применено, следим за восстановлением.'], true),
      inc(['Status page', 'Статус-страница'], ['Dec 18, 14:07 UTC', '18 дек, 14:07 UTC'], 'resolved', ['Resolved', 'Устранён'], ['Brief outage of the status page (7 minutes). Service restored and monitoring in place.', 'Кратковременная недоступность статус-страницы (7 минут). Работа восстановлена.'], false),
    ],
    ...(variant === 'hero' ? {
      heading: L('Know what’s down.', 'Узнайте, что недоступно.'), heading2: L('Show what’s fixed.', 'Покажите, что уже исправлено.'),
      subheading: L('Uptime monitoring, incident tracking and a public status page — so your team responds faster and users stay in the loop.', 'Мониторинг доступности, учёт инцидентов и публичная статус-страница — команда реагирует быстрее, а пользователи в курсе.'),
      primaryCta: link(L, ['Request access', 'Запросить доступ'], '/access'), secondaryCta: link(L, ['View demo', 'Смотреть демо'], '/status'),
    } : { heading: L('Services and incidents', 'Сервисы и инциденты'), intro: L('Switch the period and filter incidents by service. All figures below are demonstration data.', 'Переключайте период и фильтруйте инциденты по сервису. Все показатели ниже — демонстрационные данные.') }),
  });
  const incident = postsCol(L, 'status', ['Incidents', 'Инциденты'], [
    post(L, 'api-delay', '2027-01-01', ['Elevated API latency — Jan 1', 'Повышенная задержка API — 1 января'], ['Demo incident: API latency rose for 43 minutes; detected 09:41, fix 09:52, resolved 10:24 UTC.', 'Демо-инцидент: задержка API росла 43 минуты; обнаружен 09:41, исправление 09:52, устранён 10:24 UTC.'], 900, [
      'Demo incident: API latency rose for 43 minutes; detected 09:41, fix 09:52, resolved 10:24 UTC.\n\n' +
      'Service: API · Impact: slower responses for about 12% of requests · Status: resolved.\n\n' +
      '## Detected — Jan 1, 09:41 UTC\n\nAutomated checks reported p95 latency above 800 ms from two regions. The on-call engineer was paged.\n\n' +
      '## Fixing — Jan 1, 09:52 UTC\n\nA slow database query introduced in the morning release was identified; the release was rolled back and a fix applied.\n\n' +
      '## Resolved — Jan 1, 10:24 UTC\n\nLatency returned to normal and stayed stable for 30 minutes. A follow-up review is scheduled. All data on this page is demonstration data.',
      'Демо-инцидент: задержка API росла 43 минуты; обнаружен 09:41, исправление 09:52, устранён 10:24 UTC.\n\n' +
      'Сервис: API · Влияние: медленные ответы примерно для 12% запросов · Статус: устранён.\n\n' +
      '## Обнаружен — 1 января, 09:41 UTC\n\nАвтоматические проверки показали задержку p95 выше 800 мс из двух регионов. Дежурному инженеру отправлено оповещение.\n\n' +
      '## Исправление — 1 января, 09:52 UTC\n\nНайден медленный запрос к базе данных из утреннего релиза; релиз откатили и применили исправление.\n\n' +
      '## Устранён — 1 января, 10:24 UTC\n\nЗадержка вернулась к норме и 30 минут оставалась стабильной. Запланирован разбор. Все данные на этой странице — демонстрационные.',
    ]),
  ]);
  const plans = (cta: (name: string) => string) => [
    plan(L, ['Starter', 'Старт'], ['€19', '€19'], ['/month · demo price', '/мес · демо-цена'], ['10 monitors, 1-minute checks\nPublic status page\nEmail alerts', '10 мониторов, проверка раз в минуту\nПубличная статус-страница\nОповещения по эл. почте'], [['Request Starter access', 'Запросить доступ к «Старт»'], cta('Starter')]),
    plan(L, ['Team', 'Команда'], ['€79', '€79'], ['/month · demo price', '/мес · демо-цена'], ['50 monitors, 30-second checks\nIncident timeline and updates\nSlack and webhook alerts\n5 team members', '50 мониторов, проверка каждые 30 с\nХронология и обновления инцидентов\nОповещения в Slack и вебхуки\n5 участников'], [['Request Team access', 'Запросить доступ к «Команда»'], cta('Team')], true),
    plan(L, ['Business', 'Бизнес'], ['€249', '€249'], ['/month · demo price', '/мес · демо-цена'], ['200 monitors, 10-second checks\nPrivate and public status pages\nOn-call schedules\nSSO', '200 мониторов, проверка каждые 10 с\nЗакрытые и публичные статус-страницы\nГрафики дежурств\nЕдиный вход (SSO)'], [['Request Business access', 'Запросить доступ к «Бизнес»'], cta('Business')]),
  ];
  return {
    id: 'saas-status-monitoring',
    name: 'Uptidal',
    preset: 'midnight',
    themePatch: { colors: palette('#0D1322', '#111D32', '#EDF4FF', '#AEBBD3', '#6DE0DC', '#1A2742', '#B7A9F7'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'lg', spacing: 'comfortable', container: 1240 },
    orgType: 'SoftwareApplication',
    header: { variant: 'default', props: { logoText: L('UPTIDAL'), logo: { src: WAVE_SVG, alt: L('Uptidal wave mark', 'Знак Uptidal — волна'), width: 64, height: 32 }, cta: link(L, ['View demo', 'Смотреть демо'], '/status'), ctaStyle: 'outline' } },
    footer: { variant: 'columns', props: { text: L('Uptime monitoring, incident tracking and status pages. Demo template: figures, incidents and prices are demonstration data.', 'Мониторинг доступности, инциденты и статус-страницы. Демо-шаблон: показатели, инциденты и цены — демонстрационные.') } },
    nav: [['/platform', 'Platform', 'Платформа'], ['/status', 'Status', 'Статус'], ['/pricing', 'Pricing', 'Тарифы']],
    pages: [
      page('', ['Uptidal — uptime monitoring and status pages', 'Uptidal — мониторинг доступности и статус-страницы'], ['Uptidal combines uptime monitoring, incident tracking and a public status page. Explore the demo status board and request access for your team.', 'Uptidal объединяет мониторинг доступности, учёт инцидентов и публичную статус-страницу. Посмотрите демо-панель и запросите доступ для команды.'], [
        ['status', { variant: 'hero', props: board('hero'), style: { background: 'background', paddingY: 'lg', columns: 1, align: 'center' } }],
        ['features', { variant: 'cards', props: { eyebrow: L('Platform', 'Платформа'), heading: L('One place for checks, incidents and updates', 'Проверки, инциденты и обновления в одном месте'), items: [
          item(L, 'bolt', ['Uptime checks', 'Проверки доступности'], ['HTTP, keyword and API checks from several regions.', 'HTTP-, контентные и API-проверки из нескольких регионов.']),
          item(L, 'clock', ['Incident timeline', 'Хронология инцидентов'], ['Detected, fixing, resolved — with times in UTC.', 'Обнаружен, исправление, устранён — с временем UTC.']),
          item(L, 'globe', ['Public status page', 'Публичная статус-страница'], ['Keep users informed without a support queue.', 'Пользователи в курсе без очереди в поддержку.']),
        ] } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How it works', 'Как это работает'), heading: L('From first check to a public update', 'От первой проверки до публичного обновления'), items: [
          step(L, ['Add monitors', 'Добавьте мониторы'], ['URLs, APIs and keywords to check.', 'Адреса, API и ключевые слова для проверки.']),
          step(L, ['Get alerted', 'Получите оповещение'], ['The on-call person is notified when a check fails twice.', 'Дежурный получает оповещение после двух неудачных проверок.']),
          step(L, ['Post an update', 'Опубликуйте обновление'], ['Each incident stage appears on the status page with a time in UTC.', 'Каждый этап инцидента появляется на статус-странице с временем UTC.']),
        ] } }],
        ['faq', { variant: 'grid', props: { heading: L('Good to know', 'Полезно знать'), items: [
          qa(L, ['Is the board above live?', 'Панель выше — живая?'], ['No — it shows demonstration data. Live checks and alerts need a monitoring integration.', 'Нет — это демонстрационные данные. Живые проверки и оповещения требуют интеграции мониторинга.']),
          qa(L, ['Is there a free plan?', 'Есть бесплатный тариф?'], ['This site does not start monitoring. Request access and we reply with options.', 'С этого сайта мониторинг не запускается. Запросите доступ — мы пришлём варианты.']),
        ] } }],
        ['cta', { variant: 'centered', props: { heading: L('See your own services here', 'Посмотрите на свои сервисы'), text: L('Tell us how many services you run; we reply with access details. Live checks and alerts are set up during onboarding.', 'Расскажите, сколько у вас сервисов, — пришлём данные для доступа. Живые проверки и оповещения настраиваются при подключении.'), cta: link(L, ['Request access', 'Запросить доступ'], '/access') } }],
      ]),
      page('platform', ['Platform — Uptidal', 'Платформа — Uptidal'], ['How Uptidal works: uptime checks, incident timeline, status pages and alerts — what the template shows as demo and what needs a monitoring integration.', 'Как устроен Uptidal: проверки, хронология инцидентов, статус-страницы и оповещения. Что в шаблоне показано как демо, а что требует интеграции мониторинга.'], [
        pageHero(L, ['Platform', 'Платформа'], ['Monitoring, incidents and status in one workflow', 'Мониторинг, инциденты и статус в одном процессе']),
        ['features', { variant: 'bento', props: { heading: L('What the platform covers', 'Что умеет платформа'), items: [
          item(L, 'bolt', ['Checks every 10–60 seconds', 'Проверки каждые 10–60 секунд'], ['HTTP, keyword, SSL expiry and API response checks.', 'HTTP, ключевые слова, срок SSL и ответы API.']),
          item(L, 'globe', ['Multi-region', 'Несколько регионов'], ['Confirm an outage from two regions before alerting.', 'Подтверждение сбоя из двух регионов перед оповещением.']),
          item(L, 'clock', ['Incident stages', 'Этапы инцидента'], ['Detected, fixing and resolved, each with a time and note.', 'Обнаружен, исправление и устранён — с временем и комментарием.']),
          item(L, 'users', ['On-call', 'Дежурства'], ['Route alerts to whoever is on call this week.', 'Оповещения тому, кто дежурит на этой неделе.']),
          item(L, 'mail', ['Subscriber updates', 'Рассылка обновлений'], ['Users subscribe to the status page and get updates.', 'Пользователи подписываются на статус-страницу и получают обновления.']),
          item(L, 'lock', ['Private pages', 'Закрытые страницы'], ['Internal status pages for staff only.', 'Внутренние статус-страницы только для сотрудников.']),
        ] } }],
        ['faq', { variant: 'accordion', props: { heading: L('About this template', 'Об этом шаблоне'), items: [
          qa(L, ['Is the status board on this site live?', 'Панель статуса на сайте «живая»?'], ['No. It shows local demonstration data you can edit. Live checks, monitoring and notifications require a separate monitoring integration.', 'Нет. Она показывает локальные демонстрационные данные, которые можно редактировать. Живые проверки, мониторинг и оповещения требуют отдельной интеграции мониторинга.']),
          qa(L, ['Can visitors start monitoring from this site?', 'Можно ли запустить мониторинг с сайта?'], ['No. Visitors request access; your team replies and sets up monitoring.', 'Нет. Посетители запрашивают доступ; ваша команда отвечает и настраивает мониторинг.']),
        ] } }],
      ]),
      page('status', ['Demo status — Uptidal', 'Демо-статус — Uptidal'], ['Demonstration status page for Uptidal: API, App and Status page services, uptime for 7 or 30 days, and an incident timeline filtered by service.', 'Демонстрационная статус-страница Uptidal: сервисы API, Приложение и Статус-страница, доступность за 7 или 30 дней и хронология инцидентов с фильтром.'], [
        pageHero(L, ['Demo status', 'Демо-статус'], ['Uptidal status (demonstration data)', 'Статус Uptidal (демонстрационные данные)']),
        ['status', { variant: 'panel', props: board('panel'), style: { background: 'background', paddingY: 'md', columns: 1, align: 'left' } }],
      ]),
      page('pricing', ['Pricing — Uptidal', 'Тарифы — Uptidal'], ['Uptidal plans: Starter, Team and Business by number of monitors and check frequency. Demo prices; choose a plan to request access.', 'Тарифы Uptidal: «Старт», «Команда» и «Бизнес» по числу мониторов и частоте проверок. Демо-цены; выберите тариф и запросите доступ.'], [
        pageHero(L, ['Pricing', 'Тарифы'], ['Plans by monitors and check frequency', 'Тарифы по числу мониторов и частоте проверок'], ['Demo prices. Choosing a plan opens the access request with the plan selected.', 'Демо-цены. Выбор тарифа открывает запрос доступа с этим тарифом.']),
        ['pricing', { variant: 'cards', props: { heading: L('Choose a plan', 'Выберите тариф'), items: plans((n) => `/access?plan=${q(n)}`) } }],
      ]),
      page('access', ['Request access — Uptidal', 'Запрос доступа — Uptidal'], ['Request access to Uptidal: work email, number of services, the scenario you need and your plan. We confirm by email; nothing is activated automatically.', 'Запросите доступ к Uptidal: рабочий e-mail, число сервисов, нужный сценарий и тариф. Запрос подтверждаем по эл. почте; ничего не включается автоматически.'], [
        pageHero(L, ['Request access', 'Запрос доступа'], ['Request access', 'Запросите доступ']),
        ['contact', { variant: 'split', props: { heading: L('Your team', 'Ваша команда'), intro: L('The request goes to the Uptidal team by email (and to the site admin on PHP / Next.js hosting). Success is shown only after the server confirms receipt; monitoring is not started automatically.', 'Запрос уходит команде Uptidal по эл. почте (и в админку сайта на хостинге PHP / Next.js). Успех показывается только после подтверждения приёма; мониторинг автоматически не запускается.'), form: 'access' } }],
      ]),
    ],
    collections: [incident],
    forms: [formOf(L, 'access', [
      { ...field.email(L), label: L('Work email', 'Рабочий e-mail') },
      field.select(L, 'services', ['Approximate number of services', 'Примерное число сервисов'], ['1–5', '6–20', '21–50', 'More than 50'], true),
      field.select(L, 'scenario', ['Scenario you need', 'Нужный сценарий'], ['Uptime monitoring', 'Incident tracking', 'Public status page', 'All three'], true),
      field.select(L, 'plan', ['Plan', 'Тариф'], ['Starter', 'Team', 'Business', 'Not sure yet']),
      field.message(L, ['Comment', 'Комментарий'], false),
    ], ['Request access', 'Запросить доступ'], ['Thank you! Your request was received; the Uptidal team will email access details.', 'Спасибо! Запрос получен; команда Uptidal пришлёт данные для доступа по эл. почте.'])],
  };
};

// ================================================================== E-commerce

/**
 * Tide & Loom (brief E-commerce-1): made-to-order bedding. Exactly 8 pages: / · /bedding · /bedding/percale-set
 * (one filled product) · /build-set · /size-guide · /delivery · /cart · /order. Shop section: catalogue filtered by
 * fabric × item type, set builder (size → fabric and colour → contents, running list with sizes in cm, demo total,
 * unavailable combinations explained and blocked), cart (whole sets, edit without duplicates, remove; restored after
 * reload) and an order request carrying every set. No payment on the site.
 */
const tideLoom = (L: Tx): TemplateDecl => {
  const fabrics = [
    { key: 'percale', label: L('Percale', 'Перкаль'), colors: L('White, Sky stripe, Sage', 'Белый, Голубая полоска, Шалфей'), sheetPrice: 49, duvetPrice: 89, pillowPrice: 19 },
    { key: 'linen', label: L('Linen', 'Лён'), colors: L('Natural, Oat, Mist blue', 'Натуральный, Овсяный, Дымчато-голубой'), sheetPrice: 69, duvetPrice: 129, pillowPrice: 29 },
    { key: 'sateen', label: L('Sateen', 'Сатин'), colors: L('White, Ivory, Slate', 'Белый, Слоновая кость, Графит'), sheetPrice: 59, duvetPrice: 109, pillowPrice: 24 },
  ];
  const sizes = [
    { key: 'single', label: L('Single', 'Односпальный'), mattress: L('90 × 200 cm', '90 × 200 см'), sheet: L('90 × 200 × 30 cm', '90 × 200 × 30 см'), duvet: L('150 × 210 cm', '150 × 210 см'), pillow: L('50 × 70 cm', '50 × 70 см'), factor: 0.75 },
    { key: 'double', label: L('Double', 'Двуспальный'), mattress: L('140 × 200 cm', '140 × 200 см'), sheet: L('140 × 200 × 30 cm', '140 × 200 × 30 см'), duvet: L('200 × 200 cm', '200 × 200 см'), pillow: L('50 × 70 cm', '50 × 70 см'), factor: 0.9 },
    { key: 'king', label: L('King', 'Кинг'), mattress: L('160 × 200 cm', '160 × 200 см'), sheet: L('160 × 200 × 35 cm', '160 × 200 × 35 см'), duvet: L('200 × 220 cm', '200 × 220 см'), pillow: L('50 × 70 cm', '50 × 70 см'), factor: 1 },
    { key: 'superking', label: L('Super king', 'Супер-кинг'), mattress: L('180 × 200 cm', '180 × 200 см'), sheet: L('180 × 200 × 35 cm', '180 × 200 × 35 см'), duvet: L('240 × 220 cm', '240 × 220 см'), pillow: L('50 × 70 cm', '50 × 70 см'), factor: 1.15 },
  ];
  const fabricCard = (icon: string, key: string, en: string, ru: string, text: P, n: number) => service(L, icon, [en, ru], text, [[`Build a ${en.toLowerCase()} set`, `Собрать комплект: ${ru.toLowerCase()}`], `/build-set?fabric=${key}`], img(L, 'product', n, [`Close-up of ${en.toLowerCase()} fabric`, `Ткань ${ru.toLowerCase()} крупным планом`]));
  const prod = (name: P, fabric: string, type: string, price: P, n: number, href: string, label: P) => ({ name: L(...name), fabric, type, price: L(...price), image: img(L, 'product', n, [name[0], name[1]]), link: link(L, label, href) });
  const base = product(L, 'percale-set', ['Percale bedding set', 'Комплект из перкаля'], ['Fitted sheet, duvet cover and two pillowcases in crisp cotton percale. From €145 for a king set (demo price).', 'Простыня на резинке, пододеяльник и две наволочки из хлопкового перкаля. От €145 за комплект «кинг» (демо-цена).'], 'Percale', 'from €145 · demo price', 145, 'product', 950, [
    'Fitted sheet, duvet cover and two pillowcases in crisp cotton percale. From €145 for a king set (demo price).\n\n## Fabric\n\n100% long-staple cotton, 200 thread count percale weave: matte, cool and breathable; softens with every wash.\n\n## In a king set (160 × 200 cm bed)\n\nFitted sheet 160 × 200 cm with a 35 cm pocket · duvet cover 200 × 220 cm with buttons · two pillowcases 50 × 70 cm.\n\n## Colours\n\nWhite, sky stripe, sage.\n\n## Care\n\nWash at 40 °C, tumble dry low, iron while slightly damp for a crisp finish.',
    'Простыня на резинке, пододеяльник и две наволочки из хлопкового перкаля. От €145 за комплект «кинг» (демо-цена).\n\n## Ткань\n\n100% длинноволокнистый хлопок, перкалевое плетение плотностью 200: матовый, прохладный и дышащий; с каждой стиркой становится мягче.\n\n## Комплект «кинг» (кровать 160 × 200 см)\n\nПростыня 160 × 200 см с бортом 35 см · пододеяльник 200 × 220 см на пуговицах · две наволочки 50 × 70 см.\n\n## Цвета\n\nБелый, голубая полоска, шалфей.\n\n## Уход\n\nСтирка при 40 °C, щадящая сушка в машине, гладить слегка влажным для хрустящей фактуры.',
  ], 'EUR');
  const withCta = { ...base.data, cta: { label: L('Build this set', 'Собрать этот комплект'), href: '/build-set?fabric=percale' } };
  const bedding = productsCol(L, 'bedding', ['Bedding', 'Постельное бельё'], [{ ...base, data: withCta }]);
  return {
    id: 'shop-bedding-sets',
    name: 'Tide & Loom',
    preset: 'paper',
    themePatch: { colors: palette('#FAF8F2', '#E7F0F1', '#203138', '#4C5C62', '#27616B', '#1C4A52', '#95583A'), fonts: { heading: 'system-serif', body: 'humanist' }, radius: 'md', spacing: 'comfortable', container: 1320 },
    orgType: 'Store',
    adminPreset: 'catalog',
    org: { address: 'Harbour Lane, Falmouth (demo address)' },
    header: { variant: 'default', props: { logoText: L('TIDE & LOOM'), cta: link(L, ['Cart', 'Корзина'], '/cart'), ctaStyle: 'outline' } },
    footer: { variant: 'columns', props: { text: L('Made-to-order bedding in percale, linen and sateen. Demo content: prices, stock and terms are demonstration data.', 'Постельное бельё на заказ из перкаля, льна и сатина. Демо-контент: цены, наличие и условия — демонстрационные.') } },
    nav: [['/bedding', 'Bedding', 'Постельное бельё'], ['/build-set', 'Build a set', 'Собрать комплект'], ['/size-guide', 'Size guide', 'Гид по размерам']],
    pages: [
      page('', ['Tide & Loom — percale, linen and sateen bedding sets', 'Tide & Loom — комплекты из перкаля, льна и сатина'], ['Build a bedding set in percale, linen or sateen: choose the bed size, fabric, colour and pieces, see sizes in cm and a demo total, then send an order request.', 'Соберите комплект из перкаля, льна или сатина: размер кровати, ткань, цвет и состав, размеры в см и демо-сумма, затем заявка на заказ.'], [
        ['hero', { variant: 'photo-panel', props: { heading: L('Sleep in layers you love.', 'Спите в том, что любите.'), primaryCta: link(L, ['Build your set →', 'Собрать комплект →'], '/build-set'), image: img(L, 'product', 951, ['Bed with blue striped percale bedding in daylight', 'Кровать с голубым полосатым бельём из перкаля при дневном свете'], true) }, style: { background: 'background', paddingY: 'none', columns: 1, align: 'left' } }],
        ['services', { variant: 'cards', props: { eyebrow: L('Three fabrics', 'Три ткани'), heading: L('Start with the fabric', 'Начните с ткани'), items: [
          fabricCard('leaf', 'percale', 'Percale', 'Перкаль', ['Crisp, cool and breathable with a matte finish.', 'Хрустящий, прохладный и дышащий, с матовой фактурой.'], 952),
          fabricCard('heart', 'linen', 'Linen', 'Лён', ['Airy, relaxed and naturally textured.', 'Лёгкий, расслабленный, с естественной фактурой.'], 953),
          fabricCard('star', 'sateen', 'Sateen', 'Сатин', ['Smooth, soft and lightly lustrous.', 'Гладкий, мягкий, с лёгким блеском.'], 954),
        ] }, style: { background: 'background', paddingY: 'md', columns: 3, align: 'left' } }],
        ['features', { variant: 'list', props: { eyebrow: L('Made to order', 'На заказ'), heading: L('A set that fits your bed', 'Комплект точно по кровати'), items: [
          item(L, 'check', ['Your size, to the centimetre', 'Ваш размер до сантиметра'], ['Fitted sheets with a 30 or 35 cm pocket for deep mattresses.', 'Простыни с бортом 30 или 35 см для высоких матрасов.']),
          item(L, 'box', ['Only the pieces you need', 'Только нужные изделия'], ['Skip the flat sheet, add extra pillowcases.', 'Без лишней простыни, с дополнительными наволочками.']),
          item(L, 'truck', ['Sewn in two weeks', 'Шьём за две недели'], ['We confirm the order and delivery cost by email first.', 'Сначала подтверждаем заказ и стоимость доставки по почте.']),
        ] } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How ordering works', 'Как оформить заказ'), heading: L('From your choice to your bed', 'От выбора до кровати'), items: [
          step(L, ['Build a set', 'Соберите комплект'], ['Size, fabric and colour, pieces.', 'Размер, ткань и цвет, состав.']),
          step(L, ['Send the request', 'Отправьте заявку'], ['Every set and piece goes to our studio.', 'Все комплекты и изделия уходят в мастерскую.']),
          step(L, ['Confirm and pay by invoice', 'Подтвердите и оплатите по счёту'], ['We reply with the total including delivery.', 'Ответим с итоговой суммой с доставкой.']),
        ] } }],
        ['cta', { variant: 'card', props: { heading: L('Not sure about the size?', 'Сомневаетесь в размере?'), text: L('The size guide lists mattress, sheet pocket, duvet and pillow sizes; your choice in the builder is kept.', 'В гиде — размеры матраса, борта простыни, пододеяльника и наволочек; выбор в сборке сохранится.'), cta: link(L, ['Open the size guide', 'Открыть гид по размерам'], '/size-guide') } }],
      ]),
      page('bedding', ['Bedding — Tide & Loom', 'Постельное бельё — Tide & Loom'], ['Tide & Loom bedding in percale, linen and sateen: full sets, fitted sheets, duvet covers and pillowcases. Filter by fabric and item type; demo prices.', 'Постельное бельё Tide & Loom из перкаля, льна и сатина: комплекты, простыни, пододеяльники и наволочки. Фильтр по ткани и типу; демо-цены.'], [
        pageHero(L, ['Bedding', 'Постельное бельё'], ['All bedding', 'Всё постельное бельё'], ['Filter by fabric and item. The percale set has a full product page; other pieces open the set builder with your choice ready.', 'Фильтруйте по ткани и изделию. У комплекта из перкаля — полная карточка; остальные позиции открывают сборку с готовым выбором.']),
        ['shop', { variant: 'catalog', props: {
          heading: L('Sets and pieces', 'Комплекты и изделия'), fabricLabel: L('Fabric', 'Ткань'), typeLabel: L('Item', 'Изделие'), allLabel: L('All', 'Все'), emptyText: L('No pieces for this combination — build a set with your choice instead.', 'Для такого сочетания позиций нет — соберите комплект с этим выбором.'),
          fabrics: fabrics.map((f) => ({ key: f.key, label: f.label })),
          types: [{ key: 'set', label: L('Sets', 'Комплекты') }, { key: 'sheet', label: L('Fitted sheets', 'Простыни') }, { key: 'duvet', label: L('Duvet covers', 'Пододеяльники') }, { key: 'pillow', label: L('Pillowcases', 'Наволочки') }],
          products: [
            prod(['Percale bedding set', 'Комплект из перкаля'], 'percale', 'set', ['from €145 · demo', 'от €145 · демо'], 955, '/bedding/percale-set', ['View the set', 'Смотреть комплект']),
            prod(['Linen bedding set', 'Комплект изо льна'], 'linen', 'set', ['from €205 · demo', 'от €205 · демо'], 956, '/build-set?fabric=linen', ['Build in linen', 'Собрать изо льна']),
            prod(['Sateen bedding set', 'Комплект из сатина'], 'sateen', 'set', ['from €175 · demo', 'от €175 · демо'], 957, '/build-set?fabric=sateen', ['Build in sateen', 'Собрать из сатина']),
            prod(['Percale duvet cover', 'Пододеяльник из перкаля'], 'percale', 'duvet', ['from €67 · demo', 'от €67 · демо'], 958, '/build-set?fabric=percale&type=duvet', ['Build with this piece', 'Собрать с этим изделием']),
            prod(['Linen fitted sheet', 'Простыня изо льна'], 'linen', 'sheet', ['from €52 · demo', 'от €52 · демо'], 959, '/build-set?fabric=linen&type=sheet', ['Build with this piece', 'Собрать с этим изделием']),
            prod(['Sateen pillowcases', 'Наволочки из сатина'], 'sateen', 'pillow', ['from €18 each · demo', 'от €18 за шт. · демо'], 960, '/build-set?fabric=sateen&type=pillow', ['Build with this piece', 'Собрать с этим изделием']),
          ],
        } }],
      ]),
      page('build-set', ['Build a set — Tide & Loom', 'Собрать комплект — Tide & Loom'], ['Build a Tide & Loom bedding set: bed size, fabric and colour, then the pieces. Every size in cm and a demo total; unavailable combinations explained first.', 'Соберите комплект Tide & Loom: размер кровати, ткань и цвет, затем изделия. Все размеры в см и демо-сумма; недоступные сочетания объясняются заранее.'], [
        pageHero(L, ['Build a set', 'Собрать комплект'], ['Build your set', 'Соберите комплект'], ['Your choice is saved as you go — check the size guide and come back.', 'Выбор сохраняется по ходу — загляните в гид по размерам и возвращайтесь.']),
        ['shop', { variant: 'builder', props: {
          step1Label: L('Bed size', 'Размер кровати'), step2Label: L('Fabric and colour', 'Ткань и цвет'), step3Label: L('What goes in the set', 'Состав комплекта'), colorLabel: L('Colour', 'Цвет'),
          guideText: L('Measure the mattress depth: deep mattresses need the 35 cm pocket.', 'Измерьте высоту матраса: для высоких нужен борт 35 см.'), guideLink: link(L, ['Size guide', 'Гид по размерам'], '/size-guide'),
          fabrics, sizes,
          items: [{ key: 'sheet', label: L('Fitted sheet', 'Простыня на резинке'), qty: 1, max: 2 }, { key: 'duvet', label: L('Duvet cover', 'Пододеяльник'), qty: 1, max: 2 }, { key: 'pillow', label: L('Pillowcases', 'Наволочки'), qty: 2, max: 6 }],
          rules: [
            { fabric: 'sateen', size: 'single', item: '', reason: L('Sateen is not made for 90 × 200 cm beds — choose percale or linen, or a larger size.', 'Сатин не шьём для кроватей 90 × 200 см — выберите перкаль или лён либо больший размер.') },
            { fabric: 'linen', size: 'superking', item: 'duvet', reason: L('Linen duvet covers for super king are out of stock until March (demo stock) — remove the duvet cover or choose another fabric.', 'Льняных пододеяльников «супер-кинг» нет до марта (демо-наличие) — уберите пододеяльник или выберите другую ткань.') },
          ],
          summaryTitle: L('Your set', 'Ваш комплект'), pickText: L('Choose a size, a fabric and a colour — the list, sizes in cm and the demo total appear here.', 'Выберите размер, ткань и цвет — здесь появятся перечень, размеры в см и демо-сумма.'), noItemsText: L('Add at least one piece to the set.', 'Добавьте в комплект хотя бы одно изделие.'),
          addLabel: L('Add set to cart', 'Добавить комплект в корзину'), updateLabel: L('Update set in cart', 'Обновить комплект в корзине'), addedText: L('Set saved in the cart.', 'Комплект сохранён в корзине.'), totalLabel: L('Demo total', 'Демо-сумма'), currency: L('€'), demoNote: L('Demo prices without delivery; delivery is quoted after your request.', 'Демо-цены без доставки; доставку рассчитаем после заявки.'), cartHref: '/cart',
        } }],
      ]),
      page('size-guide', ['Size guide — Tide & Loom', 'Гид по размерам — Tide & Loom'], ['Tide & Loom size guide: mattress sizes, fitted sheet pocket depth, duvet cover and pillowcase sizes in centimetres for single, double, king and super king beds.', 'Гид по размерам Tide & Loom: размеры матраса, высота борта простыни, размеры пододеяльника и наволочек в сантиметрах для всех кроватей.'], [
        pageHero(L, ['Size guide', 'Гид по размерам'], ['Sizes in centimetres', 'Размеры в сантиметрах'], ['Your choice in the set builder is kept while you read.', 'Ваш выбор в сборке сохраняется, пока вы читаете.']),
        ['columns', { variant: 'equal', props: { heading: L('Mattress, sheet, duvet and pillow sizes', 'Матрас, простыня, пододеяльник и наволочки'), cols: sizes.map((z) => ({ blocks: [
          { kind: 'heading', text: z.label },
          { kind: 'list', text: L(`Mattress ${z.mattress.en}\nFitted sheet ${z.sheet.en} (pocket ${z.key === 'king' || z.key === 'superking' ? 35 : 30} cm)\nDuvet cover ${z.duvet.en}\nPillowcase ${z.pillow.en}`, `Матрас ${z.mattress.ru}\nПростыня ${z.sheet.ru} (борт ${z.key === 'king' || z.key === 'superking' ? 35 : 30} см)\nПододеяльник ${z.duvet.ru}\nНаволочка ${z.pillow.ru}`) },
        ] })) } }],
        ['cta', { variant: 'centered', props: { heading: L('Back to your set', 'Вернуться к комплекту'), text: L('Your size, fabric and pieces are where you left them.', 'Размер, ткань и состав остались как были.'), cta: link(L, ['Back to the builder', 'Вернуться к сборке'], '/build-set') } }],
      ]),
      page('delivery', ['Delivery and care — Tide & Loom', 'Доставка и уход — Tide & Loom'], ['How Tide & Loom delivers made-to-order bedding: sewing time, delivery quoted after your request, returns, and how to wash percale, linen and sateen.', 'Как Tide & Loom доставляет бельё на заказ: срок пошива, доставка после заявки, возврат и уход за перкалем, льном и сатином.'], [
        pageHero(L, ['Delivery and care', 'Доставка и уход'], ['Delivery and care', 'Доставка и уход'], ['Demo terms — replace them with your own.', 'Демо-условия — замените своими.']),
        ['features', { variant: 'cards', props: { heading: L('Delivery', 'Доставка'), items: [
          item(L, 'clock', ['Sewn in about two weeks', 'Пошив около двух недель'], ['Each set is cut and sewn after we confirm your order.', 'Каждый комплект кроим и шьём после подтверждения заказа.']),
          item(L, 'truck', ['Delivery quoted after your request', 'Доставка — после заявки'], ['We quote the exact cost for your city by email; nothing is charged on the site.', 'Точную стоимость для вашего города назовём по почте; на сайте ничего не списывается.']),
          item(L, 'box', ['Returns', 'Возврат'], ['Unwashed pieces within 30 days.', 'Нестиранные изделия — в течение 30 дней.']),
        ] } }],
        ['faq', { variant: 'two-column', props: { heading: L('Care', 'Уход'), items: [
          qa(L, ['Percale', 'Перкаль'], ['40 °C, tumble dry low, iron slightly damp.', '40 °C, щадящая сушка, гладить слегка влажным.']),
          qa(L, ['Linen', 'Лён'], ['40 °C, line dry, no ironing needed.', '40 °C, сушить на верёвке, гладить не обязательно.']),
          qa(L, ['Sateen', 'Сатин'], ['30 °C inside out, low heat iron.', '30 °C наизнанку, утюг на низкой температуре.']),
        ] } }],
      ]),
      page('cart', ['Cart — Tide & Loom', 'Корзина — Tide & Loom'], ['Your Tide & Loom cart: each set with fabric, colour, size and quantity of every piece. Edit a set or remove it, then send an order request.', 'Ваша корзина Tide & Loom: каждый комплект с тканью, цветом, размером и количеством изделий. Измените или удалите комплект и отправьте заявку.'], [
        pageHero(L, ['Cart', 'Корзина'], ['Your cart', 'Ваша корзина'], ['Saved in this browser — it is still here after a reload.', 'Хранится в этом браузере — сохранится после перезагрузки.']),
        ['shop', { variant: 'cart', props: {
          emptyText: L('Your cart is empty. Build a set to add it here.', 'Корзина пуста. Соберите комплект, чтобы добавить его.'), editLabel: L('Edit this set', 'Изменить комплект'), removeLabel: L('Remove', 'Удалить'), totalLabel: L('Demo total', 'Демо-сумма'), currency: L('€'), qtyLabel: L('pcs', 'шт.'),
          orderLink: link(L, ['Send an order request', 'Отправить заявку на заказ'], '/order'), backLink: link(L, ['Build another set', 'Собрать ещё комплект'], '/build-set'), builderHref: '/build-set',
        } }],
      ]),
      page('order', ['Order request — Tide & Loom', 'Заявка на заказ — Tide & Loom'], ['Send a Tide & Loom order request with every set in your cart, your city and a contact. We confirm availability, delivery cost and the invoice by email.', 'Отправьте заявку Tide & Loom со всеми комплектами из корзины, городом и контактом. Подтвердим наличие, доставку и счёт по почте.'], [
        pageHero(L, ['Order request', 'Заявка на заказ'], ['Send an order request', 'Отправьте заявку на заказ'], ['No payment on the site: we reply with the total including delivery and an invoice.', 'Оплаты на сайте нет: ответим с итоговой суммой с доставкой и счётом.']),
        ['contact', { variant: 'split', props: { heading: L('Your request', 'Ваша заявка'), intro: L('The sets from your cart are filled in below. The request goes to the studio by email (and to the site admin on PHP / Next.js hosting); success is shown only after it is received. If sending fails, your fields and cart stay as they are.', 'Комплекты из корзины уже вписаны ниже. Заявка уходит в мастерскую по эл. почте (и в админку сайта на хостинге PHP / Next.js); успех — только после приёма. При сбое поля и корзина сохраняются.'), form: 'order' } }],
      ]),
    ],
    collections: [bedding],
    forms: [formOf(L, 'order', [
      { name: 'cart', type: 'textarea' as const, label: L('Sets from your cart', 'Комплекты из корзины'), required: true, maxLength: 4000 },
      field.name(L), field.email(L), field.phone(L), field.text(L, 'city', ['City', 'Город'], true, 80), field.message(L, ['Comment', 'Комментарий'], false),
    ], ['Send the order request', 'Отправить заявку'], ['Thank you! Your request was received; we will email availability, delivery cost and an invoice.', 'Спасибо! Заявка получена; пришлём наличие, стоимость доставки и счёт по почте.'])],
  };
};

export const W3_TEMPLATES: TemplateInfo[] = [
  { id: 'b2b-components-supplier', category: 'b2b', name: { en: 'B2B · Components supplier', ru: 'B2B · Поставщик комплектующих' }, description: { en: 'Technical showcase: article search, categories, part card with units, price request with article and quantity.', ru: 'Техническая витрина: поиск по артикулу, категории, карточка детали с единицами, запрос цены с артикулом и количеством.' }, build: (o) => buildTemplate(components, o) },
  { id: 'b2b-automation-integrator', category: 'b2b', name: { en: 'B2B · Automation integrator', ru: 'B2B · Интегратор автоматизации' }, description: { en: 'Dark technical site: hero tabs with photo annotations, solutions with anchors, cases, project request.', ru: 'Тёмный технический сайт: вкладки на первом экране с аннотациями, решения с якорями, кейсы, заявка на проект.' }, build: (o) => buildTemplate(arcvanta, o) },
  { id: 'saas-status-monitoring', category: 'saas', name: { en: 'SaaS · Uptime & status page', ru: 'SaaS · Мониторинг и статус-страница' }, description: { en: 'Night theme: status board with 7/30-day history, service filter and incident timeline (demo data), incident page, plans, access request.', ru: 'Ночная тема: панель статуса с историей 7/30 дней, фильтром сервисов и хронологией (демо-данные), страница инцидента, тарифы, запрос доступа.' }, build: (o) => buildTemplate(uptidal, o) },
  { id: 'shop-bedding-sets', category: 'ecommerce', name: { en: 'E-commerce · Bedding set builder', ru: 'Интернет-магазин · Комплекты белья на заказ' }, description: { en: 'Photo-and-panel hero, fabrics, catalogue filter, set builder with sizes and demo total, cart and order request.', ru: 'Фото с панелью, ткани, фильтр каталога, сборка комплекта с размерами и демо-суммой, корзина и заявка.' }, build: (o) => buildTemplate(tideLoom, o) },
];
