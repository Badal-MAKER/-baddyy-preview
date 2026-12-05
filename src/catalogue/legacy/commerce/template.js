import {stores} from './briefs.js';
import {makeCommerceRenderer} from './render.js';
import {makeCommerceState} from './state.js';
import commerceBrowser from './browser.js?raw';
import {commerceCSS} from './styles.js';

const variant = 'commerce';
export const commerceScript = '('+commerceBrowser.trim().replace(/^export /,'')+')('+makeCommerceState.toString()+');';

export function registerCommerce(core) {
  const {b5:catalogue,bx:templates,S:sections,bn:renderers,bX:h,cd:raw,bL:build,bJ:validate,bN:defaultForm}=core;
  if (catalogue.some(entry=>entry.id==='commerce-signal')) return;
  const renderer=makeCommerceRenderer(h,raw,commerceCSS,commerceScript);
  const previousHero=renderers.hero;
  renderers.hero=(section,ctx)=>section.variant===variant?renderer(section,ctx):previousHero(section,ctx);
  sections.hero.variants.push(variant);
  sections.hero.fields.push(...[
    ['storeShipping','Доставка внутри страны, USD','Domestic shipping, USD'],
    ['storeIntlShipping','Международная доставка, USD','International shipping, USD'],
    ['storeFreeShipping','Порог бесплатной доставки, USD','Free shipping threshold, USD'],
  ].map(([key,ru,en])=>({key,label:{ru,en},kind:'number',variants:[variant],min:0,max:10000})));
  const entries=stores.map(store=>{
    const path='/assets/img/commerce-'+store.key+'.webp';
    const id='commerce-'+store.key;
    return {
      id,category:'ecommerce',name:{en:store.name,ru:store.name},
      description:{en:store.intro[0],ru:store.intro[1]},
      build(settings) {
        const site=build(t=>draft(t,store,id,path,defaultForm),settings);
        site.assets.push({path,mime:'image/webp',data:store.photo.data});
        return validate(site);
      },
    };
  });
  const position=catalogue.findIndex(entry=>entry.category==='ecommerce');
  catalogue.splice(position<0?catalogue.length:position,0,...entries);
  templates.unshift(...entries);
}

