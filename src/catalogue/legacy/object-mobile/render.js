import { ruColours, ruText, ruUnits } from './ru.js';

export function makeObjectRenderer(h,raw,css,script) {
  return (section,ctx) => {
    const p=section.props;
    const view=p.fieldView;
    const collection=id=>(ctx.site.collections.find(item=>item.id===id)?.items||[]).filter(item=>!item.draft);
    const brands=collection('object-brands');
    const products=collection('object-products');
    const edits=collection('object-edits');
    const selected=products.find(item=>item.slug===p.fieldItem);
    const selectedBrand=brands.find(item=>item.slug===p.fieldItem);
    const selectedEdit=edits.find(item=>item.slug===p.fieldItem);
    const en=value=>ctx.str(value) || '';
    const t=(en,ru)=>String(ctx.locale||'').startsWith('ru')?ru:en;
    const colourName=colour=>t(colour,ruColours[colour]||colour);
    const memory=size=>t(size,ruUnits(size));
    const brand=item=>en(brands.find(b=>b.slug===item.data.brand)?.data.title) || item.data.brand;
    const el=(type,cls,...children)=>h(type,{class:cls},...children);
    const link=(slug,label,cls,attrs={})=>h('a',{href:ctx.href('/'+slug),class:cls,...attrs},label);
    const button=(action,text,attrs={})=>h('button',{type:'button','data-fs-action':action,...attrs},text);
    const title=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const name=selected?en(selected.data.title):selectedBrand?en(selectedBrand.data.title):selectedEdit?en(selectedEdit.data.title):ctx.text(section,'heading',p.heading);
    const intro=selected?en(selected.data.summary):selectedBrand?en(selectedBrand.data.summary):selectedEdit?en(selectedEdit.data.summary):ctx.text(section,'subheading',p.subheading);
    const money=value=>'$'+(Number(value)||0).toFixed(2);
    const nav=[['phones',t('Phones','Смартфоны')],['cases',t('Cases','Чехлы')],['charging',t('Charging','Зарядки')],['audio',t('Audio','Аудио')],['new-in',t('New In','Новинки')]];
    const navLinks=()=>nav.map(([key,label])=>link(key,label,null,{'aria-current':(p.fieldSlug===key||(view==='home'&&key==='new-in'))?'page':undefined}));
    const media=(image,priority=false,attrs={})=>image?.src?h('img',{src:ctx.asset(image.src),alt:en(image.alt),loading:priority?'eager':'lazy',...attrs}):null;
    const parseVariants=value=>String(value||'').split(';').map(row=>row.split('|').map(part=>part.trim())).filter(([color,size,stock])=>color&&size&&/^\d+$/.test(stock)).map(([color,size,stock])=>({color,size,stock:Math.min(999,Number(stock))}));
    const variants=item=>parseVariants(item.data.variants).filter((v,i,list)=>list.findIndex(x=>x.color===v.color&&x.size===v.size)===i);
    const purchasable=item=>!['upcoming','sold-out'].includes(item.data.release);
    const modelSelect=()=>h('label',{class:'om-model'},t('Your exact phone model','Ваша модель телефона'),
      h('select',{'data-om-model':''},h('option',{value:''},t('Choose model','Выберите модель')),
        ...products.filter(item=>item.data.category==='phones').map(item=>h('option',{value:item.slug},en(item.data.title)))));
    const compatibility=item=>item.data.category==='phones'?null:h('div',{'data-om-fit':item.slug,role:'status'});
    const compare=item=>item.data.category==='phones'?button('compare',t('Add to compare','Добавить к сравнению'),{'data-item':item.slug,'aria-pressed':'false',class:'fs-quiet'}):null;
    const card=(item,release=false)=>h('article',{class:'fs-card','data-fs-card':item.slug},
      link((release?'launch-':'product-')+item.slug,media(item.data.image),'fs-card-img',{'aria-label':t('View ','Открыть: ')+en(item.data.title)}),
      el('div','fs-card-copy',h('strong',null,brand(item)),link((release?'launch-':'product-')+item.slug,en(item.data.title)),
        h('span',null,money(item.data.price)),compare(item),compatibility(item),release?h('small',null,item.data.releaseDate||t('Example release · ','Пример релиза · ')+t(item.data.release,({'upcoming':'скоро','live':'в продаже','sold-out':'распродано'})[item.data.release]||item.data.release)):null,
        button('save-item',t('Save','В избранное'),{'data-item':item.slug,'aria-pressed':'false','class':'fs-quiet'})));
    const grid=(items,release=false)=>el('div','fs-grid',...items.map(item=>card(item,release)));
    const choice=(label,values,name,text=value=>value)=>h('label',null,label,h('select',{name},h('option',{value:''},t('All','Все')),...values.map(value=>h('option',{value},text(value)))));
    const filters=items=>h('form',{'data-fs-filter':'',class:'fs-filters'},
      h('label',null,t('Search','Поиск'),h('input',{name:'query',type:'search',placeholder:t('Item, brand or reference','Товар, бренд или артикул')})),
      choice(t('Brand','Бренд'),[...new Set(items.map(brand))],'brand'),
      choice(t('Memory in stock','Память в наличии'),[...new Set(items.flatMap(item=>variants(item).map(v=>v.size)).filter(size=>size!=='-'))],'size',memory),
      choice(t('Colour','Цвет'),[...new Set(items.flatMap(item=>variants(item).map(v=>v.color)))],'colour',colourName),
      choice(t('Max price','Цена до'),['75','100','150','200'],'maxPrice',value=>t(value,'$'+value)),
      h('label',null,t('Sort','Сортировка'),h('select',{name:'sort'},...[['Featured','Рекомендуемые'],['Price low to high','Сначала дешевле'],['Price high to low','Сначала дороже'],['Name','По названию']].map(([value,ru])=>h('option',{value},t(value,ru))))),
      button('reset',t('Clear filters','Сбросить фильтры')));
    const listing=items=>h('div',{'data-fs-listing':''},
      h('details',{class:'fs-filter-drawer'},h('summary',null,t('Filter & sort','Фильтры и сортировка')),filters(items)),
      h('p',{'data-fs-count':'',role:'status'},items.length+t(' items',' товаров')),
      h('p',{'data-fs-empty':'',hidden:true},t('No matches. Try a shorter search or clear a brand, size or colour.','Ничего не найдено. Сократите запрос или сбросьте бренд, размер или цвет.')),
      grid(items));
    const options=(item,look=false)=>h('div',{class:'fs-choices','data-fs-choice':item.slug},
      look?h('label',{class:'fs-check'},h('input',{type:'checkbox','data-fs-include':'',checked:true}),t('Include ','Добавить: ')+en(item.data.title)):null,
      h('p',null,item.data.category==='phones'?t('Choose colour and memory','Выберите цвет и память'):t('Choose colour','Выберите цвет')),
      ...[...new Set(variants(item).map(v=>v.color))].map(color=>el('div','fs-colour',h('span',null,colourName(color)),
        ...variants(item).filter(v=>v.color===color).map(v=>button('variant',v.size==='-'?t('Select colour','Выбрать цвет'):memory(v.size),{
          class:'fs-option','data-color':v.color,'data-size':v.size,'aria-pressed':'false',
          'aria-label':colourName(v.color)+' '+(v.size==='-'?t('option','вариант'):memory(v.size))+(v.stock&&purchasable(item)?t(' — in stock',' — в наличии'):t(' — unavailable',' — нет в наличии')),
          'data-unavailable':v.stock&&purchasable(item)?undefined:'true',
        })))),
      h('p',{'data-fs-choice-status':'',role:'status'}),
      look?null:button('add',t('Add to bag','В корзину'),{class:'fs-primary','data-item':item.slug,disabled:true}),
      look?null:button('notify',t('Save availability alert','Сообщить о поступлении'),{class:'fs-quiet','data-item':item.slug,hidden:true}));
    const related=(item)=>grid(products.filter(other=>other.slug!==item.slug && other.data.category===item.data.category).slice(0,3));
    const product=item=>{
      const release=view==='launch' && item.data.release;
      return [
        el('div','fs-product',
          el('div','fs-gallery',media(item.data.image,true,{'data-fs-main-image':''}),item.data.image?h('a',{href:ctx.asset(item.data.image.src),target:'_blank',rel:'noopener'},t('View full image','Открыть фото целиком')):null,
            item.data.detailImage?.src?button('gallery',t('Detail view','Детали'),{'data-image':ctx.asset(item.data.detailImage.src)}):null,
            item.data.image?.src?button('gallery',t('Product view','Товар целиком'),{'data-image':ctx.asset(item.data.image.src)}):null),
          el('div','fs-panel',h('p',null,brand(item)),h('p',{class:'fs-price'},money(item.data.price)),
            release?h('p',{class:'fs-release'},t(({'upcoming':'Upcoming','live':'Available now','sold-out':'Sold out'})[release],({'upcoming':'Скоро','live':'В продаже','sold-out':'Распродано'})[release])+' · '+(item.data.releaseDate||t('Example release','Пример релиза'))):null,
            h('p',null,en(item.data.details)),h('p',null,en(item.data.fit)),
            item.data.category==='phones'?el('div','fs-links',compare(item),link('compare',t('Compare phones','Сравнить телефоны')),link('shop-the-look',t('Complete Your Setup','Соберите комплект'),'fs-primary',{'data-om-use-device':item.slug})):modelSelect(),
            compatibility(item),item.data.category==='phones'?link('compatibility',t('Find accessories for this phone','Аксессуары для этого телефона'),null,{'data-om-use-device':item.slug}):link('compatibility',t('See compatible alternatives','Совместимые альтернативы')),
            options(item),button('save-item',t('Save to favourites','В избранное'),{'data-item':item.slug,'aria-pressed':'false',class:'fs-quiet'}),
            el('div','fs-links',link('delivery',t('Delivery','Доставка')),link('returns',t('Returns','Возврат'))))),
        h('h2',null,t('Related products','Похожие товары')),related(item),
      ];
    };
    const currentEdit=selectedEdit?products.filter(item=>String(selectedEdit.data.products).split(',').map(code=>code.trim()).includes(item.slug)):[];
    const cartContents=()=>[h('div',{'data-fs-bag':''}),h('p',{'data-fs-total':'','class':'fs-price',role:'status'})];
    const receipt=()=>h('div',{'data-fs-receipt':'',class:'fs-panel'});
    // Lead contract v1: on an exported site the checkout sends the order to /admin (no online payment).
    const lead=ctx.lead?ctx.lead('order-request'):null;
    const checkout=()=>el('div','fs-product',h('form',{'data-fs-checkout':'',class:'fs-panel',method:'post',...(lead?lead.attrs:{})},...(lead?lead.hidden:[]),
      h('p',null,lead?t('Payment is not taken online. Send the order and we will confirm availability, delivery and payment by email.','Оплата на сайте не принимается. Отправьте заказ — наличие, доставку и оплату подтвердим по электронной почте.'):t('Use fictional details. This demo never takes card details or sends an order.','Используйте вымышленные данные. Демо не принимает данные карт и не отправляет заказ.')),
      ...[['name',t('Contact name','Контактное лицо'),'text',140],['email',t('Email','Эл. почта'),'email',160],['address',t('Delivery address','Адрес доставки'),'text',240],['postcode',t('Postal code','Почтовый индекс'),'text',40]].map(([key,label,type,max])=>h('label',null,label,h('input',{type,name:key,required:!lead||key!=='postcode',maxlength:lead?max:140}))),
      lead?null:h('label',{class:'fs-check'},h('input',{type:'checkbox',name:'failure'}),t('Simulate a payment failure','Смоделировать сбой оплаты')),
      h('p',{'data-fs-payment-error':'',hidden:true,role:'alert'},lead?t('The order was not sent. Your bag and details are still here — please try again.','Заказ не отправлен. Корзина и данные сохранены — попробуйте ещё раз.'):t('Demo payment failed. Your basket and delivery details are still here. Clear the simulation option to retry.','Демо-оплата не прошла. Корзина и данные доставки сохранены. Снимите отметку сбоя и повторите.')),
      h('button',{type:'submit',class:'fs-primary'},lead?t('Send order','Отправить заказ'):t('Pay in demo','Оплатить (демо)')),link('confirmation',t('View confirmation','Перейти к подтверждению'),null,{'data-fs-confirm-link':'',hidden:true})),
      el('aside','fs-panel',h('h2',null,t('Order summary','Ваш заказ')),...cartContents(),link('bag',t('Edit bag','Изменить корзину'))));
    let content;
    switch(view) {
      case 'home':
        content=[el('div','fs-home',
          h('div',{class:'fs-home-copy',style:'--fs-hero:'+(/^#[0-9a-f]{6}$/i.test(p.fieldColour||'')?p.fieldColour:'#1742f5')},
            h(title,ctx.field(section,'heading'),name),link('seasonal',ctx.text(section,'fieldCTA',p.fieldCTA)||t('Shop the collection','Смотреть коллекцию'),'fs-home-cta',ctx.field(section,'fieldCTA'))),
          ...[['o1',p.image],['clear-case',p.fieldHeroSecond]].map(([id,image])=>{
            const item=products.find(product=>product.slug===id);
            return el('article','om-hero-item',link('product-'+id,media(image,true),'fs-hero-image',{'aria-label':item?en(item.data.title):t('Featured product','Избранный товар')}),
              item?el('div','om-hero-caption',link('product-'+id,en(item.data.title)),h('strong',null,money(item.data.price))):null);
          })),
          el('div','fs-heading-row',h('h2',null,t('New in mobile','Новинки')),link('new-in',t('View all','Смотреть все'))),
          grid(['o2','silicone-case','charger','buds'].map(id=>products.find(item=>item.slug===id)).filter(Boolean)),
          link('seasonal',t('Explore the seasonal collection','Сезонная коллекция'),'fs-primary'),link('shop-the-look',t('Complete Your Setup','Соберите комплект'),'fs-quiet')];
        break;
      case 'catalog':
        content=[listing(products.filter(item=>['phones','cases','charging','audio'].includes(p.fieldSlug)?item.data.category===p.fieldSlug:true))];
        break;
      case 'compare': content=[h('label',{class:'fs-check'},h('input',{type:'checkbox','data-om-differences':''}),t('Only differences','Только различия')),h('div',{'data-om-comparison':''}),link('phones',t('Browse smartphones','Смотреть смартфоны'))];break;
      case 'compatibility': content=[modelSelect(),h('p',null,t('Check exact fit and charging limits. Choose a device to see results.','Проверьте точную совместимость и ограничения зарядки. Выберите устройство, чтобы увидеть результат.')),h('label',{class:'fs-check'},h('input',{type:'checkbox','data-om-fit-only':''}),t('Show only compatible products','Только совместимые товары')),grid(products.filter(item=>item.data.category!=='phones'))];break;
      case 'warranty': content=[h('p',null,t('Example warranty information. Replace with your actual coverage and contact details.','Пример условий гарантии. Замените их своими условиями и контактами.')),link('returns',t('Returns','Возврат'))];break;
      case 'search': content=[listing(products)]; break;
      case 'brand': content=[listing(products.filter(item=>item.data.brand===p.fieldItem))]; break;
      case 'brands':
        content=[el('div','fs-grid',...brands.slice().sort((a,b)=>en(a.data.title).localeCompare(en(b.data.title))).map(item=>el('section','fs-panel',h('h2',null,link('brand-'+item.slug,en(item.data.title))),h('p',null,en(item.data.summary)))) )];
        break;
      case 'product':
      case 'launch': content=selected?product(selected):[h('p',null,t('This item is no longer in the catalogue.','Этого товара больше нет в каталоге.')),link('new-in',t('Browse new items','Смотреть новинки'))]; break;
      case 'releases':
        content=['upcoming','live','sold-out'].flatMap(status=>[h('h2',null,t(({'upcoming':'Upcoming','live':'Available','sold-out':'Archive'})[status],({'upcoming':'Скоро','live':'В продаже','sold-out':'Архив'})[status])),grid(products.filter(item=>item.data.release===status),true)]);
        break;
      case 'seasonal': content=[grid(currentEdit),link('shop-the-look',t('Complete Your Setup','Соберите комплект'),'fs-primary')]; break;
      case 'shop-the-look':
        content=[modelSelect(),el('div','fs-look',...currentEdit.map(item=>el('section','fs-panel',media(item.data.image),h('h2',null,link('product-'+item.slug,en(item.data.title))),h('p',null,money(item.data.price)),compatibility(item),options(item,true)))),
          h('p',{'data-fs-look-total':'',class:'fs-price',role:'status'}),button('add-look',t('Add selected items','Добавить выбранное'),{class:'fs-primary'})];
        break;
      case 'wishlist': content=[h('div',{'data-fs-wishlist':''},grid(products)),h('p',{'data-fs-wishlist-empty':'',hidden:true},t('No saved items yet.','В избранном пока ничего нет.')),link('new-in',t('Continue shopping','Продолжить покупки'))]; break;
      case 'bag': content=[...cartContents(),link('new-in',t('Continue shopping','Продолжить покупки')),link('checkout',t('Guest checkout','Оформить без регистрации'),'fs-primary',{'data-fs-to-checkout':''})]; break;
      case 'checkout': content=[checkout()]; break;
      case 'confirmation': content=[receipt(),link('tracking',t('Track your order','Отследить заказ'),'fs-primary'),link('new-in',t('Continue shopping','Продолжить покупки'))]; break;
      case 'tracking': content=[receipt(),h('ol',null,...[t('Order received','Заказ принят'),t('Preparing shipment','Готовим к отправке'),t('In transit','В пути'),t('Delivered','Доставлен')].map((label,i)=>h('li',null,label+(i===0?(lead?t(' — current status',' — текущий статус'):t(' — current demo status',' — текущий демо-статус')):'')))),link('delivery',t('Delivery help','Помощь с доставкой'))]; break;
      case 'account': content=[receipt(),h('p',null,lead?t('Orders sent from this browser session are shown here. We confirm every order by email.','Здесь видны заказы, отправленные в этой сессии браузера. Каждый заказ мы подтверждаем по электронной почте.'):t('Demo orders are visible in this browser session.','Демо-заказы видны только в этой сессии браузера.')),link('tracking',t('Track latest order','Отследить последний заказ'))]; break;
      case 'delivery': content=[h('p',null,t('Example US delivery: $5.00, or free from $100. Example delivery time: 2–4 business days.','Пример доставки по США: $5.00, бесплатно от $100. Пример срока: 2–4 рабочих дня.')),link('tracking',t('Track order','Отследить заказ')),link('returns',t('Returns information','Условия возврата'))]; break;
      case 'returns': content=[h('p',null,t('Example policy: return eligible unworn items within 30 days, in their original packaging. Store owners must provide their own return terms.','Пример правил: неношеные товары можно вернуть в течение 30 дней в оригинальной упаковке. Владелец магазина указывает собственные условия возврата.')),link('account',t('Find order','Найти заказ')),link('delivery',t('Delivery information','Условия доставки'))]; break;
      case 'size-guide': content=[h('h2',null,t('Footwear','Обувь')),h('p',null,t('Measure both feet heel to toe. Example: 265 mm corresponds to EU 42 in the Mesh Runner. Check the model’s own fit notes.','Измерьте обе стопы от пятки до кончиков пальцев. Пример: 265 мм соответствуют EU 42 у Mesh Runner. Сверьтесь с рекомендациями по посадке конкретной модели.')),h('h2',null,t('Clothing','Одежда')),h('p',null,t('Compare chest, waist, sleeve and back length with a garment you own. Use the selected brand’s measurements.','Сравните обхват груди, талии, длину рукава и спинки с вещью, которая у вас есть. Ориентируйтесь на таблицу размеров выбранного бренда.')),h('h2',null,t('Accessories','Аксессуары')),h('p',null,t('Compare the product’s dimensions, capacity and strap length.','Сравните размеры, вместимость и длину ремня.')),link('footwear',t('Browse footwear','Смотреть обувь'))]; break;
      default: content=[link('new-in',t('Continue shopping','Продолжить покупки'))];
    }
    const config={
      view,device:view==='compatibility'?p.fieldItem:null,key:ctx.site.id,...(lead?{live:true}:{}),
      ...(t(false,true)?{colours:ruColours}:{}),
      products:products.map(item=>({id:item.slug,title:en(item.data.title),summary:en(item.data.summary),brand:brand(item),
        category:item.data.category,spec:String(item.data.spec||'').split('|').map(value=>t(value,ruUnits(value))),compat:String(item.data.compat||'').split(';').map(rule=>rule.split('|').map((part,index)=>index===2?t(part,ruText[part]||part):part)),price:Math.max(0,Number(item.data.price)||0),variants:variants(item),available:purchasable(item),
        href:ctx.href('/product-'+item.slug),image:item.data.image?.src?ctx.asset(item.data.image.src):''})),
    };
    // Keep JSON safe inside both HTML and Next SSR script elements.
    const data=JSON.stringify(config).replace(/</g,'\\u003c').replace(/&/g,'\\u0026');
    return h('section',{class:'object-mobile','data-object-mobile':'','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      h('header',{class:'fs-header'},
        link('','OBJECT MOBILE','fs-logo'),
        h('nav',{class:'fs-desktop','aria-label':t('Store navigation','Навигация магазина')},...navLinks()),
        h('details',{class:'fs-mobile'},h('summary',null,t('Menu','Меню')),h('nav',{'aria-label':t('Mobile store navigation','Мобильная навигация магазина')},...navLinks())),
        el('div','fs-tools',link('search',t('Search','Поиск')),link('account',t('Account','Аккаунт')),link('bag',t('Bag','Корзина'),null,{'data-fs-bag-link':''}))),
      el('div',view==='home'?'fs-main fs-home-main':'fs-main',
        view==='home'?null:el('div','fs-page-title',link('',t('Home','Главная')),h(title,selected||selectedBrand||selectedEdit?null:ctx.field(section,'heading'),name),h('p',selected||selectedBrand||selectedEdit?null:ctx.field(section,'subheading'),intro)),
        ...content,h('p',{'data-fs-status':'',role:'status',class:'fs-status'})),
      el('footer','fs-footer',h('p',null,lead?t('Prices and availability are confirmed by email after you send an order.','Цены и наличие подтверждаем по электронной почте после отправки заказа.'):t('DEMONSTRATION · Prices, stock, specifications and release dates are examples.','ДЕМОНСТРАЦИЯ · Цены, остатки, характеристики и даты релизов — примеры.')),link('wishlist',t('Saved items','Избранное')),link('compatibility',t('My phone','Мой телефон')),link('compare',t('Compare','Сравнение')),link('warranty',t('Warranty','Гарантия')),link('delivery',t('Delivery','Доставка')),link('returns',t('Returns','Возврат'))),
      h('script',{type:'application/json','data-fs-config':''},raw(data)),
      script?h('script',null,raw(script)):null);
  };
}
