type Copy = readonly [string, string];
type PageSpec = readonly [slug: string, title: Copy, description: Copy, view: string, item?: string];
type Entry = {
  id: string; title: Copy; summary: Copy; image?: number; category?: string; price?: number;
  width?: number; depth?: number; sides?: number; contents?: Copy; minimumArea?: number;
  lead?: number; footprint?: string; options?: string;
};
type TemplateSpec = {
  name: string; energy: boolean; nav: [string, string, string][]; pages: PageSpec[];
  entries: Record<string, Entry[]>; primary: Copy;
};

const accountPages: PageSpec[] = [
  ['confirmation', ['Request received', 'Заявка получена'], ['After submitting a request, review the status and demo message.', 'После отправки заявки проверьте статус и демонстрационное уведомление.'], 'confirmation'],
  ['account', ['Project workspace', 'Кабинет проектов'], ['From the footer, open the demo projects saved in this browser.', 'Из нижнего меню откройте демо-проекты, сохранённые в браузере.'], 'history'],
  ['history', ['Request history', 'История заявок'], ['From the workspace, review submitted requests and reuse a project.', 'Из кабинета просмотрите отправленные заявки и используйте проект повторно.'], 'history'],
  ['help', ['Help and FAQ', 'Помощь и частые вопросы'], ['From the footer, find answers about input data and demo requests.', 'Из нижнего меню найдите ответы о данных и демонстрационных заявках.'], 'help'],
  ['contact', ['Get in touch', 'Контакты'], ['From the footer, choose a project request or get help preparing one.', 'Из нижнего меню откройте форму проекта или помощь по её заполнению.'], 'contact'],
];

const fieldEntries: TemplateSpec['entries'] = {
  systems: [
    {id:'linear-18',title:['6 × 3 m','6 × 3 м'],summary:['A linear stand with a product wall and compact meeting space.','Линейный стенд с витриной и компактной переговорной зоной.'],image:1,category:'linear',width:6,depth:3,sides:1,price:5800,lead:18,contents:['Product wall, counter, two stools and basic lighting.','Витрина, стойка, два стула и базовый свет.']},
    {id:'corner-36',title:['6 × 6 m','6 × 6 м'],summary:['A corner stand with open circulation and a meeting area.','Угловой стенд со свободным проходом и зоной переговоров.'],image:2,category:'corner',width:6,depth:6,sides:2,price:9800,lead:24,contents:['Modular frame, backlit graphics, display counter and meeting table.','Модульный каркас, графика с подсветкой, витрина и переговорный стол.']},
    {id:'island-72',title:['12 × 6 m','12 × 6 м'],summary:['An island format for demonstrations and customer meetings.','Островной формат для демонстраций и встреч с заказчиками.'],image:3,category:'island',width:12,depth:6,sides:4,price:16900,lead:32,contents:['Island frame, two product zones, storage and LED lighting.','Островной каркас, две продуктовые зоны, склад и светодиодное освещение.']},
  ],
  services: [
    {id:'design',title:['Design and zoning','Дизайн и зонирование'],summary:['Layout, visitor flow and adaptation to the brand brief.','Планировка, движение посетителей и адаптация фирменного стиля.'],price:1250},
    {id:'furniture',title:['Meeting furniture','Мебель для переговоров'],summary:['Table and seating for a dedicated meeting area.','Стол и кресла для отдельной переговорной.'],minimumArea:24,price:650},
    {id:'lighting',title:['Feature lighting','Световое оформление'],summary:['Accent lighting for products and graphics.','Акцентная подсветка продукта и графики.'],price:780},
    {id:'print',title:['Graphic production','Печать графики'],summary:['Production of graphics after artwork approval.','Производство графики после согласования макетов.'],price:920},
    {id:'delivery',title:['Delivery','Доставка'],summary:['Consolidated transport to the exhibition venue.','Доставка конструкции и комплектующих на выставку.'],price:850},
    {id:'installation',title:['Installation and strike','Монтаж и демонтаж'],summary:['On-site installation, coordination and post-show teardown.','Сборка на площадке, координация и демонтаж после выставки.'],price:1350},
  ],
  cases: [
    {id:'design-forum',title:['Design Forum','Дизайн-форум'],summary:['A corner stand with two entrances, a materials library and private conversations.','Угловой стенд с двумя входами, библиотекой материалов и зоной переговоров.'],image:2,footprint:'corner-36',options:'design,furniture,print,installation'},
    {id:'mobility-expo',title:['Mobility Expo','Выставка транспорта'],summary:['A modular island with a demonstration zone and a flexible meeting area.','Модульный остров с зоной демонстрации и гибким переговорным пространством.'],image:3,footprint:'island-72',options:'design,lighting,delivery,installation'},
  ],
};

