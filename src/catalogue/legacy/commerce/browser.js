export function runCommerce(makeState) {
  const start = () => document.querySelectorAll('[data-sc-store]:not([data-sc-ready])').forEach(init);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();

  function init(root) {
    root.dataset.scReady = 'true';
    const configNode = root.querySelector('[data-sc-config]');
    const work = root.querySelector('[data-sc-work]');
    if (!configNode) return;
    const cfg = JSON.parse(configNode.textContent);
    const productNode = root.querySelector('[data-sc-products]');
    const data = productNode ? JSON.parse(productNode.textContent || '[]') : cfg.products;
    const reviewsNode = root.querySelector('[data-sc-reviews]');
    const reviews = reviewsNode ? JSON.parse(reviewsNode.textContent || '[]') : cfg.reviews || [];
    const model = makeState(Array.isArray(data) ? data : []);
    const ru = cfg.locale === 'ru';
    const t = (en,translated) => ru ? translated : en;
    const demoQuery = document.querySelector('script[data-demo-search]')?.getAttribute('data-demo-search');
    let query = location.search;
    if (demoQuery) {
      try { query = decodeURIComponent(demoQuery); } catch { query = ''; }
    }
    const params = new URLSearchParams(query);
    const homeProduct = model.byId.get(cfg.primary) || model.products[0];
    const current = model.byId.get(cfg.item || params.get('sku')) || homeProduct;
    const path = key => cfg.links[key] || '/';
    const itemPath = product => cfg.itemLinks[product.id] || path('/item')+'?sku='+encodeURIComponent(product.id);
    const money = amount => new Intl.NumberFormat(ru?'ru-RU':'en-US',{style:'currency',currency:'USD'}).format(amount/100);
    const iconStatus = root.querySelector('[data-sc-status]');
    let noticeTimer;
    const message = text => {
      clearTimeout(noticeTimer);
      iconStatus.textContent = text;
      noticeTimer = setTimeout(()=>{ iconStatus.textContent=''; },3800);
    };
    const snapshot = kind => {
      try { return JSON.parse(localStorage.getItem(cfg.saveKey+':'+kind) || 'null'); }
      catch { return null; }
    };
    const save = (kind,value) => {
      try { localStorage.setItem(cfg.saveKey+':'+kind,JSON.stringify(value)); } catch { /* sandbox previews can block storage */ }
    };
    const initialRows = snapshot('cart');
    let lines = model.readCart(initialRows);
    const cartChanged = Array.isArray(initialRows) && JSON.stringify(initialRows)!==JSON.stringify(lines);
    const selectedMode = snapshot('settings') || {};
    let shipping = selectedMode.shipping === 'intl' ? 'intl' : 'local';
    let interval = ['2','4','8'].includes(selectedMode.interval) && cfg.mode==='supply' ? selectedMode.interval : '';
    const saveSettings = () => save('settings',{shipping,interval});
    const validURL = value => typeof value==='string' && /^(?:\/(?![\/\\])|https?:\/\/|data:image\/(?:png|webp|jpeg|gif);base64,)/i.test(value);
    const node = (tag,attrs,...children) => {
      const element=document.createElement(tag);
      for (const [key,value] of Object.entries(attrs || {})) {
        if (value==null || value===false) continue;
        if (key==='on') { for(const [type,listener] of Object.entries(value)) element.addEventListener(type,listener); }
        else if (key==='text') element.textContent=value;
        else element.setAttribute(key,value===true?'':String(value));
      }
      for (const child of children.flat(Infinity)) {
        if (child!=null && child!==false) element.append(child instanceof Node ? child : document.createTextNode(String(child)));
      }
      return element;
    };
    const el = (tag,cls,...content) => node(tag,cls?{class:cls}:null,...content);
    // replaceChildren() turns null into the text "null": optional parts are dropped first.
    const fill = (target,...content) => target.replaceChildren(...content.filter(x=>x!=null&&x!==false));
    const label = (name,input) => {
      if (!input.hasAttribute('aria-label')) input.setAttribute('aria-label',name);
      return el('label','sc-field',el('span','',name),input);
    };
    const button = (text,callback,secondary=false,attrs={}) => node('button',{type:'button',
      class:'sc-btn'+(secondary?' secondary':''),on:{click:callback},...attrs},text);
    const link = (text,href,cls='sc-link') => node('a',{href:validURL(href) || href.startsWith('#') ? href : '#',class:cls},text);
    const select = (choices,selected,attrs={}) => {
      const input=node('select',attrs,choices.map(([key,name])=>node('option',{value:key},name)));
      input.value=selected;
      return input;
    };
    const qty = (value=1,max=99,attrs={}) => node('input',{type:'number',min:'1',max:String(max),value:String(value),inputmode:'numeric',
      'aria-label':t('Quantity','Количество'),...attrs});
    const picture = source => validURL(source?.src) ? node('img',{src:source.src,alt:source.alt || '',class:'sc-card-photo',loading:'lazy',decoding:'async'}) : null;
    const setBag = () => {
      const total=lines.reduce((sum,line)=>sum+line.qty,0);
      for(const a of document.querySelectorAll('header a')) {
        if (a.getAttribute('href')!==path('/cart')) continue;
        let count=a.querySelector('[data-sc-count]');
        if (!count) {count=node('span',{'data-sc-count':'','aria-hidden':'true'});a.append(count);}
        count.textContent=' ('+total+')';
      }
    };
    const setCart = value => { lines=value;save('cart',value);setBag(); };
    const sum = () => lines.reduce((value,line)=>value+model.details(line).total,0);
    const stock = (product,option,colour) => Math.min(product.stock,option?.stock??Infinity,colour?.stock??Infinity);
    const firstAvailable = list => list.find(option=>option.stock!==0) || list[0];
    const available = (product,variantId,colourId) => stock(product,product.variants.find(v=>v.id===variantId),product.colours.find(v=>v.id===colourId))>0;
    const example = t('Demo prices and stock. Confirm delivery and payment with the shop.','Цены и остатки демонстрационные. Доставку и оплату подтверждает магазин.');
    const canSubmit = form => {
      const action=form.getAttribute('action');
      const email=form.getAttribute('data-wb-mailto') || '';
      return cfg.target==='preview' || (action&&action!=='#') || Boolean(email && !/@example\.(?:com|org|net)$/i.test(email));
    };
    for (const form of Array.from(document.forms).filter(form=>form.dataset.wbForm?.startsWith('shop-'))) {
      if(cfg.target!=='html'||canSubmit(form)) continue;
      const send=form.querySelector('button[type=submit]');
      if(send) send.disabled=true;
      const status=form.querySelector('.wb-form-status');
      if(status) status.textContent=t('Add your shop email or connect a form endpoint to receive requests.','Укажите почту магазина или подключите обработчик формы для приёма заявок.');
      form.addEventListener('submit',event=>{event.preventDefault();event.stopImmediatePropagation();},true);
    }
    const cartActions = () => el('div','sc-actions',link(t('View cart','В корзину'),path('/cart'),'sc-btn secondary'));
    function add(candidates) {
      let staged=lines;
      for (const line of candidates) {
        staged=model.addLine(staged,line);
        if (!staged) {
          message(t('This quantity or option is unavailable. Check the cart and choose again.','Такое количество или вариант недоступны. Проверьте корзину и измените выбор.'));
          return false;
        }
      }
      setCart(staged);
      message(t('Added to the cart.','Добавлено в корзину.'));
      return true;
    }
    const ordinary = (product, amount=1) => ({
      id:product.id,variant:firstAvailable(product.variants)?.id || '',colour:firstAvailable(product.colours)?.id || '',qty:amount,
    });
    const noticeLink = (product, option) => link(t('Notify me','Сообщить о наличии'),
      path('/notify')+'?selection='+encodeURIComponent([product.sku,option?.label].filter(Boolean).join(' / ')));
    function optionButtons(labelText, items, currentId, selectOption) {
      return node('div',{class:'sc-stack'},el('p','',labelText),
        node('div',{class:'sc-options',role:'group','aria-label':labelText},
          items.map(item=>{
            const swatch=item.colour ? node('span',{class:'sc-swatch',style:'background-color:'+item.colour,'aria-hidden':'true'}) : null;
            return node('button',{class:'sc-option',type:'button','aria-pressed':String(item.id===currentId),
              on:{click:event=>{
                for (const b of event.currentTarget.parentElement.querySelectorAll('button')) {
                  b.setAttribute('aria-pressed',String(b===event.currentTarget));
                }
                selectOption(item);
              }}},swatch,item.label,
              item.stock===0 ? el('small','sc-out',t('Sold out','Нет в наличии')) : null);
          })));
    }
    function selectProduct(title,products,selected,onSelect) {
      const chooser=select(products.map(p=>[p.id,p.name]),selected);
      chooser.addEventListener('change',()=>onSelect(model.byId.get(chooser.value)));
      return label(title,chooser);
    }
    function quoteBox(product, style, options={}) {
      let variant=firstAvailable(product.variants);
      let colour=firstAvailable(product.colours);
      const amount=qty(1, Math.max(1,Math.min(product.stock,99)));
      const price=el('p','sc-price');
      const note=el('p','sc-meta');
      const actionBox=el('div','sc-actions');
      const complements=el('div','sc-actions');
      const actions=el('div','sc-actions',actionBox,cartActions());
      const kit = style==='signal' && product.group!=='accessories'
        ? model.products.find(p=>p.id===(product.tag==='rca'?'rca-pair':'desk-kit')) : null;
      const kitSelect = kit ? select([
        ['',t('Device only','Только устройство')],[kit.id,kit.name+' (+ '+money(kit.price)+')'],
      ],'') : null;
      const inscription = style==='hearth' ? node('input',{type:'text',maxlength:'32',placeholder:t('For Nora','Для Норы'),'data-sc-inscription':''}) : null;
      const gift = style==='hearth' ? node('input',{type:'checkbox','data-sc-gift':''}) : null;
      const preview = style==='hearth' ? el('div','sc-drawing',node('span',{'data-sc-inscription-preview':''},'—')) : null;
      const shadeStudio = style==='dew' ? el('div','sc-stack') : null;
      const fitHelp = style==='terrain' && product.kind==='shoes';
      const length = fitHelp ? node('input',{type:'number',min:'210',max:'330',step:'1',value:'260',inputmode:'numeric','data-sc-length':''}) : null;
      const fitNote = fitHelp ? el('p','sc-meta') : null;
      const fitAction = fitHelp ? el('div','sc-actions') : null;
      const look = fitHelp ? select([['regular',t('Regular','Стандартная')],['roomy',t('More toe room','Свободнее в носке')]],'regular') : null;
      const light = style==='dew' ? select([['day',t('Daylight','Дневной')],['studio',t('Studio','Студийный')]],'day',{'data-sc-light':''}) : null;
      const selection = () => ({id:product.id,variant:variant?.id || '',colour:colour?.id || '',qty:Number(amount.value),
        custom:inscription?.value || '',gift:gift?.checked || false});
      const display = () => {
        const line=selection();
        const pickedKit=kitSelect?.value ? kit : null;
        const total=model.details(line).total+(pickedKit?.price || 0)*line.qty;
        price.textContent=money(total);
        const inStock=stock(product,variant,colour);
        const units=Number(amount.value);
        const valid=Number.isSafeInteger(units)&&units>=1&&units<=inStock&&units<=99&&(!pickedKit||pickedKit.stock>=units);
        note.textContent=!inStock ? t('Selected option is sold out.','Выбранного варианта нет в наличии.')
          : valid ? t('In stock','В наличии')+' · '+inStock : t('Check quantity and stock for this selection.','Проверьте количество и наличие выбранных позиций.');
        const action=t('Add to cart','В корзину');
        const addButton=button(options.addLabel || action,()=>add(pickedKit?[line,ordinary(pickedKit,line.qty)]:[line]),false,
          {disabled:!valid,'data-sc-add':''});
        const quickOrder = node('a',{href:path('/checkout'),class:'sc-btn secondary',
          on:{click:event=>{if(!add(pickedKit?[line,ordinary(pickedKit,line.qty)]:[line]))event.preventDefault();}}},
          t('Order now','Быстрый заказ'));
        fill(actionBox,addButton,...(valid&&options.quickOrder?[quickOrder]:[]),
          ...(!inStock?[noticeLink(product,variant)]:[]));
        const extraId = style==='dew'&&product.group!=='sets'?'shade-pair':
          style==='terrain'&&product.kind==='shoes'?'care-kit':'';
        const extra = model.byId.get(extraId);
        fill(complements,...(extra?.stock ? [
          link(t('See also','Посмотреть также')+' · '+extra.name+' · '+money(extra.price),itemPath(extra)),
        ] : []));
        if (preview) preview.firstElementChild.textContent=inscription.value.trim() || '—';
        if (shadeStudio) {
          const skin=['#E6B499','#CD9172','#9D6248','#6C453A'];
          const photograph=light.value==='studio'?product.studio:product.daylight;
          fill(shadeStudio,
            picture(photograph),
            el('div','sc-swatch-grid',skin.map((colour,index)=>{
              const tone=index+1;
              const background=light.value==='studio'?colour:'color-mix(in srgb,'+colour+' 87%, #fff 13%)';
              return node('div',{class:'sc-swatch-tile',role:'img',style:'background:'+background,'aria-label':t('Skin tone','Тон кожи')+' '+tone},
                node('span',{style:'background:'+(variant?.colour || '#A85C68')+';opacity:'+(light.value==='studio'?'.8':'.64')}));
            })),
            el('p','sc-meta',t('Illustrative swatches. Screens and lighting affect the result.','Условные свотчи. Экран и освещение влияют на передачу оттенка.')));
        }
        if (fitNote) {
          const mm=Number(length.value);
          const mmWithEase=mm+(look.value==='roomy'?4:0)-product.fit;
          const recommendation=product.variants.find(v => 260 + (Number(v.id)-41)*7 >= mmWithEase && v.stock!==0);
          fitNote.textContent=mm>=210&&mm<=330&&recommendation
            ? t('Suggested size','Рекомендуемый размер')+' '+recommendation.label+' · '+mm+' '+t('mm','мм')
            : t('Check the size guide or ask the shop.','Сверьтесь с таблицей или уточните у магазина.');
          fill(fitAction,...(mm>=210&&mm<=330&&recommendation ? [
            button(t('Use suggested size','Выбрать рекомендуемый размер'),()=>{
              variant=recommendation;
              optionBox?.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(product.variants[i].id===variant.id)));
              display();
            },true,{'data-sc-use-fit':''}),
          ] : []));
        }
      };
      const variantName={signal:t('Finish','Отделка'),dew:t('Choose your shade','Выберите оттенок'),
        hearth:t('Glaze','Глазурь'),room:t('Finish','Отделка')}[style] || t('Size','Размер');
      const optionBox=product.variants.length ? optionButtons(variantName,product.variants,variant?.id,picked=>{variant=picked;display();}) : null;
      const colourBox=product.colours.length ? optionButtons(t('Colour','Цвет'),product.colours,colour?.id,picked=>{colour=picked;display();}) : null;
      const info = style==='room' && product.width
        ? el('p','sc-meta',product.width+' × '+product.depth+' × '+product.height+' '+t('cm','см')) : null;
      const timeline=style==='hearth' && product.days
        ? el('p','sc-meta',t('Ready to dispatch in','Готово к отправке через')+' '+product.days+' '+t('days. Transit is separate.','дн. Доставка считается отдельно.')):null;
      const sharing=style==='signal' ? el('div','sc-stack') : null;
      const share=sharing && button(t('Share configuration','Поделиться конфигурацией'),()=>{
        const base=root.ownerDocument.baseURI;
        const url=new URL(itemPath(product), /^https?:/.test(base)?base:'https://example.invalid');
        url.searchParams.set('finish',variant?.id || '');
        if(kitSelect?.value) url.searchParams.set('kit',kitSelect.value);
        const input=node('input',{type:'text',readonly:true,value:url.hostname==='example.invalid'?url.pathname+url.search:url.href,
          'aria-label':t('Configuration link','Ссылка на конфигурацию')});
        fill(sharing,input);input.focus();input.select();
      },true);
      if (style==='signal' && params.has('finish')) {
        const opted=product.variants.find(v=>v.id===params.get('finish'));
        if(opted) {
          variant=opted;
          optionBox?.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(product.variants[i].id===opted.id)));
        }
      }
      if (kitSelect && kit?.id===params.get('kit')) kitSelect.value=kit.id;
      for (const control of [amount,kitSelect,inscription,gift,light,length,look].filter(Boolean)) {
        control.addEventListener('input',display);
        control.addEventListener('change',display);
      }
      display();
      return el('div','sc-stack',
        options.showTitle ? el('h2','',product.name):null,
        price,el('p','sc-meta',product.description),info,optionBox,colourBox,
        light ? label(t('Lighting','Освещение'),light):null,shadeStudio,
        length ? el('div','sc-fields',label(t('Foot length, mm','Длина стопы, мм'),length),label(t('Fit preference','Предпочтение посадки'),look)):null,fitNote,fitAction,
        kitSelect?label(t('Kit','Комплект'),kitSelect):null,
        inscription?label(t('Your inscription','Ваша надпись'),inscription):null,preview,
        gift?el('label','sc-tools',gift,t('Gift wrap','Подарочная упаковка')+' (+ '+money(600)+')'):null,
        timeline,note,label(t('Quantity','Количество'),amount),actions,complements,
        share,sharing,el('p','sc-meta',example));
    }

    function quickFit(product) {
      const fitting=node('dialog',{class:'sc-drawer','aria-label':t('Find my fit','Подобрать размер')},
        el('div','sc-stack',
          button(t('Close','Закрыть'),()=>fitting.close(),true),
          quoteBox(product,'terrain',{showTitle:true,addLabel:t('Add selected pair','Добавить выбранную пару')}),
          link(t('Full product details','Полная карточка товара'),itemPath(product))));
      root.append(fitting);
      fitting.addEventListener('close',()=>fitting.remove(),{once:true});
      fitting.showModal();
    }
    function card(product,quick=false) {
      const action=quick && product.kind==='shoes' ? button(t('Find my fit','Подобрать размер'),()=>quickFit(product),false,{'data-sc-fit':''})
        : link(t('View product','Открыть товар'),itemPath(product),'sc-btn secondary');
      return node('li',{'data-sc-product':product.id},picture(product.image),
        el('h3','',link(product.name,itemPath(product))),el('p','sc-meta',product.description),
        el('p','sc-price',money(product.price)),
        product.stock===0 ? el('p','sc-out',t('Out of stock','Нет в наличии')) : null,
        el('div','sc-catalog-actions',action));
    }

    function catalog(kind='grid',list=model.products) {
      const wrap=el('div','sc-stack');
      const q=node('input',{type:'search',value:params.get('q') || '',placeholder:t('Search by name or SKU','Искать по названию или артикулу'),'data-sc-search':''});
      const categories=select([['',t('All categories','Все категории')],...cfg.categories.map(c=>[c.id,c.label])],
        cfg.filter || '');
      const facetKind={
        signal:[t('Connector','Разъём'),[['usb-c','USB-C'],['rca','RCA']]],
        pace:[t('Conditions','Условия'),[['dry',t('Dry','Сухо')],['wind',t('Wind','Ветер')],['rain',t('Rain','Дождь')]]],
        room:[t('Placement','Тип установки'),[['wall',t('Wall','На стену')],['bench',t('Bench','Скамья')]]],
        dew:[t('Finish','Финиш'),[['satin',t('Satin','Сатин')],['gloss',t('Glossy','Глянцевый')],['matte',t('Matte','Матовый')]]],
        hearth:[t('Occasion','Повод'),[['birthday',t('Birthday','День рождения')],['wedding',t('Wedding','Свадьба')],['housewarming',t('Housewarming','Новоселье')]]],
        terrain:[t('Material','Материал'),[['knit',t('Knit','Трикотаж')],['canvas',t('Canvas','Текстиль')]]],
      }[cfg.mode];
      const feature = facetKind ? select([['',t('Any','Любой')],...facetKind[1]],'') : null;
      const sizeFacets=['pace','terrain'].includes(cfg.mode) ? [...new Map(list.flatMap(p=>p.variants.map(v=>[v.id,v.label])))] : [];
      const size=sizeFacets.length ? select([['',t('Any size','Любой размер')],...sizeFacets],'') : null;
      const colourFacets=cfg.mode==='terrain' ? [...new Map(list.flatMap(p=>p.colours.map(v=>[v.id,v.label])))] : [];
      const colour=colourFacets.length ? select([['',t('Any colour','Любой цвет')],...colourFacets],'') : null;
      const inStock=node('input',{type:'checkbox',checked:kind==='table'});
      const sort=select([['',t('Recommended','Рекомендуемые')],['low',t('Price ascending','Сначала дешевле')],['high',t('Price descending','Сначала дороже')]],'');
      const count= node('p',{class:'sc-meta',role:'status','aria-live':'polite'});
      const results=el('div','sc-stack');
      const refresh = () => {
        const term=q.value.trim().toLocaleLowerCase(cfg.locale);
        const shown=list.filter(p=>
          (!categories.value || p.group===categories.value) &&
          (!feature?.value || p.tag===feature.value || p.kind===feature.value) &&
          (!size?.value || p.variants.some(v=>v.id===size.value && (!inStock.checked || v.stock!==0))) &&
          (!colour?.value || p.colours.some(v=>v.id===colour.value && (!inStock.checked || v.stock!==0))) &&
          (!inStock.checked || p.stock>0) &&
          (!term || [p.name,p.sku,p.description].join(' ').toLocaleLowerCase(cfg.locale).includes(term)));
        if(sort.value) shown.sort((a,b)=>sort.value==='low'?a.price-b.price:b.price-a.price);
        count.textContent=t('Items found','Найдено товаров')+': '+shown.length;
        fill(results,shown.length?(kind==='table'?orderTable(shown):el('ul','sc-shelf',shown.map(p=>card(p,cfg.mode==='terrain'))))
          :el('p','sc-meta',t('No results. Try another filter.','Ничего не найдено. Измените фильтры.')));
      };
      for (const field of [q,categories,feature,size,colour,inStock,sort].filter(Boolean)) field.addEventListener('input',refresh);
      wrap.append(el('div','sc-fields',label(t('Search','Поиск'),q),label(t('Category','Категория'),categories),
        feature?label(facetKind[0],feature):null,size?label(t('Size','Размер'),size):null,
        colour?label(t('Colour','Цвет'),colour):null,label(t('Sort','Сортировка'),sort)),
        el('label','sc-tools',inStock,t('In stock only','Только в наличии')),count,results);
      refresh();
      return wrap;
    }
    function orderTable(items) {
      const headings=[t('Item','Товар'),t('Pack','В упаковке'),t('Unit price','Цена за единицу'),t('Quantity','Количество'),t('Action','Действие')];
      const tr=items.map(p=>{
        const quantity=qty(1,Math.max(1,Math.min(p.stock,99)));
        return node('tr',{'data-sc-product':p.id},
          el('td','',link(p.name,itemPath(p)),el('small','',p.sku+' · '+p.description)),
          el('td','',String(p.pack)),el('td','',money(Math.round(p.price/p.pack)),el('small','',t('Pack','Упаковка')+' '+money(p.price))),
          el('td','',quantity),
          el('td','',button(t('Add','Добавить'),()=>add([ordinary(p,Number(quantity.value))]),false,{disabled:p.stock===0,'data-sc-add':''})));
      });
      return el('div','sc-table-wrap',node('table',{class:'sc-table','aria-label':t('Products and unit prices','Товары и цены за единицу')},
        el('thead','',el('tr','',headings.map(title=>node('th',{scope:'col'},title)))),el('tbody','',tr)));
    }

    function paceKit() {
      const surface=select(cfg.categories.map(c=>[c.id,c.label]),cfg.filter || 'trail',{'data-sc-surface':''});
      const weather=select([['wind',t('Wind','Ветер')],['rain',t('Rain','Дождь')],['dry',t('Dry','Сухо')]],'wind',{'data-sc-weather':''});
      const clothes=select([['s','S'],['m','M'],['l','L'],['xl','XL']],'m');
      const shoeNumbers=[...new Set(model.products.filter(p=>p.kind==='shoes').flatMap(p=>p.variants.map(v=>v.id)))];
      const shoes=select(shoeNumbers.map(s=>[s,s]),'41');
      const result=el('div','sc-stack');
      const show = () => {
        const forSurface=model.products.filter(p=>p.group===surface.value);
        const shoe=forSurface.find(p=>p.kind==='shoes');
        const apparel=forSurface.find(p=>p.kind==='apparel'&&p.tag===weather.value) || forSurface.find(p=>p.kind==='apparel');
        const choices=[[apparel,clothes.value],[shoe,shoes.value]].filter(([p])=>p);
        const batch=choices.filter(([p,v])=>available(p,v)&&p.variants.some(x=>x.id===v)).map(([p,v])=>({...ordinary(p),variant:v}));
        fill(result,
          el('ul','sc-shelf',choices.map(([product,size])=>node('li',{'data-sc-product':product.id},picture(product.image),el('h3','',link(product.name,itemPath(product))),
            el('p','sc-price',money(product.price)),el('p','sc-meta',t('Size','Размер')+' '+size),
            batch.some(line=>line.id===product.id) ? button(t('Add this item','Добавить товар'),()=>add([{...ordinary(product),variant:size}]),true)
              : noticeLink(product,product.variants.find(v=>v.id===size))))),
          choices.length ? el('div','sc-actions',button(t('Add available kit','Добавить доступный комплект'),()=>add(batch),false,
            {disabled:batch.length===0,'data-sc-add-kit':''}),cartActions()) :
            el('p','sc-meta',t('Try another activity.','Выберите другой вид бега.')));
      };
      [surface,weather,clothes,shoes].forEach(input=>input.addEventListener('change',show));
      show();
      return el('div','sc-stack',el('h2','',t('Find your trail kit','Подберите экипировку')),
        el('div','sc-fields',label(t('Activity','Дисциплина'),surface),label(t('Weather','Погода'),weather),
          label(t('Clothing size','Размер одежды'),clothes),label(t('Shoe size','Размер обуви'),shoes)),result);
    }

    function roomPlan() {
      const measure=(name,value)=>node('input',{type:'number',min:'30',max:'1000',value:String(value),inputmode:'numeric','data-sc-measure':name});
      const saved=snapshot('room-plan') || {};
      const minValid = (value,fallback) => Number(value)>=30 && Number(value)<=1000 ? Number(value) : fallback;
      const width=measure('width',minValid(saved.width,180)),depth=measure('depth',minValid(saved.depth,40)),
        height=measure('height',minValid(saved.height,204));
      const finishes=[...new Map(model.products.flatMap(p=>p.variants.map(v=>[v.id,v.label])))];
      const finish=select(finishes,finishes.some(([key])=>key===saved.finish)?saved.finish:(finishes[0]?.[0] || ''));
      const drawing=el('div','sc-plan');
      const result=el('div','sc-stack');
      const show = () => {
        const dimensions=[width,depth,height].map(input=>Number(input.value));
        const [w,d,h]=dimensions;
        const boards=dimensions.every(v=>v>=30&&v<=1000)
          ? model.products.filter(p=>p.width&&p.width<=w&&p.depth<=d&&p.height<=h&&available(p,finish.value)&&p.variants.some(v=>v.id===finish.value))
          : [];
        const bench=boards.filter(p=>p.kind==='bench').sort((a,b)=>b.width-a.width).find(b=>
          boards.some(s=>s.kind==='wall'&&s.width===b.width&&s.height+b.height+50<=h));
        const shelf=bench?boards.find(p=>p.kind==='wall'&&p.width===bench.width&&p.height+bench.height+50<=h):null;
        const modules=bench&&shelf?[shelf,bench]:[];
        fill(drawing,el('strong','',w+' × '+d+' × '+h+' '+t('cm','см')),
          ...modules.map((module,i)=>[i===1?el('div','sc-plan-space',t('Clear space','Свободное пространство')):null,
            node('div',{class:'sc-plan-unit',style:'width:'+Math.round(module.width/w*100)+'%'},module.width+' '+t('cm','см'))]).flat().filter(Boolean));
        fill(result,...(modules.length ? [
          el('ul','sc-cart-list',modules.map(p=>el('li','sc-cart-row',link(p.name,itemPath(p)),
            money(model.details({...ordinary(p),variant:finish.value}).unit)))),
          el('p','sc-meta',t('Check skirting, doors, and required fixings before placing an order.','Перед заказом учтите плинтусы, дверцы и нужный крепёж.')),
          el('div','sc-actions',
            button(t('Add modules to cart','Добавить модули в корзину'),()=>add(modules.map(p=>({...ordinary(p),variant:finish.value}))),false,{'data-sc-add-kit':''}),
            button(t('Save plan','Сохранить план'),()=>{
              save('room-plan',{width:w,depth:d,height:h,finish:finish.value});
              message(t('Measurements saved on this device.','Размеры сохранены на этом устройстве.'));
            },true,{'data-sc-save-plan':''})),
          cartActions(),
        ] : [el('p','sc-meta',t('No matched set fits. Check the dimensions or browse individual modules.','Подходящего комплекта нет. Проверьте размеры или откройте отдельные модули.')),
          link(t('Browse modules','Открыть каталог модулей'),path('/catalog'))]));
      };
      [width,depth,height,finish].forEach(input=>input.addEventListener('input',show));
      show();
      return el('div','sc-stack',el('h2','',t('Will it fit?','Поместится ли?')),el('div','sc-fields',
        label(t('Width, cm','Ширина, см'),width),label(t('Depth, cm','Глубина, см'),depth),label(t('Height, cm','Высота, см'),height),
        label(t('Finish','Отделка'),finish)),drawing,result);
    }

    function refill(candidates) {
      const checked=model.readCart(candidates);
      if (!checked.length) {
        message(t('No items from this list remain in stock.','Из этого списка ничего не осталось в наличии.'));
        return false;
      }
      const stages=checked.reduce((cart,row)=>model.addLine(cart,row,true)||cart,lines);
      if(JSON.stringify(stages)===JSON.stringify(lines)) {
        message(t('Available quantities are already in your cart.','Доступное количество уже в корзине.'));
        return false;
      }
      setCart(stages);
      message(t('List reviewed against current prices and stock.','Список проверен по текущим ценам и остаткам.'));
      return true;
    }

    function reorder() {
      const box=el('aside','sc-box sc-stack');
      const last=snapshot('last-order');
      const list=snapshot('saved-list');
      const demo=model.products.filter(p=>p.stock>0).slice(0,4).map(p=>ordinary(p));
      const chosen=Array.isArray(last) && last.length ? last : Array.isArray(list)&&list.length ? list : null;
      const stage = candidates => {
        if(refill(candidates) && !box.querySelector('[data-sc-review-cart]')) {
          const action=link(t('Review updated cart','Проверить обновлённую корзину'),path('/cart'),'sc-btn secondary');
          action.dataset.scReviewCart='';
          box.append(action);
        }
      };
      box.append(el('h2','',t('Repeat last order','Повторить заказ')),
        el('p','sc-meta',chosen?t('Stock and prices are checked again.','Остатки и цены проверяются повторно.'):
          t('Purchase history is empty. Try the sample list.','История пуста. Можно попробовать пример списка.')));
      if(chosen) box.append(button(t('Review and add available items','Проверить и добавить доступные позиции'),()=>stage(chosen),false,{'data-sc-reorder':''}));
      else box.append(button(t('Load sample order','Загрузить пример заказа'),()=>stage(demo),false,{'data-sc-reorder':''}));
      if(chosen===last&&Array.isArray(list)&&list.length) box.append(button(t('Load saved list','Загрузить сохранённый список'),()=>stage(list),true));
      box.append(link(t('Purchase requests','История запросов'),path('/history')));
      return box;
    }

    function history() {
      const previous=snapshot('history');
      const records=Array.isArray(previous)?previous.slice(0,10).filter(row=>typeof row?.sentAt==='number'&&Array.isArray(row.lines)):[];
      const savedList=snapshot('saved-list');
      return el('div','sc-stack',el('p','sc-meta',t('Requests and lists stored on this device.','Запросы и списки, сохранённые на этом устройстве.')),
        records.length ? el('ul','sc-cart-list',records.map(record=>{
          const available=model.readCart(record.lines);
          return el('li','sc-cart-row',el('div','sc-stack',
            el('strong','',new Intl.DateTimeFormat(cfg.locale,{dateStyle:'medium',timeStyle:'short'}).format(record.sentAt)),
            el('p','sc-meta',available.map(line=>model.details(line).product.name+' × '+line.qty).join(' · ') ||
              t('Items no longer available.','Товары больше недоступны.'))),
            button(t('Repeat this request','Повторить этот запрос'),()=>refill(record.lines),true,{disabled:!available.length}));
        })) : el('p','sc-meta',t('No requests from this browser yet.','Запросов из этого браузера пока нет.')),
        Array.isArray(savedList)&&savedList.length?button(t('Reload saved list','Загрузить сохранённый список'),()=>refill(savedList),true):null,
        cartActions());
    }

    function compare() {
      const available=model.products.filter(p=>p.group!=='accessories');
      return el('div','sc-table-wrap',node('table',{class:'sc-table','aria-label':t('Compare models','Сравнение моделей')},
        el('thead','',el('tr','',[t('Model','Модель'),t('Specification','Характеристики'),t('Price','Цена'),t('Selection','Выбор')]
          .map(name=>node('th',{scope:'col'},name)))),
        el('tbody','',available.map(p=>el('tr','',el('td','',link(p.name,itemPath(p))),el('td','',p.description),
          el('td','',money(p.price)),el('td','',link(t('Configure','Настроить'),itemPath(p))))))));
    }
    function rates() {
      const subtotal=sum();
      const fee=!subtotal ? 0 : shipping==='intl' ? model.money(cfg.shipping[1])
        : subtotal>=model.money(cfg.shipping[2]) ? 0 : model.money(cfg.shipping[0]);
      return {subtotal,fee,total:subtotal+fee};
    }
    function cart(checkout=false) {
      const panel=el('div','sc-stack');
      const render = () => {
        const costs=rates();
        const region=select([['local',t('Domestic','Внутренняя')],['intl',t('International','Международная')]],shipping,{'data-sc-shipping':''});
        region.addEventListener('change',()=>{shipping=region.value;saveSettings();render();panel.querySelector('[data-sc-shipping]')?.focus();});
        const recurrence=cfg.mode==='supply' ? select([
          ['',t('One-time order','Разовый заказ')],['2',t('Every 2 weeks','Каждые 2 недели')],
          ['4',t('Every 4 weeks','Каждые 4 недели')],['8',t('Every 8 weeks','Каждые 8 недель')],
        ],interval,{'data-sc-interval':''}) : null;
        if(recurrence) recurrence.addEventListener('change',()=>{interval=recurrence.value;saveSettings();render();panel.querySelector('[data-sc-interval]')?.focus();});
        const rows=lines.map(line=>{
          const item=model.details(line);
          const count=qty(line.qty,99);
          const note=[item.variant?.label,item.colour?.label,line.custom,line.gift?t('Gift wrap','Подарочная упаковка'):''].filter(Boolean).join(' · ');
          const other=()=>lines.filter(l=>model.key(l)!==model.key(line));
          return node('li',{class:'sc-cart-row','data-sc-line':line.id},
            el('div','sc-stack',link(item.product.name,itemPath(item.product)),el('p','sc-meta',item.product.sku+(note?' · '+note:'')),
              el('p','',money(item.total)+(checkout?' × '+line.qty:''))),
            checkout?null:el('div','sc-actions',count,button(t('Update','Обновить'),()=>{
              const updated=model.addLine(other(),{...line,qty:Number(count.value)});
              if(updated){setCart(updated);render();} else message(t('This quantity is unavailable.','Такое количество недоступно.'));
            },true),button(t('Remove','Удалить'),()=>{setCart(other());render();},true)));
        });
        fill(panel,
          cartChanged?el('p','sc-meta',t('Cart was adjusted to current availability.','Корзина приведена в соответствие с текущими остатками.')):null,
          rows.length?el('ul','sc-cart-list',rows):el('p','sc-meta',t('Your cart is empty.','В корзине пока пусто.')),
          rows.length?el('div','sc-box sc-stack',label(t('Delivery zone','Зона доставки'),region),
            recurrence?label(t('Order interval','Периодичность заказа'),recurrence):null,
            el('p','',t('Items','Товары')+' · '+money(costs.subtotal)),
            el('p','',t('Estimated delivery','Доставка, оценка')+' · '+money(costs.fee)),
            node('p',{class:'sc-price','data-sc-total':''},t('Estimated total','Ориентировочный итог')+' · '+money(costs.total)),
            el('p','sc-meta',example),
            !checkout?el('div','sc-actions',link(t('Continue to checkout','Перейти к оформлению'),path('/checkout'),'sc-btn'),
              cfg.mode==='supply'?button(t('Save this list','Сохранить список'),()=>{save('saved-list',lines);message(t('List saved.','Список сохранён.'));},true):null):null):null,
          link(checkout?t('Edit cart','Изменить корзину'):t('Continue shopping','Продолжить покупки'),
            checkout?path('/cart'):path('/catalog')));
        if(checkout) updateOrderForm();
      };
      render();
      return panel;
    }

    function updateOrderForm() {
      const form=Array.from(document.forms).find(form=>form.dataset.wbForm==='shop-order');
      if(!form) return;
      const output=form.elements.namedItem('order');
      if(!output) return;
      const send=form.querySelector('button[type=submit]');
      const canSend=canSubmit(form);
      const details=lines.map(line=>{
        const item=model.details(line);
        return [item.product.name,item.product.sku,item.variant?.label,item.colour?.label,line.custom,
          line.gift?t('gift wrap','упаковка'):'','× '+line.qty,money(item.total)].filter(Boolean).join(' · ');
      });
      const costs=rates();
      const deliveryNote=t('Delivery estimate','Оценка доставки')+': '+money(costs.fee);
      const subtotalNote=t('Estimated total','Ориентировочный итог')+': '+money(costs.total);
      output.readOnly=true;
      output.value=lines.length?[...details,deliveryNote,subtotalNote,
        interval?t('Repeat interval, weeks','Интервал в неделях')+': '+interval:''].filter(Boolean).join('\n'):'';
      const canFit=output.value.length<=output.maxLength;
      if(send) send.disabled=!lines.length||!canSend||!canFit;
      if(!canSend) {
        const status=form.querySelector('.wb-form-status');
        if(status) status.textContent=t('Connect a form endpoint on this static export to accept orders.','Подключите обработчик формы в HTML-экспорте для приёма запросов.');
      } else if(!canFit) {
        const status=form.querySelector('.wb-form-status');
        if(status) status.textContent=t('This request is too long. Split it into two orders.','Запрос слишком длинный. Разделите его на два заказа.');
      }
      if(form.dataset.scBound) return;
      form.dataset.scBound='true';
      form.addEventListener('submit',event=>{
        if(lines.length&&canSubmit(form)&&output.value.length<=output.maxLength) return;
        event.preventDefault();event.stopImmediatePropagation();
      },true);
      form.addEventListener('wb:sent',()=>{
        if(cfg.mode==='supply') {
          const previous=snapshot('history');
          save('history',[{sentAt:Date.now(),lines},...(Array.isArray(previous)?previous:[])].slice(0,10));
        }
        save('last-order',lines);setCart([]);
        fill(work,cart(true));
      });
    }

    function feedback(product) {
      const published=Array.isArray(reviews)?reviews.filter(review=>review?.title&&review.summary&&(!product||review.sku===product.sku)):[];
      const target=product?path('/reviews')+'?sku='+encodeURIComponent(product.sku):path('/reviews');
      return el('div','sc-stack',el('h2','',t('Customer feedback','Отзывы покупателей')),
        published.length ? el('ul','sc-shelf',published.map(review=>el('li','',el('strong','',review.title),
          review.rating>=1&&review.rating<=5 ? el('p','sc-meta',review.rating+' / 5') : null,picture(review.image),el('p','',review.summary))))
          : el('p','sc-meta',t('No published reviews yet.','Опубликованных отзывов пока нет.')),
        product?link(t('Leave feedback','Оставить отзыв'),target):null);
    }

    function productPage(product, preview=false) {
      if(!product) return el('p','sc-meta',t('No products have been published.','Пока нет опубликованных товаров.'));
      const panel=quoteBox(product,cfg.mode,{showTitle:true,quickOrder:true});
      const media=el('div','sc-stack',preview?null:picture(product.image),el('p','sc-meta',product.sku),
        link(t('Delivery & returns','Доставка и возврат'),path('/delivery')),
        link(t('Ask the shop','Спросить магазин'),path('/contact')+'?selection='+encodeURIComponent(product.sku)),
        feedback(product));
      return el('div','sc-purchase',media,el('aside','sc-box',panel));
    }

    setBag();
    if (cfg.view==='guide'||!work) return;
    if (cfg.view==='catalog') {
      work.append(cfg.mode==='supply'?el('div','sc-layout',catalog('table'),reorder()):catalog());
    } else if (cfg.view==='item') {
      work.append(productPage(current));
    } else if (cfg.view==='reviews') {
      work.append(feedback());
    } else if (cfg.view==='history') {
      work.append(history());
    } else if (cfg.view==='compare') {
      work.append(compare());
    } else if (cfg.view==='cart'||cfg.view==='checkout') {
      work.append(cart(cfg.view==='checkout'));
    } else if (cfg.mode==='pace') {
      work.append(paceKit());
    } else if (cfg.mode==='room') {
      work.append(roomPlan());
    } else if (cfg.mode==='supply') {
      work.append(el('div','sc-layout',catalog('table'),reorder()));
    } else if (cfg.mode==='terrain') {
      work.append(catalog());
    } else if (current) {
      const mount=el('div','sc-stack',quoteBox(current,cfg.mode,{showTitle:cfg.view==='feature'||cfg.mode==='hearth'}));
      if(cfg.view==='feature') {
        const chooser=selectProduct(t('Product','Товар'),model.products,current.id,product=>
          fill(mount,quoteBox(product,cfg.mode,{showTitle:true})));
        work.append(chooser);
      }
      work.append(mount);
    }
  }
}
