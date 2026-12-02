export function runAether() {
  if (document.documentElement.dataset.aetherReady) return;
  document.documentElement.dataset.aetherReady = 'true';

  function calculate(panel) {
    const get = selector => panel.querySelector(selector);
    const volume = get('[data-ae-range="volume"]');
    const lead = get('[data-ae-range="lead"]');
    const from = get('[data-ae-route="from"]');
    const to = get('[data-ae-route="to"]');
    const currency = new Intl.NumberFormat(panel.dataset.aeLocale, {style:'currency',currency:'USD',maximumFractionDigits:0});
    const express = Math.max(0,28-Number(lead.value));
    const portAdjustment = Number(from.value)+Number(to.value);
    const cost = currency.format(5400+Number(volume.value)*1350+portAdjustment+express*410);
    const days = Math.max(10,21+Math.round(portAdjustment/1400)-Math.floor(express/2))+' '+panel.dataset.aeDays;
    const amount = volume.value+' TEU';
    get('[data-ae-output="volume"]').textContent = amount;
    get('[data-ae-output="lead"]').textContent = lead.value+' '+panel.dataset.aeDays;
    get('[data-ae-cost]').textContent = cost;
    get('[data-ae-transit]').textContent = days;
    for(const input of [volume,lead]) {
      const fill = 100*(Number(input.value)-Number(input.min))/(Number(input.max)-Number(input.min));
      input.style.setProperty('--ae-fill',fill+'%');
    }
    const summary = [from.selectedOptions[0].text+' → '+to.selectedOptions[0].text,amount,cost,days].join(' · ');
    for(const button of panel.querySelectorAll('[data-ae-quote]')) {
      const href = button.getAttribute('href');
      if(!href.startsWith('/')||href.startsWith('//')) continue;
      const relative = new URL(href,'https://aether.invalid');
      if(relative.origin!=='https://aether.invalid'||!relative.pathname.replace(/\/$/,'').endsWith('/request')) continue;
      relative.searchParams.set('selection',summary);
      button.setAttribute('href',relative.pathname+relative.search+relative.hash);
    }
  }

  function updateSearch(dialog, header) {
    const input=dialog.querySelector('input');
    const list=dialog.querySelector('[data-ae-results]');
    const filter=input.value.trim().toLocaleLowerCase();
    list.replaceChildren();
    const links=[...header.querySelectorAll('nav a'),...document.querySelectorAll('.ae-actions a')];
    for(const original of links) {
      const title=original.textContent.trim();
      if(!title.toLocaleLowerCase().includes(filter)) continue;
      const row=document.createElement('li');
      const link=document.createElement('a');
      link.href=original.getAttribute('href');
      link.setAttribute('href',original.getAttribute('href'));
      link.textContent=title;
      row.append(link);
      list.append(row);
    }
    if(!list.children.length) {
      const empty=document.createElement('li');
      empty.textContent=document.documentElement.lang==='ru'?'Ничего не найдено':'No matches';
      list.append(empty);
    }
  }

  function showDialog(header, searching) {
    const dialog=header?.querySelector('dialog');
    if(!dialog) return;
    const russian=document.documentElement.lang==='ru';
    const search=dialog.querySelector('.ae-dialog-search');
    search.hidden=!searching;
    dialog.querySelector('[data-ae-person]').hidden=searching;
    dialog.querySelector('[data-ae-dialog-title]').textContent=searching
      ? (russian?'Поиск по платформе':'Search workspace') : (russian?'Профиль':'Profile');
    if(searching) updateSearch(dialog,header);
    if(!dialog.open) dialog.showModal();
    dialog.querySelector(searching?'input':'button').focus();
  }

  document.addEventListener('input', e=>{
    if(e.target.matches('[data-ae-range], [data-ae-route]')) {
      const panel=e.target.closest('[data-aether="hero"]');
      if(panel) calculate(panel);
    }
    if(e.target.matches('.ae-dialog-search input')) {
      const header=e.target.closest('[data-aether="header"]');
      if(header) updateSearch(e.target.closest('dialog'),header);
    }
  });
  document.addEventListener('click', e=>{
    const button=e.target.closest('button');
    if(!button) return;
    if(button.matches('[data-ae-search], [data-ae-profile]')) {
      showDialog(button.closest('[data-aether="header"]'),button.matches('[data-ae-search]'));
    } else if(button.matches('[data-ae-close]')) {
      button.closest('dialog')?.close();
    } else if(button.matches('[data-ae-role]')) {
      const panel=button.closest('[data-aether="hero"]');
      if(!panel) return;
      const role=Number(button.dataset.aeRole);
      const {lines,types}=JSON.parse(panel.dataset.aeRoles);
      for(const other of panel.querySelectorAll('[data-ae-role]')) other.setAttribute('aria-pressed',String(button===other));
      panel.querySelectorAll('[data-ae-event]').forEach((label,i)=>{label.textContent=lines[role][i];});
      panel.querySelectorAll('[data-ae-event-type]').forEach((label,i)=>{label.textContent=types[role][i];});
    }
  });
  document.addEventListener('keydown', e=>{
    if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&document.querySelector('.ae-header')) {
      e.preventDefault();
      showDialog(document.querySelector('.ae-header'),true);
    }
  });
  function initialise() {
    document.querySelectorAll('[data-aether="hero"]').forEach(calculate);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',initialise,{once:true});
  else initialise();
}