const gridEntries: TemplateSpec['entries'] = {
  systems: [
    {id:'solar',title:['Commercial solar','Коммерческая солнечная генерация'],summary:['Evaluate rooftop generation and direct on-site consumption.','Оцените выработку на крыше и прямое потребление на объекте.'],image:0},
    {id:'storage',title:['Battery storage','Накопители энергии'],summary:['Compare the additional value of shifting surplus generation into later hours.','Сравните эффект от переноса избытка генерации на другие часы.'],image:1},
  ],
  sectors: [
    {id:'warehouse',title:['Warehouses and logistics','Склады и логистика'],summary:['Model distribution centres with loading, refrigeration and daytime activity.','Оцените распределительные центры с погрузкой, охлаждением и дневной нагрузкой.'],image:0},
    {id:'factory',title:['Industry and manufacturing','Производства'],summary:['Compare facilities that operate across multiple shifts.','Сравните промышленные объекты, работающие в несколько смен.'],image:3},
    {id:'retail',title:['Retail portfolios','Торговые сети'],summary:['Compare consumption and generation potential by location.','Сравните потребление и потенциал генерации по площадкам.'],image:2},
  ],
  cases: [
    {id:'distribution-hub',title:['Distribution hub','Распределительный центр'],summary:['Illustrative study of rooftop solar with adjustable storage and daytime use.','Демонстрационное сравнение генерации на крыше, накопителя и дневного потребления.'],image:0,category:'warehouse'},
    {id:'retail-network',title:['Retail network','Розничная сеть'],summary:['Illustrative multi-site comparison for a retail operator.','Демонстрационное сравнение нескольких объектов розничной сети.'],image:2,category:'retail'},
  ],
};

const detail = (prefix: string, view: string, entries: Entry[]): PageSpec[] =>
  entries.map(item => [prefix + '-' + item.id, item.title, item.summary, view, item.id]);

export const specs: Record<string, TemplateSpec> = {
  'fieldstand-exhibits': {
    name:'FIELDSTAND EXHIBITS', energy:false, primary:['Build a stand brief','Собрать бриф'],
    nav:[['/systems','Stand systems','Конструкции'],['/projects','Projects','Проекты'],['/services-installation','Installation','Монтаж']],
    entries:fieldEntries,
    pages:[
      ['', ['Build for the show','Создайте стенд для выставки'], ['Modular exhibits for brands, from design and graphic production to installation and strike.','Модульные стенды для брендов: проектирование, печать, монтаж и демонтаж.'],'home'],
      ['systems',['Stand footprints','Форматы стендов'],['From the menu, filter stands by area and number of open sides.','Из меню откройте каталог и отберите стенды по площади и открытым сторонам.'],'systems'],
      ['projects',['Exhibition projects','Выставочные проекты'],['Explore worked examples and adapt one to a new venue.','Из галереи откройте проект и адаптируйте его под новую площадку.'],'cases'],
      ['services',['Exhibition services','Услуги для выставок'],['Compare what can be added to the stand brief.','Посмотрите услуги, которые можно добавить в бриф.'],'services'],
      ['brief',['Build a stand brief','Соберите бриф стенда'],['From a stand or a project, enter the venue, footprint and services.','Из карточки стенда или проекта укажите площадку, размеры и услуги.'],'brief'],
      ['estimate',['Preliminary estimate','Предварительная смета'],['From the brief, review costs, timing and compatibility before you send a request.','Из брифа проверьте стоимость, сроки и комплектацию перед отправкой.'],'estimate'],
      ['request',['Request a project quote','Запросите смету проекта'],['From the estimate, send a simulated project request as a guest.','Из сметы отправьте демонстрационную заявку без регистрации.'],'request'],
      ...detail('systems','system',fieldEntries.systems!),
      ...detail('projects','case',fieldEntries.cases!),
      ...detail('services','service',fieldEntries.services!),
      ...accountPages,
    ],
  },
  'gridform-energy': {
    name:'GRIDFORM ENERGY', energy:true, primary:['Calculate site savings','Рассчитать сценарий'],
    nav:[['/solutions','Solutions','Решения'],['/industries','Industries','Отрасли'],['/projects','Projects','Кейсы'],['/calculator','Calculator','Калькулятор']],
    entries:gridEntries,
    pages:[
      ['', ['Power every site','Энергия для каждого объекта'],['Compare rooftop solar and battery storage scenarios for one commercial site or a whole portfolio.','Сравните солнечную генерацию и накопители для одного коммерческого объекта или целой сети.'],'home'],
      ['solutions',['Energy solutions','Энергетические решения'],['From Solutions, explore solar generation and storage.','Из раздела решений откройте солнечную генерацию и накопители.'],'systems'],
      ['industries',['Solutions by industry','Решения по отраслям'],['Choose a portfolio type to preload illustrative calculator inputs.','Выберите отрасль, чтобы заполнить калькулятор демонстрационными параметрами.'],'sectors'],
      ['projects',['Commercial energy projects','Энергетические проекты'],['Review the assumptions behind illustrative commercial projects.','Посмотрите допущения демонстрационных коммерческих проектов.'],'cases'],
      ['calculator',['Model the business case','Смоделируйте сценарий'],['From the home page or an industry example, add sites and change their inputs.','С главной или отраслевой страницы добавьте объекты и задайте исходные данные.'],'calculator'],
      ['comparison',['Compare scenarios','Сравните сценарии'],['From the calculator, compare the baseline, solar and solar with storage.','Из калькулятора сравните базовый вариант, генерацию и генерацию с накопителем.'],'comparison'],
      ['portfolio',['Prioritise your sites','Выберите первый объект'],['From the comparison, prioritise sites and save the scenario summary.','Из сравнения выберите приоритетный объект и сохраните сводку.'],'portfolio'],
      ['assessment',['Request a site assessment','Запросите обследование'],['Send an illustrative request with the inputs you entered, even if the estimate is incomplete.','Отправьте демонстрационную заявку с введёнными данными, даже если расчёт ещё неполный.'],'request'],
      ...detail('solutions','system',gridEntries.systems!),
      ...detail('industries','sector',gridEntries.sectors!),
      ...detail('projects','case',gridEntries.cases!),
      ...accountPages,
    ],
  },
};
