import { art } from './art.js';
import { renderSprint } from './render.js';
import { sprintCSS } from './styles.js';
import { runSprint } from './browser.js';

const products = [
  [
    "olive",
    "food",
    "Extra Virgin Olive Oil",
    "Оливковое масло",
    "500 ml",
    "500 мл",
    9.9
  ],
  [
    "orange",
    "food",
    "Blood Oranges",
    "Красные апельсины",
    "1 kg",
    "1 кг",
    4.9
  ],
  [
    "soap",
    "care",
    "Hand Soap",
    "Мыло для рук",
    "500 ml",
    "500 мл",
    6.5
  ],
  [
    "coffee",
    "food",
    "Coffee Beans",
    "Кофе в зёрнах",
    "500 g",
    "500 г",
    12.9
  ],
  [
    "pasta",
    "food",
    "Fusilli",
    "Паста фузилли",
    "500 g",
    "500 г",
    2.9
  ],
  [
    "paper",
    "home",
    "Toilet Paper",
    "Туалетная бумага",
    "12 rolls",
    "12 рул.",
    8.5
  ]
];

export const sprintPages = [
  ['', 'The daily shop.', 'Покупки на каждый день.', 'Food, home and personal care in one basket.', 'Продукты, товары для дома и уход в одной корзине.'],
  ['food', 'Food & groceries', 'Продукты', 'Stock up on everyday groceries.', 'Выберите продукты на каждый день.'],
  ['home', 'Household', 'Для дома', 'Browse household essentials.', 'Выберите повседневные товары для дома.'],
  ['care', 'Personal care', 'Уход', 'Browse personal care essentials.', 'Выберите товары для ухода.'],
  ['delivery', 'Delivery', 'Доставка', 'Choose an available delivery window at the top of the shop.', 'Выберите удобное окно доставки в верхней части магазина.'],
  ['basket', 'Basket', 'Корзина', 'Review quantities and send your order.', 'Проверьте количество товаров и отправьте заказ.'],
  ['buy-again', 'Buy again', 'Купить снова', 'Add the items from your most recent order.', 'Добавьте товары из последнего заказа.'],
];
export const sprintScript = '(() => {const run = ('+runSprint.toString()+');if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();';

export function registerSprint(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,lead} = core;
  if (catalogue.some(template => template.id === 'sprint')) return;

  const renderHero = renderers.hero;
  const render = renderSprint(h, raw, sprintCSS, lead.withClient(sprintScript));
  renderers.hero = (section, ctx) => section.variant === 'sprint' ? render(section, ctx) : renderHero(section, ctx);
  sections.hero.variants.push('sprint');

  const template = {
    id:'sprint', category:'ecommerce', lead:{formId:lead.orderFormId}, name:{en:'SPRINT',ru:'SPRINT'},
    description:{
      en:'Daily essentials shop with quick add, a delivery window and repeat orders.',
      ru:'Магазин повседневных товаров с быстрым заказом, окном доставки и повтором покупок.'
    },
    build(settings) {
      // Lead contract v1: the exported basket sends the shared order form (no online payment).
      const site = build(t => ({...sprintDraft(t),forms:[lead.orderForm(t,{address:true,phone:true})]}),settings);
      site.assets.push({path:'/assets/sprint-art.webp',mime:'image/webp',data:art});
      return validate(site);
    }
  };
  const first = catalogue.findIndex(item => item.category === template.category);
  catalogue.splice(first === -1 ? catalogue.length : first, 0, template);
  templates.unshift(template);
}

export const sprintArt=art;
export function sprintDraft(t) {
  return {
        id:'sprint',name:'SPRINT',preset:'paper',adminPreset:'catalog',org:{email:'',phone:''},
        themePatch:{colors:{background:'#ffffff',surface:'#ffffff',text:'#11121a',primary:'#1616d8',muted:'#444752',secondary:'#f3f4f7',accent:'#e94506'},fonts:{heading:'system-sans',body:'system-sans'},container:1440},
        collections:[{
          id:'products',kind:'generic',label:t('Products','Товары'),
          fields:[
            {key:'title',label:t('Name','Название'),type:'text',localized:true,required:true},
            {key:'pack',label:t('Pack size','Фасовка'),type:'text',localized:true},
            {key:'group',label:t('Category: food, home or care','Категория: food, home или care'),type:'text'},
            {key:'price',label:t('Price in USD','Цена в USD'),type:'number'},
            {key:'stock',label:t('Stock','Остаток'),type:'number'},
            {key:'image',label:t('Product photo','Фотография товара'),type:'image'}
          ],
          items:products.map(([id,group,en,ru,packEn,packRu,price]) => ({
            id,slug:id,draft:false,data:{title:t(en,ru),pack:t(packEn,packRu),group,price,stock:24}
          }))
        }],
        nav:[],header:{variant:'default',attrs:{className:'sprint-outer-header',data:{}},props:{}},footer:{variant:'minimal',props:{text:t('SPRINT')}},
        pages:sprintPages.map(([slug,en,ru,desc,descRu])=>({
          slug,title:[en,ru],description:[desc,descRu],sections:[['hero',{variant:'sprint',props:{
            sprintPage:slug,sprintRoutes:true,heading:t(en,ru),subheading:t(desc,descRu),eyebrow:t('SPRINT','SPRINT'),
            image:{src:'/assets/sprint-art.webp',alt:t('SPRINT product photography','Фотографии товаров SPRINT'),width:1536,height:1024}
          }}]]
        }))
  };
}
