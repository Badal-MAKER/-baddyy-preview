function mountProject(root) {
  if (root.dataset.bpMounted) return;
  root.dataset.bpMounted = '1';
  const cfg = JSON.parse(root.dataset.bpConfig);
  const energy = cfg.id === 'gridform-energy';
  const t = (en,ru) => cfg.locale === 'ru' ? ru : en;
  const $ = s => root.querySelector(s);
  const $$ = s => [...root.querySelectorAll(s)];
  const node = (tag,text,attr={}) => {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    for (const [key,value] of Object.entries(attr)) element.setAttribute(key,String(value));
    return element;
  };
  const output = name => $('[data-bp-output="'+name+'"]');
  const message = value => { const status=$('[data-bp-status]'); if(status) status.textContent=value; };
  const number = value => new Intl.NumberFormat(cfg.locale,{maximumFractionDigits:1}).format(value);
  const money = value => new Intl.NumberFormat(cfg.locale,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(value);
  const safeNumber = (value, fallback=0) => value!=='' && Number.isFinite(Number(value)) ? Number(value) : fallback;
  const integer = (value,min,max) => Math.min(max,Math.max(min,Math.trunc(safeNumber(value,min))));
  const storageKey = 'site-project-template:'+cfg.id+':'+cfg.projectId;
  const path = (slug, params) => cfg.urls[slug]+(params?'?'+new URLSearchParams(params):'');
  const navigate = (slug,params) => {
    const a=node('a',null,{href:path(slug,params)});
    root.append(a);
    a.click();
    a.remove();
  };
  const button = (label,action) => node('button',label,{type:'button','data-bp-action':action,class:'bp-action'});
  const detached = value => JSON.parse(JSON.stringify(value));
  const defaultSite = (name,annual=1200000,solar=470,battery=500,tariff=0.18) =>
    ({name,annual,solar,battery,tariff});
  const presets = {
    warehouse:[1200000,470,500,0.18], factory:[3200000,710,840,0.16], retail:[620000,250,230,0.21],
  };
  let saved = {};
  try { saved=JSON.parse(root.dataset.exportState || sessionStorage.getItem(storageKey) || '{}')||{}; }
  catch { /* A sandboxed preview supplies state through its host instead. */ }
  const firstStand=cfg.systems[0];
  let brief={event:'',venue:'',date:'',end:'',stand:firstStand?.id||'',width:firstStand?.width||'',depth:firstStand?.depth||'',
    zone:'display',attachment:'',options:[],step:0,...saved.brief};
  let sites = Array.isArray(saved.sites)&&saved.sites.length?saved.sites.slice(0,12):[defaultSite(t('Distribution site','Распределительный центр'))];
  // An untouched default name follows the page language after a language switch (user-typed names stay as typed).
  const defaultNames=['Distribution site','Распределительный центр'];
  sites.forEach(site=>{ if(site&&defaultNames.includes(site.name)) site.name=t(...defaultNames); });
  let active = integer(saved.active,0,sites.length-1);
  let preferred = integer(saved.preferred,0,sites.length-1);
  let scenario = ['baseline','solar','storage'].includes(saved.scenario)?saved.scenario:'storage';
  let history = Array.isArray(saved.history)?saved.history.slice(-12):[];
  let summaries = Array.isArray(saved.summaries)?saved.summaries.slice(-6):[];
  let contact = saved.contact || {};
  let applied = saved.applied || '';
  let sort = saved.sort === 'solar' ? 'solar' : 'storage';
  let filters = saved.filters || {};
  const save = () => {
    const json=JSON.stringify({brief,sites,active,preferred,scenario,history,summaries,contact,applied,sort,filters});
    try { sessionStorage.setItem(storageKey,json); } catch { /* No storage in opaque iframe. */ }
    root.dispatchEvent(new CustomEvent('site-b2b-state',{detail:json,bubbles:true}));
  };

  function applyQuery() {
    const query=document.querySelector('[data-demo-search]')?.dataset.demoSearch;
    const params=new URLSearchParams(query?decodeURIComponent(query):location.search);
    if (!params.size || params.toString()===applied || !['brief','calculator'].includes(cfg.view)) return;
    applied=params.toString();
    if (!energy) {
      const example=cfg.cases.find(x=>x.id===params.get('project'));
      const stand=cfg.systems.find(x=>x.id===(example?.footprint||params.get('stand')));
      if(stand) brief={...brief,stand:stand.id,width:stand.width,depth:stand.depth,step:0};
      if(example) brief={...brief,event:'',venue:'',date:'',end:'',options:String(example.options||'').split(',').filter(Boolean)};
      const service=cfg.services.find(x=>x.id===params.get('service'));
      if(service && !brief.options.includes(service.id)) brief.options=[...brief.options,service.id];
      return;
    }
    if(presets[params.get('preset')]){
      const preset=params.get('preset');
      const industry=cfg.sectors.find(x=>x.id===preset);
      const example=defaultSite(industry?.title||t('Commercial site','Коммерческий объект'),...presets[preset]);
      // Industry shortcuts can add a model without discarding an existing portfolio.
      const wasEdited=!!saved.sites?.length;
      if(wasEdited && sites.length<12){sites.push(example);active=sites.length-1;}
      else if(!wasEdited) {sites=[example];active=preferred=0;}
    }
    if (['solar','storage'].includes(params.get('scenario'))) scenario=params.get('scenario');
  }
  applyQuery();

  function setValues(form, values) {
    for (const field of form.elements) {
      if (!field.name || !Object.hasOwn(values,field.name)) continue;
      field.value=String(values[field.name]??'');
    }
  }
  const checked = id => brief.options.includes(id);
  const today = filenameDate(new Date());
  function filenameDate(d) {
    return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  }
  const toDay = value => /^\d{4}-\d{2}-\d{2}$/.test(value) ? Date.parse(value+'T00:00:00Z')/86400000 : NaN;
  const days = () => toDay(brief.date) - toDay(today);
  function briefProblems(step) {
    const errors=[];
    const stand=cfg.systems.find(x=>x.id===brief.stand);
    if(step===0||step===3) {
      if(!brief.event.trim()||!brief.venue.trim()) errors.push(t('Enter the event and venue.','Укажите мероприятие и площадку.'));
      if(!Number.isFinite(days()) || !Number.isFinite(toDay(brief.end)) || toDay(brief.end)<toDay(brief.date))
        errors.push(t('Enter valid opening and closing dates.','Укажите корректные даты начала и окончания.'));
      else if(days()<safeNumber(cfg.rule.lead,14)) errors.push(t('The show is too soon for the minimum preparation time. Choose a later date.','До выставки слишком мало времени. Выберите более позднюю дату.'));
    }
    if((step===1||step===3) && (!stand || safeNumber(brief.width)<stand.width || safeNumber(brief.depth)<stand.depth ||
      safeNumber(brief.width)>100 || safeNumber(brief.depth)>100))
      errors.push(t('This stand does not fit. Increase the available dimensions or choose a smaller stand.','Этот стенд не помещается. Увеличьте доступные размеры или выберите меньшую конструкцию.'));
    if(step===2||step===3) {
      if(brief.attachment==='invalid') errors.push(t('The demo upload failed. Choose a sample again or continue without a file.','Демонстрационная загрузка не удалась. Выберите образец снова или продолжите без файла.'));
      for(const item of cfg.services.filter(x=>checked(x.id))) {
        if(stand && safeNumber(stand.width)*safeNumber(stand.depth)<safeNumber(item.minimumArea))
          errors.push(item.title+': '+t('requires a larger stand.','требуется стенд большей площади.'));
      }
    }
    if(step===3 && stand && Number.isFinite(days()) && days()<safeNumber(stand.lead))
      errors.push(t('The selected stand requires more production time. Choose a later date or a faster system.','Выбранному стенду нужно больше времени на производство. Перенесите дату или выберите более быстрый вариант.'));
    return errors;
  }
  function estimate() {
    const stand=cfg.systems.find(x=>x.id===brief.stand);
    const base=safeNumber(stand?.price);
    const services=cfg.services.filter(x=>checked(x.id));
    const serviceTotal=services.reduce((sum,item)=>sum+safeNumber(item.price),0);
    const rush=Number.isFinite(days()) && days()>=safeNumber(cfg.rule.lead,14) && days()<safeNumber(cfg.rule.rushDays,28)
      ? Math.round((base+serviceTotal)*Math.max(0,safeNumber(cfg.rule.rushRate,0.15))) : 0;
    return {stand,base,services,serviceTotal,rush,total:base+serviceTotal+rush};
  }
  function table(headers,rows) {
    const scroller=node('div',null,{class:'bp-table-scroll',tabindex:0,'aria-label':t('Scrollable results table','Прокручиваемая таблица результатов')});
    const tbl=node('table',null,{class:'bp-table'});
    const head=node('thead');
    const first=node('tr');
    headers.forEach(text=>first.append(node('th',text,{scope:'col'})));
    head.append(first);tbl.append(head);
    const body=node('tbody');
    for (const values of rows) {
      const row=node('tr');
      values.forEach((value,index)=>row.append(value instanceof Element?value:node(index===0?'th':'td',value,index===0?{scope:'row'}:{})));
      body.append(row);
    }
    tbl.append(body);scroller.append(tbl);return scroller;
  }
  function renderEstimate() {
    const e=output('estimate');
    if(!e) return;
    const quote=estimate();
    const desc=[brief.event,brief.venue,brief.date].filter(Boolean).join(' · ');
    e.replaceChildren(node('h2',t('Demo quote','Демонстрационная смета')),
      node('p',desc||t('Add event details in the brief.','Укажите данные мероприятия в брифе.')),
      table([t('Item','Позиция'),t('Estimated cost','Предварительная стоимость')],[
        [quote.stand?.title||t('Stand system','Конструкция'),money(quote.base)],
        ...quote.services.map(x=>[x.title,money(safeNumber(x.price))]),
        [t('Rush surcharge','Доплата за срочность'),money(quote.rush)],
        [t('Total','Итого'),money(quote.total)],
      ]),
      node('p',t('Preparation estimate','Оценка подготовки')+': '+Math.max(safeNumber(cfg.rule.lead,14),safeNumber(quote.stand?.lead))+' '+t('days','дн.')));
    if(brief.attachment&&brief.attachment!=='invalid') e.append(node('p',t('Simulated attachment','Демонстрационное вложение')+' · '+
      (brief.attachment==='plan'?t('Example floor plan','Пример плана'):t('Example brand book','Пример брендбука'))));
    const problems=briefProblems(3);
    if(problems.length) e.append(node('p',problems.join(' '),{class:'bp-warning'}));
  }
  function renderBrief(focus=false) {
    const form=$('[data-bp-brief]');
    if(!form) return;
    const step=integer(brief.step,0,3);
    setValues(form,brief);
    $$('[name="option"]').forEach(field=>{field.checked=checked(field.value);});
    $$('[data-bp-step]').forEach(fieldset=>{fieldset.hidden=Number(fieldset.dataset.bpStep)!==step;});
    $$('[data-bp-step-label]').forEach(item=>{
      if(Number(item.dataset.bpStepLabel)===step) item.setAttribute('aria-current','step');
      else item.removeAttribute('aria-current');
    });
    $('[data-bp-action="previous-step"]').hidden=step===0;
    $('[data-bp-next]').textContent=(step===3?t('Continue to estimate','Перейти к смете'):t('Continue','Продолжить'))+' →';
    if(focus) $('[data-bp-step="'+step+'"] legend')?.focus();
    renderEstimate();
  }
  function filterStands() {
    const cards=$$('[data-bp-card]');
    const empty=$('[data-bp-empty]');
    if(!empty||!$('.bp-filter'))return;
    for(const card of cards) card.hidden=!!((filters.maxArea && Number(card.dataset.area)>Number(filters.maxArea)) ||
      (filters.sides && card.dataset.sides!==filters.sides));
    empty.hidden=cards.some(card=>!card.hidden);
  }

  function calculate(site) {
    if(!String(site.name||'').trim() || ['annual','tariff','solar','battery'].some(key=>site[key]===''||!Number.isFinite(Number(site[key]))||Number(site[key])<0) ||
      safeNumber(site.annual)<=0 || safeNumber(site.tariff)<=0 || safeNumber(site.solar)<=0 ||
      Number(site.annual)>1e10 || Number(site.tariff)>100 || Number(site.solar)>1e6 || Number(site.battery)>1e6) return null;
    const annual=Number(site.annual), tariff=Number(site.tariff), solar=Number(site.solar), battery=Number(site.battery);
    const generation=solar*Math.max(0,safeNumber(cfg.rule.yield,1100));
    const direct=Math.min(annual,generation*Math.min(1,Math.max(0,safeNumber(cfg.rule.coincidence,0.67))));
    const shifted=Math.min(annual-direct,Math.min(generation-direct,battery*Math.max(0,safeNumber(cfg.rule.cycles,230)))*
      Math.min(1,Math.max(0,safeNumber(cfg.rule.efficiency,0.87))));
    return { baseline:annual*tariff, solarCost:(annual-direct)*tariff, storageCost:(annual-direct-shifted)*tariff,
      generation, direct, shifted, solarCapex:solar*Math.max(0,safeNumber(cfg.rule.solarCapex,950)),
      storageCapex:battery*Math.max(0,safeNumber(cfg.rule.storageCapex,410)) };
  }
  function assumptions() {
    return node('p',t('Demo assumptions: annual yield','Демо-допущения: годовая выработка')+
      ' '+number(safeNumber(cfg.rule.yield,1100))+' '+t('kWh/kW','кВт⋅ч/кВт')+' · '+
      t('direct use','прямое потребление')+' '+number(safeNumber(cfg.rule.coincidence,0.67)*100)+'% · '+
      t('storage efficiency','КПД накопителя')+' '+number(safeNumber(cfg.rule.efficiency,0.87)*100)+'% · '+
      t('cycles/year','циклов/год')+' '+number(safeNumber(cfg.rule.cycles,230))+
      '. '+t('No export revenue, financing or demand charges.','Продажа энергии, финансирование и плата за мощность не учтены.'),{class:'bp-small'});
  }
  const siteResults = () => sites.map((site,index)=>({site,index,estimate:calculate(site)}));
  const scenarioNames = () => [t('Current baseline','Текущий вариант'),t('Solar only','Только генерация'),t('Solar + storage','Генерация + накопитель')];
  function renderCalculator() {
    const form=$('[data-bp-calculator]');
    if(!form) return;
    setValues(form,sites[active]);
    const selector=node('select',null,{name:'active-site','aria-label':t('Select site','Выбрать объект')});
    sites.forEach((site,i)=>{const option=node('option',site.name||t('Untitled site','Объект без названия'),{value:i}); option.selected=i===active;selector.append(option);});
    output('site-select')?.replaceChildren(selector);
    $('[data-bp-action="remove-site"]').disabled=sites.length===1;
    $('[data-bp-action="add-site"]').disabled=sites.length>=12;
  }
  function renderComparison() {
    const out=output('comparison');
    if(!out) return;
    const results=siteResults();
    const valid=results.filter(item=>item.estimate);
    const totals=valid.reduce((sum,item)=>[sum[0]+item.estimate.baseline,sum[1]+item.estimate.solarCost,sum[2]+item.estimate.storageCost,
      sum[3]+item.estimate.solarCapex,sum[4]+item.estimate.storageCapex],[0,0,0,0,0]);
    const names=scenarioNames();
    const visual=node('figure',null,{class:'bp-bars'});
    visual.append(node('figcaption',t('Annual electricity cost · demo','Годовые затраты на электроэнергию · демо')));
    for(let i=0;i<3;i++){
      const row=node('div',null,{class:'bp-bar'});
      const bar=node('span',null,{'aria-hidden':'true',style:'width:'+(totals[0]?Math.round(100*totals[i]/totals[0]):0)+'%'});
      row.append(node('strong',names[i]),bar,node('span',valid.length?money(totals[i]):'—'));visual.append(row);
    }
    const delta=Math.max(0,totals[0]-totals[['baseline','solar','storage'].indexOf(scenario)]);
    const spread=Math.min(1,Math.max(0,safeNumber(cfg.rule.spread,0.18)));
    out.replaceChildren(node('h2',t('Scenario results · demo','Результаты сценариев · демо')),
      node('p',t('Calculated sites','Рассчитано объектов')+' '+valid.length+'/'+results.length),
      visual,
      table([t('Site','Объект'),...names],results.map(({site,estimate})=>[
        site.name||t('Untitled site','Объект без названия'),
        ...(estimate?[estimate.baseline,estimate.solarCost,estimate.storageCost].map(money):
          [t('Needs inputs','Нужны данные'),'—','—']),
      ])),
      table([t('Site','Объект'),t('Generation, kWh/year','Выработка, кВт⋅ч/год'),t('Used directly, kWh/year','Прямое потребление, кВт⋅ч/год'),t('Via storage, kWh/year','Из накопителя, кВт⋅ч/год')],
        results.map(({site,estimate})=>[site.name||t('Untitled site','Объект без названия'),
          ...(estimate?[estimate.generation,estimate.direct,estimate.shifted].map(number):['—','—','—'])])));
    if(valid.length) out.append(node('p',t('Illustrative annual cost reduction range','Демонстрационный диапазон снижения годовых затрат')+
      ' · '+money(delta*(1-spread))+' – '+money(delta*(1+spread))),
      node('p',t('Illustrative investment: solar / solar + storage','Демонстрационные капзатраты: генерация / генерация + накопитель')+
        ' · '+money(totals[3])+' / '+money(totals[3]+totals[4])));
    if(valid.length<results.length) out.append(node('p',t('Complete the inputs or request an assessment with the information already entered.','Дополните исходные данные или запросите обследование с тем, что уже введено.'),{class:'bp-warning'}));
    out.append(assumptions());
  }
  function renderPortfolio() {
    const out=output('portfolio');
    if(!out) return;
    const controls=node('label',t('Rank by annual reduction','Ранжирование по годовому снижению затрат'));
    const selector=node('select',null,{name:'sort-sites'});
    for(const [key,label] of [['solar',scenarioNames()[1]],['storage',scenarioNames()[2]]]){
      const o=node('option',label,{value:key});o.selected=sort===key;selector.append(o);
    }
    controls.append(selector);
    const delta=row=>row.estimate?row.estimate.baseline-row.estimate[sort==='solar'?'solarCost':'storageCost']:-1;
    const rows=siteResults().sort((a,b)=>delta(b)-delta(a));
    out.replaceChildren(controls,table([t('Site','Объект'),t('Annual reduction · demo','Годовое снижение · демо'),t('Priority','Приоритет')],
      rows.map(row=>{
        const td=node('td');
        td.append(button(row.index===preferred?t('Selected','Выбран'):t('Select this site','Выбрать объект'),'prefer:'+row.index));
        return [row.site.name||t('Untitled site','Объект без названия'),row.estimate?money(delta(row)):t('Needs inputs','Нужны данные'),td];
      })));
  }
  function renderRequest() {
    const form=$('[data-bp-request]');
    if(!form)return;
    setValues(form,{...contact,scenario});
    const out=output('request-sites');
    if(out)out.replaceChildren(node('h2',t('Included in the assessment','Исходные данные для обследования')),
      node('p',t('Priority site','Приоритетный объект')+' · '+(sites[preferred]?.name||t('Untitled site','Объект без названия'))),
      table([t('Site','Объект'),t('Consumption, kWh','Потребление, кВт⋅ч'),t('Tariff, USD/kWh','Тариф, USD/кВт⋅ч'),
        t('Solar, kW','Генерация, кВт'),t('Storage, kWh','Накопитель, кВт⋅ч')],sites.map(site=>[site.name,
        ...['annual','tariff','solar','battery'].map(key=>site[key]===''?'—':number(safeNumber(site[key])))])));
  }
  const textStatus = value => cfg.rule[value] || [t('Received','Получена'),t('In review','На проверке'),t('Reviewed','Проверена')][['received','review','done'].indexOf(value)];
  const activeConfirmation = () => {
    const query=document.querySelector('[data-demo-search]')?.dataset.demoSearch;
    const wanted=new URLSearchParams(query?decodeURIComponent(query):location.search).get('id');
    return wanted ? history.find(entry=>entry.id===wanted) : history.at(-1);
  };
  function renderConfirmation() {
    const out=output('confirmation');
    if(!out)return;
    const record=activeConfirmation();
    if(!record) {out.replaceChildren(node('p',t('No request in this browser yet.','В этом браузере пока нет заявки.')));return;}
    const notification=node('details');
    notification.append(node('summary',t('Preview demo notification','Предпросмотр демо-уведомления')),
      node('p',t('Project','Проект')+' · '+record.label),
      ...(record.company?[node('p',t('Company','Компания')+' · '+record.company)]:[]),
      ...(record.email?[node('p',t('Recipient','Получатель')+' · '+record.email)]:[]),
      node('p',t('Status','Статус')+' · '+textStatus(record.status)));
    if(energy){
      const row=record.inputs.sites[record.inputs.preferred];
      if(row)notification.append(node('p',t('Priority site','Приоритетный объект')+' · '+row.name+' · '+t('Consumption','Потребление')+' '+number(safeNumber(row.annual))+' '+t('kWh','кВт⋅ч')));
    }
    if(record.sent){out.replaceChildren(node('p',record.id,{class:'bp-kicker'}),node('h2',t('Request sent','Заявка отправлена')),
      node('p',t('We will reply by email.','Мы ответим по электронной почте.')));return;}
    out.replaceChildren(node('p',record.id,{class:'bp-kicker'}),node('h2',textStatus(record.status)),
      node('p',t('Demonstration request saved in this browser. No messages were sent.','Демонстрационная заявка сохранена в этом браузере. Сообщения не отправлены.')),notification);
    if(record.status!=='done')out.append(button(t('Simulate next status','Сымитировать следующий статус'),'advance-status'));
  }
  function renderHistory() {
    const out=output('history');
    if(!out)return;
    out.replaceChildren();
    if(!history.length&&!summaries.length) out.append(node('p',t('No saved projects in this browser yet.','В этом браузере ещё нет сохранённых проектов.')));
    for(const record of [...history].reverse()) {
      const article=node('article',null,{class:'bp-record'});
      article.append(node('h2',record.label),node('p',record.id+' · '+textStatus(record.status)),
        node('a',t('Open status','Открыть статус'),{href:path('confirmation',{id:record.id})}),
        button(t(energy?'Reuse scenario':'Adapt to another show',energy?'Повторить сценарий':'Адаптировать для другой выставки'),'reuse:'+record.id));
      out.append(article);
    }
    for(const record of [...summaries].reverse()) {
      const article=node('article',null,{class:'bp-record'});
      article.append(node('h2',record.label),node('p',t('Saved scenario summary','Сохранённая сводка сценариев')),
        button(t('Reuse scenario','Повторить сценарий'),'reuse:'+record.id));
      out.append(article);
    }
  }
  const stamp=()=>window.crypto?.randomUUID?.() || Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,7);
  const inputs=()=>detached(energy?{sites,active,preferred,scenario}:{brief});
  function reuse(record) {
    if(energy){({sites,active,preferred,scenario}=detached(record.inputs));save();navigate('calculator');}
    else {brief={...detached(record.inputs.brief),event:'',venue:'',date:'',end:'',step:0};save();navigate('brief');}
  }
  const formData = form => Object.fromEntries(new FormData(form).entries());
  root.addEventListener('input',event=>{
    const el=event.target, form=el.form;
    if(el.matches('input[name="maxArea"]')||el.matches('select[name="sides"]')) {filters[el.name]=el.value;filterStands();save();return;}
    if(!form||el.type==='checkbox'||el.tagName==='SELECT')return;
    if(form.hasAttribute('data-bp-brief')) brief[el.name]=el.value;
    if(form.hasAttribute('data-bp-calculator')) {
      sites[active][el.name]=el.value;
      renderComparison();
    }
    if(form.hasAttribute('data-bp-request')) contact[el.name]=el.value;
    if(el.hasAttribute('aria-invalid')) el.removeAttribute('aria-invalid');
    save();
  });
  root.addEventListener('change',event=>{
    const el=event.target;
    if(el.name==='sort-sites'){sort=el.value;renderPortfolio();}
    if(el.name==='active-site'){active=integer(el.value,0,sites.length-1);renderCalculator();message('');}
    if(el.form?.matches('[data-bp-brief]')) {
      if(el.name==='option') brief.options=$$('[name="option"]:checked').map(field=>field.value);
      else brief[el.name]=el.value;
    }
    if(el.form?.matches('[data-bp-request]')&&el.name==='scenario'){scenario=el.value;}
    if(el.matches('select[name="sides"]')){filters.sides=el.value;filterStands();}
    save();
  });
  root.addEventListener('click',event=>{
    const control=event.target.closest('[data-bp-action]');
    if(!control) return;
    const [action,value]=control.dataset.bpAction.split(':');
    if(action==='reset-filters') {
      filters={};$('[name="maxArea"]').value='';$('[name="sides"]').value='';filterStands();
    } else if(action==='previous-step') {
      brief.step=Math.max(0,brief.step-1);message('');renderBrief(true);
    } else if(action==='add-site'&&sites.length<12) {
      active=sites.length;sites.push(defaultSite(t('Site ','Объект ')+(active+1),'','','',''));
      renderCalculator();renderComparison();$('[name="name"]')?.focus();
    } else if(action==='remove-site'&&sites.length>1) {
      sites.splice(active,1);
      preferred= preferred===active?0:preferred>active?preferred-1:preferred;
      active=Math.min(active,sites.length-1);renderCalculator();renderComparison();$('[name="name"]')?.focus();
    } else if(action==='prefer') {
      preferred=integer(value,0,sites.length-1);
      renderPortfolio();$('[data-bp-action="prefer:'+preferred+'"]')?.focus();
    } else if(action==='save-summary') {
      summaries=[...summaries,{id:stamp(),label:sites[preferred]?.name||t('Commercial energy portfolio','Портфель энергопроектов'),inputs:inputs()}].slice(-6);
      message(t('Summary saved in the workspace.','Сводка сохранена в кабинете.'));
    } else if(action==='reuse') {
      const record=[...history,...summaries].find(x=>x.id===value);
      if(record)reuse(record);
    } else if(action==='advance-status') {
      const record=activeConfirmation();
      if(record){record.status=record.status==='received'?'review':'done';renderConfirmation();const h=output('confirmation').querySelector('h2');h.tabIndex=-1;h.focus();}
    }
    save();
  });
  root.addEventListener('submit',event=>{
    const form=event.target;
    if(!form.matches('[data-bp-brief],[data-bp-calculator],[data-bp-quick],[data-bp-request]')) return;
    event.preventDefault();
    if(form.hasAttribute('data-bp-brief')){
      const errors=briefProblems(brief.step);
      if(errors.length){message(errors.join(' '));return;}
      if(brief.step===3){save();navigate('estimate');return;}
      brief.step+=1;save();message('');renderBrief(true);return;
    }
    if(form.hasAttribute('data-bp-calculator')){
      if(!calculate(sites[active])){message(t('Enter a positive annual consumption, tariff and solar capacity. Battery capacity may be zero.','Укажите положительные потребление, тариф и мощность генерации. Ёмкость накопителя может быть нулевой.'));return;}
      save();navigate('comparison');return;
    }
    const values=formData(form);
    if(form.hasAttribute('data-bp-quick')){
      const count=integer(values.count,1,12), annual=safeNumber(values.annual)/count;
      sites=Array.from({length:count},(_,i)=>defaultSite(t('Site ','Объект ')+(i+1),annual,Math.max(1,Math.round(annual/2550)),Math.max(1,Math.round(annual/2400))));
      active=preferred=0;scenario=values.scenario;save();navigate('calculator');return;
    }
    contact={company:String(values.company||'').trim(),contact:String(values.contact||'').trim(),
      email:String(values.email||'').trim(),notes:String(values.notes||'').slice(0,500)};
    save();
    if(!contact.company||!contact.contact||!contact.email||!form.elements.email.validity.valid){
      message(t('Enter your company, contact name and a valid work email.','Укажите компанию, контактное лицо и корректную рабочую почту.'));
      const missing=!contact.company?'company':!contact.contact?'contact':'email';
      form.elements[missing].setAttribute('aria-invalid','true');form.elements[missing].focus();return;
    }
    if(!energy&&briefProblems(3).length){message(briefProblems(3).join(' '));return;}
    if(form.elements.simulate?.checked){
      form.elements.simulate.checked=false;
      message(t('Demo submission failed. Your inputs are saved. Try again.','Демонстрационная отправка не удалась. Данные сохранены. Повторите попытку.'));return;
    }
    // Exported site: the request goes to the server first; the confirmation opens only after it answers.
    // Lead contract v1: flat, labelled fields the owner reads in /admin; the full inputs go to the hidden _raw field.
    const num=v=>new Intl.NumberFormat(cfg.locale).format(safeNumber(v));
    const project=energy?{
      scenario:scenarioNames()[['baseline','solar','storage'].indexOf(scenario)]||scenario,
      sites:sites.map(x=>x.name+' — '+num(x.annual)+' kWh/yr, '+t('solar ','генерация ')+num(x.solar)+' kWp, '+t('battery ','накопитель ')+num(x.battery)+' kWh, '+t('tariff ','тариф ')+x.tariff+' $/kWh').join('\n'),
      preferred:sites[preferred]?.name||'',
    }:(()=>{const quote=estimate();return {
      event:brief.event,venue:brief.venue,dates:[brief.date,brief.end].filter(Boolean).join(' – '),
      stand:(quote.stand?.title||brief.stand)+(brief.width&&brief.depth?' · '+brief.width+' × '+brief.depth+' m':''),
      options:[...quote.services.map(x=>x.title)].join(', '),estimate:money(quote.total),
    };})();
    const sending=window.siteLead?.(form,{name:contact.contact,company:contact.company,email:contact.email,notes:contact.notes,...project,_raw:JSON.stringify(inputs()).slice(0,20000)});
    if(sending){
      const button=form.querySelector('[type=submit]');
      if(button?.disabled)return;
      if(button)button.disabled=true;
      message(t('Sending…','Отправка…'));
      sending.then(()=>{if(button)button.disabled=false;finishRequest(true);}).catch(error=>{
        if(button)button.disabled=false;
        message(error.message==='off'
          ?t('This form is not connected yet. Please contact us by email or phone.','Форма пока не подключена. Свяжитесь с нами по почте или телефону.')
          :t('Could not send the request. Your inputs are saved. Please try again.','Не удалось отправить заявку. Данные сохранены. Попробуйте ещё раз.'));
      });
      return;
    }
    finishRequest();
  });
  function finishRequest(sent){
    const id=(energy?'GF-':'FS-')+stamp().slice(0,8).toUpperCase();
    history=[...history,{id,status:'received',label:energy?(sites[preferred]?.name||t('Commercial site','Коммерческий объект')):brief.event,
      ...contact,inputs:inputs(),...(sent?{sent:true}:{})}].slice(-12);
    contact={};
    save();navigate('confirmation',{id});
  }
  if($('.bp-filter')){
    $('[name="maxArea"]').value=filters.maxArea||'';
    $('[name="sides"]').value=filters.sides||'';
  }
  renderBrief();renderEstimate();filterStands();renderCalculator();renderComparison();renderPortfolio();renderRequest();renderConfirmation();renderHistory();
  save();
}

const runProjectTemplates = () => document.querySelectorAll('[data-b2b-project]').forEach(mountProject);
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',runProjectTemplates,{once:true});
else runProjectTemplates();
