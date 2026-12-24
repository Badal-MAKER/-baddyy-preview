import {nav,pages,actions} from './catalogue.js';

export function makeRenderer(h,raw,css,script){
  return (section,ctx)=>{
    const p=section.props;
    const locale=ctx.locale==='ru'?'ru':'en';
    const t=(en,ru)=>locale==='ru'?ru:en;
    const {prismView:view,prismSlug:slug,prismItem:key}=p;
    const str=value=>ctx.str(value)||'';
    const el=(tag,cls,...children)=>h(tag,{class:cls},...children);
    const url=slug=>ctx.href('/'+slug);
    const link=(slug,label,cls)=>h('a',{href:url(slug),class:cls},label);
    const img=(value,alt)=>value?.src?h('img',{src:ctx.asset(value.src),alt:str(value.alt)||alt}):null;
    const read=key=>(ctx.site.collections.find(c=>c.id==='prism-'+key)?.items||[]).filter(i=>!i.draft).map(i=>({...i.data,id:i.slug}));
    const entries=key=>read(key).map(r=>({id:r.id,title:str(r.title),summary:str(r.summary)}));
    const needs=entries('needs'), ingredients=entries('ingredients'), brands=entries('brands'), guides=entries('guides');
    const title=(items,id)=>items.find(item=>item.id===id)?.title||id;
    const tags=value=>String(value||'').split(',').map(s=>s.trim()).filter(Boolean);
    const opts=value=>String(value||'').split(';').map(s=>s.trim().split('|')).filter(([ml,stock])=>/^\d+$/.test(ml)&&/^\d+$/.test(stock)).map(([ml,stock])=>({ml,stock:Number(stock)}));
    const products=read('products').map(x=>({...x,title:str(x.title),summary:str(x.summary),price:Math.max(0,Number(x.price)||0),needs:tags(x.needs),ingredients:tags(x.ingredients),variants:opts(x.variants),imageUrl:x.image?.src?ctx.asset(x.image.src):'',href:url('product-'+x.id)}));
    const product=products.find(x=>x.id===key);
    const format=value=>locale==='en'?'US$ '+value.toFixed(2):new Intl.NumberFormat(locale,{style:'currency',currency:'USD'}).format(value);
    const button=(label,action,attrs={})=>h('button',{type:'button','data-pb-action':action,...attrs},label);
    const primary='pb-primary';
    const heading=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const navLinks=nav.map(([slug,en,ru])=>link(slug,t(en,ru)));
    const card=x=>h('article',{class:'pb-card','data-pb-card':x.id},el('div','pb-card-image',link('product-'+x.id,img(x.image,x.title),'pb-photo'),x.needs.length?h('span',{class:'pb-tag'+(x.needs[0]==='radiance'?' pb-tag-lilac':'')},title(needs,x.needs[0])):null),
      el('div','pb-card-copy',link('product-'+x.id,x.title),h('small',null,x.summary),h('strong',null,format(x.price)),
      h('small',{'data-pb-reason':''}),el('div','pb-card-actions',h('a',{href:url('product-'+x.id),class:'pb-primary','aria-label':t('Quick Add: choose size','В корзину: выбрать объём')},t('♧  Quick Add','♧  В корзину')),
      button('♡','save',{'data-id':x.id,'aria-label':t('Save product','Сохранить товар')+': '+x.title,'aria-pressed':'false'}))));
    const grid=items=>el('div','pb-grid',items.map(card));
    const choices=(name,label,options)=>h('label',null,label,h('select',{name},
      h('option',{value:''},t('Any','Любой')),options.map(x=>h('option',{value:x.id},x.title))));
    const listing=(items,finder=false)=>h('div',{'data-pb-list':'',class:'pb-listing'+(view==='home'?' pb-home-listing':'')},
      h('details',{class:'pb-filters',open:view!=='home'},h('summary',null,t('Filter','Фильтры')),
        h('form',{'data-pb-form':'filters',role:'search'},
          h('label',null,t('Search','Поиск'),h('input',{name:'query',type:'search',placeholder:t('Product, brand or ingredient','Товар, бренд или ингредиент')})),
          choices('need',t('Skin need','Задача'),needs),choices('ingredient',t('Ingredient','Ингредиент'),ingredients),
          choices('brand',t('Brand','Бренд'),brands),h('label',null,t('Max price, USD','Макс. цена, USD'),h('input',{name:'budget',type:'number',min:0,step:1})),
          choices('sort',t('Sort','Сортировка'),[{id:'low',title:t('Price: low to high','Сначала дешевле')},{id:'high',title:t('Price: high to low','Сначала дороже')}]),
          h('button',{class:primary,type:'submit'},finder?t('See matches','Показать результаты'):t('Apply filters','Применить')),
          button(t('Clear all','Сбросить'),'reset'))),
      el('div','pb-results',el('div','pb-results-toolbar',h('p',{'data-pb-count':'',role:'status'}),
        h('label',null,t('Sort by','Сортировка'),h('select',{'data-pb-sort':'','aria-label':t('Sort by','Сортировка')},h('option',{value:''},t('Most relevant','По релевантности')),
          h('option',{value:'low'},t('Price: low to high','Сначала дешевле')),h('option',{value:'high'},t('Price: high to low','Сначала дороже'))))),
        h('div',{'data-pb-empty':'',hidden:true},h('p',{'data-pb-hint':''}),
        button(t('Relax suggested filter','Ослабить предложенный фильтр'),'relax')),grid(items)));
    const directory=(items,prefix)=>el('div','pb-directory',items.map(x=>h('article',null,h('h2',null,link(prefix+x.id,x.title)),h('p',null,x.summary))));
    const productView=()=>el('div','pb-product',el('div','pb-photo',img(product.image,product.title)),el('div','pb-product-copy',
      h('p',null,link('brand-'+product.brand,title(brands,product.brand))),h('strong',null,format(product.price)),
      h('form',{'data-pb-form':'add'},h('label',null,t('Size','Объём'),h('select',{name:'size',required:true},
        h('option',{value:''},t('Choose a size','Выберите объём')),
        product.variants.map(v=>h('option',{value:v.ml},v.ml+t(' ml',' мл')+(v.stock?'':t(' · Out of stock',' · Нет в наличии')))))),
        h('p',{'data-pb-stock':'',role:'status'}),h('button',{type:'submit',class:primary},t('Add to bag','В корзину')),
        button(t('Save','В избранное'),'save',{'data-id':product.id,'aria-pressed':'false'})),
      h('h2',null,t('Ingredients (INCI)','Состав (INCI)')),h('p',null,product.inci),
      el('div','pb-chips',product.ingredients.map(id=>link('ingredient-'+id,title(ingredients,id)))),
      h('p',null,link('delivery',t('Delivery','Доставка')),' · ',link('returns',t('Returns','Возвраты')))));
    const customerField=(name,label,auto,type='text')=>h('label',null,label,h('input',{name,type,autocomplete:auto,required:true,maxlength:160}));
    const content={
      home:()=>[
        el('div','pb-hero',el('div','pb-hero-copy',h(heading,ctx.field(section,'heading'),ctx.text(section,'heading',p.heading)),
          h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading))),
          p.prismPhoto0?.src
            ?el('div','pb-hero-media',...Array.from({length:5},(_,i)=>el('div','pb-tile',img(p['prismPhoto'+i],''))))
            :el('div','pb-hero-media pb-legacy-media',img(p.image,'')),
          el('div','pb-hero-action',link('finder',(str(p.prismCTA)||t('Shop by My Skin Need','Подобрать уход'))+' →',primary),
            h('p',{class:'pb-note'},'✦ ',str(p.prismNote)||t('Personalized picks for your routine','Подборка для вашего ухода')))),
        el('div','pb-need-bar',h('h2',null,t('Find Products for Your Skin Needs','Средства для вашей задачи ухода')),
          link('finder',t('View all','Смотреть все'),'pb-view-all'),
          el('div','pb-chips',needs.map(x=>h('a',{href:url('finder')+'#need='+encodeURIComponent(x.id)},x.title)))),
        listing(products.slice(0,3))],
      finder:()=>listing(products,true),
      catalogue:()=>listing(['search','new-in','deals'].includes(slug)?products:products.filter(x=>x.category===slug)),
      directory:()=>directory({brands,ingredients,guides}[slug]||[],{brands:'brand-',ingredients:'ingredient-',guides:'guide-'}[slug]),
      brand:()=>listing(products.filter(x=>x.brand===key)),
      ingredient:()=>listing(products.filter(x=>x.ingredients.includes(key))),
      guide:()=>[link('finder',t('Find a product for your routine','Подобрать средство'),primary),h('h2',null,t('Related products','Связанные товары')),grid(products.filter(x=>key==='read-a-label'?x.ingredients.length:x.needs.includes('barrier')))],
      product:()=>product?productView():h('p',null,t('Product unavailable','Товар недоступен')),
      wishlist:()=>h('div',{'data-pb-wishlist':''},h('p',{'data-pb-wishlist-empty':''},t('No saved products yet.','Список избранного пока пуст.')),grid(products)),
      bag:()=>[h('div',{'data-pb-lines':''}),h('p',{'data-pb-total':''}),h('div',{'data-pb-checkout':''},link('checkout',t('Continue to checkout','Перейти к оформлению'),primary))],
      checkout:()=>[
        h('p',{'data-pb-total':''}),h('form',{'data-pb-form':'checkout',class:'pb-checkout'},
          h('p',null,t('Demo only. Use sample details. No payment is collected.','Демо. Используйте вымышленные данные. Деньги не списываются.')),
          customerField('name',t('Full name','Имя и фамилия'),'name'),
          customerField('email',t('Email','Электронная почта'),'email','email'),
          customerField('address',t('Delivery address','Адрес доставки'),'street-address'),
          h('label',null,h('input',{name:'fail',type:'checkbox'}),' ',t('Simulate a payment error','Смоделировать ошибку оплаты')),
          h('button',{class:primary,type:'submit'},t('Pay in demo','Оплатить в демо')))],
      confirmation:()=>[h('p',{'data-pb-order':''}),link('tracking',t('Open tracking','Отследить заказ'),primary)],
      tracking:()=>h('p',{'data-pb-order':''}),
      info:()=>h('p',null,slug==='delivery'?t('Demo: standard delivery in 3–5 business days, $5 or free from $50.','Демо: доставка за 3–5 рабочих дней, $5 или бесплатно от $50.'):
        t('Demo: unopened products can be returned within 30 days. Contact the shop with your order number.','Демо: нераспечатанные товары можно вернуть в течение 30 дней. Сообщите магазину номер заказа.')),
    };
    const page=pages.find(x=>x[0]===slug)||pages[0];
    const data=JSON.stringify({locale,slug,view,product:key,key:ctx.site.id,needs,ingredients,brands,products,
      confirmation:url('confirmation')}).replace(/</g,'\\u003c').replace(/&/g,'\\u0026');
    return h('section',{class:'prism-beauty',lang:locale,'data-prism-beauty':'','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      h('header',{class:'pb-header'},link('','03 PRISM BEAUTY','pb-logo'),
        h('nav',{class:'pb-desktop','aria-label':t('Shop','Магазин')},navLinks),
        h('details',{class:'pb-mobile'},h('summary',{'aria-label':t('Menu','Меню')},h('span',{'aria-hidden':'true',class:'pb-menu-icon'},'☰')),h('nav',null,navLinks)),
        el('div','pb-tools',
          h('a',{href:url('search'),'aria-label':t('Search','Поиск'),class:'pb-tool-search'},h('span',{'aria-hidden':'true'},'⌕')),
          h('a',{href:url('wishlist'),'aria-label':t('Saved','Избранное'),class:'pb-tool-heart'},h('span',{'aria-hidden':'true'},'♡')),
          h('a',{href:url('bag'),'data-pb-bag':'',class:'pb-tool-bag'},t('Bag','Корзина')),
          h('a',{href:ctx.languageLink?.(locale==='ru'?'en':'ru',slug)||t('/ru/'+(slug?slug+'/':''),'/'+(slug?slug+'/':'')),hreflang:t('ru','en'),lang:t('ru','en')},t('RU','EN')))),
      el('div','pb-promo',link('deals',str(p.prismPromo)||t('This Week’s Offers','Предложения недели')),
        h('span',{class:'pb-promo-sub'},t('Curated picks for your daily routine','Подборка для ежедневного ухода')),
        h('span',{class:'pb-promo-meter','aria-hidden':'true'},h('span',null)),
        h('span',{class:'pb-promo-count'},t('Weekly edit','Подборка'))),
      el('main','pb-main',view==='home'?null:el('div','pb-title',link('',t('Home','Главная')),
        h(heading,ctx.field(section,'heading'),ctx.text(section,'heading',p.heading)),
        h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading))),
      content[view]?.(),
      h('p',{'data-pb-status':'',role:'status',class:'pb-status'})),
      h('footer',{class:'pb-footer'},link('ingredients',t('Ingredients','Ингредиенты')),link('guides',t('Guides','Гайды')),link('delivery',t('Delivery','Доставка')),link('returns',t('Returns','Возвраты')),link('tracking',t('Tracking','Отслеживание')),
        h('p',null,t('Demonstration · Prices, stock and product details are examples.','Демонстрация · Цены, остатки и характеристики приведены для примера.')),
        h('details',null,h('summary',null,t('About this screen','Об этом экране')),
          h('p',null,t('Purpose. ','Задача. '),t(page[3],page[4])),
          h('p',null,t('Navigation. Use the store menu, search or bag.','Навигация. Используйте меню магазина, поиск или корзину.')),
          h('p',null,t('Main action. ','Главное действие. '),t(...(actions[view]||actions.home))))),
      h('script',{type:'application/json','data-pb-config':''},raw(data)),script?h('script',null,raw(script)):null);
  };
}
