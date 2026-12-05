type Pair = readonly [string, string];
type Property = {
  id: string; title: Pair; summary: Pair; photo: number; zone: string;
  price: number; area: number; type: string; rooms?: number; desk?: boolean; laundry?: boolean; pets?: boolean;
  minimum?: number; fees?: number; deposit?: number; blocked?: string;
  height?: number; docks?: number; power?: number; access?: boolean; available?: number;
};
type Location = {id:string; title:Pair; summary:Pair; photo:number; parent?:string};
type Page = readonly [slug:string, view:string, title:Pair, description:Pair, item?:string];

export const homes: Property[] = [
  {id:'clinton-hill',title:['Clinton Hill Apartment','Квартира в Клинтон-Хилл'],summary:['Two quiet bedrooms, a full kitchen and a generous dining table on a tree-lined block.','Две тихие спальни, оборудованная кухня и большой обеденный стол на улице с деревьями.'],photo:1,zone:'clinton-hill',type:'flat',price:4950,area:83,rooms:2,desk:true,laundry:true,pets:false,minimum:28,fees:250,deposit:1200,blocked:'108:114'},
  {id:'fort-greene',title:['Fort Greene Loft','Лофт в Форт-Грин'],summary:['South-facing loft with a separate desk, in-unit laundry and a sunny reading corner.','Светлый лофт с отдельным рабочим местом, стиральной машиной и уголком для чтения.'],photo:2,zone:'fort-greene',type:'loft',price:4200,area:67,rooms:1,desk:true,laundry:true,pets:true,minimum:28,fees:360,deposit:1500,blocked:'7:12,83:91'},
  {id:'long-island',title:['Court Square Studio','Студия на Корт-Сквер'],summary:['A compact furnished studio with excellent daylight and a two-seat dining nook.','Компактная меблированная студия с хорошим естественным светом и столом на двоих.'],photo:3,zone:'long-island',type:'studio',price:3450,area:43,rooms:0,desk:false,laundry:false,pets:true,minimum:21,fees:225,deposit:950,blocked:'30:35'},
];
export const depots: Property[] = [
  {id:'depot-07',title:['Depot 07','Депо 07'],summary:['A cross-dock warehouse with a dedicated truck yard and separate building entrance.','Склад для кросс-докинга с грузовым двором и отдельным входом в здание.'],photo:1,zone:'north-district',type:'warehouse',price:12.4,area:6100,height:11,docks:12,access:true,available:15},
  {id:'depot-12',title:['Depot 12','Депо 12'],summary:['A distribution unit with a deep loading apron and flexible storage bays.','Распределительный блок с просторной зоной разгрузки и гибким складским делением.'],photo:2,zone:'north-district',type:'warehouse',price:10.8,area:3900,height:9,docks:6,power:250,access:true,available:40},
  {id:'workshop-east',title:['East Works','Восточный цех'],summary:['A light-industrial unit with a simple production floor and a compact service yard.','Производственный блок с простой планировкой цеха и компактным хозяйственным двором.'],photo:0,zone:'east-district',type:'industrial',price:14.2,area:2500,height:7.5,docks:3,power:475,access:false,available:18},
];
const homeLocations: Location[] = [
  {id:'brooklyn',title:['Brooklyn','Бруклин'],summary:['Tree-lined blocks, parks and neighborhood cafés.','Улицы с деревьями, парки и небольшие районные кафе.'],photo:0},
  {id:'queens',title:['Queens','Куинс'],summary:['Waterfront paths and everyday conveniences near Court Square.','Прогулочные маршруты у воды и всё необходимое рядом с Корт-Сквер.'],photo:3},
  {id:'clinton-hill',parent:'brooklyn',title:['Clinton Hill','Клинтон-Хилл'],summary:['Find settled residential blocks and quiet furnished homes.','Спокойные жилые кварталы и меблированные квартиры.'],photo:1},
  {id:'fort-greene',parent:'brooklyn',title:['Fort Greene','Форт-Грин'],summary:['A neighborhood organized around its park and local businesses.','Район вокруг парка с местными магазинами и кафе.'],photo:2},
  {id:'long-island',parent:'queens',title:['Long Island City','Лонг-Айленд-Сити'],summary:['A compact base for a longer stay near Queens transit.','Удобная отправная точка для длительного проживания в Куинсе.'],photo:3},
];
const dockLocations: Location[] = [
  {id:'north-district',title:['North Logistics District','Северный логистический район'],summary:['Distribution depots near the regional freight interchange.','Распределительные склады рядом с региональной транспортной развязкой.'],photo:1},
  {id:'east-district',title:['East Industrial District','Восточный промышленный район'],summary:['Flexible light industrial units around the eastern service road.','Гибкие производственные блоки вдоль восточного проезда.'],photo:2},
];
const uses: Location[] = [
  {id:'distribution',title:['Regional distribution','Региональная дистрибуция'],summary:['Start with deep floors and multiple loading docks.','Начните с большой площади и нескольких погрузочных ворот.'],photo:1},
  {id:'manufacturing',title:['Light manufacturing','Лёгкое производство'],summary:['Screen declared power and clear height before discussing equipment.','Сверьте заявленную мощность и чистую высоту перед обсуждением оборудования.'],photo:2},
  {id:'urban',title:['Urban logistics','Городская логистика'],summary:['Compare smaller units by yard access and loading capacity.','Сравните компактные площадки по подъезду и числу ворот.'],photo:0},
];
export const labels: Record<string,Pair> = {
  city:['City','Город'], zone:['District','Район'], start:['Arrival','Въезд'], end:['Departure','Выезд'],
  budget:['Total budget, USD','Бюджет за период, USD'], rooms:['Bedrooms','Спальни'], desk:['Workspace','Рабочее место'],
  laundry:['Washer','Стиральная машина'], pets:['Pets allowed','Можно с питомцами'], minimum:['Maximum minimum stay, nights','Минимальный срок не более, ночей'],
  area:['Minimum area','Минимальная площадь'], maxArea:['Maximum area','Максимальная площадь'], height:['Clear height','Чистая высота'],
  docks:['Loading docks','Погрузочные ворота'], power:['Declared power, kW','Заявленная мощность, кВт'],
  available:['Move-in by','Дата въезда не позднее'], access:['Truck access','Подъезд грузовиков'],
  price:['Maximum asking rate, USD/m²/mo','Ставка не выше, USD/м²/мес.'], type:['Property type','Тип объекта'],
  name:['Name','Имя'], company:['Company','Компания'], email:['Email','Электронная почта'],
  notes:['Notes','Комментарий'], slot:['Viewing slot','Время осмотра'],
};
export function propertySpec(dock:boolean) {
  const rows = dock ? depots : homes;
  const locations = dock ? dockLocations : homeLocations;
  const scenarios = dock ? uses : [];
  const name = dock ? 'DOCKLINE' : 'COMMON HOURS';
  const list = dock ? 'properties' : 'homes';
  const feature = dock ? 'site-fit' : 'dates';
  const account = dock ? 'viewings' : 'requests';
  const nav: [string,string,string][] = dock
    ? [['/properties','Properties','Объекты'],['/site-fit','Site fit','Проверка требований'],['/compare','Compare','Сравнение'],['/contact','Contact','Контакты']]
    : [['/homes','Homes','Квартиры'],['/dates','Dates','Даты'],['/how-it-works','How it works','Как это работает'],['/saved','Saved','Избранное']];
  const pages: Page[] = [
    ['', 'home', dock ? ['Space that works.','Площадка под ваши задачи'] : ['Move in for a while.','Поживите здесь месяц или дольше'],
      dock ? ['Compare warehouses and light industrial space against your operating requirements.','Сравните склады и производственные площадки по требованиям вашего бизнеса.'] : ['Furnished apartments for month-long stays and relocation.','Меблированные квартиры для длительных поездок и переезда.']],
    [list,'list',dock ? ['Available properties','Коммерческие объекты'] : ['Find a furnished home','Найдите меблированную квартиру'],
      dock ? ['Filter property data, compare specifications and choose what to inspect.','Отфильтруйте площадки, сравните параметры и выберите объект для осмотра.'] : ['Search by city and dates. See availability and the estimate for your whole stay.','Ищите по городу и датам. Смотрите доступность и расчёт за весь период.']],
    [feature,'feature',dock ? ['Check your site fit','Проверьте требования к площадке'] : ['Choose your dates','Выберите даты проживания'],
      dock ? ['Set required and preferred criteria before comparing sites.','Задайте обязательные и желательные критерии перед сравнением.'] : ['Find a continuous stay and check the required minimum number of nights.','Подберите непрерывный период и проверьте минимальный срок проживания.']],
    ['compare','compare',['Compare properties','Сравнение объектов'],['Compare up to three saved choices using the same inputs.','Сравните до трёх объектов с одинаковыми исходными параметрами.']],
    ['saved','saved',['Saved properties','Избранные объекты'],['Your shortlist stays in this browser.','Подборка сохраняется в этом браузере.']],
    [dock?'locations':'cities','locations',dock ? ['Logistics districts','Складские кластеры'] : ['Cities and neighborhoods','Города и районы'],
      ['Explore each location and see the properties available there.','Изучите локации и посмотрите объекты в каждой из них.']],
    ['request','request',dock?['Request a site tour','Запросить осмотр']:['Request these dates','Запросить эти даты'],
      ['Review the selection and leave contact details for this demonstration.','Проверьте выбранные параметры и оставьте демо-контакты.']],
    ['confirmation','confirmation',['Request received','Заявка отправлена'],['Keep the reference to follow the demo request.','Сохраните номер, чтобы следить за демо-заявкой.']],
    [account,'account',dock?['My viewings','Мои осмотры']:['My requests','Мои заявки'],['Review status updates and request history.','Просмотрите изменения статуса и историю заявок.']],
    ['help','help',['Help and FAQ','Помощь и FAQ'],['Find answers about the demo and your request.','Ответы на вопросы о демо и заявках.']],
    ['contact','contact',['Contact','Контакты'],dock?['Collect your technical questions for the broker.','Соберите технические вопросы для брокера.']:['Get help with a furnished stay or an existing request.','Получите помощь по проживанию или существующей заявке.']],
    ...(dock?[
      ['use-cases','uses',['Use cases','Отраслевые сценарии'],['Start with an editable example for your operation.','Начните с редактируемого примера для вашего процесса.']],
    ] as Page[]:[
      ['how-it-works','guide',['How it works','Как это работает'],['Choose your period, review the estimate, then ask the owner to confirm.','Выберите период, сверьте расчёт и отправьте запрос владельцу.']],
      ['terms','terms',['Stay terms','Условия проживания'],['See sample minimum stays, deposits and date changes.','Примеры минимального срока, депозита и изменений дат.']],
      ['cost','cost',['Your stay estimate','Стоимость проживания'],['Review rent, mandatory fees and refundable deposit for your dates.','Проверьте аренду, обязательные сборы и возвратный депозит за выбранный период.']],
    ] as Page[]),
    ...rows.map((item):Page=>[item.id,'detail',item.title,item.summary,item.id]),
    ...locations.map((item):Page=>['area-'+item.id,'location',item.title,item.summary,item.id]),
    ...scenarios.map((item):Page=>[item.id,'use',item.title,item.summary,item.id]),
    ...(dock?rows.map((item):Page=>[item.id+'-plan','plan',[item.title[0]+' · Site plan',item.title[1]+' · Схема'],
      ['Illustrative layout and access points for this property.','Иллюстративная схема и места доступа на площадку.'],item.id]):[]),
  ];
  return {name,rows,locations,scenarios,nav,pages,list,feature,account};
}