function draft(t, store, id, photo, defaultForm) {
  const [background,surface,text,muted,primary,accent]=store.colours;
  const art={src:photo,alt:t(...store.alt),width:store.photo.width,height:store.photo.height};
  const titles = {
    catalog:['Catalogue','Каталог'], cart:['Cart','Корзина'], checkout:['Checkout','Оформление'],
    item:['Product configuration','Настройка товара'], contact:['Contact the shop','Связаться с магазином'],
    delivery:['Delivery and returns','Доставка и возврат'], notify:['Availability request','Запрос о наличии'],
    reviews:['Customer feedback','Отзывы покупателей'], terms:['Store terms','Условия магазина'],
    privacy:['Privacy','Конфиденциальность'], history:['Purchase requests','История запросов'],
  };
  const descriptions = {
    catalog:['Search by name or SKU, then refine the list by category or available options.','Ищите по названию и артикулу, уточняйте категории и доступные варианты.'],
    cart:['Review the exact options, quantities and estimated delivery before continuing.','Проверьте выбранные варианты, количество и предварительную стоимость доставки.'],
    checkout:['Send the configured cart for confirmation. The shop will confirm the final total and payment instructions.','Отправьте корзину на подтверждение. Магазин сообщит окончательную сумму и условия оплаты.'],
    item:['Choose available options or ask the shop for help.','Выберите доступные варианты или обратитесь за помощью в магазин.'],
    contact:['Ask about a product, a custom request or your existing order.','Задайте вопрос о товаре, индивидуальной заявке или существующем заказе.'],
    delivery:['See the estimated rate in your cart. The shop confirms the real address, availability and terms before payment.','Предварительная стоимость видна в корзине. Магазин подтверждает адрес, наличие и условия до оплаты.'],
    notify:['Request a message when an exact product and variant becomes available.','Оставьте заявку на уведомление о наличии конкретного товара и варианта.'],
    reviews:['Read published feedback or send your own experience for moderation.','Читайте опубликованные отзывы или отправьте свой на модерацию.'],
    terms:['This is example store copy. Replace it with the merchant’s ordering, payment and returns terms before going live.','Это пример страницы. Перед публикацией укажите условия заказа, оплаты и возврата вашего магазина.'],
    history:['Review or repeat requests sent from this browser.','Просматривайте и повторяйте заявки, отправленные из этого браузера.'],
    privacy:['This is an example. Add the real data controller, processing grounds, retention and contact details for your store.','Это пример. Укажите реального оператора, основания обработки, сроки хранения данных и контакты магазина.'],
  };
  const guideList=store.guides.map(([slug,en,ru,copyEn,copyRu])=>[slug,[en,ru],[copyEn,copyRu]]);
  const links=(title,href)=>({label:t(...title),href});
  const groups=store.categories.map(group=>({id:group.id,name:t(...group.name)}));
  const mostlyDark = store.key==='signal';
  const view=(kind,title,copy,extra={})=>['hero',{variant,props:{
    heading:t(...title),subheading:t(...copy),image:kind==='home'||kind==='feature'?art:undefined,
    storeMode:store.key,storeView:kind,storeCategories:groups,storePrimary:store.products[0].id,
    storeFeaturePath:store.featurePath,storeFeatureLabel:t(...store.feature),
    storeShipping:store.key==='room'?35:12,storeIntlShipping:store.key==='room'?89:28,
    storeFreeShipping:store.key==='room'?650:150,...extra,
  }}];
  const page=(slug,title,description,sections)=>({slug,title,description,sections});
  const ordinaryPage=(slug,title,copy,sections=[])=>page(slug,title,copy,[view('guide',title,copy),...sections]);
  const info=(title,items)=>['services',{variant:'list',style:{paddingY:'sm'},props:{
    heading:t(...title),intro:undefined,eyebrow:undefined,
    items:items.map(([label,copy,href])=>({title:t(...label),text:copy?t(...copy):undefined,
      link:href?links(['View details','Подробнее'],href):undefined})),
  }}];
  const formSection=(form,title)=>['contact',{variant:'split',props:{heading:t(...title),intro:undefined,form}}];
  const sectionLinks=[
    [titles.delivery,descriptions.delivery,'/delivery'],
    [titles.reviews,descriptions.reviews,'/reviews'],
    [titles.contact,descriptions.contact,'/contact'],
  ];
  const guideLinks=guideList.map(([slug,title,copy])=>[title,copy,'/'+slug]);
  const categories=store.categories.map(category=>[category.name,undefined,'/catalog-'+category.id]);
  const faq=['faq',{variant:'accordion',props:{
    heading:t('Before you order','Перед заказом'),intro:undefined,items:[
      {q:t('When is an order confirmed?','Когда подтверждается заказ?'),
        a:t('After the shop reviews your configured request and confirms the final terms.','После проверки заявки магазином и подтверждения окончательных условий.')},
      {q:t('How is delivery calculated?','Как рассчитывается доставка?'),
        a:t('The cart shows an estimate by zone. The exact cost depends on address and fulfilment.','Корзина показывает оценку по зоне. Точная стоимость зависит от адреса и условий отправки.')},
    ],
  }}];
  const field=(name,en,ru,type='text',required=false,maxLength=120,options)=>({
    name,label:t(en,ru),type,required,maxLength,...(options?{options}:{}),
  });
  const identity=[field('name','Name','Имя','text',true),field('email','Email','Почта','email',true,200)];
  const consent=field('consent','I agree to the processing of my contact details','Я согласен на обработку контактных данных','checkbox',true,10);
  const form=(id,fields,label)=>({...defaultForm(t),id,fields:[...fields,consent],submitLabel:t(...label),
    successMessage:t('Request received. The shop will contact you.','Запрос получен. Магазин свяжется с вами.')});
  const variants=(list=[])=>Object.fromEntries(['en','ru'].map((locale,index)=>[locale,
    list.map(v=>[v.id,v.name[index],v.extra,v.hex,v.stock].join('|')).join('\n')]));
  const productFields=[
    ['title','Product name','Название товара','text',true],['summary','Description','Описание','richtext',true],
    ['sku','SKU','Артикул','text'],['group','Category key','Ключ категории','text'],
    ['price','Unit or pack price, USD','Цена товара или упаковки, USD','number'],
    ['stock','Quantity in stock','Доступный остаток','number'],['image','Product photo','Фотография товара','image'],
    ['variants','Variants: key | label | extra USD | hex | stock','Варианты: ключ | подпись | доплата USD | HEX | остаток','richtext',true],
    ['colourways','Colours: key | label | extra USD | hex | stock','Цвета: ключ | подпись | доплата USD | HEX | остаток','richtext',true],
    ['tag','Filter value','Значение фильтра','text'],['classification','Product kind','Тип товара','text'],
    ['width','Width, cm','Ширина, см','number'],['depth','Depth, cm','Глубина, см','number'],
    ['height','Height, cm','Высота, см','number'],['pack','Units in a pack','Кол-во в упаковке','number'],
    ['days','Production days','Срок изготовления, дни','number'],
    ['fit','Fit adjustment, mm','Поправка посадки, мм','number'],
    ['daylight','Optional daylight swatch photo','Фото свотча при дневном свете','image'],
    ['studio','Optional studio swatch photo','Фото свотча при студийном свете','image'],
  ].map(([key,en,ru,type,localized])=>({key,label:t(en,ru),type,localized:!!localized,required:key==='title'}));
  const products={
    id:'products',label:t('Products and inventory','Товары и остатки'),kind:'generic',fields:productFields,
    items:store.products.map(p=>({
      id:p.id,slug:p.id,draft:false,data:{
        title:t(...p.name),summary:t(...p.summary),sku:p.sku,group:p.category,price:p.price,stock:p.stock,
        variants:variants(p.variants),colourways:variants(p.colours),tag:p.tag||'',classification:p.type||'',
        width:p.width||0,depth:p.depth||0,height:p.height||0,pack:p.pack||1,days:p.days||0,fit:p.fit||0,
        ...(p.photo?{image:art}:{}),
      },
    })),
  };
  const reviews={id:'reviews',kind:'generic',label:t('Moderated reviews','Опубликованные отзывы'),fields:[
    {key:'title',label:t('Display name','Публичное имя'),type:'text',required:true},
    {key:'summary',label:t('Review text','Текст отзыва'),type:'richtext',localized:true,required:true},
    {key:'sku',label:t('SKU','Артикул'),type:'text'},
    {key:'rating',label:t('Rating out of 5','Оценка из 5'),type:'number'},
    {key:'image',label:t('Approved customer photo','Фото с разрешением на публикацию'),type:'image'},
  ],items:[]};
  return {
    id,name:store.name,preset:mostlyDark?'carbon':'paper',adminPreset:'catalog',org:{phone:'',email:'orders@example.com'},
    themePatch:{colors:{background,surface,text,muted,primary:['signal','supply'].includes(store.key)?accent:primary,accent,secondary:surface},
      fonts:{heading:['dew','hearth','terrain'].includes(store.key)?'system-serif':store.key==='room'?'humanist':'geometric',body:'system-sans'},
      radius:store.key==='pace'?'none':'sm',container:1440,spacing:store.key==='supply'?'compact':'comfortable'},
    nav:[['/catalog',...titles.catalog],...store.categories.map(category=>['/catalog-'+category.id,...category.name]),
      ['/'+store.featurePath,...store.feature],...(store.key==='supply'?[['/history',...titles.history]]:[])],
    header:{variant:'default',attrs:{className:'sc-header sc-header-'+store.key,data:{}},
      props:{logoText:t(store.name),logo:undefined,phone:undefined,cta:links(titles.cart,'/cart')}},
    footer:{variant:'default',props:{text:t(store.name),columns:[
      {title:t('Shop','Магазин'),links:[links(titles.catalog,'/catalog'),links(titles.cart,'/cart'),...store.categories.map(c=>links(c.name,'/catalog-'+c.id))]},
      {title:t('Support','Поддержка'),links:[links(titles.delivery,'/delivery'),links(titles.contact,'/contact'),links(titles.notify,'/notify'),links(titles.reviews,'/reviews')]},
      {title:t('Information','Информация'),links:[...guideList.map(([slug,title])=>links(title,'/'+slug)),links(titles.terms,'/terms'),links(titles.privacy,'/privacy')]},
    ]}},
    pages:[
      page('',store.heading.map(title=>(store.name+' — '+title).slice(0,60)),store.intro,[view('home',store.heading,store.intro),info(['Shop by category','Категории магазина'],categories),
        info(['Buying guides','Гиды по покупке'],guideLinks),info(['Shop information','Информация о магазине'],sectionLinks)]),
      page('catalog',titles.catalog,descriptions.catalog,[view('catalog',titles.catalog,descriptions.catalog)]),
      ...store.categories.map(category=>{
        const copy=['Browse available '+category.name[0].toLowerCase()+' products from '+store.name+'.',
          'Откройте товары «'+category.name[1]+'» в каталоге '+store.name+'.'];
        return page('catalog-'+category.id,category.name,copy,[view('catalog',category.name,copy,{storeFilter:category.id})]);
      }),
      page(store.featurePath,store.feature,
        ['Use the dedicated shop tool to find and configure products.','Используйте инструмент подбора и настройки товаров.'],
        [view('feature',store.feature,store.intro)]),
      page('item',titles.item,descriptions.item,[view('item',titles.item,descriptions.item)]),
      ...store.products.map(p=>page('shop-'+p.id,p.name,p.summary,[
        view('item',p.name,p.summary,{storeItem:p.id}),info(['Before you buy','Перед покупкой'],sectionLinks),
      ])),
      page('cart',titles.cart,descriptions.cart,[view('cart',titles.cart,descriptions.cart)]),
      page('checkout',titles.checkout,descriptions.checkout,[
        view('checkout',titles.checkout,descriptions.checkout),formSection('shop-order',['Order and contact details','Заказ и контактные данные']),
        info(['Order terms','Условия заказа'],[[titles.delivery,undefined,'/delivery'],[titles.privacy,undefined,'/privacy']]),
      ]),
      ordinaryPage('contact',titles.contact,descriptions.contact,[formSection('shop-contact',titles.contact)]),
      ordinaryPage('notify',titles.notify,descriptions.notify,[formSection('shop-notify',titles.notify)]),
      page('reviews',titles.reviews,descriptions.reviews,[view('reviews',titles.reviews,descriptions.reviews),formSection('shop-review',titles.reviews)]),
      ordinaryPage('delivery',titles.delivery,descriptions.delivery,[faq,info(['Contact and terms','Связь и условия'],sectionLinks.filter(item=>item[2]!=='/delivery'))]),
      ...(store.key==='supply'?[page('history',titles.history,descriptions.history,[view('history',titles.history,descriptions.history)])]:[]),
      ordinaryPage('terms',titles.terms,descriptions.terms),
      ordinaryPage('privacy',titles.privacy,descriptions.privacy),
      ...guideList.map(([slug,title,copy])=>slug==='compare'
        ? page(slug,title,copy,[view('compare',title,copy)])
        : ordinaryPage(slug,title,copy,[info(['Help from the shop','Помощь магазина'],sectionLinks)])),
    ],
    collections:[products,reviews],
    forms:[
      form('shop-order',[...identity,field('delivery','Delivery locality and postal code','Город и индекс доставки','text',true,220),
        field('order','Your order','Ваш заказ','textarea',true,8000)],['Send order request','Отправить заказ на подтверждение']),
      form('shop-contact',[...identity,field('selection','Product or order reference','Товар или номер заказа'),
        field('message','Your question','Ваш вопрос','textarea',true,1000)],['Send message','Отправить сообщение']),
      form('shop-notify',[...identity,field('selection','Product and exact variant','Товар и точный вариант','text',true,220)],
        ['Request a stock notification','Запросить уведомление о наличии']),
      form('shop-review',[...identity,field('sku','Product SKU','Артикул товара','text',true),field('rating','Rating','Оценка','select',true,1,['5','4','3','2','1']),
        field('message','Your experience','Ваш отзыв','textarea',true,1500)],['Send for moderation','Отправить на модерацию']),
    ],
  };
}
