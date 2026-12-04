export function runTrade() {
  for (const root of document.querySelectorAll('[data-trade]')) {
    if (root.dataset.ready) continue;
    root.dataset.ready = 'true';
    const one = key => root.querySelector('[data-mt-' + key + ']');
    const all = key => [...root.querySelectorAll('[data-mt-' + key + ']')];
    const t = (en,ru) => root.lang === 'ru' ? ru : en;
    const storage = {
      read(key) { try { return sessionStorage.getItem('mendeleev-demo-' + key); } catch { return null; } },
      write(key,value) { try { sessionStorage.setItem('mendeleev-demo-' + key,value); return true; } catch { return false; } },
    };
    const status = message => { one('status').textContent = message; };
    const download = (name,contents) => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([contents],{type:'text/csv;charset=utf-8'}));
      link.download = name;
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    };
    const csv = rows => rows.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\r\n');
    for (const button of all('export')) button.addEventListener('click',()=> {
      const table = root.querySelector('#'+button.dataset.mtExport);
      const rows = [...table.rows].map(row=>[...row.cells].map(cell=>cell.textContent.trim()));
      download(button.dataset.mtExport+'.csv',csv(rows));
      status(t('CSV prepared from illustrative data.','CSV подготовлен на демоданных.'));
    });
    const routeButtons = all('route');
    if (routeButtons.length) {
      const details = one('route-details');
      const anchor = one('use-route');
      let active = routeButtons.find(b=>b.dataset.mtRoute==='gulf-asia') || routeButtons[0];
      function select(button) {
        if (!button || button.hidden) return;
        active = button;
        for (const item of routeButtons) item.setAttribute('aria-pressed',String(item===active));
        for (const feature of all('feature')) feature.dataset.active = String(feature.dataset.mtFeature===active.dataset.mtRoute);
        for (const panel of all('detail')) panel.hidden = panel.dataset.mtDetail!==active.dataset.mtRoute;
        details.hidden = false;
        one('no-route').hidden = true;
        const base = anchor.getAttribute('href').split('?')[0];
        anchor.href = base+'?corridor='+encodeURIComponent(active.dataset.mtRoute);
      }
      function filter() {
        const visible = routeButtons.filter(button=>{
          button.hidden = ['region','risk','mode'].some(key=>one(key)?.value && one(key).value !== button.dataset[key]);
          return !button.hidden;
        });
        const shown = new Set(visible.map(button=>button.dataset.mtRoute));
        for (const feature of all('feature')) feature.toggleAttribute('hidden',!shown.has(feature.dataset.mtFeature));
        if (!visible.length) { details.hidden = true; one('no-route').hidden = false; }
        else select(visible.includes(active) ? active : visible[0]);
      }
      routeButtons.forEach(button=>button.addEventListener('click',()=>select(button)));
      all('feature').forEach(node=>{
        const choose = ()=>select(routeButtons.find(button=>button.dataset.mtRoute===node.dataset.mtFeature));
        node.addEventListener('click',choose);
        node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();choose();}});
      });
      anchor.addEventListener('click',()=>storage.write('corridor',active.dataset.mtRoute));
      ['region','risk','mode'].forEach(key=>one(key)?.addEventListener('change',filter));
      filter();
    }
    const upload = one('upload');
    if (upload) upload.addEventListener('change',()=>{
      const file = upload.files?.[0];
      if (!file) return;
      const label = one('upload-state');
      label.textContent=t('Selected locally: ','Выбран локально: ') + file.name;
      status(t('Demo only. The file was not uploaded or verified.','Демо. Файл не отправлен и не проверен.'));
    });
    const wizard = one('wizard');
    if (!wizard) continue;
    const panels = all('step');
    const fields = [...wizard.querySelectorAll('select,input')];
    const actions = one('next');
    const back = one('back');
    let step = 0;
    function values() { return Object.fromEntries(fields.map(field=>[field.name,field.value])); }
    function update() {
      panels.forEach((panel,index)=>panel.hidden=index!==step);
      all('step-indicator').forEach((item,index)=>{
        item.dataset.state=index<step?'ok':index===step?'active':'';
        if (index===step) item.setAttribute('aria-current','step'); else item.removeAttribute('aria-current');
      });
      back.disabled=step===0;
      actions.textContent=step===panels.length-1?t('Create demo draft','Создать демо-черновик'):t('Continue','Продолжить');
      const snapshot=values();
      all('summary').forEach(item=>{
        const field=fields.find(value=>value.name===item.dataset.mtSummary);
        item.textContent=(field?.selectedOptions?.[0]?.textContent || snapshot[item.dataset.mtSummary])||'—';
      });
    }
    function save() {
      const saved=storage.write('draft',JSON.stringify(values()));
      status(saved?t('Draft saved for this browser session. No funds moved.','Черновик сохранён в этом сеансе. Средства не переведены.'):
        t('Draft preview ready. Storage is unavailable in this view; no funds moved.','Черновик готов к просмотру. Хранилище недоступно, средства не переведены.'));
    }
    try {
      const previous=JSON.parse(storage.read('draft')||'{}');
      for(const field of fields) if(typeof previous[field.name]==='string') field.value=previous[field.name];
      const search = [...document.querySelectorAll('script[data-demo-search]')].map(node=>decodeURIComponent(node.dataset.demoSearch||'')).find(Boolean);
      const corridor=new URLSearchParams(search||location.search).get('corridor')||storage.read('corridor');
      const select=wizard.querySelector('select[name="corridor"]');
      if(corridor&&[...select.options].some(option=>option.value===corridor)) select.value=corridor;
    } catch { /* Saved demo state is optional. */ }
    back.addEventListener('click',()=>{step=Math.max(0,step-1);update();});
    one('save').addEventListener('click',save);
    wizard.addEventListener('input',update);
    actions.addEventListener('click',()=>{
      if([...panels[step].querySelectorAll('input,select')].some(field=>!field.reportValidity())) return;
      if(step===panels.length-1) { save(); return; }
      step++;
      update();
      panels[step].querySelector('h2')?.focus();
    });
    update();
  }
}
