import { icon } from '../../../core/sections/kit';
import { screenNotes } from './screen-notes.js';

export function makeCrumbRenderer(h,raw,css,script) {
  return (section,ctx)=>{
    const p=section.props;
    const {crumbView:view,crumbItem:key}=p;
    const ru=ctx.locale==='ru';
    const t=(en,translation)=>ru?translation:en;
    const str=value=>ctx.str(value)||'';
    // Lead contract v1: exported site → the checkout sends the order (order-request) to /admin.
    const order=ctx.lead?ctx.lead('order-request'):null;
    // Lead contract v1: on the exported site catering and gift cards are requests to /admin; demo-only features
    // (status simulation, points balance, pass toggle) stay in the studio preview.
    const cateringLead=ctx.lead?ctx.lead('catering-request'):null;
    const giftLead=ctx.lead?ctx.lead('gift-card-request'):null;
    const live=Boolean(order);
    const url=slug=>ctx.href('/'+slug);
    const link=(slug,label,cls,attrs)=>h('a',{href:url(slug),class:cls,...attrs},label);
    const div=(cls,...children)=>h('div',{class:cls},...children);
    const action=(key,label,attributes)=>h('button',{type:'button','data-cf-action':key,...attributes},label);
    const primary='cf-primary';
    const img=(value,alt)=>value?.src?h('img',{src:ctx.asset(value.src),alt:str(value.alt)||alt}):null;
    const slot=(name,tag='div',attributes)=>h(tag,{'data-cf-slot':name,...attributes});
    const values=value=>String(value||'').split(',').map(x=>x.trim()).filter(Boolean);
    const options=(value,minimum=0)=>str(value).split(/\r?\n/).map((row,index)=>{
      const [label,price]=row.split('|');
      return {id:String(index),title:label.trim(),price:Math.max(minimum,Number(price)||0)};
    }).filter(x=>x.title);
    const list=name=>(ctx.site.collections.find(x=>x.id==='crumb-'+name)?.items||[]).filter(x=>!x.draft).map(x=>({
      ...x.data,id:x.slug,title:str(x.data.title),summary:str(x.data.summary),
    }));
    const categories=list('categories');
    const dishes=list('dishes').map(x=>({
      ...x,active:x.active!==false&&x.active!=='false',allergens:str(x.allergens),cafes:values(x.cafes),variants:options(x.variants,-10000),extras:options(x.extras),
    }));
    const cafes=list('cafes').map(x=>({
      ...x,delivery:x.delivery===true||x.delivery==='true',address:str(x.address),hours:str(x.hours),services:str(x.services),slots:values(x.slots),
    }));
    const sets=list('sets');
    const rules=list('rules');
    const item=dishes.find(x=>x.id===key);
    const cafe=cafes.find(x=>x.id===key);
    const money=n=>new Intl.NumberFormat(ru?'ru-RU':'en-US',{style:'currency',currency:'USD'}).format(n);
    const heading=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const title=()=>h(heading,ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    const description=()=>h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading));
    const input=(name,label,attrs={})=>h('label',null,label,h('input',{name,...attrs}));
    const select=(name,label,rows=[])=>h('label',null,label,h('select',{name,required:!rows.some(row=>row.id==='')},rows.map(x=>h('option',{value:x.id},x.title))));
    const optionGroup=(name,label,rows,type)=>rows.length?h('fieldset',{class:'cf-option-group'},
      h('legend',null,label),div('cf-option-list '+(type==='radio'?'cf-radio-pills':'cf-addon-checks'),rows.map((row,index)=>
        h('label',null,h('input',{name,type,value:row.id,checked:type==='radio'&&index===0}),
          h('span',null,row.title,row.price?' · '+(row.price>0?'+':'−')+money(Math.abs(row.price)):''))))):null;
    const cta=label=>str(p.crumbCTA)||label;
    const submit=label=>h('button',{type:'submit',class:primary},view==='home'?label:cta(label));
    const form=(name,...children)=>h('form',{'data-cf-form':name,class:'cf-form'},...children);
    const leadForm=(name,binding,...children)=>binding?h('form',{'data-cf-form':name,class:'cf-form',...binding.attrs},...binding.hidden,...children):form(name,...children);
    const plainSubmit=label=>h('button',{type:'submit',class:primary},label);
    const status=(name)=>slot(name,'p',{role:'status','aria-live':'polite'});
    const contact=()=>[
      input('name',t('Name','Имя'),{required:true,autocomplete:'name',maxlength:90}),
      input('email',t('Email','Электронная почта'),{type:'email',required:true,autocomplete:'email',maxlength:120}),
    ];
    const categoryCards=()=>div('cf-categories',categories.map(x=>
      link('menu-'+x.id,[img(x.image,x.title),div('cf-cat-copy',h('h3',null,x.title),h('p',null,x.summary),
        h('strong',null,t('From ','От '),money(Math.min(...dishes.filter(d=>d.category===x.id).map(d=>Number(d.price)).concat([99]))),' →'))],'cf-category')));
    const cards=items=>div('cf-grid',items.map(x=>
      h('article',{class:'cf-card','data-cf-dish':x.id},
        link('dish-'+x.id,img(x.image,x.title),'cf-card-photo'),
        div('cf-card-copy',h('h2',null,link('dish-'+x.id,x.title)),h('p',null,x.summary),
          h('strong',{'data-cf-price':x.id},money(x.price)),h('p',{'data-cf-availability':x.id})))));
    const detail=(symbol,text)=>div('cf-detail',icon(symbol,'cf-icon'),h('span',null,text));
    const panel=(label,...content)=>h('aside',{class:'cf-panel cf-aside'},h('h2',null,label),...content);
    const orderSteps=()=>h('ol',{class:'cf-order-steps','aria-label':t('Order steps','Этапы заказа')},
      [['pickup',t('Fulfilment','Получение')],['bag',t('Bag','Корзина')],['checkout',t('Checkout','Оформление')],['confirmation',t('Confirmation','Подтверждение')]].map(([route,label])=>
        h('li',{'aria-current':route===(view==='status'?'confirmation':view)?'step':undefined},label)));
    const cafeDetails=x=>[
      detail('pin',x.address),detail('clock',x.hours),
      detail(x.delivery?'truck':'box',x.delivery?t('Pickup and delivery','Самовывоз и доставка'):t('Pickup when open','Самовывоз в часы работы')),
    ];
    const cafeCards=()=>div('cf-grid cf-location-grid',cafes.map(x=>
      h('article',{class:'cf-card','data-cf-cafe':x.id},link('cafe-'+x.id,img(x.image,x.title),'cf-card-photo'),
        div('cf-card-copy',h('h2',null,link('cafe-'+x.id,x.title)),...cafeDetails(x),
          link('pickup',t('Choose this café','Выбрать кафе'),primary,{'data-cf-select-cafe':x.id})))));
    const shortLink=(route,label,symbol)=>link(route,[icon(symbol,'cf-icon'),h('strong',null,label),h('span',{'aria-hidden':'true'},'→')],'cf-navigation-card');

    const giftPreview=()=>div('cf-gift-card',icon('leaf','cf-mark'),h('strong',null,'CRUMB & FIELD'),h('span',null,t('Gift card','Подарочная карта')));
    const pair=()=>div(view==='lunch'?'cf-lunch cf-lunch-standalone':'cf-lunch',
      div('cf-lunch-intro',h('p',{class:'cf-kicker'},t('BUILD YOUR LUNCH','СОБЕРИТЕ ОБЕД')),
        h('h2',ctx.field(section,'crumbLunchTitle'),str(p.crumbLunchTitle)||t('Create your perfect pair.','Соберите свой обед.')),
        h('p',ctx.field(section,'crumbLunchCopy'),str(p.crumbLunchCopy)||t('Pair a sandwich with a soup and add a side.','Дополните сэндвич супом и выберите гарнир.'))),
      img(p.crumbLunch,t('Lunch pair','Обеденный набор')),
      form('pair',
        div('cf-pair-fields',
          select('sandwich',t('Half sandwich','Половина сэндвича'),dishes.filter(x=>x.category==='sandwiches')),
          select('soup',t('Cup of soup','Суп'),dishes.filter(x=>x.category==='soups')),
          select('side',t('Side','Гарнир'),list('choices').filter(x=>x.group==='side')),
          select('extra',t('Extra','Доплата'),[{id:'',title:t('None','Без добавки')},...list('choices').filter(x=>x.group==='extra')])),
        div('cf-pair-total',h('strong',null,t('Your pair','Ваш обед')),slot('pair-price','output'),
          submit(t('Add to bag','В корзину')),link('pickup',t('Change café or time','Кафе и время'),'',{'data-cf-slot':'order-context'})),
        status('pair-replacement'),slot('pair-action')));
    const menu=items=>div('cf-listing',
      h('nav',{class:'cf-menu-nav','aria-label':t('Menu categories','Категории меню')},
        link('menu',t('All dishes','Все блюда'),'',{'aria-current':view==='menu'?'page':undefined}),
        ...categories.map(x=>link('menu-'+x.id,x.title,'',{'aria-current':x.id===key?'page':undefined}))),
      div('cf-menu-results',
        div('cf-filter',input('search',t('Search dishes','Поиск блюд'),{type:'search','data-cf-search':'menu',placeholder:t('Dish or ingredient','Блюдо или ингредиент')}),
          link('pickup',t('Change café','Выбрать кафе'),'cf-secondary-action')),
        cards(items),slot('menu-empty','p',{class:'cf-empty',role:'status',hidden:true})));
    const views={
      home:()=>[
        div('cf-hero',div('cf-hero-copy',title(),h('span',{class:'cf-underline','aria-hidden':'true'}),description(),
          link('pickup',[str(p.crumbCTA)||t('Order pickup','Заказать самовывоз'),' →'],primary,{'data-cf-method':'pickup'})),
          img(p.image,t('Fresh ciabatta','Свежая чиабатта'))),
        div('cf-quick',
          link('locations',[icon('pin','cf-icon'),div('',h('strong',null,t('Find a café','Найти кафе')),h('small',null,t('Hours, menu and pickup times','Часы, меню и самовывоз'))),'›']),
          link('pickup',[icon('box','cf-icon'),div('',h('strong',null,t('Pickup','Самовывоз')),h('small',null,t('Order ahead and pick up','Закажите заранее и заберите'))),'›'],'cf-quick-pickup',{'data-cf-method':'pickup'}),
          link('pickup',[icon('truck','cf-icon'),div('',h('strong',null,t('Delivery','Доставка')),h('small',null,t('From our café to your door','Из нашей пекарни к вам домой'))),'›'],'',{'data-cf-method':'delivery'})),
        pair(),categoryCards(),
      ],
      lunch:pair,
      menu:()=>menu(dishes),
      category:()=>menu(dishes.filter(x=>x.category===key)),
      dish:()=>item?div('cf-split cf-product-layout',
        div('cf-product-art',img(item.image,item.title),link('menu-'+item.category,t('Back to category','Назад в категорию'))),
        div('cf-panel cf-product-details',
          h('h2',null,t('Ingredients & allergens','Состав и аллергены')),h('p',null,item.summary),
          detail('shield',item.allergens),h('p',{'data-cf-availability':item.id,class:'cf-availability'}),
          form('dish',optionGroup('variant',t('Variant','Вариант'),item.variants,'radio'),optionGroup('extra',t('Extras','Добавки'),item.extras,'checkbox'),
            div('cf-form-action',slot('dish-price','output'),submit(t('Add to bag','В корзину')))),
          action('favorite',t('Save to favourites','В избранное'),{'aria-pressed':'false'}))):null,
      locations:()=>[div('cf-filter',input('search',t('Search by café or address','Поиск по кафе или адресу'),{type:'search','data-cf-search':'locations'})),
        cafeCards(),slot('locations-empty','p',{class:'cf-empty',role:'status',hidden:true})],
      cafe:()=>cafe?div('cf-split cf-cafe-layout',img(cafe.image,cafe.title),
        panel(t('Plan a visit','Запланируйте визит'),...cafeDetails(cafe),h('p',null,cafe.services),
          link('pickup',cta(t('Order here','Заказать здесь')),primary,{'data-cf-select-cafe':cafe.id}),link('locations',t('All cafés','Все кафе')))):null,
      pickup:()=>div('cf-transaction',form('pickup',
        h('h2',null,t('Where and when?','Где и когда?')),
        div('cf-field-pair',select('method',t('Fulfilment','Получение'),[
          {id:'pickup',title:t('Pickup','Самовывоз')},{id:'delivery',title:t('Delivery','Доставка')}]),select('cafe',t('Café','Кафе'),cafes)),
        div('cf-address cf-field-pair',input('address',t('Street address','Адрес доставки'),{autocomplete:'street-address',maxlength:120}),
          input('zip',t('ZIP (10001 or 10002)','Индекс (10001 или 10002)'),{inputmode:'numeric',maxlength:5})),
        div('cf-field-pair',input('date',t('Date','Дата'),{type:'date',required:true}),select('time',t('Time','Время'))),
        status('pickup-notice'),submit(t('Save and continue to menu','Сохранить и открыть меню'))),
        panel(t('Receiving your order','Получение заказа'),detail('box',t('Pickup at the counter with your order number.','На стойке назовите номер заказа.')),
          detail('truck',rules.find(x=>x.id==='delivery')?.summary),link('locations',t('Explore cafés','Посмотреть кафе')))),
      bag:()=>div('cf-transaction',
        div('cf-panel',h('h2',null,t('Items','Позиции заказа')),slot('bag-items'),link('menu',t('Explore the menu','Перейти в меню'))),
        panel(t('Order summary','Сводка заказа'),slot('order-total','output'),slot('bag-context','p'),
          link('pickup',t('Change café or time','Изменить кафе или время')),link('checkout',cta(t('Guest checkout','Гостевое оформление')),primary,{'data-cf-slot':'checkout-link'}))),
      checkout:()=>div('cf-transaction',
        h('form',{'data-cf-form':'checkout',class:'cf-form',...(order?order.attrs:{})},...(order?order.hidden:[]),h('h2',null,t('Contact details','Контактные данные')),...contact(),input('phone',t('Phone','Телефон'),{type:'tel',required:true,autocomplete:'tel',maxlength:35}),
          order?null:h('label',null,h('input',{name:'fail',type:'checkbox'}),t('Simulate payment failure','Смоделировать ошибку оплаты')),
          status('checkout-notice'),(order?h('button',{type:'submit',class:primary},t('Send order','Отправить заказ')):submit(t('Pay in demo','Оплатить в демо'))),link('bag',t('Review your bag','Проверить корзину')),
          link('confirmation',t('Confirmation','Подтверждение'),' ',{'data-cf-confirm':'',hidden:true})),
        panel(t('Order summary','Сводка заказа'),slot('order-total','output'),slot('checkout-context','p'),
          link('pickup',t('Choose fulfilment and time','Указать получение и время')),
          detail('lock',order?t('No online payment · we confirm the order and the amount by email.','Оплата на сайте не принимается · заказ и сумму подтвердим по электронной почте.'):t('Demo payment · no card details required.','Демо-оплата · данные карты не нужны.')))),
      confirmation:()=>div('cf-receipt',icon('check','cf-receipt-icon'),slot('receipt'),
        live?link('status',t('Order status','Статус заказа'),primary):link('status',cta(t('Track order','Следить за заказом')),primary),link('help',t('Order help','Помощь с заказом'))),
      status:()=>live?div('cf-tracking-layout',
        div('cf-panel cf-tracking-panel',slot('tracking-title','h2'),slot('receipt'),
          h('p',null,t('We will confirm your order, the amount and the time by phone or email. Order status is not tracked online.','Мы подтвердим заказ, сумму и время по телефону или электронной почте. Статус заказа онлайн не отслеживается.')),
          div('cf-tracking-actions',link('history',t('Orders on this device','Заказы на этом устройстве'),primary),link('help',t('Get help','Помощь')))),
        div('cf-tracking-art',img(categories.find(x=>x.id==='bakery')?.image,t('Bakery pastry','Выпечка')))):div('cf-tracking-layout',
        div('cf-panel cf-tracking-panel',slot('tracking-title','h2'),slot('receipt'),slot('tracking','p',{role:'status'}),
          slot('timeline','ol',{'aria-label':t('Order progress','Ход заказа')}),
          div('cf-tracking-actions',action('advance',t('Advance demo status','Следующий статус в демо'),{class:primary}),link('help',t('Get help','Помощь')))),
        div('cf-tracking-art',img(categories.find(x=>x.id==='bakery')?.image,t('Bakery pastry','Выпечка')))),
      catering:()=>div('cf-transaction cf-catering',
        div('cf-set-grid',sets.map((x,index)=>h('article',{class:'cf-card'+(index?' cf-set-compact':'')},img(x.image,x.title),
          div('cf-card-copy',h('h2',null,x.title),h('p',null,x.summary),
            h('strong',null,money(x.price),t(' per guest',' за гостя')),
            h('p',null,t('Guests from ','Гостей от '),x.minimum,' · ',x.lead,t(' days’ notice',' дн. подготовки')),
            action('catering-set',t('Choose set','Выбрать набор'),{'data-set':x.id,'aria-pressed':'false','aria-label':t('Choose set: ','Выбрать набор: ')+x.title}))))),
        leadForm('catering',cateringLead,h('h2',null,t('Plan your catering','Спланируйте кейтеринг')),
          div('cf-field-pair',select('set',t('Your spread','Набор'),sets),input('guests',t('Guests','Гости'),{type:'number',min:1,max:250,value:8,required:true})),
          div('cf-field-pair',input('date',t('Event date','Дата события'),{type:'date',required:true}),
            select('method',t('Fulfilment','Получение'),[{id:'pickup',title:t('Pickup','Самовывоз')},{id:'delivery',title:t('Delivery','Доставка')}])),
          ...contact(),h('label',null,t('Event details and special requests','Подробности и пожелания'),h('textarea',{name:'notes',maxlength:500})),
          slot('catering-price','output'),cateringLead?plainSubmit(t('Send request','Отправить заявку')):submit(t('Send demo request','Отправить демо-заявку')),status('catering-receipt'),
          cateringLead?h('p',null,t('The price is an estimate: we confirm the menu, availability and payment by email.','Цена предварительная: меню, возможность и оплату подтвердим по электронной почте.')):null,
          link('catering-confirmation',t('Catering request','Заявка на кейтеринг'),'',{'data-cf-catering-confirm':'',hidden:true}))),
      'catering-confirmation':()=>div('cf-receipt',icon('check','cf-receipt-icon'),status('catering-receipt'),
        link('catering',t('Back to catering','Назад к кейтерингу'),primary)),
      rewards:()=>div('cf-transaction cf-rewards-layout',
        div('cf-navigation-grid',div('cf-member-card',icon('leaf','cf-mark'),h('strong',null,'CRUMB & FIELD'),
          h('p',null,t('Field Rewards','Бонусы Field')),live?null:status('points')),
          panel(t('Earn points at our cafés','Копите баллы в наших кафе'),h('p',null,rules.find(x=>x.id==='points')?.summary),
            live?h('p',null,t('Points are recorded at the café counter. Ask our team about your balance.','Баллы начисляются на кассе в кафе. Узнать баланс можно у наших сотрудников.')):null,
            live?link('locations',t('Find a café','Найти кафе'),primary):link('account',cta(t('Open your account','Открыть аккаунт')),primary))),
        div('cf-navigation-grid',shortLink('favorites',t('Favourites','Избранное'),'heart'),
          shortLink('history',t('Order history','История заказов'),'clock'),
          link('gifts',giftPreview(),'cf-gift-link'))),
      account:()=>div('cf-transaction',
        div('cf-navigation-grid',shortLink('history',t('Order history','История заказов'),'clock'),
          shortLink('favorites',t('Favourites','Избранное'),'heart'),shortLink('rewards',t('Rewards','Бонусы'),'star')),
        panel(t('Bakery Pass','Абонемент Bakery Pass'),h('p',null,rules.find(x=>x.id==='pass')?.summary),
          ...(live?[h('p',null,t('Ask at any of our cafés to join the pass.','Подключить абонемент можно в любом нашем кафе.'))]:[status('pass'),
          action('pass',t('Toggle demo pass','Подключить или отменить абонемент'))]))),
      history:()=>div('cf-panel',slot('history')),
      favorites:()=>[cards(dishes),slot('favorites-empty','p',{class:'cf-empty',role:'status',hidden:true})],
      gifts:()=>div('cf-transaction',
        leadForm('gift',giftLead,h('h2',null,t('Send a bakery treat','Подарите угощение')),
          input('recipient',t('Recipient email','Почта получателя'),{type:'email',required:true,maxlength:120}),
          select('amount',t('Gift amount','Номинал'),[15,25,50].map(x=>({id:x,title:money(x)}))),
          ...(giftLead?[...contact(),h('label',null,t('Message for the recipient','Сообщение получателю'),h('textarea',{name:'notes',maxlength:500})),
            h('p',null,t('We will email you the payment details; the card is sent to the recipient after payment.','Мы пришлём реквизиты для оплаты на вашу почту; карта уйдёт получателю после оплаты.')),
            plainSubmit(t('Request gift card','Заказать подарочную карту'))]:[submit(t('Create demo gift card','Создать демо-карту'))]),
          status('gift-receipt')),
        giftPreview()),
      help:()=>div('cf-faq',
        h('details',null,h('summary',null,t('What if my café changes?','Что произойдёт при смене кафе?')),
          h('p',null,t('The menu, price and time are checked again. Review any suggested replacements in your bag.','Меню, цена и время проверяются повторно. Посмотрите предложенные замены в корзине.'))),
        h('details',null,h('summary',null,t('Where are allergens listed?','Где указаны аллергены?')),
          h('p',null,t('Open a dish page to see ingredients and allergen information.','Откройте карточку блюда, чтобы увидеть состав и сведения об аллергенах.'))),
        h('details',null,h('summary',null,t('What if payment fails?','Что делать при ошибке оплаты?')),
          h('p',null,t('Your bag and contact details remain available for retry.','Корзина и контакты сохранятся для повторной попытки.'))),
        link('contact',t('Contact the café','Связаться с кафе'))),
      contact:cafeCards,
    };
    const slug=view==='home'?'':view==='dish'?'dish-'+key:view==='cafe'?'cafe-'+key:view==='category'?'menu-'+key:view;
    const config=JSON.stringify({
      ru,view,key,site:ctx.site.id,cafes,dishes,sets,choices:list('choices'),rules,live,
    }).replace(/</g,'\\u003c').replace(/&/g,'\\u0026');
    const nav=[link('menu',t('Menu','Меню')),link('locations',t('Locations','Кафе')),link('catering',t('Catering','Кейтеринг')),link('rewards',t('Rewards','Бонусы'))];
    return h('section',{class:'crumb-field',lang:t('en','ru'),'data-crumb-field':'','data-wb-section':ctx.editable?section.id:undefined},
      h('style',null,raw(css)),
      h('header',{class:'cf-header'},
        link('',[icon('leaf','cf-mark'),div('',h('strong',null,'CRUMB & FIELD'),h('small',null,'BAKERY CAFÉ'))],'cf-logo'),
        h('nav',{class:'cf-desktop','aria-label':t('Main menu','Главное меню')},nav),
        h('form',{action:url('menu'),class:'cf-header-search',role:'search','data-cf-form':'search'},
          h('input',{type:'search',name:'q','aria-label':t('Search menu','Поиск по меню'),placeholder:t('Search menu…','Поиск в меню…')})),
        link('menu',t('Search','Поиск'),'cf-mobile-search'),
        link('bag',[t('Bag','Корзина'),' ',slot('count','span')],'cf-bag'),
        h('a',{href:(ctx.site.meta.defaultLocale===(ru?'en':'ru')?'':'/'+(ru?'en':'ru'))+'/'+(slug?slug+'/':''),hreflang:t('ru','en')},t('RU','EN')),
        h('details',{class:'cf-mobile'},h('summary',{'aria-label':t('Open menu','Открыть меню')},'☰'),h('nav',null,nav))),
      h('div',{class:view==='home'?'cf-main cf-home':'cf-main cf-inner'},
        view==='home'?null:div('cf-heading'+(p.image?.src?' cf-heading-art':''),div('cf-heading-copy',
          link(view==='dish'?'menu':view==='cafe'?'locations':'',view==='dish'?t('Menu','Меню'):view==='cafe'?t('Locations','Кафе'):t('Home','Главная')),
          title(),description()),img(p.image,str(p.heading))),
        ['pickup','bag','checkout','confirmation','status'].includes(view)?orderSteps():null,
        views[view]?.(),status('notice')),
      h('footer',{class:'cf-footer'},
        h('nav',{'aria-label':t('Help and account','Помощь и аккаунт')},link('help','FAQ'),link('contact',t('Contact','Контакты')),
          link('account',live?t('My orders','Мои заказы'):t('Account','Аккаунт')),link('gifts',t('Gift cards','Подарочные карты')),link('lunch',t('Lunch builder','Сборщик обеда'))),
        h('p',null,order?t('Orders are confirmed by email. Prices and times are subject to confirmation.','Заказы подтверждаем по электронной почте. Цены и время уточняются при подтверждении.'):t('Demo · Prices, times, stock and points are examples. Payments and notifications are simulated.','Демо · Цены, время, остатки и баллы приведены для примера. Оплата и уведомления симулируются.')),
        live?null:h('details',null,h('summary',null,t('About this screen','Об этом экране')),
          h('p',null,str(p.subheading)),h('p',null,t(...(screenNotes[view]||screenNotes.home))))),
      h('script',{type:'application/json','data-cf-config':''},raw(config)),h('script',null,raw(script)));
  };
}
