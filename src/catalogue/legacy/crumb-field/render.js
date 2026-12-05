import { icon } from '../../../core/sections/kit';

export function makeCrumbRenderer(h,raw,css,script) {
  return (section,ctx)=>{
    const p=section.props;
    const {crumbView:view,crumbItem:key}=p;
    const ru=ctx.locale==='ru';
    const t=(en,translation)=>ru?translation:en;
    const str=value=>ctx.str(value)||'';
    const url=slug=>ctx.href('/'+slug);
    const link=(slug,label,cls,attrs)=>h('a',{href:url(slug),class:cls,...attrs},label);
    const div=(cls,...children)=>h('div',{class:cls},...children);
    const action=(key,label,attributes)=>h('button',{type:'button','data-cf-action':key,...attributes},label);
    const primary='cf-primary';
    const img=(value,alt)=>value?.src?h('img',{src:ctx.asset(value.src),alt:str(value.alt)||alt}):null;
    const slot=(name,tag='div',attributes)=>h(tag,{'data-cf-slot':name,...attributes});
    const values=value=>String(value||'').split(',').map(x=>x.trim()).filter(Boolean);
    const options=value=>str(value).split(/\r?\n/).map((row,index)=>{
      const [label,price]=row.split('|');
      return {id:String(index),title:label.trim(),price:Math.max(0,Number(price)||0)};
    }).filter(x=>x.title);
    const list=name=>(ctx.site.collections.find(x=>x.id==='crumb-'+name)?.items||[]).filter(x=>!x.draft).map(x=>({
      ...x.data,id:x.slug,title:str(x.data.title),summary:str(x.data.summary),
    }));
    const categories=list('categories');
    const dishes=list('dishes').map(x=>({
      ...x,active:x.active!==false&&x.active!=='false',allergens:str(x.allergens),cafes:values(x.cafes),variants:options(x.variants),extras:options(x.extras),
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
    const submit=label=>h('button',{type:'submit',class:primary},label);
    const form=(name,...children)=>h('form',{'data-cf-form':name,class:'cf-form'},...children);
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
    const cafeCards=()=>div('cf-grid',cafes.map(x=>
      h('article',{class:'cf-panel','data-cf-cafe':x.id},h('h2',null,link('cafe-'+x.id,x.title)),h('p',null,x.address),h('p',null,x.hours),h('p',null,x.services),
        link('pickup',t('Choose this café','Выбрать кафе'),primary,{'data-cf-select-cafe':x.id}))));
    const pair=()=>div('cf-lunch',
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
    const menu=items=>[
      div('cf-chips',link('menu',t('All dishes','Все блюда')),...categories.map(x=>link('menu-'+x.id,x.title))),
      input('search',t('Search dishes','Поиск блюд'),{type:'search','data-cf-search':'menu',placeholder:t('Dish or ingredient','Блюдо или ингредиент')}),
      cards(items),slot('menu-empty','p',{role:'status',hidden:true}),
    ];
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
      dish:()=>item?div('cf-split',img(item.image,item.title),div('cf-panel',
        h('h2',null,t('Ingredients & allergens','Состав и аллергены')),h('p',null,item.summary),h('p',null,item.allergens),
        h('p',{'data-cf-availability':item.id}),form('dish',
          select('variant',t('Variant','Вариант'),item.variants),select('extra',t('Extra','Добавка'),[{id:'',title:t('None','Без добавки')},...item.extras]),
          slot('dish-price','output'),submit(t('Add to bag','В корзину'))),
        action('favorite',t('Save to favourites','В избранное'),{'aria-pressed':'false'}))):null,
      locations:()=>[input('search',t('Search by café or address','Поиск по кафе или адресу'),{type:'search','data-cf-search':'locations'}),cafeCards(),slot('locations-empty','p',{role:'status',hidden:true})],
      cafe:()=>cafe?div('cf-panel',h('h2',null,cafe.address),h('p',null,cafe.hours),h('p',null,cafe.services),
        h('p',null,cafe.delivery?t('Pickup and delivery','Самовывоз и доставка'):t('Pickup only when open','Самовывоз в часы работы')),
        link('pickup',t('Order here','Заказать здесь'),primary,{'data-cf-select-cafe':cafe.id})):null,
      pickup:()=>form('pickup',
        select('cafe',t('Café','Кафе'),cafes),select('method',t('Fulfilment','Получение'),[
          {id:'pickup',title:t('Pickup','Самовывоз')},{id:'delivery',title:t('Delivery','Доставка')}]),
        div('cf-address',input('address',t('Street address','Адрес доставки'),{autocomplete:'street-address',maxlength:120}),
          input('zip',t('ZIP (10001 or 10002)','Индекс (10001 или 10002)'),{inputmode:'numeric',maxlength:5})),
        input('date',t('Date','Дата'),{type:'date',required:true}),select('time',t('Time','Время')),
        status('pickup-notice'),submit(t('Save and continue to menu','Сохранить и открыть меню'))),
      bag:()=>[slot('bag-items'),slot('order-total','output'),link('menu',t('Explore the menu','Перейти в меню')),
        link('pickup',t('Change café or time','Изменить кафе или время')),link('checkout',t('Guest checkout','Гостевое оформление'),primary,{'data-cf-slot':'checkout-link'})],
      checkout:()=>[slot('order-total','output'),slot('checkout-context','p'),link('pickup',t('Choose fulfilment and time','Указать получение и время')),
        form('checkout',...contact(),input('phone',t('Phone','Телефон'),{type:'tel',required:true,autocomplete:'tel',maxlength:35}),
          h('label',null,h('input',{name:'fail',type:'checkbox'}),t('Simulate payment failure','Смоделировать ошибку оплаты')),
          status('checkout-notice'),submit(t('Pay in demo','Оплатить в демо'))),link('confirmation',t('Confirmation','Подтверждение'),' ',{'data-cf-confirm':'',hidden:true})],
      confirmation:()=>[slot('receipt'),link('status',t('Track order','Следить за заказом'),primary),link('help',t('Order help','Помощь с заказом'))],
      status:()=>[slot('receipt'),slot('tracking','p',{role:'status'}),action('advance',t('Advance demo status','Следующий статус в демо')),link('help',t('Get help','Помощь'))],
      catering:()=>[div('cf-grid',sets.map(x=>h('article',{class:'cf-panel'},h('h2',null,x.title),h('p',null,x.summary),h('p',null,money(x.price),t(' per guest',' за гостя'))))),
        form('catering',select('set',t('Your spread','Набор'),sets),input('guests',t('Guests','Гости'),{type:'number',min:1,max:250,value:8,required:true}),
          input('date',t('Event date','Дата события'),{type:'date',required:true}),
          select('method',t('Fulfilment','Получение'),[{id:'pickup',title:t('Pickup','Самовывоз')},{id:'delivery',title:t('Delivery','Доставка')}]),
          ...contact(),h('label',null,t('Event details and special requests','Подробности и пожелания'),h('textarea',{name:'notes',maxlength:500})),
          slot('catering-price','output'),submit(t('Send demo request','Отправить демо-заявку')),status('catering-receipt'))],
      rewards:()=>[h('p',null,rules.find(x=>x.id==='points')?.summary),status('points'),link('account',t('Open your account','Открыть аккаунт'),primary)],
      account:()=>[link('history',t('Order history','История заказов')),link('favorites',t('Favourites','Избранное')),link('rewards',t('Rewards','Бонусы')),
        h('p',null,rules.find(x=>x.id==='pass')?.summary),status('pass'),action('pass',t('Toggle demo pass','Подключить или отменить абонемент'))],
      history:()=>slot('history'),
      favorites:()=>[cards(dishes),slot('favorites-empty','p',{role:'status',hidden:true})],
      gifts:()=>form('gift',input('recipient',t('Recipient email','Почта получателя'),{type:'email',required:true,maxlength:120}),
        select('amount',t('Gift amount','Номинал'),[15,25,50].map(x=>({id:x,title:money(x)}))),
        submit(t('Create demo gift card','Создать демо-карту')),status('gift-receipt')),
      help:()=>[
        h('details',null,h('summary',null,t('What if my café changes?','Что произойдёт при смене кафе?')),
          h('p',null,t('The menu, price and time are checked again. Review any suggested replacements in your bag.','Меню, цена и время проверяются повторно. Посмотрите предложенные замены в корзине.'))),
        h('details',null,h('summary',null,t('Where are allergens listed?','Где указаны аллергены?')),
          h('p',null,t('Open a dish page to see ingredients and demo allergen information.','Откройте карточку блюда, чтобы увидеть состав и демонстрационные сведения об аллергенах.'))),
        h('details',null,h('summary',null,t('What if payment fails?','Что делать при ошибке оплаты?')),
          h('p',null,t('Your bag and contact details remain available for retry.','Корзина и контакты сохранятся для повторной попытки.'))),
        link('contact',t('Contact the café','Связаться с кафе'))],
      contact:cafeCards,
    };
    const slug=view==='home'?'':view==='dish'?'dish-'+key:view==='cafe'?'cafe-'+key:view==='category'?'menu-'+key:view;
    const config=JSON.stringify({
      ru,view,key,site:ctx.site.id,cafes,dishes,sets,choices:list('choices'),rules,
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
      h('div',{class:view==='home'?'cf-main cf-home':'cf-main'},
        view==='home'?null:div('cf-heading',link('',t('Home','Главная')),title(),description()),
        views[view]?.(),status('notice')),
      h('footer',{class:'cf-footer'},
        h('nav',{'aria-label':t('Help and account','Помощь и аккаунт')},link('help','FAQ'),link('contact',t('Contact','Контакты')),
          link('account',t('Account','Аккаунт')),link('gifts',t('Gift cards','Подарочные карты')),link('lunch',t('Lunch builder','Сборщик обеда'))),
        h('p',null,t('Demo · Prices, times, stock and points are examples. Payments and notifications are simulated.','Демо · Цены, время, остатки и баллы приведены для примера. Оплата и уведомления симулируются.')),
        h('details',null,h('summary',null,t('About this screen','Об этом экране')),
          h('p',null,str(p.subheading)),h('p',null,t('Open this screen using the related menu link, the bag or the previous order step. Follow the main button to continue.','Откройте экран через соответствующий пункт меню, корзину или предыдущий этап заказа. Для продолжения используйте основную кнопку.')))),
      h('script',{type:'application/json','data-cf-config':''},raw(config)),h('script',null,raw(script)));
  };
}
