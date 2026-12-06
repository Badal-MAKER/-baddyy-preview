export function runFlagship() {
  if(document.documentElement.dataset.flagshipReady) return;
  document.documentElement.dataset.flagshipReady='1';
  const contexts=new WeakMap();
  const query=(root,selector)=>root.querySelector(selector);
  const list=(root,selector)=>[...root.querySelectorAll(selector)];
  const clean=value=>String(value??'').replace(/[\r\n]/g,' ');
  const day=()=>new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
  const normal=value=>value.trim().toLocaleLowerCase();
  const nextDay=value=>new Date(Date.parse(value)+86400000).toISOString().slice(0,10);

  function initialise(root){
    if(contexts.has(root))return contexts.get(root);
    const t=(en,ru)=>root.dataset.flRu==='1'?ru:en;
    const mode=root.dataset.flMode;
    const rows=new Map(list(root,'[data-fl-id]').map(row=>{
      const id=row.dataset.flId;
      return [id,{id,row,title:query(row,'.fl-item-title').textContent,detail:query(row,'[data-fl-detail]').textContent,
        group:row.dataset.flGroup,amount:Math.max(0,Math.min(1e12,Number(row.dataset.flAmount)||0)),value:Math.max(0,Math.min(1e12,Number(row.dataset.flValue)||0)),
        start:Date.parse(row.dataset.flStart),end:Date.parse(row.dataset.flEnd)}];
    }));
    const state={root,t,mode,rows,chosen:new Map(),group:'',completed:new Set()};
    contexts.set(root,state);
    const date=query(root,'[data-fl-date]');
    if(date){date.min=day();date.value=day();}
    const depart=query(root,'[data-fl-depart]');
    if(depart){depart.min=nextDay(date.value);depart.value=depart.min;}
    if(['basket','compare','select','schedule','config','library'].includes(mode)&&root.dataset.flPrivate!=='1'){
      const search=document.querySelector("[data-demo-search]")?.dataset.demoSearch;
      const params=new URLSearchParams(search===undefined?location.search:decodeURIComponent(search));
      for(const part of (params.get('pick')||'').split(',')){
        const [id,count]=part.split(':');
        if(rows.has(id) && state.chosen.size<3) state.chosen.set(id, mode==='basket'?Math.min(9,Math.max(1,Number(count)||1)):true);
        if(mode==='config'&&state.chosen.size)break;
      }
    }
    update(state);
    return state;
  }

  function add(parent,tag,text,className){
    const node=document.createElement(tag);
    if(className)node.className=className;
    node.textContent=text;
    parent.append(node);
    return node;
  }
  function selected(state){
    return [...state.chosen].map(([id,value])=>({...state.rows.get(id),selection:value})).filter(row=>row.row);
  }
  function matches(state, row){
    const {root,group}=state;
    const search=normal(query(root,'[data-fl-search]')?.value||'');
    const guest=Number(query(root,'[data-fl-guests]')?.value||0);
    const date=query(root,'[data-fl-date]');
    return (!group||row.group===group) &&
      (!search||normal(row.row.textContent).includes(search)) &&
      (!guest||row.amount>=guest) &&
      (!date||(date.value && date.value>=date.min));
  }
  function quoteParams(request,selection){
    const href=request.getAttribute('href').split('?')[0];
    if(!href.startsWith('/')||href.startsWith('//'))return;
    request.setAttribute('href',href+(selection?'?'+new URLSearchParams({selection}).toString():''));
  }
  function conflict(picks){
    return picks.some((a,i)=>picks.slice(i+1).some(b=>a.start<b.end&&a.end>b.start));
  }
  function table(summary,picks,t,customLabel) {
    const tab=add(summary,'table','');
    const row=add(add(tab,'thead',''),'tr','');
    add(row,'th',(customLabel||t('Property','Объект'))).scope='col';
    add(row,'th',customLabel?t('Conditions','Условия'):t('Area and price','Площадь и цена')).scope='col';
    const group=add(tab,'tbody','');
    for(const p of picks){
      const line=add(group,'tr','');
      add(line,'th',p.title).scope='row';add(line,'td',p.detail);
    }
  }

  function update(state){
    const {root,t,mode,rows}=state;
    let count=0;
    for(const row of rows.values()){
      row.row.hidden=!matches(state,row);
      if(!row.row.hidden)count++;
      query(row.row,'[data-fl-pick]')?.setAttribute('aria-pressed',String(state.chosen.has(row.id)));
    }
    query(root,'[data-fl-empty]').hidden=count!==0;
    const picks=selected(state);
    const box=query(root,'[data-fl-summary]');
    box.replaceChildren();
    box.hidden=!picks.length;
    const fmt=value=>new Intl.NumberFormat(t('en-US','ru-RU'),{maximumFractionDigits:0}).format(value)+' ₽';
    let recap=picks.map(x=>x.title).join(' · ');
    if(picks.length){
      if(mode==='basket'){
        const subtotal=picks.reduce((sum,p)=>sum+p.selection*p.amount,0);
        add(box,'strong',t('Demo basket','Демо-корзина'));
        for(const p of picks){
          const line=add(box,'div','','fl-summary-line');
          add(line,'span',p.title+' × '+p.selection);
          const remove=add(line,'button',t('Remove one','Убрать одну'),'fl-plain');
          remove.type='button';remove.dataset.flRemove=p.id;
        }
        add(box,'p',t('Items ','Товары ')+fmt(subtotal)+' · '+t('Delivery ','Доставка ')+fmt(350));
        add(box,'strong',t('Total ','Итого ')+fmt(subtotal+350));
        recap=picks.map(x=>x.title+' × '+x.selection).join(' · ');
      }else if(mode==='estimate'){
        const quantityField=query(root,'[data-fl-quantity]');
        const quantity=Number(quantityField.valueAsNumber);
        if(!Number.isInteger(quantity)||quantity<1||quantity>500) {
          add(box,'p',t('Enter a whole quantity between 1 and 500.','Введите целое число от 1 до 500.'));
          recap='';
        }else{
          const option=picks[0];
          const total=option.value+quantity*option.amount;
          add(box,'strong',option.title+' · '+fmt(total));
          add(box,'p',t('Base ','База ')+fmt(option.value)+' + '+quantity+' × '+fmt(option.amount));
          recap=option.title+' · '+quantity+' · '+fmt(total);
        }
      }else if(mode==='stay'){
        const arrival=query(root,'[data-fl-date]').value;
        const departure=query(root,'[data-fl-depart]').value;
        const nights=(Date.parse(departure)-Date.parse(arrival))/86400000;
        if(!Number.isInteger(nights)||nights<1||nights>60) {
          add(box,'p',t('Select an arrival and departure for a stay of 1–60 nights.','Выберите даты на срок от 1 до 60 ночей.'));
          recap='';
        }else{
          const option=picks[0];
          const total=fmt(option.amount*nights);
          add(box,'strong',option.title+' · '+total);
          add(box,'p',String(nights)+' '+t('nights × ','ноч. × ')+fmt(option.amount));
          recap=option.title+' · '+arrival+' — '+departure+' · '+total;
        }
      }else if(mode==='compare'){
        table(box,picks,t,root.dataset.flCompareLabel);
      }else if(mode==='sandbox'){
        add(box,'strong',t('Handoff log','Журнал передачи'));
        for(const p of picks)add(box,'p',p.title+' → '+p.selection);
      }else{
        for(const p of picks) {
          add(box,'strong',p.title);
          add(box,'p',p.detail);
          if(mode==='course')add(box,'p',query(p.row,'[data-fl-body]').textContent);
        }
        if(mode==='schedule'&&conflict(picks))add(box,'p',t('Two saved sessions overlap. Review their times.','Два сохранённых события пересекаются. Сверьте время.'),'fl-warning');
        if(mode==='course')add(box,'p',t('Completed exercises: ','Выполнено упражнений: ')+state.completed.size);
        if(mode==='config') {
          add(box,'p',query(picks[0].row,'[data-fl-body]').textContent);
          const next=[...rows.values()].find(x=>x.id!==picks[0].id&&x.amount>=picks[0].amount)
            ||[...rows.values()].find(x=>x.id!==picks[0].id);
          if(next)add(box,'p',t('Alternative: ','Альтернатива: ')+next.title+' · '+next.detail);
        }
      }
    }
    const date=query(root,'[data-fl-date]');
    const guests=query(root,'[data-fl-guests]');
    if(root.dataset.flPrivate==='1'||(mode==='booking'&&!date))recap='';
    if(date&&guests&&recap) recap+=' · '+date.value+' · '+guests.value+' '+t('guests','гост.');
    // Only public catalogue details are passed to the form through the URL.
    quoteParams(query(root,'[data-fl-request]'),recap);
    const waitlist=query(root,'[data-fl-waitlist]');
    if(waitlist){
      waitlist.hidden=count!==0;
      quoteParams(waitlist,t('Waitlist','Лист ожидания')+' · '+date.value+' · '+guests.value+' '+t('guests','гост.'));
    }
  }

  function say(state,value){query(state.root,'[data-fl-message]').textContent=value;}
  function choose(state,id){
    const {root,t,mode,rows,chosen}=state;
    if(!rows.has(id)||!matches(state,rows.get(id)))return;
    const previous=chosen.get(id);
    if(mode==='basket'){
      if((previous??0)>=9){say(state,t('Limit: nine units per item.','Не больше девяти единиц одной позиции.'));return;}
      chosen.set(id,(previous??0)+1);
    }else if(mode==='sandbox'){
      chosen.set(id,query(root,'[data-fl-owner]').value);
      say(state,t('Handoff recorded in the demo log.','Передача записана в демо-журнал.'));
    }else if(['config','booking','course','stay','estimate'].includes(mode)){
      chosen.clear();chosen.set(id,true);
    }else if(previous){
      chosen.delete(id);
    }else if(chosen.size>=3){
      say(state,t('Choose up to three options.','Можно выбрать до трёх вариантов.'));return;
    }else chosen.set(id,true);
    update(state);
  }

  function share(state){
    const {root,t,chosen,mode}=state;
    const text=mode==='sandbox'?t('Link to the sample workspace.','Ссылка на демонстрационную рабочую область.'):'';
    if(!chosen.size&&mode!=='sandbox'){say(state,t('Select at least one option.','Выберите хотя бы один вариант.'));return;}
    const onSite=/^https?:$/.test(location.protocol);
    let base;
    try{
      const configured=root.dataset.flHost;
      base=new URL(onSite?location.href:(configured||'https://preview.invalid/'));
      if(!/^https?:$/.test(base.protocol))return;
      base.hash='';
      // Avoid copying the visitor's tracking, form or unrelated query parameters.
      if(onSite||configured)base.search='';
      if(mode!=='sandbox')base.searchParams.set('pick',[...chosen].map(([id,value])=>id+(mode==='basket'?':'+value:'')).join(','));
    }catch{return;}
    if(!onSite&&!root.dataset.flHost){
      say(state,t('A shareable selection needs the project domain. After export, the site uses its own URL.','Для ссылки на выбор укажите домен проекта. После экспорта используется адрес сайта.'));return;
    }
    const wrapper=query(root,'[data-fl-share-box]');
    const input=query(wrapper,'input');
    wrapper.hidden=false;input.value=base.href;input.focus();input.select();
    say(state,text||t('Link ready to copy.','Ссылка готова к копированию.'));
    try { navigator.clipboard?.writeText(base.href).catch(()=>{}); } catch {}
  }

  function calendar(state){
    const picks=selected(state).filter(row=>Number.isFinite(row.start)&&Number.isFinite(row.end)&&row.end>row.start);
    if(!picks.length){say(state,state.t('Save a session first.','Сначала сохраните событие.'));return;}
    const iso=ts=>new Date(ts).toISOString().replace(/[-:]/g,'').replace(/\.\d+Z/,'Z');
    const ics=value=>clean(value).replace(/\\/g,'\\\\').replace(/,/g,'\\,').replace(/;/g,'\\;');
    const blocks=picks.flatMap(p=>['BEGIN:VEVENT','UID:'+p.id+'-'+p.start+'@event-programme','DTSTAMP:'+iso(Date.now()),'DTSTART:'+iso(p.start),'DTEND:'+iso(p.end),'SUMMARY:'+ics(p.title),'END:VEVENT']);
    const url=URL.createObjectURL(new Blob([['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Site//Event programme//EN',...blocks,'END:VCALENDAR',''].join('\r\n')],{type:'text/calendar;charset=utf-8'}));
    const download=document.createElement('a');download.href=url;download.download='programme.ics';download.click();
    setTimeout(()=>URL.revokeObjectURL(url),5000);
  }
  document.addEventListener('click',event=>{
    const button=event.target.closest('button');
    const root=button?.closest('[data-fl-mode]');
    if(!root)return;
    const state=initialise(root);
    const {chosen,mode,t,completed}=state;
    if(button.hasAttribute('data-fl-filter')){
      state.group=button.dataset.flFilter;
      for(const item of list(root,'[data-fl-filter]'))item.setAttribute('aria-pressed',String(item===button));
      update(state);
    }else if(button.hasAttribute('data-fl-pick')){
      choose(state,button.dataset.flPick);
    }else if(button.hasAttribute('data-fl-remove')){
      const id=button.dataset.flRemove;
      const remaining=(chosen.get(id)||1)-1;
      if(remaining)chosen.set(id,remaining);else chosen.delete(id);
      update(state);query(root,'[data-fl-request]').focus();
    }else if(button.hasAttribute('data-fl-reset')){
      chosen.clear();update(state);say(state,t('Demo reset.','Демо сброшено.'));
    }else if(button.hasAttribute('data-fl-share'))share(state);
    else if(button.hasAttribute('data-fl-calendar'))calendar(state);
    else if(button.hasAttribute('data-fl-complete')&&mode==='course'){
      const id=chosen.keys().next().value;
      if(id){completed.add(id);update(state);}
      else say(state,t('Open a lesson first.','Сначала откройте урок.'));
    }
  });
  function refresh(event){
    const root=event.target.closest('[data-fl-mode]');
    if(!root||!event.target.matches('[data-fl-search],[data-fl-date],[data-fl-guests],[data-fl-depart],[data-fl-quantity]'))return;
    const state=initialise(root);
    const depart=query(root,'[data-fl-depart]');
    if(event.target.matches('[data-fl-date]')&&depart&&event.target.value){
      depart.min=nextDay(event.target.value);
      if(depart.value<depart.min)depart.value=depart.min;
    }
    for(const p of selected(state))if(!matches(state,p)&&state.mode==='booking')state.chosen.delete(p.id);
    update(state);
  }
  document.addEventListener('input',refresh);
  document.addEventListener('change',refresh);
  const start=()=>list(document,'[data-fl-mode]').forEach(initialise);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});
  else start();
}
