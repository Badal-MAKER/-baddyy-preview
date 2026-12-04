export function runHoreca(){
  const start=()=>document.querySelectorAll('[data-food]:not([data-food-ready])').forEach(init);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();

  function init(root){
    root.dataset.foodReady='true';
    const mount=root.querySelector('[data-food-tool]');
    const cfg=JSON.parse(root.querySelector('[data-food-config]').textContent);
    const fresh=root.querySelector('[data-food-php]');
    const groups=fresh?JSON.parse(fresh.textContent):cfg.groups;
    const {mode,view,paths}=cfg;
    const t=(en,ru)=>cfg.locale==='ru'?ru:en;
    const labels={
      pickup:t('Pickup','Самовывоз'),delivery:t('Delivery','Доставка'),location:t('Location','Точка выдачи'),
      slot:t('Preferred time','Желаемое время'),date:t('Preferred date','Желаемая дата'),
      demo:t('Demo estimates','Демонстрационные данные'),choose:t('Choose','Выбрать'),
    };
    const format=new Intl.NumberFormat(cfg.locale==='ru'?'ru-RU':'en-GB',{style:'currency',currency:'RUB',maximumFractionDigits:2});
    const money=amount=>format.format(amount/100);
    const cents=value=>Math.max(0,Math.round(Number(value)*100)||0);
    const rows=kind=>(groups[kind]||[]).filter(item=>item.title&&/^[a-z0-9-]+$/.test(item.slug));
    const menu=rows('menu');
    const locations=rows('locations');
    const zones=rows('zones');
    const node=(tag,attrs,...children)=>{
      const el=document.createElement(tag);
      for(const [key,value] of Object.entries(attrs||{}))if(value!=null&&value!==false)el.setAttribute(key,value===true?'':String(value));
      el.append(...children.flat().filter(child=>child!=null&&child!==false).map(child=>child instanceof Node?child:document.createTextNode(String(child))));
      return el;
    };
    const el=(tag,text,attrs)=>node(tag,attrs,text);
    const link=(label,href,cls)=>node('a',{href,class:cls},label);
    const cls='bd-food-cta';
    const paint=(el,...children)=>el.replaceChildren(...children.filter(child=>child!=null));
    const button=(label,action,pressed)=>{
      const btn=node('button',{type:'button','aria-pressed':pressed==null?null:String(pressed)},label);
      btn.addEventListener('click',action);
      return btn;
    };
    const select=(label,options,value)=>{
      const field=node('select',{'aria-label':label},options.map(([key,title])=>el('option',title,{value:key})));
      const accepted=options.some(([key])=>key===value);
      field.value=accepted?value:options[0]?.[0]||'';
      return [node('label',null,el('span',label),field),field];
    };
    const query=(()=>{
      const marker=document.querySelector('[data-demo-search]')?.getAttribute('data-demo-search');
      try{return new URLSearchParams(marker?decodeURIComponent(marker):location.search);}catch{return new URLSearchParams();}
    })();
    const target=(path,values)=>{
      const params=new URLSearchParams(Object.entries(values).filter(([,value])=>value!=null&&value!==''));
      return params.size?path+(path.includes('?')?'&':'?')+params:path;
    };
    const media=item=>{
      const src=item?.photo?.src;
      if(!src||!/^(?:\/(?![\/\\])|https?:\/\/|data:image\/(?:webp|png|jpeg);base64,)/i.test(src))return null;
      const panel=['1','2','3'].includes(String(item.photoPanel))?String(item.photoPanel):'';
      return node('div',{class:'bd-food-card-picture','data-food-panel':panel||null},
        node('img',{src,alt:item.photo.alt||'',loading:'lazy',decoding:'async'}));
    };
    const validURL=value=>/^https?:\/\//i.test(value||'');
    const slots=location=>[...new Set(String(location?.slots||'').split(/\s+/).filter(value=>/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)))].sort();
    const slugKey=value=>String(value||'').split(',').map(item=>item.trim()).filter(Boolean);
    const available=(item,location)=>['',undefined,true,1,'1','true'].includes(item.available)&&
      (!slugKey(item.locations).length||slugKey(item.locations).includes(location));
    const dateString=date=>[date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
    const today=dateString(new Date());
    const lastDate=new Date();
    lastDate.setDate(lastDate.getDate()+90);
    const last=dateString(lastDate);
    const validDate=value=>/^\d{4}-\d{2}-\d{2}$/.test(value||'')&&value>=today&&value<=last;
    const selectDate=(value)=>{
      const input=node('input',{type:'date',min:today,max:last,value:validDate(value)?value:today,'aria-label':labels.date});
      return [node('label',null,el('span',labels.date),input),input];
    };
    function requestForm(){
      const forms=Array.from(document.querySelectorAll('form'));
      return forms.find(form=>['food-request','food-waitlist','food-pass'].includes(form.querySelector('[name="_form"]')?.value))||
        forms.find(form=>form.querySelector('textarea[name="selection"], input[name="selection"]'));
    }
    function write(form,name,value){
      const field=form?.querySelector('[name="'+name+'"]');
      if(!field)return;
      field.value=value;
      field.dispatchEvent(new Event('input',{bubbles:true}));
    }
    function linkBar(){
      return node('nav',{class:'bd-food-trust','aria-label':t('About the venue','О заведении')},
        link(t('Team and ingredients','Команда и продукты'),paths.about),link(t('Guest reviews','Отзывы гостей'),paths.reviews),
        link(t('Hours and locations','Часы и адреса'),paths.locations),link(t('Terms','Условия'),paths.policy));
    }

    function booking(){
      const home=view==='home';
      const form=requestForm();
      const location=locations[0];
      const [dateLabel,date]=selectDate(query.get('date'));
      const numbers=Array.from({length:8},(_,index)=>[String(index+1),String(index+1)]);
      const [guestLabel,guests]=select(t('Guests','Гости'),numbers,query.get('guests')||'2');
      const [timeLabel,time]=select(labels.slot,[['',t('Choose a time','Выберите время')],...slots(location).map(value=>[value,value])],query.get('time'));
      const [menuLabel,tasting]=select(t('Tasting menu','Дегустационный сет'),menu.map(row=>[row.slug,row.title+' · '+money(cents(row.price))]),query.get('set'));
      const proceed=link(t('Continue booking','Продолжить бронирование'),paths.action,cls);
      const wait=link(t('Waiting list','Лист ожидания'),paths.extras);
      const state=node('p',{role:'status',class:'bd-food-service-note'});
      function update(){
        const row=menu.find(item=>item.slug===tasting.value);
        const validSelection=validDate(date.value)&&Boolean(time.value)&&Boolean(row);
        const value=validSelection?[date.value,time.value,t('Guests: ','Гостей: ')+guests.value,row.title].join(' · '):'';
        state.textContent=validSelection?labels.demo+' · '+money(cents(row.price)*Number(guests.value)):
          t('Choose a date, time and tasting menu. Times are illustrative.','Выберите дату, время и сет. Время указано для примера.');
        write(form,'selection',value);
        proceed.href=target(paths.action,{date:date.value,time:time.value,guests:guests.value,set:tasting.value});
        wait.href=target(paths.extras,{date:date.value,guests:guests.value});
      }
      for(const control of [date,guests,time,tasting])control.addEventListener('change',update);
      update();
      return node('div',{class:'bd-food-booking'},dateLabel,timeLabel,guestLabel,menuLabel,home?proceed:null,
        node('div',{class:'bd-food-booking-info'},state,wait));
    }
    function waitlist(){
      const value=validDate(query.get('date'))?[query.get('date'),/^[1-8]$/.test(query.get('guests')||'')?t('Guests: ','Гостей: ')+query.get('guests'):''].filter(Boolean).join(' · '):'';
      if(value)write(requestForm(),'selection',value);
    }
    function catalogueCards(renderRow,filtered){
      return node('div',{class:'bd-food-grid'},filtered.map(renderRow));
    }
    function foodInfo(item){
      return node('div',{class:'bd-food-card-copy'},el('h3',item.title),el('p',item.summary||''),
        item.allergens?el('p',t('Allergens: ','Аллергены: ')+item.allergens,{class:'bd-food-allergens'}):null,
        node('div',{class:'bd-food-price'},el('strong',money(cents(item.price))),item.size?el('span',item.size):null));
    }
    function tastingMenu(){
      return catalogueCards(item=>node('article',{class:'bd-food-card'},foodInfo(item),
        link(t('Choose this menu','Выбрать этот сет'),target(paths.action,{set:item.slug}),cls)),menu);
    }

    function shopping(){
      const express=mode==='express';
      const checkout=view==='action';
      const receipt=requestForm();
      const options=item=>String(item.modifiers||'').split(/\n+/).map(line=>line.split('|'))
        .map(([label,price])=>({label:label.trim(),cost:cents(price?.trim())})).filter(item=>item.label).slice(0,16);
      const choiceValues=item=>options(item).map((option,index)=>[String(index+1),option.label+' + '+money(option.cost)]);
      const [locLabel,loc]=select(labels.location,locations.map(row=>[row.slug,row.title]),query.get('loc'));
      const [zoneLabel,zone]=select(t('Delivery area','Зона доставки'),[['',t('Select a zone','Выберите зону')],...zones.map(row=>[row.slug,row.title])],query.get('zone'));
      let fulfil=express?(query.get('fulfil')==='pickup'?'pickup':'delivery'):query.get('fulfil')==='counter'?'counter':'scheduled';
      let time='';
      const [dateLabel,date]=selectDate(query.get('date'));
      const qty=value=>Math.max(1,Math.min(20,Math.floor(Number(value)||1)));
      const [container,items,bag,notice,modes]=[
        node('div',{class:'bd-food-shop'}),node('div',{'data-food-menu':''}),node('aside',{class:'bd-food-bag','data-food-bag':''}),
        el('p','',{class:'bd-food-service-note',role:'status'}),node('div',{class:'bd-food-switch'}),
      ];
      const timed=el('div','',{'data-food-times':'',class:'bd-food-times'});
      const categoryBar=node('div',{class:'bd-food-switch','data-food-categories':''});
      let category='';
      const labelsByCategory={
        bowls:t('Bowls','Боулы'),sandwiches:t('Sandwiches','Сэндвичи'),drinks:t('Drinks','Напитки'),
        coffee:t('Coffee','Кофе'),bakery:t('Bakery','Выпечка'),sets:t('Sets','Сеты'),
      };
      function clean(input){
        if(!Array.isArray(input))return [];
        const unique=new Map();
        for(const candidate of input.slice(0,24)){
          const item=menu.find(row=>row.slug===candidate?.[0]);
          if(!item)continue;
          const mod=String(candidate[1]||'');
          if(mod&&!choiceValues(item).some(([id])=>id===mod))continue;
          const key=item.slug+':'+mod;
          unique.set(key,[item.slug,mod,qty(candidate[2])]);
        }
        return [...unique.values()];
      }
      function restore(){
        try{return clean(JSON.parse(query.get('basket')??localStorage.getItem(cfg.key)??'[]'));}
        catch{return [];}
      }
      let contents=restore();
      const persist=()=>{try{localStorage.setItem(cfg.key,JSON.stringify(contents));}catch{/* Sandbox previews can block storage. */}};
      const pickedZone=()=>zones.find(row=>row.slug===zone.value);
      const pickedLocation=()=>locations.find(row=>row.slug===(fulfil==='delivery'&&pickedZone()?.kitchen?pickedZone().kitchen:loc.value));
      function line(row){
        const item=menu.find(entry=>entry.slug===row[0]);
        const mod=options(item)[Number(row[1])-1];
        return {item,mod,amount:(cents(item.price)+(mod?.cost||0))*row[2],available:available(item,pickedLocation()?.slug)};
      }
      function quantity(index,delta){
        const next=contents[index][2]+delta;
        if(next<1)contents.splice(index,1);
        else contents[index][2]=qty(next);
        persist();renderBag();
        bag.querySelectorAll('li')[Math.min(index,contents.length-1)]?.querySelector('button')?.focus();
      }
      function add(item,mod){
        const index=contents.findIndex(row=>row[0]===item.slug&&row[1]===mod);
        if(index<0){
          if(contents.length>=24){notice.textContent=t('The basket holds up to 24 distinct items.','В корзине может быть до 24 разных позиций.');return;}
          contents.push([item.slug,mod,1]);
        }else contents[index][2]=qty(contents[index][2]+1);
        persist();renderBag();
      }
      function edit(item){
        const usable=available(item,pickedLocation()?.slug);
        const choices=choiceValues(item);
        const [extra,modifier]=select(t('Options','Добавки'),[['',t('Standard','Стандарт')],...choices],'');
        return node('article',{class:'bd-food-card'},media(item),foodInfo(item),
          node('div',{class:'bd-food-card-actions'},choices.length?extra:null,
            usable?button(t('Add to basket','В корзину')+' +',()=>add(item,modifier.value)):el('span',t('Unavailable here','Нет в этой точке'))));
      }
      function renderBag(){
        const lines=contents.map(line);
        const subtotal=lines.reduce((sum,row)=>sum+row.amount,0);
        const selectedZone=fulfil==='delivery'?pickedZone():null;
        const fee=cents(selectedZone?.fee);
        const below=Boolean(selectedZone&&subtotal<cents(selectedZone.minimum));
        const times=slots(pickedLocation());
        const canOrder=lines.length&&lines.every(row=>row.available)&&!below&&
          (express?(fulfil==='delivery'?Boolean(selectedZone):Boolean(pickedLocation())):validDate(date.value)&&times.includes(time));
        const summary=canOrder?[
          fulfil==='delivery'?labels.delivery+' · '+selectedZone.title:labels.pickup+' · '+pickedLocation()?.title,
          !express?date.value+' '+time:'',
          ...lines.map(({item,mod,amount},index)=>item.title+(mod?' + '+mod.label:'')+' × '+contents[index][2]+' · '+money(amount)),
          t('Estimate: ','Оценка: ')+money(subtotal+fee),
        ].filter(Boolean).join('\n'):'';
        if(checkout){
          write(receipt,'selection',summary);
          const address=receipt?.querySelector('input[name="address"]');
          if(address)address.required=fulfil==='delivery';
        }
        const checkoutLink=canOrder&&!checkout?link(t('Continue to checkout','К оформлению'),target(paths.action,{
          basket:JSON.stringify(contents),fulfil,loc:loc.value,zone:zone.value,date:date.value,time,
        }),cls):null;
        const threshold=cents(cfg.bonusGoal);
        const bonus=express&&threshold>0?node('div',{class:'bd-food-bonus'},el('strong',t('To the next bonus','До следующего бонуса')),
          node('progress',{max:threshold,value:Math.min(subtotal,threshold),'aria-label':t('Bonus progress','Прогресс бонуса')}),
          el('p',subtotal>=threshold?t('Demo threshold reached','Демо-порог достигнут'):t('Add ','Добавьте ещё на ')+money(threshold-subtotal))):null;
        const list=node('ul',null,lines.map(({item,mod,amount,available:inStock},index)=>node('li',null,
          node('div',null,el('strong',item.title),mod?el('small',mod.label):null,
            !inStock?el('small',t('Unavailable in this location','Нет в выбранной точке')):null),
          node('div',{class:'bd-food-quantity','aria-label':item.title,role:'group'},button('−',()=>quantity(index,-1)),el('span',contents[index][2]),button('+',()=>quantity(index,1))),
          el('strong',money(amount)))));
        paint(bag,el('h2',t('Basket','Корзина')),lines.length?list:el('p',t('Your basket is empty.','Корзина пока пуста.')),
          bonus,el('p',t('Items: ','Блюда: ')+money(subtotal)),
          selectedZone?el('p',t('Delivery: ','Доставка: ')+money(fee)):null,
          canOrder?el('strong',t('Estimated total: ','Предварительный итог: ')+money(subtotal+fee)):null,
          below?el('p',t('Minimum order: ','Минимальная сумма: ')+money(cents(selectedZone.minimum))):null,
          lines.some(row=>!row.available)?el('p',t('Remove unavailable items to continue.','Уберите недоступные позиции, чтобы продолжить.')):null,
          checkoutLink,el('small',labels.demo));
      }
      function renderMenu(){
        const categories=[...new Set(menu.map(row=>row.category).filter(Boolean))];
        categoryBar.replaceChildren(...['',...categories].map(key=>button(key?(labelsByCategory[key]||key):t('All','Всё'),()=>{
          category=key;renderMenu();categoryBar.querySelector('[aria-pressed="true"]')?.focus();
        },category===key)));
        const found=menu.filter(row=>!category||row.category===category);
        items.replaceChildren(categoryBar,catalogueCards(edit,found));
      }
      function renderModes(){
        const entries=express?[['delivery',labels.delivery],['pickup',labels.pickup]]:
          [['scheduled',t('Timed pickup','Ко времени')],['counter',t('At the shop','На месте')]];
        paint(modes,...entries.map(([id,label])=>button(label,()=>{
          fulfil=id;if(!express)time='';refresh(true);modes.querySelector('[aria-pressed="true"]')?.focus();
        },fulfil===id)),express?null:link(t('Coffee pass','Абонемент'),paths.extras));
      }
      const selector=node('div',{class:express?'bd-food-fulfil':'bd-food-ticket-controls'},modes,locLabel,zoneLabel,dateLabel,timed,notice);
      function refresh(updateMenu){
        const selectedZone=pickedZone();
        locLabel.hidden=express&&fulfil==='delivery';
        zoneLabel.hidden=!express||fulfil!=='delivery';
        dateLabel.hidden=express;
        timed.hidden=express;
        if(!express){
          const availableTimes=slots(pickedLocation());
          if(!availableTimes.includes(time))time='';
          if(fulfil==='counter'&&!time)time=availableTimes[0]||'';
          timed.replaceChildren(el('strong',labels.slot),...availableTimes.map(value=>button(value,()=>{
            time=value;refresh(false);timed.querySelector('[aria-pressed="true"]')?.focus();
          },time===value)));
        }
        notice.textContent=express?(fulfil==='delivery'&&selectedZone?selectedZone.eta+' · '+money(cents(selectedZone.fee))+' · '+labels.demo
          :fulfil==='delivery'?t('Choose a zone for estimated time and cost.','Выберите зону для оценки времени и стоимости.'):pickedLocation()?.hours||labels.demo):labels.demo;
        renderModes();if(updateMenu)renderMenu();renderBag();
      }
      loc.addEventListener('change',()=>{time='';refresh(true);});
      zone.addEventListener('change',()=>refresh(true));
      date.addEventListener('change',()=>{time='';refresh(false);});
      time=slots(pickedLocation()).includes(query.get('time'))?query.get('time'):'';
      const ticket=root.querySelector('[data-food-ticket]');
      if(ticket){
        const scroll=button(t('See this location’s menu','К меню этой точки'),()=>{
          items.scrollIntoView({block:'start'});
          categoryBar.querySelector('button')?.focus({preventScroll:true});
        });
        scroll.className=cls;
        ticket.append(el('h2',t('Pick up on time','Забрать ко времени')),selector,scroll);
      }
      else mount.append(selector);
      container.append(items,bag);
      mount.append(container);
      refresh(true);
    }

    function records(kind,heading){
      const entries=rows(kind);
      return node('div',{class:'bd-food-records'},el('h3',heading),entries.length?entries.map(item=>
        node('article',{class:'bd-food-record'},media(item),el('h4',item.title),
          item.summary?el('p',item.summary):null,
          item.date?el('small',item.date):null,item.score?el('p',item.score+' / 5'):null,
          item.hours?el('p',item.hours):null,item.address?el('p',item.address):null,
          item.instructions?el('p',item.instructions):null,
          validURL(item.url)?link(t('Open source','Открыть источник'),item.url):null,
          validURL(item.map)?link(t('Directions','Маршрут'),item.map):null,
          /^\+?[0-9 ()-]{7,24}$/.test(item.phone||'')?link(item.phone,'tel:'+item.phone.replace(/[ ()-]/g,'')):null,
          kind==='locations'&&mode!=='atelier'?link(t('Choose this location','Выбрать эту точку'),target(paths.action,{loc:item.slug,fulfil:'pickup'}),cls):null))
        :el('p',t('Nothing has been published here yet.','Пока здесь нет опубликованных записей.')));
    }
    const views={
      home:()=>mode==='atelier'?booking():(shopping(),null),
      menu:()=>mode==='atelier'?tastingMenu():(shopping(),null),
      action:()=>mode==='atelier'?booking():(shopping(),null),
      trust:linkBar,
      reviews:()=>records('reviews',t('Guest feedback','Отзывы гостей')),
      about:()=>node('div',null,records('team',t('Team','Команда')),records('press',t('Awards and publications','Награды и публикации'))),
      locations:()=>records('locations',t('Opening hours and addresses','Часы и адреса')),
      extras:()=>{
        if(mode==='atelier'){waitlist();return null;}
        const offers=records('extras',t('Published offers','Опубликованные предложения'));
        if(mode==='express')return offers;
        const [locationLabel,location]=select(labels.location,locations.map(item=>[item.slug,item.title]),query.get('loc'));
        const fill=()=>write(requestForm(),'selection',locations.find(item=>item.slug===location.value)?.title||'');
        location.addEventListener('change',fill);
        fill();
        return node('div',null,offers,locationLabel);
      },
      policy:()=>link(t('Contact your venue about a request','Связаться с заведением по заявке'),paths.locations),
    };
    const result=Object.hasOwn(views,view)?views[view]():null;
    if(result)mount.append(result);
  }
}
