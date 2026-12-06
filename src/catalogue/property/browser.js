function mountProperty(root) {
  if (root.dataset.propertyMounted) return;
  root.dataset.propertyMounted='1';
  const c=JSON.parse(root.dataset.propertyConfig);
  const live=!!c.live;
  const dock=c.id==='dockline', ru=c.locale==='ru';
  const t=(en,translated)=>ru?translated:en;
  const $=selector=>root.querySelector(selector);
  const $$=selector=>Array.from(root.querySelectorAll(selector));
  const out=key=>$('[data-pr-output="'+key+'"]');
  const put=(key,...children)=>out(key)?.replaceChildren(...children);
  const message=text=>put('status',text);
  const loadedAt=Math.floor(Date.now()/1000);
  const el=(tag,text,attrs={})=>{
    const node=document.createElement(tag);
    if(text!==null && text!==undefined) node.textContent=String(text);
    for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,String(value));
    return node;
  };
  const button=(label,task,value='')=>el('button',label,{type:'button',class:'pr-quiet','data-pr-task':task,'data-pr-value':value});
  const href=(slug,args)=>c.urls[slug]+(args?'?'+new URLSearchParams(args):'');
  const anchor=(slug,label,args)=>el('a',label,{href:href(slug,args),class:'pr-quiet'});
  const go=(slug,args)=>{const a=anchor(slug,'',args);root.append(a);a.click();a.remove();};
  const currency=value=>new Intl.NumberFormat(c.locale,{style:'currency',currency:c.currency,minimumFractionDigits:0,maximumFractionDigits:2}).format(value);
  const number=value=>new Intl.NumberFormat(c.locale,{maximumFractionDigits:1}).format(value);
  const day=86400000, today=new Date().toISOString().slice(0,10), stamp=value=>Date.parse(value+'T00:00:00Z');
  const shift=(value,days)=>new Date(stamp(value)+day*days).toISOString().slice(0,10);
  const numberOf=(start,end)=>Math.round((stamp(end)-stamp(start))/day);
  const date=value=>new Intl.DateTimeFormat(c.locale,{timeZone:'UTC',year:'numeric',month:'short',day:'numeric'}).format(stamp(value));
  const validDate=value=>/^\d{4}-\d\d-\d\d$/.test(value||'')&&Number.isFinite(stamp(value));
  const initial={start:shift(today,15),end:shift(today,57),city:dock?'':'brooklyn',units:'metric'};
  const defaults={filters:{...initial},saved:[],compare:[],history:[],criteria:{},draft:{},questions:[],selected:'',offset:0,scroll:0,feeChanges:{}};
  const storage='baddyy-property:'+c.projectId+':'+c.id;
  let previous={};
  try{previous=JSON.parse(root.dataset.exportState||sessionStorage.getItem(storage)||'{}')||{};}catch{ /* Preview supplies its own state. */ }
  const state={...defaults,...previous,filters:{...initial,...previous.filters}};
  const queryNode=()=>document.querySelector('[data-demo-search]')?.dataset.demoSearch;
  const query=new URLSearchParams(queryNode()?decodeURIComponent(queryNode()):location.search);
  const known=id=>c.rows.some(row=>row.id===id);
  const find=id=>c.rows.find(row=>row.id===id);
  const labels=key=>c.labels[key]||key;
  const persist=()=>{
    const json=JSON.stringify(state);
    try{sessionStorage.setItem(storage,json);}catch{ /* Sandboxed demo. */ }
    root.dispatchEvent(new CustomEvent('baddyy-b2b-state',{detail:json,bubbles:true}));
  };
  const current=()=>find(c.item)||find(state.selected)||find(state.compare[0])||c.rows.find(row=>!dock&&availability(row).ok)||c.rows[0];
  const moneyLine=(label,value)=>[label,Number.isFinite(value)?currency(value):t('Needs confirmation','Требуется уточнение')];
  const allCriteria=['area','height','docks','power','available','access'];
  const preset={
    distribution:{area:3000,height:9,docks:6},manufacturing:{area:1900,height:7,power:400},urban:{area:1800,docks:3,access:true},
  };
  const slotValues=()=>[2,4,7].flatMap(offset=>['10:00','14:00'].map(time=>shift(today,offset)+' '+time));
  const pathScope=()=>query.get('ref')||state.history.at(-1)?.ref||'';
  function start(){
    if(known(query.get('item'))) state.selected=query.get('item');
    if(c.item&&known(c.item)) state.selected=c.item;
    for(const field of ['city','zone','start','end']){
      const value=query.get(field);
      if(value && (field==='start'||field==='end'?validDate(value):c.locations.some(location=>location.id===value))) state.filters[field]=value;
    }
    if(query.has('items')) state.compare=query.get('items').split(',').filter(known).slice(0,3);
    if(dock&&query.has('fit')) {
      try {
        const fit=JSON.parse(query.get('fit'));
        state.criteria=Object.fromEntries(allCriteria.flatMap(key=>{
          const value=fit[key];
          if(!value||typeof value!=='object') return [];
          const valid=key==='available'?validDate(value.value):key==='access'?value.value===true:Number.isFinite(value.value)&&value.value>0;
          return valid?[[key,{value:value.value,required:value.required===true}]]:[];
        }));
      }catch{ /* Keep the existing requirements. */ }
    }
    if(dock&&Object.hasOwn(preset,query.get('preset'))) state.criteria=Object.fromEntries(Object.entries(preset[query.get('preset')]).map(([key,value])=>[key,{value,required:true}]));
    if(query.has('example')){
      if(dock) state.criteria={area:{value:4000,required:true},height:{value:10,required:true},docks:{value:8,required:true},power:{value:300,required:false}};
      else {state.filters={...initial};state.selected='fort-greene';}
    }
    if(c.view==='list'&&(query.has('city')||query.has('zone'))) state.scroll=0;
  }
  function availability(row,start=state.filters.start,end=state.filters.end){
    if(!row) return {ok:false,reason:t('Choose a home first.','Сначала выберите квартиру.')};
    if(row.unavailable)return {ok:false,reason:t('This home is no longer listed.','Квартира снята с публикации.')};
    const nights=validDate(start)&&validDate(end)?numberOf(start,end):NaN;
    if(!Number.isFinite(nights)||start<today||nights<=0||nights>365) return {ok:false,reason:t('Choose future dates for a stay of 1 to 365 nights.','Выберите будущие даты на срок от 1 до 365 ночей.')};
    if(nights<Number(row.minimum)) return {ok:false,nights,reason:t('The stay is shorter than this home’s minimum.','Период короче минимального срока этой квартиры.')};
    const ranges=String(row.blocked||'').split(',').map(piece=>piece.split(':').map(Number)).filter(([a,b])=>Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>a&&b<10000);
    if(ranges.some(([a,b])=>start<shift(today,b)&&end>shift(today,a))) return {ok:false,nights,reason:t('Part of this period is unavailable.','Часть выбранного периода занята.')};
    return {ok:true,nights,reason:t('Available for the whole period','Свободно на весь период')};
  }
  function quote(row,start=state.filters.start,end=state.filters.end){
    if(!row||!validDate(start)||!validDate(end)) return null;
    const nights=numberOf(start,end);
    if(nights<1||nights>365) return null;
    const rent=Number.isFinite(row.price)?Math.round(row.price*100*nights/30)/100:null;
    const fees=Number.isFinite(row.fees)?row.fees+(state.feeChanges[row.id]||0):null, deposit=Number.isFinite(row.deposit)?row.deposit:null;
    const total=rent!==null&&fees!==null?Math.round((rent+fees)*100)/100:null;
    return {nights,rent,fees,deposit,total,due:total!==null&&deposit!==null?Math.round((total+deposit)*100)/100:null};
  }
  function definition(rows){
    const dl=el('dl',null,{class:'pr-facts'});
    for(const [title,value] of rows){
      const group=el('div');group.append(el('dt',title),el('dd',value));dl.append(group);
    }
    return dl;
  }
  function quoteBox(row){
    const q=quote(row);
    if(!q) return el('p',t('Choose a valid period to calculate the total.','Выберите корректный период, чтобы рассчитать итог.'));
    const panel=el('div');
    panel.append(el('h3',row.title+' · '+q.nights+' '+t('nights','ночей')),
      definition([moneyLine(t('Rent','Аренда'),q.rent),moneyLine(t('Mandatory fees','Обязательные сборы'),q.fees),
        moneyLine(t('Refundable deposit','Возвратный депозит'),q.deposit),moneyLine(t('Stay total excluding deposit','Всего за период без депозита'),q.total),
        moneyLine(t('Illustrative amount including deposit','Демо-сумма с депозитом'),q.due)]),
      el('p',t('Rent is monthly rate × nights ÷ 30, rounded to cents. Demo only; nothing is charged.','Аренда равна месячной ставке × число ночей ÷ 30, с округлением до центов. Демо, списаний нет.')));
    return panel;
  }
  function fit(row){
    return allCriteria.filter(key=>state.criteria[key]).map(key=>{
      const requirement=state.criteria[key];
      const actual=key==='available'?(Number.isFinite(row.available)?shift(today,row.available):null):row[key];
      const unknown=actual===undefined||actual===null;
      const pass=!unknown&&(key==='available'?actual<=requirement.value:key==='access'?actual===requirement.value:actual>=requirement.value);
      return {key,actual,requirement,status:unknown?'unknown':pass?'ok':'no'};
    });
  }
  function actualValue(key,value){
    if(value===undefined||value===null) return t('Unknown','Неизвестно');
    if(key==='available') return date(value);
    if(key==='access') return value?t('Yes','Да'):t('No','Нет');
    if(key==='area') return number(value*(state.filters.units==='imperial'?10.7639104:1))+(state.filters.units==='imperial'?' ft²':' m²');
    if(key==='height') return number(value*(state.filters.units==='imperial'?3.2808399:1))+(state.filters.units==='imperial'?' ft':' m');
    return number(value)+(key==='power'?' kW':'');
  }
  const fitStatus=key=>({ok:t('Matches','Соответствует'),no:t('Does not match','Не соответствует'),unknown:t('Needs clarification','Требует уточнения')})[key];
  function fitTable(row){
    const checks=fit(row);
    const wrap=el('div',null,{class:'pr-fit-results'});
    if(!checks.length){wrap.append(el('p',t('Enter requirements to check this property.','Введите требования, чтобы проверить этот объект.')),anchor(c.feature,t('Open site fit','Проверить требования')));return wrap;}
    wrap.append(el('strong',checks.filter(check=>check.status==='ok').length+' / '+checks.length+' '+t('criteria match','критериев совпало')));
    if(checks.some(check=>check.requirement.required&&check.status==='no')) wrap.append(el('p',t('A required criterion does not match.','Есть несоответствие обязательному критерию.')));
    if(checks.some(check=>check.requirement.required&&check.status==='unknown')) wrap.append(el('p',t('A required value is unknown.','Обязательный параметр требует уточнения.')));
    const list=el('ul',null,{class:'pr-check-results'});
    for(const check of checks){
      const li=el('li',null,{'data-fit-status':check.status});
      li.append(el('strong',labels(check.key)),el('span',actualValue(check.key,check.actual)+' / '+actualValue(check.key,check.requirement.value)),
        el('span',fitStatus(check.status)));
      if(check.status==='unknown') li.append(button(t('Add broker question','Добавить вопрос брокеру'),'question',row.id+':'+check.key));
      list.append(li);
    }
    wrap.append(list);return wrap;
  }
  function writeForm(form,values){
    if(!form)return;
    for(const control of Array.from(form.elements)){
      if(!control.name||!Object.hasOwn(values,control.name)) continue;
      if(control.type==='checkbox') control.checked=Boolean(values[control.name]);
      else control.value=values[control.name]??'';
    }
  }
  function fitInputs(){
    const units=state.filters.units;
    return {units,...Object.fromEntries(Object.entries(state.criteria).flatMap(([key,entry])=>[
      [key,typeof entry.value==='number'&&units==='imperial'?entry.value*(key==='area'?10.7639104:key==='height'?3.2808399:1):entry.value],
      ['required-'+key,entry.required],
    ]))};
  }
  // Server tokens (_csrf, _ts) and the honeypot are never saved into the draft or restored from it.
  const readForm=form=>Object.fromEntries(Array.from(form.elements).filter(control=>control.name&&control.name.charAt(0)!=='_'&&control.name!=='website')
    .map(control=>[control.name,control.type==='checkbox'?control.checked:control.value]));
  function report(form,label,bad){
    message(label);
    form.querySelector('[aria-invalid=true]')?.removeAttribute('aria-invalid');
    const field=bad&&form.elements.namedItem(bad);
    if(field){field.setAttribute('aria-invalid','true');field.focus();}
  }
  function conditions(form){
    const values=readForm(form), next={},units=values.units==='imperial'?'imperial':state.filters.units;
    for(const key of allCriteria){
      const value=values[key];
      if(value===''||value===false||value===undefined){
        if(values['required-'+key]){report(form,t('Enter a value for this required criterion.','Заполните обязательный критерий.'),key);return null;}
        continue;
      }
      if(key==='available'&&!validDate(value)||key!=='available'&&key!=='access'&&(!Number.isFinite(Number(value))||Number(value)<=0||key==='docks'&&!Number.isInteger(Number(value)))){
        report(form,t('Enter valid requirements.','Укажите корректные требования.'),key);return null;
      }
      const factor=units==='imperial'?(key==='area'?10.7639104:key==='height'?3.2808399:1):1;
      next[key]={value:key==='available'||key==='access'?value:Number(value)/factor,required:values['required-'+key]??true};
    }
    if(!Object.keys(next).length){report(form,t('Add at least one requirement.','Добавьте хотя бы одно требование.'));return null;}
    return next;
  }
  function updateFilters(form){
    const fields=readForm(form);
    if(!dock && (!validDate(fields.start)||!validDate(fields.end)||fields.start<today||numberOf(fields.start,fields.end)<1||numberOf(fields.start,fields.end)>365)){
      report(form,t('Choose future dates from 1 to 365 nights.','Выберите будущие даты на срок от 1 до 365 ночей.'),'start');return false;
    }
    const bad=Array.from(form.elements).find(x=>x.type==='number'&&x.value!==''&&(!Number.isFinite(Number(x.value))||Number(x.value)<0||x.step==='1'&&!Number.isInteger(Number(x.value))));
    if(bad){report(form,t('Enter a valid nonnegative value.','Введите допустимое неотрицательное значение.'),bad.name);return false;}
    if(dock&&fields.maxArea&&Number(fields.area)>Number(fields.maxArea)){report(form,t('Maximum area must be at least the minimum.','Максимальная площадь должна быть не меньше минимальной.'),'maxArea');return false;}
    Object.assign(state.filters,fields);state.scroll=0;persist();return true;
  }
  function matches(row){
    const f=state.filters;
    if(row.unavailable)return false;
    if(f.zone&&row.zone!==f.zone) return false;
    if(dock){
      if(f.type&&row.type!==f.type||f.maxArea&&row.area>Number(f.maxArea)||f.price&&row.price>Number(f.price))return false;
      for(const key of ['area','height','docks','power'])if(f[key]&&(!Number.isFinite(row[key])||row[key]<Number(f[key])))return false;
      if(f.access&&!row.access||f.available&&(!Number.isFinite(row.available)||shift(today,row.available)>f.available))return false;
      return !fit(row).some(check=>check.requirement.required&&check.status==='no');
    }
    if(f.city&&c.locations.find(location=>location.id===row.zone)?.parent!==f.city)return false;
    if(f.rooms!==undefined&&f.rooms!==''&&row.rooms!==Number(f.rooms)||f.minimum&&row.minimum>Number(f.minimum))return false;
    if(['desk','laundry','pets'].some(key=>f[key]&&!row[key]))return false;
    if(f.budget&&((quote(row)?.total??Infinity)>Number(f.budget)))return false;
    return availability(row).ok;
  }
  function listing(){
    const list=$('[data-pr-list]');
    if(!list)return;
    const sort=state.filters.sort;
    const sorted=[...c.rows].sort((a,b)=>sort==='area'?b.area-a.area:sort==='price'?(dock?a.price-b.price:(quote(a)?.total??Infinity)-(quote(b)?.total??Infinity)):0);
    let count=0;
    for(const row of sorted){
      const card=list.querySelector('[data-pr-listing="'+CSS.escape(row.id)+'"]');
      const visible=matches(row);card.hidden=!visible;
      if(visible)count++;
      const q=quote(row);
      card.querySelector('[data-pr-row-status]').textContent=dock
        ? t('Available from ','Доступно с ')+(Number.isFinite(row.available)?date(shift(today,row.available)):t('unknown date','дата неизвестна'))
        : availability(row).reason+(q?.total!=null?' · '+currency(q.total):'');
      list.append(card);
    }
    put('count',count?count+' '+t('properties found','объектов найдено'):t('No properties match. Try changing or resetting your filters.','Объекты не найдены. Измените или сбросьте фильтры.'));
    if(!dock&&!count) alternatives(current());
  }
  function alternatives(row){
    if(!row||!out('alternative'))return;
    const check=availability(row);
    if(check.ok){put('alternative');return;}
    const box=el('div',null,{class:'pr-alternatives'});
    box.append(el('h3',t('Other ways to make the dates work','Другие варианты на ваши даты')));
    if(check.nights&&check.nights>=row.minimum){
      for(let offset=1;offset<=120;offset++){
        const start=shift(state.filters.start,offset),end=shift(state.filters.end,offset);
        if(!availability(row,start,end).ok)continue;
        const q=quote(row,start,end);
        box.append(button(date(start)+' – '+date(end)+(q.total!=null?' · '+currency(q.total):''),'dates-choice',start+','+end));
        break;
      }
    }
    const other=c.rows.find(candidate=>candidate.id!==row.id&&availability(candidate).ok);
    if(other)box.append(anchor(other.id,t('Same dates: ','Те же даты: ')+other.title+' · '+moneyLine('',quote(other)?.total)[1]));
    if(box.children.length===1)box.append(el('p',t('Try different dates or another city.','Попробуйте другие даты или город.')));
    put('alternative',box);
  }
  function calendar(row){
    if(!row||!out('calendar'))return;
    const start=shift(state.filters.start,state.offset);
    const grid=el('div',null,{class:'pr-calendar','aria-label':t('Date availability','Доступность по дням')});
    for(let offset=0;offset<42;offset++){
      const value=shift(start,offset);
      const busy=String(row.blocked||'').split(',').some(piece=>{
        const [a,b]=piece.split(':').map(Number);
        return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>a&&b<10000&&value>=shift(today,a)&&value<shift(today,b);
      });
      const selected=value>=state.filters.start&&value<state.filters.end;
      const stateName=busy?t('Unavailable','Занят'):selected?t('Selected','Выбран'):t('Free','Свободен');
      const cell=button(new Intl.DateTimeFormat(c.locale,{timeZone:'UTC',day:'numeric',month:'short'}).format(stamp(value)),'calendar-start',value,'pr-day');
      cell.dataset.day=busy?'busy':selected?'selected':'free';cell.setAttribute('aria-label',date(value)+' · '+stateName);
      cell.setAttribute('aria-pressed',String(selected&&!busy));
      if(busy||value<today)cell.disabled=true;
      grid.append(cell);
    }
    put('calendar',el('h3',t('Availability calendar','Календарь доступности')),el('p',t('Calendar checked in this demo on ','Календарь демо проверен ')+date(today)),
      el('p',t('Select a free arrival day to try the same duration.','Выберите свободный день въезда для той же длительности.')),
      button(t('Previous weeks','Предыдущие недели'),'calendar-page','-42'),button(t('Next weeks','Следующие недели'),'calendar-page','42'),grid);
  }
  function comparison(){
    if(!out('compare'))return;
    const selected=state.compare.map(find).filter(Boolean);
    if(!selected.length){put('compare',el('p',t('Add up to three properties from the catalogue.','Добавьте до трёх объектов из каталога.')),anchor(c.list,t('Open catalogue','Перейти в каталог')));return;}
    const table=el('table'), head=el('thead'), body=el('tbody'), headings=el('tr');
    headings.append(el('th',t('Criteria','Параметры'),{scope:'col'}));
    for(const row of selected){
      const header=el('th',null,{scope:'col'});header.append(anchor(row.id,row.title),button(t('Remove','Удалить'),'compare',row.id));headings.append(header);
    }
    head.append(headings);
    const line=(label,values)=>{const tr=el('tr');tr.append(el('th',label,{scope:'row'}),...values.map(value=>el('td',value)));body.append(tr);};
    if(dock){
      line(t('Listing status','Статус объекта'),selected.map(row=>row.unavailable?t('Unavailable','Объект недоступен'):t('Listed','В каталоге')));
      line(labels('price'),selected.map(row=>Number.isFinite(row.price)?currency(row.price)+t(' / m² / month',' / м² / мес.'):'—'));
      for(const key of allCriteria){
        line(labels(key), selected.map(row=>{
          const check=fit(row).find(item=>item.key===key);
          const actual=key==='available'?(Number.isFinite(row.available)?shift(today,row.available):null):row[key];
          return actualValue(key,actual)+(check?' · '+fitStatus(check.status):'');
        }));
      }
      line(t('Data checked','Сведения проверены'),selected.map(()=>date(today)));
    }else{
      line(t('Total for your dates','Сумма за ваши даты'),selected.map(row=>moneyLine('',quote(row)?.total)[1]));
      line(t('Refundable deposit','Возвратный депозит'),selected.map(row=>moneyLine('',row.deposit)[1]));
      line(t('Availability','Доступность'),selected.map(row=>availability(row).reason));
      line(t('Minimum stay, nights','Минимальный срок, ночей'),selected.map(row=>row.minimum));
      for(const key of ['desk','laundry','pets'])line(labels(key),selected.map(row=>row[key]?t('Yes','Да'):t('No','Нет')));
    }
    table.append(head,body);
    const scroller=el('div',null,{class:'pr-table',tabindex:0,'aria-label':t('Property comparison','Сравнение объектов')});scroller.append(table);put('compare',scroller);
  }
  function requestRows(){
    if(known(query.get('item'))) return [find(query.get('item'))];
    if(dock&&state.compare.length)return state.compare.map(find).filter(Boolean);
    return current()?[current()]:[];
  }
  function requestSummary(){
    if(!out('selection'))return;
    const selection=requestRows();
    if(!selection.length){put('selection',anchor(c.list,t('Choose a property','Выберите объект')));return;}
    const box=el('div');
    for(const row of selection){
      box.append(el('h3',row.title));
      if(row.unavailable)box.append(el('p',t('This property is unavailable.','Объект недоступен.')));
      if(dock){box.append(fitTable(row));continue;}
      box.append(el('p',date(state.filters.start)+' – '+date(state.filters.end)),el('p',availability(row).reason),quoteBox(row));
    }
    if(dock&&state.questions.length){
      const list=el('ul');
      for(const item of state.questions){
        const [id,key]=item.split(':');
        if(selection.some(row=>row.id===id))list.append(el('li',find(id).title+' · '+labels(key)));
      }
      if(list.children.length)box.append(el('h3',t('Broker questions','Вопросы брокеру')),list);
    }
    put('selection',box);
  }
  function slots(){
    if(!out('slots'))return;
    const label=el('label',labels('slot'));
    const menu=el('select',null,{name:'slot',required:true});
    menu.append(el('option',t('Choose a time','Выберите время'),{value:''}));
    for(const value of slotValues()){
      const [d,hour]=value.split(' ');
      const taken=state.taken===value;
      const option=el('option',date(d)+' · '+hour+(taken?t(' · Taken',' · Занято'):''),{value});
      option.disabled=taken;menu.append(option);
    }
    label.append(menu);put('slots',label);
  }
  function history(){
    const show=out('history'), confirm=out('confirmation');
    const list=Array.isArray(state.history)?state.history:[];
    const record=list.find(item=>item.ref===query.get('ref'))||list.at(-1);
    if(confirm){
      put('confirmation',record?definition([[t('Request number','Номер заявки'),record.ref],[t('Properties','Объекты'),record.items.join(', ')],
        [t('Status','Статус'),c.status[record.stage]],[t('Dates or viewing','Даты или осмотр'),record.slot||(date(record.start)+' – '+date(record.end))]])
        :el('p',t('There is no request in this browser yet.','В этом браузере пока нет заявки.')));
      if(record?.sent)confirm.append(el('p',t('Your request has been sent. We will reply by email.','Заявка отправлена. Мы ответим по электронной почте.')));
    }
    if(!show)return;
    if(!list.length){put('history',el('p',live?t('There are no requests on this device yet.','На этом устройстве пока нет заявок.'):t('There are no demo requests yet.','Демо-заявок пока нет.')),anchor(c.list,t('Browse properties','Смотреть объекты')));return;}
    const nodes=list.slice().reverse().map(item=>{
      const box=el('article',null,{class:'pr-history'});
      box.append(el('h3',item.ref+' · '+item.items.join(', ')),el('p',item.stage===5?t('Cancelled','Отменён осмотр'):c.status[item.stage]));
      if(item.slot)box.append(el('p',item.slot));
      else box.append(el('p',date(item.start)+' – '+date(item.end)));
      if(item.stage===2&&!dock){
        const nextStart=shift(item.start,7), nextEnd=shift(item.end,7);
        box.append(definition([[t('Requested period','Исходный период'),date(item.start)+' – '+date(item.end)],
          [t('Proposed period','Предложенный период'),date(nextStart)+' – '+date(nextEnd)]]),
        anchor(c.feature,t('Review proposed dates','Проверить новые даты'),{item:item.ids[0],start:nextStart,end:nextEnd}));
      }
      if(item.stage===2&&dock)box.append(anchor('request',t('Choose another viewing slot','Выбрать другое время осмотра'),{item:item.ids[0],ref:item.ref}));
      if(item.stage<4&&!item.sent)box.append(button(t('Simulate next update','Сымитировать следующее обновление'),'advance',item.ref));
      if(dock&&item.stage===3&&!item.sent)box.append(button(t('Request a different time','Запросить перенос'),'reschedule',item.ref),button(t('Cancel viewing','Отменить осмотр'),'cancel',item.ref));
      if(item.events?.length){
        const timeline=el('ol');
        for(const event of item.events)timeline.append(el('li',date(event.day)+' · '+(event.stage===5?t('Cancelled','Отменён осмотр'):c.status[event.stage])));
        box.append(timeline);
      }
      box.append(anchor('contact',t('Support for this request','Помощь по этой заявке'),{ref:item.ref}));
      return box;
    });
    put('history',...nodes);
  }
  function paint(){
    const row=current();
    if(!dock&&row){
      put('quote',quoteBox(row));put('availability',availability(row).reason);
      $('[data-pr-cost-link]')?.setAttribute('href',href('cost',{item:row.id}));
      calendar(row);
      if(c.view!=='list')alternatives(row);
    }
    if(dock&&row)put('fit',fitTable(row));
    if(out('fit-list'))put('fit-list',...c.rows.map(item=>{
      const box=el('section',null,{class:'pr-panel'});
      box.append(el('h2',item.title),fitTable(item),anchor(item.id,t('Open property','Открыть объект')),button(t('Compare','Сравнить'),'compare',item.id));
      return box;
    }));
    listing();comparison();requestSummary();history();
    put('context',pathScope()?t('Reference: ','Номер заявки: ')+pathScope():'');
    for(const container of $$('[data-pr-saved-id]')){
      container.hidden=!state.saved.includes(container.dataset.prSavedId);
      const row=find(container.dataset.prSavedId);
      if(row?.unavailable&&!container.querySelector('[data-pr-retired]'))container.append(el('p',t('This property is unavailable.','Объект недоступен.'),{'data-pr-retired':''}));
    }
    put('saved-empty',state.saved.length?'':t('No saved properties yet.','В избранном пока нет объектов.'));
    for(const control of $$('[data-pr-task="save"],[data-pr-task="compare"]')){
      const selected=(control.dataset.prTask==='save'?state.saved:state.compare).includes(control.dataset.prValue);
      control.setAttribute('aria-pressed',String(selected));
      if(control.dataset.prTask==='save')control.textContent=selected?t('Saved','В избранном'):t('Save','В избранное');
    }
  }
  function submitRequest(form){
    const draft=readForm(form);
    state.draft=draft;persist();
    if(!draft.name.trim()||!/^\S+@\S+\.\S+$/.test(draft.email)){
      report(form,t('Enter your name and a valid email.','Введите имя и корректную электронную почту.'),!draft.name.trim()?'name':'email');return;
    }
    const rows=requestRows();
    if(!rows.length||rows.some(row=>row.unavailable)){report(form,t('Choose an available property before sending a request.','Выберите доступный объект перед отправкой заявки.'));return;}
    if(draft.simulate){
      form.elements.namedItem('simulate').checked=false;state.draft.simulate=false;persist();
      report(form,t('Demo submission failed. Your draft is saved. Try again.','Демо-отправка не удалась. Черновик сохранён. Повторите.'));return;
    }
    if(draft.changed){
      state.draft.changed=false;form.elements.namedItem('changed').checked=false;
      if(dock){state.taken=draft.slot||slotValues()[0];state.draft.slot='';slots();}
      const before=dock?null:quote(rows[0])?.due;
      if(!dock)state.feeChanges[rows[0].id]=(state.feeChanges[rows[0].id]||0)+25;
      persist();requestSummary();
      report(form,dock?t('This slot is now taken. Choose another time.','Этот слот уже занят. Выберите другое время.')
        :t('The demo estimate changed. Review the new total and submit again.','Демонстрационная сумма изменилась. Сверьте новый итог и отправьте запрос снова.'));
      if(!dock&&before!=null)out('selection').prepend(el('p',t('Previous total: ','Прежний итог: ')+currency(before)));
      return;
    }
    const price=dock?null:quote(rows[0]);
    if(!dock&&(!availability(rows[0]).ok||price?.due==null)){
      report(form,t('Check availability and the full estimate before sending.','Проверьте доступность и полный расчёт перед отправкой.'));return;
    }
    if(dock&&(!slotValues().includes(draft.slot)||draft.slot===state.taken)){
      report(form,t('Choose an available viewing slot.','Выберите доступное время осмотра.'),'slot');return;
    }
    if(form.dataset.prLead){
      const button=form.querySelector('[type=submit]');
      if(button?.disabled)return;
      const details=[...rows.map(row=>row.title),
        dock?(draft.slot?t('Viewing slot: ','Время осмотра: ')+draft.slot:''):(state.filters.start?t('Dates: ','Даты: ')+state.filters.start+' — '+state.filters.end:''),
        price?.due!=null?t('Estimate: ','Расчёт: ')+currency(price.due):''].filter(Boolean).join('\n');
      if(button)button.disabled=true;
      message(t('Sending…','Отправка…'));
      sendLead(form,{name:draft.name,company:draft.company||'',email:draft.email,notes:draft.notes||'',details})
        .then(()=>{if(button)button.disabled=false;confirmRequest(rows,draft,price,true);})
        .catch(error=>{
          if(button)button.disabled=false;
          report(form,error.message==='off'
            ?t('This form is not connected yet. Please contact us by email or phone.','Форма пока не подключена. Свяжитесь с нами по почте или телефону.')
            :t('Could not send the request. Your draft is saved. Please try again.','Не удалось отправить заявку. Черновик сохранён. Попробуйте ещё раз.'));
        });
      return;
    }
    confirmRequest(rows,draft,price);
  }
  // Exported site: POST to the lead pipeline (PHP: session CSRF from the page; Next: double-submit token from GET).
  function sendLead(form,fields){
    const action=form.dataset.prAction||'';
    if(!action)return Promise.reject(new Error('off'));
    const hidden=name=>form.querySelector('input[type=hidden][name="'+name+'"]')?.value||'';
    const body=new FormData();
    for(const [key,value] of Object.entries(fields))body.append(key,value);
    body.append('_form',form.dataset.prLead);body.append('_ts',hidden('_ts')||String(loadedAt));
    body.append('website',form.elements.namedItem('website')?.value||'');
    const mode=form.dataset.prCsrf||'';
    const token=mode==='php'?Promise.resolve(hidden('_csrf'))
      :mode==='fetch'?fetch(action,{credentials:'same-origin'}).then(response=>response.json()).then(json=>json.token):Promise.resolve('');
    return token.then(value=>{
      const headers={Accept:'application/json'};
      if(value){body.append('_csrf',value);headers['X-CSRF-Token']=value;}
      return fetch(action,{method:'POST',body,headers,credentials:mode?'same-origin':'omit'});
    }).then(response=>response.json().catch(()=>({ok:response.ok})).then(json=>{
      if(!response.ok||json.ok===false)throw new Error(json.error||'error');
    }));
  }
  function confirmRequest(rows,draft,price,sent){
    const ref=(dock?'DL-':'CH-')+Date.now().toString(36).slice(-7).toUpperCase();
    const record={ref,related:query.get('ref')||'',items:rows.map(row=>row.title),ids:rows.map(row=>row.id),stage:0,start:state.filters.start,end:state.filters.end,
      slot:dock?draft.slot:'',price,criteria:dock?state.criteria:null,questions:dock?state.questions:[],
      events:[{stage:0,day:today}],...(sent?{sent:true}:{})};
    state.history=[...state.history.slice(-19),record];state.draft={};persist();go('confirmation',{ref});
  }
  start();
  slots();
  for(const form of $$('[data-pr-form]')){
    const kind=form.dataset.prForm;
    writeForm(form,kind==='fit'||kind==='fit-quick'?fitInputs():kind==='request'?state.draft:state.filters);
    if(!dock)for(const field of ['start','end']) if(form.elements.namedItem(field)) form.elements.namedItem(field).min=today;
    if(kind==='request')form.addEventListener('input',()=>{state.draft=readForm(form);persist();});
    if(kind==='fit')form.elements.namedItem('units').addEventListener('change',event=>{
      const next=event.target.value==='imperial'?'imperial':'metric';
      const old=state.filters.units;
      if(next===old)return;
      for(const key of ['area','height']){
        const control=form.elements.namedItem(key);
        if(!control.value)continue;
        const factor=key==='area'?10.7639104:3.2808399;
        control.value=String(next==='imperial'?Number(control.value)*factor:Number(control.value)/factor);
      }
      state.filters.units=next;persist();paint();
    });
    form.addEventListener('submit',event=>{
      event.preventDefault();
      if(kind==='request'){submitRequest(form);return;}
      if(kind==='fit'||kind==='fit-quick'){
        const chosen=conditions(form);if(!chosen)return;
        state.criteria=chosen;state.scroll=0;
        for(const key of allCriteria) delete state.filters[key];
        persist();
        if(kind==='fit-quick')go(c.feature);else{message('');paint();}
        return;
      }
      if(!updateFilters(form))return;
      if(kind==='search')go(c.list);else{message('');paint();}
    });
  }
  const gallery=$('[data-pr-dialog]');
  gallery?.addEventListener('close',()=> $('[data-pr-task="gallery"]')?.focus());
  root.addEventListener('click',event=>{
    const link=event.target.closest('a');
    if(link&&c.view==='list'){state.scroll=scrollY;persist();}
    const control=event.target.closest('[data-pr-task]');
    if(!control)return;
    const task=control.dataset.prTask,value=control.dataset.prValue;
    if(task==='gallery'){gallery?.showModal();gallery?.querySelector('button')?.focus();return;}
    if(task==='close-gallery'){gallery?.close();return;}
    if(task==='save'||task==='compare'){
      const entries=state[task==='save'?'saved':'compare'];
      const index=entries.indexOf(value);
      if(index!==-1)entries.splice(index,1);
      else if(task==='compare'&&entries.length>=3){message(t('Compare up to three properties.','Можно сравнить до трёх объектов.'));return;}
      else if(known(value))entries.push(value);
    }
    if(task==='reset'){
      state.filters={...initial,...(dock?{}:{city:''})};state.criteria={};state.scroll=0;
      const form=$('[data-pr-form="filters"]');form.reset();writeForm(form,state.filters);
    }
    if(task==='calendar-page')state.offset+=Number(value);
    if(task==='calendar-start'||task==='dates-choice'){
      const nights=numberOf(state.filters.start,state.filters.end);
      const [start,end]=task==='calendar-start'?[value,shift(value,nights)]:value.split(',');
      Object.assign(state.filters,{start,end});state.offset=0;
      writeForm($('[data-pr-form="dates"]'),state.filters);
      writeForm($('[data-pr-form="filters"]'),state.filters);
    }
    if(task==='question'&&!state.questions.includes(value)){
      state.questions.push(value);control.textContent=t('Question added','Вопрос добавлен');persist();return;
    }
    if(task==='advance'||task==='reschedule'||task==='cancel'){
      const item=state.history.find(r=>r.ref===value);
      if(item){item.stage=task==='cancel'?5:task==='reschedule'?2:Math.min(4,item.stage+1);item.events.push({stage:item.stage,day:today});}
    }
    if(task==='share'){
      if(!state.compare.length){message(t('Choose properties first.','Сначала выберите объекты.'));return;}
      const params={items:state.compare.join(','),...(dock?{fit:JSON.stringify(state.criteria)}:{start:state.filters.start,end:state.filters.end})};
      const path=href('compare',params);
      const host=document.querySelector('[data-property-demo-host]')?.dataset.propertyDemoHost;
      let url=location.protocol.startsWith('http')?new URL(path,location.href).href:path;
      if(host){
        const target=new URL(decodeURIComponent(host));
        target.search='';
        target.hash='';
        target.searchParams.set('view','templates');
        target.searchParams.set('niche','realestate');
        target.searchParams.set('demo','template:'+c.id);
        target.searchParams.set('demoPage','compare?'+new URLSearchParams(params));
        url=target.href;
      }
      navigator.clipboard?.writeText(url)?.catch(()=>{});
      const field=el('input',null,{value:url,readonly:true,'aria-label':t('Comparison link','Ссылка на сравнение')});
      put('status',field);field.select();return;
    }
    paint();persist();
    if(task==='calendar-page'||task==='calendar-start')$('[data-pr-task="'+task+'"][data-pr-value="'+CSS.escape(value)+'"]')?.focus();
  });
  paint();persist();
  if(c.view==='list'&&state.scroll>0)requestAnimationFrame(()=>requestAnimationFrame(()=>window.scrollTo(0,state.scroll)));
}
function mountProperties(){document.querySelectorAll('[data-property-config]').forEach(mountProperty);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountProperties,{once:true});
else mountProperties();
