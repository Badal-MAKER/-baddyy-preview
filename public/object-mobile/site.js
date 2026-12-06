(() => {const run=(function runObjectMobile() {
  for(const root of document.querySelectorAll('[data-object-mobile]:not([data-ready])')) {
    root.dataset.ready='true';
    const ru=String(root.closest('[lang]')?.lang||'').startsWith('ru');
    const t=(en,text)=>ru?text:en;
    const memory=size=>ru?String(size).replace(/(\d)\.(\d)/g,'$1,$2').replace(/ GB\b/g,' ГБ').replace(/ TB\b/g,' ТБ'):size;
    const one=selector=>root.querySelector(selector);
    const all=selector=>Array.from(root.querySelectorAll(selector));
    const config=JSON.parse(one('[data-fs-config]').textContent);
    const key='object-mobile-v1:'+config.key;
    const products=new Map(config.products.map(item=>[item.id,item]));
    const colour=name=>config.colours?.[name]||name;
    const current={bag:[],saved:[],alerts:[],filters:{},reduced:{},choices:{},look:{},details:{},receipt:null,overrides:{},compare:[],device:''};
    try { Object.assign(current,JSON.parse(root.dataset.exportState ?? sessionStorage.getItem(key))||{}); } catch {}
    const status=message=>{one('[data-fs-status]').textContent=message;};
    function save() {
      const data=JSON.stringify(current);
      if(data.length>16384) {status(config.live?t('This session is full. Remove some saved items first.','Сессия заполнена. Удалите часть сохранённых товаров.'):t('This demo session is full. Remove some saved items first.','Демо-сессия заполнена. Удалите часть сохранённых товаров.'));return false;}
      if(root.hasAttribute('data-export-state')) {
        root.dispatchEvent(new CustomEvent('object-mobile-state',{detail:data}));
        return true;
      }
      try {sessionStorage.setItem(key,data);return true;}
      catch {status(t('This browser cannot save your session. Keep this page open to retain it.','Этот браузер не может сохранить сессию. Не закрывайте страницу, чтобы не потерять данные.'));return false;}
    }
    const devicePicker=one('[data-om-model]');
    if(config.device) current.device=config.device;
    const compatibility=id=>{
      const item=products.get(id);
      if(item?.category==='phones')return ['yes',t('Smartphone','Смартфон')];
      if(!current.device)return ['unknown',t('Choose your exact model to verify compatibility.','Выберите свою модель, чтобы проверить совместимость.')];
      const rule=item?.compat.find(row=>row[0]===current.device);
      return rule?[rule[1],rule[2]]:['unknown',t('Compatibility has not been verified for this model.','Совместимость с этой моделью не проверена.')];
    };
    const eligible=id=>['yes','limited'].includes(compatibility(id)[0]);
    const format=amount=>'$'+(Math.round(amount*100)/100).toFixed(2);
    const node=(tag,label,attrs={})=>{
      const element=document.createElement(tag);
      if(label!=null) element.textContent=label;
      for(const [name,value] of Object.entries(attrs)) element.setAttribute(name,value);
      return element;
    };
    const sku=(id,color,size)=>JSON.stringify([id,color,size]);
    const cartCount=()=>current.bag.reduce((sum,line)=>sum+line.qty,0);
    const stock=(id,color,size)=>{
      const item=products.get(id);
      const base=item?.variants.find(v=>v.color===color&&v.size===size)?.stock||0;
      return item?.available?Math.min(base,current.reduced[sku(id,color,size)]??base):0;
    };
    const refreshHeader=()=>{one('[data-fs-bag-link]').textContent=t('Bag (','Корзина (')+cartCount()+')';};
    const updateSaves=()=>{
      for(const b of all('[data-fs-action=save-item]')){
        const active=current.saved.includes(b.dataset.item);
        b.setAttribute('aria-pressed',String(active));
        b.dataset.unsavedLabel ||= b.textContent;
        b.textContent=active?t('Saved','В избранном'):b.dataset.unsavedLabel;
      }
      if(config.view==='wishlist'){
        all('[data-fs-card]').forEach(card=>{card.hidden=!current.saved.includes(card.dataset.fsCard);});
        one('[data-fs-wishlist-empty]').hidden=current.saved.some(id=>products.has(id));
      }
    };
    const price=id=>current.overrides[id]??products.get(id)?.price??0;
    function add(lines) {
      const next=current.bag.map(line=>({...line}));
      for(const line of lines){
        if(!eligible(line.id)){status(compatibility(line.id)[1]);return;}
        const prior=next.find(x=>sku(x.id,x.color,x.size)===sku(line.id,line.color,line.size));
        if((prior?.qty||0)+1>stock(line.id,line.color,line.size)){
          status(t('That variant is unavailable in the requested quantity. Change the size or review your bag.','Этого варианта нет в нужном количестве. Выберите другой вариант или проверьте корзину.'));
          return;
        }
        if(prior) prior.qty++;
        else if(next.length<25) next.push({...line,qty:1,price:price(line.id)});
        else {status(t('The demonstration bag is limited to 25 variants.','В демо-корзине не больше 25 вариантов.'));return;}
      }
      current.bag=next;
      save();
      refreshHeader();
      status(lines.length===1?t('Added to bag.','Добавлено в корзину.'):t('Selected items added to bag.','Выбранные товары добавлены в корзину.'));
    }
    const choiceFor=box=>current.choices[box.dataset.fsChoice];
    const include=box=>box.querySelector('[data-fs-include]')?.checked;
    function updateLook() {
      const total=one('[data-fs-look-total]');
      if(!total)return;
      const boxes=all('[data-fs-choice]').filter(include);
      total.textContent=t('Selected total: ','Итого за выбранное: ')+format(boxes.reduce((sum,box)=>sum+price(box.dataset.fsChoice),0));
    }
    const choiceBoxes=all('[data-fs-choice]');
    for(const box of choiceBoxes) {
      const id=box.dataset.fsChoice;
      const checkbox=box.querySelector('[data-fs-include]');
      if(checkbox) {
        checkbox.checked=current.look[id]!==false;
        checkbox.addEventListener('change',()=>{current.look[id]=checkbox.checked;save();updateLook();});
      }
    }
    function showChoice(box,announce=false) {
      const item=box.dataset.fsChoice;
      const option=choiceFor(box);
      const available=option&&stock(item,option.color,option.size)>0&&eligible(item);
      for(const control of box.querySelectorAll('[data-fs-action=variant]')) {
        control.setAttribute('aria-pressed',String(option?.color===control.dataset.color&&option?.size===control.dataset.size));
      }
      const addButton=box.querySelector('[data-fs-action=add]');
      if(addButton) addButton.disabled=!available;
      const notify=box.querySelector('[data-fs-action=notify]');
      if(notify) notify.hidden=!option||stock(item,option.color,option.size)>0;
      if(announce) box.querySelector('[data-fs-choice-status]').textContent=available?t('Available in this demo.','В наличии в этом демо.'):(!eligible(item)?compatibility(item)[1]:t('This variant is unavailable. Choose another option or save an availability alert.','Этого варианта нет в наличии. Выберите другой или подпишитесь на поступление.'));
    }
    choiceBoxes.forEach(box=>showChoice(box,Boolean(choiceFor(box))));
    const fitOnly=one('[data-om-fit-only]');
    fitOnly?.addEventListener('change',showCompatibility);
    function showCompatibility(){
      for(const label of all('[data-om-fit]')){
        const [level,reason]=compatibility(label.dataset.omFit);
        label.dataset.status=level;
        label.textContent=(ru?{yes:'Совместим',limited:'Работает с ограничениями',no:'Несовместим',unknown:'Не проверено'}:{yes:'Compatible',limited:'Works with limits',no:'Incompatible',unknown:'Unverified'})[level]+' · '+reason;
      }
      if(fitOnly)for(const card of all('[data-fs-card]'))card.hidden=fitOnly.checked&&!eligible(card.dataset.fsCard);
      for(const box of choiceBoxes){
        const check=box.querySelector('[data-fs-include]');
        if(check){check.disabled=!eligible(box.dataset.fsChoice);check.checked=!check.disabled&&current.look[box.dataset.fsChoice]!==false;}
        showChoice(box);
      }
      updateLook();
    }
    if(devicePicker){
      devicePicker.value=current.device;
      devicePicker.addEventListener('change',()=>{
        current.device=devicePicker.value;save();showCompatibility();drawBag();
      });
    }
    for(const link of all('[data-om-use-device]'))link.addEventListener('click',()=>{
      current.device=link.dataset.omUseDevice;save();
    });
    const comparison=one('[data-om-comparison]');
    const differences=one('[data-om-differences]');
    function showComparison(){
      for(const control of all('[data-fs-action=compare]')){
        const active=current.compare.includes(control.dataset.item);
        control.setAttribute('aria-pressed',String(active));
        control.textContent=active?t('Remove from compare','Убрать из сравнения'):t('Add to compare','Добавить к сравнению');
      }
      if(!comparison)return;
      const models=current.compare.map(id=>products.get(id)).filter(Boolean);
      comparison.replaceChildren();
      if(models.length<2){comparison.append(node('p',t('Choose at least two phones from the catalogue.','Выберите в каталоге хотя бы два телефона.')));return;}
      const wrap=node('div',null,{class:'om-table'});
      const table=node('table',null,{'aria-label':t('Smartphone comparison','Сравнение смартфонов')});
      const head=table.createTHead().insertRow();
      head.append(node('th',t('Specification','Характеристика'),{scope:'col'}));
      for(const model of models){
        const th=node('th',null,{scope:'col'});
        th.append(node('a',model.title,{href:model.href}),node('button',t('Remove','Убрать'),{type:'button','data-fs-action':'compare','data-item':model.id}));
        head.append(th);
      }
      const body=table.createTBody();
      for(const [index,title] of (ru?['Экран','Матрица','Ёмкость аккумулятора','Память','Зарядка','Цена']:['Display','Panel','Battery capacity','Storage','Charging','Price']).entries()){
        const values=models.map(model=>index===5?format(model.price):model.spec[index]||'—');
        if(differences.checked&&new Set(values).size===1)continue;
        const row=body.insertRow();row.append(node('th',title,{scope:'row'}),...values.map(value=>node('td',value)));
      }
      wrap.append(table);comparison.append(wrap);
    }
    differences?.addEventListener('change',showComparison);
    const filter=one('[data-fs-filter]');
    if(filter){
      const collectionKey=location.pathname+(location.hash.startsWith('#/')?location.hash.split('?')[0]:'');
      const saved=current.filters[collectionKey]||{};
      const cards=all('[data-fs-card]');
      const grid=cards[0]?.parentElement;
      for(const field of filter.elements) if(field.name && saved[field.name]!=null) field.value=saved[field.name];
      const panel=filter.closest('details');
      if(matchMedia('(min-width: 780px)').matches) panel.open=true;
      function apply(){
        const {query,brand,size,colour,sort,maxPrice}=Object.fromEntries(new FormData(filter));
        const keywords=query.trim().toLowerCase().split(/\s+/).filter(Boolean);
        const sorted=[...cards];
        if(sort==='Price low to high'||sort==='Price high to low') sorted.sort((a,b)=>(products.get(a.dataset.fsCard).price-products.get(b.dataset.fsCard).price)*(sort==='Price low to high'?1:-1));
        if(sort==='Name') sorted.sort((a,b)=>products.get(a.dataset.fsCard).title.localeCompare(products.get(b.dataset.fsCard).title));
        let visible=0;
        for(const card of sorted) {
          const item=products.get(card.dataset.fsCard);
          const haystack=[item.title,item.brand,item.id,item.summary].join(' ').toLowerCase();
          const matchedVariants=item.variants.some(v=>(!size||v.size===size)&&(!colour||v.color===colour)&&(!size||stock(item.id,v.color,v.size)>0));
          card.hidden=!(keywords.every(word=>haystack.includes(word))&&(!brand||brand===item.brand)&&(!maxPrice||item.price<=Number(maxPrice))&&((!size&&!colour)||matchedVariants));
          if(!card.hidden) visible++;
          grid.append(card);
        }
        one('[data-fs-count]').textContent=visible+t(' items',' товаров');
        one('[data-fs-empty]').hidden=visible!==0;
      }
      const saveFilters=()=>{
        const recent=Object.entries(current.filters).filter(([entry])=>entry!==collectionKey).slice(-14);
        current.filters=Object.fromEntries([...recent,[collectionKey,{...Object.fromEntries(new FormData(filter)),scroll:scrollY}]]);
        save();apply();
      };
      filter.querySelector('input[type=search]').maxLength=90;
      filter.addEventListener('input',saveFilters);
      filter.addEventListener('submit',event=>{event.preventDefault();saveFilters();});
      filter.querySelector('[data-fs-action=reset]').addEventListener('click',()=>{filter.reset();saveFilters();});
      root.addEventListener('click',event=>{
        if(!event.target.closest('a[href]')) return;
        const entry=current.filters[collectionKey]||Object.fromEntries(new FormData(filter));
        current.filters[collectionKey]={...entry,scroll:scrollY};
        save();
      },true);
      apply();
      if(saved.scroll && !root.hasAttribute('data-export-state')) requestAnimationFrame(()=>scrollTo(0,saved.scroll));
    }
    const bag=one('[data-fs-bag]');
    const subtotal=()=>Math.round(current.bag.reduce((sum,line)=>sum+price(line.id)*line.qty,0)*100)/100;
    const hasConflict=()=>current.bag.some(line=>line.qty>stock(line.id,line.color,line.size)||!eligible(line.id)||line.price!==price(line.id));
    const shipping=()=>subtotal()>=100 || !current.bag.length?0:5;
    function drawBag() {
      if(!bag)return;
      bag.replaceChildren();
      if(!current.bag.length) bag.append(node('p',t('Your bag is empty.','Корзина пуста.')));
      current.bag.forEach((line,index)=>{
        const item=products.get(line.id);
        const quantity=stock(line.id,line.color,line.size);
        const invalid=line.qty>quantity;
        const row=node('article',null,{class:'fs-bag-line'});
        if(item?.image) row.append(node('img',null,{src:item.image,alt:item.title}));
        const fields=node('div');
        fields.append(item?node('a',item.title,{href:item.href}):node('strong',t('Removed product','Товар удалён')),
          node('p',colour(line.color)+(line.size==='-'?t(' · One size',' · Один вариант'):' · '+memory(line.size))+' · '+format(price(line.id))),
          node('p',t('Quantity: ','Количество: ')+line.qty));
        if(!eligible(line.id))fields.append(node('p',compatibility(line.id)[1],{role:'alert',class:'fs-error'}));
        if(line.price!==price(line.id))fields.append(node('p',t('Price changed from ','Цена изменилась с ')+format(line.price)+t(' to ',' на ')+format(price(line.id))+'.',{role:'alert',class:'fs-error'}));
        if(invalid) fields.append(node('p',t('Stock changed: ','Остаток изменился: ')+quantity+t(' available. Adjust this line before checkout.',' шт. Измените строку перед оформлением.'),{role:'alert',class:'fs-error'}));
        if(config.view==='bag') {
          const addControl=(action,label)=>fields.append(node('button',label,{type:'button',class:'fs-quiet','data-fs-action':action,'data-index':index}));
          addControl('less','−');
          if(line.qty<quantity)addControl('more','+');
          addControl('remove',t('Remove','Удалить'));
          if(!invalid) addControl('simulate-stock',t('Simulate stock change','Смоделировать изменение остатка'));
          if(line.price!==price(line.id))addControl('accept-price',t('Accept updated price','Принять новую цену'));
          else if(item)addControl('simulate-price',t('Simulate price change','Смоделировать изменение цены'));
        }
        row.append(fields);bag.append(row);
      });
      one('[data-fs-total]').textContent=current.bag.length?t('Subtotal ','Товары ')+format(subtotal())+t(' · Delivery ',' · Доставка ')+format(shipping())+t(' · Total ',' · Итого ')+format(subtotal()+shipping()):'';
      const checkoutLink=one('[data-fs-to-checkout]');
      if(checkoutLink)checkoutLink.hidden=!current.bag.length||hasConflict();
      refreshHeader();
    }
    const form=one('[data-fs-checkout]');
    if(form){
      const names=['name','email','address','postcode'];
      for(const name of names)form.elements[name].value=current.details[name]||'';
      const remember=()=>{
        current.details=Object.fromEntries(names.map(name=>[name,form.elements[name].value.trim()]));
        return save();
      };
      form.addEventListener('input',remember);
      const live=!!form.dataset.lead&&typeof window.baddyyLead==='function';
      let busy=false;
      const lineText=line=>products.get(line.id).title+' × '+line.qty+' · '+colour(line.color)+(line.size==='-'?'':' · '+memory(line.size));
      const finish=sent=>{
        const previous={...current};
        current.receipt={id:'FS-'+Date.now().toString(36).toUpperCase(),total:subtotal()+shipping(),sent,
          lines:current.bag.map(line=>({title:products.get(line.id).title,qty:line.qty,color:line.color,size:line.size}))};
        // The demo reduces stock locally; a real order leaves stock to the shop owner.
        if(!sent)current.reduced=Object.fromEntries([...Object.entries(current.reduced),...current.bag.map(line=>[
          sku(line.id,line.color,line.size),stock(line.id,line.color,line.size)-line.qty,
        ])]);
        current.bag=[];current.details={};
        if(!save()) {Object.assign(current,previous);return;}
        const next=one('[data-fs-confirm-link]');
        next.click();
      };
      const pay=event=>{
        event.preventDefault();
        if(busy)return;
        if(!form.reportValidity()||!remember())return;
        if(!current.bag.length||hasConflict()) {status(live?t('Review your bag before sending the order.','Проверьте корзину перед отправкой заказа.'):t('Review your bag before paying.','Проверьте корзину перед оплатой.'));return;}
        const error=one('[data-fs-payment-error]');
        if(live) {
          const button=form.querySelector('button[type=submit]');
          error.hidden=true;busy=true;button.disabled=true;
          const details=current.details;
          const sending=window.baddyyLead(form,{name:details.name,email:details.email,address:details.address,postcode:details.postcode,
            order:current.bag.map(line=>lineText(line)+' · '+format((products.get(line.id)?.price||0)*line.qty)).join('\n'),
            total:t('Subtotal ','Товары ')+format(subtotal())+t(' · Delivery ',' · Доставка ')+format(shipping())+t(' · Total ',' · Итого ')+format(subtotal()+shipping()),
            _raw:JSON.stringify({bag:current.bag,currency:'USD'})});
          sending.then(()=>{busy=false;button.disabled=false;finish(true);},()=>{busy=false;button.disabled=false;error.hidden=false;});
          return;
        }
        error.hidden=!form.elements.failure.checked;
        if(!error.hidden)return;
        finish(false);
      };
      form.addEventListener('submit',pay);
      form.querySelector('button[type=submit]').addEventListener('click',pay);
    }
    const receipt=one('[data-fs-receipt]');
    if(receipt) {
      const order=current.receipt;
      if(!order)receipt.append(node('p',config.live?t('No orders sent from this browser yet.','Из этого браузера заказов пока не было.'):t('No demonstration order yet.','Демо-заказов пока нет.')));
      else {
        receipt.append(node('strong',order.sent?t('Order sent. We will confirm availability, delivery and payment by email.','Заказ отправлен. Наличие, доставку и оплату подтвердим по электронной почте.'):t('Demo order ','Демо-заказ ')+order.id),node('p',t('Total ','Итого ')+format(order.total)));
        for(const line of order.lines)receipt.append(node('p',line.title+' × '+line.qty+' · '+colour(line.color)+(line.size==='-'?'':' · '+memory(line.size))));
      }
    }
    root.addEventListener('click',event=>{
      const b=event.target.closest('[data-fs-action]');
      if(!b)return;
      const box=b.closest('[data-fs-choice]');
      const id=b.dataset.item;
      switch(b.dataset.fsAction){
        case 'save-item':
          current.saved=current.saved.includes(id)?current.saved.filter(saved=>saved!==id):[...current.saved,id];
          save();updateSaves();
          break;
        case 'compare':
          if(current.compare.includes(id))current.compare=current.compare.filter(item=>item!==id);
          else if(current.compare.length<3)current.compare.push(id);
          else {status(t('Compare up to three smartphones.','Сравнить можно не больше трёх смартфонов.'));break;}
          save();showComparison();status(current.compare.length+' phone(s) selected.');break;
        case 'variant':
          current.choices[box.dataset.fsChoice]={id:box.dataset.fsChoice,color:b.dataset.color,size:b.dataset.size};
          save();showChoice(box,true);
          break;
        case 'add':
          if(choiceFor(box))add([choiceFor(box)]);
          break;
        case 'notify': {
          const option=choiceFor(box);
          if(!option)break;
          const value=sku(id,option.color,option.size);
          if(!current.alerts.includes(value))current.alerts.push(value);
          if(save())status(t('Alert saved for this demo session. No email is sent.','Подписка сохранена в этой демо-сессии. Письма не отправляются.'));
          break;
        }
        case 'gallery': one('[data-fs-main-image]').src=b.dataset.image;break;
        case 'add-look': {
          const selected=choiceBoxes.filter(include);
          if(!selected.length||selected.some(choice=>!choiceFor(choice))) {status(t('Choose a colour and size for each included item.','Выберите вариант для каждой добавленной вещи.'));break;}
          add(selected.map(choiceFor));break;
        }
        case 'more':
        case 'less':
        case 'remove':
        case 'simulate-price':
        case 'accept-price':
        case 'simulate-stock': {
          const index=Number(b.dataset.index);
          const line=current.bag[index];
          if(!line)break;
          const amount=stock(line.id,line.color,line.size);
          if(b.dataset.fsAction==='simulate-price')current.overrides[line.id]=price(line.id)+5;
          else if(b.dataset.fsAction==='accept-price')line.price=price(line.id);
          else if(b.dataset.fsAction==='simulate-stock') current.reduced[sku(line.id,line.color,line.size)]=Math.max(0,line.qty-1);
          else if(b.dataset.fsAction==='more') line.qty=Math.min(amount,line.qty+1);
          else if(b.dataset.fsAction==='less') line.qty=Math.min(amount,line.qty-1);
          else line.qty=0;
          current.bag=current.bag.filter(item=>item.qty>0);
          save();drawBag();break;
        }
      }
    });
    showCompatibility();
    showComparison();
    drawBag();
    refreshHeader();
    updateSaves();
    updateLook();
  }
});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();