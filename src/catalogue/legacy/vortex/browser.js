export function runVortex() {
  for (const root of document.querySelectorAll('.vortex-store:not([data-ready])')) {
    root.dataset.ready = 'true';
    'use strict';
    const $=id=>root.querySelector('#'+id);
    // Section lang follows the page locale: English (authored) or Russian text.
    const ru=(root.lang||'en').startsWith('ru'),T=(e,r)=>ru?r:e;
    const finishes=[[T('Matte Obsidian','Матовый обсидиан'),'#4d5262'],[T('Satin Magenta-Violet','Сатиновый пурпур'),'#c04cd1'],[T('Steel Gray','Стальной серый'),'#b6bcc9']];
    const air=[T('GENTLE','БЕРЕЖНЫЙ'),T('STYLING','УКЛАДКА'),'VORTEX BOOST'];
    const categories=[T('ALL SYSTEMS','ВСЕ СИСТЕМЫ'),T('DRYERS','ФЕНЫ'),T('MULTI-STYLER','МУЛЬТИСТАЙЛЕР'),T('AIR-STRAIGHT','ВЫПРЯМИТЕЛЬ'),T('ATTACHMENTS','НАСАДКИ'),T('ACCESSORIES','АКСЕССУАРЫ')];
    const products=[
     {name:T('Vortex D1 Dryer','Фен Vortex D1'),price:320,category:1,detail:T('Focused airflow and a removable inlet cover.','Направленный поток и съёмная крышка воздухозаборника.'),care:T('Brush the inlet cover with a dry soft brush.','Очищайте крышку воздухозаборника сухой мягкой щёткой.'),serial:'VX-1001'},
     {name:T('Vortex M2 Multi-Styler','Мультистайлер Vortex M2'),price:420,category:2,detail:T('A modular handle and interchangeable styling heads.','Модульная рукоятка и сменные насадки.'),care:T('Check each head is cool and clear before refitting.','Перед установкой убедитесь, что насадка остыла и чиста.'),serial:'VX-1002'},
     {name:T('Vortex S1 Air-Straight','Выпрямитель Vortex S1'),price:380,category:3,detail:T('Twin channels direct air along the section.','Два канала направляют воздух вдоль пряди.'),care:T('Wipe the outside of both channels with a dry cloth.','Протирайте оба канала снаружи сухой тканью.'),serial:'VX-1003'},
     {name:T('Contour Nozzle','Насадка-концентратор Contour'),price:60,category:4,detail:T('A narrow outlet for directed airflow.','Узкое сопло для направленного потока.'),care:T('Remove debris from the outlet with a soft brush.','Удаляйте загрязнения из сопла мягкой щёткой.')},
     {name:T('Travel Case','Дорожный чехол'),price:40,category:5,detail:T('A structured case with a separate accessory pocket.','Жёсткий чехол с отдельным карманом для аксессуаров.'),care:T('Spot clean with a soft cloth and allow to dry.','Очищайте пятна мягкой тканью и давайте высохнуть.')}
    ];
    const metrics=[
     [T('Air velocity','Скорость воздуха'),T('22 m/s','22 м/с'),T('AIR VELOCITY','СКОРОСТЬ ПОТОКА'),T('A narrow outlet concentrates the flow. A wider outlet distributes it across a larger section.','Узкое сопло концентрирует поток. Широкое распределяет его по большей пряди.')],
     [T('Thermal sampling','Замер температуры'),T('40 Hz','40 Гц'),T('TEMPERATURE CONTROL','КОНТРОЛЬ ТЕМПЕРАТУРЫ'),T('A feedback loop reads the outlet temperature and adjusts the heater to stay near its target.','Обратная связь считывает температуру на выходе и подстраивает нагреватель под целевое значение.')],
     [T('Gentle setting','Бережный режим'),'48 °C',T('HAIR CARE','ЗАБОТА О ВОЛОСАХ'),T('Gentle mode uses a lower illustrative temperature target. Keep the appliance moving during styling.','Бережный режим использует более низкую иллюстративную температуру. Не держите прибор на одном месте.')]
    ];
    const money=cents=>new Intl.NumberFormat(ru?'ru-RU':'en-US',{style:'currency',currency:'USD'}).format(cents);
    const key='vortex-labs-cart-v1';
    let finish=1,mode=2,category=0;
    const lineKey=([i,f,m])=>[i,f,m].join('-');
    let cart=[{i:2,f:1,m:2,q:1},{i:4,f:-1,m:-1,q:1}];
    function valid(line){
     if(!line||!Number.isInteger(line.i)||!products[line.i]||!Number.isInteger(line.q)||line.q<1||line.q>99)return false;
     return products[line.i].category<=3?Number.isInteger(line.f)&&!!finishes[line.f]&&Number.isInteger(line.m)&&!!air[line.m]:line.f===-1&&line.m===-1;
    }
    try{const stored=JSON.parse(localStorage.getItem(key));if(Array.isArray(stored)){const unique=new Map();for(const l of stored.filter(valid))unique.set(lineKey([l.i,l.f,l.m]),l);cart=[...unique.values()]}}catch{}
    function update(){
     const count=cart.reduce((sum,l)=>sum+l.q,0),sum=cart.reduce((total,l)=>total+l.q*products[l.i].price,0);
     $('cart-count').textContent=T('CART (','КОРЗИНА (')+count+')';$('cart-price').textContent=money(sum);
     $('cart-lines').innerHTML=cart.length?cart.map((l,i)=>{const p=products[l.i];return `<article class="line"><strong>${p.name}</strong><p class="muted">${l.f<0?T('Accessory','Аксессуар'):finishes[l.f][0]+' · '+air[l.m]}</p><p>${money(l.q*p.price)}</p><div class="row"><button data-line="${i}" data-change="-1" aria-label="${T('Decrease quantity of ','Уменьшить количество: ')}${p.name}">−</button><span>${l.q}</span><button data-line="${i}" data-change="1" aria-label="${T('Increase quantity of ','Увеличить количество: ')}${p.name}" ${l.q>=99?'disabled':''}>+</button><button data-line="${i}" data-change="0">${T('Remove','Удалить')}</button></div></article>`}).join(''):'<p>'+T('Your cart is empty.','Корзина пуста.')+'</p>';
     $('shipping').textContent=count?T('Shipping: free','Доставка: бесплатно'):T('Free shipping on all orders','Бесплатная доставка всех заказов');
     $('total').textContent=T('Total ','Итого ')+money(sum);$('checkout').hidden=!count;
    }
    function save(){try{localStorage.setItem(key,JSON.stringify(cart))}catch{}update()}
    function add(i){const isDevice=products[i].category<=3,f=isDevice?finish:-1,m=isDevice?mode:-1;const existing=cart.find(l=>l.i===i&&l.f===f&&l.m===m);if(existing)existing.q=Math.min(99,existing.q+1);else cart.push({i,f,m,q:1});save();$('shop-status').textContent=products[i].name+T(' added to your cart.',' — в корзине.')}
    function buttons(target,values,chosen,render,change){
     target.innerHTML=values.map((value,i)=>render(value,i)).join('');
     const nodes=[...target.querySelectorAll('button')];
     function activate(i){for(const [j,node] of nodes.entries())node.setAttribute('aria-pressed',String(i===j));change(i)}
     nodes.forEach((node,i)=>node.addEventListener('click',()=>activate(i)));activate(chosen);
    }
    function displayConfig(){
     root.style.setProperty('--finish',finishes[finish][1]);
     root.style.setProperty('--speed',['4s','2.6s','1.3s'][mode]);
     $('config-status').textContent=finishes[finish][0]+' · '+air[mode];
     for(const el of root.querySelectorAll('[data-selection]'))el.textContent=$('config-status').textContent;
    }
    function renderProducts(){
     $('products').innerHTML=products.map((p,i)=>({p,i})).filter(({p})=>!category||category===p.category).map(({p,i})=>`<article class="tile"><p class="tag">${categories[p.category]}</p><h3>${p.name}</h3><p>${p.detail}</p>${p.category<=3?'<p class="muted" data-selection></p>':''}<strong>${money(p.price)}</strong><button class="cta" data-add="${i}" aria-label="${T('Add to cart: ','В корзину: ')}${p.name}">${T('ADD TO CART','В КОРЗИНУ')}</button></article>`).join('');
     displayConfig();
    }
    buttons($('finishes'),finishes,finish,([name,color])=>`<button type="button" class="swatch"><i aria-hidden="true" style="--swatch:${color}"></i>${name}</button>`,i=>{finish=i;displayConfig()});
    buttons($('air'),air,mode,name=>`<button type="button">${name}</button>`,i=>{mode=i;displayConfig()});
    buttons($('categories'),categories,0,name=>`<button type="button">${name}</button>`,i=>{category=i;renderProducts()});
    buttons($('metrics'),metrics,0,([name])=>`<button type="button">${name}</button>`,i=>{const [,value,title,copy]=metrics[i];$('metric-value').textContent=value;$('metric-title').textContent=title;$('metric-copy').textContent=copy});
    $('products').addEventListener('click',e=>{const btn=e.target.closest('[data-add]');if(btn)add(Number(btn.dataset.add))});
    function route(hash,focus){
     const page=['technology','story','support'].includes(hash)?hash:'shop';
     for(const el of root.querySelectorAll('[data-page]'))el.hidden=el.dataset.page!==page;
     for(const a of root.querySelectorAll('nav a')){if(a.hash==='#'+page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
     if(hash==='range')$('range').scrollIntoView();
     else if(focus){$('main').focus({preventScroll:true});window.scrollTo(0,0)}
    }
    document.addEventListener('click',event=>{
     const link=event.target.closest('.vortex-store a[href^="#"]');
     if(!link||!root.contains(link))return;
     event.preventDefault();
     event.stopImmediatePropagation();
     route(link.hash.slice(1),true);
    },true);
    route('shop',false);
    for(const [i,p] of products.entries())$('support-model').add(new Option(p.name,i));
    function care(){$('care').textContent=products[$('support-model').value].care;$('support-status').textContent=''}
    $('support-model').addEventListener('change',care);care();
    $('support-form').addEventListener('click',e=>{
     const submitter=e.target.closest('button');
     if(!submitter)return;
     e.preventDefault();
     if(!submitter.form.reportValidity())return;
     const serial=$('serial').value.trim().toUpperCase(),status=$('support-status');
     const model=products[$('support-model').value];
     if(!/^VX-\d{4}$/.test(serial)){status.textContent=T('Enter a serial in the form VX-1001.','Введите номер в формате VX-1001.');return}
     const verified=serial===model.serial;
     if(submitter.form.dataset.lead&&typeof window.siteLead==='function'){
      if(submitter.disabled)return;
      submitter.disabled=true;status.textContent=T('Sending your request…','Отправляем запрос…');
      window.siteLead(submitter.form,{model:model.name,serial,email:$('help-email').value.trim(),message:$('message').value.trim()})
       .then(()=>{status.textContent=T('Request sent for ','Запрос отправлен: ')+model.name+T('. We will reply by email.','. Ответим по почте.');$('message').value=''},()=>{status.textContent=T('The request was not sent. Your message is still here — please try again.','Запрос не отправлен. Сообщение сохранено — попробуйте ещё раз.')})
       .then(()=>{submitter.disabled=false});
      return;
     }
     if(submitter.value!=='request'){status.textContent=verified?T('Demo serial matches ','Демо-номер соответствует модели ')+model.name+'.':T('Serial not found for the selected model in the demo registry.','Номер не найден для выбранной модели в демо-реестре.');return}
     if(!$('help-email').value.trim()||!$('message').value.trim()){status.textContent=T('Add an email and a message to create a demo request.','Укажите почту и сообщение, чтобы создать демо-запрос.');return}
     status.textContent=T('Demo request created for ','Демо-запрос создан: ')+model.name+T('. No message was sent.','. Сообщение не отправлено.');
    });
    $('open-cart').addEventListener('click',()=>{$('order-status').textContent='';$('drawer').showModal();$('close-cart').focus()});
    $('close-cart').addEventListener('click',()=>$('drawer').close());
    $('drawer').addEventListener('close',()=>$('open-cart').focus());
    $('cart-lines').addEventListener('click',e=>{
     const b=e.target.closest('[data-line]');if(!b)return;
     const i=Number(b.dataset.line),change=Number(b.dataset.change);
     if(change===0||cart[i].q+change<1)cart.splice(i,1);else cart[i].q=Math.min(99,cart[i].q+change);
     save();
     ($('cart-lines').querySelector(`[data-line="${i}"][data-change="${change}"]:not(:disabled)`)||$('close-cart')).focus();
    });
    const contact=$('checkout').elements.contact;
    if(contact)contact.addEventListener('input',()=>contact.setCustomValidity(''));
    $('checkout').addEventListener('click',e=>{
     const submitter=e.target.closest('button');
     if(!submitter)return;
     e.preventDefault();
     if(!submitter.form.reportValidity())return;
     if(submitter.form.dataset.lead&&typeof window.siteLead==='function'){
      if(submitter.disabled||!cart.length)return;
      const f=submitter.form.elements,v=n=>f[n]?f[n].value.trim():'',status=$('order-status');
      const total=cart.reduce((sum,l)=>sum+l.q*products[l.i].price,0);
      const lines=cart.map(l=>products[l.i].name+(l.f<0?'':' ('+finishes[l.f][0]+', '+air[l.m]+')')+' × '+l.q+' · '+money(l.q*products[l.i].price));
      submitter.disabled=true;status.textContent=T('Sending your order…','Отправляем заказ…');
      window.siteLead(submitter.form,{name:v('name'),email:v('email'),phone:v('phone'),address:v('address'),postcode:v('postcode'),notes:v('notes'),
       order:lines.join('\n'),total:money(total),_raw:JSON.stringify({items:cart,currency:'USD'})})
       .then(()=>{cart=[];save();submitter.form.reset();status.textContent=T('Order sent. We will confirm availability, delivery and payment by email.','Заказ отправлен. Наличие, доставку и оплату подтвердим по почте.');$('close-cart').focus()},
        ()=>{status.textContent=T('The order was not sent. Your cart and details are still here — please try again.','Заказ не отправлен. Корзина и данные сохранены — попробуйте ещё раз.')})
       .then(()=>{submitter.disabled=false});
      return;
     }
     const value=contact.value.trim();
     if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&!(/^[+\d ()-]+$/.test(value)&&value.replace(/\D/g,'').length>=7)){
       contact.setCustomValidity(T('Enter an email address or a phone number.','Введите почту или номер телефона.'));contact.reportValidity();return;
     }
     if(!$('checkout').elements.name.value.trim()){$('order-status').textContent=T('Enter your name.','Введите имя.');return}
     if(!cart.length)return;
     cart=[];save();$('checkout').reset();$('order-status').textContent=T('Demo order confirmed. No payment was taken.','Демо-заказ подтверждён. Оплата не списана.');$('close-cart').focus();
    });
    save();
  }
}
