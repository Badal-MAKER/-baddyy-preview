(() => {const run = (function runForgefield() {
  for (const root of document.querySelectorAll('[data-forgefield]:not([data-ready])')) {
    root.dataset.ready = 'true';
    // Язык сайта: <html lang> страницы (экспорт и демо-страницы задают его для каждой локали).
    const ru = String(root.closest('[lang]')?.lang || '').startsWith('ru');
    const t = (en, rus) => ru ? rus : en;
    const find = selector => root.querySelector(selector);
    const status = message => { find('[data-ff-status]').textContent = message; };
    // Exported site (lead contract v1): the request goes to /admin; the preview keeps the demo receipt.
    const live = root.hasAttribute('data-ff-live');
    const key = 'forgefield-demo-v1';
    let state = {};
    try { state = JSON.parse(root.dataset.exportState ?? sessionStorage.getItem(key)) || {}; } catch {}
    function save() {
      if (root.hasAttribute('data-export-state')) {
        root.dispatchEvent(new CustomEvent('forgefield-state',{detail:JSON.stringify(state)}));
        return true;
      }
      try { sessionStorage.setItem(key,JSON.stringify(state)); return true; }
      catch { status(t('Browser storage is unavailable. Download the current work before leaving this page.','Хранилище браузера недоступно. Скачайте текущую работу, прежде чем уйти со страницы.')); return false; }
    }
    const families = {
      pallet: ['FF-P24',t('Palletizer, guarded cell and pallet conveyor','Палетайзер, ограждённая ячейка и паллетный конвейер'),24,35,4,3.5],
      depallet: ['FF-D18',t('Depalletizer, guarded cell and discharge conveyor','Депалетайзер, ограждённая ячейка и отводящий конвейер'),18,30,4.5,3.5],
      pack: ['FF-C32',t('Case packer, infeed and guarded discharge','Упаковщик в короба, подача и ограждённый вывод'),32,18,3.5,3],
    };
    const units = ru
      ? {rate:'коробов/мин',length:'мм длина груза',width:'мм ширина груза',height:'мм высота груза',weight:'кг',palletLength:'мм длина паллеты',palletWidth:'мм ширина паллеты',floorLength:'м длина площадки',floorWidth:'м ширина площадки'}
      : {rate:'cases/min',length:'mm long',width:'mm wide',height:'mm high',weight:'kg',palletLength:'mm pallet length',palletWidth:'mm pallet width',floorLength:'m floor length',floorWidth:'m floor width'};
    function evaluate(draft = {}) {
      if (!Object.hasOwn(families,draft.family) || Object.keys(units).some(name=>!(Number(draft[name])>0 && Number.isFinite(Number(draft[name]))))) return null;
      const [model,components,rate,weight,floorLength,floorWidth] = families[draft.family];
      const limits = {rate,weight,length:800,width:600,height:550};
      const issues = Object.entries(limits).filter(([k,max])=>Number(draft[k])>max)
        .map(([k,max])=>t(draft[k]+' '+units[k]+(live?' exceeds the standard limit. Use ':' exceeds the demo limit. Use ')+max+' '+units[k]+' or less, or ask for a custom system.',
          draft[k]+' '+units[k]+(live?' — больше стандартного лимита. Укажите не более ':' — больше демо-лимита. Укажите не более ')+max+' '+units[k]+' или запросите индивидуальную систему.'));
      for(const [field,min] of Object.entries({floorLength,floorWidth,palletLength:800,palletWidth:600})) {
        if(Number(draft[field])<min) issues.push(t('Available '+draft[field]+' '+units[field]+'. Provide at least '+min+' '+units[field]+' or request a custom layout.',
          'Указано '+draft[field]+' '+units[field]+'. Нужно не менее '+min+' '+units[field]+', или запросите индивидуальную планировку.'));
      }
      for(const [field,max] of Object.entries({palletLength:1300,palletWidth:1200})) {
        if(Number(draft[field])>max) issues.push(t('Available '+draft[field]+' '+units[field]+'. Select '+max+' '+units[field]+' or less.',
          'Указано '+draft[field]+' '+units[field]+'. Выберите не более '+max+' '+units[field]+'.'));
      }
      if(Number(draft.length)>Number(draft.palletLength)||Number(draft.width)>Number(draft.palletWidth)) issues.push(t('The load overhangs the pallet. Increase pallet size within the limits or reduce the load footprint.','Груз выступает за паллету. Увеличьте паллету в допустимых пределах или уменьшите площадь груза.'));
      return {model,components,issues,rate,weight,floorLength,floorWidth};
    }
    const config = find('[data-ff-config]');
    const request = find('[data-ff-request]');
    const onSubmit = (form,handler) => {
      form.addEventListener('submit',event=>{
        event.preventDefault();
        handler();
      });
      // The single-file export sandboxes native form submission.
      form.querySelector('button[type=submit]').addEventListener('click',event=>{
        event.preventDefault();
        if(form.reportValidity()) handler();
      });
    };
    const readForm = form => Object.fromEntries(new FormData(form));
    const fill = (form,values) => {
      for(const [name,value] of Object.entries(values||{})) {
        const field = form.elements.namedItem(name);
        if(field && typeof value==='string') field.value=value;
      }
    };
    const pageLink = target => find('a[href][data-ff-'+target+']');
    const go = target => pageLink(target)?.click();
    for (const anchor of root.querySelectorAll('[data-ff-family],[data-ff-service],[data-ff-consult]')) {
      anchor.addEventListener('click',()=>{
        if(anchor.dataset.ffFamily && state.draft?.family!==anchor.dataset.ffFamily) {
          state.draft={...state.draft,family:anchor.dataset.ffFamily};
          delete state.approved;
        }
        if(anchor.dataset.ffService) state.service=anchor.dataset.ffService;
        if(anchor.hasAttribute('data-ff-consult')) state.consult=true;
        save();
      });
    }
    if(config) {
      fill(config,state.draft);
      const changed = () => {
        state.draft=readForm(config);
        delete state.approved;
        find('[data-ff-conflict]').hidden=true;
        save();
      };
      config.addEventListener('input',changed);
      onSubmit(config,()=>{
        changed();
        const result=evaluate(state.draft);
        if(!result) {status(t('Enter a positive value in each field.','Введите положительное значение в каждое поле.'));return;}
        if(result.issues.length) {
          find('[data-ff-reasons]').replaceChildren(...result.issues.map(message=>{
            const item=document.createElement('li');
            item.textContent=message;
            return item;
          }));
          find('[data-ff-conflict]').hidden=false;
          return;
        }
        state.approved=state.draft;
        state.consult=false;
        if(save()) go('result');
      });
    }
    const current = JSON.stringify(state.approved)===JSON.stringify(state.draft) ? evaluate(state.approved) : null;
    const approved = current && !current.issues.length ? current : null;
    const specText = approved ? [(live?t('PRELIMINARY SPECIFICATION','ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ'):t('DEMO · PRELIMINARY SPECIFICATION','ДЕМО · ПРЕДВАРИТЕЛЬНАЯ СПЕЦИФИКАЦИЯ')),approved.model,approved.components,
      t('Illustrative limits: '+approved.rate+' cases/min; '+approved.weight+' kg; footprint from '+approved.floorLength+' × '+approved.floorWidth+' m.',
        'Ориентировочные пределы: '+approved.rate+' коробов/мин; '+approved.weight+' кг; площадь от '+approved.floorLength+' × '+approved.floorWidth+' м.'),
      t('Load limit: 800 × 600 × 550 mm. Pallet range: 800 × 600 to 1300 × 1200 mm.','Предел груза: 800 × 600 × 550 мм. Паллеты: от 800 × 600 до 1300 × 1200 мм.'),
      t('Project inputs:','Исходные данные проекта:'),...Object.entries(units).map(([name,unit])=>state.approved[name]+' '+unit)].join('\n') : t('No current compatible specification. Check the configuration first.','Нет актуальной подходящей спецификации. Сначала проверьте конфигурацию.');
    if(find('[data-ff-spec]')) find('[data-ff-spec]').textContent=state.consult && request ? (live?t('Engineering consultation · current inputs attached to the request.','Инженерная консультация · текущие параметры приложены к заявке.'):t('Engineering consultation · current inputs attached to the demo request.','Инженерная консультация · текущие параметры приложены к демо-заявке.')) : specText;
    if(find('[data-ff-receipt]')) find('[data-ff-receipt]').textContent=state.receipt ? (state.receipt.sent?t('Request sent. We will reply by email.','Заявка отправлена. Ответим по электронной почте.'):t('Reference ','Номер ')+state.receipt.id)+'\n'+state.receipt.summary : (live?t('No request sent from this browser yet.','Из этого браузера заявок пока не было.'):t('No demo receipt yet. Submit a demo request first.','Демо-квитанции пока нет. Сначала отправьте демо-заявку.'));
    if(request) {
      fill(request,state.contact);
      if(state.service && !request.elements.notes.value) request.elements.notes.value=t('Service: ','Сервис: ')+state.service;
      const remember = () => {
        // Service fields of the lead contract (_csrf, _ts, website) are never stored or refilled.
        const {simulateFailure,website,_csrf,_ts,...contact}=readForm(request);
        state.contact=contact;
        return save();
      };
      find('[data-ff-enquiry]').addEventListener('click',()=>{
        state.consult=true;
        if(save()) status(t('Engineering enquiry selected. Current inputs will be attached.','Выбран инженерный запрос. Текущие параметры будут приложены.'));
      });
      request.addEventListener('input',remember);
      let sending=false;
      onSubmit(request,()=>{
        remember();
        if(sending) return;
        if(!live && request.elements.simulateFailure.checked) {
          find('[data-ff-error]').hidden=false;
          return;
        }
        find('[data-ff-error]').hidden=true;
        if(!approved && !state.consult && !state.service) {
          status(t('Check a compatible configuration or use Ask an engineer for a custom project.','Проверьте подходящую конфигурацию или нажмите «Спросить инженера» для индивидуального проекта.'));
          return;
        }
        const receipt={id:'FF-'+Date.now().toString(36).toUpperCase(),summary:approved ? specText : t('Engineering enquiry','Инженерный запрос'),inputs:state.draft||{},contact:state.contact,checklist:state.checks||{}};
        const finish=()=>{
          state.receipt=receipt;
          if(save()) {
            pageLink('confirm').hidden=false;
            go('confirm');
          }
        };
        if(!live || typeof window.baddyyLead!=='function') { finish(); return; }
        // Flat labelled fields for /admin, CSV and notifications; the raw state goes to _raw.
        const draft=approved ? state.approved : (state.draft||{});
        const checklist=[t('Floor and anchoring','Пол и анкерное крепление'),t('Load samples and SKU list','Образцы грузов и список SKU'),t('Power and compressed air','Электропитание и сжатый воздух'),t('Conveyor and controls handoff','Стыковка с конвейером и системой управления'),t('Operator access and guarding','Доступ оператора и ограждения'),t('Service clearance','Зоны для обслуживания')]
          .filter((label,index)=>state.checks?.[index]).join('; ');
        const familyName={pallet:t('Palletizing','Палетирование'),depallet:t('Depalletizing','Депалетирование'),pack:t('Case packing','Упаковка в короба')};
        const button=request.querySelector('button[type=submit]');
        sending=true;button.disabled=true;
        window.baddyyLead(request,{company:state.contact.company||'',name:state.contact.contact||'',email:state.contact.email||'',notes:state.contact.notes||'',
          request_type:approved ? t('Configured cell','Подобранная ячейка') : state.service ? t('Service: ','Сервис: ')+state.service : t('Engineering consultation','Инженерная консультация'),
          family:familyName[draft.family]||'',model:approved ? approved.model : '',rate:draft.rate||'',load_length:draft.length||'',load_width:draft.width||'',load_height:draft.height||'',
          load_weight:draft.weight||'',pallet_length:draft.palletLength||'',pallet_width:draft.palletWidth||'',floor_length:draft.floorLength||'',floor_width:draft.floorWidth||'',checklist,
          _raw:JSON.stringify({reference:receipt.id,draft:state.draft||{},approved:Boolean(approved),service:state.service||'',consult:Boolean(state.consult),checks:state.checks||{}})})
          .then(()=>{receipt.sent=true;finish();},()=>{find('[data-ff-error]').hidden=false;})
          .then(()=>{sending=false;button.disabled=false;});
      });
    }
    for(const check of root.querySelectorAll('[data-ff-check]')) {
      check.checked=Boolean(state.checks?.[check.dataset.ffCheck]);
      check.addEventListener('change',()=>{
        state.checks={...state.checks,[check.dataset.ffCheck]:check.checked};
        save();
      });
    }
    const download = (name,data,type) => {
      const url=URL.createObjectURL(new Blob([data],{type}));
      const anchor=document.createElement('a');
      anchor.href=url;
      anchor.download=name;
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    };
    for(const button of root.querySelectorAll('[data-ff-action]')) button.addEventListener('click',()=>{
      switch(button.dataset.ffAction) {
        case 'spec':
          if(approved) download('forgefield-specification.txt',specText,'text/plain');
          else status(t('Check a compatible configuration before downloading a specification.','Проверьте подходящую конфигурацию, прежде чем скачивать спецификацию.'));
          break;
        case 'layout': {
          const drawing=find('svg').cloneNode(true);
          drawing.setAttribute('xmlns','http://www.w3.org/2000/svg');
          download('forgefield-demo-layout.svg',drawing.outerHTML,'image/svg+xml');
          break;
        }
        case 'requirements':
          if(save()) status(t('Checklist saved for this session.','Чек-лист сохранён в текущей сессии.'));
          break;
        case 'draft':
          if(save()) status(t('Request draft saved for this session.','Черновик заявки сохранён в текущей сессии.'));
          break;
      }
    });
  }
});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();