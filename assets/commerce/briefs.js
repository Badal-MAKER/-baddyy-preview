import {photo as signal} from './photos/signal.js';
import {photo as pace} from './photos/pace.js';
import {photo as room} from './photos/room.js';
import {photo as dew} from './photos/dew.js';
import {photo as hearth} from './photos/hearth.js';
import {photo as supply} from './photos/supply.js';
import {photo as terrain} from './photos/terrain.js';

const group = (id,en,ru) => ({id,name:[en,ru]});
const product = (id,sku,category,name,summary,price,stock,extra={}) => ({
  id,sku,category,name,summary,price,stock,...extra,
});
const variant = (id,en,ru,extra=0,hex='',stock='') => ({id,name:[en,ru],extra,hex,stock});
const finishes = [variant('silver','Silver','Серебристый',0,'#ACAFB7'),variant('graphite','Graphite','Графит',40,'#474650',4)];
const sizes = [38,39,40,41,42,43,44,45].map(size => variant(String(size),String(size),String(size),0,'',size===45?0:''));
const apparelSizes = ['XS','S','M','L','XL'].map(size => variant(size.toLowerCase(),size,size,0,'',size==='xs'?0:''));
const woods = [variant('oak','Oak','Дуб',0,'#C38D51'),variant('white','Chalk','Мел',10,'#E9E2D4')];
const shades = [variant('petal','Petal','Лепесток',0,'#C05F73'),variant('fig','Fig','Инжир',0,'#A85C68'),
  variant('brick','Brick','Кирпичный',0,'#AD5941'),variant('mulberry','Mulberry','Шелковица',0,'#732444',3)];
const glazes = [variant('salt','Salt glaze','Соляная глазурь',0,'#D3BF9C'),variant('lilac','Lilac','Сирень',5,'#A68CA7'),
  variant('clay','Red clay','Красная глина',3,'#B36C50')];
const shoeColours = [variant('olive','Olive','Олива',0,'#636746'),variant('stone','Stone','Каменный',0,'#C8BA9E')];

