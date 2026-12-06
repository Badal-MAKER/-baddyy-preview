import { makeCrumbRenderer } from './render.js';
import browserSource from './browser.js?raw';
import { css } from './styles.js';
import { photos } from './photos.js';

const id = 'crumb-field';
const photoPath = key => '/assets/img/crumb-' + key + '.webp';
const routes = [
  ['menu','Menu','Меню','Browse the local bakery menu.','Посмотрите меню выбранного кафе.'],
  ['locations','Cafés','Кафе','Find your neighbourhood bakery.','Найдите ближайшую пекарню.'],
  ['pickup','Pickup & delivery','Самовывоз и доставка','Choose a café, fulfilment method and time.','Выберите кафе, способ получения и время.'],
  ['lunch','Build your lunch','Соберите обед','Pair two dishes with a side.','Выберите два блюда и гарнир.'],
  ['bag','Your bag','Корзина','Review and update your order.','Проверьте состав заказа.'],
  ['checkout','Guest checkout','Гостевое оформление','Enter your contact details and send the order.','Введите контакты и отправьте заказ.'],
  ['confirmation','Order confirmation','Подтверждение заказа','Find your order number and pickup details.','Узнайте номер заказа и условия получения.'],
  ['status','Order status','Статус заказа','What happens after you send your order.','Что происходит после отправки заказа.'],
  ['catering','Catering','Кейтеринг','Plan a bakery spread for your guests.','Соберите угощение для гостей.'],
  ['catering-confirmation','Catering request','Заявка на кейтеринг','Review your selected spread and the estimated price.','Проверьте выбранный набор и предварительный расчёт.'],
  ['rewards','Field Rewards','Бонусы Field','How our rewards programme works.','Как устроена наша программа лояльности.'],
  ['account','Orders & favourites','Заказы и избранное','Your orders, favourites and the Bakery Pass.','Ваши заказы, избранное и абонемент Bakery Pass.'],
  ['history','Order history','История заказов','See orders placed on this device.','Посмотрите заказы, оформленные на этом устройстве.'],
  ['favorites','Favourites','Избранное','Return to your saved dishes.','Вернитесь к сохранённым блюдам.'],
  ['gifts','Gift cards','Подарочные карты','Order a digital gift card for someone special.','Закажите цифровую подарочную карту в подарок.'],
  ['help','Help & FAQ','Помощь и вопросы','Get help with ordering, allergens and fulfilment.','Узнайте об оформлении, аллергенах и получении заказа.'],
  ['contact','Contact','Контакты','Find café addresses and support.','Найдите адреса кафе и связь с поддержкой.'],
];
const categories = [
  ['sandwiches','Sandwiches','Сэндвичи','Oven-baked bread and generous fillings.','Хлеб из печи и щедрые начинки.','hero'],
  ['soups','Soups','Супы','Seasonal soups from our kitchen.','Сезонные супы из нашей кухни.','soup'],
  ['bakery','Bakery & sweets','Выпечка и десерты','Flaky pastries baked every morning.','Слоёная выпечка каждое утро.','bakery'],
  ['drinks','Drinks','Напитки','Espresso and milk, served hot or iced.','Эспрессо и молоко, горячие или со льдом.','drink'],
];
const dishes = [
  ['garden-chicken','Garden Chicken Ciabatta','Чиабатта с курицей и рукколой','Roast chicken, arugula, tomatoes and lemon dressing.','Печёная курица, руккола, томаты и лимонная заправка.', 'sandwiches',9.5,'hero','market','Wheat, eggs','Пшеница, яйца'],
  ['roasted-pepper','Roasted Pepper Ciabatta','Чиабатта с печёным перцем','Sweet peppers, white bean spread and arugula.','Сладкий перец, паста из белой фасоли и руккола.', 'sandwiches',8.75,'pepper','','Wheat','Пшеница'],
  ['tomato-soup','Tomato & Oregano Soup','Томатный суп с орегано','Slow-roasted tomatoes, oregano and toasted bread.','Запечённые томаты, орегано и гренки.', 'soups',5.95,'soup','','Wheat','Пшеница'],
  ['almond-pastry','Almond Morning Croissant','Миндальный круассан','Butter pastry filled with almond cream.','Слоёное тесто на сливочном масле с миндальным кремом.', 'bakery',3.95,'bakery','','Wheat, milk, eggs, almonds','Пшеница, молоко, яйца, миндаль'],
  ['oat-latte','Maple Oat Latte','Овсяный латте с клёном','Espresso, oat drink and a hint of maple.','Эспрессо, овсяный напиток и немного кленового сиропа.', 'drinks',4.75,'drink','','Oats','Овёс'],
];
const cafes = [
  ['market','Market Street','Маркет-стрит','24 Market Street','Маркет-стрит, 24','08:00–18:00','08:00–18:00','11:30,12:00,12:30,13:00,14:00',true,0],
  ['riverside','Riverside','Риверсайд','8 Riverside Walk','Риверсайд-уок, 8','09:00–17:00','09:00–17:00','11:45,12:00,13:15,14:00',true,0.5],
  ['orchard','Orchard Lane','Орчард-лейн','16 Orchard Lane','Орчард-лейн, 16','Closed today','Сегодня закрыто','',false,0],
];
export const crumbPageCount = 1+routes.length+categories.length+dishes.length+cafes.length;

