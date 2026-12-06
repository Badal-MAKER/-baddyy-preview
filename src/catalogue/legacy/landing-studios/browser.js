export function runLandings(){
  const el=(tag,attrs,...children)=>{
    const node=document.createElement(tag);
    for(const [key,value] of Object.entries(attrs||{})){
      if(key==='class')node.className=value;
      else if(typeof value==='boolean')node[key]=value;
      else node.setAttribute(key,value);
    }
    node.append(...children);
    return node;
  };
  for(const section of document.querySelectorAll('[data-landing]')){
    const tool=section.querySelector('[data-landing-tool]');
    if(!tool||tool.dataset.ready)continue;
    tool.dataset.ready='true';
    const ru=section.lang==='ru';
    const t=(en,ruText)=>ru?ruText:en;
    const money=n=>new Intl.NumberFormat(ru?'ru-RU':'en-GB',{style:'currency',currency:'RUB',maximumFractionDigits:0}).format(n);
    const field=(title,input)=>el('label',{},title,input);
    const button=(title,action)=>{const b=el('button',{type:'button'},title);b.addEventListener('click',action);return b};
    const select=items=>el('select',{},...items.map(([value,label])=>el('option',{value},label)));
    const stepper=(pages,labels,done,live=()=>{})=>{
      let cursor=0;
      const progress=el('p',{class:'bd-land-progress','aria-live':'polite'});
      const previous=button(t('Back','Назад'),()=>show(cursor-1));
      const next=button(t('Next','Далее'),()=>{
        const invalid=[...pages[cursor].querySelectorAll('input')].find(input=>!input.validity.valid);
        if(invalid){invalid.reportValidity();return}
        if(cursor===pages.length-1){done();return}
        show(cursor+1);
      });
      function show(index){
        cursor=index;
        pages.forEach((page,i)=>{page.hidden=i!==cursor});
        previous.hidden=cursor===0;
        next.textContent=cursor===pages.length-1?t('See result','Готово'):t('Next →','Далее →');
        progress.textContent=(cursor+1)+' / '+pages.length+' · '+labels[cursor];
        live();
      }
      const controls=el('div',{class:'bd-land-controls'},previous,next);
      const box=el('div',{class:'bd-land-stepper'},progress,...pages,controls);
      show(0);
      return {box,controls,show};
    };
    const status=()=>el('output',{'aria-live':'polite'});
    function apply(summary){
      const area=section.parentElement.querySelector('#landing-request textarea[name=message]')
        ||document.querySelector('#landing-request textarea[name=message]');
      if(area){
        const existing=area.value;
        if(!existing||existing===area.dataset.estimate){
          area.value=summary;
          area.dataset.estimate=summary;
          area.dispatchEvent(new Event('input',{bubbles:true}));
        }
      }
    }
    const cta=(summary)=>{const link=el('a',{class:'bd-land-cta',href:'#landing-request'},tool.dataset.cta);
      link.addEventListener('click',()=>apply(summary()));return link;};
    const mode=section.dataset.landing;
    if(mode==='move'){
      const room=select([[6200,t('Studio','Студия')],[8900,t('One bedroom','Одна комната')],[12400,t('Two bedrooms or more','От двух комнат')]]);
      const km=el('input',{type:'range',min:1,max:60,value:12});
      const flight=el('input',{type:'number',min:0,max:20,value:0,required:true});
      const boxes=el('input',{type:'checkbox'});
      const amount=status(),distance=status(),lines=el('p',{class:'bd-land-small'});
      let result=0;
      const update=()=>{
        const extra=Math.max(0,+km.value-10)*65;
        const stairs=flight.validity.valid?+flight.value*450:0;
        const packing=boxes.checked?1600:0;
        result=+room.value+extra+stairs+packing;
        amount.textContent=flight.validity.valid?money(result):'—';
        distance.textContent=km.value+' km';
        lines.textContent=t('Route','Маршрут')+' '+money(extra)+' · '+t('Stairs','Лестница')+' '+money(stairs)+' · '+t('Boxes','Коробки')+' '+money(packing);
      };
      const submit=cta(()=>room.selectedOptions[0].textContent+' · '+km.value+' km · '+money(result));
      submit.hidden=true;
      const pages=[
        el('div',{},field(t('What are we moving?','Что перевозим?'),room)),
        el('div',{},field(t('Road distance','Расстояние по дороге'),km),distance),
        el('div',{},field(t('Flights of stairs without a lift','Этажей пешком без лифта'),flight),field(t('Add boxes','Добавить коробки'),boxes)),
      ];
      const widget=stepper(pages,[t('Apartment','Квартира'),t('Route','Маршрут'),t('Access','Подъём')],()=>{submit.hidden=false;submit.focus()},update);
      widget.box.addEventListener('input',update);
      tool.append(el('h2',{},t('Build your estimate','Соберите смету')),el('div',{class:'bd-land-sum'},amount,lines),widget.box,submit);
    }else if(mode==='archive'){
      const labels=[t('Volume','Объём'),t('Captions','Подписи'),t('Packing','Упаковка')];
      const questions=[t('Have you estimated the number of photos?','Знаете примерное количество снимков?'),t('Have you gathered the captions?','Собрали подписи к снимкам?'),t('Do you have a rigid box?','Подготовили жёсткую коробку?')];
      const tasks=[t('Count a sample of envelopes.','Посчитайте снимки в нескольких конвертах.'),t('Set aside labelled envelopes and backs.','Отложите конверты и обороты с подписями.'),t('Find a box that will prevent bending.','Подберите коробку, в которой снимки не согнутся.')];
      const choices=questions.map(()=>select([['yes',t('Ready','Готово')],['no',t('Still to do','Нужно сделать')]]));
      const outcome=el('div',{hidden:true});
      const checklist=el('ul',{});
      let notes=[];
      const widget=stepper(choices.map((input,i)=>el('div',{},field(questions[i],input))),labels,()=>{
        notes=tasks.filter((_,i)=>choices[i].value==='no');
        if(!notes.length)notes=[t('Ready for an initial inventory.','Коробка готова к первичному разбору.')];
        checklist.replaceChildren(...notes.map(note=>el('li',{},note)));
        widget.box.hidden=true;outcome.hidden=false;outcome.querySelector('a').focus();
      });
      outcome.append(checklist,button(t('Edit answers','Изменить ответы'),()=>{outcome.hidden=true;widget.box.hidden=false;widget.show(0)}),cta(()=>notes.join('\n')));
      tool.append(widget.box,outcome);
    }else if(mode==='matrix'){
      const plans=[['Base',250,14900,29],['Work',600,22900,24],['Full',1200,34900,19]];
      const planName=name=>({Base:t('Base','Базовый'),Work:t('Work','Рабочий'),Full:t('Full','Полный')})[name]||name;
      const staff=el('input',{type:'number',min:5,max:160,value:30,required:true});
      const days=select([[20,'20'],[12,'12'],[8,'8']]);
      const two=el('input',{type:'checkbox'});
      const tier=select(plans.map(([name])=>[name,planName(name)]));tier.value='Work';
      const table=el('table',{});
      const header=el('thead',{},el('tr',{},el('th',{scope:'col'},t('Plan','Пакет')),...plans.map(([name])=>el('th',{scope:'col'},planName(name)))));
      table.append(header);
      const prices=plans.map(()=>el('td',{}));
      const row=(label,values)=>el('tr',{},el('th',{scope:'row'},label),...values);
      table.append(el('tbody',{},
        row(t('Included drinks','Напитков включено'),plans.map(([,included])=>el('td',{},String(included)))),
        row(t('Extra drink','Сверх лимита'),plans.map(([,,,extra])=>el('td',{},money(extra)))),
        row(t('Monthly total','Сумма в месяц'),prices)));
      const picked=status();let summary='';
      const submit=cta(()=>summary);
      const change=()=>{
        const valid=staff.validity.valid;
        const volume=+staff.value*+days.value*(two.checked?2:1);
        plans.forEach(([name,included,fixed,extra],i)=>{
          const cost=fixed+Math.max(0,volume-included)*extra;
          prices[i].textContent=valid?money(cost):'—';
          prices[i].classList.toggle('is-selected',name===tier.value);
          if(name===tier.value)summary=planName(name)+' · '+volume+' · '+money(cost);
        });
        picked.textContent=valid?summary:t('Enter 5 to 160 staff.','Укажите от 5 до 160 сотрудников.');
        submit.hidden=!valid;
      };
      tool.append(el('div',{class:'bd-land-filters'},field(t('Staff','Сотрудников'),staff),field(t('Office days','Дней в офисе'),days),
        field(t('Two drinks per day','Два напитка в день'),two),field(t('Selected plan','Выбранный пакет'),tier)),table,picked,submit);
      tool.addEventListener('input',change);change();
    }else if(mode==='contrast'){
      const toggle=select([['support',t('Support','Поддержка')],['returns',t('Returns','Возвраты')]]);
      const before=el('div',{class:'bd-land-before'}),after=el('div',{class:'bd-land-after'});
      const flows={
        support:[
          [t('Inbox → support → administrator → operator','Почта → саппорт → администратор → оператор'),3,t('Mail and chat','Почта и чат')],
          [t('Form → case owner → response','Форма → ответственный → ответ'),1,t('Case record','Карточка')],
        ],
        returns:[
          [t('Operator → warehouse → finance → manager → operator','Оператор → склад → финансы → руководитель → оператор'),4,t('Four channels','Четыре канала')],
          [t('Order number → case owner → payment confirmation','Номер заказа → ответственный → подтверждение выплаты'),1,t('Case record','Карточка')],
        ],
      };
      function paint(panel,title,[route,hops,where]){
        panel.replaceChildren(el('h2',{},title),el('p',{},route),el('strong',{},String(hops)+' '+t('handoffs','передачи')),el('p',{},where));
      }
      const draw=()=>{
        paint(before,t('Before','До'),flows[toggle.value][0]);
        paint(after,t('After','После'),flows[toggle.value][1]);
      };
      tool.append(field(t('Switch scenario','Переключить сценарий'),toggle),
        el('div',{class:'bd-land-pair','aria-live':'polite'},before,after),
        el('p',{class:'bd-land-small'},t('Illustrative workflow, not a measured result.','Учебный пример процесса. Реальные показатели измеряются с командой.')),
        cta(()=>toggle.selectedOptions[0].textContent));
      toggle.addEventListener('change',draw);draw();
    }else if(mode==='booking'){
      const now=new Date(),holds=[[[900,960],[1110,1140]],[[840,900],[1020,1080]],[[960,1020]]];
      const day=select(holds.map((_,i)=>[i,new Intl.DateTimeFormat(ru?'ru-RU':'en-GB',{weekday:'short',day:'numeric',month:'short'})
        .format(new Date(now.getFullYear(),now.getMonth(),now.getDate()+i+1))]));
      const length=select([[60,'60'],[90,'90'],[120,'120']]);
      const slot=select([]);
      const mic=el('input',{type:'checkbox'});
      const amount=status();let summary='';
      const submit=cta(()=>summary);
      const clock=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0');
      function refresh(rebuild){
        const duration=+length.value;
        if(rebuild){
          const previous=slot.value;
          const windows=[840,900,960,1020,1080,1140].map(start=>{
            const disabled=holds[+day.value].some(([a,b])=>start<b&&start+duration>a);
            return el('option',{value:start,disabled},clock(start)+(disabled?t(' · unavailable',' · занято'):''));
          });
          slot.replaceChildren(...windows);
          if(windows.some(option=>!option.disabled&&option.value===previous))slot.value=previous;
        }
        const start=+slot.value;
        const valid=Boolean(slot.value)&&!slot.selectedOptions[0]?.disabled;
        const total=(start>=1080?1500:1200)*duration/60+(mic.checked?200:0);
        summary=day.selectedOptions[0].textContent+' · '+clock(start)+'–'+clock(start+duration)+' · '+money(total);
        amount.textContent=valid?summary:t('No slot for this duration.','Нет слота для этой длительности.');
        submit.hidden=!valid;
      }
      tool.append(el('h2',{},t('Pick a rehearsal slot','Выберите время')),
        el('p',{class:'bd-land-small'},t('Demo schedule. The room confirms the booking separately.','Демо-расписание. Студия подтверждает время отдельно.')),
        field(t('Day','День'),day),field(t('Duration (minutes)','Длительность (минуты)'),length),field(t('Start time','Начало'),slot),
        field(t('Extra microphone · ₽200','Дополнительный микрофон · ₽200'),mic),amount,submit);
      tool.addEventListener('change',event=>refresh(event.target===day||event.target===length));refresh(true);
    }
  }
}
