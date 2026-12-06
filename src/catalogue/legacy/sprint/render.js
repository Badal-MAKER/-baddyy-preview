export function renderSprint(h, raw, css, script,
  style = values => Object.entries(values).map(([key,value]) =>
    key.replace(/[A-Z]/g, letter => '-'+letter.toLowerCase()) + ':' + value).join(';')) {
  const crops = {
    olive:[190,448,149,184], orange:[346,448,145,184],
    soap:[505,448,139,184], coffee:[655,448,145,184],
    pasta:[807,448,132,184], paper:[494,831,100,72]
  };
  const messages = [
    ['Basket is empty.','Корзина пуста.'], ['Remove','Убрать'], ['Add','Добавить'],
    ['No products match your search.','По вашему запросу нет товаров.'],
    ['Demo order confirmed.','Демо-заказ оформлен.'],
    ['Last order loaded into the basket.','Последний заказ добавлен в корзину.']
  ];
  return (section, ctx) => {
    const p = section.props;
    const ru = String(ctx.locale || '').startsWith('ru');
    const t = (en, russian) => ru ? russian : en;
    // Lead contract v1: on an exported site the basket sends the order to /admin (no online payment).
    const lead = ctx.lead ? ctx.lead('order-request') : null;
    const said = lead ? messages.map(([en,russian]) => en === 'Demo order confirmed.' ?
      ['Order sent. We will confirm it by email. Delivery window:','Заказ отправлен, подтвердим его по электронной почте. Окно доставки:'] : [en,russian])
      .concat([['The order was not sent. Your basket is still here — please try again.','Заказ не отправлен. Корзина сохранена — попробуйте ещё раз.']]) : messages;
    const money = cents => new Intl.NumberFormat(ru ? 'ru-RU' : 'en-US',{style:'currency',currency:'USD'}).format(cents/100);
    const heading = h(ctx.h1Used ? 'h2' : 'h1',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    ctx.h1Used = true;
    const art = p.image?.src ? ctx.asset(p.image.src) : '';
    const photo = (x,y,w,height,priority) => art ? h('div',{class:'sprint-image',style:style({aspectRatio:`${w}/${height}`})},
      h('img',{src:art,alt:'',width:1536,height:1024,loading:priority?'eager':'lazy',
        style:style({width:`${153600/w}%`,left:`${-100*x/w}%`,top:`${-100*y/height}%`})})) : null;
    const page=p.sprintPage||'';
    const catalogue=!['delivery','basket','buy-again'].includes(page);
    const links=[['','Shop','Магазин'],['food','Groceries','Продукты'],['home','Household','Для дома'],
      ['care','Care','Уход'],['delivery','Delivery','Доставка'],['basket','Basket','Корзина'],['buy-again','Buy again','Купить снова']];
    const products = ctx.site.collections.find(group => group.id === 'products')?.items || [];
    const groups = [['all','All products','Все товары'],['food','Food & groceries','Продукты'],['home','Household','Для дома'],['care','Personal care','Уход']];
    return h('section',{class:'sprint','data-sprint':'','data-locale':ru?'ru':'en',
      'data-shop-id':ctx.site.id,'data-start-category':catalogue&&page?page:'all','data-messages':JSON.stringify(said.map(([en,russian])=>t(en,russian))),
      'data-wb-section':ctx.editable?section.id:undefined},
      css ? h('style',null,raw(css)) : null,
      h('header',{class:'sprint-bar'},
        h('a',{href:'#sprint-catalogue',class:'sprint-wordmark',...ctx.field(section,'eyebrow')},ctx.text(section,'eyebrow',p.eyebrow)),
        h('input',{type:'search','aria-label':t('Search products','Поиск товаров'),placeholder:t('Search products','Поиск товаров'),'data-search':''}),
        h('label',null,t('Delivery window','Окно доставки'),
          h('select',{'data-slot':''},...['18:00–20:00','20:00–22:00','10:00–12:00'].map((time,i)=>
            h('option',{value:String(i)},(i<2?t('Today','Сегодня'):t('Tomorrow','Завтра'))+' '+time))))),
      p.sprintRoutes?h('nav',{class:'sprint-pages','aria-label':t('Store pages','Страницы магазина')},
        ...links.map(([slug,en,ru])=>h('a',{href:ctx.href('/'+slug),'aria-current':page===slug?'page':undefined},t(en,ru)))):null,
      h('div',{class:'sprint-layout'},
        h('nav',{hidden:!catalogue,'aria-label':t('Departments','Разделы')},...groups.map(([id,en,russian])=>
          h('button',{type:'button','data-category':id,'aria-pressed':String(id===(catalogue&&page?page:'all'))},t(en,russian)))),
        h('div',{class:'sprint-main',id:'sprint-catalogue'},
          h('div',{class:'sprint-banner'},heading,(!page||catalogue)?photo(750,203,189,145,true):null),
          catalogue?h('h2',null,t('Essentials','Самое нужное')):null,
          h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)),
          h('div',{class:'sprint-grid',hidden:!catalogue},...products.filter(item => !item.draft).map(({id,slug,data}) => {
            const name = ctx.str(data.title);
            const pack = ctx.str(data.pack);
            const price = Math.round(Number(data.price) * 100);
            const stock = Math.floor(Number(data.stock));
            const limit = Number.isSafeInteger(price) && price >= 0 && price <= 100000000 &&
              Number.isFinite(stock) ? Math.max(0,Math.min(99,stock)) : 0;
            const image = data.image?.src ? h('img',{
              class:'sprint-product-image',src:ctx.asset(data.image.src),alt:ctx.str(data.image.alt),loading:'lazy'
            }) : Object.hasOwn(crops,slug) ? photo(...crops[slug],false) : null;
            return h('article',{hidden:catalogue&&Boolean(page)&&data.group!==page,'data-product':id,'data-group':data.group,'data-price':limit?price:0,
              'data-limit':limit,'data-name':name},
              image,h('h3',null,name),h('p',null,pack),
              h('div',{class:'sprint-price'},h('strong',null,Number.isSafeInteger(price)&&price>=0?money(price):'—'),
                limit ? h('button',{type:'button','data-add':id,'aria-label':t('Add ','Добавить ')+name},'+') :
                  h('span',null,t('Unavailable','Нет в наличии'))));
          })),
          h('p',{'data-no-results':'',hidden:true},t('No products match your search.','По вашему запросу нет товаров.')),
          h('div',{class:'sprint-repeat',hidden:!catalogue&&page!=='buy-again'},h('h2',null,t('Buy again','Купить снова')),
            h('p',{'data-repeat-description':''},lead?t('Your last order from this browser will appear here.','Здесь появится ваш последний заказ из этого браузера.'):t('Your latest demo order will appear here.','Здесь появится ваш последний демо-заказ.')),
            h('button',{type:'button','data-repeat':'',hidden:true},t('Add last order','Добавить прошлый заказ')))),
        h('aside',{id:'sprint-basket','aria-labelledby':'sprint-basket-title',tabindex:'-1'},
          h('h2',{id:'sprint-basket-title'},t('Basket','Корзина'),' (',h('span',{'data-count':''},'0'),')'),
          h('ul',{'data-lines':''}),h('p',{'data-empty':''},t('Basket is empty.','Корзина пуста.')),
          h('p',{class:'sprint-subtotal'},t('Subtotal','Подытог'),h('strong',{'data-total':''},money(0))),
          ...(lead ? [h('form',{class:'sprint-order','data-sprint-order':'',...lead.attrs},...lead.hidden,
            ...[['name',t('Contact name','Контактное лицо'),'text',140,true,'name'],['email',t('Email','Эл. почта'),'email',160,true,'email'],
              ['phone',t('Phone','Телефон'),'tel',40,false,'tel'],['address',t('Delivery address','Адрес доставки'),'text',240,true,'street-address'],
              ['postcode',t('Postal code','Почтовый индекс'),'text',40,false,'postal-code']].map(([name,label,type,max,required,auto]) =>
              h('label',null,label,h('input',{type,name,maxlength:max,required,autocomplete:auto}))),
            h('button',{type:'submit',disabled:true,'data-checkout':''},t('Send order','Отправить заказ')),
            h('p',null,t('Payment is not taken online. We will confirm availability, delivery and payment by email.','Оплата на сайте не принимается. Наличие, доставку и оплату подтвердим по электронной почте.')))] : [
          h('button',{type:'button',disabled:true,'data-checkout':''},t('Place demo order','Оформить демо-заказ')),
          h('p',null,t('Demonstration only. No payment or shipment.', 'Демонстрация. Без оплаты и отправки.'))]),
          h('p',{'data-status':'',role:'status',class:'sprint-status'}))),
      h('button',{type:'button',class:'sprint-mobile-basket','data-view-basket':''},t('View basket','Открыть корзину'),' · ',h('span',{'data-mobile-total':''},money(0))),
      script ? h('script',null,raw(script)) : null);
  };
}
