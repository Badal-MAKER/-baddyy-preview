(()=>{const run=(function runPrism(){
  for(const root of document.querySelectorAll('[data-prism-beauty]')){
    if(root.dataset.ready)return;
    root.dataset.ready='1';
    const qs=s=>root.querySelector(s), all=s=>[...root.querySelectorAll(s)];
    const cfg=JSON.parse(qs('[data-pb-config]').textContent);
    const {view,slug,locale,products}=cfg;
    const t=(en,ru)=>locale==='ru'?ru:en;
    const key='prism-beauty:'+cfg.key;
    let state={bag:[],saved:[],filters:{},positions:{},customer:{},order:null};
    try{Object.assign(state,JSON.parse(root.dataset.exportState||sessionStorage.getItem(key)||'{}'));}catch{}
    const save=()=>{
      const serialized=JSON.stringify(state);
      try{sessionStorage.setItem(key,serialized);}catch{}
      const {customer,...shareable}=state;
      root.dispatchEvent(new CustomEvent('prism-state',{detail:JSON.stringify(shareable)}));
    };
    const money=n=>new Intl.NumberFormat(locale,{style:'currency',currency:'USD'}).format(n);
    const product=id=>products.find(p=>p.id===id);
    const variant=(id,ml)=>product(id)?.variants.find(v=>v.ml===ml);
    const label=(list,id)=>cfg[list].find(x=>x.id===id)?.title||id;
    const announce=message=>{qs('[data-pb-status]').textContent=message;};
    const countBag=()=>state.bag.reduce((n,row)=>n+row.qty,0);
    const subtotal=()=>state.bag.reduce((n,row)=>n+(product(row.id)?.price||0)*row.qty,0);
    const shipping=()=>subtotal()>=50||!state.bag.length?0:5;
    const textNode=(tag,copy)=>Object.assign(document.createElement(tag),{textContent:copy});
    const bagSummary=()=>{
      const bag=qs('[data-pb-bag]');
      bag.innerHTML='<span aria-hidden="true" class="pb-bag-icon"></span><span class="pb-bag-name">'+t('Bag','Корзина')+' ('+countBag()+')</span><span aria-hidden="true" class="pb-bag-count">'+countBag()+'</span>';
      const total=qs('[data-pb-total]');
      if(total)total.textContent=state.bag.length?t('Subtotal','Товары')+' '+money(subtotal())+' · '+t('Delivery','Доставка')+' '+money(shipping())+' · '+t('Total','Итог')+' '+money(subtotal()+shipping()):t('Your bag is empty.','Корзина пуста.');
    };
    const paintSaved=()=>{
      for(const button of all('[data-pb-action=save]'))button.setAttribute('aria-pressed',String(state.saved.includes(button.dataset.id)));
      if(view==='wishlist'){
        for(const card of all('[data-pb-card]'))card.hidden=!state.saved.includes(card.dataset.pbCard);
        qs('[data-pb-wishlist-empty]').hidden=all('[data-pb-card]').some(card=>!card.hidden);
      }
    };
    const filters=qs('[data-pb-form=filters]');
    const sort=qs('[data-pb-sort]');
    if(view==='home'){
      const compact=matchMedia('(max-width:620px)');
      const fitFilters=()=>{qs('.pb-filters').open=!compact.matches;};
      fitFilters();
      compact.addEventListener('change',fitFilters);
    }
    let suggestion='';
    const filterFields=['query','need','ingredient','brand','budget'];
    const test=(x,f)=>[
      !f.query||[x.title,x.summary,x.inci,label('brands',x.brand),...x.ingredients.map(id=>label('ingredients',id))].join(' ').toLocaleLowerCase().includes(f.query.trim().toLocaleLowerCase()),
      !f.need||x.needs.includes(f.need),!f.ingredient||x.ingredients.includes(f.ingredient),
      !f.brand||x.brand===f.brand,f.budget===''||x.price<=Number(f.budget),
    ].every(Boolean);
    function applyFilters(){
      const f=Object.fromEntries(new FormData(filters));
      state.filters[slug]=f;
      sort.value=f.sort;
      const cards=all('[data-pb-card]');
      const entries=cards.map(card=>({card,item:product(card.dataset.pbCard)}));
      if(f.sort==='low')entries.sort((a,b)=>a.item.price-b.item.price);
      if(f.sort==='high')entries.sort((a,b)=>b.item.price-a.item.price);
      if(!f.sort)entries.sort((a,b)=>products.indexOf(a.item)-products.indexOf(b.item));
      let count=0;
      for(const {card,item} of entries){
        card.hidden=!test(item,f);
        if(!card.hidden)count++;
        const why=[f.need&&label('needs',f.need),f.ingredient&&label('ingredients',f.ingredient),f.budget!==''&&t('within budget','в пределах бюджета')].filter(Boolean);
        card.querySelector('[data-pb-reason]').textContent=view==='finder'&&!card.hidden?(why.length?t('Matches: ','Подходит: ')+why.join(' · '):t('Choose a skin need to see why this matches.','Выберите задачу, чтобы увидеть причину подбора.')):'';
        card.parentElement.append(card);
      }
      qs('[data-pb-count]').textContent=count+' '+t('results','· результатов');
      qs('[data-pb-empty]').hidden=count>0;
      suggestion=filterFields.find(field=>f[field]&&entries.some(({item})=>test(item,{...f,[field]:''})))||'';
      const labels={query:t('search phrase','поисковый запрос'),need:t('skin need','задачу ухода'),ingredient:t('ingredient','ингредиент'),brand:t('brand','бренд'),budget:t('budget','бюджет')};
      qs('[data-pb-hint]').textContent=suggestion?t('No results. Try changing: ','Ничего не найдено. Измените: ')+labels[suggestion]+'.':t('No results. Try clearing the filters to see this collection.','Ничего не найдено. Попробуйте сбросить фильтры.');
      save();
    }
    if(filters){
      const persisted=state.filters[slug]||{};
      for(const [name,value] of Object.entries(persisted))if(filters.elements[name])filters.elements[name].value=value;
      const need=new URLSearchParams(location.hash.slice(1)).get('need');
      if(view==='finder'&&cfg.needs.some(x=>x.id===need))filters.elements.need.value=need;
      const query=new URLSearchParams(location.search).get('q');
      if(slug==='search'&&query)filters.elements.query.value=query;
      sort.addEventListener('change',()=>{filters.elements.sort.value=sort.value;applyFilters();});
      applyFilters();
      const position=state.positions[slug];
      if(Number.isFinite(position))requestAnimationFrame(()=>window.scrollTo(0,position));
      root.addEventListener('click',event=>{
        if(event.target.closest('a')){
          state.positions[slug]=window.scrollY;
          save();
        }
      });
    }
    const form=qs('[data-pb-form=add]');
    const checkout=qs('[data-pb-form=checkout]');
    function stockMessage(){
      const v=variant(cfg.product,form.elements.size.value);
      form.querySelector('button[type=submit]').disabled=!v?.stock;
      qs('[data-pb-stock]').textContent=v?(v.stock?t('In stock','В наличии'):t('This size is unavailable. Choose another size.','Этот объём недоступен. Выберите другой.')):'';
    }
    if(form){form.addEventListener('change',stockMessage);stockMessage();}
    if(checkout){
      for(const name of ['name','email','address'])checkout.elements[name].value=state.customer[name]||'';
      checkout.addEventListener('input',()=>{
        for(const name of ['name','email','address'])state.customer[name]=checkout.elements[name].value;
        save();
      });
      checkout.querySelector('button').disabled=!state.bag.length;
    }
    function paintBag(){
      const lines=qs('[data-pb-lines]');
      bagSummary();
      if(!lines)return;
      qs('[data-pb-checkout]').hidden=!state.bag.length;
      lines.replaceChildren(...state.bag.map(row=>{
        const item=product(row.id);
        const available=variant(row.id,row.ml)?.stock||0;
        const line=document.createElement('article');
        line.className='pb-line';
        const link=textNode('a',item?.title||row.id);
        if(item)link.href=item.href;
        line.append(link,textNode('span',row.ml+t(' ml',' мл')+' × '+row.qty+' · '+money((item?.price||0)*row.qty)));
        for(const [action,caption] of [['less','−'],['more','+'],['remove',t('Remove','Удалить')]]){
          const button=textNode('button',caption);
          button.type='button';
          Object.assign(button.dataset,{pbAction:action,id:row.id,ml:row.ml});
          if(action==='more')button.disabled=row.qty>=available;
          line.append(button);
        }
        if(row.qty>available||row.price!==item?.price)line.append(textNode('small',
          row.qty>available?t('Available quantity changed. Adjust this item.','Остаток изменился. Уменьшите количество.'):t('Unit price changed. Review the new total.','Цена изменилась. Проверьте итог.')));
        return line;
      }));
    }
    root.addEventListener('click',e=>{
      const button=e.target.closest('[data-pb-action]');
      if(!button)return;
      const {pbAction:action,id,ml}=button.dataset;
      if(action==='reset'||action==='relax'){
        if(action==='relax'&&suggestion)filters.elements[suggestion].value='';
        else for(const field of [...filterFields,'sort'])filters.elements[field].value='';
        applyFilters();
      }
      if(action==='save'){
        state.saved=state.saved.includes(id)?state.saved.filter(x=>x!==id):[...state.saved,id];
        paintSaved();
        announce(t('Wishlist updated.','Избранное обновлено.'));
      }
      if(['more','less','remove'].includes(action)){
        const row=state.bag.find(x=>x.id===id&&x.ml===ml);
        if(row){
          if(action==='more'&&row.qty<(variant(id,ml)?.stock||0))row.qty++;
          if(action==='less')row.qty--;
          if(action==='remove'||row.qty<1)state.bag=state.bag.filter(x=>x!==row);
          paintBag();
        }
      }
      save();
    });
    root.addEventListener('submit',e=>{
      const kind=e.target.dataset.pbForm;
      if(!kind)return;
      e.preventDefault();
      if(kind==='filters')return applyFilters();
      if(kind==='add'){
        const ml=form.elements.size.value;
        const row=state.bag.find(x=>x.id===cfg.product&&x.ml===ml);
        if((row?.qty||0)>=(variant(cfg.product,ml)?.stock||0))return announce(t('That quantity is unavailable.','Такое количество недоступно.'));
        if(row)row.qty++;
        else state.bag.push({id:cfg.product,ml,qty:1,price:product(cfg.product).price});
        save();
        paintBag();
        return announce(t('Added to your bag.','Добавлено в корзину.'));
      }
      if(kind==='checkout'){
        if(!state.bag.length)return;
        if(state.bag.some(x=>x.qty>(variant(x.id,x.ml)?.stock||0)))return announce(t('Stock changed. Review the affected items in your bag.','Остатки изменились. Проверьте позиции в корзине.'));
        const changed=state.bag.filter(x=>x.price!==product(x.id)?.price);
        if(changed.length){
          changed.forEach(x=>{x.price=product(x.id).price;});
          save();
          paintBag();
          return announce(t('Review the updated prices, then try again: ','Проверьте новые цены и повторите: ')+changed.map(x=>product(x.id).title).join(', '));
        }
        if(checkout.elements.fail.checked){
          checkout.elements.fail.checked=false;
          return announce(t('Demo payment failed. Your details and bag were kept. Try again.','Демо-оплата не прошла. Данные и корзина сохранены. Повторите попытку.'));
        }
        state.order={id:'PB-'+Date.now().toString(36).toUpperCase(),total:subtotal()+shipping()};
        state.customer={};
        state.bag=[];
        save();
        const forward=document.createElement('a');
        forward.href=cfg.confirmation;
        root.append(forward);
        forward.click();
        forward.remove();
      }
    });
    const order=qs('[data-pb-order]');
    if(order)order.textContent=state.order?state.order.id+' · '+money(state.order.total)+' · '+t('Demo order received','Демо-заказ принят'):t('No demo order in this session.','В этой сессии нет демо-заказа.');
    paintBag();
    paintSaved();
  }
});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();