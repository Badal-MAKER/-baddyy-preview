/**
 * Catalogue expansion ×2 (29.11.2026): three more templates per category. Each has its own sub-niche,
 * page structure, composition, palette (all 7 colour roles), fonts, radius and density — see
 * docs/CATALOG_X2_PLAN.md. Companies, people, figures and quotes are fictional; images are generated from
 * theme colours (src/core/art.ts); figures, reviews and client names are marked as demo data.
 */
import { buildTemplate, type TemplateDecl, type TemplateInfo, type Tx } from './build';
import type { Site } from '../schema';
import { field, formOf, img, item, link, logo, page, pageHero, person, plan, post, postsCol, product, productsCol, qa, quizForm, quizSteps, quote, service, shot, stat, step, type P, type QuizStepDecl } from './helpers';

type Colors = Site['theme']['colors'];
/** Palette order: background, surface, text, muted, primary, secondary, accent (see the plan, §3). */
const palette = (bg: string, surface: string, text: string, muted: string, primary: string, secondary: string, accent: string): Colors =>
  ({ background: bg, surface, text, muted, primary, secondary, accent });

/** A collection item whose page offers an action that opens a form with the item pre-filled. */
const withAction = <T extends { data: Record<string, unknown> }>(L: Tx, p: T, label: P, href: (title: string) => string): T => ({
  ...p,
  data: { ...p.data, cta: { label: L(...label), href: href(String((p.data.title as Record<string, string>).en)) } },
});
const q = (v: string) => encodeURIComponent(v);
const block = (kind: 'heading' | 'text' | 'list', L: Tx, t: P) => ({ kind, text: L(...t) });
const blockLink = (L: Tx, label: P, href: string) => ({ kind: 'link' as const, link: { label: L(...label), href } });

// ================================================================== B2B

/** EPC contractor for water and energy plants: projects first, sectors, delivery phases, pre-tender meeting. */
const epc = (L: Tx): TemplateDecl => {
  const projects = productsCol(L, 'projects', ['Projects', 'Проекты'], [
    product(L, 'riverside-desalination', ['Riverside desalination plant, 60,000 m³/day', 'Опреснительная станция Riverside, 60 000 м³/сутки'], ['Seawater reverse osmosis plant built and commissioned in 26 months.', 'Станция обратного осмоса морской воды: строительство и пусконаладка за 26 месяцев.'], 'Water', '', 0, 'industry', 401, ['Seawater reverse osmosis plant built and commissioned in 26 months.\n\n## Scope\n\nFront-end engineering, procurement of membranes and high-pressure pumps, civil works, commissioning and two years of operation support.\n\n## Result\n\nHanded over four weeks ahead of the contractual date.', 'Станция обратного осмоса морской воды: строительство и пусконаладка за 26 месяцев.\n\n## Объём работ\n\nБазовое проектирование, поставка мембран и насосов высокого давления, строительные работы, пусконаладка и два года сопровождения эксплуатации.\n\n## Результат\n\nПередана заказчику на четыре недели раньше договорного срока.']),
    product(L, 'northgate-substation', ['Northgate 132 kV substation', 'Подстанция Northgate 132 кВ'], ['Grid connection for a 180 MW wind cluster, delivered as a turnkey package.', 'Подключение ветрового кластера 180 МВт к сети под ключ.'], 'Power', '', 0, 'industry', 402),
    product(L, 'eastport-wastewater', ['Eastport wastewater upgrade', 'Модернизация очистных сооружений Eastport'], ['Biological treatment expanded for 340,000 population equivalent while the plant stayed in service.', 'Расширение биологической очистки до 340 000 эквивалентных жителей без остановки сооружений.'], 'Water', '', 0, 'industry', 403),
    product(L, 'kelso-solar-storage', ['Kelso solar and battery storage', 'Солнечная станция и накопитель Kelso'], ['85 MWp solar park with 40 MWh battery storage and a 33 kV collector system.', 'Солнечный парк 85 МВт с накопителем 40 МВт·ч и сетью сбора 33 кВ.'], 'Power', '', 0, 'industry', 404),
  ]);
  return {
    id: 'b2b-epc-contractor',
    name: 'Voranth Engineering',
    preset: 'harbor',
    themePatch: { colors: palette('#F3F5F7', '#FFFFFF', '#0E1A26', '#4A5866', '#163E6C', '#0C2742', '#A04A0C'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'sm', spacing: 'spacious', container: 1280 },
    orgType: 'Corporation',
    adminPreset: 'catalog',
    org: { phone: '+44 20 5550 0141', address: 'Canary Wharf, London' },
    header: { variant: 'default', props: { phone: L('+44 20 5550 0141') } },
    footer: { variant: 'statement', props: { text: L('Water and power infrastructure, engineered and built by one accountable team.', 'Инфраструктура водоснабжения и энергетики — проектирует и строит одна ответственная команда.') } },
    nav: [['/', 'Home', 'Главная'], ['/projects', 'Projects', 'Проекты'], ['/capabilities', 'Capabilities', 'Компетенции'], ['/contact', 'Pre-tender meeting', 'Встреча до тендера']],
    pages: [
      page('', ['Voranth Engineering — EPC for water and power plants', 'Voranth Engineering — EPC для водо- и энергообъектов'], ['Engineering, procurement and construction of desalination, wastewater, substation and renewable plants. See delivered projects and request a pre-tender meeting.', 'Проектирование, поставка и строительство опреснительных и очистных сооружений, подстанций и ВИЭ. Реализованные проекты и встреча до тендера.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('EPC contractor · water and power', 'EPC-подрядчик · вода и энергетика'), heading: L('Plants that are handed over on the date we sign', 'Объекты, которые сдаются в срок, указанный в договоре'), subheading: L('One team takes your water or power project from front-end engineering to commissioning — with a fixed price and a named project director.', 'Одна команда ведёт ваш проект от базового проектирования до пусконаладки — с фиксированной ценой и персональным директором проекта.'), primaryCta: link(L, ['Request a pre-tender meeting', 'Запросить встречу до тендера'], '/contact'), secondaryCta: link(L, ['See delivered projects', 'Реализованные проекты'], '/projects'), image: img(L, 'industry', 400, ['Water treatment plant at dusk', 'Станция водоподготовки в сумерках'], true) } }],
        ['stats', { variant: 'cards', props: { items: [stat(L, '38', ['plants handed over', 'объектов сдано']), stat(L, '2.1 GW', ['grid capacity connected', 'мощности подключено']), stat(L, '94%', ['delivered on or before the date', 'сдано в срок или раньше']), stat(L, '0', ['lost-time incidents in 2026', 'травм с потерей времени в 2026'])] } }],
        ['catalog', { variant: 'feature', props: { eyebrow: L('Projects', 'Проекты'), heading: L('Recently handed over', 'Недавно сданные объекты'), collection: 'projects', limit: 4, showPrice: false, allLink: link(L, ['All projects', 'Все проекты'], '/projects') }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['columns', { variant: 'wide-left', props: { eyebrow: L('Sectors', 'Отрасли'), heading: L('Where we build', 'Что мы строим'), cols: [
          { blocks: [block('heading', L, ['Water', 'Вода']), block('text', L, ['Desalination, drinking water and wastewater treatment for utilities and industry, including upgrades of plants that must stay in service.', 'Опреснение, подготовка питьевой воды и очистка стоков для коммунальных и промышленных заказчиков — в том числе модернизация без остановки.']), block('list', L, ['Reverse osmosis up to 100,000 m³/day\nBiological and membrane treatment\nSludge handling and energy recovery', 'Обратный осмос до 100 000 м³/сутки\nБиологическая и мембранная очистка\nОбработка осадка и рекуперация энергии'])] },
          { blocks: [block('heading', L, ['Power', 'Энергетика']), block('list', L, ['Substations up to 400 kV\nSolar, wind and battery storage\nGrid connections', 'Подстанции до 400 кВ\nСолнце, ветер и накопители\nПодключение к сети']), blockLink(L, ['Our capabilities', 'Наши компетенции'], '/capabilities')] },
        ] } }],
        ['process', { variant: 'cards', props: { eyebrow: L('Delivery', 'Как мы работаем'), heading: L('From feasibility to operation', 'От ТЭО до эксплуатации'), items: [
          step(L, ['Feasibility and FEED', 'ТЭО и базовое проектирование'], ['Options, capex and schedule you can take to the board.', 'Варианты, капзатраты и график для решения совета директоров.'], ['3–6 months', '3–6 месяцев']),
          step(L, ['EPC contract', 'EPC-контракт'], ['Lump-sum price, guaranteed performance and a fixed handover date.', 'Фиксированная цена, гарантированные показатели и дата сдачи.']),
          step(L, ['Construction', 'Строительство'], ['Own site managers, monthly progress reports and open-book procurement.', 'Свои руководители площадки, ежемесячные отчёты и прозрачные закупки.']),
          step(L, ['Commissioning and O&M', 'Пусконаладка и эксплуатация'], ['Performance tests, training of your operators and optional operation support.', 'Испытания, обучение ваших операторов и сопровождение эксплуатации по желанию.']),
        ] } }],
        ['contact', { variant: 'split', props: { heading: L('Talk to us before the tender', 'Поговорим до тендера'), intro: L('Share the project type, capacity and timeline. A project director replies within two working days with a meeting slot.', 'Укажите тип объекта, мощность и сроки. Директор проекта ответит в течение двух рабочих дней и предложит время встречи.'), form: 'tender' } }],
      ]),
      page('projects', ['Projects — Voranth Engineering', 'Проекты — Voranth Engineering'], ['Desalination, wastewater, substation and solar-plus-storage plants delivered by Voranth Engineering: scope, capacity and results of each project.', 'Опреснительные и очистные сооружения, подстанции и солнечные станции с накопителями: объём работ, мощность и результат по каждому проекту.'], [
        pageHero(L, ['Projects', 'Проекты'], ['Plants we have handed over', 'Объекты, которые мы сдали'], ['Each project page lists the scope we delivered and the result for the owner.', 'На странице каждого проекта — объём работ и результат для заказчика.']),
        ['catalog', { variant: 'list', props: { heading: L('All projects', 'Все проекты'), collection: 'projects', limit: 0, showPrice: false } }],
      ]),
      page('capabilities', ['Capabilities — Voranth Engineering', 'Компетенции — Voranth Engineering'], ['In-house process, electrical and civil engineering, procurement and site management for water and power plants, with the people who lead each discipline.', 'Собственные технологи, электрики и строители, закупки и управление площадкой для водо- и энергообъектов — и люди, которые руководят каждым направлением.'], [
        pageHero(L, ['Capabilities', 'Компетенции'], ['Every discipline under one contract', 'Все дисциплины в одном контракте'], undefined, 'editorial'),
        ['services', { variant: 'list', props: { heading: L('Engineering disciplines', 'Инженерные направления'), items: [
          service(L, 'factory', ['Process engineering', 'Технологическое проектирование'], ['Treatment trains, hydraulics and membrane design with performance guarantees.', 'Технологические схемы, гидравлика и мембранные системы с гарантией показателей.']),
          service(L, 'bolt', ['Electrical and grid', 'Электрика и сети'], ['HV/MV design, protection studies and grid code compliance.', 'Проектирование ВН/СН, расчёт релейной защиты, соответствие сетевым правилам.']),
          service(L, 'home', ['Civil and structural', 'Строительная часть'], ['Foundations, marine intakes and process buildings.', 'Фундаменты, морские водозаборы и технологические здания.']),
          service(L, 'truck', ['Procurement', 'Закупки'], ['Open-book sourcing from pre-qualified vendors.', 'Прозрачные закупки у прошедших квалификацию поставщиков.']),
        ] } }],
        ['team', { variant: 'grid', props: { heading: L('Discipline leads', 'Руководители направлений'), items: [
          person(L, 1, ['Harriet Okafor', 'Харриет Окафор'], ['Director, water projects', 'Директор по водным проектам']),
          person(L, 2, ['Matteo Ricci', 'Маттео Риччи'], ['Head of electrical engineering', 'Главный инженер-электрик']),
          person(L, 3, ['Signe Dahl', 'Сигне Даль'], ['Head of procurement', 'Руководитель закупок']),
          person(L, 4, ['Owen Price', 'Оуэн Прайс'], ['Construction director', 'Директор по строительству']),
        ] } }],
      ]),
      page('contact', ['Request a pre-tender meeting — Voranth Engineering', 'Встреча до тендера — Voranth Engineering'], ['Tell us about your water or power project before the tender: type, capacity and timeline. A project director replies within two working days.', 'Расскажите о проекте до тендера: тип объекта, мощность, сроки. Директор проекта ответит в течение двух рабочих дней.'], [
        pageHero(L, ['Pre-tender meeting', 'Встреча до тендера'], ['Tell us about your project', 'Расскажите о проекте']),
        ['contact', { variant: 'cards', props: { heading: L('Project details', 'Данные проекта'), intro: L('Your request goes to the project team by email; nothing is shared with third parties.', 'Заявка уходит команде проекта по эл. почте; третьим лицам не передаётся.'), form: 'tender' } }],
      ]),
    ],
    collections: [projects],
    forms: [formOf(L, 'tender', [field.name(L), field.email(L), field.phone(L), field.text(L, 'company', ['Company', 'Компания'], true), field.select(L, 'type', ['Project type', 'Тип объекта'], ['Water', 'Wastewater', 'Power', 'Renewables', 'Other'], true), field.text(L, 'capacity', ['Capacity (e.g. m³/day or MW)', 'Мощность (например, м³/сутки или МВт)']), field.text(L, 'timeline', ['Tender date or timeline', 'Дата тендера или сроки']), field.message(L, ['Project description', 'Описание проекта'], false)], ['Request a pre-tender meeting', 'Запросить встречу до тендера'], ['Thank you! A project director will reply within two working days with a meeting slot.', 'Спасибо! Директор проекта ответит в течение двух рабочих дней и предложит время встречи.'])],
  };
};

/** Specialty chemicals distributor: product search first, industries, documents, sample + TDS request. */
const chemicals = (L: Tx): TemplateDecl => {
  const sample = (t: string) => `/sample?product=${q(t)}`;
  const P = (slug: string, t: P, s: P, cat: string, n: number, body: P) => withAction(L, product(L, slug, t, s, cat, 'On request', 0, 'industry', n, body), ['Request a sample and TDS', 'Запросить образец и TDS'], sample);
  const products = productsCol(L, 'products', ['Products', 'Продукты'], [
    P('hec-thickener', ['Hydroxyethyl cellulose HEC 30K', 'Гидроксиэтилцеллюлоза HEC 30K'], ['Thickener for waterborne paints and personal care.', 'Загуститель для водно-дисперсионных красок и косметики.'], 'Coatings', 411, ['Thickener for waterborne paints and personal care.\n\n## Typical properties\n\nViscosity 25,000–35,000 mPa·s (2%), pH 6–8, moisture ≤ 5%.\n\n## Packaging\n\n25 kg bags, pallets of 600 kg.', 'Загуститель для водно-дисперсионных красок и косметики.\n\n## Типовые свойства\n\nВязкость 25 000–35 000 мПа·с (2%), pH 6–8, влажность ≤ 5%.\n\n## Упаковка\n\nМешки по 25 кг, паллеты по 600 кг.']),
    P('silica-matting', ['Precipitated silica matting agent', 'Осаждённый диоксид кремния, матирующий агент'], ['Matting for wood and coil coatings, easy dispersion.', 'Матирование лаков по дереву и рулонных покрытий, лёгкое диспергирование.'], 'Coatings', 412, ['Matting for wood and coil coatings, easy dispersion.\n\n## Typical properties\n\nParticle size d50 5 µm, oil absorption 300 g/100 g.', 'Матирование лаков по дереву и рулонных покрытий, лёгкое диспергирование.\n\n## Типовые свойства\n\nРазмер частиц d50 5 мкм, маслоёмкость 300 г/100 г.']),
    P('glycerine-99', ['Glycerine 99.7% USP', 'Глицерин 99,7% USP'], ['Vegetable-based, for personal care and food applications.', 'Растительный, для косметики и пищевых применений.'], 'Personal care', 413, ['Vegetable-based, for personal care and food applications.\n\n## Typical properties\n\nAssay ≥ 99.7%, water ≤ 0.3%, colour ≤ 10 APHA.', 'Растительный, для косметики и пищевых применений.\n\n## Типовые свойства\n\nСодержание ≥ 99,7%, вода ≤ 0,3%, цветность ≤ 10 APHA.']),
    P('citric-acid', ['Citric acid anhydrous, fine granular', 'Лимонная кислота безводная, мелкая'], ['Acidulant and chelating agent for food, cleaning and water treatment.', 'Подкислитель и комплексообразователь для пищевой промышленности, моющих средств и водоподготовки.'], 'Food', 414, ['Acidulant and chelating agent.\n\n## Typical properties\n\nAssay 99.5–100.5%, particle size 30–100 mesh.', 'Подкислитель и комплексообразователь.\n\n## Типовые свойства\n\nСодержание 99,5–100,5%, фракция 30–100 меш.']),
    P('sodium-gluconate', ['Sodium gluconate, technical', 'Глюконат натрия технический'], ['Set retarder for concrete admixtures and cleaning chelant.', 'Замедлитель схватывания для добавок в бетон и хелатирующий агент для моющих средств.'], 'Construction', 415, ['Set retarder for concrete admixtures.\n\n## Typical properties\n\nAssay ≥ 98%, pH 6.5–7.5 (10% solution).', 'Замедлитель схватывания для добавок в бетон.\n\n## Типовые свойства\n\nСодержание ≥ 98%, pH 6,5–7,5 (раствор 10%).']),
    P('pva-redispersible', ['Redispersible polymer powder VAE', 'Редиспергируемый полимерный порошок VAE'], ['Flexibility and adhesion for tile adhesives and renders.', 'Эластичность и адгезия для плиточных клеёв и штукатурок.'], 'Construction', 416, ['Flexibility and adhesion for tile adhesives and renders.\n\n## Typical properties\n\nSolids ≥ 98%, MFFT 0 °C, ash 10 ± 2%.', 'Эластичность и адгезия для плиточных клеёв и штукатурок.\n\n## Типовые свойства\n\nСухой остаток ≥ 98%, МТП 0 °C, зольность 10 ± 2%.']),
  ]);
  return {
    id: 'b2b-specialty-chemicals',
    name: 'Calvera Chemicals',
    preset: 'sage',
    themePatch: { colors: palette('#FFFFFF', '#EDF5F3', '#0F2421', '#48605B', '#0B6B5D', '#08483F', '#7A4ED0'), fonts: { heading: 'humanist', body: 'humanist' }, radius: 'md', spacing: 'comfortable', container: 1200 },
    orgType: 'Corporation',
    adminPreset: 'catalog',
    org: { phone: '+31 10 555 0167', address: 'Botlek, Rotterdam' },
    header: { variant: 'floating' },
    nav: [['/', 'Home', 'Главная'], ['/products', 'Products', 'Продукты'], ['/industries', 'Industries', 'Отрасли'], ['/sample', 'Sample request', 'Запрос образца']],
    pages: [
      page('', ['Calvera Chemicals — specialty chemicals with samples and TDS', 'Calvera Chemicals — специальная химия с образцами и TDS'], ['Specialty and performance chemicals for coatings, personal care, food and construction. Search a product, download the documents on request and order a sample.', 'Специальная химия для покрытий, косметики, пищевой промышленности и строительства. Найдите продукт и запросите документы и образец.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Specialty chemicals distribution', 'Дистрибуция специальной химии'), heading: L('Find the ingredient. Test the sample next week.', 'Найдите компонент. Испытайте образец уже на следующей неделе.'), subheading: L('Technical data sheets, safety data sheets and samples from stock in Rotterdam for formulators across Europe.', 'Технические и паспорта безопасности, образцы со склада в Роттердаме — для технологов по всей Европе.'), primaryCta: link(L, ['Search products', 'Искать продукты'], '/products'), secondaryCta: link(L, ['Request a sample', 'Запросить образец'], '/sample'), image: img(L, 'industry', 410, ['Sample bottles in a lab', 'Пробирки с образцами в лаборатории'], true) } }],
        ['search', { variant: 'default', props: { eyebrow: L('Product finder', 'Поиск продукта'), heading: L('Search by name, function or industry', 'Ищите по названию, функции или отрасли'), collection: 'products', placeholder: L('e.g. “thickener”, “glycerine”, “concrete”', 'например, «загуститель», «глицерин», «бетон»'), emptyText: L('No product matches yet — ask our technical team.', 'Подходящего продукта не нашлось — спросите наших технологов.') }, style: { background: 'surface', paddingY: 'md', columns: 1, align: 'left' } }],
        ['services', { variant: 'bento', props: { eyebrow: L('Industries', 'Отрасли'), heading: L('Ingredients for six markets', 'Компоненты для шести рынков'), items: [
          service(L, 'spark', ['Coatings and inks', 'Покрытия и краски'], ['Thickeners, matting agents, dispersants.', 'Загустители, матирующие агенты, диспергаторы.'], [['Coatings products', 'Продукты для покрытий'], '/industries']),
          service(L, 'heart', ['Personal care', 'Косметика'], ['Humectants, emollients, rheology modifiers.', 'Увлажнители, эмоленты, модификаторы реологии.']),
          service(L, 'utensils', ['Food and nutrition', 'Пищевая промышленность'], ['Acidulants, preservatives, stabilisers.', 'Подкислители, консерванты, стабилизаторы.']),
          service(L, 'home', ['Construction chemicals', 'Строительная химия'], ['Retarders, redispersible powders, ethers.', 'Замедлители, редиспергируемые порошки, эфиры.']),
          service(L, 'leaf', ['Water treatment', 'Водоподготовка'], ['Chelants, pH adjusters, antiscalants.', 'Комплексоны, регуляторы pH, антискаланты.']),
          service(L, 'box', ['Plastics and rubber', 'Пластмассы и резина'], ['Plasticisers, fillers, processing aids.', 'Пластификаторы, наполнители, технологические добавки.']),
        ] } }],
        ['features', { variant: 'list', props: { eyebrow: L('Documents and compliance', 'Документы и соответствие'), heading: L('Every product ships with its paperwork', 'Каждый продукт — с полным пакетом документов'), items: [
          item(L, 'check', ['TDS and SDS on request', 'TDS и SDS по запросу'], ['Current versions in English and the local language, sent with the sample.', 'Актуальные версии на английском и местном языке — вместе с образцом.']),
          item(L, 'shield', ['REACH registered supply', 'Поставки с регистрацией REACH'], ['Registration numbers stated on every quotation.', 'Номера регистрации указаны в каждом предложении.']),
          item(L, 'truck', ['Samples in 3–5 days', 'Образцы за 3–5 дней'], ['Dispatched from Rotterdam stock, free of charge for qualified projects.', 'Отправка со склада в Роттердаме, бесплатно для квалифицированных проектов.']),
        ] } }],
        ['faq', { variant: 'accordion', props: { heading: L('Questions from formulators', 'Вопросы технологов'), items: [
          qa(L, ['How much does a sample cost?', 'Сколько стоит образец?'], ['Samples up to 1 kg are free for development projects; we only ask for the application and the expected volume.', 'Образцы до 1 кг бесплатны для разработок; мы просим указать применение и ожидаемый объём.']),
          qa(L, ['What is the minimum order?', 'Какой минимальный заказ?'], ['One pallet for most products; smaller quantities from stock for trials.', 'Одна паллета для большинства продуктов; меньшие объёмы — со склада для испытаний.']),
          qa(L, ['Can you match a competitor grade?', 'Можете подобрать аналог?'], ['Yes — send the data sheet of your current grade and the target price.', 'Да — пришлите техлист текущего продукта и целевую цену.']),
        ] } }],
        ['cta', { variant: 'card', props: { heading: L('Testing a new formulation?', 'Испытываете новую рецептуру?'), text: L('Tell us the application and we suggest two or three candidates with samples.', 'Опишите применение — мы предложим два-три варианта с образцами.'), cta: link(L, ['Request a sample', 'Запросить образец'], '/sample') } }],
      ]),
      page('products', ['Products — Calvera Chemicals', 'Продукты — Calvera Chemicals'], ['Search specialty chemicals by name, function or industry and open a product page with typical properties, packaging and a sample request.', 'Ищите специальную химию по названию, функции или отрасли; на странице продукта — типовые свойства, упаковка и запрос образца.'], [
        pageHero(L, ['Products', 'Продукты'], ['Product finder', 'Поиск продукта']),
        ['search', { variant: 'sidebar', props: { heading: L('All products', 'Все продукты'), collection: 'products', placeholder: L('Search products', 'Поиск по продуктам'), emptyText: L('Nothing found — try a function such as “thickener”.', 'Ничего не найдено — попробуйте функцию, например «загуститель».') } }],
      ]),
      page('industries', ['Industries — Calvera Chemicals', 'Отрасли — Calvera Chemicals'], ['Specialty chemicals for coatings and inks, personal care, food and nutrition and construction chemicals, with a technical team for each market.', 'Специальная химия для покрытий, косметики, пищевой промышленности и строительной химии — с технологами по каждому рынку.'], [
        pageHero(L, ['Industries', 'Отрасли'], ['A technical team for each market', 'Свои технологи для каждого рынка']),
        ['services', { variant: 'cards', props: { heading: L('Markets we serve', 'Наши рынки'), items: [
          service(L, 'spark', ['Coatings and inks', 'Покрытия и краски'], ['Rheology, matting and dispersion for waterborne and solvent systems.', 'Реология, матирование и диспергирование для водных и сольвентных систем.']),
          service(L, 'heart', ['Personal care', 'Косметика'], ['Natural-origin humectants and thickeners with COSMOS documentation on request.', 'Увлажнители и загустители природного происхождения, документы COSMOS по запросу.']),
          service(L, 'utensils', ['Food and nutrition', 'Пищевая промышленность'], ['Food-grade acids and stabilisers with full traceability.', 'Пищевые кислоты и стабилизаторы с полной прослеживаемостью.']),
          service(L, 'home', ['Construction', 'Строительство'], ['Admixture ingredients for dry-mix and concrete.', 'Компоненты добавок для сухих смесей и бетона.']),
        ] } }],
        ['catalog', { variant: 'cards', props: { heading: L('Popular products', 'Популярные продукты'), collection: 'products', limit: 3, showPrice: false, allLink: link(L, ['Product finder', 'Поиск продукта'], '/products') } }],
      ]),
      page('sample', ['Request a sample and TDS — Calvera Chemicals', 'Запрос образца и TDS — Calvera Chemicals'], ['Order a free sample with the technical and safety data sheets: tell us the product, application and expected annual volume.', 'Закажите бесплатный образец с техническим и паспортом безопасности: укажите продукт, применение и ожидаемый годовой объём.'], [
        pageHero(L, ['Sample request', 'Запрос образца'], ['Request a sample and the documents', 'Запросите образец и документы']),
        ['contact', { variant: 'split', props: { heading: L('Sample details', 'Данные для образца'), intro: L('We dispatch within three to five working days. The request goes to our technical team by email.', 'Отправляем за три–пять рабочих дней. Заявка уходит технологам по эл. почте.'), form: 'sample' } }],
      ]),
    ],
    collections: [products],
    forms: [formOf(L, 'sample', [field.name(L), field.email(L), field.text(L, 'company', ['Company', 'Компания'], true), field.text(L, 'product', ['Product', 'Продукт'], true, 160), field.text(L, 'application', ['Application', 'Применение'], true), field.text(L, 'volume', ['Expected annual volume, kg', 'Ожидаемый годовой объём, кг']), field.message(L, ['Delivery address and notes', 'Адрес доставки и комментарий'], false)], ['Request a sample and TDS', 'Запросить образец и TDS'], ['Thank you! A technical specialist will confirm the sample and documents within one working day.', 'Спасибо! Технолог подтвердит отправку образца и документов в течение рабочего дня.'])],
  };
};

/** Construction equipment hire: fleet list with day rates, hire terms table, depots, hire quote. */
const rental = (L: Tx): TemplateDecl => {
  const quoteHref = (t: string) => `/quote?machine=${q(t)}`;
  const M = (slug: string, t: P, s: P, cat: string, price: string, value: number, n: number) => withAction(L, product(L, slug, t, s, cat, price, value, 'industry', n, undefined, 'EUR'), ['Request a hire quote', 'Запросить расчёт аренды'], quoteHref);
  const fleet = productsCol(L, 'fleet', ['Fleet', 'Парк техники'], [
    M('mini-excavator-1-5t', ['Mini excavator 1.5 t', 'Мини-экскаватор 1,5 т'], ['Zero tail swing, fits through a 1 m gate. Three buckets included.', 'Без выступа противовеса, проходит в калитку 1 м. Три ковша в комплекте.'], 'Earthmoving', 'from €95/day', 95, 421),
    M('excavator-8t', ['Midi excavator 8 t', 'Миди-экскаватор 8 т'], ['Quick hitch, tilt bucket and hammer line.', 'Быстросъём, поворотный ковш и линия под гидромолот.'], 'Earthmoving', 'from €210/day', 210, 422),
    M('telehandler-14m', ['Telehandler 14 m', 'Телескопический погрузчик 14 м'], ['4 t lift capacity, forks and bucket.', 'Грузоподъёмность 4 т, вилы и ковш.'], 'Lifting', 'from €240/day', 240, 423),
    M('scissor-lift-10m', ['Electric scissor lift 10 m', 'Электрический ножничный подъёмник 10 м'], ['Indoor and slab work, non-marking tyres.', 'Для работ в помещении и на плите, немаркие шины.'], 'Access', 'from €85/day', 85, 424),
    M('site-dumper-3t', ['Site dumper 3 t', 'Строительный думпер 3 т'], ['Swivel skip, ROPS frame, road-legal.', 'Поворотный кузов, защитная рама, допуск на дороги.'], 'Earthmoving', 'from €110/day', 110, 425),
    M('generator-60kva', ['Generator 60 kVA', 'Генератор 60 кВА'], ['Super-silent, bunded fuel tank, 24 h runtime.', 'Сверхтихий, двойной топливный бак, 24 ч работы.'], 'Power', 'from €75/day', 75, 426),
  ]);
  return {
    id: 'b2b-equipment-rental',
    name: 'Brannock Plant Hire',
    preset: 'graphite',
    themePatch: { colors: palette('#FAF9F5', '#FFFFFF', '#1B1C18', '#55574E', '#1E3B2B', '#132619', '#8A5A00'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'none', spacing: 'compact', container: 1240 },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { phone: '+44 161 555 0175', address: 'Trafford Park, Manchester' },
    header: { variant: 'default', props: { phone: L('+44 161 555 0175') } },
    footer: { variant: 'columns', props: { text: L('Plant and tool hire for contractors across the North West. Delivery and collection from three depots.', 'Аренда техники и инструмента для подрядчиков Северо-Запада. Доставка и вывоз из трёх депо.') } },
    nav: [['/', 'Home', 'Главная'], ['/fleet', 'Fleet', 'Техника'], ['/terms', 'Hire terms', 'Условия'], ['/depots', 'Depots', 'Депо'], ['/quote', 'Hire quote', 'Расчёт']],
    pages: [
      page('', ['Brannock Plant Hire — excavators and lifts by the day', 'Brannock Plant Hire — аренда экскаваторов и подъёмников'], ['Hire excavators, telehandlers, access lifts, dumpers and generators by the day or week, delivered from three North West depots. Request a hire quote online.', 'Аренда экскаваторов, погрузчиков, подъёмников, думперов и генераторов посуточно и понедельно с доставкой из трёх депо. Запрос расчёта онлайн.'], [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Plant hire · delivered next day', 'Аренда техники · доставка на следующий день'), heading: L('The right machine on site tomorrow morning', 'Нужная техника на площадке завтра утром'), subheading: L('Excavators, telehandlers, access and power from three depots. Daily, weekly and monthly rates with operator training on delivery.', 'Экскаваторы, погрузчики, подъёмники и генераторы из трёх депо. Посуточные, понедельные и помесячные ставки и инструктаж при доставке.'), primaryCta: link(L, ['Request a hire quote', 'Запросить расчёт аренды'], '/quote'), secondaryCta: link(L, ['Browse the fleet', 'Смотреть технику'], '/fleet'), image: img(L, 'industry', 420, ['Excavator on a building site', 'Экскаватор на стройплощадке'], true) } }],
        ['catalog', { variant: 'list', props: { eyebrow: L('Fleet', 'Техника'), heading: L('Most-hired machines', 'Чаще всего арендуют'), collection: 'fleet', limit: 6, showPrice: true, allLink: link(L, ['Full fleet', 'Весь парк'], '/fleet') } }],
        ['pricing', { variant: 'table', props: { heading: L('Hire periods', 'Сроки аренды'), intro: L('Rates exclude VAT and fuel; delivery is quoted by postcode.', 'Ставки без НДС и топлива; доставка рассчитывается по индексу.'), items: [
          plan(L, ['Day', 'Сутки'], ['Day rate', 'Суточная ставка'], ['', ''], ['24 h on site\nDamage waiver available\nPhone support', '24 ч на площадке\nОтказ от ответственности за повреждения\nПоддержка по телефону'], [['Request a quote', 'Запросить расчёт'], '/quote']),
          plan(L, ['Week', 'Неделя'], ['3 × day rate', '3 суточные ставки'], ['', ''], ['7 days on site\nDamage waiver available\nPhone support\nFree swap if it breaks down', '7 дней на площадке\nОтказ от ответственности за повреждения\nПоддержка по телефону\nБесплатная замена при поломке'], [['Request a quote', 'Запросить расчёт'], '/quote'], true),
          plan(L, ['Month', 'Месяц'], ['9 × day rate', '9 суточных ставок'], ['', ''], ['28 days on site\nDamage waiver available\nPhone support\nFree swap if it breaks down\nService visit included', '28 дней на площадке\nОтказ от ответственности за повреждения\nПоддержка по телефону\nБесплатная замена при поломке\nТО включено'], [['Request a quote', 'Запросить расчёт'], '/quote']),
        ] } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How hire works', 'Как проходит аренда'), heading: L('Quote, delivery, collection', 'Расчёт, доставка, вывоз'), items: [
          step(L, ['Tell us the job', 'Опишите задачу'], ['Machine, dates and site postcode.', 'Техника, даты и индекс площадки.']),
          step(L, ['Confirmed quote', 'Подтверждённый расчёт'], ['Price including delivery within two working hours.', 'Цена с доставкой — в течение двух рабочих часов.']),
          step(L, ['Delivered and explained', 'Доставка и инструктаж'], ['Our driver shows the operator the controls and checks.', 'Водитель показывает оператору управление и проверки.']),
          step(L, ['Off-hire by phone', 'Завершение по звонку'], ['One call and we collect the next working day.', 'Один звонок — и заберём на следующий рабочий день.']),
        ] } }],
        ['columns', { variant: 'equal', props: { heading: L('Three depots, one phone number', 'Три депо, один телефон'), cols: [
          { blocks: [block('heading', L, ['Manchester', 'Манчестер']), block('text', L, ['Trafford Park · Mon–Fri 6:30–17:30, Sat 7:00–12:00', 'Траффорд-парк · пн–пт 6:30–17:30, сб 7:00–12:00'])] },
          { blocks: [block('heading', L, ['Liverpool', 'Ливерпуль']), block('text', L, ['Speke · Mon–Fri 7:00–17:00', 'Спик · пн–пт 7:00–17:00'])] },
          { blocks: [block('heading', L, ['Preston', 'Престон']), block('text', L, ['Walton Summit · Mon–Fri 7:00–17:00', 'Уолтон-Саммит · пн–пт 7:00–17:00']), blockLink(L, ['All depots', 'Все депо'], '/depots')] },
        ] } }],
        ['cta', { variant: 'banner', props: { heading: L('Need it tomorrow?', 'Нужно завтра?'), text: L('Requests before 14:00 are delivered the next working day.', 'Заявки до 14:00 доставляем на следующий рабочий день.'), cta: link(L, ['Request a hire quote', 'Запросить расчёт аренды'], '/quote') } }],
      ]),
      page('fleet', ['Fleet and day rates — Brannock Plant Hire', 'Техника и ставки — Brannock Plant Hire'], ['Excavators, dumpers, telehandlers, access lifts and generators with day rates and specifications. Open a machine to request a hire quote.', 'Экскаваторы, думперы, погрузчики, подъёмники и генераторы — ставки и характеристики. Откройте машину, чтобы запросить расчёт.'], [
        pageHero(L, ['Fleet', 'Техника'], ['Machines and day rates', 'Техника и суточные ставки']),
        ['catalog', { variant: 'cards', props: { heading: L('All machines', 'Вся техника'), collection: 'fleet', limit: 0, showPrice: true } }],
      ]),
      page('terms', ['Hire terms — Brannock Plant Hire', 'Условия аренды — Brannock Plant Hire'], ['How plant hire works with Brannock: hire periods, damage waiver, fuel, delivery charges, breakdowns and off-hire, explained in plain language.', 'Как устроена аренда: сроки, отказ от ответственности за повреждения, топливо, доставка, поломки и завершение аренды — простыми словами.'], [
        pageHero(L, ['Hire terms', 'Условия'], ['Plain-language hire terms', 'Условия аренды простыми словами']),
        ['faq', { variant: 'two-column', props: { items: [
          qa(L, ['When does the hire start?', 'Когда начинается аренда?'], ['When the machine is delivered; it ends when you call to off-hire.', 'С момента доставки; заканчивается, когда вы звоните о завершении.']),
          qa(L, ['What if it breaks down?', 'Что если техника сломается?'], ['Call us — we repair on site or swap the machine, and you are not charged for the downtime.', 'Позвоните — починим на месте или заменим машину, простой не оплачивается.']),
          qa(L, ['Who pays for fuel?', 'Кто платит за топливо?'], ['Machines leave full; we refill at the published rate if they come back empty.', 'Техника уходит с полным баком; при пустом баке дозаправляем по прейскуранту.']),
          qa(L, ['Do I need insurance?', 'Нужна ли страховка?'], ['Use your own hired-in plant cover or our damage waiver at 8% of the hire.', 'Ваша страховка арендованной техники или наш отказ от ответственности — 8% от стоимости аренды.']),
        ] } }],
      ]),
      page('depots', ['Depots — Brannock Plant Hire', 'Депо — Brannock Plant Hire'], ['Brannock Plant Hire depots in Manchester, Liverpool and Preston: opening hours, collection and the area each depot delivers to.', 'Депо в Манчестере, Ливерпуле и Престоне: часы работы, самовывоз и зона доставки каждого депо.'], [
        pageHero(L, ['Depots', 'Депо'], ['Collect or have it delivered', 'Самовывоз или доставка']),
        ['about', { variant: 'image-right', props: { heading: L('Delivered within 40 miles of each depot', 'Доставка в радиусе 65 км от каждого депо'), body: L('Our own low-loaders and drivers deliver from each depot. You can also collect smaller machines on a trailer after a short handover.', 'Доставляем своими низкорамными тралами и водителями. Небольшую технику можно забрать на прицепе после короткого инструктажа.'), image: img(L, 'industry', 427, ['Low-loader leaving the depot', 'Трал выезжает из депо']) } }],
      ]),
      page('quote', ['Request a hire quote — Brannock Plant Hire', 'Расчёт аренды — Brannock Plant Hire'], ['Request a hire quote: machine, hire dates and site postcode. We reply within two working hours with the price including delivery.', 'Запросите расчёт аренды: техника, даты и индекс площадки. Ответим в течение двух рабочих часов с ценой и доставкой.'], [
        pageHero(L, ['Hire quote', 'Расчёт'], ['Request a hire quote', 'Запросите расчёт аренды']),
        ['contact', { variant: 'centered', props: { heading: L('Your hire', 'Ваша аренда'), intro: L('Requests go to the hire desk by email; we call back to confirm. No payment is taken online.', 'Заявка уходит в отдел аренды по эл. почте; мы перезвоним для подтверждения. Оплата онлайн не принимается.'), form: 'quote' } }],
      ]),
    ],
    collections: [fleet],
    forms: [formOf(L, 'quote', [field.name(L), field.phone(L, true), field.email(L), field.text(L, 'machine', ['Machine', 'Техника'], true), field.text(L, 'dates', ['Hire dates', 'Даты аренды'], true), field.text(L, 'postcode', ['Site postcode', 'Индекс площадки'], true, 20), field.message(L, ['Notes (access, operator needed…)', 'Комментарий (подъезд, нужен ли оператор…)'], false)], ['Request a hire quote', 'Запросить расчёт аренды'], ['Thank you! The hire desk will call you within two working hours with the price.', 'Спасибо! Отдел аренды позвонит в течение двух рабочих часов с ценой.'])],
  };
};

// ================================================================== SaaS

/** Payroll and HR for small companies: warm, friendly, price calculator by headcount, demo request. */
const payroll = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'team', question: ['How many people do you pay?', 'Скольким сотрудникам вы платите?'], options: [[['1–10', '1–10'], 0], [['11–25', '11–25'], 90], [['26–50', '26–50'], 210]] },
    { field: 'modules', question: ['What do you need?', 'Что вам нужно?'], options: [[['Payroll only', 'Только зарплата'], 0], [['Payroll + time off', 'Зарплата + отпуска'], 40], [['Payroll + time off + onboarding', 'Зарплата + отпуска + адаптация'], 75]] },
    { field: 'start', question: ['When do you want to switch?', 'Когда хотите перейти?'], options: [[['Next pay run', 'Со следующей выплаты'], 0], [['Next quarter', 'Со следующего квартала'], 0], [['Just comparing', 'Пока сравниваю'], 0]] },
  ];
  return {
    id: 'saas-payroll-hr',
    name: 'Pellance',
    preset: 'terracotta',
    themePatch: { colors: palette('#FFFCF7', '#FFF1E0', '#24180F', '#5E4B3B', '#A8322A', '#6E1F1A', '#0F6E66'), fonts: { heading: 'humanist', body: 'humanist' }, radius: 'lg', spacing: 'comfortable', container: 1160 },
    orgType: 'Organization',
    header: { variant: 'centered' },
    footer: { variant: 'minimal' },
    nav: [['/', 'Home', 'Главная'], ['/pricing', 'Pricing', 'Цены'], ['/demo', 'Book a demo call', 'Демо-звонок']],
    pages: [
      page('', ['Pellance — payroll and HR for teams up to 50', 'Pellance — зарплата и кадры для команд до 50 человек'], ['Run payroll, time off and onboarding for a small team in one place. Estimate your monthly price in three questions and request a 20-minute demo call.', 'Зарплата, отпуска и адаптация небольшой команды в одном месте. Оцените цену в месяц за три вопроса и запросите 20-минутный демо-звонок.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('Payroll and HR for small teams', 'Зарплата и кадры для небольших команд'), heading: L('Pay your team in ten minutes, not two days', 'Зарплата команде за десять минут, а не за два дня'), subheading: L('Payroll, time off and onboarding for companies of up to 50 people — with a real person to call when something looks odd.', 'Зарплата, отпуска и адаптация для компаний до 50 человек — и живой специалист, которому можно позвонить, если что-то не так.'), primaryCta: link(L, ['Estimate my price', 'Рассчитать стоимость'], '#estimate'), secondaryCta: link(L, ['Book a demo call', 'Записаться на демо-звонок'], '/demo'), image: img(L, 'ui', 430, ['Payroll run summary screen', 'Экран итогов расчёта зарплаты'], true) } }],
        ['quiz', { variant: 'split', attrs: { id: 'estimate', className: '', data: {} }, props: { eyebrow: L('Price in three questions', 'Цена за три вопроса'), heading: L('What would Pellance cost you?', 'Сколько будет стоить Pellance?'), intro: L('An indicative monthly price; the exact quote comes with your demo call.', 'Ориентировочная цена в месяц; точное предложение — после демо-звонка.'), form: 'estimate', basePrice: 49, currency: L('€'), steps: quizSteps(L, steps), finalTitle: L('Where should we send your estimate?', 'Куда отправить расчёт?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }],
        ['features', { variant: 'list', props: { eyebrow: L('What you stop doing', 'От чего вы избавитесь'), heading: L('The admin that disappears', 'Рутина, которая исчезает'), items: [
          item(L, 'clock', ['No spreadsheet pay runs', 'Никаких расчётов в таблицах'], ['Hours, overtime and bonuses flow in from time sheets; you approve, we pay.', 'Часы, переработки и премии подтягиваются из табелей; вы утверждаете — мы выплачиваем.']),
          item(L, 'check', ['Payslips and filings done for you', 'Расчётные листки и отчётность — за вас'], ['Payslips go to each employee; tax filings are prepared before the deadline.', 'Листки уходят каждому сотруднику, налоговая отчётность готовится до срока.']),
          item(L, 'users', ['Time off without email threads', 'Отпуска без переписки'], ['People request leave in the app; managers approve in one tap.', 'Сотрудники подают заявку в приложении, руководитель одобряет одним нажатием.']),
        ] } }],
        ['about', { variant: 'image-right', props: { eyebrow: L('Support', 'Поддержка'), heading: L('A payroll specialist, not a ticket number', 'Специалист по зарплате, а не номер заявки'), body: L('Every customer has a named payroll specialist who knows your setup. Call or message during business hours and get an answer the same day.', 'У каждого клиента — персональный специалист, который знает ваши настройки. Звоните или пишите в рабочие часы — ответ в тот же день.'), image: img(L, 'abstract', 431, ['Abstract illustration of a support conversation', 'Абстрактная иллюстрация разговора с поддержкой']) } }],
        ['testimonials', { variant: 'wall', props: { heading: L('From small-team owners', 'Владельцы небольших команд'), items: [
          quote(L, ['We moved 18 people over in a week and the first pay run just worked.', 'Перевели 18 человек за неделю, и первая выплата прошла без сбоев.'], ['Tamsin Holt', 'Тамсин Холт'], ['Owner, bakery chain', 'Владелица сети пекарен']),
          quote(L, ['I used to lose a weekend every month. Now it is a coffee break.', 'Раньше терял выходные каждый месяц. Теперь это перерыв на кофе.'], ['Ruben Kaya', 'Рубен Кая'], ['Founder, design studio', 'Основатель дизайн-студии']),
          quote(L, ['The time-off calendar alone stopped half our Slack questions.', 'Один календарь отпусков снял половину вопросов в чате.'], ['Ines Moreau', 'Инес Моро'], ['Operations lead, clinic', 'Руководитель операций, клиника']),
        ] } }],
        ['pricing', { variant: 'compact', props: { heading: L('Simple monthly pricing', 'Простая помесячная цена'), items: [
          plan(L, ['Payroll', 'Зарплата'], ['€49', '€49'], ['/month + €6 per person', '/мес + €6 за сотрудника'], ['Pay runs and payslips\nTax filings\nEmail support', 'Выплаты и расчётные листки\nНалоговая отчётность\nПоддержка по эл. почте'], [['Book a demo call', 'Записаться на демо-звонок'], '/demo']),
          plan(L, ['Payroll + HR', 'Зарплата + кадры'], ['€79', '€79'], ['/month + €8 per person', '/мес + €8 за сотрудника'], ['Everything in Payroll\nTime off and documents\nOnboarding checklists\nNamed specialist', 'Всё из тарифа «Зарплата»\nОтпуска и документы\nЧек-листы адаптации\nПерсональный специалист'], [['Book a demo call', 'Записаться на демо-звонок'], '/demo'], true),
        ] } }],
        ['cta', { variant: 'centered', props: { heading: L('See your own payroll in Pellance', 'Посмотрите свою зарплату в Pellance'), text: L('A 20-minute call with a specialist: we load a sample of your data and run a test pay run together.', '20-минутный звонок со специалистом: загрузим пример ваших данных и вместе проведём тестовую выплату.'), cta: link(L, ['Book a demo call', 'Записаться на демо-звонок'], '/demo') } }],
      ]),
      page('pricing', ['Pricing — Pellance payroll and HR', 'Цены — Pellance, зарплата и кадры'], ['Two plans for teams up to 50 people: Payroll and Payroll + HR. Monthly price plus a per-person fee, no setup fee and no annual contract.', 'Два тарифа для команд до 50 человек: «Зарплата» и «Зарплата + кадры». Помесячная цена плюс плата за сотрудника, без платы за подключение и годового договора.'], [
        pageHero(L, ['Pricing', 'Цены'], ['Pay monthly, leave any month', 'Платите помесячно, уходите в любой месяц'], ['Prices exclude VAT. No setup fee, no annual contract.', 'Цены без НДС. Без платы за подключение и годового договора.']),
        ['pricing', { variant: 'cards', props: { heading: L('Two plans', 'Два тарифа'), items: [
          plan(L, ['Payroll', 'Зарплата'], ['€49', '€49'], ['/month + €6 per person', '/мес + €6 за сотрудника'], ['Pay runs and payslips\nTax filings\nEmail support', 'Выплаты и расчётные листки\nНалоговая отчётность\nПоддержка по эл. почте'], [['Book a demo call', 'Записаться на демо-звонок'], '/demo']),
          plan(L, ['Payroll + HR', 'Зарплата + кадры'], ['€79', '€79'], ['/month + €8 per person', '/мес + €8 за сотрудника'], ['Everything in Payroll\nTime off and documents\nOnboarding checklists\nNamed specialist', 'Всё из тарифа «Зарплата»\nОтпуска и документы\nЧек-листы адаптации\nПерсональный специалист'], [['Book a demo call', 'Записаться на демо-звонок'], '/demo'], true),
        ] } }],
        ['faq', { variant: 'two-column', props: { heading: L('Pricing questions', 'Вопросы о цене'), items: [
          qa(L, ['Who counts as a person?', 'Кто считается сотрудником?'], ['Anyone paid in that month, including part-time staff and contractors you pay through Pellance.', 'Любой, кому в этом месяце была выплата, включая совместителей и подрядчиков, которым вы платите через Pellance.']),
          qa(L, ['Can I switch mid-year?', 'Можно перейти в середине года?'], ['Yes — we import year-to-date figures from your previous provider.', 'Да — мы перенесём данные с начала года от прежнего провайдера.']),
          qa(L, ['Is there a trial?', 'Есть ли пробный период?'], ['The demo call includes a test pay run on your own sample data.', 'На демо-звонке проводим тестовую выплату на примере ваших данных.']),
          qa(L, ['How do I cancel?', 'Как отказаться?'], ['Tell your specialist before the next billing date; you keep access to your records.', 'Сообщите специалисту до следующей даты списания; доступ к архиву сохранится.']),
        ] } }],
      ]),
      page('demo', ['Book a demo call — Pellance', 'Демо-звонок — Pellance'], ['Request a 20-minute demo call with a payroll specialist. Tell us your team size and current setup; we confirm a time by email.', 'Запросите 20-минутный демо-звонок со специалистом по зарплате. Укажите размер команды и текущую систему — время подтвердим по эл. почте.'], [
        pageHero(L, ['Demo call', 'Демо-звонок'], ['Book a 20-minute demo call', 'Запишитесь на 20-минутный демо-звонок']),
        ['contact', { variant: 'split', props: { heading: L('About your team', 'О вашей команде'), intro: L('Your request goes to our sales team by email; a specialist replies with two time options within one working day.', 'Заявка уходит в отдел продаж по эл. почте; специалист предложит два варианта времени в течение рабочего дня.'), form: 'demo' } }],
      ]),
    ],
    forms: [
      quizForm(L, 'estimate', steps, ['Send my estimate', 'Отправить расчёт'], ['Thank you! Your estimate is on its way; a specialist will suggest a demo time.', 'Спасибо! Расчёт отправлен; специалист предложит время демо-звонка.']),
      formOf(L, 'demo', [field.name(L), field.email(L), field.text(L, 'company', ['Company', 'Компания'], true), field.select(L, 'team', ['Team size', 'Размер команды'], ['1–10', '11–25', '26–50'], true), field.text(L, 'current', ['Current payroll setup', 'Чем считаете зарплату сейчас']), field.message(L, ['What should we show you?', 'Что показать на звонке?'], false)], ['Request a demo call', 'Запросить демо-звонок'], ['Thank you! A specialist will email two time options within one working day.', 'Спасибо! Специалист пришлёт два варианта времени в течение рабочего дня.']),
    ],
  };
};

/** Cloud security platform (dark): what it finds, deployment timeline, integrations, free risk assessment. */
const security = (L: Tx): TemplateDecl => ({
  id: 'saas-cloud-security',
  name: 'Ironvale Sentry',
  preset: 'midnight',
  themePatch: { colors: palette('#0B1220', '#121B2E', '#E6EDF7', '#9AA8BF', '#4FD1A5', '#2B3A55', '#F5A524'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'md', spacing: 'spacious', container: 1240 },
  orgType: 'Organization',
  header: { variant: 'floating' },
  footer: { variant: 'columns', props: { text: L('Agentless cloud security posture for AWS, Azure and Google Cloud.', 'Безагентный контроль защищённости облака для AWS, Azure и Google Cloud.') } },
  nav: [['/', 'Home', 'Главная'], ['/platform', 'Platform', 'Платформа'], ['/assessment', 'Risk assessment', 'Оценка рисков']],
  pages: [
    page('', ['Ironvale Sentry — cloud security without agents', 'Ironvale Sentry — защита облака без агентов'], ['Agentless scanning of AWS, Azure and Google Cloud: misconfigurations, exposed secrets and vulnerable workloads ranked by attack path. Free risk assessment.', 'Безагентное сканирование AWS, Azure и Google Cloud: ошибки настроек, открытые секреты и уязвимые нагрузки по реальным путям атаки. Бесплатная оценка рисков.'], [
      ['hero', { variant: 'split', props: { eyebrow: L('Cloud security platform', 'Платформа защиты облака'), heading: L('See the five risks that matter, not five thousand alerts', 'Пять рисков, которые важны, а не пять тысяч оповещений'), subheading: L('Connect a read-only role and get a ranked map of attack paths across your cloud accounts within an hour — no agents to install.', 'Подключите роль только для чтения — и через час получите карту путей атаки по всем облачным аккаунтам. Без установки агентов.'), primaryCta: link(L, ['Request a free risk assessment', 'Запросить бесплатную оценку рисков'], '/assessment'), secondaryCta: link(L, ['How the platform works', 'Как устроена платформа'], '/platform'), image: img(L, 'ui', 440, ['Attack path graph on a dark dashboard', 'Граф путей атаки на тёмной панели'], true) } }],
      ['services', { variant: 'bento', props: { eyebrow: L('What it finds', 'Что находит'), heading: L('One graph of your cloud risk', 'Единый граф рисков облака'), items: [
        service(L, 'lock', ['Exposed secrets', 'Открытые секреты'], ['Keys and tokens in images, functions and storage, linked to what they unlock.', 'Ключи и токены в образах, функциях и хранилищах — со связью с тем, что они открывают.']),
        service(L, 'globe', ['Internet exposure', 'Доступ из интернета'], ['Which workloads are reachable from the internet and through which path.', 'Какие нагрузки доступны из интернета и каким путём.']),
        service(L, 'shield', ['Misconfigurations', 'Ошибки настроек'], ['Storage, identity and network settings checked against common benchmarks.', 'Настройки хранилищ, доступа и сети по распространённым эталонам.']),
        service(L, 'cpu', ['Vulnerable workloads', 'Уязвимые нагрузки'], ['Known vulnerabilities ranked by exposure and data access, not CVSS alone.', 'Известные уязвимости с учётом доступности и доступа к данным, а не только CVSS.']),
        service(L, 'users', ['Excessive permissions', 'Избыточные права'], ['Identities that can reach far more than they use.', 'Учётные записи, которым доступно гораздо больше, чем они используют.']),
        service(L, 'box', ['Container images', 'Образы контейнеров'], ['Outdated base images and packages before they reach production.', 'Устаревшие базовые образы и пакеты — до попадания в продакшн.']),
      ] } }],
      ['process', { variant: 'timeline', props: { eyebrow: L('Deployment', 'Внедрение'), heading: L('From connection to first fixes in a week', 'От подключения до первых исправлений за неделю'), items: [
        step(L, ['Connect', 'Подключение'], ['Create a read-only role with our template.', 'Создайте роль только для чтения по нашему шаблону.'], ['Day 1', 'День 1']),
        step(L, ['First scan', 'Первое сканирование'], ['Inventory and attack paths for every account.', 'Инвентаризация и пути атаки по каждому аккаунту.'], ['Hour 1', 'Час 1']),
        step(L, ['Triage with us', 'Разбор вместе с нами'], ['A security engineer walks your team through the top risks.', 'Инженер по безопасности разбирает с командой главные риски.'], ['Day 2–3', 'Дни 2–3']),
        step(L, ['Fix and verify', 'Исправление и проверка'], ['Tickets to the owning teams; the graph updates as fixes land.', 'Задачи ответственным командам; граф обновляется по мере исправлений.'], ['Week 1', 'Неделя 1']),
      ] } }],
      ['columns', { variant: 'equal', props: { eyebrow: L('Integrations', 'Интеграции'), heading: L('Works with the tools you already use', 'Работает с вашими инструментами'), cols: [
        { blocks: [block('heading', L, ['Clouds', 'Облака']), block('list', L, ['AWS\nMicrosoft Azure\nGoogle Cloud\nKubernetes clusters', 'AWS\nMicrosoft Azure\nGoogle Cloud\nКластеры Kubernetes'])] },
        { blocks: [block('heading', L, ['Ticketing', 'Задачи']), block('list', L, ['Jira\nLinear\nServiceNow', 'Jira\nLinear\nServiceNow'])] },
        { blocks: [block('heading', L, ['Alerts', 'Оповещения']), block('list', L, ['Slack\nMicrosoft Teams\nWebhooks', 'Slack\nMicrosoft Teams\nВебхуки'])] },
      ] } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '< 1 h', ['to the first attack-path map', 'до первой карты путей атаки']), stat(L, '0', ['agents to install', 'агентов для установки']), stat(L, '93%', ['fewer alerts to triage', 'меньше оповещений на разбор']), stat(L, '3', ['clouds in one view', 'облака в одном окне'])] }, style: { background: 'secondary', paddingY: 'lg', columns: 4, align: 'center' } }],
      ['faq', { variant: 'accordion', props: { heading: L('Before you connect', 'Перед подключением'), items: [
        qa(L, ['What access do you need?', 'Какой доступ нужен?'], ['A read-only role. Sentry cannot change anything in your accounts.', 'Роль только для чтения. Sentry ничего не может изменить в ваших аккаунтах.']),
        qa(L, ['Where is our data processed?', 'Где обрабатываются наши данные?'], ['In the EU region you choose; metadata only, no workload contents.', 'В выбранном вами регионе ЕС; только метаданные, без содержимого нагрузок.']),
        qa(L, ['What does the free assessment include?', 'Что входит в бесплатную оценку?'], ['One scan of up to five accounts and a 45-minute review of the top risks.', 'Одно сканирование до пяти аккаунтов и 45-минутный разбор главных рисков.']),
      ] } }],
      ['contact', { variant: 'centered', props: { heading: L('Request a free risk assessment', 'Запросите бесплатную оценку рисков'), intro: L('Tell us which clouds you use. A security engineer replies within one working day to schedule the scan.', 'Укажите, какими облаками пользуетесь. Инженер ответит в течение рабочего дня и согласует сканирование.'), form: 'assessment' } }],
    ]),
    page('platform', ['Platform — Ironvale Sentry', 'Платформа — Ironvale Sentry'], ['How Ironvale Sentry works: read-only connection, the attack-path graph, risk ranking by exposure and data access, and tickets for the owning teams.', 'Как устроен Ironvale Sentry: подключение только для чтения, граф путей атаки, ранжирование по доступности и доступу к данным, задачи для ответственных команд.'], [
      pageHero(L, ['Platform', 'Платформа'], ['How Sentry ranks your cloud risk', 'Как Sentry ранжирует риски облака'], undefined, 'split'),
      ['features', { variant: 'cards', props: { heading: L('Inside the platform', 'Внутри платформы'), items: [
        item(L, 'globe', ['Attack-path graph', 'Граф путей атаки'], ['Every resource, identity and network route in one graph.', 'Все ресурсы, учётные записи и сетевые маршруты в одном графе.']),
        item(L, 'chart', ['Risk ranking', 'Ранжирование рисков'], ['Findings ordered by exposure, privileges and sensitive data reach.', 'Находки упорядочены по доступности, привилегиям и доступу к чувствительным данным.']),
        item(L, 'check', ['Fix verification', 'Проверка исправлений'], ['Closed tickets are re-checked on the next scan.', 'Закрытые задачи перепроверяются при следующем сканировании.']),
      ] } }],
      ['gallery', { variant: 'grid', props: { heading: L('Screens', 'Экраны'), items: [
        shot(L, 'ui', 441, ['Risk overview screen', 'Экран обзора рисков'], ['Risk overview', 'Обзор рисков']),
        shot(L, 'ui', 442, ['Attack path detail screen', 'Экран пути атаки'], ['Attack path detail', 'Путь атаки']),
        shot(L, 'ui', 443, ['Ticket routing settings', 'Настройки маршрутизации задач'], ['Ticket routing', 'Маршрутизация задач']),
      ] } }],
    ]),
    page('assessment', ['Free cloud risk assessment — Ironvale Sentry', 'Бесплатная оценка рисков облака — Ironvale Sentry'], ['Request a free cloud risk assessment: one scan of up to five accounts and a 45-minute review of the top risks with a security engineer.', 'Запросите бесплатную оценку рисков облака: одно сканирование до пяти аккаунтов и 45-минутный разбор главных рисков с инженером.'], [
      pageHero(L, ['Risk assessment', 'Оценка рисков'], ['Request a free risk assessment', 'Запросите бесплатную оценку рисков']),
      ['contact', { variant: 'cards', props: { heading: L('Your environment', 'Ваша инфраструктура'), intro: L('The request goes to our security engineers by email. We never ask for passwords or keys in this form.', 'Заявка уходит инженерам по эл. почте. В этой форме мы никогда не просим пароли или ключи.'), form: 'assessment' } }],
    ]),
  ],
  forms: [formOf(L, 'assessment', [field.name(L), field.email(L), field.text(L, 'company', ['Company', 'Компания'], true), field.select(L, 'cloud', ['Main cloud', 'Основное облако'], ['AWS', 'Azure', 'Google Cloud', 'Several'], true), field.select(L, 'accounts', ['Number of accounts', 'Число аккаунтов'], ['1–5', '6–25', '26+']), field.message(L, ['What worries you most?', 'Что беспокоит больше всего?'], false)], ['Request a free risk assessment', 'Запросить бесплатную оценку рисков'], ['Thank you! A security engineer will reply within one working day to schedule the scan.', 'Спасибо! Инженер ответит в течение рабочего дня и согласует сканирование.'])],
});

/** Online booking for studios and salons: product screens, use cases, simple plans, early-access request. */
const scheduling = (L: Tx): TemplateDecl => ({
  id: 'saas-scheduling',
  name: 'Tallo',
  preset: 'ocean',
  themePatch: { colors: palette('#FFFFFF', '#F1F6FB', '#0D1B2A', '#4A5A6B', '#0B5CAD', '#083F78', '#B3401A'), fonts: { heading: 'system-sans', body: 'system-sans' }, radius: 'lg', spacing: 'comfortable', container: 1200 },
  orgType: 'Organization',
  header: { variant: 'default' },
  footer: { variant: 'statement', props: { text: L('Booking pages for studios, salons and solo practitioners.', 'Страницы записи для студий, салонов и частных специалистов.') } },
  nav: [['/', 'Home', 'Главная'], ['/pricing', 'Plans', 'Тарифы'], ['/early-access', 'Early access', 'Ранний доступ']],
  pages: [
    page('', ['Tallo — online booking for studios and salons', 'Tallo — онлайн-запись для студий и салонов'], ['A booking page, reminders and a shared calendar for yoga studios, salons and solo practitioners. See the screens and request early access to Tallo.', 'Страница записи, напоминания и общий календарь для йога-студий, салонов и частных специалистов. Экраны продукта и заявка на ранний доступ.'], [
      ['hero', { variant: 'split', props: { eyebrow: L('Online booking · early access', 'Онлайн-запись · ранний доступ'), heading: L('Clients book themselves. You get your evenings back.', 'Клиенты записываются сами. Вечера снова ваши.'), subheading: L('A booking page with your services and staff, automatic reminders and a calendar the whole team shares.', 'Страница записи с вашими услугами и мастерами, автоматические напоминания и общий календарь команды.'), primaryCta: link(L, ['Request early access', 'Запросить ранний доступ'], '/early-access'), secondaryCta: link(L, ['See plans', 'Смотреть тарифы'], '/pricing'), image: img(L, 'ui', 450, ['Booking page on a phone', 'Страница записи на телефоне'], true) } }],
      ['logos', { variant: 'inline', props: { heading: L('Piloting with', 'В пилоте'), items: ['Northlight Yoga', 'Fold & Fern Salon', 'Kestrel Physio', 'Brightwater Studio'].map((n) => logo(L, n)) } }],
      ['gallery', { variant: 'feature', props: { eyebrow: L('The product', 'Продукт'), heading: L('Three screens your clients and team use', 'Три экрана для клиентов и команды'), items: [
        shot(L, 'ui', 451, ['Client booking page', 'Страница записи клиента'], ['Booking page — pick a service, a person and a time', 'Страница записи — услуга, мастер и время']),
        shot(L, 'ui', 452, ['Team calendar', 'Календарь команды'], ['Team calendar', 'Календарь команды']),
        shot(L, 'ui', 453, ['Reminder settings', 'Настройка напоминаний'], ['Reminders', 'Напоминания']),
      ] } }],
      ['services', { variant: 'cards', props: { eyebrow: L('Who it is for', 'Для кого'), heading: L('Built around how you take bookings', 'Под то, как вы принимаете запись'), items: [
        service(L, 'users', ['Yoga and fitness studios', 'Йога- и фитнес-студии'], ['Class timetables with capacity and waitlists.', 'Расписание занятий с лимитом мест и листом ожидания.']),
        service(L, 'star', ['Salons and barbers', 'Салоны и барбершопы'], ['Each stylist with their own services and hours.', 'У каждого мастера свои услуги и часы работы.']),
        service(L, 'heart', ['Therapists and coaches', 'Терапевты и коучи'], ['One-to-one sessions with intake questions.', 'Индивидуальные сессии с анкетой перед встречей.']),
      ] } }],
      ['pricing', { variant: 'cards', props: { heading: L('Plans after early access', 'Тарифы после раннего доступа'), intro: L('Early-access studios use Tallo free until launch and keep 30% off for the first year.', 'Студии из раннего доступа пользуются Tallo бесплатно до запуска и сохраняют скидку 30% на первый год.'), items: [
        plan(L, ['Solo', 'Соло'], ['€12', '€12'], ['/month', '/мес'], ['1 calendar\nBooking page\nEmail reminders', '1 календарь\nСтраница записи\nНапоминания по эл. почте'], [['Request early access', 'Запросить ранний доступ'], '/early-access']),
        plan(L, ['Studio', 'Студия'], ['€29', '€29'], ['/month', '/мес'], ['Up to 8 staff\nClasses and waitlists\nSMS reminders', 'До 8 сотрудников\nЗанятия и лист ожидания\nSMS-напоминания'], [['Request early access', 'Запросить ранний доступ'], '/early-access'], true),
        plan(L, ['Multi-site', 'Несколько точек'], ['€59', '€59'], ['/month', '/мес'], ['Unlimited staff\nSeveral locations\nShared reporting', 'Без лимита сотрудников\nНесколько точек\nОбщая отчётность'], [['Request early access', 'Запросить ранний доступ'], '/early-access']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('Early access opens in waves', 'Ранний доступ открывается волнами'), text: L('Tell us about your studio and we invite you to the next wave by email.', 'Расскажите о студии — пригласим в следующую волну по эл. почте.'), cta: link(L, ['Request early access', 'Запросить ранний доступ'], '/early-access') } }],
    ]),
    page('pricing', ['Plans — Tallo online booking', 'Тарифы — Tallo, онлайн-запись'], ['Tallo plans after launch: Solo, Studio and Multi-site. Early-access studios use Tallo free until launch and keep 30% off for the first year.', 'Тарифы Tallo после запуска: «Соло», «Студия» и «Несколько точек». Студии из раннего доступа — бесплатно до запуска и скидка 30% на первый год.'], [
      pageHero(L, ['Plans', 'Тарифы'], ['Plans after launch', 'Тарифы после запуска'], ['Prices are planned and may change before launch; early-access terms are fixed in your invitation.', 'Цены предварительные и могут измениться до запуска; условия раннего доступа фиксируются в приглашении.']),
      ['pricing', { variant: 'table', props: { heading: L('Compare plans', 'Сравнение тарифов'), items: [
        plan(L, ['Solo', 'Соло'], ['€12', '€12'], ['/month', '/мес'], ['1 calendar\nBooking page\nEmail reminders', '1 календарь\nСтраница записи\nНапоминания по эл. почте'], [['Request early access', 'Запросить ранний доступ'], '/early-access']),
        plan(L, ['Studio', 'Студия'], ['€29', '€29'], ['/month', '/мес'], ['Up to 8 staff\nClasses and waitlists\nSMS reminders', 'До 8 сотрудников\nЗанятия и лист ожидания\nSMS-напоминания'], [['Request early access', 'Запросить ранний доступ'], '/early-access'], true),
        plan(L, ['Multi-site', 'Несколько точек'], ['€59', '€59'], ['/month', '/мес'], ['Unlimited staff\nSeveral locations\nShared reporting', 'Без лимита сотрудников\nНесколько точек\nОбщая отчётность'], [['Request early access', 'Запросить ранний доступ'], '/early-access']),
      ] } }],
      ['faq', { variant: 'grid', props: { heading: L('About early access', 'О раннем доступе'), items: [
        qa(L, ['Can clients pay when they book?', 'Можно ли оплатить при записи?'], ['Not yet — online payment is planned after launch. Early access covers bookings and reminders.', 'Пока нет — онлайн-оплата запланирована после запуска. Ранний доступ включает запись и напоминания.']),
        qa(L, ['Can I import my clients?', 'Можно перенести клиентов?'], ['Yes, from a CSV export of your current tool.', 'Да, из CSV-выгрузки вашей текущей системы.']),
        qa(L, ['What happens after launch?', 'Что будет после запуска?'], ['You choose a plan or export your data — nothing is charged automatically.', 'Вы выбираете тариф или выгружаете данные — ничего не списывается автоматически.']),
      ] } }],
    ]),
    page('early-access', ['Request early access — Tallo', 'Ранний доступ — Tallo'], ['Request early access to Tallo online booking: tell us about your studio or salon and we invite you to the next wave by email.', 'Запросите ранний доступ к онлайн-записи Tallo: расскажите о студии или салоне — пригласим в следующую волну по эл. почте.'], [
      pageHero(L, ['Early access', 'Ранний доступ'], ['Request early access', 'Запросите ранний доступ']),
      ['contact', { variant: 'split', props: { heading: L('Your studio', 'Ваша студия'), intro: L('The request goes to the Tallo team by email. Invitations are sent in waves; we reply to every request.', 'Заявка уходит команде Tallo по эл. почте. Приглашения рассылаются волнами; отвечаем на каждую заявку.'), form: 'access' } }],
    ]),
  ],
  forms: [formOf(L, 'access', [field.name(L), field.email(L), field.text(L, 'business', ['Studio or salon name', 'Название студии или салона'], true), field.select(L, 'type', ['Type of business', 'Тип бизнеса'], ['Yoga / fitness', 'Salon / barber', 'Therapy / coaching', 'Other'], true), field.select(L, 'staff', ['Staff', 'Сотрудников'], ['Just me', '2–8', '9+']), field.message(L, ['How do you take bookings today?', 'Как вы принимаете запись сейчас?'], false)], ['Request early access', 'Запросить ранний доступ'], ['Thank you! We will email your invitation when the next wave opens.', 'Спасибо! Пришлём приглашение по эл. почте, когда откроется следующая волна.'])],
});

// ================================================================== E-commerce

/** Capsule womenswear: editorial lookbook, collection with prices, request a piece (no online payment). */
const fashion = (L: Tx): TemplateDecl => {
  const req = (t: string) => `/request?item=${q(t)}`;
  const W = (slug: string, t: P, s: P, cat: string, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, cat, price, value, 'product', n, body, 'EUR'), ['Request this piece', 'Оставить заявку на вещь'], req);
  const pieces = productsCol(L, 'collection', ['Collection', 'Коллекция'], [
    W('wool-wrap-coat', ['Wool wrap coat, clay', 'Пальто-халат из шерсти, глина'], ['Double-faced wool, dropped shoulder, tie belt.', 'Двусторонняя шерсть, спущенное плечо, пояс.'], 'Outerwear', '€340', 340, 461, ['Double-faced wool, dropped shoulder, tie belt.\n\n## Fit\n\nRelaxed; take your usual size. Model is 176 cm and wears S.\n\n## Care\n\nDry clean only.', 'Двусторонняя шерсть, спущенное плечо, пояс.\n\n## Посадка\n\nСвободная; берите свой обычный размер. Рост модели 176 см, размер S.\n\n## Уход\n\nТолько сухая чистка.']),
    W('linen-shirt-dress', ['Linen shirt dress, oat', 'Платье-рубашка из льна, овсяный'], ['Washed linen, mid-calf length, shell buttons.', 'Стираный лён, длина до середины икры, пуговицы из ракушки.'], 'Dresses', '€165', 165, 462, ['Washed linen, mid-calf length, shell buttons.\n\n## Care\n\nMachine wash at 30 °C, line dry.', 'Стираный лён, длина до середины икры, пуговицы из ракушки.\n\n## Уход\n\nМашинная стирка 30 °C, сушка на верёвке.']),
    W('merino-knit', ['Fine merino crew knit, ink', 'Джемпер из тонкого мериноса, чернильный'], ['Extra-fine merino, ribbed hems, made in Portugal.', 'Экстратонкий меринос, рибана, сделано в Португалии.'], 'Knitwear', '€120', 120, 463, ['Extra-fine merino, ribbed hems, made in Portugal.', 'Экстратонкий меринос, рибана, сделано в Португалии.']),
    W('pleated-trousers', ['Pleated wide trousers, charcoal', 'Широкие брюки со складками, угольный'], ['Wool blend, high waist, side pockets.', 'Смесовая шерсть, высокая посадка, боковые карманы.'], 'Trousers', '€150', 150, 464, ['Wool blend, high waist, side pockets.', 'Смесовая шерсть, высокая посадка, боковые карманы.']),
    W('cotton-poplin-shirt', ['Oversized poplin shirt, white', 'Рубашка оверсайз из поплина, белая'], ['Organic cotton poplin, long cuffs.', 'Органический хлопковый поплин, длинные манжеты.'], 'Shirts', '€95', 95, 465, ['Organic cotton poplin, long cuffs.', 'Органический хлопковый поплин, длинные манжеты.']),
    W('leather-tote', ['Vegetable-tanned leather tote', 'Сумка-тоут из кожи растительного дубления'], ['Unlined, fits a 14-inch laptop, ages to a deep tan.', 'Без подкладки, вмещает ноутбук 14", со временем темнеет.'], 'Accessories', '€210', 210, 466, ['Unlined, fits a 14-inch laptop, ages to a deep tan.', 'Без подкладки, вмещает ноутбук 14", со временем темнеет.']),
  ]);
  return {
    id: 'shop-fashion-lookbook',
    name: 'Maren Atelier',
    preset: 'paper',
    themePatch: { colors: palette('#F7F4EF', '#EDE7DE', '#1F1B16', '#5C544A', '#2B2620', '#4A3F33', '#9A5536'), fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', spacing: 'spacious', container: 1360 },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { address: 'Gamle Strandvej, Copenhagen' },
    header: { variant: 'centered' },
    footer: { variant: 'minimal' },
    nav: [['/', 'Home', 'Главная'], ['/collection', 'Collection', 'Коллекция'], ['/lookbook', 'Lookbook', 'Лукбук'], ['/request', 'Request a piece', 'Заявка на вещь']],
    pages: [
      page('', ['Maren Atelier — capsule womenswear, autumn edit', 'Maren Atelier — капсульная женская одежда, осень'], ['A small capsule of coats, knits, linen and leather made in Portugal and Denmark. Browse the autumn lookbook and request a piece in your size.', 'Небольшая капсула: пальто, трикотаж, лён и кожа, сделано в Португалии и Дании. Осенний лукбук и заявка на вещь в вашем размере.'], [
        ['hero', { variant: 'editorial', props: { eyebrow: L('Autumn edit · twelve pieces', 'Осенняя капсула · двенадцать вещей'), heading: L('Fewer clothes, worn for longer', 'Меньше вещей — дольше носить'), subheading: L('A capsule made in small runs from wool, linen and leather. Each piece is reserved for you after a short fitting call.', 'Капсула из шерсти, льна и кожи небольшими партиями. Вещь резервируем после короткой консультации по размеру.'), primaryCta: link(L, ['See the lookbook', 'Смотреть лукбук'], '/lookbook'), secondaryCta: link(L, ['Request a piece', 'Оставить заявку на вещь'], '/request'), image: img(L, 'product', 460, ['Wool coat on a model by a window', 'Шерстяное пальто на модели у окна'], true) } }],
        ['gallery', { variant: 'masonry', props: { eyebrow: L('Lookbook', 'Лукбук'), heading: L('Six ways to wear the capsule', 'Шесть образов из капсулы'), items: [
          shot(L, 'product', 467, ['Coat over knit and trousers', 'Пальто поверх джемпера и брюк'], ['Coat, knit, trousers', 'Пальто, джемпер, брюки']),
          shot(L, 'product', 468, ['Linen dress with tote', 'Льняное платье и сумка'], ['Linen dress, tote', 'Льняное платье, сумка']),
          shot(L, 'product', 469, ['Poplin shirt tucked into trousers', 'Рубашка, заправленная в брюки'], ['Shirt, trousers', 'Рубашка, брюки']),
          shot(L, 'product', 470, ['Knit with dress over it', 'Джемпер поверх платья'], ['Knit over dress', 'Джемпер поверх платья']),
          shot(L, 'product', 471, ['Close-up of coat collar', 'Воротник пальто крупным планом'], ['Coat detail', 'Деталь пальто']),
        ] } }],
        ['catalog', { variant: 'cards', props: { eyebrow: L('The pieces', 'Вещи'), heading: L('Autumn collection', 'Осенняя коллекция'), collection: 'collection', limit: 3, showPrice: true, allLink: link(L, ['All pieces', 'Все вещи'], '/collection') } }],
        ['about', { variant: 'editorial', props: { heading: L('Made in small runs', 'Небольшими партиями'), body: L('We cut each style in runs of 40 to 80 in two family workshops — one near Porto for knits and shirts, one in Jutland for coats. When a run sells out, we wait for next season.', 'Каждую модель шьём партиями по 40–80 штук в двух семейных мастерских — под Порту (трикотаж и рубашки) и в Ютландии (пальто). Если партия закончилась, ждём следующего сезона.') } }],
        ['columns', { variant: 'wide-right', props: { heading: L('Size and fit', 'Размер и посадка'), cols: [
          { blocks: [block('heading', L, ['Not sure about the size?', 'Сомневаетесь в размере?']), block('text', L, ['Leave a request and a stylist calls you within a day to check measurements.', 'Оставьте заявку — стилист перезвонит в течение дня и уточнит мерки.'])] },
          { blocks: [block('list', L, ['Sizes XS–XL; coats run relaxed\nFree alterations on hems and sleeves\nReturns within 30 days of delivery', 'Размеры XS–XL; пальто свободного кроя\nБесплатная подгонка низа и рукавов\nВозврат в течение 30 дней после доставки']), blockLink(L, ['Request a piece', 'Оставить заявку на вещь'], '/request')] },
        ] } }],
        ['cta', { variant: 'centered', props: { heading: L('Reserve a piece from this run', 'Зарезервируйте вещь из этой партии'), text: L('Tell us the piece, size and colour. We confirm availability and send payment details by email — nothing is charged on this site.', 'Укажите вещь, размер и цвет. Подтвердим наличие и пришлём реквизиты по эл. почте — на сайте оплата не списывается.'), cta: link(L, ['Request a piece', 'Оставить заявку на вещь'], '/request') } }],
      ]),
      page('collection', ['Collection — Maren Atelier', 'Коллекция — Maren Atelier'], ['Coats, dresses, knitwear, trousers, shirts and leather bags from the Maren Atelier autumn capsule, with prices, materials and fit notes.', 'Пальто, платья, трикотаж, брюки, рубашки и кожаные сумки осенней капсулы Maren Atelier — цены, материалы и посадка.'], [
        pageHero(L, ['Collection', 'Коллекция'], ['Autumn collection', 'Осенняя коллекция'], undefined, 'editorial'),
        ['catalog', { variant: 'cards', props: { heading: L('All pieces', 'Все вещи'), collection: 'collection', limit: 0, showPrice: true } }],
      ]),
      page('lookbook', ['Lookbook — Maren Atelier', 'Лукбук — Maren Atelier'], ['The Maren Atelier autumn lookbook: six outfits from twelve pieces, with the coat, linen dress, merino knit, pleated trousers, poplin shirt and tote.', 'Осенний лукбук Maren Atelier: шесть образов из двенадцати вещей — пальто, льняное платье, джемпер, брюки, рубашка и сумка.'], [
        pageHero(L, ['Lookbook', 'Лукбук'], ['Autumn lookbook', 'Осенний лукбук']),
        ['gallery', { variant: 'feature', props: { heading: L('Outfits', 'Образы'), items: [
          shot(L, 'product', 472, ['Coat and wide trousers outdoors', 'Пальто и широкие брюки на улице'], ['Look 1 — wrap coat, merino knit, pleated trousers', 'Образ 1 — пальто, джемпер, брюки со складками']),
          shot(L, 'product', 473, ['Linen dress at the beach', 'Льняное платье у моря'], ['Look 2 — linen dress and tote', 'Образ 2 — льняное платье и сумка']),
          shot(L, 'product', 474, ['Poplin shirt and trousers', 'Рубашка из поплина и брюки'], ['Look 3 — poplin shirt, trousers', 'Образ 3 — рубашка, брюки']),
        ] } }],
      ]),
      page('request', ['Request a piece — Maren Atelier', 'Заявка на вещь — Maren Atelier'], ['Request a piece from the Maren Atelier capsule: choose size and colour, and a stylist confirms availability and fit by email or phone.', 'Оставьте заявку на вещь из капсулы Maren Atelier: размер и цвет — стилист подтвердит наличие и посадку по эл. почте или телефону.'], [
        pageHero(L, ['Request a piece', 'Заявка на вещь'], ['Request a piece', 'Заявка на вещь']),
        ['contact', { variant: 'split', props: { heading: L('Your piece', 'Ваша вещь'), intro: L('The request goes to the atelier by email. We reserve the piece for three days after confirming; no payment is taken on this site.', 'Заявка уходит в ателье по эл. почте. После подтверждения резервируем вещь на три дня; на сайте оплата не принимается.'), form: 'request' } }],
      ]),
    ],
    collections: [pieces],
    forms: [formOf(L, 'request', [field.name(L), field.email(L), field.phone(L), field.text(L, 'item', ['Piece', 'Вещь'], true), field.select(L, 'size', ['Size', 'Размер'], ['XS', 'S', 'M', 'L', 'XL'], true), field.text(L, 'colour', ['Colour', 'Цвет']), field.message(L, ['Questions about fit', 'Вопросы о посадке'], false)], ['Request this piece', 'Оставить заявку на вещь'], ['Thank you! A stylist will confirm availability and fit within one working day.', 'Спасибо! Стилист подтвердит наличие и посадку в течение рабочего дня.'])],
  };
};

/** Vegetable box subscription: pick a box, this week's contents, first-box request (payment arranged later). */
const produce = (L: Tx): TemplateDecl => {
  const req = (t: string) => `/first-box?box=${q(t)}`;
  const B = (slug: string, t: P, s: P, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, 'Boxes', price, value, 'food', n, body, 'GBP'), ['Request this box', 'Заявка на этот набор'], req);
  const boxes = productsCol(L, 'boxes', ['Boxes', 'Наборы'], [
    B('small-veg-box', ['Small veg box', 'Малый овощной набор'], ['For one or two: 7–8 seasonal vegetables, about 4 kg.', 'На одного-двух: 7–8 сезонных овощей, около 4 кг.'], '£16.50 / week', 16.5, 480, ['For one or two: 7–8 seasonal vegetables, about 4 kg.\n\n## Typical week\n\nPotatoes, carrots, onions, a green, a salad, squash or roots, one surprise.', 'На одного-двух: 7–8 сезонных овощей, около 4 кг.\n\n## Обычная неделя\n\nКартофель, морковь, лук, зелень, салат, тыква или корнеплоды, один сюрприз.']),
    B('family-veg-box', ['Family veg box', 'Семейный овощной набор'], ['For three to four: 9–10 vegetables, about 7 kg.', 'На трёх-четырёх: 9–10 овощей, около 7 кг.'], '£23.00 / week', 23, 481, ['For three to four: 9–10 vegetables, about 7 kg.', 'На трёх-четырёх: 9–10 овощей, около 7 кг.']),
    B('fruit-and-veg-box', ['Fruit and veg box', 'Набор овощей и фруктов'], ['Six vegetables and four fruits, UK-grown first.', 'Шесть овощей и четыре фрукта, в первую очередь британские.'], '£25.50 / week', 25.5, 482, ['Six vegetables and four fruits, UK-grown first.', 'Шесть овощей и четыре фрукта, в первую очередь британские.']),
  ]);
  const steps: QuizStepDecl[] = [
    { field: 'household', question: ['How many people eat at home?', 'Сколько человек едят дома?'], options: [[['1–2', '1–2'], 0], [['3–4', '3–4'], 6.5], [['5 or more', '5 и больше'], 12]] },
    { field: 'fruit', question: ['Add fruit?', 'Добавить фрукты?'], options: [[['Vegetables only', 'Только овощи'], 0], [['Add fruit', 'Добавить фрукты'], 9]] },
    { field: 'often', question: ['How often?', 'Как часто?'], options: [[['Every week', 'Каждую неделю'], 0], [['Every other week', 'Раз в две недели'], 0]] },
  ];
  return {
    id: 'shop-produce-box',
    name: 'Fennby Farm Box',
    preset: 'emerald',
    themePatch: { colors: palette('#FBFAF3', '#EEF3E2', '#1E2A14', '#4D5A3F', '#3B6E1F', '#234412', '#B23F22'), fonts: { heading: 'geometric', body: 'humanist' }, radius: 'lg', spacing: 'comfortable', container: 1180 },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { phone: '+44 1223 555 0182', address: 'Fennby Farm, Cambridgeshire' },
    header: { variant: 'default', props: { phone: L('+44 1223 555 0182') } },
    footer: { variant: 'columns', props: { text: L('Organic vegetables from our farm and neighbours, delivered on Thursdays.', 'Органические овощи с нашей фермы и от соседей, доставка по четвергам.') } },
    nav: [['/', 'Home', 'Главная'], ['/boxes', 'Boxes', 'Наборы'], ['/this-thursday', 'This Thursday', 'В этот четверг'], ['/first-box', 'First box', 'Первый набор']],
    pages: [
      page('', ['Fennby Farm Box — organic veg boxes on Thursdays', 'Fennby Farm Box — органические овощи по четвергам'], ['Seasonal organic vegetable and fruit boxes from Fennby Farm, delivered every Thursday around Cambridge. Pick a box size and request your first delivery.', 'Сезонные наборы органических овощей и фруктов с фермы Fennby, доставка по четвергам вокруг Кембриджа. Выберите набор и оставьте заявку.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Organic veg boxes · Thursdays', 'Органические наборы · по четвергам'), heading: L('Picked on Wednesday, on your doorstep Thursday', 'Собрано в среду — у вашей двери в четверг'), subheading: L('Seasonal vegetables from our farm and three neighbours within 15 miles. Skip or pause any week.', 'Сезонные овощи с нашей фермы и трёх соседних хозяйств в радиусе 25 км. Любую неделю можно пропустить.'), primaryCta: link(L, ['Find my box size', 'Подобрать набор'], '#box-finder'), secondaryCta: link(L, ['See the boxes', 'Смотреть наборы'], '/boxes'), image: img(L, 'food', 479, ['Crate of carrots, kale and squash', 'Ящик с морковью, капустой и тыквой'], true) } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How it works', 'Как это работает'), heading: L('Three steps to your first box', 'Три шага до первого набора'), items: [
          step(L, ['Choose a box', 'Выберите набор'], ['Small, family or with fruit.', 'Малый, семейный или с фруктами.']),
          step(L, ['We confirm delivery', 'Подтверждаем доставку'], ['We check your postcode and email your first Thursday and payment link.', 'Проверяем индекс и присылаем дату первого четверга и ссылку на оплату.']),
          step(L, ['Skip any week', 'Пропускайте любую неделю'], ['Reply to the Monday email by Tuesday noon.', 'Ответьте на письмо понедельника до полудня вторника.']),
        ] } }],
        ['catalog', { variant: 'cards', props: { eyebrow: L('Boxes', 'Наборы'), heading: L('Three boxes, delivered free', 'Три набора, доставка бесплатно'), collection: 'boxes', limit: 3, showPrice: true, allLink: link(L, ['Compare boxes', 'Сравнить наборы'], '/boxes') }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['quiz', { variant: 'steps', attrs: { id: 'box-finder', className: '', data: {} }, props: { eyebrow: L('Box finder', 'Подбор набора'), heading: L('Which box suits your kitchen?', 'Какой набор подойдёт вашей кухне?'), intro: L('Three questions and an indicative weekly price.', 'Три вопроса — и ориентировочная цена в неделю.'), form: 'finder', basePrice: 16.5, currency: L('£'), steps: quizSteps(L, steps), finalTitle: L('Where should we confirm your first box?', 'Куда подтвердить первый набор?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') } }],
        ['faq', { variant: 'grid', props: { heading: L('Before your first box', 'Перед первым набором'), items: [
          qa(L, ['Where do you deliver?', 'Куда доставляете?'], ['Cambridge and villages within 15 miles of the farm.', 'Кембридж и деревни в радиусе 25 км от фермы.']),
          qa(L, ['When do I pay?', 'Когда оплачивать?'], ['After we confirm delivery we email a payment link; nothing is charged on this site.', 'После подтверждения доставки пришлём ссылку на оплату; на сайте ничего не списывается.']),
          qa(L, ['Can I swap vegetables?', 'Можно заменить овощи?'], ['Tell us up to three things you never want, and we swap them.', 'Укажите до трёх овощей, которые не любите, — заменим.']),
          qa(L, ['Is the packaging plastic-free?', 'Упаковка без пластика?'], ['Boxes are returned and reused; salad bags are home-compostable.', 'Коробки возвращаются и используются снова; пакеты для салата компостируемые.']),
        ] } }],
      ]),
      page('boxes', ['Veg boxes and prices — Fennby Farm Box', 'Наборы и цены — Fennby Farm Box'], ['Small, family and fruit-and-veg boxes from Fennby Farm with weekly prices and typical contents. Open a box to request your first delivery.', 'Малый, семейный и набор овощей с фруктами — цены в неделю и обычный состав. Откройте набор, чтобы оставить заявку.'], [
        pageHero(L, ['Boxes', 'Наборы'], ['Choose your box', 'Выберите набор'], ['Prices include delivery on Thursdays.', 'Цены включают доставку по четвергам.']),
        ['catalog', { variant: 'list', props: { heading: L('All boxes', 'Все наборы'), collection: 'boxes', limit: 0, showPrice: true } }],
      ]),
      page('this-thursday', ['In the box this Thursday — Fennby Farm Box', 'В наборе в этот четверг — Fennby Farm Box'], ['What is in the Fennby veg boxes this Thursday: the vegetables, where they were grown and a simple recipe idea from the farm kitchen.', 'Что в наборах Fennby в этот четверг: какие овощи, где выращены, и простая идея рецепта с фермерской кухни.'], [
        pageHero(L, ['This Thursday', 'В этот четверг'], ['In the box this Thursday', 'В наборе в этот четверг'], ['Contents change with the harvest; this list is an example week.', 'Состав меняется вместе с урожаем; это пример недели.']),
        ['features', { variant: 'cards', props: { heading: L('This week’s vegetables', 'Овощи этой недели'), items: [
          item(L, 'leaf', ['Cavolo nero', 'Кале неро'], ['Fennby Farm, picked Wednesday morning.', 'Ферма Fennby, собрано утром в среду.']),
          item(L, 'leaf', ['Crown Prince squash', 'Тыква «Краун Принс»'], ['Stored since October, sweet and dense.', 'Хранится с октября, сладкая и плотная.']),
          item(L, 'leaf', ['Chantenay carrots', 'Морковь «Шантане»'], ['Hollow Lane Farm, 6 miles away.', 'Ферма Hollow Lane, в 10 км.']),
        ] } }],
        ['about', { variant: 'image-left', props: { heading: L('Recipe idea: roast squash with kale and lentils', 'Идея рецепта: запечённая тыква с кале и чечевицей'), body: L('Roast squash wedges at 200 °C for 35 minutes, wilt the kale with garlic, fold through cooked lentils and finish with lemon.', 'Запеките дольки тыквы при 200 °C 35 минут, потушите кале с чесноком, смешайте с варёной чечевицей и добавьте лимон.'), image: img(L, 'food', 483, ['Roast squash with greens', 'Запечённая тыква с зеленью']) } }],
      ]),
      page('first-box', ['Request your first box — Fennby Farm Box', 'Заявка на первый набор — Fennby Farm Box'], ['Request your first Fennby veg box: choose a box and give your postcode. We confirm the delivery Thursday and send a payment link by email.', 'Оставьте заявку на первый набор Fennby: выберите набор и укажите индекс. Подтвердим четверг доставки и пришлём ссылку на оплату.'], [
        pageHero(L, ['First box', 'Первый набор'], ['Request your first box', 'Заявка на первый набор']),
        ['contact', { variant: 'centered', props: { heading: L('Your delivery', 'Ваша доставка'), intro: L('The request goes to the farm office by email. We confirm within one working day; payment is arranged by email, not on this site.', 'Заявка уходит в офис фермы по эл. почте. Подтверждаем в течение рабочего дня; оплата — по ссылке в письме, не на сайте.'), form: 'first-box' } }],
      ]),
    ],
    collections: [boxes],
    forms: [
      quizForm(L, 'finder', steps, ['Request my first box', 'Отправить заявку на первый набор'], ['Thank you! We will check your postcode and confirm your first Thursday by email.', 'Спасибо! Проверим индекс и подтвердим первый четверг по эл. почте.']),
      formOf(L, 'first-box', [field.name(L), field.email(L), field.phone(L), field.text(L, 'box', ['Box', 'Набор'], true), field.text(L, 'postcode', ['Postcode', 'Индекс'], true, 20), field.select(L, 'often', ['How often', 'Как часто'], ['Every week', 'Every other week'], true), field.message(L, ['Vegetables you never want', 'Овощи, которые не любите'], false)], ['Request my first box', 'Отправить заявку на первый набор'], ['Thank you! We will confirm your first Thursday and send a payment link by email.', 'Спасибо! Подтвердим первый четверг и пришлём ссылку на оплату по эл. почте.']),
    ],
  };
};

/** E-bike brand: photo-first, big specs, model comparison, test-ride request, service. */
const ebike = (L: Tx): TemplateDecl => {
  const ride = (t: string) => `/test-ride?model=${q(t)}`;
  const M = (slug: string, t: P, s: P, cat: string, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, cat, price, value, 'product', n, body, 'EUR'), ['Request a test ride', 'Записаться на тест-райд'], ride);
  const models = productsCol(L, 'models', ['Models', 'Модели'], [
    M('volta-city', ['Volta City', 'Электровелосипед Volta City'], ['Step-through commuter, 80 km range, belt drive.', 'Городской с низкой рамой, запас хода 80 км, ременной привод.'], 'City', '€2,490', 2490, 490, ['Step-through commuter, 80 km range, belt drive.\n\n## Specs\n\nMotor 250 W rear hub · battery 500 Wh · weight 21 kg · hydraulic disc brakes.', 'Городской с низкой рамой, запас хода 80 км, ременной привод.\n\n## Характеристики\n\nМотор 250 Вт в заднем колесе · батарея 500 Вт·ч · вес 21 кг · гидравлические дисковые тормоза.']),
    M('volta-sport', ['Volta Sport', 'Электровелосипед Volta Sport'], ['Light diamond frame, 100 km range, 19 kg.', 'Лёгкая классическая рама, запас хода 100 км, 19 кг.'], 'Sport', '€2,990', 2990, 491, ['Light diamond frame, 100 km range, 19 kg.\n\n## Specs\n\nMotor 250 W · battery 600 Wh · weight 19 kg.', 'Лёгкая классическая рама, запас хода 100 км, 19 кг.\n\n## Характеристики\n\nМотор 250 Вт · батарея 600 Вт·ч · вес 19 кг.']),
    M('volta-cargo', ['Volta Cargo', 'Грузовой электровелосипед Volta Cargo'], ['Long-tail cargo bike for two children or 60 kg of shopping.', 'Грузовой с удлинённой рамой: двое детей или 60 кг покупок.'], 'Cargo', '€4,290', 4290, 492, ['Long-tail cargo bike for two children or 60 kg of shopping.\n\n## Specs\n\nMid-drive 250 W · dual battery 1,000 Wh · payload 200 kg.', 'Грузовой с удлинённой рамой: двое детей или 60 кг покупок.\n\n## Характеристики\n\nМотор в каретке 250 Вт · две батареи 1000 Вт·ч · грузоподъёмность 200 кг.']),
  ]);
  return {
    id: 'shop-ebike',
    name: 'Volta Cycles',
    preset: 'graphite',
    themePatch: { colors: palette('#FFFFFF', '#F2F3F5', '#121417', '#4E5560', '#0F172A', '#1E293B', '#C42B55'), fonts: { heading: 'geometric', body: 'geometric' }, radius: 'md', spacing: 'spacious', container: 1280 },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { phone: '+31 20 555 0193', address: 'Westerpark, Amsterdam' },
    header: { variant: 'floating' },
    footer: { variant: 'statement', props: { text: L('Electric bikes designed in Amsterdam, serviced in our own workshops.', 'Электровелосипеды, спроектированные в Амстердаме и обслуживаемые в наших мастерских.') } },
    nav: [['/', 'Home', 'Главная'], ['/models', 'Models', 'Модели'], ['/service', 'Service', 'Сервис'], ['/test-ride', 'Test ride', 'Тест-райд']],
    pages: [
      page('', ['Volta Cycles — electric bikes with a free test ride', 'Volta Cycles — электровелосипеды с бесплатным тест-райдом'], ['City, sport and cargo electric bikes designed in Amsterdam. Compare range, weight and price, then request a free 30-minute test ride at our showroom.', 'Городские, спортивные и грузовые электровелосипеды из Амстердама. Сравните запас хода, вес и цену и запишитесь на бесплатный тест-райд.'], [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Electric bikes · Amsterdam', 'Электровелосипеды · Амстердам'), heading: L('Ride across town without arriving tired', 'Через весь город — и не устать'), subheading: L('Three bikes, one belt drive, no chain grease. Ride one for 30 minutes before you decide.', 'Три велосипеда, ременной привод, никакой смазки цепи. Прокатитесь 30 минут, прежде чем решать.'), primaryCta: link(L, ['Request a test ride', 'Записаться на тест-райд'], '/test-ride'), secondaryCta: link(L, ['Compare models', 'Сравнить модели'], '/models'), image: img(L, 'product', 489, ['Electric bike against a brick wall', 'Электровелосипед у кирпичной стены'], true) } }],
        ['stats', { variant: 'band', props: { items: [stat(L, '100 km', ['range on one charge', 'на одном заряде']), stat(L, '19 kg', ['lightest model', 'самая лёгкая модель']), stat(L, '25 km/h', ['assisted speed', 'скорость с поддержкой']), stat(L, '2 yrs', ['service included', 'обслуживание включено'])] }, style: { background: 'secondary', paddingY: 'lg', columns: 4, align: 'center' } }],
        ['features', { variant: 'bento', props: { eyebrow: L('Inside every Volta', 'Внутри каждого Volta'), heading: L('Built to skip the workshop', 'Создан, чтобы реже бывать в мастерской'), items: [
          item(L, 'bolt', ['Removable battery', 'Съёмная батарея'], ['Charge it at your desk; full in 4 hours.', 'Заряжайте на работе; полный заряд за 4 часа.']),
          item(L, 'shield', ['Belt drive', 'Ременной привод'], ['No oil, no rust, 20,000 km between changes.', 'Без масла и ржавчины, 20 000 км до замены.']),
          item(L, 'lock', ['Built-in lock and tracking', 'Встроенный замок и трекинг'], ['Locks from the app; shows where it is if it goes missing.', 'Закрывается из приложения; покажет, где велосипед, если он пропадёт.']),
          item(L, 'cpu', ['Over-the-air updates', 'Обновления по воздуху'], ['Motor tuning improves without a visit.', 'Настройки мотора улучшаются без визита в мастерскую.']),
          item(L, 'shield', ['Hydraulic disc brakes', 'Гидравлические дисковые тормоза'], ['Confident stops in the rain, with or without cargo.', 'Уверенное торможение в дождь — с грузом и без.']),
          item(L, 'phone', ['Phone mount and USB-C', 'Держатель телефона и USB-C'], ['Navigation on the bars, charged by the bike.', 'Навигация на руле, зарядка от велосипеда.']),
        ] } }],
        ['pricing', { variant: 'table', props: { heading: L('Compare the three models', 'Сравните три модели'), intro: L('Prices include VAT and two years of service.', 'Цены с НДС и двумя годами обслуживания.'), items: [
          plan(L, ['City', 'City'], ['€2,490', '€2,490'], ['', ''], ['Range 80 km\nWeight 21 kg\nStep-through frame\nFront rack', 'Запас хода 80 км\nВес 21 кг\nНизкая рама\nПередний багажник'], [['Request a test ride', 'Записаться на тест-райд'], '/test-ride?model=Volta%20City']),
          plan(L, ['Sport', 'Sport'], ['€2,990', '€2,990'], ['', ''], ['Range 100 km\nWeight 19 kg\nDiamond frame\nLighter wheels', 'Запас хода 100 км\nВес 19 кг\nКлассическая рама\nОблегчённые колёса'], [['Request a test ride', 'Записаться на тест-райд'], '/test-ride?model=Volta%20Sport'], true),
          plan(L, ['Cargo', 'Cargo'], ['€4,290', '€4,290'], ['', ''], ['Range 120 km\nPayload 200 kg\nTwo child seats\nDual battery', 'Запас хода 120 км\nГрузоподъёмность 200 кг\nДва детских кресла\nДве батареи'], [['Request a test ride', 'Записаться на тест-райд'], '/test-ride?model=Volta%20Cargo']),
        ] } }],
        ['testimonials', { variant: 'spotlight', props: { heading: L('Riders after a month', 'Райдеры через месяц'), items: [
          quote(L, ['I sold the second car. The Cargo does the school run and the weekly shop.', 'Продали вторую машину. Cargo возит детей в школу и закупки на неделю.'], ['Femke de Wit', 'Фемке де Вит'], ['Rides a Volta Cargo', 'Ездит на Volta Cargo']),
          quote(L, ['Twelve kilometres each way and I arrive without a shower.', 'Двенадцать километров в одну сторону — и душ на работе не нужен.'], ['Jonas Berg', 'Йонас Берг'], ['Rides a Volta Sport', 'Ездит на Volta Sport']),
        ] } }],
        ['contact', { variant: 'split', props: { heading: L('Book 30 minutes on the bike', '30 минут на велосипеде'), intro: L('Choose a model and a day. We confirm a slot at the Westerpark showroom by email; the test ride is free.', 'Выберите модель и день. Подтвердим время в шоуруме в Вестерпарке по эл. почте; тест-райд бесплатный.'), form: 'ride' } }],
      ]),
      page('models', ['Models — Volta Cycles electric bikes', 'Модели — электровелосипеды Volta Cycles'], ['Volta City, Sport and Cargo electric bikes: range, weight, frame and price. Open a model for full specs and request a test ride.', 'Электровелосипеды Volta City, Sport и Cargo: запас хода, вес, рама и цена. Откройте модель и запишитесь на тест-райд.'], [
        pageHero(L, ['Models', 'Модели'], ['Three bikes for three kinds of trips', 'Три велосипеда для трёх видов поездок']),
        ['catalog', { variant: 'feature', props: { heading: L('All models', 'Все модели'), collection: 'models', limit: 0, showPrice: true } }],
      ]),
      page('service', ['Service — Volta Cycles', 'Сервис — Volta Cycles'], ['Two years of service included with every Volta: what is covered, how pick-up repairs work, battery care and spare parts.', 'Два года обслуживания с каждым Volta: что входит, как работает ремонт с выездом, уход за батареей и запчасти.'], [
        pageHero(L, ['Service', 'Сервис'], ['Two years of service included', 'Два года обслуживания включены']),
        ['services', { variant: 'list', props: { heading: L('What is covered', 'Что входит'), items: [
          service(L, 'clock', ['Annual check', 'Ежегодная проверка'], ['Brakes, belt, firmware and battery health.', 'Тормоза, ремень, прошивка и состояние батареи.']),
          service(L, 'truck', ['Pick-up repairs', 'Ремонт с выездом'], ['We collect the bike in Amsterdam and lend you another.', 'Заберём велосипед по Амстердаму и дадим подменный.']),
          service(L, 'box', ['Spare parts', 'Запчасти'], ['Parts stocked for at least seven years after a model ends.', 'Запчасти на складе минимум семь лет после снятия модели.']),
        ] } }],
        ['faq', { variant: 'two-column', props: { heading: L('Service questions', 'Вопросы о сервисе'), items: [
          qa(L, ['How long does a battery last?', 'Сколько служит батарея?'], ['About 1,000 full charges before it holds 80%.', 'Около 1000 полных циклов, после чего держит 80% ёмкости.']),
          qa(L, ['What if I live outside Amsterdam?', 'Что если я живу не в Амстердаме?'], ['Partner workshops in 14 Dutch cities handle checks and repairs.', 'Партнёрские мастерские в 14 городах Нидерландов делают проверки и ремонт.']),
        ] } }],
      ]),
      page('test-ride', ['Request a test ride — Volta Cycles', 'Тест-райд — Volta Cycles'], ['Request a free 30-minute test ride on a Volta City, Sport or Cargo at the Westerpark showroom. We confirm a time slot by email.', 'Запишитесь на бесплатный 30-минутный тест-райд Volta City, Sport или Cargo в шоуруме в Вестерпарке. Время подтвердим по эл. почте.'], [
        pageHero(L, ['Test ride', 'Тест-райд'], ['Request a free test ride', 'Запишитесь на бесплатный тест-райд']),
        ['contact', { variant: 'cards', props: { heading: L('Your ride', 'Ваш тест-райд'), intro: L('The request goes to the showroom team by email; they reply with a confirmed slot. This is a request, not an online booking.', 'Заявка уходит команде шоурума по эл. почте; вам ответят с подтверждённым временем. Это заявка, а не онлайн-бронирование.'), form: 'ride' } }],
      ]),
    ],
    collections: [models],
    forms: [formOf(L, 'ride', [field.name(L), field.email(L), field.phone(L), field.text(L, 'model', ['Model', 'Модель'], true), field.text(L, 'day', ['Preferred day and time', 'Удобные день и время'], true), field.select(L, 'height', ['Your height', 'Ваш рост'], ['Under 165 cm', '165–180 cm', 'Over 180 cm']), field.message(L, ['Anything we should know?', 'Что нам стоит знать?'], false)], ['Request a test ride', 'Записаться на тест-райд'], ['Thank you! The showroom will email you a confirmed time slot within one working day.', 'Спасибо! Шоурум пришлёт подтверждённое время в течение рабочего дня.'])],
  };
};

// ================================================================== Real estate

/** Office space to let: available floors with areas, building specs, location, viewing request. */
const office = (L: Tx): TemplateDecl => {
  const view = (t: string) => `/viewing?space=${q(t)}`;
  const S = (slug: string, t: P, s: P, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, 'Available', price, value, 'building', n, body, 'GBP'), ['Arrange a viewing', 'Записаться на просмотр'], view);
  const spaces = productsCol(L, 'spaces', ['Spaces', 'Площади'], [
    S('floor-3', ['Third floor — 1,240 m²', 'Третий этаж — 1 240 м²'], ['Whole floor, open plan, south terrace, available now.', 'Целый этаж, открытая планировка, южная терраса, свободен.'], '£68 per ft² per year', 68, 500, ['Whole floor, open plan, south terrace, available now.\n\n## Specification\n\nRaised floors, 2.9 m clear ceiling height, 1 person per 8 m² occupancy, 6 lifts.\n\n## Terms\n\nNew lease, 5 or 10 years, rent-free period negotiable.', 'Целый этаж, открытая планировка, южная терраса, свободен.\n\n## Характеристики\n\nФальшпол, высота потолков 2,9 м, 1 человек на 8 м², 6 лифтов.\n\n## Условия\n\nНовый договор на 5 или 10 лет, арендные каникулы обсуждаются.']),
    S('floor-6-east', ['Sixth floor east — 610 m²', 'Шестой этаж, восток — 610 м²'], ['Half floor, fitted with meeting rooms and kitchen.', 'Половина этажа, с переговорными и кухней.'], '£72 per ft² per year', 72, 501, ['Half floor, fitted with meeting rooms and kitchen.', 'Половина этажа, с переговорными и кухней.']),
    S('ground-studio', ['Ground floor studio — 280 m²', 'Студия на первом этаже — 280 м²'], ['Own street entrance, suits a showroom or studio.', 'Отдельный вход с улицы, подходит для шоурума или студии.'], '£58 per ft² per year', 58, 502, ['Own street entrance, suits a showroom or studio.', 'Отдельный вход с улицы, подходит для шоурума или студии.']),
    S('floor-9', ['Ninth floor — 1,180 m²', 'Девятый этаж — 1 180 м²'], ['Top floor with roof terrace access, from March.', 'Верхний этаж с выходом на крышу, с марта.'], '£79 per ft² per year', 79, 503, ['Top floor with roof terrace access, from March.', 'Верхний этаж с выходом на крышу, с марта.']),
  ]);
  return {
    id: 'realestate-commercial-office',
    name: 'Northarc Workspace',
    preset: 'sand',
    themePatch: { colors: palette('#F5F6F4', '#FFFFFF', '#1A1D1A', '#535A53', '#33475B', '#1F2E3D', '#8A5A16'), fonts: { heading: 'system-sans', body: 'system-sans' }, radius: 'none', spacing: 'comfortable', container: 1320 },
    orgType: 'RealEstateAgent',
    adminPreset: 'catalog',
    org: { phone: '+44 20 5550 0204', address: '1 Northarc Yard, King’s Cross, London' },
    header: { variant: 'default', props: { phone: L('+44 20 5550 0204') } },
    footer: { variant: 'columns', props: { text: L('Northarc Workspace: 14,000 m² of offices at King’s Cross, let directly by the owner.', 'Northarc Workspace: 14 000 м² офисов у Кингс-Кросс, аренда напрямую от собственника.') } },
    nav: [['/', 'Home', 'Главная'], ['/spaces', 'Available space', 'Свободные площади'], ['/building', 'The building', 'Здание'], ['/viewing', 'Arrange a viewing', 'Просмотр']],
    pages: [
      page('', ['Northarc Workspace — offices to let at King’s Cross', 'Northarc Workspace — офисы в аренду у Кингс-Кросс'], ['Office floors from 280 to 1,240 m² at King’s Cross, let directly by the owner. See available space, building specification and arrange a viewing.', 'Офисные этажи от 280 до 1 240 м² у Кингс-Кросс, аренда напрямую от собственника. Свободные площади, характеристики здания и запись на просмотр.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Offices to let · King’s Cross', 'Офисы в аренду · Кингс-Кросс'), heading: L('Floors from 280 to 1,240 m², four minutes from six Tube lines', 'Этажи от 280 до 1 240 м² в четырёх минутах от шести линий метро'), subheading: L('A refurbished 1960s building with new services, terraces and cycle storage — let directly by the owner.', 'Реконструированное здание 1960-х с новыми инженерными системами, террасами и велопарковкой — аренда напрямую от собственника.'), primaryCta: link(L, ['Arrange a viewing', 'Записаться на просмотр'], '/viewing'), secondaryCta: link(L, ['See available space', 'Свободные площади'], '/spaces'), image: img(L, 'building', 499, ['Office building façade at dusk', 'Фасад офисного здания в сумерках'], true) } }],
        ['catalog', { variant: 'list', props: { eyebrow: L('Available now', 'Свободно сейчас'), heading: L('Available space', 'Свободные площади'), collection: 'spaces', limit: 4, showPrice: true, allLink: link(L, ['All space', 'Все площади'], '/spaces') } }],
        ['features', { variant: 'cards', props: { eyebrow: L('Specification', 'Характеристики'), heading: L('The building in numbers', 'Здание в цифрах'), items: [
          item(L, 'home', ['2.9 m ceilings', 'Потолки 2,9 м'], ['Clear height on every floor after the refurbishment.', 'Чистая высота на каждом этаже после реконструкции.']),
          item(L, 'leaf', ['All-electric', 'Полностью электрическое'], ['Heat pumps and rooftop solar; no gas on site.', 'Тепловые насосы и солнечные панели на крыше; газа нет.']),
          item(L, 'users', ['1 person per 8 m²', '1 человек на 8 м²'], ['Lifts, air and washrooms sized for dense occupancy.', 'Лифты, вентиляция и санузлы рассчитаны на плотную рассадку.']),
        ] } }],
        ['columns', { variant: 'wide-right', props: { eyebrow: L('Location', 'Расположение'), heading: L('Getting here', 'Как добраться'), cols: [
          { blocks: [block('heading', L, ['Transport', 'Транспорт']), block('list', L, ['King’s Cross St Pancras — 4 min walk\nEurostar — 6 min walk\n180 cycle spaces with showers', 'Кингс-Кросс Сент-Панкрас — 4 мин пешком\nЕвростар — 6 мин пешком\n180 мест для велосипедов с душевыми'])] },
          { blocks: [block('heading', L, ['Around the building', 'Вокруг здания']), block('text', L, ['Canal-side restaurants, two gyms and a public library within five minutes. The ground floor café is open to tenants from 7:30.', 'Рестораны у канала, два спортзала и публичная библиотека в пяти минутах. Кафе на первом этаже работает для арендаторов с 7:30.']), blockLink(L, ['About the building', 'О здании'], '/building')] },
        ] } }],
        ['cta', { variant: 'banner', props: { heading: L('See the floors in person', 'Посмотрите этажи вживую'), text: L('Viewings run Monday to Friday, 9:00–17:00, with the building manager.', 'Просмотры с понедельника по пятницу, 9:00–17:00, с управляющим зданием.'), cta: link(L, ['Arrange a viewing', 'Записаться на просмотр'], '/viewing') } }],
      ]),
      page('spaces', ['Available office space — Northarc Workspace', 'Свободные офисы — Northarc Workspace'], ['Office floors and studios available at Northarc Workspace, King’s Cross: area, rent per square foot, fit-out and availability date.', 'Свободные офисные этажи и студии в Northarc Workspace у Кингс-Кросс: площадь, ставка, отделка и дата освобождения.'], [
        pageHero(L, ['Available space', 'Свободные площади'], ['Floors and studios to let', 'Этажи и студии в аренду'], ['Rents exclude service charge and business rates.', 'Ставки без эксплуатационных расходов и налога на бизнес-недвижимость.']),
        ['catalog', { variant: 'cards', props: { heading: L('All available space', 'Все свободные площади'), collection: 'spaces', limit: 0, showPrice: true } }],
      ]),
      page('building', ['The building — Northarc Workspace', 'Здание — Northarc Workspace'], ['Northarc Workspace building specification: ceiling heights, all-electric services, terraces, cycle storage and the refurbishment completed in 2026.', 'Характеристики здания Northarc Workspace: высота потолков, полностью электрические системы, террасы, велопарковка и реконструкция 2026 года.'], [
        pageHero(L, ['The building', 'Здание'], ['A 1960s frame with new services', 'Каркас 1960-х с новыми системами'], undefined, 'editorial'),
        ['about', { variant: 'image-left', props: { heading: L('Refurbished, not rebuilt', 'Реконструировано, а не снесено'), body: L('We kept the concrete frame and replaced everything else: façade, services, lifts and roof. Keeping the frame saved most of the embodied carbon of a new building.', 'Мы сохранили бетонный каркас и заменили всё остальное: фасад, инженерные системы, лифты и кровлю. Это сэкономило большую часть «встроенного» углерода нового здания.'), image: img(L, 'building', 504, ['Refurbished office floor with exposed concrete', 'Обновлённый офисный этаж с открытым бетоном']) } }],
        ['gallery', { variant: 'grid', props: { heading: L('Inside', 'Внутри'), items: [
          shot(L, 'building', 505, ['Reception', 'Ресепшен'], ['Reception', 'Ресепшен']),
          shot(L, 'building', 506, ['Roof terrace', 'Терраса на крыше'], ['Roof terrace', 'Терраса на крыше']),
          shot(L, 'building', 507, ['Cycle store with showers', 'Велопарковка с душевыми'], ['Cycle store', 'Велопарковка']),
        ] } }],
      ]),
      page('viewing', ['Arrange a viewing — Northarc Workspace', 'Запись на просмотр — Northarc Workspace'], ['Arrange a viewing of office space at Northarc Workspace: tell us the area you need and your move date, and the building manager confirms a time.', 'Запишитесь на просмотр офисов Northarc Workspace: укажите нужную площадь и дату переезда — управляющий подтвердит время.'], [
        pageHero(L, ['Viewing', 'Просмотр'], ['Arrange a viewing', 'Запишитесь на просмотр']),
        ['contact', { variant: 'split', props: { heading: L('Your requirement', 'Ваш запрос'), intro: L('The request goes to the letting team by email; they confirm a viewing slot within one working day.', 'Заявка уходит в отдел аренды по эл. почте; время просмотра подтвердят в течение рабочего дня.'), form: 'viewing' } }],
      ]),
    ],
    collections: [spaces],
    forms: [formOf(L, 'viewing', [field.name(L), field.email(L), field.phone(L), field.text(L, 'company', ['Company', 'Компания'], true), field.text(L, 'space', ['Space you are interested in', 'Интересующая площадь']), field.select(L, 'size', ['Area needed', 'Нужная площадь'], ['Under 300 m²', '300–700 m²', '700–1,300 m²', 'More than one floor'], true), field.text(L, 'move', ['Target move date', 'Желаемая дата переезда'])], ['Arrange a viewing', 'Записаться на просмотр'], ['Thank you! The letting team will confirm a viewing slot within one working day.', 'Спасибо! Отдел аренды подтвердит время просмотра в течение рабочего дня.'])],
  };
};

/** Seaside holiday cottages let by the owner: cottages, the area, guest reviews, date enquiry (no booking). */
const cottages = (L: Tx): TemplateDecl => {
  const ask = (t: string) => `/dates?cottage=${q(t)}`;
  const C = (slug: string, t: P, s: P, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, 'Cottages', price, value, 'building', n, body, 'GBP'), ['Ask about free dates', 'Спросить о свободных датах'], ask);
  const homes = productsCol(L, 'cottages', ['Cottages', 'Коттеджи'], [
    C('heron-cottage', ['Heron Cottage — sleeps 4', 'Коттедж «Цапля» — 4 гостя'], ['Flint cottage with a wood burner and a view over the saltmarsh.', 'Кремнёвый коттедж с печью и видом на солончаки.'], 'from £135 a night', 135, 510, ['Flint cottage with a wood burner and a view over the saltmarsh.\n\n## Inside\n\nTwo bedrooms (one double, one twin), one bathroom, open kitchen and sitting room.\n\n## Good to know\n\nOne dog welcome. Minimum three nights; Friday or Monday arrivals in summer.', 'Кремнёвый коттедж с печью и видом на солончаки.\n\n## Внутри\n\nДве спальни (с двуспальной и двумя односпальными), ванная, кухня-гостиная.\n\n## Полезно знать\n\nМожно с одной собакой. Минимум три ночи; летом заезд в пятницу или понедельник.']),
    C('boathouse', ['The Boathouse — sleeps 2', 'Лодочный домик — 2 гостя'], ['Converted boathouse on the quay, steps from the water.', 'Перестроенный лодочный сарай на причале, в шаге от воды.'], 'from £110 a night', 110, 511, ['Converted boathouse on the quay, steps from the water.', 'Перестроенный лодочный сарай на причале, в шаге от воды.']),
    C('samphire-house', ['Samphire House — sleeps 8', 'Дом «Солерос» — 8 гостей'], ['Family house with a walled garden, ten minutes to the beach.', 'Семейный дом с садом за стеной, десять минут до пляжа.'], 'from £260 a night', 260, 512, ['Family house with a walled garden, ten minutes to the beach.', 'Семейный дом с садом за стеной, десять минут до пляжа.']),
  ]);
  return {
    id: 'realestate-holiday-cottages',
    name: 'Saltmarsh Cottages',
    preset: 'ocean',
    themePatch: { colors: palette('#F6F8F7', '#E6EFEC', '#10201D', '#4A5C58', '#1F5F67', '#143F45', '#9A4F1E'), fonts: { heading: 'system-serif', body: 'humanist' }, radius: 'lg', spacing: 'spacious', container: 1200 },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { phone: '+44 1263 555 0211', address: 'The Quay, Blakeney, Norfolk' },
    header: { variant: 'centered' },
    footer: { variant: 'statement', props: { text: L('Three cottages on the north Norfolk coast, let by the family who looks after them.', 'Три коттеджа на северном побережье Норфолка — сдаёт семья, которая за ними ухаживает.') } },
    nav: [['/', 'Home', 'Главная'], ['/cottages', 'Cottages', 'Коттеджи'], ['/area', 'The area', 'Окрестности'], ['/dates', 'Free dates', 'Свободные даты']],
    pages: [
      page('', ['Saltmarsh Cottages — holiday cottages on the Norfolk coast', 'Saltmarsh Cottages — коттеджи на побережье Норфолка'], ['Three holiday cottages by the saltmarsh in Blakeney, let directly by the owners. See the cottages, the area and ask about free dates for your stay.', 'Три коттеджа у солончаков в Блейкни, аренда напрямую от владельцев. Коттеджи, окрестности и вопрос о свободных датах.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('Holiday cottages · north Norfolk', 'Коттеджи для отдыха · северный Норфолк'), heading: L('Wake up to the tide coming in over the marsh', 'Просыпайтесь под прилив над солончаками'), subheading: L('Three cottages on the quay at Blakeney, cared for and let by one family since 1998.', 'Три коттеджа на причале в Блейкни — с 1998 года их сдаёт и бережёт одна семья.'), primaryCta: link(L, ['Ask about free dates', 'Спросить о свободных датах'], '/dates'), secondaryCta: link(L, ['See the cottages', 'Смотреть коттеджи'], '/cottages'), image: img(L, 'building', 509, ['Flint cottage by the saltmarsh', 'Кремнёвый коттедж у солончаков'], true) } }],
        ['catalog', { variant: 'feature', props: { eyebrow: L('The cottages', 'Коттеджи'), heading: L('Sleeps two to eight', 'От двух до восьми гостей'), collection: 'cottages', limit: 3, showPrice: true, allLink: link(L, ['All cottages', 'Все коттеджи'], '/cottages') } }],
        ['testimonials', { variant: 'wall', props: { heading: L('From the guest book', 'Из гостевой книги'), items: [
          quote(L, ['We watched seals from the boat trip and came home to the wood burner already lit.', 'Смотрели на тюленей с лодки, а дома уже горела печь.'], ['The Ashworths', 'Семья Эшворт'], ['Heron Cottage, October', 'Коттедж «Цапля», октябрь']),
          quote(L, ['The quietest week we have had in years. The Boathouse is tiny and perfect.', 'Самая тихая неделя за много лет. Лодочный домик крошечный и идеальный.'], ['Priya and Tom', 'Прия и Том'], ['The Boathouse, March', 'Лодочный домик, март']),
          quote(L, ['Room for three generations and the garden kept the children busy all week.', 'Места хватило трём поколениям, а сад занял детей на всю неделю.'], ['The Okonjo family', 'Семья Оконджо'], ['Samphire House, August', 'Дом «Солерос», август']),
        ] } }],
        ['services', { variant: 'list', props: { eyebrow: L('Included', 'Включено'), heading: L('Every stay includes', 'В каждое проживание входит'), items: [
          service(L, 'home', ['Linen, towels and logs', 'Бельё, полотенца и дрова'], ['Beds made and the first basket of logs ready.', 'Застеленные кровати и первая корзина дров.']),
          service(L, 'heart', ['Dogs welcome in two cottages', 'С собаками — в двух коттеджах'], ['Towels and a bowl for them, too.', 'Для них тоже есть полотенце и миска.']),
          service(L, 'phone', ['A local host', 'Местный хозяин'], ['We live five minutes away and answer the phone.', 'Живём в пяти минутах и отвечаем на звонки.']),
        ] } }],
        ['cta', { variant: 'card', props: { heading: L('Tell us your dates', 'Назовите ваши даты'), text: L('We reply with what is free and the price within a day. Nothing is booked or charged until you confirm by email.', 'Ответим, что свободно и сколько стоит, в течение дня. Ничего не бронируется и не списывается, пока вы не подтвердите по эл. почте.'), cta: link(L, ['Ask about free dates', 'Спросить о свободных датах'], '/dates') } }],
      ]),
      page('cottages', ['The cottages — Saltmarsh Cottages', 'Коттеджи — Saltmarsh Cottages'], ['Heron Cottage, The Boathouse and Samphire House in Blakeney: bedrooms, guests, dogs and nightly prices. Open a cottage to ask about free dates.', 'Коттедж «Цапля», Лодочный домик и дом «Солерос» в Блейкни: спальни, гости, собаки и цены за ночь. Откройте коттедж, чтобы спросить о датах.'], [
        pageHero(L, ['Cottages', 'Коттеджи'], ['Three cottages on the quay', 'Три коттеджа на причале']),
        ['catalog', { variant: 'cards', props: { heading: L('All cottages', 'Все коттеджи'), collection: 'cottages', limit: 0, showPrice: true } }],
      ]),
      page('area', ['The area — Saltmarsh Cottages', 'Окрестности — Saltmarsh Cottages'], ['What to do around Blakeney: seal trips, coastal walks, birdwatching on the marsh, beaches and the best places to eat, recommended by your hosts.', 'Чем заняться в Блейкни: лодки к тюленям, прогулки по побережью, птицы на солончаках, пляжи и места, где вкусно поесть, — советы хозяев.'], [
        pageHero(L, ['The area', 'Окрестности'], ['Around Blakeney', 'Вокруг Блейкни'], undefined, 'split'),
        ['gallery', { variant: 'masonry', props: { heading: L('Five minutes to an hour away', 'От пяти минут до часа пути'), items: [
          shot(L, 'abstract', 513, ['Seals on a sandbank', 'Тюлени на отмели'], ['Seal trips from the quay', 'Лодки к тюленям от причала']),
          shot(L, 'abstract', 514, ['Coastal path at sunset', 'Тропа вдоль побережья на закате'], ['Norfolk Coast Path', 'Тропа побережья Норфолка']),
          shot(L, 'abstract', 515, ['Wide sandy beach', 'Широкий песчаный пляж'], ['Holkham beach, 20 min', 'Пляж Холкем, 20 мин']),
          shot(L, 'food', 516, ['Crab sandwich at a harbour café', 'Сэндвич с крабом в кафе у гавани'], ['Cromer crab', 'Краб из Кромера']),
        ] } }],
      ]),
      page('dates', ['Ask about free dates — Saltmarsh Cottages', 'Свободные даты — Saltmarsh Cottages'], ['Ask about free dates at Saltmarsh Cottages: choose a cottage, your dates and number of guests. We reply with availability and price within a day.', 'Спросите о свободных датах в Saltmarsh Cottages: коттедж, даты и число гостей. Ответим о наличии и цене в течение дня.'], [
        pageHero(L, ['Free dates', 'Свободные даты'], ['Ask about free dates', 'Спросите о свободных датах']),
        ['contact', { variant: 'centered', props: { heading: L('Your stay', 'Ваш отдых'), intro: L('This is an enquiry, not a booking: it goes to us by email and nothing is reserved until we confirm and you agree.', 'Это запрос, а не бронирование: он приходит нам по эл. почте, и ничего не резервируется, пока мы не подтвердим, а вы не согласитесь.'), form: 'dates' } }],
      ]),
    ],
    collections: [homes],
    forms: [formOf(L, 'dates', [field.name(L), field.email(L), field.phone(L), field.text(L, 'cottage', ['Cottage', 'Коттедж'], true), field.text(L, 'dates', ['Arrival and departure', 'Заезд и выезд'], true), field.select(L, 'guests', ['Guests', 'Гостей'], ['1–2', '3–4', '5–8'], true), field.select(L, 'dog', ['Bringing a dog?', 'Будет собака?'], ['No', 'Yes']), field.message(L, ['Anything else?', 'Что-то ещё?'], false)], ['Ask about free dates', 'Спросить о свободных датах'], ['Thank you! We will reply with availability and the price within one day.', 'Спасибо! Ответим о свободных датах и цене в течение дня.'])],
  };
};

/** Property management for landlords: service packages with fees, process, landlord guide, rental valuation quiz. */
const management = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'type', question: ['What kind of property?', 'Какой объект?'], options: [[['Flat', 'Квартира'], 0], [['House', 'Дом'], 350], [['House share (HMO)', 'Дом с комнатами в аренду'], 900]] },
    { field: 'bedrooms', question: ['How many bedrooms?', 'Сколько спален?'], options: [[['Studio or 1', 'Студия или 1'], 0], [['2', '2'], 300], [['3 or more', '3 и больше'], 650]] },
    { field: 'area', question: ['Where is it?', 'Где находится?'], options: [[['City centre', 'Центр'], 250], [['Inner suburbs', 'Ближние районы'], 0], [['Outer areas', 'Окраины'], -150]] },
  ];
  return {
    id: 'realestate-property-management',
    name: 'Corwen Estates',
    preset: 'plum',
    themePatch: { colors: palette('#FFFFFF', '#F6F1F3', '#1C1A1E', '#57505A', '#7A1F3D', '#4E1327', '#2E6B4F'), fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'sm', spacing: 'comfortable', container: 1200 },
    orgType: 'RealEstateAgent',
    org: { phone: '+44 117 555 0228', address: 'Queen Square, Bristol' },
    header: { variant: 'default', props: { phone: L('+44 117 555 0228') } },
    footer: { variant: 'minimal' },
    nav: [['/', 'Home', 'Главная'], ['/packages', 'Packages', 'Пакеты'], ['/landlord-guide', 'Landlord guide', 'Гид собственника'], ['/contact', 'Contact', 'Контакты']],
    pages: [
      page('', ['Corwen Estates — letting and property management in Bristol', 'Corwen Estates — сдача и управление недвижимостью в Бристоле'], ['Tenant-find and full management packages for landlords in Bristol, with fees stated up front. Get a free rental valuation in three questions.', 'Поиск арендатора и полное управление для собственников в Бристоле — комиссии указаны заранее. Бесплатная оценка аренды за три вопроса.'], [
        ['hero', { variant: 'editorial', props: { eyebrow: L('For landlords in Bristol', 'Для собственников в Бристоле'), heading: L('Let your property without becoming its caretaker', 'Сдавайте квартиру, не становясь её завхозом'), subheading: L('We find tenants, collect rent and handle repairs — with one named property manager and fees you can see before you sign.', 'Находим арендаторов, собираем арендную плату и решаем ремонт — с персональным управляющим и комиссиями, видными до подписания.'), primaryCta: link(L, ['Get a rental valuation', 'Получить оценку аренды'], '#valuation'), secondaryCta: link(L, ['Compare packages', 'Сравнить пакеты'], '/packages') } }],
        ['quiz', { variant: 'wide', attrs: { id: 'valuation', className: '', data: {} }, props: { eyebrow: L('Rental valuation', 'Оценка аренды'), heading: L('What could your property let for?', 'За сколько можно сдать ваш объект?'), intro: L('An indicative monthly rent from three answers; a manager confirms it after a visit.', 'Ориентировочная арендная плата в месяц по трём ответам; управляющий подтвердит её после осмотра.'), form: 'valuation', basePrice: 1150, currency: L('£'), steps: quizSteps(L, steps), finalTitle: L('Where should we send your valuation?', 'Куда отправить оценку?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }],
        ['pricing', { variant: 'cards', props: { eyebrow: L('Packages', 'Пакеты'), heading: L('Two ways to let with us', 'Два варианта сдачи с нами'), items: [
          plan(L, ['Tenant find', 'Поиск арендатора'], ['8%', '8%'], ['of the first year’s rent + VAT', 'от аренды за первый год + НДС'], ['Valuation and marketing\nViewings and referencing\nTenancy agreement and deposit registration', 'Оценка и реклама\nПоказы и проверка арендаторов\nДоговор и регистрация депозита'], [['Get a rental valuation', 'Получить оценку аренды'], '/#valuation']),
          plan(L, ['Full management', 'Полное управление'], ['12%', '12%'], ['of monthly rent + VAT', 'от ежемесячной аренды + НДС'], ['Everything in Tenant find\nRent collection and arrears\nRepairs with vetted trades\nInspections twice a year', 'Всё из «Поиска арендатора»\nСбор аренды и работа с долгами\nРемонт проверенными мастерами\nОсмотры дважды в год'], [['Get a rental valuation', 'Получить оценку аренды'], '/#valuation'], true),
        ] } }],
        ['process', { variant: 'timeline', props: { eyebrow: L('First month', 'Первый месяц'), heading: L('From valuation to first rent', 'От оценки до первой оплаты'), items: [
          step(L, ['Valuation visit', 'Осмотр и оценка'], ['A manager visits and confirms the rent and any safety work needed.', 'Управляющий осматривает объект, подтверждает ставку и нужные работы по безопасности.'], ['Week 1', 'Неделя 1']),
          step(L, ['Marketing and viewings', 'Реклама и показы'], ['Photos, floor plan and listing; we run every viewing.', 'Фото, планировка и объявление; все показы проводим сами.'], ['Weeks 1–3', 'Недели 1–3']),
          step(L, ['Move-in', 'Заселение'], ['Referencing, inventory and keys handed over.', 'Проверка арендатора, опись и передача ключей.'], ['Week 4', 'Неделя 4']),
        ] } }],
        ['team', { variant: 'cards', props: { heading: L('Your property managers', 'Ваши управляющие'), items: [
          person(L, 5, ['Delyth Corwen', 'Делит Корвен'], ['Founder and lettings director', 'Основатель, директор по аренде']),
          person(L, 6, ['Sam Adebayo', 'Сэм Адебайо'], ['Property manager, central Bristol', 'Управляющий, центр Бристоля']),
          person(L, 7, ['Lucia Ferraro', 'Лючия Ферраро'], ['Property manager, Clifton and Redland', 'Управляющая, Клифтон и Редленд']),
        ] } }],
      ]),
      page('packages', ['Letting packages and fees — Corwen Estates', 'Пакеты и комиссии — Corwen Estates'], ['Corwen Estates packages for landlords: tenant find at 8% of the first year’s rent or full management at 12% of monthly rent, with every extra fee listed.', 'Пакеты Corwen Estates: поиск арендатора за 8% от аренды первого года или полное управление за 12% от ежемесячной аренды; все сборы перечислены.'], [
        pageHero(L, ['Packages', 'Пакеты'], ['Fees, stated up front', 'Комиссии — заранее'], ['All fees include VAT where shown.', 'Все комиссии указаны с НДС там, где это отмечено.']),
        ['pricing', { variant: 'compact', props: { heading: L('Packages', 'Пакеты'), items: [
          plan(L, ['Tenant find', 'Поиск арендатора'], ['8%', '8%'], ['of the first year’s rent + VAT', 'от аренды за первый год + НДС'], ['Valuation and marketing\nViewings and referencing\nTenancy agreement and deposit registration', 'Оценка и реклама\nПоказы и проверка арендаторов\nДоговор и регистрация депозита'], [['Contact us', 'Связаться с нами'], '/contact']),
          plan(L, ['Full management', 'Полное управление'], ['12%', '12%'], ['of monthly rent + VAT', 'от ежемесячной аренды + НДС'], ['Everything in Tenant find\nRent collection and arrears\nRepairs with vetted trades\nInspections twice a year', 'Всё из «Поиска арендатора»\nСбор аренды и работа с долгами\nРемонт проверенными мастерами\nОсмотры дважды в год'], [['Contact us', 'Связаться с нами'], '/contact'], true),
        ] } }],
        ['faq', { variant: 'accordion', props: { heading: L('Other fees', 'Прочие сборы'), items: [
          qa(L, ['Is there a set-up fee?', 'Есть ли плата за подключение?'], ['No. You pay only the percentage of the package you choose.', 'Нет. Вы платите только процент выбранного пакета.']),
          qa(L, ['Who pays for safety certificates?', 'Кто платит за сертификаты безопасности?'], ['The landlord; we arrange them at the contractor’s price with no mark-up.', 'Собственник; мы организуем их по цене подрядчика без наценки.']),
          qa(L, ['Can I switch packages?', 'Можно сменить пакет?'], ['Yes, at the end of any tenancy, with one month’s notice.', 'Да, по окончании любого договора аренды с уведомлением за месяц.']),
        ] } }],
      ]),
      page('landlord-guide', ['Landlord guide — Corwen Estates', 'Гид собственника — Corwen Estates'], ['A plain-language guide for Bristol landlords: safety certificates, deposits, licensing, inventories and what to do before the first tenant moves in.', 'Простой гид для собственников в Бристоле: сертификаты безопасности, депозиты, лицензирование, опись и что сделать до заселения первого арендатора.'], [
        pageHero(L, ['Landlord guide', 'Гид собственника'], ['Before your first tenant moves in', 'До заселения первого арендатора']),
        ['curriculum', { variant: 'accordion', props: { heading: L('Checklist', 'Чек-лист'), modules: [
          { title: L('Safety certificates', 'Сертификаты безопасности'), lessons: L('Gas safety certificate (yearly)\nElectrical installation report (every five years)\nEnergy performance certificate, rating E or above\nSmoke and carbon monoxide alarms', 'Сертификат газовой безопасности (ежегодно)\nОтчёт об электропроводке (раз в пять лет)\nЭнергетический сертификат, класс E или выше\nДатчики дыма и угарного газа'), duration: L('Before marketing', 'До начала рекламы') },
          { title: L('Deposits and paperwork', 'Депозит и документы'), lessons: L('Register the deposit within 30 days\nGive the tenant the prescribed information\nRight-to-rent checks', 'Зарегистрировать депозит в течение 30 дней\nПередать арендатору обязательную информацию\nПроверка права на аренду'), duration: L('At move-in', 'При заселении') },
          { title: L('Licensing', 'Лицензирование'), lessons: L('Check whether your area needs a selective licence\nHouse shares may need an HMO licence', 'Проверьте, нужна ли в вашем районе выборочная лицензия\nДля домов с комнатами может требоваться лицензия HMO'), duration: L('Before the tenancy', 'До начала аренды') },
        ] } }],
      ]),
      page('contact', ['Contact — Corwen Estates', 'Контакты — Corwen Estates'], ['Contact Corwen Estates in Queen Square, Bristol: ask about letting your property, request a valuation visit or speak to a property manager.', 'Свяжитесь с Corwen Estates на Куин-сквер в Бристоле: вопросы о сдаче, осмотр для оценки или разговор с управляющим.'], [
        pageHero(L, ['Contact', 'Контакты'], ['Talk to a property manager', 'Поговорите с управляющим']),
        ['contact', { variant: 'cards', props: { heading: L('Send us a message', 'Напишите нам'), intro: L('Messages go to the lettings team by email; we reply within one working day.', 'Сообщения уходят в отдел аренды по эл. почте; отвечаем в течение рабочего дня.'), form: 'contact' } }],
      ]),
    ],
    forms: [
      quizForm(L, 'valuation', steps, ['Send my valuation', 'Отправить оценку'], ['Thank you! A property manager will email your valuation and suggest a visit.', 'Спасибо! Управляющий пришлёт оценку по эл. почте и предложит время осмотра.']),
      formOf(L, 'contact', [field.name(L), field.email(L), field.phone(L), field.text(L, 'address', ['Property address or postcode', 'Адрес или индекс объекта']), field.message(L)], ['Send a message', 'Отправить сообщение'], ['Thank you! The lettings team will reply within one working day.', 'Спасибо! Отдел аренды ответит в течение рабочего дня.']),
    ],
  };
};

// ================================================================== Agency / services

/** PR and communications consultancy: insights first, selected work, the team, brief conversation. */
const pr = (L: Tx): TemplateDecl => {
  const insights = postsCol(L, 'insights', ['Insights', 'Аналитика'], [
    post(L, 'trust-after-a-recall', '2026-11-18', ['Rebuilding trust after a product recall', 'Как вернуть доверие после отзыва продукции'], ['What the first 72 hours, the first month and the first year should look like.', 'Какими должны быть первые 72 часа, первый месяц и первый год.'], 521, ['What the first 72 hours, the first month and the first year should look like.\n\n## The first 72 hours\n\nSay what you know, what you do not know yet and when you will speak next. Silence is read as indifference.\n\n## The first month\n\nShow the fix, not the apology: what changed in the process, who checks it and how customers can verify it.', 'Какими должны быть первые 72 часа, первый месяц и первый год.\n\n## Первые 72 часа\n\nСкажите, что известно, что пока неизвестно и когда будет следующее заявление. Молчание воспринимают как безразличие.\n\n## Первый месяц\n\nПокажите исправление, а не извинение: что изменилось в процессе, кто проверяет и как клиенты могут в этом убедиться.'], undefined, 'abstract'),
    post(L, 'ceo-on-linkedin', '2026-11-04', ['Should your chief executive be on LinkedIn?', 'Нужен ли генеральному директору LinkedIn?'], ['A practical test for when a personal voice helps the company — and when it does not.', 'Практический тест: когда личный голос помогает компании, а когда нет.'], 522, ['A practical test for when a personal voice helps the company — and when it does not.', 'Практический тест: когда личный голос помогает компании, а когда нет.']),
    post(L, 'local-press-still-matters', '2026-10-21', ['Local press still moves planning decisions', 'Местная пресса всё ещё влияет на градостроительные решения'], ['Why regional coverage matters more than national headlines for infrastructure projects.', 'Почему для инфраструктурных проектов региональные СМИ важнее федеральных заголовков.'], 523, ['Why regional coverage matters more than national headlines for infrastructure projects.', 'Почему для инфраструктурных проектов региональные СМИ важнее федеральных заголовков.']),
  ]);
  return {
    id: 'agency-pr-comms',
    name: 'Larkspur PR',
    preset: 'paper',
    themePatch: { colors: palette('#FFFFFF', '#F4F2EE', '#191714', '#57524A', '#8C1C13', '#5A120C', '#2D6299'), fonts: { heading: 'system-serif', body: 'system-serif' }, radius: 'none', spacing: 'comfortable', container: 1180 },
    orgType: 'Organization',
    org: { phone: '+44 20 5550 0231', address: 'Bloomsbury, London' },
    header: { variant: 'default' },
    footer: { variant: 'columns', props: { text: L('Corporate communications, issues and crisis counsel, and media relations.', 'Корпоративные коммуникации, кризисный консалтинг и работа со СМИ.') } },
    nav: [['/', 'Home', 'Главная'], ['/work', 'Work', 'Работы'], ['/insights', 'Insights', 'Аналитика'], ['/contact', 'Discuss a brief', 'Обсудить задачу']],
    pages: [
      page('', ['Larkspur PR — corporate communications and crisis counsel', 'Larkspur PR — корпоративные коммуникации и кризисный PR'], ['Larkspur PR advises companies on reputation, media relations and crisis communications. Read our insights and get in touch to discuss your brief.', 'Larkspur PR консультирует компании по репутации, работе со СМИ и кризисным коммуникациям. Читайте аналитику и обсудите с нами задачу.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Corporate communications', 'Корпоративные коммуникации'), heading: L('When the story is about you, tell it first', 'Если история о вас — расскажите её первыми'), subheading: L('Reputation, media relations and crisis counsel for companies that would rather be understood than merely mentioned.', 'Репутация, работа со СМИ и кризисный консалтинг для компаний, которым важно, чтобы их понимали, а не просто упоминали.'), primaryCta: link(L, ['Discuss a brief', 'Обсудить задачу'], '/contact'), secondaryCta: link(L, ['Read our insights', 'Читать аналитику'], '/insights'), image: img(L, 'abstract', 520, ['Abstract composition of printed columns', 'Абстрактная композиция газетных колонок'], true) } }],
        ['news', { variant: 'feature', props: { eyebrow: L('Insights', 'Аналитика'), heading: L('What we are thinking about', 'О чём мы думаем'), collection: 'insights', limit: 3, allLink: link(L, ['All insights', 'Вся аналитика'], '/insights') } }],
        ['about', { variant: 'editorial', props: { heading: L('Counsel, not volume', 'Совет, а не объём'), body: L('We take on a small number of clients and give each a senior partner who answers the phone. Our work is measured by decisions changed and crises shortened, not by clippings.\n\nMost of our clients come to us before something happens; some come the night it does.', 'Мы берём немного клиентов, и у каждого есть старший партнёр, который отвечает на звонки. Наша работа измеряется изменёнными решениями и сокращёнными кризисами, а не количеством публикаций.\n\nБольшинство клиентов приходят до того, как что-то случилось; некоторые — в ту самую ночь.') } }],
        ['team', { variant: 'list', props: { heading: L('Partners', 'Партнёры'), items: [
          person(L, 8, ['Eleanor Voss', 'Элеонора Восс'], ['Managing partner · crisis and issues', 'Управляющий партнёр · кризисы']),
          person(L, 9, ['Kwame Asante', 'Кваме Асанте'], ['Partner · corporate reputation', 'Партнёр · корпоративная репутация']),
          person(L, 10, ['Marta Lindgren', 'Марта Линдгрен'], ['Partner · media relations', 'Партнёр · работа со СМИ']),
        ] } }],
        ['logos', { variant: 'inline', props: { heading: L('Clients we have advised', 'Клиенты, которых мы консультировали'), items: ['Halden Water', 'Orrin Foods', 'Castlegate Health', 'Tenby Rail'].map((n) => logo(L, n)) } }],
        ['contact', { variant: 'split', props: { heading: L('Discuss a brief', 'Обсудите задачу'), intro: L('Tell us what is happening and by when. A partner replies the same working day; urgent issues — call us.', 'Расскажите, что происходит и к какому сроку. Партнёр ответит в тот же рабочий день; срочные вопросы — по телефону.'), form: 'brief' } }],
      ]),
      page('work', ['Selected work — Larkspur PR', 'Избранные работы — Larkspur PR'], ['Selected Larkspur PR work in crisis communications, corporate reputation and media relations, described with the problem, our approach and the outcome.', 'Избранные работы Larkspur PR в кризисных коммуникациях, корпоративной репутации и работе со СМИ: задача, подход и результат.'], [
        pageHero(L, ['Work', 'Работы'], ['Selected work', 'Избранные работы'], undefined, 'editorial'),
        ['services', { variant: 'list', props: { heading: L('Cases', 'Кейсы'), items: [
          service(L, 'shield', ['A water utility after a contamination alert', 'Водоканал после сообщения о загрязнении'], ['Daily briefings, a public data page and a councillor round-table; complaints halved within a month.', 'Ежедневные брифинги, открытая страница с данными и круглый стол с депутатами; жалоб стало вдвое меньше за месяц.']),
          service(L, 'globe', ['A rail operator’s new timetable', 'Новое расписание железнодорожного оператора'], ['Regional press programme ahead of the change; coverage was 80% neutral or positive.', 'Программа для региональной прессы до изменений; 80% публикаций — нейтральные или позитивные.']),
          service(L, 'users', ['A family food business sells to its staff', 'Семейная пищевая компания переходит к сотрудникам'], ['Employee-ownership announcement handled internally first, then with trade press.', 'Объявление о передаче в собственность сотрудников — сначала внутри, затем в отраслевой прессе.']),
        ] } }],
        ['testimonials', { variant: 'cards', props: { heading: L('From clients', 'Отзывы клиентов'), items: [
          quote(L, ['They told us what we did not want to hear, early enough to act on it.', 'Нам сказали то, чего мы не хотели слышать, — достаточно рано, чтобы успеть действовать.'], ['Chief executive', 'Генеральный директор'], ['Regional utility', 'Региональная коммунальная компания']),
          quote(L, ['Calm at two in the morning, which is when it counts.', 'Спокойствие в два часа ночи — именно тогда, когда это важно.'], ['Communications director', 'Директор по коммуникациям'], ['Healthcare group', 'Медицинская группа']),
        ] } }],
      ]),
      page('insights', ['Insights — Larkspur PR', 'Аналитика — Larkspur PR'], ['Larkspur PR insights on crisis communications, executive visibility, local media and corporate reputation, written by our partners.', 'Аналитика Larkspur PR о кризисных коммуникациях, публичности руководителей, местных СМИ и корпоративной репутации — от наших партнёров.'], [
        pageHero(L, ['Insights', 'Аналитика'], ['Insights from our partners', 'Аналитика наших партнёров']),
        ['news', { variant: 'list', props: { heading: L('All insights', 'Вся аналитика'), collection: 'insights', limit: 0 } }],
      ]),
      page('contact', ['Discuss a brief — Larkspur PR', 'Обсудить задачу — Larkspur PR'], ['Discuss a communications brief with Larkspur PR: tell us the situation and your timeline. A partner replies the same working day.', 'Обсудите коммуникационную задачу с Larkspur PR: опишите ситуацию и сроки. Партнёр ответит в тот же рабочий день.'], [
        pageHero(L, ['Contact', 'Контакты'], ['Discuss a brief', 'Обсудите задачу']),
        ['contact', { variant: 'cards', props: { heading: L('Your brief', 'Ваша задача'), intro: L('Briefs go to the partners by email and are treated as confidential.', 'Задачи уходят партнёрам по эл. почте и рассматриваются конфиденциально.'), form: 'brief' } }],
      ]),
    ],
    collections: [insights],
    forms: [formOf(L, 'brief', [field.name(L), field.email(L), field.phone(L), field.text(L, 'company', ['Organisation', 'Организация'], true), field.select(L, 'need', ['What do you need?', 'Что нужно?'], ['Crisis or issue now', 'Reputation programme', 'Media relations', 'Not sure yet'], true), field.message(L, ['The situation and your timeline', 'Ситуация и сроки'])], ['Discuss a brief', 'Обсудить задачу'], ['Thank you! A partner will reply the same working day.', 'Спасибо! Партнёр ответит в тот же рабочий день.'])],
  };
};

/** Video production company (dark, cinematic): showreel stills, production process, brief form. */
const video = (L: Tx): TemplateDecl => ({
  id: 'agency-video-production',
  name: 'Reelhouse Films',
  preset: 'midnight',
  themePatch: { colors: palette('#0E0E10', '#18181C', '#F2F2F3', '#A1A1AA', '#E8C547', '#2A2A31', '#F0715A'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'sm', spacing: 'spacious', container: 1400 },
  orgType: 'LocalBusiness',
  org: { phone: '+44 161 555 0244', address: 'Ancoats, Manchester' },
  header: { variant: 'floating' },
  footer: { variant: 'statement', props: { text: L('Brand films, commercials and documentary content, from script to final grade.', 'Имиджевые фильмы, реклама и документальный контент — от сценария до цветокоррекции.') } },
  nav: [['/', 'Home', 'Главная'], ['/work', 'Work', 'Работы'], ['/services', 'Services', 'Услуги'], ['/brief', 'Send a brief', 'Бриф']],
  pages: [
    page('', ['Reelhouse Films — brand films and commercials', 'Reelhouse Films — имиджевые фильмы и реклама'], ['Reelhouse Films makes brand films, commercials and documentary content from script to final grade. See our work and send a brief for a treatment and estimate.', 'Reelhouse Films снимает имиджевые фильмы, рекламу и документальный контент от сценария до цветокоррекции. Работы и бриф для тритмента и сметы.'], [
      ['hero', { variant: 'image-bg', props: { eyebrow: L('Production company · Manchester', 'Продакшн · Манчестер'), heading: L('Films people watch to the end', 'Фильмы, которые досматривают до конца'), subheading: L('Brand films, commercials and documentary series — written, shot and finished by one crew.', 'Имиджевые фильмы, реклама и документальные серии — сценарий, съёмка и постпродакшн одной командой.'), primaryCta: link(L, ['Send a brief', 'Отправить бриф'], '/brief'), secondaryCta: link(L, ['See the work', 'Смотреть работы'], '/work'), image: img(L, 'abstract', 530, ['Film set lit at night', 'Ночная съёмочная площадка'], true) } }],
      ['gallery', { variant: 'masonry', props: { eyebrow: L('Stills', 'Кадры'), heading: L('From recent productions', 'Из последних проектов'), items: [
        shot(L, 'abstract', 531, ['Still: rider on a coastal road', 'Кадр: велосипедист на прибрежной дороге'], ['Coastline — brand film', 'Coastline — имиджевый фильм']),
        shot(L, 'abstract', 532, ['Still: baker at dawn', 'Кадр: пекарь на рассвете'], ['Early Shift — documentary', 'Early Shift — документальный']),
        shot(L, 'abstract', 533, ['Still: factory floor in blue light', 'Кадр: цех в синем свете'], ['Made Here — commercial', 'Made Here — реклама']),
        shot(L, 'abstract', 534, ['Still: runner in the rain', 'Кадр: бегун под дождём'], ['Rainmaker — commercial', 'Rainmaker — реклама']),
        shot(L, 'abstract', 535, ['Still: two hands over a map', 'Кадр: руки над картой'], ['Routes — series', 'Routes — серия']),
      ] } }],
      ['process', { variant: 'timeline', props: { eyebrow: L('Production', 'Производство'), heading: L('From brief to delivery', 'От брифа до сдачи'), items: [
        step(L, ['Treatment', 'Тритмент'], ['Idea, references and an estimate within five working days.', 'Идея, референсы и смета за пять рабочих дней.'], ['Week 1', 'Неделя 1']),
        step(L, ['Pre-production', 'Подготовка'], ['Script, casting, locations and a shot list you sign off.', 'Сценарий, кастинг, локации и раскадровка на согласование.'], ['Weeks 2–4', 'Недели 2–4']),
        step(L, ['Shoot', 'Съёмка'], ['Own crew and kit; one to five shoot days for most films.', 'Своя команда и техника; для большинства фильмов 1–5 съёмочных дней.'], ['Week 5', 'Неделя 5']),
        step(L, ['Post and delivery', 'Постпродакшн и сдача'], ['Edit, grade, sound mix and cut-downs for every channel.', 'Монтаж, цветокоррекция, звук и версии под каждый канал.'], ['Weeks 6–8', 'Недели 6–8']),
      ] } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '140+', ['films delivered', 'сданных фильмов']), stat(L, '8 wks', ['typical brief to delivery', 'обычно от брифа до сдачи']), stat(L, '11', ['people in the core crew', 'человек в основной команде']), stat(L, '4K HDR', ['standard delivery', 'стандарт сдачи'])] }, style: { background: 'secondary', paddingY: 'lg', columns: 4, align: 'center' } }],
      ['testimonials', { variant: 'spotlight', props: { heading: L('Clients on the work', 'Клиенты о работе'), items: [
        quote(L, ['The documentary did more for recruitment than two years of job ads.', 'Документальный фильм сделал для найма больше, чем два года объявлений о вакансиях.'], ['Head of people', 'Директор по персоналу'], ['Regional bakery chain', 'Региональная сеть пекарен']),
        quote(L, ['They kept the shoot to budget even when the weather did not cooperate.', 'Уложились в бюджет, даже когда погода была против.'], ['Brand manager', 'Бренд-менеджер'], ['Outdoor clothing label', 'Бренд одежды для активного отдыха']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('Have a film in mind?', 'Задумали фильм?'), text: L('Send a short brief; we reply with questions or a treatment and estimate within five working days.', 'Пришлите короткий бриф — ответим вопросами или тритментом со сметой за пять рабочих дней.'), cta: link(L, ['Send a brief', 'Отправить бриф'], '/brief') } }],
    ]),
    page('work', ['Work — Reelhouse Films', 'Работы — Reelhouse Films'], ['Recent Reelhouse Films productions: brand films, commercials and documentary series, with the client brief and what we made.', 'Последние проекты Reelhouse Films: имиджевые фильмы, реклама и документальные серии — задача клиента и что мы сняли.'], [
      pageHero(L, ['Work', 'Работы'], ['Recent productions', 'Последние проекты']),
      ['gallery', { variant: 'feature', props: { heading: L('Productions', 'Проекты'), items: [
        shot(L, 'abstract', 536, ['Coastline brand film still', 'Кадр из фильма Coastline'], ['Coastline — 90-second brand film for an outdoor label', 'Coastline — 90-секундный фильм для бренда одежды']),
        shot(L, 'abstract', 537, ['Early Shift documentary still', 'Кадр из фильма Early Shift'], ['Early Shift — 12-minute documentary for a bakery chain', 'Early Shift — 12-минутный документальный фильм для сети пекарен']),
        shot(L, 'abstract', 538, ['Made Here commercial still', 'Кадр из ролика Made Here'], ['Made Here — 30-second commercial for a manufacturer', 'Made Here — 30-секундный ролик для производителя']),
      ] } }],
    ]),
    page('services', ['Services — Reelhouse Films', 'Услуги — Reelhouse Films'], ['What Reelhouse Films makes: brand films, commercials, documentary series and social cut-downs, with typical timelines and what is included.', 'Что делает Reelhouse Films: имиджевые фильмы, реклама, документальные серии и версии для соцсетей — сроки и что входит.'], [
      pageHero(L, ['Services', 'Услуги'], ['What we make', 'Что мы снимаем'], undefined, 'split'),
      ['services', { variant: 'cards', props: { heading: L('Formats', 'Форматы'), items: [
        service(L, 'star', ['Brand films', 'Имиджевые фильмы'], ['60–180 seconds about who you are; 6–8 weeks.', '60–180 секунд о том, кто вы; 6–8 недель.']),
        service(L, 'bolt', ['Commercials', 'Реклама'], ['15–60 seconds for TV, cinema and online; 4–6 weeks.', '15–60 секунд для ТВ, кино и онлайна; 4–6 недель.']),
        service(L, 'users', ['Documentary', 'Документальное кино'], ['Short films and series about people and places; 8–12 weeks.', 'Короткие фильмы и серии о людях и местах; 8–12 недель.']),
        service(L, 'phone', ['Social cut-downs', 'Версии для соцсетей'], ['Vertical and square edits from every shoot.', 'Вертикальные и квадратные версии с каждой съёмки.']),
      ] } }],
    ]),
    page('brief', ['Send a brief — Reelhouse Films', 'Бриф — Reelhouse Films'], ['Send Reelhouse Films a brief: the film, audience, budget range and deadline. We reply with questions or a treatment and estimate.', 'Отправьте бриф Reelhouse Films: фильм, аудитория, бюджет и дедлайн. Ответим вопросами или тритментом со сметой.'], [
      pageHero(L, ['Brief', 'Бриф'], ['Send a brief', 'Отправьте бриф']),
      ['contact', { variant: 'split', props: { heading: L('About the film', 'О фильме'), intro: L('The brief goes to our producers by email. A treatment and estimate are free and without obligation.', 'Бриф уходит продюсерам по эл. почте. Тритмент и смета — бесплатно и без обязательств.'), form: 'brief' } }],
    ]),
  ],
  forms: [formOf(L, 'brief', [field.name(L), field.email(L), field.text(L, 'company', ['Company or brand', 'Компания или бренд'], true), field.select(L, 'format', ['Format', 'Формат'], ['Brand film', 'Commercial', 'Documentary', 'Social content', 'Not sure'], true), field.select(L, 'budget', ['Budget range', 'Бюджет'], ['Under £15k', '£15–40k', '£40–100k', 'Over £100k']), field.text(L, 'deadline', ['Deadline', 'Дедлайн']), field.message(L, ['What should the film do?', 'Какую задачу должен решить фильм?'])], ['Send a brief', 'Отправить бриф'], ['Thank you! A producer will reply within five working days.', 'Спасибо! Продюсер ответит в течение пяти рабочих дней.'])],
});

/** Accounting and tax for small businesses: tax deadline calendar, fixed-fee packages, free consultation. */
const accounting = (L: Tx): TemplateDecl => {
  const d = (time: P, title: P, who: P, kind: P) => ({ time: L(...time), title: L(...title), speaker: L(...who), room: L(...kind) });
  return {
    id: 'agency-accounting',
    name: 'Hollis & Varga',
    preset: 'emerald',
    themePatch: { colors: palette('#F8FAF9', '#FFFFFF', '#12201B', '#4C5B55', '#1D5C47', '#133D2F', '#8B5E1A'), fonts: { heading: 'humanist', body: 'system-sans' }, radius: 'md', spacing: 'comfortable', container: 1180 },
    orgType: 'LocalBusiness',
    org: { phone: '+44 113 555 0257', address: 'Park Square, Leeds' },
    header: { variant: 'default', props: { phone: L('+44 113 555 0257') } },
    footer: { variant: 'columns', props: { text: L('Chartered accountants for small businesses, freelancers and landlords.', 'Дипломированные бухгалтеры для малого бизнеса, фрилансеров и арендодателей.') } },
    nav: [['/', 'Home', 'Главная'], ['/services', 'Services', 'Услуги'], ['/packages', 'Packages', 'Пакеты'], ['/contact', 'Free consultation', 'Консультация']],
    pages: [
      page('', ['Hollis & Varga — accountants for small businesses', 'Hollis & Varga — бухгалтерия для малого бизнеса'], ['Fixed-fee bookkeeping, VAT, payroll and year-end accounts for small businesses in Leeds. See the tax deadlines ahead and book a free 30-minute consultation.', 'Бухучёт, НДС, зарплата и годовая отчётность за фиксированную плату для малого бизнеса в Лидсе. Налоговые сроки и бесплатная 30-минутная консультация.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('Chartered accountants · Leeds', 'Дипломированные бухгалтеры · Лидс'), heading: L('Never pay a late-filing penalty again', 'Больше никаких штрафов за опоздание с отчётностью'), subheading: L('Fixed monthly fees for bookkeeping, VAT, payroll and year-end — and a calendar that tells you what is due before it is due.', 'Фиксированная ежемесячная плата за учёт, НДС, зарплату и годовую отчётность — и календарь, который заранее напоминает о сроках.'), primaryCta: link(L, ['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact'), secondaryCta: link(L, ['See packages', 'Смотреть пакеты'], '/packages') } }],
        ['schedule', { variant: 'timeline', attrs: { id: 'deadlines', className: '', data: {} }, props: { eyebrow: L('Tax calendar', 'Налоговый календарь'), heading: L('Deadlines in the next three months', 'Сроки на ближайшие три месяца'), intro: L('Example dates for a company with a March year-end and quarterly VAT; your calendar is set up for your own dates.', 'Пример для компании с годом, заканчивающимся в марте, и квартальным НДС; ваш календарь настраивается под ваши даты.'), allLabel: L('All deadlines', 'Все сроки'), days: [
          { label: L('December', 'Декабрь'), sessions: [d(['7 Dec', '7 дек'], ['VAT return and payment, quarter to October', 'Декларация и уплата НДС за квартал по октябрь'], ['We file; you approve', 'Подаём мы, вы утверждаете'], ['VAT', 'НДС']), d(['22 Dec', '22 дек'], ['PAYE and National Insurance payment', 'Уплата НДФЛ и взносов за сотрудников'], ['From your payroll run', 'По итогам расчёта зарплаты'], ['Payroll', 'Зарплата'])] },
          { label: L('January', 'Январь'), sessions: [d(['1 Jan', '1 янв'], ['Corporation tax payment for the year to March', 'Уплата налога на прибыль за год по март'], ['Amount confirmed in October', 'Сумма подтверждена в октябре'], ['Corporation tax', 'Налог на прибыль']), d(['31 Jan', '31 янв'], ['Self Assessment return for directors', 'Личная декларация директоров'], ['We prepare from your records', 'Готовим по вашим документам'], ['Personal tax', 'Личные налоги'])] },
          { label: L('February', 'Февраль'), sessions: [d(['7 Feb', '7 фев'], ['VAT return and payment, quarter to December', 'Декларация и уплата НДС за квартал по декабрь'], ['We file; you approve', 'Подаём мы, вы утверждаете'], ['VAT', 'НДС']), d(['22 Feb', '22 фев'], ['PAYE and National Insurance payment', 'Уплата НДФЛ и взносов за сотрудников'], ['From your payroll run', 'По итогам расчёта зарплаты'], ['Payroll', 'Зарплата'])] },
        ] } }],
        ['features', { variant: 'cards', props: { eyebrow: L('How we work', 'Как мы работаем'), heading: L('Small-business accounting without surprises', 'Бухгалтерия малого бизнеса без сюрпризов'), items: [
          item(L, 'check', ['Fixed monthly fee', 'Фиксированная ежемесячная плата'], ['Agreed in advance; no hourly bills for questions.', 'Согласуется заранее; вопросы не оплачиваются по часам.']),
          item(L, 'clock', ['Reminders two weeks ahead', 'Напоминания за две недели'], ['We ask for what we need well before each deadline.', 'Запрашиваем нужное задолго до каждого срока.']),
          item(L, 'users', ['One accountant who knows you', 'Один бухгалтер, который вас знает'], ['The same person every month, reachable by phone.', 'Каждый месяц один и тот же специалист, доступный по телефону.']),
        ] } }],
        ['pricing', { variant: 'table', props: { heading: L('Packages', 'Пакеты'), intro: L('Monthly fees excluding VAT, for businesses with turnover up to £1m.', 'Ежемесячная плата без НДС, для бизнеса с оборотом до £1 млн.'), items: [
          plan(L, ['Sole trader', 'Индивидуальный предприниматель'], ['£65', '£65'], ['/month', '/мес'], ['Bookkeeping review\nSelf Assessment\nPhone and email support', 'Проверка учёта\nЛичная декларация\nПоддержка по телефону и почте'], [['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact']),
          plan(L, ['Limited company', 'Компания'], ['£145', '£145'], ['/month', '/мес'], ['Bookkeeping review\nSelf Assessment\nPhone and email support\nVAT returns\nYear-end accounts and corporation tax', 'Проверка учёта\nЛичная декларация\nПоддержка по телефону и почте\nДекларации по НДС\nГодовая отчётность и налог на прибыль'], [['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact'], true),
          plan(L, ['Growing company', 'Растущая компания'], ['£260', '£260'], ['/month', '/мес'], ['Bookkeeping review\nSelf Assessment\nPhone and email support\nVAT returns\nYear-end accounts and corporation tax\nPayroll up to 15 people\nQuarterly management accounts', 'Проверка учёта\nЛичная декларация\nПоддержка по телефону и почте\nДекларации по НДС\nГодовая отчётность и налог на прибыль\nЗарплата до 15 человек\nЕжеквартальная управленческая отчётность'], [['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact']),
        ] } }],
        ['faq', { variant: 'two-column', props: { heading: L('Before you switch', 'Перед переходом к нам'), items: [
          qa(L, ['Can you take over mid-year?', 'Можно перейти в середине года?'], ['Yes. We contact your current accountant and handle the handover.', 'Да. Мы свяжемся с вашим бухгалтером и примем дела.']),
          qa(L, ['Which software do you use?', 'Какие программы вы используете?'], ['We work with the main cloud bookkeeping tools and help you choose one.', 'Работаем с основными облачными системами учёта и поможем выбрать.']),
          qa(L, ['What does the consultation cover?', 'Что входит в консультацию?'], ['Your setup, the deadlines ahead and a fixed quote. 30 minutes, free.', 'Ваша ситуация, ближайшие сроки и фиксированная цена. 30 минут, бесплатно.']),
          qa(L, ['Are you regulated?', 'Вы регулируемая фирма?'], ['Yes, we are a firm of chartered accountants with professional indemnity insurance.', 'Да, мы фирма дипломированных бухгалтеров со страхованием профессиональной ответственности.']),
        ] } }],
        ['contact', { variant: 'cards', props: { heading: L('Book a free 30-minute consultation', 'Запишитесь на бесплатную 30-минутную консультацию'), intro: L('Tell us about your business. An accountant replies within one working day with two time options.', 'Расскажите о бизнесе. Бухгалтер ответит в течение рабочего дня и предложит два варианта времени.'), form: 'consultation' } }],
      ]),
      page('services', ['Services — Hollis & Varga', 'Услуги — Hollis & Varga'], ['Hollis & Varga services for small businesses: bookkeeping, VAT, payroll, year-end accounts, corporation tax and personal tax returns.', 'Услуги Hollis & Varga для малого бизнеса: учёт, НДС, зарплата, годовая отчётность, налог на прибыль и личные декларации.'], [
        pageHero(L, ['Services', 'Услуги'], ['By stage of your business', 'По стадиям вашего бизнеса']),
        ['services', { variant: 'list', props: { heading: L('What we do', 'Что мы делаем'), items: [
          service(L, 'spark', ['Starting up', 'Открытие'], ['Sole trader or company, registrations, first bookkeeping setup.', 'ИП или компания, регистрации, настройка учёта.']),
          service(L, 'chart', ['Running', 'Текущая работа'], ['Bookkeeping, VAT, payroll and quarterly figures.', 'Учёт, НДС, зарплата и ежеквартальные показатели.']),
          service(L, 'check', ['Year-end', 'Конец года'], ['Statutory accounts, corporation tax and directors’ returns.', 'Годовая отчётность, налог на прибыль и декларации директоров.']),
          service(L, 'key', ['Selling or closing', 'Продажа или закрытие'], ['Business sale, retirement relief and closing a company.', 'Продажа бизнеса, льготы при выходе и закрытие компании.']),
        ] } }],
      ]),
      page('packages', ['Fixed-fee packages — Hollis & Varga', 'Пакеты с фиксированной ценой — Hollis & Varga'], ['Fixed monthly accounting packages for sole traders, limited companies and growing companies, with everything included listed line by line.', 'Ежемесячные пакеты с фиксированной ценой для ИП, компаний и растущих компаний — всё, что входит, перечислено построчно.'], [
        pageHero(L, ['Packages', 'Пакеты'], ['Fixed monthly fees', 'Фиксированная ежемесячная плата']),
        ['pricing', { variant: 'cards', props: { heading: L('Choose a package', 'Выберите пакет'), items: [
          plan(L, ['Sole trader', 'Индивидуальный предприниматель'], ['£65', '£65'], ['/month', '/мес'], ['Bookkeeping review\nSelf Assessment\nPhone and email support', 'Проверка учёта\nЛичная декларация\nПоддержка по телефону и почте'], [['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact']),
          plan(L, ['Limited company', 'Компания'], ['£145', '£145'], ['/month', '/мес'], ['VAT returns\nYear-end accounts\nCorporation tax\nDirectors’ Self Assessment', 'Декларации по НДС\nГодовая отчётность\nНалог на прибыль\nДекларации директоров'], [['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact'], true),
          plan(L, ['Growing company', 'Растущая компания'], ['£260', '£260'], ['/month', '/мес'], ['Everything in Limited company\nPayroll up to 15 people\nQuarterly management accounts', 'Всё из пакета «Компания»\nЗарплата до 15 человек\nЕжеквартальная управленческая отчётность'], [['Book a free consultation', 'Записаться на бесплатную консультацию'], '/contact']),
        ] } }],
      ]),
      page('contact', ['Book a free consultation — Hollis & Varga', 'Бесплатная консультация — Hollis & Varga'], ['Book a free 30-minute consultation with a Hollis & Varga accountant: your setup, the deadlines ahead and a fixed monthly quote.', 'Запишитесь на бесплатную 30-минутную консультацию с бухгалтером Hollis & Varga: ваша ситуация, ближайшие сроки и фиксированная цена.'], [
        pageHero(L, ['Free consultation', 'Консультация'], ['Book a free consultation', 'Запишитесь на бесплатную консультацию']),
        ['contact', { variant: 'split', props: { heading: L('About your business', 'О вашем бизнесе'), intro: L('The request goes to our accountants by email; we reply within one working day.', 'Заявка уходит бухгалтерам по эл. почте; отвечаем в течение рабочего дня.'), form: 'consultation' } }],
      ]),
    ],
    forms: [formOf(L, 'consultation', [field.name(L), field.email(L), field.phone(L), field.select(L, 'type', ['Business type', 'Форма бизнеса'], ['Sole trader', 'Limited company', 'Partnership', 'Landlord', 'Not started yet'], true), field.select(L, 'turnover', ['Annual turnover', 'Годовой оборот'], ['Under £90k', '£90k–£500k', '£500k–£1m', 'Over £1m']), field.message(L, ['What do you need help with?', 'С чем нужна помощь?'], false)], ['Book a free consultation', 'Записаться на бесплатную консультацию'], ['Thank you! An accountant will reply within one working day with two time options.', 'Спасибо! Бухгалтер ответит в течение рабочего дня и предложит два варианта времени.'])],
  };
};

// ================================================================== HoReCa

/** Coffee roastery: coffees with tasting notes, brew guides, wholesale tasting request; bag request per coffee. */
const roastery = (L: Tx): TemplateDecl => {
  const bag = (t: string) => `/order?coffee=${q(t)}`;
  const C = (slug: string, t: P, s: P, cat: string, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, cat, price, value, 'food', n, body, 'GBP'), ['Request a bag', 'Заявка на пачку'], bag);
  const coffees = productsCol(L, 'coffee', ['Coffee', 'Кофе'], [
    C('huila-pink-bourbon', ['Huila Pink Bourbon, Colombia', 'Уила Пинк Бурбон, Колумбия'], ['Raspberry, black tea, cane sugar. Light roast for filter.', 'Малина, чёрный чай, тростниковый сахар. Светлая обжарка под фильтр.'], 'Filter', '£12.50 / 250 g', 12.5, 540, ['Raspberry, black tea, cane sugar. Light roast for filter.\n\n## Origin\n\nGrown at 1,750 m by the Ortiz family; washed process.\n\n## Brew\n\n15 g to 250 g water at 94 °C, 3 minutes.', 'Малина, чёрный чай, тростниковый сахар. Светлая обжарка под фильтр.\n\n## Происхождение\n\nВыращен на высоте 1750 м семьёй Ортис; мытая обработка.\n\n## Заваривание\n\n15 г на 250 г воды при 94 °C, 3 минуты.']),
    C('guji-natural', ['Guji Natural, Ethiopia', 'Гуджи натуральная, Эфиопия'], ['Blueberry, jasmine, dark chocolate. Light roast.', 'Голубика, жасмин, тёмный шоколад. Светлая обжарка.'], 'Filter', '£13.00 / 250 g', 13, 541, ['Blueberry, jasmine, dark chocolate. Light roast.', 'Голубика, жасмин, тёмный шоколад. Светлая обжарка.']),
    C('copperline-house-espresso', ['House Espresso', 'Эспрессо-бленд House'], ['Milk chocolate, hazelnut, stewed plum. Medium roast.', 'Молочный шоколад, фундук, тушёная слива. Средняя обжарка.'], 'Espresso', '£10.50 / 250 g', 10.5, 542, ['Milk chocolate, hazelnut, stewed plum. Medium roast.\n\n## Blend\n\nBrazil Cerrado 60% and Guatemala Huehuetenango 40%.', 'Молочный шоколад, фундук, тушёная слива. Средняя обжарка.\n\n## Состав\n\nБразилия Серрадо 60% и Гватемала Уэуэтенанго 40%.']),
    C('decaf-sugarcane', ['Sugarcane Decaf, Colombia', 'Декаф Sugarcane, Колумбия'], ['Caramel, red apple. Decaffeinated with sugarcane ethyl acetate.', 'Карамель, красное яблоко. Декофеинизация этилацетатом из тростника.'], 'Espresso', '£11.00 / 250 g', 11, 543, ['Caramel, red apple.', 'Карамель, красное яблоко.']),
  ]);
  const guides = postsCol(L, 'guides', ['Brew guides', 'Гиды по завариванию'], [
    post(L, 'v60-in-four-pours', '2026-11-12', ['V60 in four pours', 'V60 в четыре пролива'], ['A repeatable recipe for a bright, clean cup.', 'Повторяемый рецепт яркой и чистой чашки.'], 544, ['A repeatable recipe for a bright, clean cup.\n\n## You need\n\n15 g coffee, ground medium-fine; 250 g water at 94 °C.\n\n## Method\n\nBloom with 50 g for 40 seconds, then pour 50 g every 30 seconds. Aim to finish by 3:00.', 'Повторяемый рецепт яркой и чистой чашки.\n\n## Понадобится\n\n15 г кофе среднемелкого помола; 250 г воды при 94 °C.\n\n## Способ\n\nПредсмачивание 50 г на 40 секунд, затем по 50 г каждые 30 секунд. Закончить к 3:00.'], undefined, 'food'),
    post(L, 'french-press-without-sludge', '2026-10-28', ['French press without the sludge', 'Френч-пресс без осадка'], ['Two small changes that make the cup much cleaner.', 'Два небольших изменения, которые делают чашку намного чище.'], 545, ['Two small changes that make the cup much cleaner.', 'Два небольших изменения, которые делают чашку намного чище.'], undefined, 'food'),
    post(L, 'dialling-in-espresso', '2026-10-09', ['Dialling in espresso at home', 'Настройка эспрессо дома'], ['Start with ratio and time, then taste and adjust the grind.', 'Начните с пропорции и времени, затем пробуйте и меняйте помол.'], 546, ['Start with ratio and time, then taste and adjust the grind.', 'Начните с пропорции и времени, затем пробуйте и меняйте помол.'], undefined, 'food'),
  ]);
  return {
    id: 'horeca-coffee-roastery',
    name: 'Copperline Roastery',
    preset: 'terracotta',
    themePatch: { colors: palette('#F6F1EA', '#EBE1D3', '#221710', '#5D4C3E', '#6B3A1F', '#3E2112', '#2F6B5E'), fonts: { heading: 'geometric', body: 'humanist' }, radius: 'md', spacing: 'comfortable', container: 1200 },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { phone: '+44 117 555 0266', address: 'Stokes Croft, Bristol' },
    header: { variant: 'default' },
    footer: { variant: 'columns', props: { text: L('Small-batch roastery in Bristol: coffee for home brewers and the cafés that serve it.', 'Небольшая обжарочная в Бристоле: кофе для домашнего заваривания и для кафе.') } },
    nav: [['/', 'Home', 'Главная'], ['/coffee', 'Coffee', 'Кофе'], ['/wholesale', 'Wholesale', 'Опт'], ['/guides', 'Brew guides', 'Гиды'], ['/order', 'Request a bag', 'Заявка']],
    pages: [
      page('', ['Copperline Roastery — small-batch coffee from Bristol', 'Copperline Roastery — кофе небольшими партиями из Бристоля'], ['Seasonal single-origin and espresso coffees roasted weekly in Bristol. Tasting notes, brew guides and a wholesale tasting for your café.', 'Сезонный моносорт и эспрессо-бленды, обжарка каждую неделю в Бристоле. Ноты вкуса, гиды по завариванию и оптовая дегустация для кафе.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Roasted every Tuesday', 'Обжарка каждый вторник'), heading: L('Coffee that tastes of where it grew', 'Кофе со вкусом места, где он вырос'), subheading: L('Four coffees at a time, bought from farms we know and roasted in small batches on Stokes Croft.', 'Четыре кофе одновременно — с ферм, которые мы знаем, обжаренные небольшими партиями на Стоукс-Крофт.'), primaryCta: link(L, ['See this week’s coffee', 'Кофе этой недели'], '/coffee'), secondaryCta: link(L, ['Request a wholesale tasting', 'Запросить оптовую дегустацию'], '/wholesale'), image: img(L, 'food', 539, ['Freshly roasted beans in a cooling tray', 'Свежеобжаренные зёрна в охладителе'], true) } }],
        ['catalog', { variant: 'cards', props: { eyebrow: L('On the shelf', 'Сейчас в наличии'), heading: L('This week’s coffee', 'Кофе этой недели'), collection: 'coffee', limit: 4, showPrice: true, allLink: link(L, ['All coffee', 'Весь кофе'], '/coffee') }, style: { background: 'surface', paddingY: 'lg', columns: 4, align: 'left' } }],
        ['columns', { variant: 'wide-left', props: { eyebrow: L('Wholesale', 'Опт'), heading: L('For cafés and offices', 'Для кафе и офисов'), cols: [
          { blocks: [block('text', L, ['We supply 40 cafés across the South West. Every new partner starts with a free tasting at the roastery and barista training on your own machine.', 'Мы поставляем кофе в 40 кафе на юго-западе. Каждый новый партнёр начинает с бесплатной дегустации на обжарочной и обучения бариста на вашей машине.']), block('list', L, ['Weekly delivery, roasted to order\nEquipment advice and servicing partners\nSeasonal guest coffees', 'Еженедельная доставка, обжарка под заказ\nСоветы по оборудованию и сервисные партнёры\nСезонные гостевые сорта'])] },
          { blocks: [block('heading', L, ['Start with a tasting', 'Начните с дегустации']), blockLink(L, ['Request a wholesale tasting', 'Запросить оптовую дегустацию'], '/wholesale')] },
        ] } }],
        ['news', { variant: 'cards', props: { eyebrow: L('Brew guides', 'Гиды по завариванию'), heading: L('Brew it well at home', 'Заваривайте хорошо дома'), collection: 'guides', limit: 3, allLink: link(L, ['All guides', 'Все гиды'], '/guides') } }],
        ['cta', { variant: 'banner', props: { heading: L('Running a café?', 'У вас кафе?'), text: L('Taste our espresso and filter coffees at the roastery before you decide.', 'Попробуйте наш эспрессо и фильтр на обжарочной, прежде чем решать.'), cta: link(L, ['Request a wholesale tasting', 'Запросить оптовую дегустацию'], '/wholesale') } }],
      ]),
      page('coffee', ['Coffee — Copperline Roastery', 'Кофе — Copperline Roastery'], ['This week’s Copperline coffees for filter and espresso, with tasting notes, origin and price per 250 g. Open a coffee to request a bag.', 'Кофе Copperline этой недели для фильтра и эспрессо: ноты вкуса, происхождение и цена за 250 г. Откройте кофе, чтобы оставить заявку.'], [
        pageHero(L, ['Coffee', 'Кофе'], ['This week’s coffee', 'Кофе этой недели'], ['Roasted on Tuesday, sent on Wednesday.', 'Обжарка во вторник, отправка в среду.']),
        ['catalog', { variant: 'list', props: { heading: L('Filter and espresso', 'Фильтр и эспрессо'), collection: 'coffee', limit: 0, showPrice: true } }],
      ]),
      page('wholesale', ['Wholesale coffee — Copperline Roastery', 'Оптовые поставки — Copperline Roastery'], ['Wholesale coffee for cafés and offices from Copperline Roastery: weekly roasted-to-order delivery, barista training and a free tasting.', 'Оптовые поставки кофе для кафе и офисов от Copperline Roastery: еженедельная обжарка под заказ, обучение бариста и бесплатная дегустация.'], [
        pageHero(L, ['Wholesale', 'Опт'], ['Coffee for your café', 'Кофе для вашего кафе']),
        ['features', { variant: 'list', props: { heading: L('What partners get', 'Что получают партнёры'), items: [
          item(L, 'truck', ['Weekly delivery', 'Доставка раз в неделю'], ['Roasted to order, delivered within three days of roasting.', 'Обжарка под заказ, доставка в течение трёх дней после обжарки.']),
          item(L, 'users', ['Barista training', 'Обучение бариста'], ['On your machine, for every new team member.', 'На вашей машине, для каждого нового сотрудника.']),
          item(L, 'chart', ['Menu support', 'Помощь с меню'], ['Recipes and pricing for espresso drinks and batch brew.', 'Рецепты и цены для эспрессо-напитков и батч-брю.']),
        ] } }],
        ['contact', { variant: 'split', props: { heading: L('Request a wholesale tasting', 'Запросите оптовую дегустацию'), intro: L('The request goes to our wholesale team by email; they suggest a tasting date within two working days.', 'Заявка уходит оптовому отделу по эл. почте; дату дегустации предложат в течение двух рабочих дней.'), form: 'tasting' } }],
      ]),
      page('guides', ['Brew guides — Copperline Roastery', 'Гиды по завариванию — Copperline Roastery'], ['Copperline brew guides for V60, French press and home espresso: recipes, ratios and how to adjust the grind for a better cup.', 'Гиды Copperline по завариванию в V60, френч-прессе и дома на эспрессо: рецепты, пропорции и настройка помола.'], [
        pageHero(L, ['Brew guides', 'Гиды'], ['Brew guides', 'Гиды по завариванию']),
        ['news', { variant: 'list', props: { heading: L('All guides', 'Все гиды'), collection: 'guides', limit: 0 } }],
      ]),
      page('order', ['Request a bag — Copperline Roastery', 'Заявка на пачку — Copperline Roastery'], ['Request a bag of Copperline coffee: choose the coffee, grind and quantity. We confirm by email with the price and how to pay.', 'Оставьте заявку на пачку кофе Copperline: сорт, помол и количество. Подтвердим по эл. почте с ценой и способом оплаты.'], [
        pageHero(L, ['Request a bag', 'Заявка'], ['Request a bag', 'Заявка на пачку']),
        ['contact', { variant: 'centered', props: { heading: L('Your coffee', 'Ваш кофе'), intro: L('The request goes to the roastery by email; we reply with the total and payment details. Nothing is charged on this site.', 'Заявка уходит на обжарочную по эл. почте; ответим с суммой и реквизитами. На сайте оплата не списывается.'), form: 'bag' } }],
      ]),
    ],
    collections: [coffees, guides],
    forms: [
      formOf(L, 'tasting', [field.name(L), field.email(L), field.phone(L), field.text(L, 'business', ['Café or business name', 'Название кафе или компании'], true), field.text(L, 'volume', ['Coffee per week, kg', 'Кофе в неделю, кг']), field.message(L, ['Your machine and grinder', 'Ваша кофемашина и кофемолка'], false)], ['Request a wholesale tasting', 'Запросить оптовую дегустацию'], ['Thank you! Our wholesale team will suggest a tasting date within two working days.', 'Спасибо! Оптовый отдел предложит дату дегустации в течение двух рабочих дней.']),
      formOf(L, 'bag', [field.name(L), field.email(L), field.text(L, 'coffee', ['Coffee', 'Кофе'], true), field.select(L, 'grind', ['Grind', 'Помол'], ['Whole bean', 'Filter', 'Espresso', 'French press'], true), field.select(L, 'qty', ['Quantity', 'Количество'], ['250 g', '2 × 250 g', '1 kg'], true), field.text(L, 'address', ['Delivery address', 'Адрес доставки'], true, 300)], ['Request a bag', 'Отправить заявку на пачку'], ['Thank you! We will email the total and payment details within one working day.', 'Спасибо! Пришлём сумму и реквизиты по эл. почте в течение рабочего дня.']),
    ],
  };
};

/** Wine bar (dark): wines by the glass, events with filter, private evening packages, table / event request. */
const winebar = (L: Tx): TemplateDecl => {
  const ev = (time: string, title: P, who: P, kind: P) => ({ time: L(time), title: L(...title), speaker: L(...who), room: L(...kind) });
  const wines = productsCol(L, 'wines', ['Wines', 'Вина'], [
    product(L, 'jura-savagnin', ['Savagnin, Jura 2021', 'Саваньен, Юра 2021'], ['Nutty, salty, a little oxidative. By the glass.', 'Ореховое, солоноватое, с лёгкой окислительностью. По бокалам.'], 'White', '£11 / glass', 11, 'food', 550, undefined, 'GBP'),
    product(L, 'etna-rosso', ['Etna Rosso 2020', 'Этна Россо 2020'], ['Red cherry, smoke, fine tannins from volcanic soil.', 'Красная вишня, дымок, тонкие танины вулканических почв.'], 'Red', '£12 / glass', 12, 'food', 551, undefined, 'GBP'),
    product(L, 'orange-rkatsiteli', ['Rkatsiteli in qvevri, Kakheti 2022', 'Ркацители в квеври, Кахетия 2022'], ['Amber, dried apricot, black tea. Skin-contact white.', 'Янтарное, курага, чёрный чай. Белое с мацерацией на кожице.'], 'Orange', '£10 / glass', 10, 'food', 552, undefined, 'GBP'),
    product(L, 'champagne-grower', ['Grower Champagne, Brut Nature', 'Шампанское винодела, Брют Натюр'], ['Chalky, green apple, no added sugar.', 'Меловое, зелёное яблоко, без добавленного сахара.'], 'Sparkling', '£15 / glass', 15, 'food', 553, undefined, 'GBP'),
  ]);
  return {
    id: 'horeca-wine-bar',
    name: 'Vespera Wine Bar',
    preset: 'velvet',
    themePatch: { colors: palette('#16100F', '#221816', '#F4ECE6', '#BFAFA6', '#D9A35F', '#3A2420', '#E07A6A'), fonts: { heading: 'system-serif', body: 'humanist' }, radius: 'none', spacing: 'spacious', container: 1120 },
    orgType: 'Restaurant',
    org: { phone: '+44 131 555 0279', address: 'Stockbridge, Edinburgh' },
    header: { variant: 'centered' },
    footer: { variant: 'minimal' },
    nav: [['/', 'Home', 'Главная'], ['/wines', 'Wines', 'Вина'], ['/events', 'Events', 'События'], ['/private', 'Private evenings', 'Частные вечера']],
    pages: [
      page('', ['Vespera Wine Bar — wines by the glass in Stockbridge', 'Vespera Wine Bar — вина по бокалам в Стокбридже'], ['A small wine bar in Stockbridge, Edinburgh: 30 wines by the glass, tastings and live jazz on Thursdays. Request a table or a private evening.', 'Небольшой винный бар в Стокбридже, Эдинбург: 30 вин по бокалам, дегустации и живой джаз по четвергам. Запрос столика или частного вечера.'], [
        ['hero', { variant: 'editorial', props: { eyebrow: L('Wine bar · Stockbridge', 'Винный бар · Стокбридж'), heading: L('Thirty wines by the glass, and someone to tell you about each', 'Тридцать вин по бокалам — и рассказ о каждом'), subheading: L('Small producers, low intervention, plates from the kitchen until eleven. Walk in, or ask us to keep a table.', 'Небольшие виноделы, минимум вмешательства, закуски с кухни до одиннадцати. Заходите или попросите оставить столик.'), primaryCta: link(L, ['Request a table', 'Запросить столик'], '/private'), secondaryCta: link(L, ['See what is pouring', 'Что наливаем'], '/wines'), image: img(L, 'food', 549, ['Glasses of wine on a dark bar', 'Бокалы вина на тёмной стойке'], true) } }],
        ['schedule', { variant: 'cards', attrs: { id: 'events', className: '', data: {} }, props: { eyebrow: L('This fortnight', 'Ближайшие две недели'), heading: L('Tastings, music and suppers', 'Дегустации, музыка и ужины'), allLabel: L('Everything', 'Все события'), days: [
          { label: L('Thursday 4 Dec', 'Четверг, 4 декабря'), sessions: [ev('19:00', ['Jura and Savoie — six wines', 'Юра и Савойя — шесть вин'], ['With sommelier Isla', 'С сомелье Айлой'], ['Tasting', 'Дегустация']), ev('21:00', ['Late jazz trio', 'Поздний джазовый трио'], ['Free entry', 'Вход свободный'], ['Live music', 'Живая музыка'])] },
          { label: L('Saturday 6 Dec', 'Суббота, 6 декабря'), sessions: [ev('18:30', ['Georgian supper with qvevri wines', 'Грузинский ужин с винами из квеври'], ['Four courses, five wines', 'Четыре блюда, пять вин'], ['Supper', 'Ужин'])] },
          { label: L('Thursday 11 Dec', 'Четверг, 11 декабря'), sessions: [ev('19:00', ['Grower Champagne before Christmas', 'Шампанское виноделов перед Рождеством'], ['With sommelier Isla', 'С сомелье Айлой'], ['Tasting', 'Дегустация']), ev('21:00', ['Late jazz trio', 'Поздний джазовый трио'], ['Free entry', 'Вход свободный'], ['Live music', 'Живая музыка'])] },
        ] } }],
        ['catalog', { variant: 'list', props: { eyebrow: L('Pouring now', 'Сейчас наливаем'), heading: L('A few from the list', 'Несколько вин из карты'), collection: 'wines', limit: 4, showPrice: true, allLink: link(L, ['Wines by the glass', 'Вина по бокалам'], '/wines') } }],
        ['pricing', { variant: 'cards', props: { eyebrow: L('Private evenings', 'Частные вечера'), heading: L('The bar for your group', 'Бар для вашей компании'), intro: L('Prices per person; minimum 12 guests on weekdays, whole bar up to 40.', 'Цены с человека; от 12 гостей в будни, весь бар — до 40 человек.'), items: [
          plan(L, ['Tasting evening', 'Вечер дегустации'], ['£55', '£55'], ['per person', 'с человека'], ['Six wines with a sommelier\nSharing plates\n2 hours', 'Шесть вин с сомелье\nЗакуски на компанию\n2 часа'], [['Request a private evening', 'Запросить частный вечер'], '/private']),
          plan(L, ['Supper', 'Ужин'], ['£85', '£85'], ['per person', 'с человека'], ['Four courses\nPaired wines\n3 hours', 'Четыре блюда\nВина в пару\n3 часа'], [['Request a private evening', 'Запросить частный вечер'], '/private'], true),
          plan(L, ['Whole bar', 'Весь бар'], ['from £2,400', 'от £2 400'], ['for the evening', 'за вечер'], ['Up to 40 guests\nOwn wine list\nUntil midnight', 'До 40 гостей\nСвоя винная карта\nДо полуночи'], [['Request a private evening', 'Запросить частный вечер'], '/private']),
        ] } }],
        ['contact', { variant: 'centered', props: { heading: L('Ask us to keep a table', 'Попросите оставить столик'), intro: L('Most tables are for walk-ins; we hold a few each night on request. The request goes to the bar by email and we reply to confirm — it is not booked until we do.', 'Большинство столиков — для тех, кто зашёл; несколько мы оставляем по запросу. Запрос приходит в бар по эл. почте, и мы отвечаем с подтверждением — до этого столик не закреплён.'), form: 'table' } }],
      ]),
      page('wines', ['Wines by the glass — Vespera Wine Bar', 'Вина по бокалам — Vespera Wine Bar'], ['What is pouring at Vespera: white, red, orange and sparkling wines by the glass from small producers, with tasting notes and prices.', 'Что наливаем в Vespera: белые, красные, оранжевые и игристые вина по бокалам от небольших виноделов — ноты и цены.'], [
        pageHero(L, ['Wines', 'Вина'], ['By the glass', 'По бокалам'], ['The list changes every week; ask the bar for today’s bottles.', 'Карта меняется каждую неделю; о бутылках дня спросите у бара.']),
        ['catalog', { variant: 'cards', props: { heading: L('Pouring this week', 'Наливаем на этой неделе'), collection: 'wines', limit: 0, showPrice: true } }],
      ]),
      page('events', ['Events — Vespera Wine Bar', 'События — Vespera Wine Bar'], ['Tastings, live jazz and wine suppers at Vespera Wine Bar in Stockbridge. Filter by type and ask us to hold places for your group.', 'Дегустации, живой джаз и винные ужины в Vespera Wine Bar в Стокбридже. Фильтр по типу и запрос мест для вашей компании.'], [
        pageHero(L, ['Events', 'События'], ['Tastings, music and suppers', 'Дегустации, музыка и ужины']),
        ['schedule', { variant: 'list', props: { heading: L('Coming up', 'Скоро'), allLabel: L('Everything', 'Все события'), days: [
          { label: L('Thursday 4 Dec', 'Четверг, 4 декабря'), sessions: [ev('19:00', ['Jura and Savoie — six wines', 'Юра и Савойя — шесть вин'], ['£35 per person', '£35 с человека'], ['Tasting', 'Дегустация']), ev('21:00', ['Late jazz trio', 'Поздний джазовый трио'], ['Free entry', 'Вход свободный'], ['Live music', 'Живая музыка'])] },
          { label: L('Saturday 6 Dec', 'Суббота, 6 декабря'), sessions: [ev('18:30', ['Georgian supper with qvevri wines', 'Грузинский ужин с винами из квеври'], ['£75 per person', '£75 с человека'], ['Supper', 'Ужин'])] },
        ] } }],
      ]),
      page('private', ['Tables and private evenings — Vespera Wine Bar', 'Столики и частные вечера — Vespera Wine Bar'], ['Ask Vespera Wine Bar to keep a table or plan a private tasting, supper or whole-bar evening for 12 to 40 guests. We reply by email to confirm.', 'Попросите Vespera оставить столик или устроить частную дегустацию, ужин или вечер на весь бар для 12–40 гостей. Подтвердим по эл. почте.'], [
        pageHero(L, ['Private evenings', 'Частные вечера'], ['Request a table or a private evening', 'Запросите столик или частный вечер']),
        ['contact', { variant: 'split', props: { heading: L('Your evening', 'Ваш вечер'), intro: L('This is a request, not a confirmed booking: it goes to the bar by email and we reply within a day.', 'Это запрос, а не подтверждённое бронирование: он уходит в бар по эл. почте, ответим в течение дня.'), form: 'table' } }],
      ]),
    ],
    collections: [wines],
    forms: [formOf(L, 'table', [field.name(L), field.email(L), field.phone(L), field.select(L, 'kind', ['What would you like?', 'Что вы хотите?'], ['A table', 'Tasting evening', 'Supper', 'Whole bar'], true), field.text(L, 'date', ['Date and time', 'Дата и время'], true), field.select(L, 'guests', ['Guests', 'Гостей'], ['1–2', '3–6', '7–12', '13–40'], true), field.message(L, ['Anything we should know?', 'Что нам стоит знать?'], false)], ['Send the request', 'Отправить запрос'], ['Thank you! We will reply within a day to confirm.', 'Спасибо! Ответим в течение дня с подтверждением.'])],
  };
};

/** Event catering: formats, budget estimate quiz, sample menus, clients, FAQ. */
const catering = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'format', question: ['What kind of event?', 'Какое мероприятие?'], options: [[['Working lunch', 'Рабочий обед'], 0], [['Drinks and canapés', 'Фуршет с канапе'], 600], [['Seated dinner', 'Ужин с рассадкой'], 1900]] },
    { field: 'guests', question: ['How many guests?', 'Сколько гостей?'], options: [[['Up to 30', 'До 30'], 0], [['30–80', '30–80'], 1100], [['80–200', '80–200'], 3400]] },
    { field: 'staff', question: ['Service staff?', 'Нужен персонал?'], options: [[['Drop-off only', 'Только доставка'], 0], [['Staff for 3 hours', 'Персонал на 3 часа'], 420], [['Full event team', 'Полная команда'], 950]] },
  ];
  const menus = productsCol(L, 'menus', ['Sample menus', 'Примеры меню'], [
    product(L, 'working-lunch', ['Working lunch', 'Рабочий обед'], ['Seasonal salads, a warm dish, sourdough and a cake. Delivered on platters.', 'Сезонные салаты, горячее, хлеб на закваске и торт. Доставка на блюдах.'], 'Lunch', 'from £18 per person', 18, 'food', 560, ['Seasonal salads, a warm dish, sourdough and a cake. Delivered on platters.\n\n## Example\n\nRoast squash, farro and feta; chicken thighs with salsa verde; green salad; olive oil cake.', 'Сезонные салаты, горячее, хлеб на закваске и торт. Доставка на блюдах.\n\n## Пример\n\nЗапечённая тыква, полба и фета; куриные бёдра с сальсой верде; зелёный салат; торт на оливковом масле.'], 'GBP'),
    product(L, 'canape-reception', ['Drinks reception', 'Фуршет'], ['Eight canapés per guest, two of them substantial.', 'Восемь канапе на гостя, из них два сытных.'], 'Reception', 'from £26 per person', 26, 'food', 561, undefined, 'GBP'),
    product(L, 'seated-dinner', ['Seated dinner', 'Ужин с рассадкой'], ['Three courses, served at the table, with a vegetarian alternative throughout.', 'Три блюда с подачей к столу и вегетарианской альтернативой.'], 'Dinner', 'from £58 per person', 58, 'food', 562, undefined, 'GBP'),
  ]);
  return {
    id: 'horeca-event-catering',
    name: 'Saltgrain Catering',
    preset: 'sage',
    themePatch: { colors: palette('#FFFFFF', '#F2F5EE', '#1B2117', '#4F5A49', '#4C6B2F', '#2F4520', '#B04332'), fonts: { heading: 'humanist', body: 'system-sans' }, radius: 'lg', spacing: 'comfortable', container: 1200 },
    orgType: 'LocalBusiness',
    org: { phone: '+44 20 5550 0288', address: 'Bermondsey, London' },
    header: { variant: 'floating' },
    footer: { variant: 'columns', props: { text: L('Event catering in London: working lunches, receptions and seated dinners.', 'Кейтеринг мероприятий в Лондоне: рабочие обеды, фуршеты и ужины.') } },
    nav: [['/', 'Home', 'Главная'], ['/menus', 'Menus', 'Меню'], ['/events', 'Events', 'Мероприятия'], ['/estimate', 'Get an estimate', 'Смета']],
    pages: [
      page('', ['Saltgrain Catering — event catering in London', 'Saltgrain Catering — кейтеринг мероприятий в Лондоне'], ['Working lunches, drinks receptions and seated dinners for 10 to 200 guests in London. Estimate your budget in three questions and request a full quote.', 'Рабочие обеды, фуршеты и ужины для 10–200 гостей в Лондоне. Оцените бюджет за три вопроса и запросите полную смету.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Event catering · London', 'Кейтеринг · Лондон'), heading: L('Food people talk about after the speeches', 'Еда, которую обсуждают после выступлений'), subheading: L('Seasonal menus for offices, launches and celebrations, cooked in Bermondsey and served by our own team.', 'Сезонные меню для офисов, презентаций и праздников — готовим в Бермондси, обслуживаем своей командой.'), primaryCta: link(L, ['Estimate my budget', 'Рассчитать смету'], '#estimate'), secondaryCta: link(L, ['See sample menus', 'Примеры меню'], '/menus'), image: img(L, 'food', 559, ['Canapés on a slate board', 'Канапе на сланцевой доске'], true) } }],
        ['services', { variant: 'bento', props: { eyebrow: L('Formats', 'Форматы'), heading: L('From a sandwich lunch to a dinner for 200', 'От обеда с сэндвичами до ужина на 200 гостей'), items: [
          service(L, 'utensils', ['Working lunches', 'Рабочие обеды'], ['Delivered and set up by 12:30, collected after.', 'Доставка и сервировка к 12:30, вывоз после.']),
          service(L, 'star', ['Drinks receptions', 'Фуршеты'], ['Canapés and drinks for launches and openings.', 'Канапе и напитки для презентаций и открытий.']),
          service(L, 'heart', ['Seated dinners', 'Ужины с рассадкой'], ['Three courses with table service.', 'Три блюда с подачей к столу.']),
          service(L, 'leaf', ['Plant-based menus', 'Растительные меню'], ['Whole events without meat or dairy.', 'Целые мероприятия без мяса и молочного.']),
          service(L, 'users', ['Staff and bar', 'Персонал и бар'], ['Waiters, bartenders and an event manager.', 'Официанты, бармены и менеджер мероприятия.']),
          service(L, 'box', ['Equipment hire', 'Аренда оборудования'], ['Crockery, glassware, linen and furniture.', 'Посуда, бокалы, текстиль и мебель.']),
        ] } }],
        ['quiz', { variant: 'wide', attrs: { id: 'estimate', className: '', data: {} }, props: { eyebrow: L('Budget estimate', 'Оценка бюджета'), heading: L('What will your event cost?', 'Сколько будет стоить ваше мероприятие?'), intro: L('An indicative total before drinks and venue; the full quote follows by email.', 'Ориентировочная сумма без напитков и площадки; полная смета придёт по эл. почте.'), form: 'estimate', basePrice: 540, currency: L('£'), steps: quizSteps(L, steps), finalTitle: L('Where should we send the full quote?', 'Куда отправить полную смету?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }],
        ['logos', { variant: 'default', props: { heading: L('Cooking for', 'Мы готовим для'), items: ['Fernhill Studios', 'Quayside Law', 'Marlow Gallery', 'Brightline Labs', 'Thornbury College'].map((n) => logo(L, n)) } }],
        ['faq', { variant: 'grid', props: { heading: L('Planning questions', 'Вопросы при планировании'), items: [
          qa(L, ['How far ahead should we ask?', 'За сколько обращаться?'], ['Two weeks for lunches, four to six for dinners; sometimes we can do it sooner.', 'За две недели для обедов, за 4–6 — для ужинов; иногда можем быстрее.']),
          qa(L, ['Do you handle allergies?', 'Учитываете аллергии?'], ['Every dish is labelled with the 14 major allergens; we cook separate plates on request.', 'Каждое блюдо маркировано по 14 основным аллергенам; по запросу готовим отдельные порции.']),
          qa(L, ['Can you bring drinks?', 'Привезёте напитки?'], ['Yes, on sale-or-return, or we serve what you supply.', 'Да, с возвратом неоткрытого, или подаём ваши напитки.']),
          qa(L, ['How do we pay?', 'Как оплачивать?'], ['A 30% deposit by invoice confirms the date; the rest after the event.', 'Предоплата 30% по счёту закрепляет дату; остальное — после мероприятия.']),
        ] } }],
        ['cta', { variant: 'centered', props: { heading: L('Know your date and numbers?', 'Знаете дату и число гостей?'), text: L('Send them and we return a full quote with a menu within two working days.', 'Пришлите — вернём полную смету с меню за два рабочих дня.'), cta: link(L, ['Request a full quote', 'Запросить полную смету'], '/estimate') } }],
      ]),
      page('menus', ['Sample menus — Saltgrain Catering', 'Примеры меню — Saltgrain Catering'], ['Sample Saltgrain menus for working lunches, drinks receptions and seated dinners, with prices per person. Menus change with the season.', 'Примеры меню Saltgrain для рабочих обедов, фуршетов и ужинов с ценой на человека. Меню меняется по сезону.'], [
        pageHero(L, ['Menus', 'Меню'], ['Sample menus', 'Примеры меню'], ['Prices per person before VAT, drinks and staff.', 'Цены на человека без НДС, напитков и персонала.']),
        ['catalog', { variant: 'feature', props: { heading: L('Three starting points', 'Три отправные точки'), collection: 'menus', limit: 0, showPrice: true } }],
      ]),
      page('events', ['Events we cater — Saltgrain Catering', 'Мероприятия — Saltgrain Catering'], ['Events Saltgrain caters in London: office lunches, product launches, gallery openings, graduations and private dinners, with photos.', 'Мероприятия, которые обслуживает Saltgrain в Лондоне: офисные обеды, презентации, открытия выставок, выпускные и частные ужины.'], [
        pageHero(L, ['Events', 'Мероприятия'], ['Recent events', 'Недавние мероприятия'], undefined, 'split'),
        ['gallery', { variant: 'grid', props: { heading: L('From recent events', 'С недавних мероприятий'), items: [
          shot(L, 'food', 563, ['Long table set for dinner', 'Длинный стол, накрытый к ужину'], ['Gallery dinner, 60 guests', 'Ужин в галерее, 60 гостей']),
          shot(L, 'food', 564, ['Platters for an office lunch', 'Блюда для офисного обеда'], ['Office lunch, 40 guests', 'Офисный обед, 40 гостей']),
          shot(L, 'food', 565, ['Canapés on trays', 'Канапе на подносах'], ['Product launch, 150 guests', 'Презентация продукта, 150 гостей']),
        ] } }],
      ]),
      page('estimate', ['Request a full quote — Saltgrain Catering', 'Полная смета — Saltgrain Catering'], ['Request a full catering quote from Saltgrain: date, venue, number of guests and format. We reply with a menu and a costed quote within two working days.', 'Запросите полную смету Saltgrain: дата, площадка, число гостей и формат. Ответим с меню и расчётом в течение двух рабочих дней.'], [
        pageHero(L, ['Estimate', 'Смета'], ['Request a full quote', 'Запросите полную смету']),
        ['contact', { variant: 'cards', props: { heading: L('Your event', 'Ваше мероприятие'), intro: L('The request goes to our event managers by email. The date is held only after you confirm the quote.', 'Заявка уходит менеджерам по эл. почте. Дата закрепляется только после того, как вы подтвердите смету.'), form: 'quote' } }],
      ]),
    ],
    collections: [menus],
    forms: [
      quizForm(L, 'estimate', steps, ['Send me the full quote', 'Прислать полную смету'], ['Thank you! An event manager will email a full quote within two working days.', 'Спасибо! Менеджер пришлёт полную смету в течение двух рабочих дней.']),
      formOf(L, 'quote', [field.name(L), field.email(L), field.phone(L), field.text(L, 'date', ['Event date', 'Дата мероприятия'], true), field.text(L, 'venue', ['Venue or postcode', 'Площадка или индекс'], true), field.select(L, 'format', ['Format', 'Формат'], ['Working lunch', 'Drinks reception', 'Seated dinner', 'Not sure'], true), field.text(L, 'guests', ['Number of guests', 'Число гостей'], true, 20), field.message(L, ['Dietary needs and notes', 'Особенности питания и пожелания'], false)], ['Request a full quote', 'Запросить полную смету'], ['Thank you! An event manager will reply with a menu and quote within two working days.', 'Спасибо! Менеджер ответит с меню и сметой в течение двух рабочих дней.']),
    ],
  };
};

// ================================================================== Medical

/** Veterinary practice: emergency number up front, services, health plans, vets, appointment request. */
const vets = (L: Tx): TemplateDecl => ({
  id: 'medical-veterinary',
  name: 'Brackenford Vets',
  preset: 'sage',
  themePatch: { colors: palette('#FFFFFF', '#FFF6EC', '#1E1A14', '#5A5246', '#2E6E3E', '#1C4527', '#B5421E'), fonts: { heading: 'humanist', body: 'humanist' }, radius: 'lg', spacing: 'comfortable', container: 1180 },
  orgType: 'MedicalClinic',
  org: { phone: '+44 1904 555 0301', address: 'Brackenford Road, York' },
  header: { variant: 'default', props: { phone: L('+44 1904 555 0301') } },
  footer: { variant: 'columns', props: { text: L('Independent veterinary practice for dogs, cats and small pets. 24-hour emergency line for registered patients.', 'Независимая ветклиника для собак, кошек и мелких питомцев. Круглосуточная экстренная линия для зарегистрированных пациентов.') } },
  nav: [['/', 'Home', 'Главная'], ['/services', 'Services', 'Услуги'], ['/team', 'Our vets', 'Врачи'], ['/appointment', 'Request an appointment', 'Запись']],
  pages: [
    page('', ['Brackenford Vets — veterinary practice in York', 'Brackenford Vets — ветеринарная клиника в Йорке'], ['Independent vets for dogs, cats, rabbits and small pets in York, with a 24-hour emergency line. Health plans from £14 a month. Request an appointment online.', 'Независимая ветклиника для собак, кошек, кроликов и мелких питомцев в Йорке, экстренная линия 24/7. Планы здоровья от £14 в месяц. Запись онлайн.'], [
      ['hero', { variant: 'centered', props: { eyebrow: L('Independent vets · York', 'Независимая ветклиника · Йорк'), heading: L('Unhurried appointments for the animals you love', 'Спокойный приём для тех, кого вы любите'), subheading: L('Twenty-minute consultations as standard, the same vet each visit where we can, and a 24-hour line when it cannot wait.', 'Приём по 20 минут, по возможности — у одного и того же врача, и круглосуточная линия, когда ждать нельзя.'), primaryCta: link(L, ['Request an appointment', 'Записаться на приём'], '/appointment'), secondaryCta: link(L, ['Emergency: +44 1904 555 0309', 'Экстренно: +44 1904 555 0309'], 'tel:+4419045550309'), image: img(L, 'medical', 570, ['Vet examining a dog', 'Ветеринар осматривает собаку'], true) } }],
      ['columns', { variant: 'equal', props: { heading: L('When to call, when to book', 'Когда звонить, когда записываться'), cols: [
        { blocks: [block('heading', L, ['Emergency — call now', 'Экстренно — звоните сразу']), block('list', L, ['Breathing difficulty or collapse\nSuspected poisoning\nBleeding that will not stop\nUnable to pass urine', 'Затруднённое дыхание или обморок\nПодозрение на отравление\nНеостанавливающееся кровотечение\nНе может помочиться']), blockLink(L, ['Call +44 1904 555 0309', 'Позвонить +44 1904 555 0309'], 'tel:+4419045550309')] },
        { blocks: [block('heading', L, ['Same day', 'В тот же день']), block('text', L, ['Vomiting, limping, eye problems: call before 10:00 for a same-day slot.', 'Рвота, хромота, проблемы с глазами: позвоните до 10:00, чтобы попасть в тот же день.'])] },
        { blocks: [block('heading', L, ['Routine', 'Плановый приём']), block('text', L, ['Vaccinations, check-ups, dental care: request online and we confirm a time.', 'Прививки, осмотры, стоматология: заявка онлайн — мы подтвердим время.']), blockLink(L, ['Request an appointment', 'Записаться на приём'], '/appointment')] },
      ] } }],
      ['services', { variant: 'bento', props: { eyebrow: L('Services', 'Услуги'), heading: L('Everything under one roof', 'Всё в одной клинике'), items: [
        service(L, 'heart', ['Vaccinations and check-ups', 'Прививки и осмотры'], ['Annual health checks with a written plan for the year ahead.', 'Ежегодный осмотр с письменным планом на год.']),
        service(L, 'medical', ['Surgery', 'Хирургия'], ['Neutering and soft-tissue surgery with overnight monitoring.', 'Кастрация и операции на мягких тканях с ночным наблюдением.']),
        service(L, 'spark', ['Dentistry', 'Стоматология'], ['Scale and polish, extractions and dental X-ray.', 'Чистка, удаление зубов и стоматологический рентген.']),
        service(L, 'chart', ['In-house lab', 'Собственная лаборатория'], ['Blood results during your appointment.', 'Анализы крови во время приёма.']),
        service(L, 'leaf', ['Rabbits and small pets', 'Кролики и мелкие питомцы'], ['A vet with a special interest in exotics every weekday.', 'Врач по экзотическим животным каждый будний день.']),
        service(L, 'home', ['Home visits', 'Выезд на дом'], ['For elderly pets and end-of-life care.', 'Для пожилых питомцев и паллиативной помощи.']),
      ] } }],
      ['pricing', { variant: 'compact', props: { heading: L('Health plans', 'Планы здоровья'), intro: L('Spread the cost of preventive care. Cancel with one month’s notice.', 'Профилактика с оплатой частями. Отказ — с уведомлением за месяц.'), items: [
        plan(L, ['Cat plan', 'План для кошки'], ['£14', '£14'], ['/month', '/мес'], ['Annual vaccination\nTwo health checks\nFlea and worm treatment\n10% off other treatment', 'Ежегодная прививка\nДва осмотра\nОбработка от блох и глистов\nСкидка 10% на лечение'], [['Ask about a plan', 'Узнать о плане'], '/appointment']),
        plan(L, ['Dog plan', 'План для собаки'], ['£18', '£18'], ['/month', '/мес'], ['Annual vaccination\nTwo health checks\nFlea, tick and worm treatment\nNail clips\n10% off other treatment', 'Ежегодная прививка\nДва осмотра\nОбработка от блох, клещей и глистов\nСтрижка когтей\nСкидка 10% на лечение'], [['Ask about a plan', 'Узнать о плане'], '/appointment'], true),
      ] } }],
      ['team', { variant: 'grid', props: { heading: L('Your vets and nurses', 'Ваши врачи и медсёстры'), items: [
        person(L, 11, ['Dr Hannah Brackenford', 'Д-р Ханна Бракенфорд'], ['Veterinary surgeon, practice owner', 'Ветеринарный хирург, владелица клиники']),
        person(L, 12, ['Dr Rafael Ortega', 'Д-р Рафаэль Ортега'], ['Veterinary surgeon, exotics', 'Ветврач, экзотические животные']),
        person(L, 13, ['Grace Whitfield', 'Грейс Уитфилд'], ['Head veterinary nurse', 'Старшая ветеринарная медсестра']),
        person(L, 14, ['Dr Imran Siddiqui', 'Д-р Имран Сиддики'], ['Veterinary surgeon, dentistry', 'Ветврач, стоматология']),
      ] } }],
      ['contact', { variant: 'split', props: { heading: L('Request an appointment', 'Запишитесь на приём'), intro: L('For routine visits only — in an emergency, call +44 1904 555 0309. The request goes to reception by email; we call or email to confirm a time.', 'Только для планового приёма — в экстренном случае звоните +44 1904 555 0309. Заявка уходит на ресепшен по эл. почте; мы позвоним или напишем, чтобы подтвердить время.'), form: 'appointment' } }],
    ]),
    page('services', ['Services and prices — Brackenford Vets', 'Услуги и цены — Brackenford Vets'], ['Veterinary services at Brackenford Vets: consultations, vaccinations, surgery, dentistry, laboratory tests and home visits, with typical prices.', 'Услуги Brackenford Vets: консультации, прививки, хирургия, стоматология, анализы и выезд на дом — с ориентировочными ценами.'], [
      pageHero(L, ['Services', 'Услуги'], ['Services and typical prices', 'Услуги и ориентировочные цены'], ['Prices include VAT; your vet confirms the cost before any treatment.', 'Цены с НДС; врач подтверждает стоимость до начала лечения.']),
      ['pricing', { variant: 'table', props: { heading: L('Common treatments', 'Частые услуги'), items: [
        plan(L, ['Consultation', 'Консультация'], ['£52', '£52'], ['20 minutes', '20 минут'], ['Examination\nTreatment plan\nFollow-up call', 'Осмотр\nПлан лечения\nЗвонок после приёма'], [['Request an appointment', 'Записаться на приём'], '/appointment']),
        plan(L, ['Vaccination', 'Прививка'], ['£58', '£58'], ['including check', 'с осмотром'], ['Examination\nTreatment plan\nFollow-up call\nVaccine and certificate', 'Осмотр\nПлан лечения\nЗвонок после приёма\nВакцина и сертификат'], [['Request an appointment', 'Записаться на приём'], '/appointment'], true),
        plan(L, ['Dental scale and polish', 'Чистка зубов'], ['from £340', 'от £340'], ['under anaesthetic', 'под наркозом'], ['Examination\nTreatment plan\nFollow-up call\nPre-anaesthetic bloods\nDental X-ray', 'Осмотр\nПлан лечения\nЗвонок после приёма\nАнализ крови перед наркозом\nСтоматологический рентген'], [['Request an appointment', 'Записаться на приём'], '/appointment']),
      ] } }],
    ]),
    page('team', ['Our vets — Brackenford Vets', 'Врачи — Brackenford Vets'], ['Meet the vets and nurses at Brackenford Vets in York, their special interests and when they consult, so you can ask for the same vet each visit.', 'Врачи и медсёстры Brackenford Vets в Йорке: их специализация и часы приёма — чтобы приходить к одному и тому же врачу.'], [
      pageHero(L, ['Our vets', 'Врачи'], ['The people who will look after your pet', 'Те, кто позаботится о вашем питомце']),
      ['team', { variant: 'list', props: { heading: L('Vets and nurses', 'Врачи и медсёстры'), items: [
        person(L, 11, ['Dr Hannah Brackenford', 'Д-р Ханна Бракенфорд'], ['Veterinary surgeon, practice owner · Mon–Thu', 'Ветеринарный хирург, владелица · пн–чт']),
        person(L, 12, ['Dr Rafael Ortega', 'Д-р Рафаэль Ортега'], ['Veterinary surgeon, exotics · Mon–Fri', 'Ветврач, экзотические животные · пн–пт']),
        person(L, 13, ['Grace Whitfield', 'Грейс Уитфилд'], ['Head veterinary nurse · nurse clinics Tue and Thu', 'Старшая медсестра · сестринский приём вт и чт']),
        person(L, 14, ['Dr Imran Siddiqui', 'Д-р Имран Сиддики'], ['Veterinary surgeon, dentistry · Wed–Sat', 'Ветврач, стоматология · ср–сб']),
      ] } }],
    ]),
    page('appointment', ['Request an appointment — Brackenford Vets', 'Запись на приём — Brackenford Vets'], ['Request a routine appointment at Brackenford Vets in York: tell us about your pet and the problem, and reception confirms a time. Emergencies: call.', 'Запишитесь на плановый приём в Brackenford Vets в Йорке: расскажите о питомце и проблеме — ресепшен подтвердит время. Экстренно — звоните.'], [
      pageHero(L, ['Appointment', 'Запись'], ['Request an appointment', 'Запишитесь на приём']),
      ['contact', { variant: 'cards', props: { heading: L('About your pet', 'О питомце'), intro: L('Not for emergencies — call +44 1904 555 0309. This is a request; the appointment is confirmed when reception contacts you.', 'Не для экстренных случаев — звоните +44 1904 555 0309. Это заявка; приём подтверждается, когда с вами свяжется ресепшен.'), form: 'appointment' } }],
    ]),
  ],
  forms: [formOf(L, 'appointment', [field.name(L), field.phone(L, true), field.email(L), field.text(L, 'pet', ['Pet’s name and species', 'Кличка и вид питомца'], true), field.select(L, 'reason', ['Reason', 'Причина'], ['Vaccination or check-up', 'New problem', 'Follow-up', 'Dental', 'Health plan'], true), field.text(L, 'when', ['Preferred days and times', 'Удобные дни и время']), field.message(L, ['Describe the problem', 'Опишите проблему'], false)], ['Request an appointment', 'Записаться на приём'], ['Thank you! Reception will call or email you to confirm a time. In an emergency, call +44 1904 555 0309.', 'Спасибо! Ресепшен позвонит или напишет, чтобы подтвердить время. В экстренном случае звоните +44 1904 555 0309.'])],
});

/** Dermatology clinic: editorial first screen, treatments with "from" prices, patient journey, consultation request. */
const dermatology = (L: Tx): TemplateDecl => {
  const consult = (t: string) => `/consultation?treatment=${q(t)}`;
  const T = (slug: string, t: P, s: P, cat: string, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, cat, price, value, 'medical', n, body, 'GBP'), ['Request a consultation', 'Записаться на консультацию'], consult);
  const treatments = productsCol(L, 'treatments', ['Treatments', 'Процедуры'], [
    T('mole-check', ['Mole check with dermoscopy', 'Проверка родинок с дерматоскопией'], ['Full-body skin check by a consultant dermatologist, with mapped images.', 'Осмотр всей кожи дерматологом-консультантом с картированием снимков.'], 'Skin checks', 'from £220', 220, 580, ['Full-body skin check by a consultant dermatologist, with mapped images.\n\n## What happens\n\nA 30-minute appointment: history, full-body examination, dermoscopy of any marks of concern and a written summary.\n\n## Results\n\nSame-day advice; any biopsy results within 10 days.', 'Осмотр всей кожи дерматологом-консультантом с картированием снимков.\n\n## Как проходит\n\nПриём 30 минут: анамнез, осмотр, дерматоскопия подозрительных образований и письменное заключение.\n\n## Результаты\n\nРекомендации в тот же день; результаты биопсии — в течение 10 дней.']),
    T('acne-programme', ['Acne treatment programme', 'Программа лечения акне'], ['Prescription treatment with reviews every six weeks.', 'Рецептурное лечение с контролем каждые шесть недель.'], 'Medical dermatology', 'from £180', 180, 581, ['Prescription treatment with reviews every six weeks.', 'Рецептурное лечение с контролем каждые шесть недель.']),
    T('eczema-clinic', ['Eczema and psoriasis clinic', 'Приём по экземе и псориазу'], ['Diagnosis, treatment plan and patch testing if needed.', 'Диагностика, план лечения и аппликационные пробы при необходимости.'], 'Medical dermatology', 'from £200', 200, 582, ['Diagnosis, treatment plan and patch testing if needed.', 'Диагностика, план лечения и аппликационные пробы при необходимости.']),
    T('mole-removal', ['Mole and lesion removal', 'Удаление родинок и образований'], ['Minor surgery under local anaesthetic with histology.', 'Малая операция под местной анестезией с гистологией.'], 'Procedures', 'from £350', 350, 583, ['Minor surgery under local anaesthetic with histology.', 'Малая операция под местной анестезией с гистологией.']),
  ]);
  return {
    id: 'medical-dermatology',
    name: 'Seraphine Skin Clinic',
    preset: 'sand',
    themePatch: { colors: palette('#FBF8F6', '#F1E9E4', '#2A1F1C', '#64554F', '#7A4E43', '#4C2F28', '#3A6E74'), fonts: { heading: 'system-serif', body: 'humanist' }, radius: 'sm', spacing: 'spacious', container: 1160 },
    orgType: 'MedicalClinic',
    adminPreset: 'catalog',
    org: { phone: '+44 20 5550 0312', address: 'Marylebone, London' },
    header: { variant: 'centered' },
    footer: { variant: 'statement', props: { text: L('Consultant-led medical dermatology and skin cancer checks in Marylebone.', 'Медицинская дерматология и проверка на рак кожи под руководством консультантов в Мэрилебоне.') } },
    nav: [['/', 'Home', 'Главная'], ['/treatments', 'Treatments', 'Процедуры'], ['/your-visit', 'Your visit', 'Ваш визит'], ['/consultation', 'Consultation', 'Консультация']],
    pages: [
      page('', ['Seraphine Skin Clinic — consultant dermatologists in London', 'Seraphine Skin Clinic — дерматологи-консультанты в Лондоне'], ['Consultant dermatologists in Marylebone for mole checks, acne, eczema, psoriasis and lesion removal. Prices from £180. Request a consultation online.', 'Дерматологи-консультанты в Мэрилебоне: проверка родинок, акне, экзема, псориаз и удаление образований. Цены от £180. Запись на консультацию онлайн.'], [
        ['hero', { variant: 'editorial', props: { eyebrow: L('Consultant-led dermatology', 'Дерматология под руководством консультантов'), heading: L('Skin care that starts with a diagnosis', 'Уход за кожей начинается с диагноза'), subheading: L('Every course of treatment begins with a 30-minute consultation with a consultant dermatologist — never with a product.', 'Любое лечение начинается с 30-минутной консультации дерматолога-консультанта — а не с продажи средства.'), primaryCta: link(L, ['Request a consultation', 'Записаться на консультацию'], '/consultation'), secondaryCta: link(L, ['See treatments', 'Смотреть процедуры'], '/treatments'), image: img(L, 'medical', 579, ['Calm consulting room', 'Спокойный кабинет консультации'], true) } }],
        ['catalog', { variant: 'feature', props: { eyebrow: L('Treatments', 'Процедуры'), heading: L('What we treat', 'Что мы лечим'), collection: 'treatments', limit: 4, showPrice: true, allLink: link(L, ['All treatments and prices', 'Все процедуры и цены'], '/treatments') } }],
        ['process', { variant: 'timeline', props: { eyebrow: L('Your visit', 'Ваш визит'), heading: L('From first appointment to follow-up', 'От первого приёма до контроля'), items: [
          step(L, ['Consultation', 'Консультация'], ['History, examination and a diagnosis you understand.', 'Анамнез, осмотр и понятный вам диагноз.'], ['30 min', '30 мин']),
          step(L, ['Written plan', 'Письменный план'], ['Treatment options, costs and what to expect, by email the same day.', 'Варианты лечения, стоимость и ожидания — по эл. почте в тот же день.']),
          step(L, ['Treatment', 'Лечение'], ['Prescriptions, procedures or tests, as agreed.', 'Рецепты, процедуры или анализы — по согласованию.']),
          step(L, ['Review', 'Контроль'], ['A follow-up to check progress and adjust.', 'Повторный приём для оценки и коррекции.'], ['6 weeks', '6 недель']),
        ] } }],
        ['about', { variant: 'image-right', props: { heading: L('Insured or self-pay', 'По страховке или за свой счёт'), body: L('We are recognised by the main UK health insurers. Ask your insurer for a pre-authorisation code before your first visit; self-pay prices are on every treatment page.', 'Мы работаем с основными британскими страховщиками. Получите код предварительного согласования до первого визита; цены для оплаты за свой счёт указаны на странице каждой процедуры.'), image: img(L, 'medical', 584, ['Reception desk with soft light', 'Стойка ресепшена в мягком свете']) } }],
        ['faq', { variant: 'accordion', props: { heading: L('Before your consultation', 'Перед консультацией'), items: [
          qa(L, ['Do I need a GP referral?', 'Нужно ли направление терапевта?'], ['Not for self-pay. Some insurers ask for one.', 'Не для оплаты за свой счёт. Некоторые страховщики требуют.']),
          qa(L, ['Should I wear make-up?', 'Можно ли прийти с макияжем?'], ['Please come without make-up or nail varnish for skin checks.', 'На проверку кожи приходите без макияжа и лака на ногтях.']),
          qa(L, ['How soon can I be seen?', 'Как скоро можно попасть?'], ['Usually within a week; urgent mole concerns within 48 hours.', 'Обычно в течение недели; срочные вопросы по родинкам — в течение 48 часов.']),
        ] } }],
        ['cta', { variant: 'card', props: { heading: L('Worried about a mole?', 'Беспокоит родинка?'), text: L('Tell us when you noticed the change; urgent concerns are seen within 48 hours.', 'Расскажите, когда заметили изменения; срочные случаи принимаем в течение 48 часов.'), cta: link(L, ['Request a consultation', 'Записаться на консультацию'], '/consultation') } }],
      ]),
      page('treatments', ['Treatments and prices — Seraphine Skin Clinic', 'Процедуры и цены — Seraphine Skin Clinic'], ['Dermatology treatments at Seraphine Skin Clinic with self-pay prices from £180: mole checks, acne, eczema and psoriasis care, and lesion removal.', 'Процедуры Seraphine Skin Clinic с ценами от £180: проверка родинок, акне, экзема, псориаз и удаление образований.'], [
        pageHero(L, ['Treatments', 'Процедуры'], ['Treatments and self-pay prices', 'Процедуры и цены'], undefined, 'editorial'),
        ['catalog', { variant: 'cards', props: { heading: L('All treatments', 'Все процедуры'), collection: 'treatments', limit: 0, showPrice: true } }],
      ]),
      page('your-visit', ['Your visit — Seraphine Skin Clinic', 'Ваш визит — Seraphine Skin Clinic'], ['What to expect at Seraphine Skin Clinic: before the consultation, during your visit, your written treatment plan, follow-up and insurance.', 'Чего ожидать в Seraphine Skin Clinic: подготовка, визит, письменный план лечения, контроль и страховка.'], [
        pageHero(L, ['Your visit', 'Ваш визит'], ['What to expect', 'Чего ожидать']),
        ['features', { variant: 'list', props: { heading: L('Good to know', 'Полезно знать'), items: [
          item(L, 'clock', ['Arrive ten minutes early', 'Приходите за десять минут'], ['To complete a short medical questionnaire.', 'Чтобы заполнить короткую медицинскую анкету.']),
          item(L, 'lock', ['Images stay private', 'Снимки конфиденциальны'], ['Mole maps are stored in your clinical record only.', 'Карты родинок хранятся только в вашей медицинской карте.']),
          item(L, 'mail', ['Letters to your GP', 'Письма терапевту'], ['With your consent, we write to your GP after each visit.', 'С вашего согласия после каждого визита пишем вашему терапевту.']),
        ] } }],
      ]),
      page('consultation', ['Request a consultation — Seraphine Skin Clinic', 'Запись на консультацию — Seraphine Skin Clinic'], ['Request a consultation with a consultant dermatologist at Seraphine Skin Clinic in Marylebone. Reception confirms a time by phone or email.', 'Запишитесь на консультацию дерматолога-консультанта в Seraphine Skin Clinic в Мэрилебоне. Время подтвердят по телефону или эл. почте.'], [
        pageHero(L, ['Consultation', 'Консультация'], ['Request a consultation', 'Запишитесь на консультацию']),
        ['contact', { variant: 'split', props: { heading: L('Your request', 'Ваша заявка'), intro: L('The request goes to reception by email; an appointment is confirmed only when we contact you. Please do not send photos here.', 'Заявка уходит на ресепшен по эл. почте; приём подтверждается, только когда мы свяжемся с вами. Пожалуйста, не отправляйте фото через эту форму.'), form: 'consultation' } }],
      ]),
    ],
    collections: [treatments],
    forms: [formOf(L, 'consultation', [field.name(L), field.email(L), field.phone(L, true), field.text(L, 'treatment', ['Treatment or concern', 'Процедура или проблема'], true), field.select(L, 'payment', ['Payment', 'Оплата'], ['Self-pay', 'Insurance'], true), field.text(L, 'when', ['Preferred days', 'Удобные дни']), field.message(L, ['Anything we should know?', 'Что нам стоит знать?'], false)], ['Request a consultation', 'Записаться на консультацию'], ['Thank you! Reception will contact you to confirm a time.', 'Спасибо! Ресепшен свяжется с вами, чтобы подтвердить время.'])],
  };
};

/** Diagnostics lab: test search, check-up packages, how it works, collection points, test request. */
const diagnostics = (L: Tx): TemplateDecl => {
  const req = (t: string) => `/request?test=${q(t)}`;
  const X = (slug: string, t: P, s: P, cat: string, price: string, value: number, n: number, body: P) => withAction(L, product(L, slug, t, s, cat, price, value, 'medical', n, body, 'EUR'), ['Request this test', 'Заявка на анализ'], req);
  const tests = productsCol(L, 'tests', ['Tests', 'Анализы'], [
    X('full-blood-count', ['Full blood count', 'Общий анализ крови'], ['Red and white cells, haemoglobin and platelets. Result in 1 day.', 'Эритроциты, лейкоциты, гемоглобин и тромбоциты. Результат за 1 день.'], 'Blood', '€19', 19, 590, ['Red and white cells, haemoglobin and platelets.\n\n## Preparation\n\nNo fasting needed.\n\n## Result\n\nNext working day, with reference ranges and a doctor’s comment if anything is outside them.', 'Эритроциты, лейкоциты, гемоглобин и тромбоциты.\n\n## Подготовка\n\nНатощак сдавать не нужно.\n\n## Результат\n\nНа следующий рабочий день, с референсными значениями и комментарием врача при отклонениях.']),
    X('vitamin-d', ['Vitamin D (25-OH)', 'Витамин D (25-OH)'], ['The main marker of vitamin D status.', 'Основной показатель уровня витамина D.'], 'Vitamins', '€29', 29, 591, ['The main marker of vitamin D status.', 'Основной показатель уровня витамина D.']),
    X('thyroid-panel', ['Thyroid panel (TSH, FT4, FT3)', 'Щитовидная железа (ТТГ, Т4 св., Т3 св.)'], ['Three hormones to check thyroid function.', 'Три гормона для оценки функции щитовидной железы.'], 'Hormones', '€45', 45, 592, ['Three hormones to check thyroid function.', 'Три гормона для оценки функции щитовидной железы.']),
    X('lipid-profile', ['Cholesterol and lipid profile', 'Холестерин и липидный профиль'], ['Total, HDL and LDL cholesterol and triglycerides. Fasting.', 'Общий холестерин, ЛПВП, ЛПНП и триглицериды. Натощак.'], 'Blood', '€25', 25, 593, ['Total, HDL and LDL cholesterol and triglycerides. Fasting.', 'Общий холестерин, ЛПВП, ЛПНП и триглицериды. Натощак.']),
    X('hba1c', ['HbA1c (long-term blood sugar)', 'HbA1c (гликированный гемоглобин)'], ['Average blood sugar over the last three months.', 'Средний уровень сахара за последние три месяца.'], 'Blood', '€22', 22, 594, ['Average blood sugar over the last three months.', 'Средний уровень сахара за последние три месяца.']),
    X('ferritin', ['Ferritin and iron studies', 'Ферритин и обмен железа'], ['Iron stores and transport; useful when tired.', 'Запасы и транспорт железа; полезно при усталости.'], 'Vitamins', '€32', 32, 595, ['Iron stores and transport; useful when tired.', 'Запасы и транспорт железа; полезно при усталости.']),
  ]);
  return {
    id: 'medical-diagnostics-lab',
    name: 'Clarion Diagnostics',
    preset: 'ocean',
    themePatch: { colors: palette('#FFFFFF', '#EEF4FA', '#0E1B2B', '#4A5868', '#0E5FA8', '#0A3F73', '#B4296C'), fonts: { heading: 'system-sans', body: 'system-sans' }, radius: 'md', spacing: 'compact', container: 1240 },
    orgType: 'MedicalClinic',
    adminPreset: 'catalog',
    org: { phone: '+353 1 555 0323', address: 'Grand Canal Dock, Dublin' },
    header: { variant: 'floating' },
    footer: { variant: 'columns', props: { text: L('Accredited medical laboratory with collection points across Dublin.', 'Аккредитованная медицинская лаборатория с пунктами забора по всему Дублину.') } },
    nav: [['/', 'Home', 'Главная'], ['/tests', 'Find a test', 'Анализы'], ['/check-ups', 'Check-ups', 'Чекапы'], ['/locations', 'Collection points', 'Пункты']],
    pages: [
      page('', ['Clarion Diagnostics — blood tests and check-ups in Dublin', 'Clarion Diagnostics — анализы и чекапы в Дублине'], ['Find a blood test or choose a check-up, give a sample at a Clarion collection point in Dublin and get results online, with a doctor’s comment.', 'Найдите анализ или выберите чекап, сдайте в пункте Clarion в Дублине и получите результаты онлайн с комментарием врача.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('Medical laboratory · Dublin', 'Медицинская лаборатория · Дублин'), heading: L('The test you need, with results you can read', 'Нужный анализ — и понятный результат'), subheading: L('Choose a test, request it online, give a sample at one of four collection points. Results come with a plain-language comment from a doctor.', 'Выберите анализ, оставьте заявку онлайн, сдайте в одном из четырёх пунктов. К результатам — понятный комментарий врача.'), primaryCta: link(L, ['Find a test', 'Найти анализ'], '/tests'), secondaryCta: link(L, ['Compare check-ups', 'Сравнить чекапы'], '/check-ups') } }],
        ['search', { variant: 'default', props: { eyebrow: L('Test finder', 'Поиск анализа'), heading: L('Search by test or symptom', 'Ищите по анализу или симптому'), collection: 'tests', placeholder: L('e.g. “vitamin”, “thyroid”, “tired”', 'например, «витамин», «щитовидная», «усталость»'), emptyText: L('No test matches — call us and we will help you choose.', 'Подходящего анализа нет — позвоните, поможем выбрать.') }, style: { background: 'surface', paddingY: 'md', columns: 1, align: 'left' } }],
        ['pricing', { variant: 'cards', props: { eyebrow: L('Check-ups', 'Чекапы'), heading: L('Three check-ups for most people', 'Три чекапа для большинства'), items: [
          plan(L, ['Essential', 'Базовый'], ['€69', '€69'], ['12 markers', '12 показателей'], ['Full blood count\nCholesterol\nHbA1c\nKidney and liver function', 'Общий анализ крови\nХолестерин\nHbA1c\nФункция почек и печени'], [['Request a check-up', 'Заявка на чекап'], '/request?test=Essential%20check-up']),
          plan(L, ['Energy', 'Энергия'], ['€99', '€99'], ['18 markers', '18 показателей'], ['Everything in Essential\nVitamin D and B12\nFerritin\nThyroid panel', 'Всё из «Базового»\nВитамины D и B12\nФерритин\nЩитовидная железа'], [['Request a check-up', 'Заявка на чекап'], '/request?test=Energy%20check-up'], true),
          plan(L, ['Complete', 'Полный'], ['€179', '€179'], ['34 markers', '34 показателя'], ['Everything in Energy\nHormones\nInflammation markers\n15-minute doctor call', 'Всё из «Энергии»\nГормоны\nМаркеры воспаления\n15-минутный звонок врача'], [['Request a check-up', 'Заявка на чекап'], '/request?test=Complete%20check-up']),
        ] } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('How it works', 'Как это работает'), heading: L('Four steps, usually two days', 'Четыре шага, обычно два дня'), items: [
          step(L, ['Request', 'Заявка'], ['Choose a test and a collection point.', 'Выберите анализ и пункт забора.']),
          step(L, ['Confirmation', 'Подтверждение'], ['We email a time slot and preparation notes.', 'Пришлём время и памятку по подготовке.']),
          step(L, ['Sample', 'Забор'], ['Ten minutes at the collection point; pay there.', 'Десять минут в пункте; оплата на месте.']),
          step(L, ['Results', 'Результаты'], ['Online with a doctor’s comment, usually next working day.', 'Онлайн с комментарием врача, обычно на следующий рабочий день.']),
        ] } }],
        ['columns', { variant: 'equal', props: { eyebrow: L('Collection points', 'Пункты забора'), heading: L('Four places to give a sample', 'Четыре места, где можно сдать анализ'), cols: [
          { blocks: [block('heading', L, ['Grand Canal Dock', 'Гранд-Канал-Док']), block('text', L, ['Mon–Fri 7:30–18:00, Sat 8:00–12:00', 'пн–пт 7:30–18:00, сб 8:00–12:00'])] },
          { blocks: [block('heading', L, ['Rathmines', 'Ратмайнс']), block('text', L, ['Mon–Fri 7:30–15:00', 'пн–пт 7:30–15:00'])] },
          { blocks: [block('heading', L, ['Drumcondra', 'Драмкондра']), block('text', L, ['Mon–Fri 8:00–14:00', 'пн–пт 8:00–14:00']), blockLink(L, ['All collection points', 'Все пункты'], '/locations')] },
        ] } }],
        ['faq', { variant: 'grid', props: { heading: L('Common questions', 'Частые вопросы'), items: [
          qa(L, ['Do I need a doctor’s referral?', 'Нужно ли направление?'], ['No. Results come with a doctor’s comment; we suggest seeing your GP if anything needs follow-up.', 'Нет. К результатам прилагается комментарий врача; при отклонениях советуем обратиться к терапевту.']),
          qa(L, ['When do I pay?', 'Когда оплачивать?'], ['At the collection point, by card. Nothing is charged online.', 'В пункте забора, картой. Онлайн ничего не списывается.']),
          qa(L, ['Should I fast?', 'Сдавать натощак?'], ['Only for the lipid profile and some check-ups; the confirmation email says so.', 'Только липидный профиль и часть чекапов; это указано в письме-подтверждении.']),
          qa(L, ['How are results sent?', 'Как приходят результаты?'], ['Through a secure link by email; never as an attachment.', 'Защищённой ссылкой по эл. почте, а не вложением.']),
        ] } }],
      ]),
      page('tests', ['Find a test — Clarion Diagnostics', 'Поиск анализа — Clarion Diagnostics'], ['Search Clarion blood tests by name, marker or symptom. Each test page lists preparation, turnaround and price, with a button to request it.', 'Ищите анализы Clarion по названию, показателю или симптому. На странице анализа — подготовка, срок, цена и кнопка заявки.'], [
        pageHero(L, ['Tests', 'Анализы'], ['Find a test', 'Найдите анализ']),
        ['search', { variant: 'sidebar', props: { heading: L('All tests', 'Все анализы'), collection: 'tests', placeholder: L('Search tests', 'Поиск анализов'), emptyText: L('Nothing found — try a body system such as “thyroid”.', 'Ничего не найдено — попробуйте, например, «щитовидная».') } }],
      ]),
      page('check-ups', ['Check-ups — Clarion Diagnostics', 'Чекапы — Clarion Diagnostics'], ['Compare Clarion check-ups: Essential with 12 markers, Energy with 18 and Complete with 34, including what each measures and how to prepare.', 'Сравните чекапы Clarion: «Базовый» — 12 показателей, «Энергия» — 18, «Полный» — 34; что входит и как подготовиться.'], [
        pageHero(L, ['Check-ups', 'Чекапы'], ['Compare check-ups', 'Сравните чекапы']),
        ['pricing', { variant: 'table', props: { heading: L('What each check-up measures', 'Что входит в каждый чекап'), items: [
          plan(L, ['Essential', 'Базовый'], ['€69', '€69'], ['12 markers', '12 показателей'], ['Full blood count\nCholesterol\nHbA1c\nKidney and liver function', 'Общий анализ крови\nХолестерин\nHbA1c\nФункция почек и печени'], [['Request a check-up', 'Заявка на чекап'], '/request?test=Essential%20check-up']),
          plan(L, ['Energy', 'Энергия'], ['€99', '€99'], ['18 markers', '18 показателей'], ['Full blood count\nCholesterol\nHbA1c\nKidney and liver function\nVitamin D and B12\nFerritin\nThyroid panel', 'Общий анализ крови\nХолестерин\nHbA1c\nФункция почек и печени\nВитамины D и B12\nФерритин\nЩитовидная железа'], [['Request a check-up', 'Заявка на чекап'], '/request?test=Energy%20check-up'], true),
          plan(L, ['Complete', 'Полный'], ['€179', '€179'], ['34 markers', '34 показателя'], ['Full blood count\nCholesterol\nHbA1c\nKidney and liver function\nVitamin D and B12\nFerritin\nThyroid panel\nHormones\nInflammation markers\n15-minute doctor call', 'Общий анализ крови\nХолестерин\nHbA1c\nФункция почек и печени\nВитамины D и B12\nФерритин\nЩитовидная железа\nГормоны\nМаркеры воспаления\n15-минутный звонок врача'], [['Request a check-up', 'Заявка на чекап'], '/request?test=Complete%20check-up']),
        ] } }],
      ]),
      page('locations', ['Collection points — Clarion Diagnostics', 'Пункты забора — Clarion Diagnostics'], ['Clarion Diagnostics collection points in Grand Canal Dock, Rathmines, Drumcondra and Blanchardstown, with opening hours and access information.', 'Пункты забора Clarion Diagnostics в Гранд-Канал-Док, Ратмайнсе, Драмкондре и Бланчардстауне: часы работы и как добраться.'], [
        pageHero(L, ['Collection points', 'Пункты'], ['Where to give a sample', 'Где сдать анализ']),
        ['services', { variant: 'cards', props: { heading: L('Opening hours', 'Часы работы'), items: [
          service(L, 'pin', ['Grand Canal Dock', 'Гранд-Канал-Док'], ['Mon–Fri 7:30–18:00, Sat 8:00–12:00. Step-free access.', 'пн–пт 7:30–18:00, сб 8:00–12:00. Без ступеней.']),
          service(L, 'pin', ['Rathmines', 'Ратмайнс'], ['Mon–Fri 7:30–15:00. Children from 2 years.', 'пн–пт 7:30–15:00. Дети с 2 лет.']),
          service(L, 'pin', ['Drumcondra', 'Драмкондра'], ['Mon–Fri 8:00–14:00.', 'пн–пт 8:00–14:00.']),
          service(L, 'pin', ['Blanchardstown', 'Бланчардстаун'], ['Tue and Thu 8:00–13:00. Free parking.', 'вт и чт 8:00–13:00. Бесплатная парковка.']),
        ] } }],
        ['contact', { variant: 'split', props: { heading: L('Request a test', 'Заявка на анализ'), intro: L('The request goes to the lab team by email; we reply with a time slot and preparation notes. You pay at the collection point.', 'Заявка уходит команде лаборатории по эл. почте; ответим со временем и памяткой по подготовке. Оплата — в пункте забора.'), form: 'request' } }],
      ]),
      page('request', ['Request a test — Clarion Diagnostics', 'Заявка на анализ — Clarion Diagnostics'], ['Request a blood test or check-up at Clarion Diagnostics: choose the test and collection point, and we email a time slot and preparation notes.', 'Оставьте заявку на анализ или чекап в Clarion Diagnostics: выберите анализ и пункт — пришлём время и памятку по подготовке.'], [
        pageHero(L, ['Request', 'Заявка'], ['Request a test', 'Заявка на анализ']),
        ['contact', { variant: 'cards', props: { heading: L('Your test', 'Ваш анализ'), intro: L('This is a request, not a confirmed appointment. Payment is taken at the collection point.', 'Это заявка, а не подтверждённая запись. Оплата — в пункте забора.'), form: 'request' } }],
      ]),
    ],
    collections: [tests],
    forms: [formOf(L, 'request', [field.name(L), field.email(L), field.phone(L), field.text(L, 'test', ['Test or check-up', 'Анализ или чекап'], true), field.select(L, 'point', ['Collection point', 'Пункт забора'], ['Grand Canal Dock', 'Rathmines', 'Drumcondra', 'Blanchardstown'], true), field.text(L, 'when', ['Preferred day', 'Удобный день'])], ['Request this test', 'Оставить заявку на анализ'], ['Thank you! We will email a time slot and preparation notes within one working day.', 'Спасибо! Пришлём время и памятку по подготовке в течение рабочего дня.'])],
  };
};

// ================================================================== Landing pages

/** Lead magnet: free guide (book cover), what is inside, author, readers, short form. */
const leadMagnet = (L: Tx): TemplateDecl => ({
  id: 'landing-lead-magnet',
  name: 'The Pricing Playbook',
  preset: 'paper',
  themePatch: { colors: palette('#FFFDF5', '#FFF4D6', '#1D1A10', '#57513A', '#23305A', '#151E3B', '#8A5A00'), fonts: { heading: 'system-serif', body: 'system-serif' }, radius: 'sm', spacing: 'spacious', container: 1080 },
  orgType: 'Organization',
  header: { variant: 'centered' },
  footer: { variant: 'minimal' },
  nav: [['/', 'Home', 'Главная'], ['/#inside', 'What is inside', 'Что внутри'], ['/#author', 'Author', 'Автор'], ['/get-the-guide', 'Get the guide', 'Получить руководство']],
  pages: [
    page('', ['The Pricing Playbook — a free guide for SaaS founders', 'The Pricing Playbook — бесплатный гид по ценам для SaaS'], ['A free 48-page guide to pricing a SaaS product: value metrics, packaging, discounts and price rises, with worksheets. Leave your email to get it.', 'Бесплатное руководство на 48 страниц о ценах на SaaS: метрика ценности, пакеты, скидки и повышение цен, с рабочими листами. Оставьте e-mail, чтобы получить его.'], [
      ['hero', { variant: 'split', props: { eyebrow: L('Free guide · 48 pages', 'Бесплатное руководство · 48 страниц'), heading: L('Price your product like you meant to', 'Назначайте цену осознанно'), subheading: L('A practical guide for founders and product teams: how to choose a value metric, package plans and raise prices without losing customers.', 'Практическое руководство для основателей и продуктовых команд: как выбрать метрику ценности, собрать тарифы и поднять цены, не потеряв клиентов.'), primaryCta: link(L, ['Get the free guide', 'Получить бесплатное руководство'], '/get-the-guide'), secondaryCta: link(L, ['What is inside', 'Что внутри'], '#inside'), image: img(L, 'product', 600, ['Cover of The Pricing Playbook', 'Обложка The Pricing Playbook'], true) } }],
      ['features', { variant: 'list', attrs: { id: 'inside', className: '', data: {} }, props: { eyebrow: L('What is inside', 'Что внутри'), heading: L('Six chapters, three worksheets', 'Шесть глав, три рабочих листа'), items: [
        item(L, 'chart', ['Choosing a value metric', 'Выбор метрики ценности'], ['Seats, usage or outcomes — and how to test which one your customers accept.', 'Места, потребление или результат — и как проверить, что примут клиенты.']),
        item(L, 'box', ['Packaging three plans', 'Три тарифа'], ['What goes in each plan, and the one feature that should never be in the cheapest.', 'Что входит в каждый тариф и какая функция никогда не должна быть в самом дешёвом.']),
        item(L, 'bolt', ['Raising prices', 'Повышение цен'], ['A 60-day plan with email templates for existing customers.', '60-дневный план с шаблонами писем для текущих клиентов.']),
        item(L, 'check', ['Worksheets', 'Рабочие листы'], ['Value metric scorecard, plan matrix and discount policy.', 'Оценка метрики, матрица тарифов и политика скидок.']),
      ] } }],
      ['about', { variant: 'image-left', attrs: { id: 'author', className: '', data: {} }, props: { eyebrow: L('Author', 'Автор'), heading: L('Written by Nadia Reyes-Holm', 'Автор — Надя Рейес-Хольм'), body: L('Nadia led pricing at two B2B software companies and now advises early-stage teams. The guide collects the questions founders ask her most often, with the answers she gives.', 'Надя руководила ценообразованием в двух B2B-компаниях и теперь консультирует команды на ранней стадии. В руководстве — вопросы, которые основатели задают ей чаще всего, и её ответы.'), image: img(L, 'abstract', 601, ['Abstract portrait illustration', 'Абстрактная иллюстрация-портрет']) } }],
      ['testimonials', { variant: 'cards', props: { heading: L('From readers', 'Отзывы читателей'), items: [
        quote(L, ['The plan matrix worksheet alone saved us a month of arguing.', 'Один только рабочий лист с матрицей тарифов сэкономил нам месяц споров.'], ['Owen Clarke', 'Оуэн Кларк'], ['Founder, scheduling startup', 'Основатель стартапа']),
        quote(L, ['We raised prices 20% and lost two customers out of 400.', 'Подняли цены на 20% и потеряли двух клиентов из 400.'], ['Lea Fischer', 'Леа Фишер'], ['Head of product', 'Руководитель продукта']),
        quote(L, ['Short, specific and with templates I actually used.', 'Коротко, конкретно и с шаблонами, которыми я правда воспользовался.'], ['Jun Park', 'Джун Пак'], ['Co-founder', 'Сооснователь']),
      ] } }],
      ['cta', { variant: 'centered', props: { heading: L('Get the guide by email', 'Получите руководство по эл. почте'), text: L('Free. We send the PDF and one follow-up note; unsubscribe any time.', 'Бесплатно. Пришлём PDF и одно письмо-продолжение; отписаться можно в любой момент.'), cta: link(L, ['Get the free guide', 'Получить бесплатное руководство'], '/get-the-guide') } }],
    ]),
    page('get-the-guide', ['Get the free guide — The Pricing Playbook', 'Получить руководство — The Pricing Playbook'], ['Leave your name and email to get The Pricing Playbook, a free 48-page guide with worksheets. The PDF is sent to your inbox by the author.', 'Оставьте имя и e-mail, чтобы получить The Pricing Playbook — бесплатное руководство на 48 страниц с рабочими листами. PDF пришлёт автор.'], [
      pageHero(L, ['Free guide', 'Бесплатно'], ['Get the free guide', 'Получите бесплатное руководство']),
      ['contact', { variant: 'centered', props: { heading: L('Where should we send it?', 'Куда отправить?'), intro: L('Your request goes to the author by email; the PDF is sent to you within one working day. No automatic download from this page.', 'Заявка уходит автору по эл. почте; PDF придёт в течение рабочего дня. Автоматической загрузки с этой страницы нет.'), form: 'guide' } }],
    ]),
  ],
  forms: [formOf(L, 'guide', [field.name(L), field.email(L), field.select(L, 'role', ['Your role', 'Ваша роль'], ['Founder', 'Product', 'Marketing', 'Sales', 'Other'])], ['Send me the guide', 'Прислать руководство'], ['Thank you! The guide will arrive in your inbox within one working day.', 'Спасибо! Руководство придёт на почту в течение рабочего дня.'])],
});

/** Emergency plumber: phone first, call-out prices, coverage area, reviews, callback request. */
const plumber = (L: Tx): TemplateDecl => ({
  id: 'landing-local-service',
  name: 'Rapid Pipe Plumbing',
  preset: 'ocean',
  themePatch: { colors: palette('#FFFFFF', '#EEF3FA', '#0F1A2A', '#475569', '#0B57D0', '#083B8A', '#C62828'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'md', spacing: 'compact', container: 1140 },
  orgType: 'LocalBusiness',
  org: { phone: '+44 121 555 0335', address: 'Digbeth, Birmingham' },
  header: { variant: 'default', props: { phone: L('+44 121 555 0335') } },
  footer: { variant: 'columns', props: { text: L('Emergency and planned plumbing across Birmingham, 24 hours a day.', 'Аварийная и плановая сантехника по всему Бирмингему, круглосуточно.') } },
  nav: [['/', 'Home', 'Главная'], ['/#prices', 'Prices', 'Цены'], ['/#area', 'Area', 'Район'], ['/callback', 'Request a callback', 'Обратный звонок']],
  pages: [
    page('', ['Rapid Pipe Plumbing — 24-hour emergency plumber, Birmingham', 'Rapid Pipe Plumbing — аварийный сантехник 24/7, Бирмингем'], ['Leak, burst pipe or no hot water? Call Rapid Pipe Plumbing 24 hours a day. Fixed call-out prices, an engineer within 90 minutes across Birmingham.', 'Протечка, прорыв трубы или нет горячей воды? Звоните Rapid Pipe Plumbing круглосуточно. Фиксированная цена вызова, мастер за 90 минут по Бирмингему.'], [
      ['hero', { variant: 'centered', props: { eyebrow: L('24-hour emergency plumber · Birmingham', 'Аварийный сантехник 24/7 · Бирмингем'), heading: L('Water where it should not be? We are on our way.', 'Вода там, где её быть не должно? Уже едем.'), subheading: L('An engineer at your door within 90 minutes, day or night, with a fixed call-out price you hear before we set off.', 'Мастер у вашей двери в течение 90 минут, днём и ночью, с фиксированной ценой вызова, которую вы узнаете до выезда.'), primaryCta: link(L, ['Call +44 121 555 0335', 'Позвонить +44 121 555 0335'], 'tel:+441215550335'), secondaryCta: link(L, ['Request a callback', 'Заказать обратный звонок'], '/callback'), image: img(L, 'industry', 610, ['Plumber fixing a pipe under a sink', 'Сантехник чинит трубу под раковиной'], true) } }],
      ['stats', { variant: 'cards', props: { items: [stat(L, '90 min', ['average arrival', 'среднее время прибытия']), stat(L, '24/7', ['including holidays', 'включая праздники']), stat(L, '4.8/5', ['from 1,900 reviews', 'по 1900 отзывам']), stat(L, '12 mo', ['guarantee on repairs', 'гарантия на ремонт'])] } }],
      ['pricing', { variant: 'table', attrs: { id: 'prices', className: '', data: {} }, props: { heading: L('Call-out prices', 'Цены вызова'), intro: L('Prices include VAT and the first 30 minutes of work. Parts are quoted before fitting.', 'Цены с НДС и первыми 30 минутами работы. Детали согласуем до установки.'), items: [
        plan(L, ['Daytime', 'Днём'], ['£89', '£89'], ['Mon–Fri 8:00–18:00', 'пн–пт 8:00–18:00'], ['First 30 minutes included\nThen £22 per 15 minutes\n12-month guarantee', 'Первые 30 минут включены\nДалее £22 за 15 минут\nГарантия 12 месяцев'], [['Request a callback', 'Заказать обратный звонок'], '/callback']),
        plan(L, ['Evenings and weekends', 'Вечером и в выходные'], ['£129', '£129'], ['18:00–23:00, Sat–Sun', '18:00–23:00, сб–вс'], ['First 30 minutes included\nThen £30 per 15 minutes\n12-month guarantee', 'Первые 30 минут включены\nДалее £30 за 15 минут\nГарантия 12 месяцев'], [['Call now', 'Позвонить'], 'tel:+441215550335'], true),
        plan(L, ['Night', 'Ночью'], ['£169', '£169'], ['23:00–8:00', '23:00–8:00'], ['First 30 minutes included\nThen £38 per 15 minutes\n12-month guarantee', 'Первые 30 минут включены\nДалее £38 за 15 минут\nГарантия 12 месяцев'], [['Call now', 'Позвонить'], 'tel:+441215550335']),
      ] } }],
      ['columns', { variant: 'wide-left', attrs: { id: 'area', className: '', data: {} }, props: { eyebrow: L('Where we work', 'Где мы работаем'), heading: L('All of Birmingham and nearby towns', 'Весь Бирмингем и ближайшие города'), cols: [
        { blocks: [block('text', L, ['Six vans on the road at all times, positioned so that most addresses are within 30 minutes’ drive.', 'Шесть машин всегда на линии — так, чтобы до большинства адресов было не больше 30 минут езды.']), block('list', L, ['Birmingham city centre and all B postcodes\nSolihull, Sutton Coldfield, West Bromwich\nDudley and Halesowen (add 30 minutes)', 'Центр Бирмингема и все индексы B\nСолихалл, Саттон-Колдфилд, Уэст-Бромидж\nДадли и Хейлсоуэн (+30 минут)'])] },
        { blocks: [block('heading', L, ['While you wait', 'Пока ждёте']), block('list', L, ['Turn off the stop tap (usually under the kitchen sink)\nSwitch off electrics near the leak\nMove valuables out of the way', 'Перекройте главный кран (обычно под кухонной раковиной)\nОтключите электричество рядом с протечкой\nУберите ценные вещи'])] },
      ] } }],
      ['testimonials', { variant: 'spotlight', props: { heading: L('Recent jobs', 'Недавние вызовы'), items: [
        quote(L, ['Burst pipe at 2 a.m.; they were here by 3:10 and the kitchen was dry by four.', 'Прорвало трубу в 2 ночи; приехали к 3:10, к четырём кухня была сухой.'], ['Mark T.', 'Марк Т.'], ['Moseley', 'Мозли']),
        quote(L, ['They told me the price on the phone and it was exactly that.', 'Назвали цену по телефону — ровно столько и вышло.'], ['Asha P.', 'Аша П.'], ['Edgbaston', 'Эджбастон']),
      ] } }],
      ['contact', { variant: 'split', props: { heading: L('Not an emergency? Request a callback', 'Не срочно? Закажите обратный звонок'), intro: L('For planned work and quotes. The request goes to our dispatcher by email; we call back within one working hour. For leaks happening now, call +44 121 555 0335.', 'Для плановых работ и расчётов. Заявка уходит диспетчеру по эл. почте; перезвоним в течение рабочего часа. Если течёт прямо сейчас — звоните +44 121 555 0335.'), form: 'callback' } }],
    ]),
    page('callback', ['Request a callback — Rapid Pipe Plumbing', 'Обратный звонок — Rapid Pipe Plumbing'], ['Request a callback from Rapid Pipe Plumbing for planned plumbing work or a quote. For emergencies happening now, call +44 121 555 0335.', 'Закажите обратный звонок Rapid Pipe Plumbing для плановых работ или расчёта. Если авария прямо сейчас — звоните +44 121 555 0335.'], [
      pageHero(L, ['Callback', 'Обратный звонок'], ['Request a callback', 'Закажите обратный звонок']),
      ['contact', { variant: 'cards', props: { heading: L('Your job', 'Ваша задача'), intro: L('We call back within one working hour. This form is not monitored at night — for emergencies, call.', 'Перезвоним в течение рабочего часа. Ночью форма не отслеживается — в аварийном случае звоните.'), form: 'callback' } }],
    ]),
  ],
  forms: [formOf(L, 'callback', [field.name(L), field.phone(L, true), field.text(L, 'postcode', ['Postcode', 'Индекс'], true, 20), field.select(L, 'job', ['Type of job', 'Тип работ'], ['Leak or drip', 'Boiler or hot water', 'Blocked drain', 'New installation', 'Other'], true), field.message(L, ['Describe the job', 'Опишите задачу'], false)], ['Request a callback', 'Заказать обратный звонок'], ['Thank you! Our dispatcher will call you back within one working hour.', 'Спасибо! Диспетчер перезвонит в течение рабочего часа.'])],
});

/** Volunteer river clean-up campaign: mission, figures, clean-up days with filter by place, partners, sign-up. */
const volunteer = (L: Tx): TemplateDecl => {
  const day = (time: string, title: P, meet: P, place: P) => ({ time: L(time), title: L(...title), speaker: L(...meet), room: L(...place) });
  return {
    id: 'landing-volunteer-campaign',
    name: 'Riverwatch Cleanup',
    preset: 'ocean',
    themePatch: { colors: palette('#F4FAF9', '#FFFFFF', '#0B2421', '#44605B', '#134E6F', '#0C3550', '#A84A10'), fonts: { heading: 'geometric', body: 'humanist' }, radius: 'lg', spacing: 'comfortable', container: 1160 },
    orgType: 'Organization',
    header: { variant: 'floating' },
    footer: { variant: 'statement', props: { text: L('A volunteer campaign to clear litter from the River Wendle, one Saturday at a time.', 'Волонтёрская кампания по очистке реки Уэндл — по одной субботе.') } },
    nav: [['/', 'Home', 'Главная'], ['/#days', 'Clean-up days', 'Дни уборки'], ['/#partners', 'Partners', 'Партнёры'], ['/sign-up', 'Volunteer', 'Стать волонтёром']],
    pages: [
      page('', ['Riverwatch Cleanup — volunteer river clean-ups', 'Riverwatch Cleanup — волонтёрская уборка реки'], ['Join a two-hour Saturday clean-up on the River Wendle. Gloves, pickers and bags provided; no experience needed. Choose a day and sign up as a volunteer.', 'Присоединяйтесь к двухчасовой субботней уборке реки Уэндл. Перчатки, захваты и мешки выдаём; опыт не нужен. Выберите день и запишитесь волонтёром.'], [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('Volunteer campaign · 2026', 'Волонтёрская кампания · 2026'), heading: L('Two hours on a Saturday. One cleaner river.', 'Два часа в субботу. Одна чистая река.'), subheading: L('We meet at four points along the River Wendle, clear litter from the banks and record what we find for the local council.', 'Встречаемся в четырёх точках вдоль реки Уэндл, убираем мусор с берегов и записываем находки для городского совета.'), primaryCta: link(L, ['Sign up as a volunteer', 'Записаться волонтёром'], '/sign-up'), secondaryCta: link(L, ['See clean-up days', 'Дни уборки'], '#days'), image: img(L, 'abstract', 620, ['Volunteers on a riverbank', 'Волонтёры на берегу реки'], true) } }],
        ['stats', { variant: 'cards', props: { items: [stat(L, '3.2 t', ['of litter removed this year', 'мусора убрано в этом году']), stat(L, '640', ['volunteers so far', 'волонтёров']), stat(L, '11 km', ['of riverbank adopted', 'берега под опекой']), stat(L, '18', ['clean-ups this season', 'уборок в сезоне'])] } }],
        ['schedule', { variant: 'timeline', attrs: { id: 'days', className: '', data: {} }, props: { eyebrow: L('Clean-up days', 'Дни уборки'), heading: L('Pick a day and a meeting point', 'Выберите день и место встречи'), intro: L('Each clean-up lasts two hours and starts with a five-minute safety briefing.', 'Каждая уборка длится два часа и начинается с пятиминутного инструктажа.'), allLabel: L('All places', 'Все места'), days: [
          { label: L('Saturday 13 December', 'Суббота, 13 декабря'), sessions: [day('10:00', ['Mill Lane footbridge', 'Пешеходный мост на Милл-лейн'], ['Meet by the noticeboard', 'Сбор у доски объявлений'], ['Upper river', 'Верховье']), day('10:00', ['Wendle Park boathouse', 'Лодочная станция в парке Уэндл'], ['Meet at the boathouse', 'Сбор у лодочной станции'], ['Town centre', 'Центр'])] },
          { label: L('Saturday 10 January', 'Суббота, 10 января'), sessions: [day('10:00', ['Gasworks reach', 'Участок у газового завода'], ['Meet at the car park', 'Сбор на парковке'], ['Lower river', 'Низовье']), day('13:00', ['Church Street steps', 'Ступени на Чёрч-стрит'], ['Families welcome', 'Можно с детьми'], ['Town centre', 'Центр'])] },
          { label: L('Saturday 24 January', 'Суббота, 24 января'), sessions: [day('10:00', ['Mill Lane footbridge', 'Пешеходный мост на Милл-лейн'], ['Meet by the noticeboard', 'Сбор у доски объявлений'], ['Upper river', 'Верховье'])] },
        ] } }],
        ['about', { variant: 'editorial', props: { heading: L('Why the Wendle', 'Почему Уэндл'), body: L('The river runs through six neighbourhoods and collects what storm drains wash in. Clearing the banks before spring floods stops most of it reaching the estuary.\n\nEvery bag is weighed and logged; the data goes to the council and helps target bins and drain covers where they are needed most.', 'Река проходит через шесть районов и собирает всё, что смывают ливнёвки. Если очистить берега до весеннего паводка, большая часть мусора не дойдёт до устья.\n\nКаждый мешок взвешиваем и записываем; данные передаём совету — так урны и решётки ставят там, где они нужнее всего.') } }],
        ['logos', { variant: 'grid', attrs: { id: 'partners', className: '', data: {} }, props: { heading: L('Supported by', 'При поддержке'), items: ['Wendle Rowing Club', 'Hartley Primary School', 'Greenway Hardware', 'Mill Lane Allotments', 'Riverside Café', 'Wendle Scouts'].map((n) => logo(L, n)) } }],
        ['cta', { variant: 'centered', props: { heading: L('Bring a friend and wellies', 'Возьмите друга и резиновые сапоги'), text: L('Sign up for a day and we email the meeting point and what to bring. Under-16s come with an adult.', 'Запишитесь на день — пришлём место встречи и список вещей. До 16 лет — со взрослым.'), cta: link(L, ['Sign up as a volunteer', 'Записаться волонтёром'], '/sign-up') } }],
      ]),
      page('sign-up', ['Sign up as a volunteer — Riverwatch Cleanup', 'Стать волонтёром — Riverwatch Cleanup'], ['Sign up for a Riverwatch Cleanup day on the River Wendle: choose a date and meeting point, and we email you the details and what to bring.', 'Запишитесь на уборку Riverwatch на реке Уэндл: выберите дату и место встречи — пришлём подробности и список вещей.'], [
        pageHero(L, ['Volunteer', 'Волонтёрам'], ['Sign up as a volunteer', 'Запишитесь волонтёром']),
        ['contact', { variant: 'split', props: { heading: L('Your clean-up', 'Ваша уборка'), intro: L('Your sign-up goes to the campaign organisers by email; they confirm your place and send the meeting details.', 'Заявка уходит организаторам по эл. почте; они подтвердят участие и пришлют подробности встречи.'), form: 'volunteer' } }],
      ]),
    ],
    forms: [formOf(L, 'volunteer', [field.name(L), field.email(L), field.phone(L), field.select(L, 'day', ['Day', 'День'], ['13 December', '10 January', '24 January', 'Any'], true), field.select(L, 'place', ['Meeting point', 'Место встречи'], ['Upper river', 'Town centre', 'Lower river', 'Any'], true), field.select(L, 'people', ['How many of you?', 'Сколько вас?'], ['Just me', '2–4', 'A group of 5+'])], ['Sign up as a volunteer', 'Записаться волонтёром'], ['Thank you! The organisers will confirm your place and send the meeting details by email.', 'Спасибо! Организаторы подтвердят участие и пришлют подробности по эл. почте.'])],
  };
};

// ================================================================== Education

/** Kids' STEM club: age groups, weekly sessions by venue (filter), teachers, free trial session request. */
const stem = (L: Tx): TemplateDecl => {
  const s = (time: string, title: P, age: P, venue: P) => ({ time: L(time), title: L(...title), speaker: L(...age), room: L(...venue) });
  return {
    id: 'education-kids-stem',
    name: 'Sproutly STEM Club',
    preset: 'coral',
    themePatch: { colors: palette('#FFFBF2', '#FFEFD6', '#1F1A12', '#5C5140', '#B4235A', '#6E1537', '#1F6F43'), fonts: { heading: 'geometric', body: 'humanist' }, radius: 'lg', spacing: 'comfortable', container: 1160 },
    orgType: 'Organization',
    org: { phone: '+44 117 555 0346', address: 'Bedminster, Bristol' },
    header: { variant: 'centered' },
    footer: { variant: 'columns', props: { text: L('After-school science, coding and engineering clubs for ages 6–14 in Bristol.', 'Кружки науки, программирования и инженерии после школы для детей 6–14 лет в Бристоле.') } },
    nav: [['/', 'Home', 'Главная'], ['/timetable', 'Timetable', 'Расписание'], ['/teachers', 'Teachers', 'Педагоги'], ['/trial', 'Free trial', 'Пробное занятие']],
    pages: [
      page('', ['Sproutly STEM Club — science and coding clubs for kids', 'Sproutly STEM Club — кружки науки и кода для детей'], ['After-school STEM clubs for children aged 6 to 14 in Bristol: robots, coding, chemistry and engineering in small groups. Request a free trial session.', 'Кружки STEM после школы для детей 6–14 лет в Бристоле: роботы, программирование, химия и инженерия в маленьких группах. Бесплатное пробное занятие.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('After-school clubs · ages 6–14', 'Кружки после школы · 6–14 лет'), heading: L('Where curious kids build, code and make a mess on purpose', 'Здесь любопытные дети строят, программируют и устраивают полезный беспорядок'), subheading: L('Ninety-minute sessions in groups of ten, at three Bristol venues. The first session is free, and parents stay for the last fifteen minutes to see what was made.', 'Занятия по 90 минут в группах по десять человек на трёх площадках Бристоля. Первое занятие бесплатное; родители присоединяются на последние 15 минут посмотреть, что получилось.'), primaryCta: link(L, ['Request a free trial session', 'Записаться на пробное занятие'], '/trial'), secondaryCta: link(L, ['See the timetable', 'Смотреть расписание'], '/timetable'), image: img(L, 'abstract', 630, ['Children building a small robot', 'Дети собирают небольшого робота'], true) } }],
        ['services', { variant: 'cards', props: { eyebrow: L('Age groups', 'Возрастные группы'), heading: L('A club for every age', 'Кружок для каждого возраста'), items: [
          service(L, 'spark', ['Sprouts · 6–8', 'Ростки · 6–8'], ['Simple machines, magnets and first block coding.', 'Простые механизмы, магниты и первое блочное программирование.']),
          service(L, 'cpu', ['Builders · 9–11', 'Строители · 9–11'], ['Robots, circuits and Scratch games.', 'Роботы, электрические цепи и игры на Scratch.']),
          service(L, 'code', ['Makers · 12–14', 'Мейкеры · 12–14'], ['Python, microcontrollers and a term-long project.', 'Python, микроконтроллеры и проект на весь семестр.']),
        ] } }],
        ['schedule', { variant: 'list', attrs: { id: 'timetable', className: '', data: {} }, props: { eyebrow: L('Timetable', 'Расписание'), heading: L('This term’s sessions', 'Занятия в этом семестре'), allLabel: L('All venues', 'Все площадки'), days: [
          { label: L('Tuesday', 'Вторник'), sessions: [s('16:00', ['Sprouts: magnets and motors', 'Ростки: магниты и моторы'], ['Ages 6–8', '6–8 лет'], ['Bedminster Library', 'Библиотека Бедминстера']), s('17:45', ['Builders: line-following robots', 'Строители: роботы, едущие по линии'], ['Ages 9–11', '9–11 лет'], ['Bedminster Library', 'Библиотека Бедминстера'])] },
          { label: L('Wednesday', 'Среда'), sessions: [s('16:15', ['Builders: Scratch game jam', 'Строители: игры на Scratch'], ['Ages 9–11', '9–11 лет'], ['Easton Community Centre', 'Общественный центр Истона'])] },
          { label: L('Saturday', 'Суббота'), sessions: [s('10:00', ['Sprouts: kitchen chemistry', 'Ростки: химия на кухне'], ['Ages 6–8', '6–8 лет'], ['Clifton Hall', 'Клифтон-холл']), s('12:00', ['Makers: Python and microcontrollers', 'Мейкеры: Python и микроконтроллеры'], ['Ages 12–14', '12–14 лет'], ['Clifton Hall', 'Клифтон-холл'])] },
        ] } }],
        ['team', { variant: 'grid', props: { heading: L('Who runs the sessions', 'Кто ведёт занятия'), items: [
          person(L, 15, ['Priya Natarajan', 'Прия Натараджан'], ['Founder, former physics teacher', 'Основательница, бывший учитель физики']),
          person(L, 16, ['Tom Hargreaves', 'Том Харгривз'], ['Robotics and coding', 'Робототехника и программирование']),
          person(L, 17, ['Aisha Bello', 'Аиша Белло'], ['Chemistry and making', 'Химия и мейкерство']),
        ] } }],
        ['faq', { variant: 'grid', props: { heading: L('Questions from parents', 'Вопросы родителей'), items: [
          qa(L, ['Does my child need experience?', 'Нужен ли опыт?'], ['No. Groups are by age, and every session starts from the basics.', 'Нет. Группы по возрасту, каждое занятие начинается с основ.']),
          qa(L, ['How much is a term?', 'Сколько стоит семестр?'], ['£120 for ten sessions; sibling and bursary places available.', '£120 за десять занятий; есть скидки для братьев и сестёр и бесплатные места.']),
          qa(L, ['Are staff DBS-checked?', 'Проверены ли педагоги?'], ['Yes, every adult has an enhanced background check and first-aid training.', 'Да, у всех взрослых расширенная проверка и обучение первой помощи.']),
          qa(L, ['What should they bring?', 'Что взять с собой?'], ['Just a water bottle; we provide every kit and laptop.', 'Только бутылку воды; наборы и ноутбуки выдаём мы.']),
        ] } }],
        ['cta', { variant: 'banner', props: { heading: L('Try a session for free', 'Попробуйте занятие бесплатно'), text: L('Choose an age group and a venue; we email a date with a place held for your child.', 'Выберите группу и площадку — пришлём дату и оставим место для ребёнка.'), cta: link(L, ['Request a free trial session', 'Записаться на пробное занятие'], '/trial') } }],
      ]),
      page('timetable', ['Timetable — Sproutly STEM Club', 'Расписание — Sproutly STEM Club'], ['This term’s Sproutly STEM Club sessions in Bedminster, Easton and Clifton by day, age group and venue. Filter by venue and request a free trial.', 'Занятия Sproutly STEM Club в Бедминстере, Истоне и Клифтоне по дням, возрасту и площадке. Фильтр по площадке и бесплатная проба.'], [
        pageHero(L, ['Timetable', 'Расписание'], ['Sessions this term', 'Занятия в этом семестре']),
        ['schedule', { variant: 'cards', props: { heading: L('By day and venue', 'По дням и площадкам'), allLabel: L('All venues', 'Все площадки'), days: [
          { label: L('Tuesday', 'Вторник'), sessions: [s('16:00', ['Sprouts: magnets and motors', 'Ростки: магниты и моторы'], ['Ages 6–8', '6–8 лет'], ['Bedminster Library', 'Библиотека Бедминстера']), s('17:45', ['Builders: line-following robots', 'Строители: роботы, едущие по линии'], ['Ages 9–11', '9–11 лет'], ['Bedminster Library', 'Библиотека Бедминстера'])] },
          { label: L('Wednesday', 'Среда'), sessions: [s('16:15', ['Builders: Scratch game jam', 'Строители: игры на Scratch'], ['Ages 9–11', '9–11 лет'], ['Easton Community Centre', 'Общественный центр Истона'])] },
          { label: L('Saturday', 'Суббота'), sessions: [s('10:00', ['Sprouts: kitchen chemistry', 'Ростки: химия на кухне'], ['Ages 6–8', '6–8 лет'], ['Clifton Hall', 'Клифтон-холл']), s('12:00', ['Makers: Python and microcontrollers', 'Мейкеры: Python и микроконтроллеры'], ['Ages 12–14', '12–14 лет'], ['Clifton Hall', 'Клифтон-холл'])] },
        ] } }],
      ]),
      page('teachers', ['Teachers — Sproutly STEM Club', 'Педагоги — Sproutly STEM Club'], ['Meet the Sproutly STEM Club teachers: their backgrounds in physics, robotics and chemistry, and the checks and training every adult has completed.', 'Педагоги Sproutly STEM Club: опыт в физике, робототехнике и химии, проверки и обучение, которые прошёл каждый взрослый.'], [
        pageHero(L, ['Teachers', 'Педагоги'], ['The people behind the sessions', 'Люди, которые ведут занятия']),
        ['team', { variant: 'cards', props: { heading: L('Our teachers', 'Наши педагоги'), items: [
          person(L, 15, ['Priya Natarajan', 'Прия Натараджан'], ['Founder, former physics teacher', 'Основательница, бывший учитель физики']),
          person(L, 16, ['Tom Hargreaves', 'Том Харгривз'], ['Robotics and coding', 'Робототехника и программирование']),
          person(L, 17, ['Aisha Bello', 'Аиша Белло'], ['Chemistry and making', 'Химия и мейкерство']),
        ] } }],
        ['features', { variant: 'list', props: { heading: L('Safety and care', 'Безопасность'), items: [
          item(L, 'shield', ['Background checks', 'Проверки'], ['Enhanced checks for every adult, renewed every three years.', 'Расширенная проверка каждого взрослого, обновление раз в три года.']),
          item(L, 'heart', ['First aid', 'Первая помощь'], ['A trained first-aider at every session.', 'На каждом занятии есть человек с подготовкой по первой помощи.']),
          item(L, 'users', ['Small groups', 'Маленькие группы'], ['No more than ten children per two adults.', 'Не больше десяти детей на двух взрослых.']),
        ] } }],
      ]),
      page('trial', ['Free trial session — Sproutly STEM Club', 'Пробное занятие — Sproutly STEM Club'], ['Request a free trial session at Sproutly STEM Club: choose your child’s age group and a venue, and we email a date with a place held.', 'Запишитесь на бесплатное пробное занятие в Sproutly STEM Club: выберите возрастную группу и площадку — пришлём дату.'], [
        pageHero(L, ['Free trial', 'Пробное занятие'], ['Request a free trial session', 'Запишитесь на пробное занятие']),
        ['contact', { variant: 'split', props: { heading: L('About your child', 'О ребёнке'), intro: L('The request goes to the club by email; a place is held once we confirm the date.', 'Заявка уходит в клуб по эл. почте; место закрепляется, когда мы подтвердим дату.'), form: 'trial' } }],
      ]),
    ],
    forms: [formOf(L, 'trial', [field.text(L, 'name', ['Parent’s name', 'Имя родителя'], true, 120), field.email(L), field.phone(L), field.text(L, 'child', ['Child’s first name and age', 'Имя и возраст ребёнка'], true), field.select(L, 'venue', ['Venue', 'Площадка'], ['Bedminster Library', 'Easton Community Centre', 'Clifton Hall'], true), field.message(L, ['Anything we should know?', 'Что нам стоит знать?'], false)], ['Request a free trial session', 'Записаться на пробное занятие'], ['Thank you! We will email a trial date within two working days.', 'Спасибо! Пришлём дату пробного занятия в течение двух рабочих дней.'])],
  };
};

/** Driving school: path to the test, lesson packages, hours estimate quiz, instructors, first-lesson request. */
const driving = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'experience', question: ['How much have you driven?', 'Сколько вы уже водили?'], options: [[['Never', 'Ни разу'], 0], [['A few hours', 'Несколько часов'], -220], [['I have failed a test before', 'Уже сдавал(а) и не сдал(а)'], -440]] },
    { field: 'gearbox', question: ['Manual or automatic?', 'Механика или автомат?'], options: [[['Manual', 'Механика'], 0], [['Automatic', 'Автомат'], -150]] },
    { field: 'pace', question: ['How often can you drive?', 'Как часто можете заниматься?'], options: [[['Once a week', 'Раз в неделю'], 0], [['Twice a week', 'Дважды в неделю'], -110], [['Intensive course', 'Интенсивный курс'], 120]] },
  ];
  return {
    id: 'education-driving-school',
    name: 'Greenlight Driving School',
    preset: 'emerald',
    themePatch: { colors: palette('#FFFFFF', '#F1F5F9', '#0F172A', '#475569', '#15803D', '#14532D', '#B45309'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'md', spacing: 'compact', container: 1180 },
    orgType: 'LocalBusiness',
    org: { phone: '+44 114 555 0358', address: 'Kelham Island, Sheffield' },
    header: { variant: 'default', props: { phone: L('+44 114 555 0358') } },
    footer: { variant: 'columns', props: { text: L('Driving lessons in manual and automatic cars across Sheffield.', 'Уроки вождения на механике и автомате по всему Шеффилду.') } },
    nav: [['/', 'Home', 'Главная'], ['/packages', 'Packages', 'Пакеты'], ['/instructors', 'Instructors', 'Инструкторы'], ['/first-lesson', 'First lesson', 'Первый урок']],
    pages: [
      page('', ['Greenlight Driving School — driving lessons in Sheffield', 'Greenlight Driving School — уроки вождения в Шеффилде'], ['Driving lessons in Sheffield with fully qualified instructors, manual and automatic. Estimate how many hours you need and request your first lesson.', 'Уроки вождения в Шеффилде с квалифицированными инструкторами, механика и автомат. Оцените нужное число часов и запишитесь на первый урок.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Driving lessons · Sheffield', 'Уроки вождения · Шеффилд'), heading: L('From first lesson to passed test, with one instructor', 'От первого урока до сданного экзамена — с одним инструктором'), subheading: L('Pick-up from home, college or work, lessons in your test area and a clear plan of how many hours you need.', 'Забираем из дома, колледжа или с работы, уроки в районе экзамена и понятный план — сколько часов нужно.'), primaryCta: link(L, ['Request your first lesson', 'Записаться на первый урок'], '/first-lesson'), secondaryCta: link(L, ['How many hours do I need?', 'Сколько часов мне нужно?'], '#hours'), image: img(L, 'abstract', 640, ['Learner car on a quiet road', 'Учебная машина на тихой дороге'], true) } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('Your path', 'Ваш путь'), heading: L('Five steps to a full licence', 'Пять шагов до прав'), items: [
          step(L, ['Provisional licence', 'Временные права'], ['Apply online; we check it at your first lesson.', 'Оформите онлайн; проверим на первом уроке.']),
          step(L, ['Lessons', 'Уроки'], ['Weekly or intensive, in a dual-control car.', 'Еженедельно или интенсивно, в машине с двойным управлением.']),
          step(L, ['Theory test', 'Теория'], ['Our app and two practice sessions included.', 'Наше приложение и два пробных теста включены.']),
          step(L, ['Mock test', 'Пробный экзамен'], ['A full mock on real test routes with another instructor.', 'Полный пробный экзамен на реальных маршрутах с другим инструктором.']),
          step(L, ['Practical test', 'Экзамен по вождению'], ['Use our car for the test; we take you there.', 'Сдаёте на нашей машине; отвезём на экзамен.']),
        ] } }],
        ['pricing', { variant: 'table', props: { heading: L('Lesson packages', 'Пакеты уроков'), intro: L('Prices for manual; automatic is £3 more per hour.', 'Цены для механики; автомат — на £3 дороже в час.'), items: [
          plan(L, ['Starter', 'Старт'], ['£190', '£190'], ['5 hours', '5 часов'], ['Pick-up included\nProgress log\nTheory app', 'Забираем и привозим\nЖурнал прогресса\nПриложение по теории'], [['Request your first lesson', 'Записаться на первый урок'], '/first-lesson']),
          plan(L, ['Standard', 'Стандарт'], ['£720', '£720'], ['20 hours', '20 часов'], ['Pick-up included\nProgress log\nTheory app\nMock test', 'Забираем и привозим\nЖурнал прогресса\nПриложение по теории\nПробный экзамен'], [['Request your first lesson', 'Записаться на первый урок'], '/first-lesson'], true),
          plan(L, ['Intensive', 'Интенсив'], ['£1,150', '£1,150'], ['30 hours over 2 weeks', '30 часов за 2 недели'], ['Pick-up included\nProgress log\nTheory app\nMock test\nTest booked for you', 'Забираем и привозим\nЖурнал прогресса\nПриложение по теории\nПробный экзамен\nЗапись на экзамен'], [['Request your first lesson', 'Записаться на первый урок'], '/first-lesson']),
        ] } }],
        ['quiz', { variant: 'steps', attrs: { id: 'hours', className: '', data: {} }, props: { eyebrow: L('Hours estimate', 'Оценка часов'), heading: L('How many lessons will you need?', 'Сколько уроков вам понадобится?'), intro: L('An indicative cost for the hours most learners like you need; your instructor refines it after the first lesson.', 'Ориентировочная стоимость часов, которые обычно нужны таким ученикам; инструктор уточнит после первого урока.'), form: 'hours', basePrice: 1300, currency: L('£'), steps: quizSteps(L, steps), finalTitle: L('Where should we send your plan?', 'Куда отправить план?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }],
        ['team', { variant: 'cards', props: { heading: L('Instructors', 'Инструкторы'), items: [
          person(L, 18, ['Dave Okoro', 'Дэйв Окоро'], ['Manual and automatic · nervous drivers', 'Механика и автомат · для тревожных водителей']),
          person(L, 19, ['Sinead Murphy', 'Шинейд Мёрфи'], ['Automatic · intensive courses', 'Автомат · интенсивные курсы']),
          person(L, 20, ['Karim Haddad', 'Карим Хаддад'], ['Manual · refresher lessons', 'Механика · восстановление навыков']),
        ] } }],
        ['testimonials', { variant: 'wall', props: { heading: L('Passed with Greenlight', 'Сдали с Greenlight'), items: [
          quote(L, ['Passed first time with two minors. Dave never let me panic.', 'Сдала с первого раза с двумя мелкими ошибками. Дэйв ни разу не дал мне запаниковать.'], ['Chloe', 'Хлоя'], ['Passed in October', 'Сдала в октябре']),
          quote(L, ['The mock test on the real route made the actual test feel familiar.', 'Пробный экзамен на реальном маршруте — и на настоящем всё было знакомо.'], ['Jamal', 'Джамал'], ['Passed in September', 'Сдал в сентябре']),
          quote(L, ['Intensive course, two weeks, done. Worth every penny.', 'Интенсив, две недели — и готово. Стоит своих денег.'], ['Megan', 'Меган'], ['Passed in August', 'Сдала в августе']),
        ] } }],
        ['contact', { variant: 'centered', props: { heading: L('Request your first lesson', 'Запишитесь на первый урок'), intro: L('Tell us when you are free; an instructor calls to agree a time and pick-up point.', 'Укажите, когда вы свободны; инструктор позвонит, чтобы согласовать время и место.'), form: 'lesson' } }],
      ]),
      page('packages', ['Lesson packages — Greenlight Driving School', 'Пакеты уроков — Greenlight Driving School'], ['Greenlight driving lesson packages in Sheffield: Starter 5 hours, Standard 20 hours with a mock test, and a two-week Intensive course.', 'Пакеты уроков Greenlight в Шеффилде: «Старт» на 5 часов, «Стандарт» на 20 часов с пробным экзаменом и двухнедельный «Интенсив».'], [
        pageHero(L, ['Packages', 'Пакеты'], ['Lesson packages', 'Пакеты уроков']),
        ['pricing', { variant: 'cards', props: { heading: L('Choose a package', 'Выберите пакет'), items: [
          plan(L, ['Starter', 'Старт'], ['£190', '£190'], ['5 hours', '5 часов'], ['Pick-up included\nProgress log\nTheory app', 'Забираем и привозим\nЖурнал прогресса\nПриложение по теории'], [['Request your first lesson', 'Записаться на первый урок'], '/first-lesson']),
          plan(L, ['Standard', 'Стандарт'], ['£720', '£720'], ['20 hours', '20 часов'], ['Everything in Starter\nMock test', 'Всё из «Старта»\nПробный экзамен'], [['Request your first lesson', 'Записаться на первый урок'], '/first-lesson'], true),
          plan(L, ['Intensive', 'Интенсив'], ['£1,150', '£1,150'], ['30 hours over 2 weeks', '30 часов за 2 недели'], ['Everything in Standard\nTest booked for you', 'Всё из «Стандарта»\nЗапись на экзамен'], [['Request your first lesson', 'Записаться на первый урок'], '/first-lesson']),
        ] } }],
        ['faq', { variant: 'accordion', props: { heading: L('About payment', 'Об оплате'), items: [
          qa(L, ['When do I pay?', 'Когда платить?'], ['Pay your instructor for each block of lessons; nothing is charged on this site.', 'Оплата инструктору за каждый блок уроков; на сайте ничего не списывается.']),
          qa(L, ['Can I get a refund for unused hours?', 'Можно вернуть деньги за неиспользованные часы?'], ['Yes, unused prepaid hours are refunded in full.', 'Да, неиспользованные оплаченные часы возвращаем полностью.']),
        ] } }],
      ]),
      page('instructors', ['Instructors — Greenlight Driving School', 'Инструкторы — Greenlight Driving School'], ['Meet Greenlight’s fully qualified driving instructors in Sheffield, the cars they teach in and what each specialises in.', 'Квалифицированные инструкторы Greenlight в Шеффилде: на каких машинах учат и в чём специализируются.'], [
        pageHero(L, ['Instructors', 'Инструкторы'], ['Fully qualified instructors', 'Квалифицированные инструкторы']),
        ['team', { variant: 'list', props: { heading: L('Our instructors', 'Наши инструкторы'), items: [
          person(L, 18, ['Dave Okoro', 'Дэйв Окоро'], ['Manual and automatic · nervous drivers · 14 years', 'Механика и автомат · тревожные водители · 14 лет']),
          person(L, 19, ['Sinead Murphy', 'Шинейд Мёрфи'], ['Automatic · intensive courses · 9 years', 'Автомат · интенсивы · 9 лет']),
          person(L, 20, ['Karim Haddad', 'Карим Хаддад'], ['Manual · refresher lessons · 11 years', 'Механика · восстановление навыков · 11 лет']),
        ] } }],
      ]),
      page('first-lesson', ['Request your first lesson — Greenlight Driving School', 'Первый урок — Greenlight Driving School'], ['Request your first driving lesson with Greenlight in Sheffield: manual or automatic, when you are free and where to pick you up. An instructor calls back.', 'Запишитесь на первый урок вождения в Greenlight, Шеффилд: механика или автомат, когда свободны и где забрать. Инструктор перезвонит.'], [
        pageHero(L, ['First lesson', 'Первый урок'], ['Request your first lesson', 'Запишитесь на первый урок']),
        ['contact', { variant: 'split', props: { heading: L('About you', 'О вас'), intro: L('The request goes to our instructors by email; the lesson is confirmed when one calls you.', 'Заявка уходит инструкторам по эл. почте; урок подтверждается, когда инструктор вам позвонит.'), form: 'lesson' } }],
      ]),
    ],
    forms: [
      quizForm(L, 'hours', steps, ['Send my lesson plan', 'Отправить план уроков'], ['Thank you! An instructor will email your plan and suggest a first lesson.', 'Спасибо! Инструктор пришлёт план и предложит первый урок.']),
      formOf(L, 'lesson', [field.name(L), field.phone(L, true), field.email(L), field.select(L, 'gearbox', ['Manual or automatic', 'Механика или автомат'], ['Manual', 'Automatic'], true), field.text(L, 'pickup', ['Pick-up postcode', 'Индекс, откуда забрать'], true, 20), field.text(L, 'when', ['When are you free?', 'Когда вы свободны?'])], ['Request your first lesson', 'Записаться на первый урок'], ['Thank you! An instructor will call you to agree a time.', 'Спасибо! Инструктор позвонит, чтобы согласовать время.']),
    ],
  };
};

/** Online ceramics course by one maker: student work, programme, the maker, formats, waitlist. */
const ceramics = (L: Tx): TemplateDecl => ({
  id: 'education-craft-course',
  name: 'Saltwater Ceramics',
  preset: 'sand',
  themePatch: { colors: palette('#FAF6F1', '#EFE6DA', '#2A1E16', '#645444', '#8A3B1E', '#57240F', '#44678A'), fonts: { heading: 'system-serif', body: 'humanist' }, radius: 'sm', spacing: 'spacious', container: 1120 },
  orgType: 'Organization',
  header: { variant: 'centered' },
  footer: { variant: 'statement', props: { text: L('An eight-week online course in wheel-thrown pottery, taught from a studio by the sea.', 'Восьминедельный онлайн-курс гончарного дела на круге — из мастерской у моря.') } },
  nav: [['/', 'Home', 'Главная'], ['/programme', 'Programme', 'Программа'], ['/maker', 'The maker', 'Мастер'], ['/waitlist', 'Join the waitlist', 'Лист ожидания']],
  pages: [
    page('', ['Saltwater Ceramics — online pottery course', 'Saltwater Ceramics — онлайн-курс керамики'], ['An eight-week online course in wheel-thrown pottery by ceramicist Elin Marsh: video lessons, live critiques and a community of makers. Join the waitlist.', 'Восьминедельный онлайн-курс гончарного дела от керамиста Элин Марш: видеоуроки, живые разборы и сообщество. Встаньте в лист ожидания.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('Online course · next cohort in March', 'Онлайн-курс · следующий поток в марте'), heading: L('Learn to throw on the wheel, at your own wheel', 'Научитесь работать на круге — на своём круге'), subheading: L('Eight weeks of video lessons, weekly live critiques and a small cohort that shares every wobbly first bowl.', 'Восемь недель видеоуроков, еженедельные живые разборы и небольшой поток, где делятся каждой кривой первой миской.'), primaryCta: link(L, ['Join the waitlist', 'Встать в лист ожидания'], '/waitlist'), secondaryCta: link(L, ['See the programme', 'Смотреть программу'], '/programme'), image: img(L, 'product', 650, ['Hands shaping clay on a wheel', 'Руки формуют глину на круге'], true) } }],
      ['gallery', { variant: 'masonry', props: { eyebrow: L('Student work', 'Работы учеников'), heading: L('Made in the last cohort', 'Сделано в прошлом потоке'), items: [
        shot(L, 'product', 651, ['Speckled stoneware bowl', 'Пиала из крапчатой керамики'], ['First bowl, week 3', 'Первая пиала, неделя 3']),
        shot(L, 'product', 652, ['Set of cups with blue glaze', 'Набор чашек с синей глазурью'], ['Cups, week 6', 'Чашки, неделя 6']),
        shot(L, 'product', 653, ['Tall vase with ash glaze', 'Высокая ваза с зольной глазурью'], ['Vase, final project', 'Ваза, итоговый проект']),
        shot(L, 'product', 654, ['Plates drying on a board', 'Тарелки сохнут на доске'], ['Plates, week 7', 'Тарелки, неделя 7']),
        shot(L, 'product', 655, ['Jug with a pulled handle', 'Кувшин с вытянутой ручкой'], ['Jug, week 8', 'Кувшин, неделя 8']),
      ] } }],
      ['curriculum', { variant: 'accordion', props: { eyebrow: L('Programme', 'Программа'), heading: L('Eight weeks, four stages', 'Восемь недель, четыре этапа'), modules: [
        { title: L('Centring and opening', 'Центровка и раскрытие'), duration: L('Weeks 1–2', 'Недели 1–2'), lessons: L('Wedging clay\nCentring without fighting the wheel\nOpening and compressing the base', 'Подготовка глины\nЦентровка без борьбы с кругом\nРаскрытие и уплотнение дна'), },
        { title: L('Cylinders and bowls', 'Цилиндры и пиалы'), duration: L('Weeks 3–4', 'Недели 3–4'), lessons: L('Pulling walls evenly\nBowl curves\nCutting off and drying', 'Ровный подъём стенок\nКривая пиалы\nСрезка и сушка'), },
        { title: L('Trimming and handles', 'Обточка и ручки'), duration: L('Weeks 5–6', 'Недели 5–6'), lessons: L('Trimming foot rings\nPulled handles\nAttaching without cracks', 'Обточка ножки\nВытянутые ручки\nКрепление без трещин'), },
        { title: L('Glazing and a final piece', 'Глазурь и итоговая работа'), duration: L('Weeks 7–8', 'Недели 7–8'), lessons: L('Dipping and pouring glazes\nWorking with a local kiln\nYour final set', 'Окунание и полив глазурью\nРабота с местной печью\nИтоговый набор'), },
      ] } }],
      ['about', { variant: 'image-left', props: { heading: L('Taught by Elin Marsh', 'Ведёт Элин Марш'), body: L('Elin has made functional stoneware in a coastal studio for fifteen years and has taught evening classes for ten. The course is the one she wished she had when she started.', 'Элин пятнадцать лет делает утилитарную керамику в мастерской на побережье и десять лет ведёт вечерние занятия. Это курс, которого ей не хватало в начале.'), image: img(L, 'abstract', 656, ['Abstract illustration of a studio by the sea', 'Абстрактная иллюстрация мастерской у моря']) } }],
      ['pricing', { variant: 'compact', props: { heading: L('Two ways to join', 'Два формата участия'), items: [
        plan(L, ['Self-paced', 'В своём темпе'], ['£180', '£180'], ['lifetime access', 'бессрочный доступ'], ['All video lessons\nPrintable guides\nCommunity forum', 'Все видеоуроки\nПечатные материалы\nФорум сообщества'], [['Join the waitlist', 'Встать в лист ожидания'], '/waitlist']),
        plan(L, ['Cohort', 'Поток'], ['£340', '£340'], ['8 weeks', '8 недель'], ['All video lessons\nPrintable guides\nCommunity forum\nWeekly live critique\nFeedback on every piece', 'Все видеоуроки\nПечатные материалы\nФорум сообщества\nЕженедельный живой разбор\nОтзыв на каждую работу'], [['Join the waitlist', 'Встать в лист ожидания'], '/waitlist'], true),
      ] } }],
      ['testimonials', { variant: 'cards', props: { heading: L('From past students', 'Отзывы учеников'), items: [
        quote(L, ['I had a wheel in my garage for two years. Now I use it every weekend.', 'Два года круг стоял в гараже. Теперь работаю на нём каждые выходные.'], ['Ruth', 'Рут'], ['Cohort, spring', 'Поток, весна']),
        quote(L, ['The live critiques were worth the course on their own.', 'Живые разборы сами по себе стоили курса.'], ['Daniel', 'Дэниел'], ['Cohort, autumn', 'Поток, осень']),
      ] } }],
      ['contact', { variant: 'split', props: { heading: L('Join the waitlist', 'Встаньте в лист ожидания'), intro: L('The waitlist goes to Elin by email. You hear first when the next cohort opens; joining is free and does not commit you.', 'Лист ожидания приходит Элин по эл. почте. Вы первыми узнаете об открытии потока; это бесплатно и ни к чему не обязывает.'), form: 'waitlist' } }],
    ]),
    page('programme', ['Programme — Saltwater Ceramics online course', 'Программа — онлайн-курс Saltwater Ceramics'], ['The eight-week Saltwater Ceramics programme: centring, cylinders and bowls, trimming and handles, glazing and a final piece, week by week.', 'Программа Saltwater Ceramics на восемь недель: центровка, цилиндры и пиалы, обточка и ручки, глазурь и итоговая работа.'], [
      pageHero(L, ['Programme', 'Программа'], ['Week by week', 'По неделям'], undefined, 'editorial'),
      ['curriculum', { variant: 'timeline', props: { heading: L('The eight weeks', 'Восемь недель'), modules: [
        { title: L('Centring and opening', 'Центровка и раскрытие'), duration: L('Weeks 1–2', 'Недели 1–2'), lessons: L('Wedging clay\nCentring\nOpening the base', 'Подготовка глины\nЦентровка\nРаскрытие дна') },
        { title: L('Cylinders and bowls', 'Цилиндры и пиалы'), duration: L('Weeks 3–4', 'Недели 3–4'), lessons: L('Pulling walls\nBowl curves', 'Подъём стенок\nКривая пиалы') },
        { title: L('Trimming and handles', 'Обточка и ручки'), duration: L('Weeks 5–6', 'Недели 5–6'), lessons: L('Foot rings\nPulled handles', 'Ножка\nВытянутые ручки') },
        { title: L('Glazing and a final piece', 'Глазурь и итоговая работа'), duration: L('Weeks 7–8', 'Недели 7–8'), lessons: L('Glazes\nFiring\nFinal set', 'Глазури\nОбжиг\nИтоговый набор') },
      ] } }],
      ['faq', { variant: 'two-column', props: { heading: L('What you need', 'Что понадобится'), items: [
        qa(L, ['Do I need my own wheel?', 'Нужен ли свой круг?'], ['Yes, or access to one at a local studio; we list budget wheels that work well.', 'Да, или доступ к кругу в местной мастерской; даём список недорогих моделей.']),
        qa(L, ['What about firing?', 'А обжиг?'], ['We help you find a local kiln service before week 7.', 'Поможем найти местную печь до 7-й недели.']),
      ] } }],
    ]),
    page('maker', ['The maker — Saltwater Ceramics', 'Мастер — Saltwater Ceramics'], ['About Elin Marsh, the ceramicist behind the Saltwater Ceramics online course: her studio, her work and how she teaches beginners on the wheel.', 'Об Элин Марш, керамисте курса Saltwater Ceramics: её мастерская, работы и как она учит новичков работать на круге.'], [
      pageHero(L, ['The maker', 'Мастер'], ['Elin Marsh', 'Элин Марш']),
      ['about', { variant: 'editorial', props: { heading: L('A studio by the sea', 'Мастерская у моря'), body: L('Elin trained as a production potter and now makes tableware for restaurants and a small shop. She films every lesson in her own studio, on the same wheel her students will see her use in live critiques.', 'Элин училась как гончар-серийщик и сейчас делает посуду для ресторанов и небольшого магазина. Каждый урок она снимает в своей мастерской — на том же круге, который ученики видят на живых разборах.') } }],
    ]),
    page('waitlist', ['Join the waitlist — Saltwater Ceramics', 'Лист ожидания — Saltwater Ceramics'], ['Join the waitlist for the next Saltwater Ceramics cohort. You hear first when places open; joining is free and does not commit you to anything.', 'Встаньте в лист ожидания следующего потока Saltwater Ceramics. Вы первыми узнаете об открытии мест; это бесплатно и ни к чему не обязывает.'], [
      pageHero(L, ['Waitlist', 'Лист ожидания'], ['Join the waitlist', 'Встаньте в лист ожидания']),
      ['contact', { variant: 'centered', props: { heading: L('Your details', 'Ваши данные'), intro: L('Sent to Elin by email. No payment is taken now; you decide when the cohort opens.', 'Отправляется Элин по эл. почте. Оплата сейчас не берётся; решите, когда откроется поток.'), form: 'waitlist' } }],
    ]),
  ],
  forms: [formOf(L, 'waitlist', [field.name(L), field.email(L), field.select(L, 'format', ['Format', 'Формат'], ['Cohort', 'Self-paced', 'Not sure'], true), field.select(L, 'wheel', ['Do you have a wheel?', 'Есть ли круг?'], ['Yes', 'Access at a studio', 'Not yet'])], ['Join the waitlist', 'Встать в лист ожидания'], ['Thank you! You are on the list; we will email you when the next cohort opens.', 'Спасибо! Вы в списке; напишем, когда откроется следующий поток.'])],
});

// ================================================================== Media / knowledge base

/** Podcast (dark): latest episodes, hosts, where to listen, sponsorship packages and enquiry. */
const podcast = (L: Tx): TemplateDecl => {
  const episodes = postsCol(L, 'episodes', ['Episodes', 'Выпуски'], [
    post(L, 'ep-42-the-lighthouse-keepers', '2026-11-24', ['42 · The last lighthouse keepers', '42 · Последние смотрители маяков'], ['Three people who kept the lights on before automation, and what the sea sounded like at night.', 'Трое, кто держал свет до автоматизации, и как звучало море ночью.'], 660, ['Three people who kept the lights on before automation, and what the sea sounded like at night.\n\n## In this episode\n\nRecorded on Flat Holm and in a harbour café in Penzance. 48 minutes.\n\n## Show notes\n\nTranscript and photos are on the episode page.', 'Трое, кто держал свет до автоматизации, и как звучало море ночью.\n\n## В выпуске\n\nЗаписано на острове Флэт-Холм и в портовом кафе в Пензансе. 48 минут.\n\n## Заметки\n\nРасшифровка и фото — на странице выпуска.'], undefined, 'abstract'),
    post(L, 'ep-41-salt-harvest', '2026-11-10', ['41 · The salt harvest', '41 · Сбор соли'], ['A family that still rakes sea salt by hand on the Atlantic coast.', 'Семья, которая до сих пор собирает морскую соль вручную на атлантическом побережье.'], 661, ['A family that still rakes sea salt by hand on the Atlantic coast.', 'Семья, которая до сих пор собирает морскую соль вручную на атлантическом побережье.']),
    post(L, 'ep-40-tide-tables', '2026-10-27', ['40 · Who writes the tide tables?', '40 · Кто пишет таблицы приливов?'], ['The small office that predicts every tide for a year ahead.', 'Небольшой офис, который предсказывает все приливы на год вперёд.'], 662, ['The small office that predicts every tide for a year ahead.', 'Небольшой офис, который предсказывает все приливы на год вперёд.']),
    post(L, 'ep-39-wreck-divers', '2026-10-13', ['39 · Wreck divers', '39 · Дайверы затонувших кораблей'], ['Volunteers mapping shipwrecks before they disappear.', 'Волонтёры, которые картируют затонувшие суда, пока те не исчезли.'], 663, ['Volunteers mapping shipwrecks before they disappear.', 'Волонтёры, которые картируют затонувшие суда, пока те не исчезли.']),
  ]);
  return {
    id: 'media-podcast',
    name: 'Tidewrack Podcast',
    preset: 'midnight',
    themePatch: { colors: palette('#101418', '#1A2027', '#EEF1F4', '#A3ADB8', '#F2B84B', '#26303A', '#7FC8F8'), fonts: { heading: 'geometric', body: 'system-sans' }, radius: 'md', spacing: 'comfortable', container: 1120 },
    orgType: 'Organization',
    header: { variant: 'default' },
    footer: { variant: 'minimal' },
    nav: [['/', 'Home', 'Главная'], ['/episodes', 'Episodes', 'Выпуски'], ['/about', 'About the show', 'О шоу'], ['/sponsorship', 'Sponsorship', 'Спонсорство']],
    pages: [
      page('', ['Tidewrack Podcast — stories from the edge of the sea', 'Tidewrack Podcast — истории с края моря'], ['Tidewrack is a fortnightly podcast of stories from coastlines: the people who work the tides, keep the lights and map the wrecks. Listen to the latest episode.', 'Tidewrack — подкаст раз в две недели об историях с побережий: о тех, кто работает с приливами, хранит маяки и картирует затонувшие суда.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('New episode every other Monday', 'Новый выпуск каждый второй понедельник'), heading: L('Stories from the edge of the sea', 'Истории с края моря'), subheading: L('Forty-minute documentaries about the people who live and work where the land runs out.', 'Сорокаминутные документальные истории о людях, которые живут и работают там, где кончается суша.'), primaryCta: link(L, ['Listen to the latest episode', 'Слушать новый выпуск'], '/episodes/ep-42-the-lighthouse-keepers'), secondaryCta: link(L, ['Where to listen', 'Где слушать'], '#listen'), image: img(L, 'abstract', 659, ['Podcast cover: waves at night', 'Обложка подкаста: ночные волны'], true) } }],
        ['news', { variant: 'list', props: { eyebrow: L('Episodes', 'Выпуски'), heading: L('Latest episodes', 'Новые выпуски'), collection: 'episodes', limit: 4, allLink: link(L, ['All episodes', 'Все выпуски'], '/episodes') } }],
        ['team', { variant: 'cards', props: { heading: L('Your hosts', 'Ведущие'), items: [
          person(L, 21, ['Morwenna Price', 'Морвенна Прайс'], ['Host and producer', 'Ведущая и продюсер']),
          person(L, 22, ['Idris Kane', 'Идрис Кейн'], ['Host and sound designer', 'Ведущий и звукорежиссёр']),
        ] } }],
        ['columns', { variant: 'equal', attrs: { id: 'listen', className: '', data: {} }, props: { eyebrow: L('Where to listen', 'Где слушать'), heading: L('Free in every podcast app', 'Бесплатно в любом приложении'), cols: [
          { blocks: [block('heading', L, ['Podcast apps', 'Приложения']), block('text', L, ['Search “Tidewrack” in Apple Podcasts, Spotify or any app that takes RSS.', 'Найдите «Tidewrack» в Apple Podcasts, Spotify или любом приложении с RSS.'])] },
          { blocks: [block('heading', L, ['On this site', 'На этом сайте']), block('text', L, ['Every episode page has the transcript and photos.', 'На странице каждого выпуска — расшифровка и фото.']), blockLink(L, ['All episodes', 'Все выпуски'], '/episodes')] },
          { blocks: [block('heading', L, ['Newsletter', 'Рассылка']), block('text', L, ['One email per episode with notes we could not fit in.', 'Одно письмо на выпуск с тем, что не вошло в эфир.']), blockLink(L, ['Get the newsletter', 'Подписаться на рассылку'], '/sponsorship#newsletter')] },
        ] } }],
        ['stats', { variant: 'default', props: { items: [stat(L, '42', ['episodes', 'выпуска']), stat(L, '38k', ['listens per episode', 'прослушиваний на выпуск']), stat(L, '71%', ['listen to the end', 'дослушивают до конца'])] } }],
        ['cta', { variant: 'card', props: { heading: L('Sponsor a season', 'Станьте спонсором сезона'), text: L('One sponsor per episode, read by the hosts. See the packages and get in touch.', 'Один спонсор на выпуск, читают ведущие. Смотрите пакеты и напишите нам.'), cta: link(L, ['See sponsorship packages', 'Пакеты спонсорства'], '/sponsorship') } }],
      ]),
      page('episodes', ['Episodes — Tidewrack Podcast', 'Выпуски — Tidewrack Podcast'], ['All Tidewrack Podcast episodes with show notes and transcripts: lighthouse keepers, salt harvesters, tide predictors, wreck divers and more.', 'Все выпуски Tidewrack Podcast с заметками и расшифровками: смотрители маяков, сборщики соли, предсказатели приливов, дайверы и другие.'], [
        pageHero(L, ['Episodes', 'Выпуски'], ['All episodes', 'Все выпуски']),
        ['news', { variant: 'cards', props: { heading: L('Newest first', 'Сначала новые'), collection: 'episodes', limit: 0 } }],
      ]),
      page('about', ['About the show — Tidewrack Podcast', 'О шоу — Tidewrack Podcast'], ['About Tidewrack: an independent documentary podcast about coastlines, made by two producers in Cornwall, how we choose stories and how to pitch one.', 'О Tidewrack: независимый документальный подкаст о побережьях от двух продюсеров из Корнуолла; как мы выбираем истории и как предложить свою.'], [
        pageHero(L, ['About the show', 'О шоу'], ['An independent documentary podcast', 'Независимый документальный подкаст'], undefined, 'editorial'),
        ['about', { variant: 'editorial', props: { heading: L('How we make it', 'Как мы его делаем'), body: L('Every episode is recorded on location, usually over two or three visits. We pay contributors for their time and send them the episode before it airs.\n\nHave a story? Email us — we read every pitch.', 'Каждый выпуск записывается на месте, обычно за два-три приезда. Мы платим героям за время и присылаем им выпуск до эфира.\n\nЕсть история? Напишите — мы читаем каждое предложение.') } }],
      ]),
      page('sponsorship', ['Sponsorship — Tidewrack Podcast', 'Спонсорство — Tidewrack Podcast'], ['Sponsor Tidewrack Podcast: host-read messages, one sponsor per episode, single episodes or a full season. Send a sponsorship enquiry or join the newsletter.', 'Спонсорство Tidewrack Podcast: сообщения от ведущих, один спонсор на выпуск, разовые выпуски или весь сезон. Запрос на спонсорство и рассылка.'], [
        pageHero(L, ['Sponsorship', 'Спонсорство'], ['Sponsor an episode or a season', 'Спонсируйте выпуск или сезон']),
        ['pricing', { variant: 'compact', props: { heading: L('Packages', 'Пакеты'), items: [
          plan(L, ['Single episode', 'Один выпуск'], ['£1,200', '£1,200'], ['per episode', 'за выпуск'], ['60-second host read\nLink in show notes\nNewsletter mention', '60-секундное сообщение ведущих\nСсылка в заметках\nУпоминание в рассылке'], [['Send a sponsorship enquiry', 'Отправить запрос'], '/sponsorship#enquiry']),
          plan(L, ['Season', 'Сезон'], ['£9,000', '£9,000'], ['10 episodes', '10 выпусков'], ['60-second host read\nLink in show notes\nNewsletter mention\nSeason trailer credit', '60-секундное сообщение ведущих\nСсылка в заметках\nУпоминание в рассылке\nУпоминание в трейлере сезона'], [['Send a sponsorship enquiry', 'Отправить запрос'], '/sponsorship#enquiry'], true),
        ] } }],
        ['contact', { variant: 'split', attrs: { id: 'enquiry', className: '', data: {} }, props: { heading: L('Send a sponsorship enquiry', 'Отправьте запрос на спонсорство'), intro: L('Enquiries go to the producers by email; we reply within three working days. We only take sponsors we would use ourselves.', 'Запросы уходят продюсерам по эл. почте; ответим в течение трёх рабочих дней. Берём только спонсоров, которыми пользовались бы сами.'), form: 'sponsor' } }],
        ['contact', { variant: 'centered', attrs: { id: 'newsletter', className: '', data: {} }, props: { heading: L('Get the newsletter', 'Подпишитесь на рассылку'), intro: L('One email per episode. Your address goes to the producers’ mailing list; unsubscribe from any email.', 'Одно письмо на выпуск. Адрес попадает в список рассылки продюсеров; отписка — в любом письме.'), form: 'newsletter' } }],
      ]),
    ],
    collections: [episodes],
    forms: [
      formOf(L, 'sponsor', [field.name(L), field.email(L), field.text(L, 'company', ['Company or brand', 'Компания или бренд'], true), field.select(L, 'package', ['Package', 'Пакет'], ['Single episode', 'Season', 'Not sure'], true), field.message(L, ['About your brand', 'О вашем бренде'])], ['Send a sponsorship enquiry', 'Отправить запрос на спонсорство'], ['Thank you! The producers will reply within three working days.', 'Спасибо! Продюсеры ответят в течение трёх рабочих дней.']),
      formOf(L, 'newsletter', [field.name(L), field.email(L)], ['Get the newsletter', 'Подписаться на рассылку'], ['Thank you! The next episode note will arrive in your inbox.', 'Спасибо! Письмо о следующем выпуске придёт на почту.']),
    ],
  };
};

/** Local newspaper: top stories, sections, newsletter, send us a story. */
const localNews = (L: Tx): TemplateDecl => {
  const news = postsCol(L, 'news', ['News', 'Новости'], [
    post(L, 'bridge-reopens', '2026-11-27', ['Wealdon Bridge reopens two weeks early', 'Мост Уэлдон открылся на две недели раньше'], ['Repairs to the 1890s bridge finished ahead of schedule; buses return on Monday.', 'Ремонт моста 1890-х закончили досрочно; автобусы вернутся в понедельник.'], 670, ['Repairs to the 1890s bridge finished ahead of schedule; buses return on Monday.\n\nThe council said the mild autumn let crews work through weekends. Cyclists will have a new protected lane on the north side.', 'Ремонт моста 1890-х закончили досрочно; автобусы вернутся в понедельник.\n\nВ совете сказали, что тёплая осень позволила работать и в выходные. На северной стороне появится защищённая велодорожка.'], 'Local'),
    post(L, 'market-hall-plans', '2026-11-26', ['Market hall plans go on show', 'Проект рынка выставлен на обсуждение'], ['Residents can see and comment on three designs at the library until 12 December.', 'Жители могут посмотреть и обсудить три проекта в библиотеке до 12 декабря.'], 671, ['Residents can see and comment on three designs at the library until 12 December.', 'Жители могут посмотреть и обсудить три проекта в библиотеке до 12 декабря.'], 'Council'),
    post(L, 'wealdon-town-win', '2026-11-25', ['Wealdon Town into county cup semi-final', 'Wealdon Town в полуфинале кубка графства'], ['A late header sent the home side through in front of 1,400 fans.', 'Поздний гол головой вывел хозяев дальше на глазах 1400 болельщиков.'], 672, ['A late header sent the home side through in front of 1,400 fans.', 'Поздний гол головой вывел хозяев дальше на глазах 1400 болельщиков.'], 'Sport'),
    post(L, 'bakery-turns-100', '2026-11-24', ['High Street bakery turns 100', 'Пекарне на Хай-стрит — 100 лет'], ['Four generations, one sourdough starter and a queue round the corner.', 'Четыре поколения, одна закваска и очередь за угол.'], 673, ['Four generations, one sourdough starter and a queue round the corner.', 'Четыре поколения, одна закваска и очередь за угол.'], 'Business'),
    post(L, 'flood-defences', '2026-11-22', ['New flood defences tested on the Wey', 'На реке Уэй испытали новую защиту от паводков'], ['Temporary barriers held during last week’s high water.', 'Временные барьеры выдержали подъём воды на прошлой неделе.'], 674, ['Temporary barriers held during last week’s high water.', 'Временные барьеры выдержали подъём воды на прошлой неделе.'], 'Local'),
  ], true);
  return {
    id: 'media-local-news',
    name: 'The Wealdon Chronicle',
    preset: 'paper',
    themePatch: { colors: palette('#FFFFFF', '#F3F3F0', '#121212', '#4B4B4B', '#A3121D', '#6E0C14', '#2B5FA6'), fonts: { heading: 'system-serif', body: 'system-sans' }, radius: 'none', spacing: 'compact', container: 1400 },
    orgType: 'Organization',
    header: { variant: 'default' },
    footer: { variant: 'columns', props: { text: L('Independent local news for Wealdon and the villages of the Wey valley since 1911.', 'Независимые местные новости Уэлдона и деревень долины Уэй с 1911 года.') } },
    nav: [['/', 'Home', 'Главная'], ['/news', 'News', 'Новости'], ['/sections', 'Sections', 'Рубрики'], ['/send-a-story', 'Send us a story', 'Прислать новость']],
    pages: [
      page('', ['The Wealdon Chronicle — local news for Wealdon', 'The Wealdon Chronicle — местные новости Уэлдона'], ['Local news, council, sport and business for Wealdon and the Wey valley. Read today’s top stories, get the morning newsletter or send us a story.', 'Местные новости, совет, спорт и бизнес Уэлдона и долины Уэй. Главное за сегодня, утренняя рассылка и возможность прислать новость.'], [
        ['hero', { variant: 'editorial', props: { eyebrow: L('Saturday 29 November', 'Суббота, 29 ноября'), heading: L('News for Wealdon and the Wey valley', 'Новости Уэлдона и долины Уэй'), subheading: L('Independent since 1911. Funded by readers and local advertisers.', 'Независимая с 1911 года. На средства читателей и местных рекламодателей.') } }],
        ['news', { variant: 'feature', props: { eyebrow: L('Top stories', 'Главное'), heading: L('Today', 'Сегодня'), collection: 'news', limit: 3, allLink: link(L, ['All news', 'Все новости'], '/news') } }],
        ['columns', { variant: 'equal', props: { heading: L('Sections', 'Рубрики'), cols: [
          { blocks: [block('heading', L, ['Council', 'Совет']), block('text', L, ['Planning, budgets and what your councillors voted for.', 'Застройка, бюджет и как голосовали депутаты.']), blockLink(L, ['Council news', 'Новости совета'], '/sections')] },
          { blocks: [block('heading', L, ['Sport', 'Спорт']), block('text', L, ['Wealdon Town, cricket, running and school sport.', 'Wealdon Town, крикет, бег и школьный спорт.']), blockLink(L, ['Sport', 'Спорт'], '/sections')] },
          { blocks: [block('heading', L, ['Business', 'Бизнес']), block('text', L, ['Openings, closures and the people behind local shops.', 'Открытия, закрытия и люди за местными магазинами.']), blockLink(L, ['Business', 'Бизнес'], '/sections')] },
        ] } }],
        ['cta', { variant: 'centered', props: { heading: L('The morning newsletter', 'Утренняя рассылка'), text: L('Five local stories before 7 a.m., Monday to Saturday. Free.', 'Пять местных новостей до 7 утра, с понедельника по субботу. Бесплатно.'), cta: link(L, ['Get the newsletter', 'Подписаться на рассылку'], '/send-a-story#newsletter') } }],
        ['contact', { variant: 'cards', props: { heading: L('Seen something? Tell us', 'Что-то видели? Расскажите'), intro: L('Tips go to the newsdesk by email. We protect our sources and never publish your details without asking.', 'Сообщения уходят в редакцию по эл. почте. Мы защищаем источники и не публикуем ваши данные без согласия.'), form: 'story' } }],
      ]),
      page('news', ['All news — The Wealdon Chronicle', 'Все новости — The Wealdon Chronicle'], ['The latest local news from The Wealdon Chronicle: council decisions, transport, sport, business and community stories from Wealdon and the Wey valley.', 'Свежие местные новости The Wealdon Chronicle: решения совета, транспорт, спорт, бизнес и жизнь Уэлдона и долины Уэй.'], [
        pageHero(L, ['News', 'Новости'], ['Latest news', 'Свежие новости']),
        ['news', { variant: 'list', props: { heading: L('All stories', 'Все материалы'), collection: 'news', limit: 0 } }],
      ]),
      page('sections', ['Sections — The Wealdon Chronicle', 'Рубрики — The Wealdon Chronicle'], ['Browse The Wealdon Chronicle by section: local, council, sport and business. Find the stories that matter to your part of the Wey valley.', 'Рубрики The Wealdon Chronicle: город, совет, спорт и бизнес. Новости, важные для вашей части долины Уэй.'], [
        pageHero(L, ['Sections', 'Рубрики'], ['Browse by section', 'По рубрикам']),
        ['search', { variant: 'sidebar', props: { heading: L('Search the archive', 'Поиск по архиву'), collection: 'news', placeholder: L('Search stories', 'Поиск по материалам'), emptyText: L('No stories found — try a street or a club name.', 'Ничего не найдено — попробуйте название улицы или клуба.') } }],
      ]),
      page('send-a-story', ['Send us a story — The Wealdon Chronicle', 'Прислать новость — The Wealdon Chronicle'], ['Send a news tip to The Wealdon Chronicle newsdesk or sign up for the free morning newsletter with five local stories before 7 a.m.', 'Пришлите новость в редакцию The Wealdon Chronicle или подпишитесь на бесплатную утреннюю рассылку — пять местных новостей до 7 утра.'], [
        pageHero(L, ['Send us a story', 'Прислать новость'], ['Send us a story', 'Пришлите новость']),
        ['contact', { variant: 'split', props: { heading: L('Your tip', 'Ваше сообщение'), intro: L('Goes to the newsdesk by email. Urgent? Call +44 1483 555 0371.', 'Уходит в редакцию по эл. почте. Срочно? Звоните +44 1483 555 0371.'), form: 'story' } }],
        ['contact', { variant: 'centered', attrs: { id: 'newsletter', className: '', data: {} }, props: { heading: L('Get the morning newsletter', 'Подпишитесь на утреннюю рассылку'), intro: L('Your address goes to our mailing list; unsubscribe from any email.', 'Адрес попадает в список рассылки; отписка — в любом письме.'), form: 'newsletter' } }],
      ]),
    ],
    collections: [news],
    forms: [
      formOf(L, 'story', [field.name(L), field.email(L), field.phone(L), field.text(L, 'where', ['Where did it happen?', 'Где это произошло?']), field.message(L, ['What happened?', 'Что произошло?'])], ['Send to the newsdesk', 'Отправить в редакцию'], ['Thank you! A reporter will read your tip today.', 'Спасибо! Журналист прочитает ваше сообщение сегодня.']),
      formOf(L, 'newsletter', [field.name(L), field.email(L)], ['Get the newsletter', 'Подписаться на рассылку'], ['Thank you! The first newsletter arrives tomorrow morning.', 'Спасибо! Первая рассылка придёт завтра утром.']),
    ],
  };
};

/** Recipe blog: recipe search, collections, latest recipes, the cook, newsletter. */
const recipes = (L: Tx): TemplateDecl => {
  const list = postsCol(L, 'recipes', ['Recipes', 'Рецепты'], [
    post(L, 'one-pan-harissa-chicken', '2026-11-25', ['One-pan harissa chicken with chickpeas', 'Курица с харисой и нутом в одной сковороде'], ['Weeknight dinner in 40 minutes, one pan to wash.', 'Ужин в будни за 40 минут, мыть одну сковороду.'], 680, ['Weeknight dinner in 40 minutes, one pan to wash.\n\n## Ingredients (serves 4)\n\n8 chicken thighs, 2 tbsp harissa, 2 tins chickpeas, 1 red onion, 1 lemon, a handful of parsley.\n\n## Method\n\nBrown the chicken skin-side down, add onion and harissa, then chickpeas and a splash of water. Roast at 200 °C for 25 minutes. Finish with lemon and parsley.', 'Ужин в будни за 40 минут, мыть одну сковороду.\n\n## Ингредиенты (на 4 порции)\n\n8 куриных бёдер, 2 ст. л. харисы, 2 банки нута, 1 красная луковица, 1 лимон, горсть петрушки.\n\n## Приготовление\n\nОбжарьте курицу кожей вниз, добавьте лук и харису, затем нут и немного воды. Запекайте 25 минут при 200 °C. Подавайте с лимоном и петрушкой.'], 'Weeknight', 'food'),
    post(L, 'miso-mushroom-noodles', '2026-11-18', ['Miso mushroom noodles', 'Лапша с мисо и грибами'], ['Vegan, 20 minutes, deeply savoury.', 'Веганская, 20 минут, очень насыщенная.'], 681, ['Vegan, 20 minutes, deeply savoury.', 'Веганская, 20 минут, очень насыщенная.'], 'Vegetarian', 'food'),
    post(L, 'brown-butter-pear-cake', '2026-11-11', ['Brown butter pear cake', 'Грушевый пирог на топлёном масле'], ['A weekend bake that keeps for four days.', 'Выпечка на выходные, которая хранится четыре дня.'], 682, ['A weekend bake that keeps for four days.', 'Выпечка на выходные, которая хранится четыре дня.'], 'Baking', 'food'),
    post(L, 'lentil-soup', '2026-11-04', ['Red lentil and tomato soup', 'Суп из красной чечевицы с томатами'], ['Pantry soup for cold evenings, freezes well.', 'Суп из запасов для холодных вечеров, хорошо замораживается.'], 683, ['Pantry soup for cold evenings, freezes well.', 'Суп из запасов для холодных вечеров, хорошо замораживается.'], 'Vegetarian', 'food'),
  ], true);
  return {
    id: 'media-recipes',
    name: 'Hearth & Herb Kitchen',
    preset: 'terracotta',
    themePatch: { colors: palette('#FFFCF7', '#F7EDE0', '#26190F', '#5F4D3F', '#A33A1B', '#6A2410', '#2F6B3B'), fonts: { heading: 'system-serif', body: 'humanist' }, radius: 'lg', spacing: 'comfortable', container: 1200 },
    orgType: 'Organization',
    header: { variant: 'floating' },
    footer: { variant: 'statement', props: { text: L('Tested home recipes, written so they work the first time.', 'Проверенные домашние рецепты, написанные так, чтобы получилось с первого раза.') } },
    nav: [['/', 'Home', 'Главная'], ['/recipes', 'Recipes', 'Рецепты'], ['/collections', 'Collections', 'Подборки'], ['/newsletter', 'Newsletter', 'Рассылка']],
    pages: [
      page('', ['Hearth & Herb Kitchen — tested home recipes', 'Hearth & Herb Kitchen — проверенные домашние рецепты'], ['Tested home recipes for weeknights, weekends and baking. Search by ingredient, browse collections and get one new recipe by email every Friday.', 'Проверенные домашние рецепты для будней, выходных и выпечки. Поиск по ингредиенту, подборки и новый рецепт на почту каждую пятницу.'], [
        ['hero', { variant: 'centered', props: { eyebrow: L('Tested three times before we publish', 'Каждый рецепт проверяем трижды'), heading: L('What shall we cook tonight?', 'Что приготовим сегодня?'), subheading: L('Home recipes with weights, timings and the mistakes we made so you do not have to.', 'Домашние рецепты с граммами, временем и ошибками, которые мы уже совершили за вас.'), primaryCta: link(L, ['Find a recipe', 'Найти рецепт'], '/recipes'), secondaryCta: link(L, ['Get recipes by email', 'Получать рецепты на почту'], '/newsletter') } }],
        ['search', { variant: 'default', props: { heading: L('Search by dish or ingredient', 'Поиск по блюду или ингредиенту'), collection: 'recipes', placeholder: L('e.g. “chickpeas”, “cake”, “soup”', 'например, «нут», «пирог», «суп»'), emptyText: L('Nothing yet — tell us what you would like to cook.', 'Пока ничего — расскажите, что хотите приготовить.') }, style: { background: 'surface', paddingY: 'md', columns: 1, align: 'center' } }],
        ['gallery', { variant: 'grid', props: { eyebrow: L('Collections', 'Подборки'), heading: L('Start with a collection', 'Начните с подборки'), items: [
          shot(L, 'food', 684, ['Weeknight dinners', 'Ужины в будни'], ['Weeknight dinners under 40 minutes', 'Ужины в будни до 40 минут']),
          shot(L, 'food', 685, ['Vegetarian dishes', 'Вегетарианские блюда'], ['Vegetarian', 'Вегетарианское']),
          shot(L, 'food', 686, ['Weekend baking', 'Выпечка на выходные'], ['Weekend baking', 'Выпечка на выходные']),
        ] } }],
        ['news', { variant: 'feature', props: { eyebrow: L('New this week', 'Новое на неделе'), heading: L('Latest recipes', 'Новые рецепты'), collection: 'recipes', limit: 3, allLink: link(L, ['All recipes', 'Все рецепты'], '/recipes') } }],
        ['about', { variant: 'image-right', props: { heading: L('From a small kitchen in Leeds', 'Из маленькой кухни в Лидсе'), body: L('Hearth & Herb is written by Nell Ashby, a former restaurant cook who now feeds a family of five. Every recipe is cooked three times — once by someone who has never made it — before it goes up.', 'Hearth & Herb ведёт Нелл Эшби — бывший ресторанный повар, которая теперь кормит семью из пяти человек. Каждый рецепт готовят трижды — один раз тот, кто делает его впервые, — прежде чем опубликовать.'), image: img(L, 'food', 687, ['Herbs on a kitchen windowsill', 'Зелень на кухонном подоконнике']) } }],
        ['cta', { variant: 'card', props: { heading: L('One recipe every Friday', 'Один рецепт каждую пятницу'), text: L('With a shopping list. Free; unsubscribe from any email.', 'Со списком покупок. Бесплатно; отписка — в любом письме.'), cta: link(L, ['Get recipes by email', 'Получать рецепты на почту'], '/newsletter') } }],
      ]),
      page('recipes', ['Recipes — Hearth & Herb Kitchen', 'Рецепты — Hearth & Herb Kitchen'], ['Search all Hearth & Herb recipes by dish or ingredient: weeknight dinners, vegetarian meals, soups and baking, each tested three times.', 'Поиск по всем рецептам Hearth & Herb: ужины в будни, вегетарианские блюда, супы и выпечка — каждый проверен трижды.'], [
        pageHero(L, ['Recipes', 'Рецепты'], ['All recipes', 'Все рецепты']),
        ['search', { variant: 'sidebar', props: { heading: L('Find a recipe', 'Найти рецепт'), collection: 'recipes', placeholder: L('Search recipes', 'Поиск рецептов'), emptyText: L('No recipe found — try one ingredient.', 'Рецепт не найден — попробуйте один ингредиент.') } }],
      ]),
      page('collections', ['Collections — Hearth & Herb Kitchen', 'Подборки — Hearth & Herb Kitchen'], ['Hearth & Herb recipe collections: weeknight dinners under 40 minutes, vegetarian dishes and weekend baking, with the newest recipes from each.', 'Подборки Hearth & Herb: ужины в будни до 40 минут, вегетарианские блюда и выпечка на выходные — с новыми рецептами каждой.'], [
        pageHero(L, ['Collections', 'Подборки'], ['Recipe collections', 'Подборки рецептов'], undefined, 'split'),
        ['news', { variant: 'cards', props: { heading: L('Newest in every collection', 'Новое в каждой подборке'), collection: 'recipes', limit: 0 } }],
      ]),
      page('newsletter', ['Newsletter — Hearth & Herb Kitchen', 'Рассылка — Hearth & Herb Kitchen'], ['Get one tested Hearth & Herb recipe by email every Friday, with a shopping list. Free, and you can unsubscribe from any email.', 'Получайте один проверенный рецепт Hearth & Herb каждую пятницу со списком покупок. Бесплатно, отписка — в любом письме.'], [
        pageHero(L, ['Newsletter', 'Рассылка'], ['One recipe every Friday', 'Один рецепт каждую пятницу']),
        ['contact', { variant: 'centered', props: { heading: L('Sign up', 'Подписаться'), intro: L('Your address goes to Nell’s mailing list by email; unsubscribe from any newsletter.', 'Адрес попадает в список рассылки Нелл; отписка — в любом письме.'), form: 'newsletter' } }],
      ]),
    ],
    collections: [list],
    forms: [formOf(L, 'newsletter', [field.name(L), field.email(L), field.select(L, 'diet', ['I mostly cook', 'В основном готовлю'], ['Everything', 'Vegetarian', 'Vegan'])], ['Get recipes by email', 'Получать рецепты на почту'], ['Thank you! Your first recipe arrives on Friday.', 'Спасибо! Первый рецепт придёт в пятницу.'])],
  };
};

export const X2_TEMPLATES: TemplateInfo[] = [
  { id: 'b2b-epc-contractor', category: 'b2b', name: { en: 'B2B · EPC contractor', ru: 'B2B · EPC-подрядчик' }, description: { en: 'Projects first, sectors, delivery phases and a pre-tender meeting request.', ru: 'Проекты на первом месте, отрасли, этапы поставки и заявка на встречу до тендера.' }, build: (o) => buildTemplate(epc, o) },
  { id: 'b2b-specialty-chemicals', category: 'b2b', name: { en: 'B2B · Chemicals distributor', ru: 'B2B · Дистрибьютор химии' }, description: { en: 'Product finder, industries, documents and a sample + TDS request.', ru: 'Поиск продукта, отрасли, документы и запрос образца с TDS.' }, build: (o) => buildTemplate(chemicals, o) },
  { id: 'b2b-equipment-rental', category: 'b2b', name: { en: 'B2B · Equipment hire', ru: 'B2B · Аренда техники' }, description: { en: 'Fleet with day rates, hire terms, depots and a hire quote request.', ru: 'Техника со ставками, условия аренды, депо и запрос расчёта.' }, build: (o) => buildTemplate(rental, o) },
  { id: 'saas-payroll-hr', category: 'saas', name: { en: 'SaaS · Payroll & HR', ru: 'SaaS · Зарплата и кадры' }, description: { en: 'Warm product site with a price calculator, testimonials and a demo-call request.', ru: 'Тёплый продуктовый сайт с калькулятором цены, отзывами и заявкой на демо-звонок.' }, build: (o) => buildTemplate(payroll, o) },
  { id: 'saas-cloud-security', category: 'saas', name: { en: 'SaaS · Cloud security', ru: 'SaaS · Безопасность облака' }, description: { en: 'Dark platform site: findings, deployment timeline, integrations and a risk assessment request.', ru: 'Тёмный сайт платформы: находки, этапы внедрения, интеграции и заявка на оценку рисков.' }, build: (o) => buildTemplate(security, o) },
  { id: 'saas-scheduling', category: 'saas', name: { en: 'SaaS · Online booking app', ru: 'SaaS · Сервис онлайн-записи' }, description: { en: 'Product screens, use cases, planned plans and an early-access request.', ru: 'Экраны продукта, сценарии, тарифы после запуска и заявка на ранний доступ.' }, build: (o) => buildTemplate(scheduling, o) },
  { id: 'shop-fashion-lookbook', category: 'ecommerce', name: { en: 'E-commerce · Fashion lookbook', ru: 'Интернет-магазин · Лукбук одежды' }, description: { en: 'Editorial lookbook, collection with prices and a request for a piece in your size.', ru: 'Редакционный лукбук, коллекция с ценами и заявка на вещь в вашем размере.' }, build: (o) => buildTemplate(fashion, o) },
  { id: 'shop-produce-box', category: 'ecommerce', name: { en: 'E-commerce · Veg box subscription', ru: 'Интернет-магазин · Подписка на овощи' }, description: { en: 'Box sizes with weekly prices, a box finder, this week’s contents and a first-box request.', ru: 'Наборы с ценой в неделю, подбор набора, состав недели и заявка на первый набор.' }, build: (o) => buildTemplate(produce, o) },
  { id: 'shop-ebike', category: 'ecommerce', name: { en: 'E-commerce · E-bike brand', ru: 'Интернет-магазин · Электровелосипеды' }, description: { en: 'Photo-first product site: specs, model comparison, service and a test-ride request.', ru: 'Продуктовый сайт с фото: характеристики, сравнение моделей, сервис и заявка на тест-райд.' }, build: (o) => buildTemplate(ebike, o) },
  { id: 'realestate-commercial-office', category: 'realestate', name: { en: 'Real estate · Offices to let', ru: 'Недвижимость · Офисы в аренду' }, description: { en: 'Available floors with areas and rents, building specification, location and a viewing request.', ru: 'Свободные этажи с площадью и ставкой, характеристики здания, расположение и запись на просмотр.' }, build: (o) => buildTemplate(office, o) },
  { id: 'realestate-holiday-cottages', category: 'realestate', name: { en: 'Real estate · Holiday cottages', ru: 'Недвижимость · Коттеджи для отдыха' }, description: { en: 'Cottages with nightly prices, guest book, the area and a free-dates enquiry.', ru: 'Коттеджи с ценой за ночь, гостевая книга, окрестности и запрос свободных дат.' }, build: (o) => buildTemplate(cottages, o) },
  { id: 'realestate-property-management', category: 'realestate', name: { en: 'Real estate · Property management', ru: 'Недвижимость · Управление арендой' }, description: { en: 'For landlords: rental valuation quiz, packages with fees, landlord guide and contacts.', ru: 'Для собственников: квиз оценки аренды, пакеты с комиссиями, гид собственника и контакты.' }, build: (o) => buildTemplate(management, o) },
  { id: 'agency-pr-comms', category: 'agency', name: { en: 'Agency · PR & communications', ru: 'Агентство · PR и коммуникации' }, description: { en: 'Insights first, editorial serif type, selected work, partners and a brief form.', ru: 'Аналитика на первом месте, редакционные засечки, кейсы, партнёры и форма задачи.' }, build: (o) => buildTemplate(pr, o) },
  { id: 'agency-video-production', category: 'agency', name: { en: 'Agency · Video production', ru: 'Агентство · Видеопродакшн' }, description: { en: 'Dark cinematic site: stills, production timeline, formats and a brief form.', ru: 'Тёмный «кинематографичный» сайт: кадры, этапы производства, форматы и бриф.' }, build: (o) => buildTemplate(video, o) },
  { id: 'agency-accounting', category: 'agency', name: { en: 'Services · Accounting firm', ru: 'Услуги · Бухгалтерская фирма' }, description: { en: 'Tax deadline calendar with filter, fixed-fee packages and a free consultation request.', ru: 'Календарь налоговых сроков с фильтром, пакеты с фиксированной ценой и заявка на консультацию.' }, build: (o) => buildTemplate(accounting, o) },
  { id: 'horeca-coffee-roastery', category: 'horeca', name: { en: 'HoReCa · Coffee roastery', ru: 'HoReCa · Обжарщик кофе' }, description: { en: 'Coffees with tasting notes, brew guides, wholesale tasting and a bag request.', ru: 'Кофе с нотами вкуса, гиды по завариванию, оптовая дегустация и заявка на пачку.' }, build: (o) => buildTemplate(roastery, o) },
  { id: 'horeca-wine-bar', category: 'horeca', name: { en: 'HoReCa · Wine bar', ru: 'HoReCa · Винный бар' }, description: { en: 'Dark wine bar site: events with filter, wines by the glass, private evenings and a table request.', ru: 'Тёмный сайт винного бара: события с фильтром, вина по бокалам, частные вечера и запрос столика.' }, build: (o) => buildTemplate(winebar, o) },
  { id: 'horeca-event-catering', category: 'horeca', name: { en: 'HoReCa · Event catering', ru: 'HoReCa · Кейтеринг' }, description: { en: 'Event formats, a budget estimate quiz, sample menus and a full quote request.', ru: 'Форматы мероприятий, квиз оценки бюджета, примеры меню и запрос полной сметы.' }, build: (o) => buildTemplate(catering, o) },
  { id: 'medical-veterinary', category: 'medical', name: { en: 'Medical · Veterinary practice', ru: 'Медицина · Ветклиника' }, description: { en: 'Emergency line up front, services, health plans, vets and an appointment request.', ru: 'Экстренная линия на виду, услуги, планы здоровья, врачи и заявка на приём.' }, build: (o) => buildTemplate(vets, o) },
  { id: 'medical-dermatology', category: 'medical', name: { en: 'Medical · Dermatology clinic', ru: 'Медицина · Дерматология' }, description: { en: 'Editorial clinic site: treatments with prices, patient journey and a consultation request.', ru: 'Редакционный сайт клиники: процедуры с ценами, путь пациента и запись на консультацию.' }, build: (o) => buildTemplate(dermatology, o) },
  { id: 'medical-diagnostics-lab', category: 'medical', name: { en: 'Medical · Diagnostics lab', ru: 'Медицина · Лаборатория' }, description: { en: 'Test search, check-up packages, collection points and a test request.', ru: 'Поиск анализов, пакеты чекапов, пункты забора и заявка на анализ.' }, build: (o) => buildTemplate(diagnostics, o) },
  { id: 'landing-lead-magnet', category: 'landing', name: { en: 'Landing · Free guide (lead magnet)', ru: 'Лендинг · Бесплатное руководство' }, description: { en: 'Book cover, what is inside, author, reader quotes and a short email form.', ru: 'Обложка, что внутри, автор, отзывы читателей и короткая форма e-mail.' }, build: (o) => buildTemplate(leadMagnet, o) },
  { id: 'landing-local-service', category: 'landing', name: { en: 'Landing · Emergency local service', ru: 'Лендинг · Срочный местный сервис' }, description: { en: 'Phone first, call-out prices, coverage area, reviews and a callback request.', ru: 'Телефон на первом месте, цены вызова, зона обслуживания, отзывы и обратный звонок.' }, build: (o) => buildTemplate(plumber, o) },
  { id: 'landing-volunteer-campaign', category: 'landing', name: { en: 'Landing · Volunteer campaign', ru: 'Лендинг · Волонтёрская кампания' }, description: { en: 'Mission, campaign figures, clean-up days with a place filter, partners and sign-up.', ru: 'Миссия, цифры кампании, дни уборки с фильтром по месту, партнёры и запись.' }, build: (o) => buildTemplate(volunteer, o) },
  { id: 'education-kids-stem', category: 'education', name: { en: 'Education · Kids’ STEM club', ru: 'Образование · Детский STEM-кружок' }, description: { en: 'For parents: age groups, timetable by venue, teachers and a free trial request.', ru: 'Для родителей: возрастные группы, расписание по площадкам, педагоги и пробное занятие.' }, build: (o) => buildTemplate(stem, o) },
  { id: 'education-driving-school', category: 'education', name: { en: 'Education · Driving school', ru: 'Образование · Автошкола' }, description: { en: 'Path to the test, lesson packages, hours estimate quiz and a first-lesson request.', ru: 'Путь к экзамену, пакеты уроков, квиз оценки часов и запись на первый урок.' }, build: (o) => buildTemplate(driving, o) },
  { id: 'education-craft-course', category: 'education', name: { en: 'Education · Online craft course', ru: 'Образование · Онлайн-курс ремесла' }, description: { en: 'One maker’s course: student work, programme, formats and a waitlist.', ru: 'Курс одного мастера: работы учеников, программа, форматы и лист ожидания.' }, build: (o) => buildTemplate(ceramics, o) },
  { id: 'media-podcast', category: 'media', name: { en: 'Media · Podcast', ru: 'Медиа · Подкаст' }, description: { en: 'Dark podcast site: episodes, hosts, where to listen, sponsorship and newsletter.', ru: 'Тёмный сайт подкаста: выпуски, ведущие, где слушать, спонсорство и рассылка.' }, build: (o) => buildTemplate(podcast, o) },
  { id: 'media-local-news', category: 'media', name: { en: 'Media · Local newspaper', ru: 'Медиа · Городская газета' }, description: { en: 'Dense news layout: top stories, sections, archive search, news tips and newsletter.', ru: 'Плотная новостная сетка: главное, рубрики, поиск по архиву, новости от читателей и рассылка.' }, build: (o) => buildTemplate(localNews, o) },
  { id: 'media-recipes', category: 'media', name: { en: 'Media · Recipe blog', ru: 'Медиа · Блог рецептов' }, description: { en: 'Recipe search, collections, latest recipes, the cook and a Friday newsletter.', ru: 'Поиск рецептов, подборки, новые рецепты, автор и пятничная рассылка.' }, build: (o) => buildTemplate(recipes, o) },
];