const field = (key,en,ru,type='text',localized=false) => ({key,label:{en,ru},type,localized});
const title = field('title','Name','Название','text',true);
const summary = field('summary','Description','Описание','richtext',true);

export function crumbDraft(L) {
  const sizes={drink:[409,302],cafe:[1672,468],catering:[1672,469],pepper:[1536,510],board:[1536,508],'market-cafe':[1440,480],'orchard-cafe':[1440,480]};
  const photo = (key,en,ru) => {
    const [width,height]=sizes[key]||[887,443];
    return {src:photoPath(key),alt:L(en,ru),width,height};
  };
  const collection = (key,en,ru,fields,items) => ({
    id:'crumb-'+key, kind:'generic', label:L(en,ru), fields,
    items:items.map(([slug,data])=>({id:slug,slug,draft:false,data})),
  });
  const primaryActions={
    dish:['Add to bag','В корзину'],lunch:['Add to bag','В корзину'],cafe:['Order here','Заказать здесь'],
    pickup:['Save and continue to menu','Сохранить и открыть меню'],bag:['Guest checkout','Гостевое оформление'],
    checkout:['Pay in demo','Оплатить в демо'],confirmation:['Track order','Следить за заказом'],
    catering:['Send demo request','Отправить демо-заявку'],rewards:['Open your account','Открыть аккаунт'],
    gifts:['Create demo gift card','Создать демо-карту'],
  };
  const page = (slug,en,ru,desc,descRu,view=slug,key) => ({
    slug,title:[en,ru],description:[desc,descRu],
    sections:[['hero',{variant:id,props:{
      crumbView:view,crumbItem:key,heading:L(en,ru),subheading:L(desc,descRu),
      ...(primaryActions[view]?{crumbCTA:L(...primaryActions[view])}:{}),
      ...(['locations','catering','lunch','rewards','gifts'].includes(view)?{
        image:photo({locations:'cafe',catering:'catering',lunch:'pair',rewards:'bakery',gifts:'drink'}[view],en,ru),
      }:{}),
      ...(view==='home'?{
        image:photo('hero','Ciabatta on a ceramic plate','Чиабатта на керамической тарелке'),
        crumbLunch:photo('pair','Sandwich and soup','Сэндвич и суп'),
        crumbCTA:L('Order pickup','Заказать самовывоз'),
        crumbLunchTitle:L('Create your perfect pair.','Соберите свой обед.'),
        crumbLunchCopy:L('Choose a half sandwich, a cup of soup and a side.','Выберите половину сэндвича, суп и гарнир.'),
      }:{}),
    }}]],
  });
  const home = page('','Good food, close to home.','Вкусно. И рядом с домом.',
    'Craft sandwiches, seasonal soups and fresh bakes from our bakery café.',
    'Сэндвичи на свежем хлебе, сезонные супы и выпечка из нашей пекарни.','home');
  return {
    id,name:'CRUMB & FIELD',preset:'paper',noHeader:true,forms:[],org:{email:'',phone:''},
    themePatch:{colors:{background:'#FAF5E8',surface:'#FFFCF4',text:'#202C17',primary:'#53692E',secondary:'#E9EAD5',accent:'#E2EF66',muted:'#4B5544'}},
    nav:routes.slice(0,4).map(([slug,en,ru])=>['/'+slug,en,ru]),
    pages:[home,...routes.map(args=>page(...args)),
      ...categories.map(([key,en,ru,d,r])=>page('menu-'+key,en,ru,d,r,'category',key)),
      ...dishes.map(([key,en,ru,d,r])=>page('dish-'+key,en,ru,d,r,'dish',key)),
      ...cafes.map(([key,en,ru,address,addressRu])=>page('cafe-'+key,en,ru,'Bakery café at '+address+'.','Кафе-пекарня по адресу '+addressRu+'.','cafe',key)),
    ],
    collections:[
      collection('categories','Menu categories','Категории меню',[title,summary,field('image','Photo','Фото','image')],
        categories.map(([key,en,ru,d,r,image])=>[key,{title:L(en,ru),summary:L(d,r),image:photo(image,en,ru)}])),
      collection('dishes','Dishes & drinks','Блюда и напитки',[
        title,summary,field('category','Category slug','Ключ категории'),field('price','Price, USD','Цена, USD','number'),
        field('image','Photo','Фото','image'),field('allergens','Allergens','Аллергены','text',true),
        field('cafes','Café slugs, comma separated (blank = all)','Ключи кафе через запятую (пусто = все)'),
        field('active','Available','Доступно','boolean'),
        field('variants','Variants, Name | surcharge, one per line','Варианты, название | доплата, по строкам','richtext',true),
        field('extras','Extras, Name | surcharge, one per line','Добавки, название | доплата, по строкам','richtext',true),
      ],dishes.map(([key,en,ru,d,r,category,price,art,places,a,b])=>[key,{
        title:L(en,ru),summary:L(d,r),category,price,image:photo(art,en,ru),allergens:L(a,b),cafes:places,active:true,
        variants:category==='drinks'?L('Hot | 0\nIced | 0.5','Горячий | 0\nСо льдом | 0.5'):category==='sandwiches'?L('Whole | 0\nHalf | -2','Целая | 0\nПоловина | -2'):L('Classic | 0\nLarge | 2','Обычная | 0\nБольшая | 2'),
        extras:category==='drinks'?L('Extra espresso | 1','Дополнительный эспрессо | 1'):category==='sandwiches'?L('Herb dressing | 0.75\nCheese | 1\nAvocado | 1.5\nExtra roasted pepper | 0.75','Соус с травами | 0.75\nСыр | 1\nАвокадо | 1.5\nДополнительный печёный перец | 0.75'):L('Herb dressing | 0.75','Соус с травами | 0.75'),
      }])),
      collection('cafes','Cafés & fulfilment','Кафе и получение',[
        title,field('address','Address','Адрес','text',true),field('hours','Hours','Часы','text',true),
        field('slots','Times, comma separated','Интервалы через запятую'),field('delivery','Delivery enabled','Доставка доступна','boolean'),
        field('surcharge','Local price adjustment, USD','Местная надбавка, USD','number'),
        field('services','Services and pickup instructions','Услуги и правила выдачи','richtext',true),field('image','Location photo','Фото кафе','image'),
      ],cafes.map(([key,en,ru,a,b,h,i,slots,delivery,surcharge])=>[key,{
        title:L(en,ru),address:L(a,b),hours:L(h,i),slots,delivery,surcharge,image:photo({market:'market-cafe',orchard:'orchard-cafe'}[key]||'cafe',en,ru),
        services:L('Counter pickup. Give the team your order number.','Самовывоз у стойки. Назовите номер заказа.'),
      }])),
      collection('sets','Catering sets','Наборы кейтеринга',[title,summary,field('price','Price per person','Цена за гостя','number'),
        field('minimum','Minimum guests','Минимум гостей','number'),field('lead','Lead time, days','Подготовка, дней','number'),field('image','Set photo','Фото набора','image')],[
        ['field-board',{title:L('Field Lunch Board','Обеденный сет Field'),summary:L('Ciabatta halves, seasonal soup and little almond pastries.','Половинки чиабатты, сезонный суп и мини-круассаны.'),price:15,minimum:8,lead:2,image:photo('board','Field Lunch Board','Обеденный сет Field')}],
        ['morning-board',{title:L('Bakery Breakfast','Завтрак из пекарни'),summary:L('Croissants, fruit and a flask of coffee.','Круассаны, фрукты и термос кофе.'),price:11,minimum:6,lead:1,image:photo('bakery','Bakery Breakfast','Завтрак из пекарни')}],
        ['seasonal-board',{title:L('Seasonal Lunch','Сезонный обед'),summary:L('Roasted pepper ciabatta and the soup of the season.','Чиабатта с печёным перцем и сезонный суп.'),price:13,minimum:8,lead:2,image:photo('pepper','Seasonal Lunch','Сезонный обед')}],
      ]),
      collection('choices','Lunch options','Настройки обеда',[title,field('group','Group: side or extra','Группа: side или extra'),field('price','Surcharge, USD','Доплата, USD','number')],[
        ['bread',{title:L('Country bread','Деревенский хлеб'),group:'side',price:0}],
        ['salad',{title:L('Leaf salad','Листовой салат'),group:'side',price:1.5}],
        ['cheese',{title:L('Extra cheese','Дополнительный сыр'),group:'extra',price:1}],
      ]),
      collection('rules','Ordering & rewards rules','Правила заказа и бонусов',[title,summary,field('price','Amount','Сумма','number')],[
        ['pair',{title:L('Lunch pair discount','Скидка на обед'),price:2.5}],
        ['delivery',{title:L('Delivery fee','Тариф доставки'),summary:L('We deliver to ZIP 10001 and 10002.','Доставляем по индексам 10001 и 10002.'),price:3.5}],
        ['points',{title:L('Field Rewards','Бонусы Field'),summary:L('Earn 1 point per whole dollar on food.','Получайте 1 балл за каждый целый доллар стоимости блюд.'),price:1}],
        ['pass',{title:L('Bakery Pass','Абонемент Bakery Pass'),summary:L('Four coffees over 30 days.','Четыре кофе за 30 дней.'),price:12}],
      ]),
    ],
  };
}

