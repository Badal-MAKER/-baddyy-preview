export function runCrumb() {
  const root=document.querySelector('[data-crumb-field]');
  if (!root) return;
  const {ru,view,key,site,cafes,dishes,sets,choices,rules,live}=JSON.parse(root.querySelector('[data-cf-config]').textContent);
  const t=(en,translation)=>ru?translation:en;
  const $=selector=>root.querySelector(selector);
  const all=selector=>Array.from(root.querySelectorAll(selector));
  const slot=name=>$('[data-cf-slot="'+name+'"]');
  const out=(name,text)=>{const node=slot(name);if(node) node.textContent=text;};
  const form=name=>$('[data-cf-form="'+name+'"]');
  const money=n=>new Intl.NumberFormat(ru?'ru-RU':'en-US',{style:'currency',currency:'USD'}).format(n);
  const number=value=>Number(value)||0;
  const rule=id=>rules.find(x=>x.id===id);
  const choice=id=>choices.find(x=>x.id===id);
  const dish=id=>dishes.find(x=>x.id===id);
  const cafe=id=>cafes.find(x=>x.id===id);
  const storeKey='crumb-field:v1:'+site;
  let loaded;
  try {loaded=JSON.parse(root.dataset.exportState||localStorage.getItem(storeKey)||'{}');} catch {loaded={};}
  const state={
    cafe:cafes[0]?.id,method:'pickup',address:'',zip:'',date:'',time:'',confirmed:false,
    bag:[],history:[],favorites:[],pair:{},contact:{},pass:false,query:'',changes:[],...loaded,
  };
  function save(){
    const json=JSON.stringify(state);
    try {localStorage.setItem(storeKey,json);} catch { /* Sandboxed previews use the frame bridge. */ }
    root.dispatchEvent(new CustomEvent('crumb-state',{detail:json}));
  }
  const today=(offset=0)=>{
    const date=new Date();
    date.setDate(date.getDate()+offset);
    return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  };
  const methodName=method=>method==='delivery'?t('Delivery','Доставка'):t('Pickup','Самовывоз');
  const validZip=zip=>['10001','10002'].includes(zip);
  const visibleDish=(item,location=state.cafe)=>!!item&&item.active!==false&&(!item.cafes.length||item.cafes.includes(location));
  const charge=(item,location=state.cafe)=>Math.max(0,number(item?.price)+number(cafe(location)?.surcharge));
  const availableTimes=(location,method,date)=>{
    const slots=cafe(location)?.slots||[];
    if(date<today()||(method==='delivery'&&!cafe(location)?.delivery)) return [];
    return slots.filter((_,index)=>index!==1);
  };
  const context=()=>[cafe(state.cafe)?.title,methodName(state.method),state.date,state.time].filter(Boolean).join(' · ');
  const ready=()=>state.confirmed&&availableTimes(state.cafe,state.method,state.date).includes(state.time)&&
    (state.method!=='delivery'||(state.address&&validZip(state.zip)));
  const replacement=(id,category)=>dishes.find(x=>x.id!==id&&x.category===category&&visibleDish(x));
  const pairItems=(pair=state.pair)=>[dish(pair.sandwich),dish(pair.soup)];
  const pairPrice=pair=>Math.max(0,pairItems(pair).reduce((sum,x)=>sum+charge(x),0)-
    number(rule('pair')?.price)+number(choice(pair.side)?.price)+number(choice(pair.extra)?.price));
  const validPair=pair=>pairItems(pair).every(item=>visibleDish(item))&&!!choice(pair.side);
  const dishExtras=(line,item=dish(line.id))=>{
    const ids=line.extras||[line.extra];
    return (item?.extras||[]).filter(extra=>ids.includes(extra.id));
  };
  const dishLine=data=>({type:'dish',id:key,variant:data.get('variant'),extras:data.getAll('extra')});
  const dishPrice=line=>{
    const item=dish(line.id);
    return Math.max(0,charge(item)+number(item?.variants.find(x=>x.id===line.variant)?.price)+dishExtras(line,item).reduce((sum,extra)=>sum+extra.price,0));
  };
  const linePrice=line=>line.type==='pair'?pairPrice(line.pair):dishPrice(line);
  const validLine=line=>line.type==='pair'?validPair(line.pair):visibleDish(dish(line.id));
  const subtotal=()=>state.bag.filter(validLine).reduce((sum,line)=>sum+linePrice(line),0);
  const total=()=>subtotal()+(state.bag.length&&state.method==='delivery'?number(rule('delivery')?.price):0);
  const orderName=line=>line.type==='pair'
    ?[...pairItems(line.pair),choice(line.pair.side),choice(line.pair.extra)].filter(Boolean).map(x=>x.title).join(' + ')
    :[dish(line.id)?.title,dish(line.id)?.variants.find(x=>x.id===line.variant)?.title,...dishExtras(line).map(extra=>extra.title)].filter(Boolean).join(' · ');
  const node=(tag,text,cls)=>{
    const element=document.createElement(tag);
    if(text) element.textContent=text;
    if(cls) element.className=cls;
    return element;
  };
  const button=(label,handler)=>{
    const element=node('button',label);
    element.type='button';
    element.addEventListener('click',handler);
    return element;
  };
  function follow(selector){
    const target=$(selector);
    if(target) target.click();
  }
  function changes(previous,location){
    if(previous===location) return;
    state.changes=[];
    if(number(cafe(previous)?.surcharge)!==number(cafe(location)?.surcharge))
      state.changes.push('price');
    if(state.bag.some(line=>!validLine(line))||!validPair(state.pair))
      state.changes.push('items');
  }
  function add(line){
    if(state.bag.length>=20){
      out('notice',t('The demo bag holds up to 20 entries.','В демо-корзину можно добавить до 20 позиций.'));
      return;
    }
    state.bag.push(line);
    save();
    out('count',state.bag.length);
    const bag=$('.cf-bag');
    const notice=slot('notice');
    if(notice){
      const link=bag.cloneNode(false);
      link.textContent=t('Open bag','Открыть корзину');
      notice.replaceChildren(document.createTextNode(t('Added to your bag. ','Добавлено в корзину. ')),link);
    }
  }
  function renderPair(){
    const pair=form('pair');
    if(!pair) return;
    const fields=pair.elements;
    for(const name of ['sandwich','soup','side','extra']){
      if(state.pair[name]===undefined || !Array.from(fields[name].options).some(option=>option.value===state.pair[name]))
        state.pair[name]=fields[name].options[0]?.value||'';
      fields[name].value=state.pair[name];
    }
    out('pair-price',money(pairPrice(state.pair)));
    out('order-context',context()||t('Choose café or time','Выберите кафе или время'));
    const invalid=['sandwich','soup'].filter(name=>!visibleDish(dish(state.pair[name])));
    pair.querySelector('[type=submit]').disabled=!validPair(state.pair);
    const actions=slot('pair-action');
    actions.replaceChildren();
    out('pair-replacement',invalid.map(name=>(dish(state.pair[name])?.title||'')+' '+t('is unavailable here.','недоступен в этом кафе.')).join(' '));
    for(const name of invalid){
      const candidate=replacement(state.pair[name],name==='sandwich'?'sandwiches':'soups');
      if(candidate) actions.append(button(t('Replace with ','Заменить на ')+candidate.title,()=>{
        state.pair[name]=candidate.id;
        save();
        renderPair();
        fields[name].focus();
      }));
    }
  }
  function renderDish(){
    const dishForm=form('dish');
    const item=dish(key);
    if(!dishForm||!item) return;
    out('dish-price',money(dishPrice(dishLine(new FormData(dishForm)))));
    dishForm.querySelector('[type=submit]').disabled=!visibleDish(item);
    const favorite=$('[data-cf-action=favorite]');
    favorite.setAttribute('aria-pressed',String(state.favorites.includes(key)));
    favorite.textContent=state.favorites.includes(key)?t('Remove from favourites','Убрать из избранного'):t('Save to favourites','В избранное');
  }
  function renderBag(){
    const bag=slot('bag-items');
    if(!bag) return;
    bag.replaceChildren();
    if(!state.bag.length) bag.append(node('p',t('Your bag is empty.','Корзина пока пуста.')));
    state.bag.forEach((line,index)=>{
      const valid=validLine(line);
      const row=node('article','','cf-row');
      row.append(node('strong',orderName(line)),node('span',valid?money(linePrice(line)):t('Unavailable here','Недоступно в этом кафе')),
        button(t('Remove','Удалить'),()=>{state.bag.splice(index,1);save();refreshBag();}));
      const candidates=line.type==='pair'
        ?['sandwich','soup'].filter(name=>!visibleDish(dish(line.pair[name]))).map(name=>[name,replacement(line.pair[name],name==='sandwich'?'sandwiches':'soups')])
        :valid?[]:[['id',replacement(line.id,dish(line.id)?.category)]];
      for(const [name,candidate] of candidates){
        if(!candidate) continue;
        row.append(button(t('Replace with ','Заменить на ')+candidate.title,()=>{
          if(line.type==='pair') line.pair[name]=candidate.id;
          else {line.id=candidate.id;line.variant=candidate.variants[0]?.id||'';line.extras=[];delete line.extra;}
          save();
          refreshBag();
        }));
      }
      bag.append(row);
    });
  }
  function refreshBag(){
    renderBag();
    out('count',state.bag.length);
    out('order-total',t('Total ','Итого ')+money(total()));
    out('bag-context',context());
    const checkout=slot('checkout-link');
    if(checkout) checkout.hidden=!state.bag.length||!state.bag.every(validLine);
    if(view==='bag'&&state.changes.includes('price'))
      out('notice',t('Prices were recalculated for your selected café.','Цены пересчитаны для выбранного кафе.'));
  }
  function updatePickup(){
    const pickup=form('pickup');
    if(!pickup) return;
    const fields=pickup.elements;
    const delivery=fields.method.value==='delivery';
    $('.cf-address').hidden=!delivery;
    fields.address.required=delivery;
    fields.zip.required=delivery;
    const current=fields.time.value||state.time;
    const location=cafe(fields.cafe.value);
    const choices=availableTimes(fields.cafe.value,fields.method.value,fields.date.value);
    fields.time.replaceChildren(new Option(t('Choose a time','Выберите время'),''));
    for(const time of location?.slots||[]){
      const option=new Option(time+(choices.includes(time)?'':t(' · Unavailable',' · Недоступно')),time);
      option.disabled=!choices.includes(time);
      fields.time.add(option);
    }
    fields.time.value=choices.includes(current)?current:'';
    out('pickup-notice',!location?.slots.length?t('This café is closed. Choose another café.','Это кафе закрыто. Выберите другое кафе.'):
      delivery&&!location.delivery?t('Delivery is unavailable from this café.','Из этого кафе доставка недоступна.'):
      current&&!choices.includes(current)?t('That time is unavailable. Choose an open slot.','Это время недоступно. Выберите свободный интервал.'):'');
  }
  function cateringCost(){
    const setup=form('catering');
    if(!setup) return null;
    const set=sets.find(x=>x.id===setup.elements.set.value);
    if(!set) return null;
    const guests=number(setup.elements.guests.value);
    const minimum=number(set.minimum)||1;
    setup.elements.date.min=today(number(set.lead));
    const label=money(set.price)+t(' per guest · ',' за гостя · ')+money(set.price*guests)+
      t(' total · Minimum ',' всего · Минимум ')+minimum+t(' guests · Lead time ',' гостей · Подготовка ')+set.lead+t(' days',' дн.');
    out('catering-price',label);
    for(const control of all('[data-cf-action=catering-set]')) control.setAttribute('aria-pressed',String(control.dataset.set===set.id));
    return {set,guests,minimum,label};
  }
  function renderOrder(){
    const order=state.history[0];
    const receipt=slot('receipt');
    if(receipt) receipt.textContent=order
      ?[order.id,order.cafe,methodName(order.method),order.date,order.time,money(order.total)].filter(Boolean).join(' · ')
      :t('No order yet. Start from the menu.','Пока нет заказа. Начните с меню.');
    const statuses=order?.method==='delivery'
      ?[t('Accepted','Принят'),t('In the kitchen','На кухне'),t('Out for delivery','В пути'),t('Delivered','Доставлен')]
      :[t('Accepted','Принят'),t('In the kitchen','На кухне'),t('Ready for pickup','Готов к выдаче'),t('Collected','Получен')];
    out('tracking',order?t('Demo update · ','Демо-уведомление · ')+statuses[order.stage]:'');
    const timeline=slot('timeline');
    if(timeline){
      timeline.replaceChildren(...(order?statuses.map((label,index)=>{
        const step=node('li',label,index<order.stage?'cf-step-complete':'');
        if(index===order.stage) step.setAttribute('aria-current','step');
        return step;
      }):[]));
      timeline.hidden=!order;
    }
    const pickupReady=order?.method==='pickup'&&order.stage===2;
    out('tracking-title',live?(order?t('Order received','Заказ получен'):t('No order yet','Заказа пока нет')):pickupReady?t('Ready for pickup','Заказ готов'):(statuses[order?.stage]||''));
    const advance=$('[data-cf-action=advance]');
    if(advance){
      advance.disabled=!order||order.stage>=statuses.length-1;
      advance.textContent=pickupReady?t('Collect order','Забрать заказ'):t('Advance demo status','Следующий статус в демо');
    }
    const history=slot('history');
    if(history){
      history.replaceChildren(...state.history.map(row=>node('p',[row.id,row.date,row.cafe,money(row.total)].join(' · '))));
      if(!state.history.length) history.append(node('p',live?t('No orders on this device yet.','На этом устройстве пока нет заказов.'):t('You have no demo orders yet.','У вас пока нет демо-заказов.')));
    }
  }
  const goCheckout=()=>{
    const checkout=form('checkout');
    if(!checkout) return;
    for(const name of ['name','email','phone']) checkout.elements[name].value=state.contact[name]||'';
    out('checkout-context',ready()?context():t('Choose fulfilment and an available time before paying.','Перед оплатой выберите получение и свободное время.'));
    checkout.querySelector('[type=submit]').disabled=!state.bag.length||!state.bag.every(validLine)||!ready();
    if(!state.bag.length) out('checkout-notice',t('The bag is empty.','Корзина пуста.'));
  };
  function renderAccount(){
    const points=state.history.reduce((sum,order)=>sum+Math.floor(order.subtotal*number(rule('points')?.price)),0);
    out('points',points+t(' demo points',' демо-баллов'));
    out('pass',state.pass?t('Demo pass active','Демо-абонемент активен'):t('Activate for ','Подключить за ')+money(number(rule('pass')?.price)));
    const control=$('[data-cf-action=pass]');
    if(control) control.textContent=state.pass?t('Cancel demo pass','Отменить демо-абонемент'):t('Activate demo pass','Подключить демо-абонемент');
  }
  function filter(kind,query){
    const search=query.trim().toLowerCase();
    const records=kind==='menu'?dishes:cafes;
    const cards=all(kind==='menu'?'[data-cf-dish]':'[data-cf-cafe]');
    let count=0;
    for(const card of cards){
      const id=kind==='menu'?card.dataset.cfDish:card.dataset.cfCafe;
      const item=records.find(x=>x.id===id);
      card.hidden=![item.title,item.summary,item.address].filter(Boolean).join(' ').toLowerCase().includes(search);
      if(!card.hidden) count++;
    }
    const empty=slot(kind+'-empty');
    if(empty){
      empty.hidden=count>0;
      empty.textContent=t('No results. Try another search.','Ничего не найдено. Измените запрос.');
    }
  }
  root.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if(link?.dataset.cfSelectCafe) {state.pendingCafe=link.dataset.cfSelectCafe;save();}
    if(link?.dataset.cfMethod) {state.pendingMethod=link.dataset.cfMethod;save();}
    const control=event.target.closest('[data-cf-action]');
    const action=control?.dataset.cfAction;
    if(action==='favorite'){
      state.favorites=state.favorites.includes(key)?state.favorites.filter(id=>id!==key):[...state.favorites,key];
      save();
      renderDish();
    }
    if(action==='catering-set'){
      const setup=form('catering');
      setup.elements.set.value=control.dataset.set;
      cateringCost();
      if(setup.elements.date.value<setup.elements.date.min) setup.elements.date.value=setup.elements.date.min;
      setup.elements.set.focus();
    }
    if(action==='pass'){state.pass=!state.pass;save();renderAccount();}
    if(action==='advance'&&state.history[0]){state.history[0].stage++;save();renderOrder();}
  });
  root.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      const menu=$('.cf-mobile[open]');
      if(menu){menu.open=false;menu.querySelector('summary').focus();}
    }
  });
  root.addEventListener('input',event=>{
    const target=event.target;
    if(target.dataset.cfSearch) filter(target.dataset.cfSearch,target.value);
    if(target.form?.dataset.cfForm==='catering') cateringCost();
    if(target.form?.dataset.cfForm==='checkout'&&['name','email','phone'].includes(target.name)){
      state.contact[target.name]=target.value.slice(0,120);
      save();
    }
  });
  root.addEventListener('change',event=>{
    const target=event.target;
    if(target.form?.dataset.cfForm==='pair'){
      state.pair[target.name]=target.value;
      save();
      renderPair();
    }
    if(target.form?.dataset.cfForm==='dish') renderDish();
    if(target.form?.dataset.cfForm==='pickup'&&['method','cafe','date','time'].includes(target.name)) updatePickup();
  });
  root.addEventListener('submit',event=>{
    const current=event.target;
    const kind=current.dataset.cfForm;
    if(!kind) return;
    event.preventDefault();
    const data=new FormData(current);
    const fields=Object.fromEntries(data);
    if(kind==='search'){
      state.query=fields.q;
      save();
      follow('nav a[href*="menu"]');
    }
    if(kind==='pair'&&validPair(state.pair)) add({type:'pair',pair:{...state.pair}});
    if(kind==='dish'&&visibleDish(dish(key))) add(dishLine(data));
    if(kind==='pickup'){
      if(!availableTimes(fields.cafe,fields.method,fields.date).includes(fields.time)){
        out('pickup-notice',t('Choose an available time.','Выберите доступное время.'));
        return;
      }
      if(fields.method==='delivery'&&(!fields.address.trim()||!validZip(fields.zip))){
        out('pickup-notice',t('We deliver only to ZIP 10001 or 10002.','Доставляем только по индексам 10001 и 10002.'));
        return;
      }
      const previous=state.cafe;
      Object.assign(state,{...fields,confirmed:true,pendingCafe:undefined,pendingMethod:undefined});
      changes(previous,state.cafe);
      save();
      if(state.changes.includes('items')&&state.bag.some(line=>!validLine(line))) follow('.cf-bag');
      else follow('nav a[href*="menu"]');
    }
    if(kind==='checkout'){
      if(!state.bag.length||!state.bag.every(validLine)||!ready()){
        out('checkout-notice',t('Review your bag and choose an available fulfilment time.','Проверьте корзину и выберите доступное время получения.'));
        return;
      }
      // Lead contract v1: on the exported site the order goes to /admin (no online payment).
      if(current.dataset.lead&&typeof window.baddyyLead==='function'){
        const button=current.querySelector('[type=submit]');
        if(button?.disabled) return;
        const lines=state.bag.filter(validLine).map(line=>orderName(line)+' · '+money(linePrice(line)));
        const where=[context(),state.method==='delivery'?[state.address,state.zip].filter(Boolean).join(', '):''].filter(Boolean).join('\n');
        if(button) button.disabled=true;
        out('checkout-notice',t('Sending your order…','Отправляем заказ…'));
        window.baddyyLead(current,{name:fields.name||'',email:fields.email||'',phone:fields.phone||'',order:lines.concat(where).join('\n'),total:money(total()),
          _raw:JSON.stringify({bag:state.bag,cafe:state.cafe,method:state.method,date:state.date,time:state.time})}).then(()=>{
          if(button) button.disabled=false;
          state.history.unshift({id:'CF-'+Date.now().toString(36).toUpperCase(),cafe:cafe(state.cafe)?.title,method:state.method,
            date:state.date,time:state.time,total:total(),subtotal:subtotal(),stage:0,sent:true});
          state.history=state.history.slice(0,20);state.bag=[];state.changes=[];state.contact={};save();
          follow('[data-cf-confirm]');
        },()=>{
          if(button) button.disabled=false;
          out('checkout-notice',t('The order was not sent. Your bag and details are still here — please try again.','Заказ не отправлен. Корзина и данные сохранены — попробуйте ещё раз.'));
        });
        return;
      }
      if(fields.fail){out('checkout-notice',t('Demo payment failed. Clear the simulation checkbox and retry. Your bag and contact details are saved.','Ошибка демо-оплаты. Снимите флажок симуляции и повторите попытку. Корзина и контакты сохранены.'));return;}
      state.history.unshift({id:'CF-'+Date.now().toString(36).toUpperCase(),cafe:cafe(state.cafe)?.title,method:state.method,
        date:state.date,time:state.time,total:total(),subtotal:subtotal(),stage:0});
      state.history=state.history.slice(0,20);
      state.bag=[];
      state.changes=[];
      state.contact={};
      save();
      follow('[data-cf-confirm]');
    }
    if(kind==='catering'){
      const quote=cateringCost();
      if(!quote||quote.guests<quote.minimum){
        out('catering-receipt',t('Increase the guest count to the set minimum.','Увеличьте число гостей до минимума для набора.'));
        return;
      }
      const request={set:quote.set.id,guests:quote.guests,date:fields.date,method:fields.method,total:quote.set.price*quote.guests};
      // Lead contract v1: on the exported site the catering request goes to /admin.
      if(current.dataset.lead&&typeof window.baddyyLead==='function'){
        const button=current.querySelector('[type=submit]');
        if(button?.disabled) return;
        if(button) button.disabled=true;
        out('catering-receipt',t('Sending your request…','Отправляем заявку…'));
        window.baddyyLead(current,{set:quote.set.title,guests:String(quote.guests),date:fields.date||'',method:methodName(fields.method),
          name:fields.name||'',email:fields.email||'',notes:fields.notes||'',estimate:money(request.total),
          _raw:JSON.stringify(request)}).then(()=>{
          if(button) button.disabled=false;
          state.catering={...request,sent:true};save();
          follow('[data-cf-catering-confirm]');
        },()=>{
          if(button) button.disabled=false;
          out('catering-receipt',t('The request was not sent. Your details are still here — please try again.','Заявка не отправлена. Данные сохранены — попробуйте ещё раз.'));
        });
        return;
      }
      state.catering=request;
      save();
      follow('[data-cf-catering-confirm]');
    }
    if(kind==='gift'){
      if(current.dataset.lead&&typeof window.baddyyLead==='function'){
        const button=current.querySelector('[type=submit]');
        if(button?.disabled) return;
        if(button) button.disabled=true;
        out('gift-receipt',t('Sending your request…','Отправляем заявку…'));
        window.baddyyLead(current,{amount:money(number(fields.amount)),recipient:fields.recipient||'',name:fields.name||'',email:fields.email||'',notes:fields.notes||''}).then(()=>{
          if(button) button.disabled=false;
          current.reset();
          out('gift-receipt',t('Request sent. We will email you the payment details.','Заявка отправлена. Реквизиты для оплаты пришлём на вашу почту.'));
        },()=>{
          if(button) button.disabled=false;
          out('gift-receipt',t('The request was not sent. Please try again.','Заявка не отправлена. Попробуйте ещё раз.'));
        });
        return;
      }
      out('gift-receipt',t('Demo card created · ','Демо-карта создана · ')+money(number(fields.amount))+t(' · No email was sent.',' · Письмо не отправлено.'));
    }
  });
  for(const item of dishes){
    for(const element of all('[data-cf-availability]')) if(element.dataset.cfAvailability===item.id)
      element.textContent=visibleDish(item)?t('Available at this café','Доступно в этом кафе'):t('Unavailable at this café','Недоступно в этом кафе');
    for(const element of all('[data-cf-price]')) if(element.dataset.cfPrice===item.id) element.textContent=money(charge(item));
  }
  if(form('pickup')){
    const fields=form('pickup').elements;
    fields.cafe.value=state.pendingCafe||state.cafe;
    fields.method.value=state.pendingMethod||state.method;
    fields.date.min=today();
    fields.date.value=state.date>=today()?state.date:today();
    fields.address.value=state.address;
    fields.zip.value=state.zip;
    updatePickup();
  }
  if(form('catering')){
    cateringCost();
    form('catering').elements.date.value=form('catering').elements.date.min;
  }
  const search=$('[data-cf-search=menu]');
  if(search&&state.query){search.value=state.query;filter('menu',state.query);state.query='';save();}
  if(view==='favorites'){
    for(const card of all('[data-cf-dish]')) card.hidden=!state.favorites.includes(card.dataset.cfDish);
    const empty=slot('favorites-empty');
    empty.hidden=all('[data-cf-dish]').some(card=>!card.hidden);
    empty.textContent=t('No favourites saved yet.','Пока нет избранных блюд.');
  }
  if(view==='catering-confirmation'){
    const quote=state.catering;
    const set=sets.find(item=>item.id===quote?.set);
    out('catering-receipt',quote
      ?[quote.sent?t('Request sent','Заявка отправлена'):t('Demo request received','Демо-заявка принята'),set?.title,quote.date,methodName(quote.method),
        quote.guests+t(' guests',' гостей'),money(quote.total),quote.sent?t('Estimate · we confirm the menu and price by email','Предварительно · меню и цену подтвердим по почте'):null].filter(Boolean).join(' · ')
      :t('Plan your event to receive a quote.','Заполните заявку, чтобы получить расчёт.'));
  }
  renderPair();
  renderDish();
  refreshBag();
  renderOrder();
  renderAccount();
  goCheckout();
}
