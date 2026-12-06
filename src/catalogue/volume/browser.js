function mount(root) {
  if (root.dataset.volumeMounted) return;
  root.dataset.volumeMounted = '1';
  const cfg = JSON.parse(root.dataset.volumeConfig);
  const tr = (en, ru) => cfg.locale === 'ru' ? ru : en;
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const create = (tag, text, attrs={}) => {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    for (const [name,value] of Object.entries(attrs)) element.setAttribute(name,value);
    return element;
  };
  const money = (n) => new Intl.NumberFormat(cfg.locale,{style:'currency',currency:'USD'}).format(n);
  const storageKey = 'volume-studio:'+cfg.key;
  const dateKey = (date) => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const dayIn = (days) => { const d=new Date(); d.setDate(d.getDate()+days); return dateKey(d); };
  const tomorrow = dayIn(1);
  const defaults = {studio:cfg.studios[0]?.slug||'',date:dayIn(2), start:'08:00', crew:8, setup:2, shoot:8, strike:2, gear:{}, services:{}, contacts:{}, compare:[], filter:{}, requests:[]};
  let saved;
  try { saved=JSON.parse(root.dataset.exportState || sessionStorage.getItem(storageKey) || '{}'); }
  catch { saved=JSON.parse(root.dataset.exportState || '{}'); }
  let state={...defaults,...saved};
  const persist=()=>{
    const data=JSON.stringify(state);
    try { sessionStorage.setItem(storageKey,data); } catch { /* The host preserves state in sandboxed previews. */ }
    root.dispatchEvent(new CustomEvent('wb-demo-state',{detail:data,bubbles:true}));
  };
  const frameQuery=document.querySelector('[data-demo-search]')?.dataset.demoSearch;
  const params=new URLSearchParams(frameQuery?decodeURIComponent(frameQuery):location.search);
  const preset=cfg.presets.find(x=>x.slug===params.get('preset'));
  if(preset&&state.preset!==preset.slug){
    state={...state,preset:preset.slug,setup:preset.setup,shoot:preset.shoot,strike:preset.strike};
  }
  const findStudio=()=>cfg.studios.find(x=>x.slug===state.studio);
  if(cfg.studios.some(x=>x.slug===params.get('studio'))) state.studio=params.get('studio');
  if(cfg.gear.some(x=>x.slug===params.get('gear'))) state.gear[params.get('gear')]=Math.max(1,state.gear[params.get('gear')]||0);
  if(cfg.services.some(x=>x.slug===params.get('service'))) state.services[params.get('service')]=true;
  const stageName=()=>findStudio()?.title||'';
  const num=(x)=>Number(x)||0;
  const clock=(minutes)=>String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
  const minutes=(clockValue)=>{const [hours, mins]=String(clockValue).split(':').map(Number);return hours*60+mins;};
  const compatible=(item)=>!item.kinds||item.kinds.split(',').map(x=>x.trim()).includes(findStudio()?.kind);
  const hours=()=>num(state.setup)+num(state.shoot)+num(state.strike);
  const occupied=(start,h,d=state.date,studio=state.studio)=>{
    const end=start+h*60;
    const day=new Date(d+'T12:00:00').getDay();
    return cfg.blocks.some(b=>b.studio===studio&&(b.date?b.date===d:b.weekday===-1||b.weekday===day)&&start<b.end*60&&end>b.start*60);
  };
  const opening=num(cfg.rule.opening??7)*60,closing=num(cfg.rule.closing??23)*60;
  const starts=(duration)=>Array.from({length:Math.max(0,Math.floor((closing-opening)/30)+1)},(_,i)=>opening+i*30).filter(x=>x+duration*60<=closing);
  const available=(start,duration)=>Number.isFinite(start)&&start>=opening&&start+duration*60<=closing&&!occupied(start,duration);
  const totalLines=()=>{
    const h=hours();
    const min=num(cfg.rule.minimum??4);
    const bill=Math.max(min,h);
    const hourly=num(findStudio()?.rate);
    const after=num(cfg.rule.premiumAfter??20)*60;
    const start=minutes(state.start);
    const premiumHours=Number.isFinite(start)?Math.max(0,(start+h*60-Math.max(start,after))/60):0;
    const lines=[
      [stageName()+' · '+h+' '+tr('h','ч'),h*hourly],
      ...cfg.gear.filter(x=>num(state.gear[x.slug])>0).map(x=>[x.title+' × '+state.gear[x.slug],num(state.gear[x.slug])*num(x.price)]),
      ...cfg.services.filter(x=>state.services[x.slug]).map(x=>[x.title,num(x.price)]),
    ];
    if(bill>h) lines.push([tr('Minimum shift adjustment','Доплата до минимальной смены')+' · '+(bill-h)+' '+tr('h','ч'),(bill-h)*hourly]);
    if(premiumHours) lines.push([tr('Evening surcharge','Вечерняя доплата')+' · '+premiumHours+' '+tr('h','ч'),premiumHours*num(cfg.rule.premium)]);
    return lines;
  };
  const total=()=>totalLines().reduce((s,[,n])=>s+n,0);
  const text=(selector,value)=>{const node=$(selector); if(node)node.textContent=value;};
  const msg=(value)=>text('[data-vs-message]',value);
  const choose=(buttonName,onClick)=>{
    const button=create('button',buttonName,{type:'button',class:'vs-button'});
    button.addEventListener('click',onClick); return button;
  };
  const go=(page,query='')=>{
    const link=create('a','',{href:cfg.urls[page]+query});
    root.append(link);link.click();link.remove();
  };
  function updateInputs(){
    $$('input,select,textarea').forEach(input=>{
      const key=input.name;
      if(key==='date') input.min=tomorrow;
      if(key.startsWith('gear-')) input.value=state.gear[key.slice(5)]||0;
      else if(key.startsWith('service-')) input.checked=!!state.services[key.slice(8)];
      else if(Object.hasOwn(state.contacts,key)) input.value=state.contacts[key];
      else if(Object.hasOwn(state,key)&&typeof state[key]!=='object') input.value=state[key];
      if(key.startsWith('filter-')) input.value=state.filter[key]??(key==='filter-crew'?1:'');
    });
  }
  function validate(suggest=true){
    const suggestions=$('[data-vs-suggestions]');
    if(suggestions) suggestions.replaceChildren();
    const issues=[];
    if(!findStudio()) issues.push(tr('Choose an available studio.','Выберите доступный павильон.'));
    if(!state.date||state.date<tomorrow) issues.push(tr('Choose a future date.','Выберите будущую дату.'));
    if(!Number.isInteger(num(state.crew))||num(state.crew)<1||num(state.crew)>num(findStudio()?.crew)) issues.push(tr('Choose a suitable studio for your crew size.','Выберите павильон по размеру команды.'));
    if(num(state.setup)<0||num(state.shoot)<0.5||num(state.strike)<0||hours()>24) issues.push(tr('Check the duration of each phase.','Проверьте длительность каждого этапа.'));
    if(!available(minutes(state.start),hours())){
      issues.push(tr('That shift overlaps a booking or falls outside opening hours.','Смена пересекается с занятым интервалом или выходит за часы работы.'));
      const alternate=starts(hours()).find(m=>available(m,hours()));
      if(suggest&&suggestions&&alternate!=null) suggestions.append(choose(tr('Use available start','Выбрать свободное начало')+' · '+clock(alternate),()=>{state.start=clock(alternate); refresh(true);}));
      else if(suggest&&suggestions) suggestions.append(choose(tr('Change the shift','Изменить смену'),()=>go('booking')));
    }
    for(const [slug,value] of Object.entries(state.gear)){
      if(!num(value)) continue;
      const item=cfg.gear.find(x=>x.slug===slug);
      const stock=item?num(item.stock):0;
      if(item && num(value)<=stock && compatible(item)) continue;
      issues.push((item?.title||slug)+' · '+tr('unavailable for this selection','недоступно для выбранной смены'));
      const replacement=cfg.gear.find(x=>x.slug===item?.replacement&&compatible(x)&&num(x.stock)>=num(value)+num(state.gear[x.slug]));
      if(suggest&&suggestions&&replacement) suggestions.append(choose(tr('Use','Заменить на')+' '+replacement.title,()=>{
        state.gear[replacement.slug]=num(state.gear[replacement.slug])+num(state.gear[slug]);delete state.gear[slug];refresh(true);
      }));
      if(suggest&&suggestions) suggestions.append(choose(tr('Remove','Убрать')+' '+(item?.title||slug),()=>{delete state.gear[slug];refresh(true);}));
    }
    return issues;
  }
  function renderEstimate(){
    const estimate=$('[data-vs-estimate]');
    if(!estimate) return;
    const dl=create('dl',null,{class:'vs-specs'});
    for(const [label,amount] of totalLines()){
      const row=create('div');row.append(create('dt',label),create('dd',money(amount)));dl.append(row);
    }
    estimate.replaceChildren(create('p',stageName()+' · '+state.date+' · '+state.start),dl,
      create('p',tr('Demo total','Демо-итог')+' '+money(total()),{class:'vs-total'}));
  }
  function timeline(){
    const list=$('[data-vs-timeline]');
    if(!list) return;
    list.replaceChildren();
    let start=minutes(state.start);
    for(const [key,label] of [['setup',tr('Setup','Монтаж')],['shoot',tr('Shoot','Съёмка')],['strike',tr('Strike','Демонтаж')]]){
      const duration=num(state[key]);
      const end=start+duration*60;
      const row=create('li',null,{'data-phase':key});
      row.append(create('span',Number.isFinite(start)?clock(start)+'–'+clock(end):'—'),create('strong',label),create('span',duration+' '+tr('h','ч')));
      list.append(row);start=end;
    }
    text('[data-vs-total]',tr('Demo total','Демо-итог')+' · '+money(total()));
  }
  function renderCalendar(){
    const calendar=$('[data-vs-calendar]');
    if(!calendar) return;
    calendar.replaceChildren();
    for(const start of starts(hours()).filter(m=>m%60===0)){
      const b=choose(clock(start),()=>{state.start=clock(start);persist();go('booking');});
      b.disabled=!available(start,hours())||state.date<tomorrow;
      b.setAttribute('aria-label',clock(start)+' · '+(b.disabled?tr('Unavailable','Недоступно'):tr('Available','Доступно')));
      calendar.append(b);
    }
    if(!calendar.querySelector('button:not([disabled])')){
      calendar.append(create('p',tr('No available starts for this shift. Try another date or shorten it in the planner.','Свободных интервалов нет. Выберите другой день или сократите смену в конструкторе.')));
    }
  }
  function filters(){
    const cards=$$('[data-vs-stage]');
    let shown=0;
    for(const card of cards){
      const item=cfg.studios.find(x=>x.slug===card.dataset.vsStage);
      const kind=state.filter['filter-kind'];
      const crew=num(state.filter['filter-crew']);
      card.hidden=!!(kind&&kind!==item.kind)||crew>item.crew;
      shown+=Number(!card.hidden);
    }
    const empty=$('[data-vs-empty]');
    if(empty) empty.hidden=shown>0;
    for(const b of $$('[data-vs-compare]')) b.setAttribute('aria-pressed',String(state.compare.includes(b.dataset.vsCompare)));
    const compared=$$('[data-vs-comparison]');
    for(const row of compared) row.hidden=!state.compare.includes(row.dataset.vsComparison);
    const compareEmpty=$('[data-vs-compare-empty]');
    if(compareEmpty) compareEmpty.hidden=compared.some(row=>!row.hidden);
  }
  function statusLabel(status){return status==='expired'?tr('Hold expired','Срок резерва истёк'):cfg.rule[status]||status;}
  function syncExpiry(request){
    if(request.status==='held'&&request.expires<=Date.now()) request.status='expired';
  }
  state.requests.forEach(syncExpiry);
  function confirmation(){
    const out=$('[data-vs-confirmation]');
    if(!out) return;
    const request=state.requests.find(x=>x.id===params.get('id'))||state.requests[0];
    if(!request){ out.replaceChildren(create('p',cfg.live?tr('No requests yet.','Заявок пока нет.'):tr('No demo requests yet.','Демо-заявок пока нет.')));return; }
    if(request.sent){out.replaceChildren(create('h2',request.id+' · '+tr('Request sent','Заявка отправлена')),create('p',request.studioName+' · '+request.shift.date+' · '+request.shift.start),create('p',tr('We will reply by email.','Мы ответим по электронной почте.')));return;}
    const demoEmail=create('details');
    demoEmail.append(create('summary',tr('Demo email preview','Предпросмотр демо-письма')),
      create('p',tr('Subject: Volume Studio request','Тема: заявка Volume Studio')+' '+request.id),
      create('p',tr('Hello','Здравствуйте')+', '+request.contacts.name+'. '+tr('Your request status','Статус вашей заявки')+' — '+statusLabel(request.status)+'.'),
      create('p',tr('This message is a preview.','Это предпросмотр письма.')));
    out.replaceChildren(create('h2',request.id+' · '+statusLabel(request.status)),create('p',request.studioName+' · '+request.shift.date+' · '+request.shift.start),demoEmail);
    if(request.status==='held') out.append(create('p',tr('Hold expires','Резерв действует до')+' '+new Intl.DateTimeFormat(cfg.locale,{dateStyle:'medium',timeStyle:'short'}).format(request.expires)));
    if(['requested','held'].includes(request.status)) out.append(choose(request.status==='requested'?tr('Simulate a temporary hold','Сымитировать временный резерв'):tr('Simulate confirmation','Сымитировать подтверждение'),()=>{
      syncExpiry(request);
      if(request.status==='requested'){request.status='held';request.expires=Date.now()+num(cfg.rule.holdHours??24)*3600000;}
      else if(request.status==='held') request.status='confirmed';
      persist();confirmation();out.querySelector('h2').tabIndex=-1;out.querySelector('h2').focus();
    }));
  }
  function history(){
    const out=$('[data-vs-history]');
    if(!out) return;
    const requests=out.dataset.vsHistory==='recent'?state.requests.slice(0,3):state.requests;
    if(!requests.length){out.append(create('p',cfg.live?tr('No requests on this device yet.','На этом устройстве пока нет заявок.'):tr('No demo requests on this device.','На этом устройстве пока нет демо-заявок.')));return;}
    for(const r of requests){
      const card=create('article',null,{class:'vs-card'});
      card.append(create('h2',r.id+' · '+statusLabel(r.status)),create('p',r.studioName+' · '+r.shift.date+' · '+money(r.total)),
        create('a',tr('Open status','Открыть статус'),{href:cfg.urls.confirmation+'?id='+encodeURIComponent(r.id)}),' ',
        choose(tr('Copy shift','Повторить смену'),()=>{Object.assign(state,r.shift);if(state.date<tomorrow)state.date=tomorrow;persist();go('booking');}));
      out.append(card);
    }
  }
  function refresh(showErrors=false){
    updateInputs();timeline();renderEstimate();renderCalendar();filters();persist();
    if(showErrors) msg(validate().join(' '));
  }
  root.addEventListener('input',(e)=>{
    const input=e.target,key=input.name;
    if(!key) return;
    if(key.startsWith('gear-')) state.gear[key.slice(5)]=num(input.value);
    else if(key.startsWith('service-')) state.services[key.slice(8)]=input.checked;
    else if(key.startsWith('filter-')) state.filter[key]=input.value;
    else if(['name','email','company','notes'].includes(key)) state.contacts[key]=input.value;
    else if(Object.hasOwn(defaults,key)) state[key]=input.value;
    timeline();renderEstimate();renderCalendar();filters();persist();
  });
  root.addEventListener('click',e=>{
    const selected=e.target.closest('[data-vs-compare]');
    if(selected){
      const slug=selected.dataset.vsCompare;
      state.compare=state.compare.includes(slug)?state.compare.filter(x=>x!==slug):[...state.compare,slug];
      filters();persist();
    }
    if(e.target.closest('[data-vs-reset]')){state.filter={};refresh();}
  });
  root.addEventListener('submit',e=>{
    const form=e.target;
    if(!form.matches('[data-vs-plan],[data-vs-request]')) return;
    e.preventDefault();
    const errors=validate();
    if(errors.length){msg(errors.join(' '));return;}
    if(form.matches('[data-vs-plan]')){persist();go('estimate');return;}
    if(form.elements.fail?.checked){msg(tr('Demo submission failed. Your details are saved; submit again to retry.','Сымитирована ошибка отправки. Данные сохранены. Повторите отправку.'));form.elements.fail.checked=false;return;}
    // Exported site: the request goes to the server first; the confirmation opens only after it answers.
    // Lead contract v1: flat, labelled fields the owner reads in /admin.
    const sending=window.baddyyLead?.(form,{name:state.contacts.name||'',company:state.contacts.company||'',email:state.contacts.email||'',notes:state.contacts.notes||'',
      studio:stageName(),date:state.date||'',start:state.start||'',estimate:money(total())});
    if(sending){
      const button=form.querySelector('[type=submit]');
      if(button?.disabled)return;
      if(button)button.disabled=true;
      msg(tr('Sending…','Отправка…'));
      sending.then(()=>{if(button)button.disabled=false;finishRequest(true);}).catch(error=>{
        if(button)button.disabled=false;
        msg(error.message==='off'
          ?tr('This form is not connected yet. Please contact us by email or phone.','Форма пока не подключена. Свяжитесь с нами по почте или телефону.')
          :tr('Could not send the request. Your details are saved. Please try again.','Не удалось отправить заявку. Данные сохранены. Попробуйте ещё раз.'));
      });
      return;
    }
    finishRequest();
  });
  function finishRequest(sent){
    const id='VS-'+(globalThis.crypto?.randomUUID?.().slice(0,8)||Date.now().toString(36)).toUpperCase();
    const shift=JSON.parse(JSON.stringify(Object.fromEntries(['studio','date','start','crew','setup','shoot','strike','gear','services'].map(key=>[key,state[key]]))));
    state.requests=[{id,studioName:stageName(),shift,contacts:{...state.contacts},total:total(),status:'requested',...(sent?{sent:true}:{})},...state.requests].slice(0,8);
    state.contacts={};persist();go('confirmation','?id='+encodeURIComponent(id));
  }
  $$('[data-vs-availability]').forEach(node=>{
    const booked=occupied(9*60,1,state.date,node.dataset.vsAvailability);
    node.dataset.booked=String(booked);
    node.textContent=(booked?tr('Time slots limited','Есть занятые часы'):tr('Available times','Есть свободные часы'))+' · '+tr('demo','демо');
  });
  refresh();
  if(cfg.view==='estimate'||cfg.view==='request') msg(validate().join(' '));
  confirmation();history();
}
const startVolume = () => document.querySelectorAll('[data-volume-studio]').forEach(mount);
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',startVolume,{once:true});
else startVolume();