// Lead contract v1: catering and gift cards are requests to /admin on the exported site (flat labelled fields).
const requestForms=L=>{
  const f=(name,en,ru,type='text',required=false,maxLength=160)=>({name,type,label:L(en,ru),required,maxLength});
  const sent=[L('Request sent. We will reply by email.','Заявка отправлена. Ответим по электронной почте.')];
  return [
    {id:'catering-request',submitLabel:L('Send request','Отправить заявку'),successMessage:sent[0],endpoint:'',notifyEmail:'',fields:[
      f('set','Catering set','Набор'),f('guests','Guests','Гости','text',true,10),f('date','Event date','Дата события','date',true,20),
      f('method','Fulfilment','Получение','text',false,40),f('name','Name','Имя','text',true,90),f('email','Email','Электронная почта','email',true,120),
      f('notes','Event details','Подробности','textarea',false,500),f('estimate','Estimate to confirm','Предварительная сумма','text',false,60)]},
    {id:'gift-card-request',submitLabel:L('Request gift card','Заказать подарочную карту'),successMessage:sent[0],endpoint:'',notifyEmail:'',fields:[
      f('amount','Gift amount','Номинал','text',true,20),f('recipient','Recipient email','Почта получателя','email',true,120),
      f('name','Name','Имя','text',true,90),f('email','Email','Электронная почта','email',true,120),
      f('notes','Message for the recipient','Сообщение получателю','textarea',false,500)]},
  ];
};

