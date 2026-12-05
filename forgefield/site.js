(() => {const run = (function runForgefield() {
  for (const root of document.querySelectorAll('[data-forgefield]:not([data-ready])')) {
    root.dataset.ready = 'true';
    const find = selector => root.querySelector(selector);
    const status = message => { find('[data-ff-status]').textContent = message; };
    const key = 'forgefield-demo-v1';
    let state = {};
    try { state = JSON.parse(root.dataset.exportState ?? sessionStorage.getItem(key)) || {}; } catch {}
    function save() {
      if (root.hasAttribute('data-export-state')) {
        root.dispatchEvent(new CustomEvent('forgefield-state',{detail:JSON.stringify(state)}));
        return true;
      }
      try { sessionStorage.setItem(key,JSON.stringify(state)); return true; }
      catch { status('Browser storage is unavailable. Download the current work before leaving this page.'); return false; }
    }
    const families = {
      pallet: ['FF-P24','Palletizer, guarded cell and pallet conveyor',24,35,4,3.5],
      depallet: ['FF-D18','Depalletizer, guarded cell and discharge conveyor',18,30,4.5,3.5],
      pack: ['FF-C32','Case packer, infeed and guarded discharge',32,18,3.5,3],
    };
    const units = {rate:'cases/min',length:'mm long',width:'mm wide',height:'mm high',weight:'kg',palletLength:'mm pallet length',palletWidth:'mm pallet width',floorLength:'m floor length',floorWidth:'m floor width'};
    function evaluate(draft = {}) {
      if (!Object.hasOwn(families,draft.family) || Object.keys(units).some(name=>!(Number(draft[name])>0 && Number.isFinite(Number(draft[name]))))) return null;
      const [model,components,rate,weight,floorLength,floorWidth] = families[draft.family];
      const limits = {rate,weight,length:800,width:600,height:550};
      const issues = Object.entries(limits).filter(([k,max])=>Number(draft[k])>max)
        .map(([k,max])=>draft[k]+' '+units[k]+' exceeds the demo limit. Use '+max+' '+units[k]+' or less, or ask for a custom system.');
      for(const [field,min] of Object.entries({floorLength,floorWidth,palletLength:800,palletWidth:600})) {
        if(Number(draft[field])<min) issues.push('Available '+draft[field]+' '+units[field]+'. Provide at least '+min+' '+units[field]+' or request a custom layout.');
      }
      for(const [field,max] of Object.entries({palletLength:1300,palletWidth:1200})) {
        if(Number(draft[field])>max) issues.push('Available '+draft[field]+' '+units[field]+'. Select '+max+' '+units[field]+' or less.');
      }
      if(Number(draft.length)>Number(draft.palletLength)||Number(draft.width)>Number(draft.palletWidth)) issues.push('The load overhangs the pallet. Increase pallet size within the limits or reduce the load footprint.');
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
        if(!result) {status('Enter a positive value in each field.');return;}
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
    const specText = approved ? ['DEMO · PRELIMINARY SPECIFICATION',approved.model,approved.components,
      'Illustrative limits: '+approved.rate+' cases/min; '+approved.weight+' kg; footprint from '+approved.floorLength+' × '+approved.floorWidth+' m.',
      'Load limit: 800 × 600 × 550 mm. Pallet range: 800 × 600 to 1300 × 1200 mm.',
      'Project inputs:',...Object.entries(units).map(([name,unit])=>state.approved[name]+' '+unit)].join('\n') : 'No current compatible specification. Check the configuration first.';
    if(find('[data-ff-spec]')) find('[data-ff-spec]').textContent=state.consult && request ? 'Engineering consultation · current inputs attached to the demo request.' : specText;
    if(find('[data-ff-receipt]')) find('[data-ff-receipt]').textContent=state.receipt ? 'Reference '+state.receipt.id+'\n'+state.receipt.summary : 'No demo receipt yet. Submit a demo request first.';
    if(request) {
      fill(request,state.contact);
      if(state.service && !request.elements.notes.value) request.elements.notes.value='Service: '+state.service;
      const remember = () => {
        const {simulateFailure,...contact}=readForm(request);
        state.contact=contact;
        return save();
      };
      find('[data-ff-enquiry]').addEventListener('click',()=>{
        state.consult=true;
        if(save()) status('Engineering enquiry selected. Current inputs will be attached.');
      });
      request.addEventListener('input',remember);
      onSubmit(request,()=>{
        remember();
        if(request.elements.simulateFailure.checked) {
          find('[data-ff-error]').hidden=false;
          return;
        }
        find('[data-ff-error]').hidden=true;
        if(!approved && !state.consult && !state.service) {
          status('Check a compatible configuration or use Ask an engineer for a custom project.');
          return;
        }
        state.receipt={id:'FF-'+Date.now().toString(36).toUpperCase(),summary:approved ? specText : 'Engineering enquiry',inputs:state.draft||{},contact:state.contact,checklist:state.checks||{}};
        if(save()) {
          pageLink('confirm').hidden=false;
          go('confirm');
        }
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
          else status('Check a compatible configuration before downloading a specification.');
          break;
        case 'layout': {
          const drawing=find('svg').cloneNode(true);
          drawing.setAttribute('xmlns','http://www.w3.org/2000/svg');
          download('forgefield-demo-layout.svg',drawing.outerHTML,'image/svg+xml');
          break;
        }
        case 'requirements':
          if(save()) status('Checklist saved for this session.');
          break;
        case 'draft':
          if(save()) status('Request draft saved for this session.');
          break;
      }
    });
  }
});if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run,{once:true});else run();})();