export const stores = [
  {
    key:'signal',name:'SIGNAL FORM',photo:signal,alt:['Brushed aluminium headphone amplifier on a stone desk','Алюминиевый усилитель для наушников на каменной столешнице'],
    colours:['#10142B','#222847','#F3F5FF','#CACFF3','#1746ED','#A9B5FF','#FFFFFF'],
    heading:['Studio Amp S1','Усилитель Studio Amp S1'],
    intro:['Configure a compact headphone setup around the inputs and finish you need.','Соберите компактную систему для наушников с нужными входами и отделкой.'],
    feature:['Configure','Конфигуратор'],featurePath:'configure',
    categories:[group('amplifiers','Amplifiers','Усилители'),group('converters','DACs','ЦАП'),group('accessories','Accessories','Аксессуары')],
    products:[
      product('studio-amp','SF-S1','amplifiers',['Studio Amp S1','Studio Amp S1'],['USB-C input and 6.35 mm headphone output.','Вход USB-C и выход 6,35 мм для наушников.'],349,12,{variants:finishes,photo:true,tag:'usb-c'}),
      product('field-amp','SF-F2','amplifiers',['Field Amp F2','Field Amp F2'],['Compact analog amplifier with RCA input.','Компактный аналоговый усилитель с входом RCA.'],219,7,{variants:finishes,tag:'rca'}),
      product('core-dac','SF-D1','converters',['Core DAC D1','Core DAC D1'],['USB audio interface for a desktop amplifier.','Настольный интерфейс USB для подключения к усилителю.'],159,14,{variants:finishes,tag:'usb-c'}),
      product('desk-kit','SF-K1','accessories',['Desk kit','Настольный комплект'],['Adapter and shielded cable for Studio Amp S1 and Core DAC D1.','Переходник и экранированный кабель для Studio Amp S1 и Core DAC D1.'],45,9,{tag:'usb-c'}),
      product('rca-pair','SF-C2','accessories',['RCA cable pair','Пара кабелей RCA'],['Matched cables for the Field Amp F2 analog input.','Пара кабелей для аналогового входа Field Amp F2.'],28,11,{tag:'rca'}),
    ],
    guides:[
      ['compare','Compare models','Сравнение моделей','Compare signal inputs, physical size and suggested accessories before configuring a device.','Сравните входы, размеры и подходящие аксессуары перед выбором устройства.'],
      ['compatibility','Compatibility','Совместимость','Match the source output and amplifier input. The desk kit is for USB-C devices.','Сопоставьте выход источника и вход усилителя. Настольный комплект предназначен для USB-C.'],
    ],
  },
  {
    key:'pace',name:'PACE DISTRICT',photo:pace,alt:['Runner on a gravel coastline trail in a red wind jacket','Бегунья в красной ветровке на гравийной тропе у побережья'],
    colours:['#FFFDF9','#F0EDE8','#141313','#5D504D','#BA3026','#E7CBC5','#FFFFFF'],
    heading:['Run the ridge','Беги по хребту'],
    intro:['Pick the surface, weather and size before building a trail kit.','Выберите покрытие, погоду и размер, чтобы собрать экипировку для трейла.'],
    feature:['Find your kit','Подобрать экипировку'],featurePath:'kit',
    categories:[group('trail','Trail','Трейл'),group('road','Road','Шоссе'),group('race','Race','Забег')],
    products:[
      product('trail-wind-jacket','PD-J120','trail',['Trail Wind Jacket','Ветровка Trail'],['Packable shell for exposed ridgelines and gusty days.','Компактная ветровка для открытых хребтов и порывистого ветра.'],129,17,{variants:apparelSizes,tag:'wind',type:'apparel',photo:true}),
      product('trail-runner','PD-S240','trail',['Ridge Trail Runner','Кроссовки Ridge Trail'],['Gravel-ready outsole for loose terrain.','Подошва для гравия и рыхлых троп.'],149,15,{variants:sizes,tag:'dry',type:'shoes'}),
      product('rain-shell','PD-J320','trail',['Rain Shell','Куртка Rain Shell'],['Seam-sealed outer layer for a wet route.','Внешний слой с герметичными швами для мокрой трассы.'],169,8,{variants:apparelSizes,tag:'rain',type:'apparel'}),
      product('road-tempo','PD-S180','road',['Road Tempo','Кроссовки Road Tempo'],['Daily trainer designed for paved roads.','Кроссовки для ежедневного бега по асфальту.'],119,12,{variants:sizes,tag:'dry',type:'shoes'}),
      product('race-singlet','PD-V640','race',['Race Singlet','Майка Race'],['Lightweight race top with flat seams.','Лёгкая соревновательная майка с плоскими швами.'],55,20,{variants:apparelSizes,tag:'dry',type:'apparel'}),
      product('road-wind-vest','PD-V113','road',['Road Wind Vest','Жилет Road Wind'],['Layer for cool and windy road sessions.','Дополнительный слой для ветреных и прохладных пробежек по шоссе.'],79,10,{variants:apparelSizes,tag:'wind',type:'apparel'}),
    ],
    guides:[
      ['size-guide','Size guide','Таблица размеров','Measure your body or foot first. Choose clothing and shoe sizes separately for a kit.','Сначала снимите мерки или измерьте стопу. Размер одежды и обуви для комплекта выбираются отдельно.'],
      ['drops','Releases','Релизы','Use the availability form to request a notice for a specific product and size.','Оставьте запрос на уведомление о конкретном товаре и размере.'],
    ],
  },
  {
    key:'room',name:'ROOM GRID',photo:room,alt:['Modular plywood bench and shelf in a small entryway','Модульные полки и скамья из фанеры в небольшой прихожей'],
    colours:['#FFF8E7','#F3DF87','#322910','#665531','#6D4A14','#E5B968','#FFFFFF'],
    heading:['Design your entryway','Соберите свою прихожую'],
    intro:['Find furniture that fits your space, from a single module to a wall system.','Подберите мебель под размеры ниши — от отдельного модуля до системы хранения.'],
    feature:['Will it fit?','Поместится ли?'],featurePath:'planner',
    categories:[group('entryway','Entryway','Прихожая'),group('living','Living room','Гостиная'),group('storage','Storage','Хранение')],
    products:[
      product('wall-shelf-180','RG-W180','entryway',['Wall shelf 180','Настенная полка 180'],['Open shelving for a wide entryway.','Открытая полка для широкой прихожей.'],190,5,{width:180,depth:40,height:40,type:'wall',variants:woods,photo:true}),
      product('entry-bench-180','RG-B180','entryway',['Storage bench 180','Скамья с хранением 180'],['Bench with open cubby and closed storage.','Скамья с открытой секцией и закрытым хранением.'],260,4,{width:180,depth:40,height:44,type:'bench',variants:woods}),
      product('wall-shelf-120','RG-W120','entryway',['Wall shelf 120','Настенная полка 120'],['Compact shelf for a narrow entryway.','Компактная полка для узкой прихожей.'],145,8,{width:120,depth:35,height:38,type:'wall',variants:woods}),
      product('entry-bench-120','RG-B120','entryway',['Storage bench 120','Скамья с хранением 120'],['Narrow storage bench with a shallow footprint.','Узкая скамья для прихожей с небольшой глубиной.'],210,6,{width:120,depth:35,height:44,type:'bench',variants:woods}),
      product('low-console','RG-C145','living',['Low console 145','Низкая консоль 145'],['Low console for the living room.','Низкая консоль для гостиной.'],230,8,{width:145,depth:39,height:58,variants:woods}),
      product('box-module','RG-X60','storage',['Stack box 60','Модуль хранения 60'],['Stackable box for books and closed storage.','Модуль для книг и закрытого хранения.'],85,18,{width:60,depth:36,height:38,variants:woods}),
    ],
    guides:[
      ['measure','Measuring guide','Как снять размеры','Measure the narrowest width, usable depth and height, then check skirting boards and doors.','Измерьте минимальную ширину, доступную глубину и высоту. Проверьте плинтусы и открывание дверей.'],
      ['assembly','Assembly','Сборка','Review the installation instructions for the selected module and follow its wall anchoring requirements.','Изучите инструкцию выбранного модуля и требования к креплению к стене.'],
    ],
  },
  {
    key:'dew',name:'DEW INDEX',photo:dew,alt:['Cream blush and textured skin in daylight','Кремовые румяна и естественная фактура кожи при дневном свете'],
    colours:['#FFF5F0','#F9D4CF','#54223A','#745162','#6A1B44','#DCA0AB','#FFFFFF'],
    heading:['Cream Veil','Кремовые румяна Cream Veil'],
    intro:['Explore undertones and textures before choosing your shade.','Сравните подтоны и текстуры перед выбором оттенка.'],
    feature:['Shade studio','Студия оттенков'],featurePath:'shades',
    categories:[group('cheeks','Cheeks','Щёки'),group('lips','Lips','Губы'),group('sets','Sets','Наборы')],
    products:[
      product('cream-veil','DI-C24','cheeks',['Cream Veil','Кремовые румяна Cream Veil'],['Cream blush with a soft satin finish.','Кремовые румяна с мягким сатиновым финишем.'],24,12,{variants:shades,tag:'satin',photo:true}),
      product('tint-oil','DI-O20','lips',['Tint Oil','Масло-тинт'],['Sheer lip tint with a glossy finish.','Полупрозрачный тинт для губ с глянцевым финишем.'],20,14,{variants:shades.slice(0,3),tag:'gloss'}),
      product('shade-pair','DI-S39','sets',['Studio Duo','Дуэт Studio'],['Two travel-size products from the same colour family.','Два продукта в дорожном формате из одной цветовой гаммы.'],39,10,{variants:shades,tag:'satin'}),
      product('matte-balm','DI-B18','lips',['Soft Matte Balm','Матовый бальзам'],['Cream lip colour in a soft matte finish.','Кремовый цвет для губ с мягким матовым финишем.'],18,13,{variants:shades.slice(1),tag:'matte'}),
      product('testing-set','DI-T14','sets',['Shade Discovery','Пробники оттенков'],['A small sampler to try four shades before buying full size.','Набор пробников из четырёх оттенков.'],14,16,{tag:'sampler'}),
    ],
    guides:[
      ['undertones','Undertones','Подтоны','Compare the same shade under daylight and studio light. Screen colour can vary.','Сравните один оттенок в дневном и студийном свете. Цвет на экране может отличаться.'],
      ['ingredients','Ingredients','Составы','Use the ingredient list for the exact shade and formula revision before publication.','Публикуйте перечень ингредиентов для конкретного оттенка и версии формулы.'],
    ],
  },
  {
    key:'hearth',name:'HEARTHMARK',photo:hearth,alt:['Potter stamping a handmade stoneware mug','Мастер ставит штамп на кружку ручной работы'],
    colours:['#FFFCF8','#EBE5FA','#39244B','#624F70','#43266A','#CDB9EB','#FFFFFF'],
    heading:['Make it personal','Сделайте подарок личным'],
    intro:['Choose a piece from the studio and preview your own inscription.','Выберите изделие мастерской и примерьте свою надпись.'],
    feature:['Personalise a gift','Персонализировать подарок'],featurePath:'personalise',
    categories:[group('gifts','Gifts','Подарки'),group('tables','Tableware','Посуда'),group('ready','Ready to ship','Готово к отправке')],
    products:[
      product('hand-thrown-mug','HM-M42','gifts',['Hand-thrown mug','Кружка ручной работы'],['Stoneware cup with space for a short inscription.','Каменная керамика с местом для короткой надписи.'],42,8,{variants:glazes,tag:'birthday',days:6,photo:true}),
      product('small-vase','HM-V48','gifts',['Keepsake vase','Памятная ваза'],['Small vessel for a housewarming gift.','Небольшая ваза для подарка на новоселье.'],48,7,{variants:glazes,tag:'housewarming',days:8}),
      product('dinner-plate','HM-P35','tables',['Stoneware plate','Керамическая тарелка'],['Thrown plate with a hand-finished rim.','Тарелка с обработанным вручную краем.'],35,9,{variants:glazes,tag:'wedding',days:6}),
      product('espresso-cup','HM-E24','ready',['Espresso cup','Чашка для эспрессо'],['Small glazed cup available for dispatch.','Небольшая глазурованная чашка, готовая к отправке.'],24,6,{variants:glazes.slice(0,1),tag:'birthday',days:1}),
      product('serving-bowl','HM-B62','ready',['Serving bowl','Сервировочная миска'],['Wide footed bowl for everyday serving.','Широкая миска на ножке для сервировки.'],62,4,{variants:glazes.slice(1),tag:'housewarming',days:1}),
    ],
    guides:[
      ['studio','The studio','Мастерская','Each preview is approximate. Kiln and glaze variation are part of the process.','Предпросмотр приблизительный. Оттенок глазури и фактура меняются при обжиге.'],
      ['gift-guide','Gift guide','Подарочный гид','Leave time for making, firing and delivery. Check the declared finish and exact spelling.','Учтите время на изготовление, обжиг и доставку. Проверьте отделку и точное написание.'],
    ],
  },
  {
    key:'supply',name:'SUPPLY LOOP',photo:supply,alt:['Packing supplies and mailers on a working stockroom table','Коробки, упаковочная лента и этикетки на рабочем столе склада'],
    colours:['#F8FCFB','#DFF4EF','#102D32','#405C61','#6DE8CB','#073B3A','#102D32'],
    heading:['Restock your workspace','Пополните запасы'],
    intro:['Search by SKU, compare price per unit and refill a previous order.','Ищите по артикулу, сравнивайте цену за единицу и повторяйте заказ.'],
    feature:['Order again','Повторить заказ'],featurePath:'reorder',
    categories:[group('packaging','Packaging','Упаковка'),group('labels','Labels','Этикетки'),group('paper','Paper','Бумага')],
    products:[
      product('mailer-box','MB-106','packaging',['Mailer box','Почтовые коробки'],['Kraft mailer, 23 × 15 × 5 cm.','Картонные коробки, 23 × 15 × 5 см.'],17,58,{pack:25,photo:true}),
      product('label-roll','LR-403','labels',['Label roll','Рулон этикеток'],['Direct thermal, 500 labels per roll.','Термопечать, 500 этикеток в рулоне.'],12.5,23,{pack:1}),
      product('packing-tape','PT-200','packaging',['Packing tape','Упаковочная лента'],['Clear acrylic tape, 48 mm.','Прозрачная акриловая лента, 48 мм.'],23.4,25,{pack:6}),
      product('packing-paper','PP-181','paper',['Packing paper','Упаковочная бумага'],['Plain kraft sheets, 46 × 61 cm.','Листы крафт-бумаги, 46 × 61 см.'],33.5,19,{pack:50}),
      product('sheet-labels','SL-104','labels',['Sheet labels','Листовые этикетки'],['A4 laser printer labels.','Этикетки A4 для лазерной печати.'],21,0,{pack:100}),
      product('copy-paper','CP-500','paper',['Copy paper','Офисная бумага'],['A4 office paper, 80 g/m².','Офисная бумага A4, 80 г/м².'],8.9,19,{pack:500}),
    ],
    guides:[
      ['subscriptions','Scheduled orders','Заказы по графику','Choose a repeat interval when sending your order request. The shop confirms schedule and terms separately.','Выберите интервал в запросе. Магазин отдельно подтвердит график и условия.'],
      ['buying','Buying guide','Гид по закупкам','Unit price is calculated from the current pack price and the number of units in it.','Цена единицы рассчитывается из текущей цены упаковки и числа изделий в ней.'],
    ],
  },
  {
    key:'terrain',name:'LOW TERRAIN',photo:terrain,alt:['Olive knit walking shoes worn on stone steps in a city street','Трикотажные оливковые кроссовки на каменных ступенях городской улицы'],
    colours:['#F5F2E8','#E2D7BC','#24271B','#535542','#39492C','#A28356','#FFFFFF'],
    heading:['All day on foot','Весь день на ногах'],
    intro:['Everyday footwear with model-specific fit guidance.','Обувь на каждый день с рекомендациями по размеру для каждой модели.'],
    feature:['Find my fit','Подобрать размер'],featurePath:'fit',
    categories:[group('everyday','Everyday','На каждый день'),group('travel','Travel','Путешествия'),group('care','Care','Уход')],
    products:[
      product('loam-knit','LT-L41','everyday',['Loam Knit','Loam Knit'],['Olive knitted walking shoe with comfortable forefoot room.','Оливковые трикотажные кроссовки со свободой в передней части.'],110,10,{type:'shoes',variants:sizes,colours:shoeColours,fit:0,tag:'knit',photo:true}),
      product('field-knit','LT-F41','travel',['Field Knit','Field Knit'],['Travel shoe with a more secure heel.','Обувь для поездок с более плотной посадкой пятки.'],125,12,{type:'shoes',variants:sizes,colours:shoeColours,fit:4,tag:'knit'}),
      product('hearth-knit','LT-H41','everyday',['Hearth Knit','Hearth Knit'],['Light cushioned shoe in natural stone.','Лёгкие кроссовки с амортизацией в каменном цвете.'],105,9,{type:'shoes',variants:sizes,colours:shoeColours,fit:-3,tag:'knit'}),
      product('weekender','LT-W41','travel',['Weekender','Weekender'],['Canvas travel shoe with a flexible sole.','Текстильные кроссовки для путешествий с гибкой подошвой.'],92,11,{type:'shoes',variants:sizes,colours:shoeColours,fit:1,tag:'canvas'}),
      product('care-kit','LT-C20','care',['Care kit','Набор для ухода'],['Soft brush and washable cloth for textile shoes.','Мягкая щётка и моющаяся салфетка для текстильной обуви.'],18,12,{tag:'accessory'}),
    ],
    guides:[
      ['size-guide','Fit guide','Гид по посадке','Measure both feet in millimetres. Use the larger measurement and check the model’s fit note.','Измерьте обе стопы в миллиметрах, используйте большее значение и сверьтесь с рекомендацией для модели.'],
      ['materials','Materials and care','Материалы и уход','See the exact textile and care details for the pair you choose.','Уточните материал и правила ухода в карточке выбранной пары.'],
    ],
  },
];
