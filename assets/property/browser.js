export function runProperty() {
  const boot=()=>document.querySelectorAll('[data-re]:not([data-re-ready])').forEach(init);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();

  function init(root) {
    root.dataset.reReady='true';
    const mount=root.querySelector('[data-re-tool]');
    if(!mount)return;
    const cfg=JSON.parse(root.querySelector('[data-re-config]').textContent);
    const groups=JSON.parse(root.querySelector('[data-re-php]')?.textContent || JSON.stringify(cfg.groups));
    const list=(groups.listings || []).filter(row=>row.title&&/^[a-z0-9-]+$/.test(row.slug));
    const t=(en,ru)=>cfg.locale==='ru'?ru:en;
    const mode=cfg.mode;
    const locale=cfg.locale==='ru'?'ru-RU':'en-GB';
    const rub=new Intl.NumberFormat(locale,{style:'currency',currency:'RUB',maximumFractionDigits:0});
    const count=new Intl.NumberFormat(locale,{maximumFractionDigits:1});
    const figure=v=>Math.max(0,Number(v)||0);
    const price=unit=>figure(unit.price)?rub.format(unit.price)+(unit.deal==='rent'?t(' / mo.',' / мес.'):''):t('On request','По запросу');
    const area=unit=>count.format(figure(unit.area))+' '+t('m²','м²');
    const textStatus={listed:t('For sale','Доступен'),reserved:t('Reserved','Забронирован'),sold:t('Sold','Продан')};
    const btnClass='bd-re-cta';
    const demo=t('Demo content','Демоданные');
    const node=(tag,attrs,...children)=>{
      const el=document.createElement(tag);
      for(const [key,value] of Object.entries(attrs || {}))if(value!=null)el.setAttribute(key,String(value));
      el.append(...children.flat().filter(value=>value!==null&&value!==undefined&&value!==false).map(value=>
        value instanceof Node?value:document.createTextNode(String(value))));
      return el;
    };
    const query=(()=>{
      const marker=document.querySelector('[data-demo-search]')?.getAttribute('data-demo-search');
      try{return new URLSearchParams(marker?decodeURIComponent(marker):location.search);}catch{return new URLSearchParams();}
    })();
    const withQuery=(base,values)=>{
      const params=new URLSearchParams(Object.entries(values).filter(([,value])=>value!==''&&value!=null));
      return params.size?base+(base.includes('?')?'&':'?')+params:base;
    };
    const anchor=(label,href,cls)=>node('a',{href,class:cls},label);
    const button=(label,action,pressed)=>{
      const element=node('button',{type:'button','aria-pressed':pressed==null?null:String(pressed)},label);
      element.addEventListener('click',action);
      return element;
    };
    const option=(value,label)=>node('option',{value},label);
    const choice=(label,entries,value)=>{
      const select=node('select',{'aria-label':label},entries.map(([key,text])=>option(key,text)));
      select.value=entries.some(entry=>entry[0]===value)?value:entries[0][0];
      return [node('label',null,node('span',null,label),select),select];
    };
    const numeric=(label,value,max,step='1',min='0')=>{
      const input=node('input',{type:'number',min,max,step,value,inputmode:'decimal','aria-label':label});
      return [node('label',null,node('span',null,label),input),input];
    };
    const image=source=>source?.src && /^(?:\/(?![\/\\])|https?:\/\/|data:image\/(?:png|webp|jpeg|gif);base64,)/i.test(source.src)
      ? node('img',{src:source.src,alt:source.alt || '',loading:'lazy',decoding:'async'}):null;
    const validURL=value=>/^https?:\/\//i.test(value||'');
    const request=(label,task,unit)=>anchor(label,withQuery(cfg.paths.request,{task,lot:unit?.slug}),btnClass);
    const detail=unit=>cfg.items[unit.slug]||withQuery(cfg.paths.object,{lot:unit.slug});
    const saved=()=>{
      try{const data=JSON.parse(localStorage.getItem(cfg.saveKey)||'[]');return Array.isArray(data)?data.filter(id=>typeof id==='string'):[];}
      catch{return [];}
    };
    let fallbackSaved=saved();
    const save=unit=>{
      const current=fallbackSaved;
      fallbackSaved=current.includes(unit.slug)?current.filter(id=>id!==unit.slug):[...current,unit.slug];
      try{localStorage.setItem(cfg.saveKey,JSON.stringify(fallbackSaved));}catch{/* Preview may block storage. */}
      return fallbackSaved.includes(unit.slug);
    };
    const hasFeeBadge=unit=>unit.noFee===true || String(unit.noFee)==='1';
    const card=(unit,onSave)=>{
      const keep=button(t('Save','В избранное'),event=>{
        event.currentTarget.setAttribute('aria-pressed',String(save(unit)));
        onSave?.();
      },fallbackSaved.includes(unit.slug));
      const badges=node('div',{class:'bd-re-badges'},
        unit.verifiedAt && unit.verification?node('abbr',{title:unit.verifiedAt+' · '+unit.verification},t('Verified · Demo','Проверено · Демо')):null,
        hasFeeBadge(unit)?node('span',null,t('No fee · Demo','Без комиссии · Демо')):null);
      const stats=unit.price>0&&unit.area>0&&unit.deal!=='rent'?rub.format(unit.price/unit.area)+'/'+t('m²','м²'):area(unit);
      return node('article',{class:'bd-re-card','data-re-lot':unit.slug},
        anchor(image(unit.photo)||unit.title,detail(unit),'bd-re-card-art'),
        node('div',{class:'bd-re-card-body'},badges,node('h3',null,anchor(unit.title,detail(unit))),
          node('p',null,[unit.district,area(unit),textStatus[unit.status]].filter(Boolean).join(' · ')),
          node('div',{class:'bd-re-card-price'},node('strong',null,price(unit)),node('small',null,stats)),
          node('div',{class:'bd-re-actions'},keep,unit.price>0&&unit.deal!=='rent'
            ? anchor(t('Estimate payment','Рассчитать платёж'),withQuery(cfg.paths.purchase,{lot:unit.slug})):null)));
    };
    const empty=node('p',{class:'bd-re-empty'},t('No matching properties. Try a different filter.','Нет подходящих объектов. Измените фильтры.'));
    const completion=unit=>[unit?.quarter?.replace(/^Q([1-4])$/,'$1 '+t('quarter','кв.')),unit?.year].filter(Boolean).join(' ');
    const map=(rows,onPick)=>{
      const surface=node('div',{class:'bd-re-map',role:'group','aria-label':t('Illustrative plan','Демонстрационная схема')},
        node('span',{class:'bd-re-map-caption'},t('Illustrative plan','Демонстрационная схема')));
      for(const unit of rows){
        const label=unit.price>0&&!['terrain','varenne'].includes(mode)?price(unit):unit.district;
        const pin=onPick?button(label,()=>onPick(unit)):node('span',null,label);
        pin.className='bd-re-pin';
        pin.style.setProperty('--x',Math.min(84,Math.max(16,figure(unit.positionX)))+'%');
        pin.style.setProperty('--y',Math.min(85,Math.max(15,figure(unit.positionY)))+'%');
        surface.append(pin);
      }
      return surface;
    };

    function catalogue() {
      const translatedDeals={sale:t('Buy','Купить'),rent:t('Rent','Снять'),new:t('New homes','Новостройки')};
      const dealSet=mode==='metrica'?['sale','rent','new']:['all'];
      let deal=dealSet.includes(query.get('deal'))?query.get('deal'):dealSet[0];
      const zones=[...new Map(list.map(unit=>[unit.group,unit.district])).entries()];
      const [zoneLabel,zone]=choice(t('District or building','Район или корпус'),[['',t('Any district or building','Все районы и корпуса')],...zones],query.get('group'));
      const [budgetLabel,budget]=numeric(t('Budget, RUB','Бюджет, ₽'),figure(query.get('budget'))||'','10000000000');
      const [roomLabel,rooms]=choice(t('Rooms','Комнаты'),[['',t('Any number','Любое количество')],...['1','2','3','4','5'].map(n=>[n,n])],query.get('rooms'));
      const [floorLabel,floor]=numeric(t('Floor','Этаж'),figure(query.get('floor'))||'','300');
      const [sortLabel,sort]=choice(t('Sort by','Сортировка'),[
        ['default',t('Recommended','Рекомендуемые')],['price',t('Lowest price','Сначала дешевле')],
        ['area',t('Largest area','Сначала больше площадь')],['year',t('Completion date','По сроку сдачи')],
      ],query.get('sort'));
      const bar=node('div',{class:'bd-re-switch'});
      const controls=node('form',{class:'bd-re-filters'},zoneLabel,budgetLabel,roomLabel,mode==='terrain'?floorLabel:null,
        node('button',{class:btnClass,type:'submit'},t('Find','Найти')));
      const status=node('p',{role:'status'});
      const views=node('div',{class:'bd-re-switch'});
      const toolBar=node('div',{class:'bd-re-results-bar'},status,sortLabel,views);
      const body=node('div',{class:'bd-re-results'});
      const keys=mode==='metrica'?['list','map']:['list','plan'];
      let selectedView=keys.includes(query.get('view'))?query.get('view'):keys[0];
      const read=()=>list.filter(unit=>(deal==='all'||unit.deal===deal)&&(!zone.value||unit.group===zone.value)&&
        (!figure(budget.value)||(unit.price>0&&unit.price<=figure(budget.value)))&&(!rooms.value||Number(unit.rooms)===Number(rooms.value))&&
        (mode!=='terrain'||!floor.value||Number(unit.floor)===Number(floor.value)));
      function draw() {
        const rows=read();
        if(sort.value==='price')rows.sort((a,b)=>(figure(a.price)||Infinity)-(figure(b.price)||Infinity));
        if(sort.value==='area')rows.sort((a,b)=>figure(b.area)-figure(a.area));
        if(sort.value==='year')rows.sort((a,b)=>figure(a.year)-figure(b.year)||String(a.quarter||'').localeCompare(String(b.quarter||'')));
        status.textContent=t('Properties found: ','Найдено объектов: ')+rows.length+' · '+demo;
        views.replaceChildren(...keys.map(key=>button(key==='list'?t('List','Список'):key==='map'?t('Map','На карте'):t('Site plan','Генплан'),()=>{
          selectedView=key;draw();views.querySelector('[aria-pressed="true"]')?.focus();
        },key===selectedView)));
        const main=node('div',{class:'bd-re-card-grid'},rows.map(unit=>card(unit)));
        const side=map(rows,unit=>{
          const match=Array.from(main.querySelectorAll('article')).find(el=>el.dataset.reLot===unit.slug);
          match?.scrollIntoView({block:'nearest'}); match?.querySelector('h3 a')?.focus();
        });
        body.classList.toggle('bd-re-two',mode==='metrica'||selectedView!=='list');
        body.classList.toggle('bd-re-map-first',selectedView!=='list');
        body.replaceChildren(...(rows.length?[main,mode==='metrica'||selectedView!=='list'?side:null].filter(Boolean):[empty]));
        const url=withQuery(cfg.paths.catalog,{deal:deal==='all'?'':deal,group:zone.value,budget:budget.value,rooms:rooms.value,floor:floor.value,
          sort:sort.value==='default'?'':sort.value,view:selectedView});
        share.href=url;
      }
      const share=anchor(t('Open this search in the catalogue','Открыть этот поиск в каталоге'),cfg.paths.catalog);
      const deals=()=>bar.replaceChildren(...dealSet.filter(key=>key!=='all').map(key=>button(translatedDeals[key],()=>{
        deal=key;deals();bar.querySelector('[aria-pressed="true"]')?.focus();draw();
      },key===deal)));
      deals();
      controls.addEventListener('submit',event=>{event.preventDefault();draw();});
      sort.addEventListener('change',draw);
      draw();
      return node('div',null,bar,controls,toolBar,body,share);
    }

    function mortgage(unit) {
      const [priceLabel,priceInput]=numeric(t('Property price, RUB','Цена, ₽'),figure(unit?.price)||14560000,'10000000000','1','1');
      const [downLabel,down]=numeric(t('Down payment, %','Первый взнос, %'),'20','100','0.1');
      const [termLabel,term]=numeric(t('Term, years','Срок, лет'),'20','50','1','1');
      const [rateLabel,rate]=numeric(t('Annual rate, %','Годовая ставка, %'),'12','100','0.1');
      const [extrasLabel,extras]=numeric(t('Other monthly costs, RUB','Другие расходы в месяц, ₽'),'0','10000000');
      const out=node('output',{'data-re-payment':'',role:'status'});
      const form=node('form',{class:'bd-re-calculator'},priceLabel,downLabel,termLabel,rateLabel,extrasLabel,out,
        node('small',null,t('Example terms. Taxes, insurance and fees are included only if entered as additional costs.',
          'Пример условий. Налоги, страховка и сборы учитываются, если внесены в дополнительные расходы.')));
      function calculate(){
        if(!form.checkValidity()||![priceInput,down,term,rate,extras].every(input=>input.value!=='')){
          out.textContent=t('Check the amounts, rate and term.','Проверьте суммы, ставку и срок.');return;
        }
        const loan=Number(priceInput.value)*(1-Number(down.value)/100);
        const monthly=Number(rate.value)/1200;
        const periods=Number(term.value)*12;
        const loanPayment=monthly===0?loan/periods:loan*monthly/(-Math.expm1(-periods*Math.log1p(monthly)));
        const total=loanPayment+Number(extras.value);
        out.textContent=t('Estimated payment: ','Примерный платёж: ')+rub.format(total)+t(' per month',' в месяц');
      }
      form.addEventListener('input',calculate);
      form.addEventListener('submit',event=>{event.preventDefault();calculate();});
      calculate();
      return form;
    }

    function yieldCalculator(unit) {
      const [costLabel,cost]=numeric(t('Investment, RUB','Вложения, ₽'),figure(unit?.price)||22000000,'10000000000','1','1');
      const [presetLabel,preset]=choice(t('Scenario','Сценарий'),[['base',t('Base','Базовый')],['pessimistic',t('Conservative','Консервативный')],['optimistic',t('Optimistic','Оптимистичный')]],'base');
      const [rentLabel,rent]=numeric(t('Annual rent, RUB','Годовая аренда, ₽'),'1144000','100000000');
      const [vacancyLabel,vacancy]=numeric(t('Vacancy, %','Простой, %'),'0','100','0.1');
      const [expenseLabel,expense]=numeric(t('Annual costs, RUB','Годовые расходы, ₽'),'286000','100000000');
      const result=node('output',{'data-re-yield':'',role:'status'});
      const form=node('form',{class:'bd-re-calculator'},presetLabel,costLabel,rentLabel,vacancyLabel,expenseLabel,result,
        node('small',null,t('Illustrative annual yield before taxes and financing.','Пример годовой доходности до налогов и финансирования.')));
      function calculate(){
        if(!form.checkValidity()||![cost,rent,vacancy,expense].every(input=>input.value!=='')){
          result.textContent=t('Check the assumptions.','Проверьте параметры.');return;
        }
        const investment=Number(cost.value);
        const gross=Number(rent.value)*(1-Number(vacancy.value)/100);
        const net=gross-Number(expense.value);
        const pct=new Intl.NumberFormat(locale,{style:'percent',maximumFractionDigits:1,minimumFractionDigits:1});
        result.textContent=t('Net yield ','Чистая доходность ')+pct.format(net/investment)+' · '+t('gross ','валовая ')+pct.format(gross/investment);
      }
      preset.addEventListener('change',()=>{
        const values={base:[1144000,0,286000],pessimistic:[1040000,15,325000],optimistic:[1300000,5,250000]};
        [rent.value,vacancy.value,expense.value]=values[preset.value];calculate();
      });
      form.addEventListener('input',calculate);
      form.addEventListener('submit',event=>{event.preventDefault();calculate();});
      calculate();
      return form;
    }

    function development() {
      let intent='investment';
      const buildings=[...new Map(list.map(unit=>[unit.group,unit])).values()];
      const [buildingLabel,building]=choice(t('Building','Корпус'),buildings.length?buildings.map(unit=>[unit.group,unit.district]):[['',t('No building yet','Пока нет корпусов')]],'b');
      const [budgetLabel,budget]=numeric(t('Budget, RUB','Бюджет, ₽'),'25000000','10000000000');
      const out=node('div',{'data-re-scenario':''});
      const tabs=node('div',{class:'bd-re-switch'});
      const more=anchor(t('Find a floor plan','Подобрать планировку'),cfg.paths.catalog,btnClass);
      function draw(){
        const selected=list.filter(unit=>unit.group===building.value&&unit.status==='listed'&&(!figure(budget.value)||unit.price<=figure(budget.value)));
        out.replaceChildren(...(intent==='investment'&&selected[0]?[yieldCalculator(selected[0])]:selected.length
          ?[node('ul',{class:'bd-re-line-list'},selected.map(unit=>node('li',null,anchor(unit.title+' · '+price(unit),detail(unit)))))]
          :[empty]));
        more.href=withQuery(cfg.paths.catalog,{group:building.value,budget:budget.value,view:'plan'});
      }
      function menu(){
        tabs.replaceChildren(...[['live',t('For living','Для жизни')],['investment',t('For investors','Для инвестиций')]].map(([key,label])=>
          button(label,()=>{intent=key;menu();tabs.querySelector('[aria-pressed="true"]')?.focus();draw();},intent===key)));
      }
      building.addEventListener('change',draw);
      budget.addEventListener('change',draw);
      const visual=root.querySelector('.bd-re-stage');
      if(visual)visual.prepend(map(buildings,unit=>{building.value=unit.group;draw();building.focus();}));
      menu();draw();
      return node('div',{class:'bd-re-development'},tabs,buildingLabel,budgetLabel,out,more);
    }

    function luxury() {
      const unit=list[0];
      return node('div',{class:'bd-re-luxury-bar'},
        node('small',null,demo),
        node('span',null,t('Location','Локация'),node('strong',null,unit?.district || '—')),
        node('span',null,t('Area','Площадь'),node('strong',null,unit?area(unit):'—')),
        node('span',null,t('Price','Цена'),node('strong',null,unit?price(unit):'—')),
        node('span',null,t('Completion','Сдача'),node('strong',null,completion(unit)||'—')),
        request(t('Request PDF','Запросить PDF'),'pdf',unit),
        anchor(t('Site plan','Генплан'),withQuery(cfg.paths.catalog,{view:'plan'})));
    }

    function entries(kind,title){
      const rows=(groups[kind]||[]).filter(row=>row.title);
      return node('div',{class:'bd-re-records'},node('h3',null,title),
        rows.length?rows.map(row=>node('article',null,image(row.photo),node('h4',null,row.title),
          row.date?node('small',null,row.date):null,row.summary?node('p',null,row.summary):null,
          row.address?node('p',null,row.address):null,row.hours?node('p',null,row.hours):null,
          /^\+?[0-9 ()-]{7,24}$/.test(row.phone||'')?anchor(row.phone,'tel:'+row.phone.replace(/[ ()-]/g,'')):null,
          validURL(row.map)?anchor(t('Directions','Маршрут'),row.map):null,
          validURL(row.messenger)?anchor(t('Message','Написать'),row.messenger):null,
          validURL(row.url)?anchor(t('Open source','Открыть источник'),row.url):null,
          kind==='offices'?anchor(t('Arrange a visit','Записаться на визит'),withQuery(cfg.paths.request,{task:'visit',office:row.slug}),btnClass):null))
          :node('p',null,t('No published entries yet.','Пока нет опубликованных записей.')));
    }
    const unit=list.find(item=>item.slug===(cfg.item||query.get('lot')));
    function objectDetails(){
      if(!unit)return node('div',null,empty,anchor(t('Browse properties','К объектам'),cfg.paths.catalog,btnClass));
      return node('div',{class:'bd-re-object'},node('small',null,demo),
        node('div',{class:'bd-re-gallery'},[unit.photo,unit.gallery2,unit.gallery3].map(image)), node('div',{class:'bd-re-object-bar'},node('h3',null,unit.title),node('strong',null,price(unit)),
          node('span',null,[area(unit),unit.district,completion(unit),textStatus[unit.status]].filter(Boolean).join(' · '))),
        node('div',{class:'bd-re-actions'},request(t('Request a viewing','Запросить показ'),'viewing',unit),
          request(t('Request floor plan / PDF','Запросить планировку / PDF'),'pdf',unit)),
        node('h3',null,t('Floor plan and specifications','Планировка и характеристики')),
        image(unit.floorplan)||node('p',null,t('Ask for the plan or add it to this listing.','Планировку можно запросить у менеджера.')),
        node('p',null,[t('Rooms: ','Комнаты: ')+count.format(figure(unit.rooms)),t('Floor or storeys: ','Этаж или этажность: ')+count.format(figure(unit.floor))].join(' · ')),
        unit.summary?node('p',null,unit.summary):null,
        unit.verifiedAt&&unit.verification?node('p',null,t('Verification: ','Проверка: '),unit.verifiedAt,' · ',unit.verification):null,
        node('h3',null,t('Location and project information','Локация и информация о проекте')),
        map([unit]),anchor(t('Project documents','Документы проекта'),cfg.paths.documents),
        unit.deal!=='rent'&&figure(unit.price)?(mode==='terrain'?yieldCalculator(unit):mortgage(unit)):null,
        node('h3',null,t('Related properties','Похожие объекты')),
        node('div',{class:'bd-re-card-grid'},list.filter(item=>item.slug!==unit.slug&&item.deal===unit.deal).slice(0,3).map(item=>card(item))));
    }
    function preferred(){
      const selection=document.querySelector('input[name="selection"]');
      const labels={pdf:t('Request for presentation','Запрос презентации'),viewing:t('Viewing request','Запрос показа'),
        visit:t('Office visit','Визит в офис'),buy:t('Purchase consultation','Консультация по покупке')};
      const office=(groups.offices||[]).find(item=>item.slug===query.get('office'));
      const description=[Object.hasOwn(labels,query.get('task'))?labels[query.get('task')]:'',unit?.title,office?.title].filter(Boolean).join(' · ');
      if(selection&&description){
        selection.value=description.slice(0,240);
        selection.dispatchEvent(new Event('input',{bubbles:true}));
      }
    }
    let result;
    switch(cfg.view){
      case 'home':result=mode==='varenne'?luxury():mode==='terrain'?development():catalogue();break;
      case 'proof':result=node('div',{class:'bd-re-proof'},
        node('div',null,node('strong',null,t('1.2 million m² delivered','1,2 млн м² введено')),node('small',null,demo)),
        anchor(t('Escrow and terms','Эскроу и условия'),cfg.paths.documents),
        anchor(t('Awards and projects','Награды и проекты'),cfg.paths.about),
        anchor(t('Building status','Статус по корпусам'),withQuery(cfg.paths.catalog,{view:'plan'})));break;
      case 'catalog':result=catalogue();break;
      case 'object':result=objectDetails();break;
      case 'featured': {
        const featured=list.slice(0,3);
        result=node('div',null,node('small',null,demo),node('div',{class:'bd-re-card-grid'},featured.map(item=>card(item))),
          anchor(t('View catalogue','Открыть каталог'),cfg.paths.catalog,btnClass));
        break;
      }
      case 'saved': {
        result=node('div',null);
        const refreshSaved=()=>{
          const selected=list.filter(item=>fallbackSaved.includes(item.slug));
          const columns=[t('Property','Объект'),t('Price','Цена'),t('Area','Площадь'),t('Status','Статус')];
          const header=node('thead',null,node('tr',null,columns.map(label=>node('th',{scope:'col'},label))));
          const rows=selected.map(item=>{
            const values=[item.title,price(item),area(item),textStatus[item.status]];
            return node('tr',null,values.map(value=>node('td',null,value)));
          });
          const compare=node('div',{class:'bd-re-comparison',tabindex:0},node('table',null,header,node('tbody',null,rows)));
          const update=()=>{
            refreshSaved();
            result.querySelector('button,a')?.focus();
          };
          result.replaceChildren(...(selected.length?[node('div',{class:'bd-re-card-grid'},selected.map(item=>card(item,update))),compare]
            :[node('p',null,t('Save a property from the catalogue to compare it here.','Сохраните объект из каталога, чтобы сравнить его здесь.')),
              anchor(t('Open catalogue','Открыть каталог'),cfg.paths.catalog)]));
        };
        refreshSaved();
        break;
      }
      case 'purchase':result=node('div',null,mode==='terrain'?yieldCalculator(unit):mortgage(unit),
        anchor(t('View documents and terms','Документы и условия'),cfg.paths.documents),
        request(t('Discuss purchase','Обсудить покупку'),'buy',unit));break;
      case 'progress':result=node('div',null,entries('milestones',t('Construction updates','Ход строительства')),
        anchor(t('Public documents','Публичные документы'),cfg.paths.documents));break;
      case 'documents':result=entries('documents',t('Published documents','Опубликованные документы'));break;
      case 'contacts':case 'location':result=entries('offices',t('Offices and showrooms','Офисы и шоурумы'));break;
      case 'about':result=node('div',null,entries('evidence',t('Completed projects and awards','Реализованные проекты и награды')),
        entries('team',t('Team','Команда')),anchor(t('Public documents','Публичные документы'),cfg.paths.documents));break;
      case 'architecture':result=node('div',null,entries('evidence',t('Project credits','Авторы проекта')),
        anchor(t('Explore the residences','Посмотреть резиденции'),cfg.paths.catalog));break;
      case 'request':preferred();break;
    }
    if(result)mount.append(result);
  }
}