export function registerCrumb(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead}=core;
  if (catalogue.some(entry=>entry.id===id)) return;
  const script=lead.withClient('(()=>{'+browserSource.replace(/^export /,'')+'\nif(document.readyState==="loading")document.addEventListener("DOMContentLoaded",runCrumb,{once:true});else runCrumb();})();');
  const original=renderers.hero;
  const render=makeCrumbRenderer(h,raw,css,script);
  renderers.hero=(section,ctx)=>section.variant===id?render(section,ctx):original(section,ctx);
  sections.hero.variants.push(id);
  for(const spec of [
    ['crumbCTA','Primary button label','Текст главной кнопки','text'],
    ['crumbLunchTitle','Lunch headline','Заголовок сборщика','text'],
    ['crumbLunchCopy','Lunch description','Описание сборщика','text'],
    ['crumbLunch','Lunch photo','Фото обеда','image'],
  ]){
    const [key,en,ru,kind]=spec;
    sections.hero.fields.push({key,label:{en,ru},kind,localized:kind==='text',variants:[id]});
  }
  const entry={
    id,category:'horeca',name:{en:'CRUMB & FIELD',ru:'CRUMB & FIELD'},
    // Lead contract v1: the bag sends an order; no Next.js renderer for this pack (PHP/HTML only).
    lead:{formId:lead.orderFormId},exports:['html','php'],
    description:{en:'Bakery café with local menus, a lunch pair builder and guest checkout.',ru:'Пекарня с локальными меню, сборщиком обеда и гостевым оформлением.'},
    build(settings){
      const locale=settings?.locales?.[0]==='ru'?'ru':'en';
      const site=build(L=>({...crumbDraft(L),forms:[lead.orderForm(L,{phone:true}),...requestForms(L)]}),{...settings,locales:[locale,locale==='ru'?'en':'ru']});
      site.layout.footer=null;
      for(const [key,data] of Object.entries(photos)) site.assets.push({path:photoPath(key),mime:'image/webp',data});
      return validate(site);
    },
  };
  const index=catalogue.findIndex(item=>item.category==='horeca');
  catalogue.splice(index<0?catalogue.length:index,0,entry);
  if(templates!==catalogue) templates.unshift(entry);
}
