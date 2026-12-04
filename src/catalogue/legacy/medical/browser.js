export function runMedical() {
  const boot = () => document.querySelectorAll('[data-medical-clinic]:not([data-clinic-ready])').forEach(init);
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();

  function init(root) {
    root.dataset.clinicReady = 'true';
    const $ = selector => root.querySelector(selector);
    const config = JSON.parse($('[data-clinic-config]').textContent);
    const dynamic = $('[data-clinic-php]');
    const groups = dynamic ? JSON.parse(dynamic.textContent || '{}') : config.groups;
    const t = (en,ru) => config.locale==='ru'?ru:en;
    const rows = kind => (groups[kind] || []).filter(row=>row.title && /^[a-z0-9_-]+$/.test(row.slug));
    const make = (tag,content,attrs={}) => {
      const node=document.createElement(tag);
      if (content) node.textContent=content;
      for (const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
      return node;
    };
    const query = name => {
      const marker=document.querySelector('[data-demo-search]')?.getAttribute('data-demo-search');
      try { return new URLSearchParams(marker?decodeURIComponent(marker):location.search).get(name) || ''; }
      catch { return ''; }
    };
    const record = (base,slug) => base+(base.includes('?')?'&':'?')+'record='+encodeURIComponent(slug);
    const slots = doctor => String(doctor?.slots || '').split(/\s+/).filter((time,index,all)=>
      /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(time) && all.indexOf(time)===index).slice(0,24);
    const appointmentPath = (doctor,time) => {
      const base = config.paths.appointment;
      const params = new URLSearchParams();
      if (doctor) params.set('doctor',doctor);
      if (time) params.set('time',time);
      return params.size?base+(base.includes('?')?'&':'?')+params:base;
    };

    const booking=$('[data-clinic-book]');
    if (booking) {
      const pick=$('[data-clinic-doctor]');
      const times=$('[data-clinic-times]');
      const go=booking.querySelector('a');
      const doctors=rows('doctors');
      let selected='';
      for (const doctor of doctors) pick.append(make('option',doctor.title,{value:doctor.slug}));
      if (doctors.length) pick.value=doctors[0].slug;
      function selectTime(time) {
        selected=time;
        for (const button of times.querySelectorAll('button')) button.setAttribute('aria-pressed',String(button.value===time));
        go.setAttribute('href',appointmentPath(pick.value,selected));
      }
      function updateTimes() {
        const options=slots(doctors.find(item=>item.slug===pick.value));
        times.replaceChildren(...options.map(time=>{
          const button=make('button',time,{type:'button',value:time});
          button.addEventListener('click',()=>selectTime(time));
          return button;
        }));
        if (!options.length) times.append(make('span',t('Agree a time with the clinic','Согласуйте время с клиникой')));
        selectTime('');
      }
      pick.addEventListener('change',updateTimes);
      updateTimes();
    }

    const popular=$('[data-clinic-popular]');
    if (popular) for (const item of rows('services').slice(0,3)) {
      const title=[item.title,item.price].filter(Boolean).join(' · ');
      popular.append(make('a',title,{href:record(config.paths.services,item.slug)}));
    }

    const form=$('[data-clinic-search]');
    if (form) {
      const input=$('[data-clinic-query]');
      const list=$('[data-clinic-results]');
      const status=$('[data-clinic-search-status]');
      const labels={doctors:t('Doctor','Врач'),services:t('Service','Услуга'),guide:t('Directory','Справочник')};
      const index=Object.keys(labels).flatMap(kind=>rows(kind).map(item=>({...item,kind})));
      const normalize = text => text.toLocaleLowerCase().replace(/ё/g,'е').trim();
      function show(all=false) {
        const words=normalize(input.value).split(/\s+/).filter(Boolean);
        const found=words.length?index.filter(item=>{
          const text=normalize([item.title,item.summary,item.category].filter(Boolean).join(' '));
          return words.every(word=>text.includes(word));
        }):Object.keys(labels).map(kind=>index.find(item=>item.kind===kind)).filter(Boolean);
        const displayed=all?found:found.slice(0,4);
        list.replaceChildren(...displayed.map(item=>{
          const li=make('li');
          const a=make('a','',{href:record(config.paths[item.kind],item.slug)});
          a.append(make('strong',labels[item.kind]),document.createTextNode(' · '+item.title));
          li.append(a);
          return li;
        }));
        if (!found.length) list.append(make('li',t('No results. Try another name or a shorter search.','Ничего не найдено. Попробуйте другое название или более короткий запрос.')));
        status.textContent=t('Search results shown: ','Показано результатов: ')+displayed.length;
      }
      input.addEventListener('input',()=>show());
      form.addEventListener('submit',event=>{event.preventDefault();show(true);list.querySelector('a')?.focus();});
      show();
    }

    const listing=$('[data-clinic-list]');
    if (listing) {
      const active=query('record');
      const priority = item => item.slug===active ? 2 : Number(item.category===active);
      const items=rows(config.view).sort((a,b)=>priority(b)-priority(a));
      if (!items.length) listing.append(make('p',t('Nothing has been published in this section yet.','В этом разделе пока ничего не опубликовано.')));
      for (const item of items) {
        const card=make('article','',{id:item.slug});
        if (priority(item)) card.classList.add('bd-clinic-active');
        const src=item.image?.src;
        if (src && /^(?:\/(?![\/\\])|https?:\/\/|data:image\/(?:png|webp|jpeg|gif);base64,)/i.test(src)) {
          card.append(make('img','',{src,alt:item.image.alt || '',loading:'lazy'}));
        }
        card.append(make('h2',item.title));
        if (item.summary) card.append(make('p',item.summary));
        if (item.price) card.append(make('strong',item.price));
        if (config.view==='doctors') card.append(make('a',t('Request an appointment','Записаться'),{class:'bd-clinic-button',href:appointmentPath(item.slug,'')}));
        if (config.view==='services') card.append(make('a',t('Find doctors','Посмотреть врачей'),{href:record(config.paths.doctors,item.slug)}));
        if (config.view==='guide' && item.category && /^[a-z0-9_-]+$/.test(item.category))
          card.append(make('a',t('Related service','Связанная услуга'),{href:record(config.paths.services,item.category)}));
        if (config.view==='licenses' && /^https?:\/\//i.test(item.url || ''))
          card.append(make('a',t('Verify document','Проверить документ'),{href:item.url}));
        listing.append(card);
      }
    }

    if (config.view==='appointment') {
      const doctor=rows('doctors').find(item=>item.slug===query('doctor'));
      const time=query('time');
      const field=document.querySelector('input[name="selection"]');
      if (doctor && field) {
        field.value=[doctor.title,slots(doctor).includes(time)?time:''].filter(Boolean).join(' · ');
        field.dispatchEvent(new Event('input',{bubbles:true}));
      }
    }
  }
}
