export function runVortex() {
  for (const root of document.querySelectorAll('.vortex-store:not([data-ready])')) {
    root.dataset.ready = 'true';
    'use strict';
    const $=id=>root.querySelector('#'+id);
    const finishes=[['Matte Obsidian','#4d5262'],['Satin Magenta-Violet','#c04cd1'],['Steel Gray','#b6bcc9']];
    const air=['GENTLE','STYLING','VORTEX BOOST'];
    const categories=['ALL SYSTEMS','DRYERS','MULTI-STYLER','AIR-STRAIGHT','ATTACHMENTS','ACCESSORIES'];
    const products=[
     {name:'Vortex D1 Dryer',price:320,category:1,detail:'Focused airflow and a removable inlet cover.',care:'Brush the inlet cover with a dry soft brush.',serial:'VX-1001'},
     {name:'Vortex M2 Multi-Styler',price:420,category:2,detail:'A modular handle and interchangeable styling heads.',care:'Check each head is cool and clear before refitting.',serial:'VX-1002'},
     {name:'Vortex S1 Air-Straight',price:380,category:3,detail:'Twin channels direct air along the section.',care:'Wipe the outside of both channels with a dry cloth.',serial:'VX-1003'},
     {name:'Contour Nozzle',price:60,category:4,detail:'A narrow outlet for directed airflow.',care:'Remove debris from the outlet with a soft brush.'},
     {name:'Travel Case',price:40,category:5,detail:'A structured case with a separate accessory pocket.',care:'Spot clean with a soft cloth and allow to dry.'}
    ];
    const metrics=[
     ['Air velocity','22 m/s','AIR VELOCITY','A narrow outlet concentrates the flow. A wider outlet distributes it across a larger section.'],
     ['Thermal sampling','40 Hz','TEMPERATURE CONTROL','A feedback loop reads the outlet temperature and adjusts the heater to stay near its target.'],
     ['Gentle setting','48 °C','HAIR CARE','Gentle mode uses a lower illustrative temperature target. Keep the appliance moving during styling.']
    ];
    const money=cents=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(cents);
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
     $('cart-count').textContent='CART ('+count+')';$('cart-price').textContent=money(sum);
     $('cart-lines').innerHTML=cart.length?cart.map((l,i)=>{const p=products[l.i];return `<article class="line"><strong>${p.name}</strong><p class="muted">${l.f<0?'Accessory':finishes[l.f][0]+' · '+air[l.m]}</p><p>${money(l.q*p.price)}</p><div class="row"><button data-line="${i}" data-change="-1" aria-label="Decrease quantity of ${p.name}">−</button><span>${l.q}</span><button data-line="${i}" data-change="1" aria-label="Increase quantity of ${p.name}" ${l.q>=99?'disabled':''}>+</button><button data-line="${i}" data-change="0">Remove</button></div></article>`}).join(''):'<p>Your cart is empty.</p>';
     $('shipping').textContent=count?'Shipping: free':'Free shipping on all orders';
     $('total').textContent='Total '+money(sum);$('checkout').hidden=!count;
    }
    function save(){try{localStorage.setItem(key,JSON.stringify(cart))}catch{}update()}
    function add(i){const isDevice=products[i].category<=3,f=isDevice?finish:-1,m=isDevice?mode:-1;const existing=cart.find(l=>l.i===i&&l.f===f&&l.m===m);if(existing)existing.q=Math.min(99,existing.q+1);else cart.push({i,f,m,q:1});save();$('shop-status').textContent=products[i].name+' added to your cart.'}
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
     $('products').innerHTML=products.map((p,i)=>({p,i})).filter(({p})=>!category||category===p.category).map(({p,i})=>`<article class="tile"><p class="tag">${categories[p.category]}</p><h3>${p.name}</h3><p>${p.detail}</p>${p.category<=3?'<p class="muted" data-selection></p>':''}<strong>${money(p.price)}</strong><button class="cta" data-add="${i}" aria-label="Add ${p.name} to cart">ADD TO CART</button></article>`).join('');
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
     if(!/^VX-\d{4}$/.test(serial)){status.textContent='Enter a serial in the form VX-1001.';return}
     const verified=serial===model.serial;
     if(submitter.form.dataset.lead&&typeof window.baddyyLead==='function'){
      if(submitter.disabled)return;
      submitter.disabled=true;status.textContent='Sending your request…';
      window.baddyyLead(submitter.form,{model:model.name,serial,email:$('help-email').value.trim(),message:$('message').value.trim()})
       .then(()=>{status.textContent='Request sent for '+model.name+'. We will reply by email.';$('message').value=''},()=>{status.textContent='The request was not sent. Your message is still here — please try again.'})
       .then(()=>{submitter.disabled=false});
      return;
     }
     if(submitter.value!=='request'){status.textContent=verified?'Demo serial matches '+model.name+'.':'Serial not found for the selected model in the demo registry.';return}
     if(!$('help-email').value.trim()||!$('message').value.trim()){status.textContent='Add an email and a message to create a demo request.';return}
     status.textContent='Demo request created for '+model.name+'. No message was sent.';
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
     if(submitter.form.dataset.lead&&typeof window.baddyyLead==='function'){
      if(submitter.disabled||!cart.length)return;
      const f=submitter.form.elements,v=n=>f[n]?f[n].value.trim():'',status=$('order-status');
      const total=cart.reduce((sum,l)=>sum+l.q*products[l.i].price,0);
      const lines=cart.map(l=>products[l.i].name+(l.f<0?'':' ('+finishes[l.f][0]+', '+air[l.m]+')')+' × '+l.q+' · '+money(l.q*products[l.i].price));
      submitter.disabled=true;status.textContent='Sending your order…';
      window.baddyyLead(submitter.form,{name:v('name'),email:v('email'),phone:v('phone'),address:v('address'),postcode:v('postcode'),notes:v('notes'),
       order:lines.join('\n'),total:money(total),_raw:JSON.stringify({items:cart,currency:'USD'})})
       .then(()=>{cart=[];save();submitter.form.reset();status.textContent='Order sent. We will confirm availability, delivery and payment by email.';$('close-cart').focus()},
        ()=>{status.textContent='The order was not sent. Your cart and details are still here — please try again.'})
       .then(()=>{submitter.disabled=false});
      return;
     }
     const value=contact.value.trim();
     if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)&&!(/^[+\d ()-]+$/.test(value)&&value.replace(/\D/g,'').length>=7)){
       contact.setCustomValidity('Enter an email address or a phone number.');contact.reportValidity();return;
     }
     if(!$('checkout').elements.name.value.trim()){$('order-status').textContent='Enter your name.';return}
     if(!cart.length)return;
     cart=[];save();$('checkout').reset();$('order-status').textContent='Demo order confirmed. No payment was taken.';$('close-cart').focus();
    });
    save();
  }
}
