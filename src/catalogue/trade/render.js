export function createTradeRenderer(h, raw, css, script) {
  return (section,ctx) => {
    const t=(en,ru)=>ctx.locale==='ru'?ru:en;
    const slug=String(section.props.tradePage||'');
    const el=(tag,className,...children)=>h(tag,{class:className},...children);
    const card=(title,...children)=>el('section','mt-card',h('h2',null,title),...children);
    const stack=(...children)=>el('div','mt-stack',...children);
    const btn=(key,text,options={})=>h('button',{type:'button',class:'mt-btn mt-ghost',['data-mt-'+key]:'',...options},text);
    const link=(url,text,className,attrs={})=>h('a',{href:ctx.href(url),class:className,...attrs},text);
    const badge=(label,tone)=>h('span',{class:'mt-status','data-tone':tone},label);
    const opt=(id,label)=>h('option',{value:id},label);
    const label=(title,control)=>h('label',null,title,control);
    const select=(key,title,values,extra={})=>label(title,h('select',{['data-mt-'+key]:'',...extra},...values.map(([id,en,ru])=>opt(id,t(en,ru)))));
    const nav=[['','Risk Map','Карта рисков'],['settlements','Settlements','Расчёты'],['inspections','Inspections','Инспекции'],['corridors','Corridors','Коридоры']];
    const routes=ctx.site.collections.find(c=>c.id==='trade-corridors')?.items.filter(i=>!i.draft)||[];
    const riskNames={low:t('Low','Низкий'),watch:t('Watch','Под наблюдением'),high:t('Elevated','Повышенный')};
    const riskTone={low:'ok',watch:'watch',high:'watch'};
    const riskColor={low:'#82d0a9',watch:'#e4bd77',high:'#ff9c6e'};
    const routeLines={
      'black-sea':'M196 96 Q218 114 251 102',
      'gulf-asia':'M333 185 Q337 242 420 246 T540 280 Q572 318 590 312',
      'east-asia':'M590 312 Q631 280 626 241 Q639 210 660 181',
    };
    const hubs=[[196,96,'Constanța'],[251,102,'Poti'],[333,185,'Jebel Ali'],[590,312,'Singapore'],[660,181,'Shanghai']];
    const routeMap=()=>el('div','mt-map',h('svg',{viewBox:'0 0 760 365',role:'group','aria-label':t('Schematic corridor map','Схема маршрутов')},
      h('defs',null,h('radialGradient',{id:'mt-heat'},h('stop',{offset:'0%','stop-color':'#e8a45f','stop-opacity':'.58'}),h('stop',{offset:'100%','stop-color':'#e8a45f','stop-opacity':'0'}))),
      h('rect',{width:760,height:365,fill:'#101e29'}),
      ...[35,85,135,185,235,285,335].map(y=>h('path',{d:'M0 '+y+'H760',stroke:'#253a49','stroke-width':'.7'})),
      ...[60,150,240,330,420,510,600,690].map(x=>h('path',{d:'M'+x+' 0V365',stroke:'#253a49','stroke-width':'.7'})),
      h('path',{d:'M49 3L126 12 158 40 200 28 235 43 275 18 323 24 370 11 517 31 592 15 745 39 713 81 729 112 680 139 664 179 626 194 608 240 583 269 556 246 535 258 514 224 491 201 458 198 431 232 409 230 389 191 360 171 335 181 316 163 284 158 277 136 241 122 223 111 201 113 184 98 166 113 152 98 126 103 105 83 77 75Z',fill:'#263c4a',stroke:'#436071'}),
      h('path',{d:'M81 139L142 136 174 158 217 179 232 211 256 227 217 267 199 307 159 332 133 307 119 265 100 232 86 208 64 174Z M649 282L703 284 740 321 724 347 677 341 659 327 621 325Z',fill:'#263c4a',stroke:'#436071'}),
      h('ellipse',{cx:574,cy:300,rx:94,ry:56,fill:'url(#mt-heat)'}),
      ...routes.filter(item=>routeLines[item.id]).map(({id,data})=>h('g',{class:'mt-route','data-mt-feature':id,tabindex:0,role:'button','aria-label':ctx.str(data.title)},
        h('path',{d:routeLines[id],fill:'none',stroke:'transparent','stroke-width':22}),
        h('path',{d:routeLines[id],fill:'none',stroke:riskColor[data.risk]||'#82d0a9','stroke-width':3,'stroke-linecap':'round'}))),
      ...hubs.map(([x,y,name])=>h('g',null,h('circle',{cx:x,cy:y,r:4,fill:'#b6ecd1',stroke:'#10212a','stroke-width':1.5}),
        h('text',{x:x+7,y:y-8,fill:'#f1f6fb','font-size':13,'font-weight':650},name)))));
    const kpis=()=>[
      [t('Active shipments','Активные поставки'),'14'],[t('Compliance score','Индекс готовности'),'94.2%'],[t('Escrow funded','Эскроу пополнено'),'$480,000'],
    ].map(([text,value])=>card(text,el('p','mt-number',value)));
    const rail=(...children)=>el('aside','mt-stack mt-rail',...children);
    const table=(id,headers,rows)=>el('div','mt-table-wrap',h('table',{class:'mt-table',id},
      h('thead',null,h('tr',null,...headers.map(text=>h('th',{scope:'col'},text)))),
      h('tbody',null,...rows.map(row=>h('tr',null,...row.map(value=>h('td',null,value)))))));
    const definitions=(rows)=>h('dl',null,...rows.map(([term,value])=>el('div','mt-details',h('dt',{class:'mt-muted'},term),h('dd',null,value))));
    const milestone=()=>el('ol','mt-steps',...[
      ['Contract Signed','Договор подписан'],['L/C Issued','Аккредитив выдан'],['Escrow Funded','Эскроу пополнено'],['SGS Inspected','Проверка SGS'],['Settlement Complete','Расчёты завершены'],
    ].map(([en,ru],index)=>h('li',{'data-state':index<3?'ok':index===3?'active':''},t(en,ru))));
    const documents=()=>[
      [t('SGS Lot Inspection','Инспекция партии SGS'),t('Approved','Одобрено'),'ok','SGS-042'],
      [t('EAEU Conformity Doc','Документ о соответствии ЕАЭС'),t('Pending upload','Ожидает файла'),'watch','—'],
      [t('Customs Clearance ID','Номер таможенного оформления'),t('Recorded','Зарегистрирован'),'ok','#44890'],
      [t('Bill of Lading','Коносамент'),t('Verified','Проверен'),'ok','BL-1049'],
    ];
    const exportBtn=(id,en,ru)=>btn('export',t(en,ru),{'data-mt-export':id});
    const info=()=>h('p',{class:'mt-feedback',role:'status','data-mt-status':''});
    const tranche=(title,value,desc,approval)=>el('details','mt-details',h('summary',null,title+' · '+value),
      h('p',null,desc),h('p',null,approval));
    function riskDesk() {
      return el('div','mt-layout',
        rail(...kpis(),card(t('Filters','Фильтры'),
          select('region',t('Region','Регион'),[['','All regions','Все регионы'],['europe','Black Sea','Чёрное море'],['asia','Indo-Pacific','Индо-Тихоокеанский регион']]),
          select('risk',t('Risk level','Уровень риска'),[['','All levels','Все уровни'],['low','Low','Низкий'],['watch','Watch','Под наблюдением'],['high','Elevated','Повышенный']]),
          select('mode',t('Transport mode','Транспорт'),[['','All modes','Все виды'],['sea','Maritime','Море'],['rail','Rail','Железная дорога']]),
          el('div','mt-route-list',...routes.map(({id,data})=>h('button',{type:'button','data-mt-route':id,'data-region':String(data.region),'data-risk':String(data.risk),'data-mode':String(data.mode),'aria-pressed':'false'},ctx.str(data.title)))))),
        stack(card(t('Route exposure heatmap','Тепловая карта рисков'),routeMap(),el('div','mt-legend',
          el('span','mt-low',riskNames.low),el('span','mt-watch',riskNames.watch),el('span','mt-high',riskNames.high)),
          h('p',null,t('Schematic map · illustrative exposure','Схема маршрутов · тестовые оценки риска'))),
          card(t('Corridor comparison','Сравнение коридоров'),table('mt-corridors',
            [t('Corridor','Коридор'),t('Transit','Транзит'),t('Exposure','Риск')],
            routes.map(({data})=>[ctx.str(data.title),ctx.str(data.transit),badge(riskNames[data.risk],riskTone[data.risk])])))),
        stack(card(t('Selected corridor','Выбранный коридор'),
          h('p',{'data-mt-no-route':'',hidden:true},t('No corridors match these filters.','Коридоров с такими параметрами нет.')),
          h('div',{'data-mt-route-details':''},...routes.map(({id,data})=>h('div',{'data-mt-detail':id,hidden:true},
            h('h3',null,ctx.str(data.title)),badge(riskNames[data.risk],riskTone[data.risk]),
            definitions([[t('Transit range','Диапазон транзита'),ctx.str(data.transit)],[t('Risk factors','Факторы риска'),ctx.str(data.factors)]]))),
            link('/start-deal',t('Use this corridor','Выбрать коридор'),'mt-btn',{'data-mt-use-route':''}))),
          slug===''?card(t('L/C & Escrow milestones','Этапы аккредитива и эскроу'),milestone(),link('/settlements',t('Open settlements','Открыть расчёты'),'mt-btn mt-ghost')):null,
          slug===''?card(t('Inspection readiness','Готовность документов'),...documents().map(([name,state,tone])=>el('div','mt-details',h('p',null,name),badge(state,tone))),
            link('/inspections',t('Open documents','Открыть документы'),'mt-btn mt-ghost')):null));
    }
    function settlements() {
      return el('div','mt-layout',rail(...kpis()),
        stack(card(t('Settlement progress','Ход расчётов'),milestone()),
          card(t('Tranches','Транши'),
            tranche(t('Tranche 1 · Inspection','Транш 1 · Инспекция'),'$336,000 (70%)',
              t('Release follows the inspection certificate and documented sign-off.','Для высвобождения нужны сертификат инспекции и документированное согласование.'),
              t('Buyer and seller signed. Inspection confirmation pending.','Покупатель и продавец подписали. Подтверждение инспекции ожидается.')),
            tranche(t('Tranche 2 · Documents','Транш 2 · Документы'),'$144,000 (30%)',
              t('Requires a verified bill of lading and clearance reference.','Нужны проверенный коносамент и ссылка на оформление.'),
              t('Document gate ready. Release remains pending.','Документы готовы. Высвобождение средств ожидается.'))),
          card(t('Transaction ledger','История операций'),table('settlement-history',[t('Date','Дата'),t('Reference','Номер'),t('Event','Событие'),t('Confirmation','Подтверждение')],[
            ['2027-02-01','MT-0248-CON',t('Contract signed','Договор подписан'),t('Confirmed','Подтверждено')],
            ['2027-02-02','MT-0248-LC',t('L/C issued','Аккредитив выдан'),t('Confirmed','Подтверждено')],
            ['2027-02-03','MT-0248-ESC',t('Escrow funded','Эскроу пополнено'),t('Confirmed','Подтверждено')],
            ['2027-02-06','MT-0248-INS',t('SGS inspection','Инспекция SGS'),t('Pending','Ожидается')],
          ]),exportBtn('settlement-history','Export history','Выгрузить историю'),info())),
        stack(card(t('Deal synopsis','Сводка сделки'),definitions([[t('Deal ID','Номер сделки'),'MT-0248'],[t('Total value','Сумма'),'$480,000'],
          [t('Settlement','Расчёт'),t('L/C + escrow','Аккредитив + эскроу')]]),link('/inspections',t('Review documents','Проверить документы'),'mt-btn mt-ghost'))));
    }
    function inspections() {
      return el('div','mt-layout',rail(card(t('Active lot','Активная партия'),el('p','mt-number','LOT-042 · 640 t')),
          card(t('Document readiness','Готовность документов'),el('p','mt-number',t('3 of 4 ready','Готовы 3 из 4')),h('progress',{value:3,max:4,'aria-label':t('Checklist readiness','Готовность чек-листа')}))),
        stack(card(t('Document ledger','Реестр документов'),table('inspection-checklist',[t('Document','Документ'),t('Status','Статус'),t('Reference','Номер')],
          documents().map(([name,state,tone,id])=>[name,badge(state,tone),id])),exportBtn('inspection-checklist','Export checklist','Выгрузить чек-лист'),info())),
        stack(card(t('EAEU Conformity Doc','Документ о соответствии ЕАЭС'),badge(t('Pending upload','Ожидает файла'),'watch'),
          h('p',null,t('Assigned team: Trade Operations. Choose a local file to preview the next step.','Ответственные: торговые операции. Выберите локальный файл для демонстрации шага.')),
          label(t('Select a demo document','Выберите демо-документ'),h('input',{type:'file',accept:'.pdf,.png,.jpg,.jpeg','data-mt-upload':''})),
          h('p',{'data-mt-upload-state':'',class:'mt-scroll'}),link('/settlements',t('View settlement conditions','Условия расчётов'),'mt-btn mt-ghost'))));
    }
    function start() {
      const steps=[[t('Corridor','Коридор'),label(t('Selected corridor','Выбранный коридор'),
        h('select',{name:'corridor',required:true},...routes.map(item=>opt(item.id,ctx.str(item.data.title)))))],
        [t('Lot','Партия'),el('div','mt-form-grid',
          select('commodity',t('Commodity','Товар'),[['billets','Aluminium billets','Алюминиевые заготовки'],['copper','Copper concentrate','Медный концентрат'],['steel','Steel coils','Стальные рулоны']],{name:'commodity',required:true}),
          label(t('Lot quantity (t)','Объём партии (т)'),h('input',{name:'quantity',type:'number',min:1,max:1000000,value:640,required:true})),
          label(t('Target shipment','Срок отгрузки'),h('input',{name:'shipment',type:'month',value:'2027-02',required:true})))],
        [t('Settlement','Расчёты'),el('div','mt-form-grid',
          select('payment',t('Settlement preference','Формат расчётов'),[['lc','L/C + escrow','Аккредитив + эскроу'],['escrow','Escrow only','Только эскроу']],{name:'payment',required:true}),
          select('inspection',t('Inspection plan','План инспекции'),[['pre','Pre-shipment inspection','До отгрузки'],['arrival','Inspection on arrival','По прибытии']],{name:'inspection',required:true}))],
        [t('Review','Проверка'),definitions(['corridor','commodity','quantity','shipment','payment','inspection'].map((key,i)=>
          [[t('Corridor','Коридор'),t('Commodity','Товар'),t('Quantity','Объём'),t('Shipment','Отгрузка'),t('Settlement','Расчёты'),t('Inspection','Инспекция')][i],h('span',{'data-mt-summary':key})]))]];
      return el('div','mt-layout mt-deal',
        h('section',{class:'mt-card','data-mt-wizard':''},
          h('ol',{class:'mt-steps mt-steps-four'},...steps.map(([name],i)=>h('li',{'data-mt-step-indicator':'','data-state':i===0?'active':''},(i+1)+' · '+name))),
          ...steps.map(([name,contents],i)=>h('section',{'data-mt-step':'',hidden:i!==0},h('h2',{tabindex:-1},name),contents)),
          el('div','mt-actions mt-draft',btn('back',t('Back','Назад')),btn('save',t('Save draft','Сохранить черновик')),btn('next',t('Continue','Продолжить'),{class:'mt-btn'})),
          h('p',null,t('Draft only · no funds moved.','Только черновик · без перевода средств.')),info()),
        stack(card(t('Partner workspace','Кабинет партнёра'),
          ...[['DEAL-ALU-1047',t('In transit','В пути'),'ok'],['DEAL-ALU-1049',t('At inspection','На инспекции'),'watch']].map(([id,state,tone])=>
            el('div','mt-details',h('h3',null,id),badge(state,tone),h('p',null,'Jebel Ali → Singapore · '+t('Aluminium billets','Алюминиевые заготовки')))),
          link('/corridors',t('Compare corridors','Сравнить коридоры'),'mt-btn mt-ghost')),
          card(t('Pending approvals','Открытые согласования'),h('p',null,t('Trade terms and inspection plan await review.','Условия сделки и план инспекции ожидают проверки.')))));
    }
    const title=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const content=slug==='settlements'?settlements():slug==='inspections'?inspections():slug==='start-deal'?start():riskDesk();
    return h('section',{class:'trade',lang:ctx.locale,'data-trade':'','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      el('header','mt-top',el('div','mt-wrap',
        link('/',h('span',null,'◈',' ',h('strong',null,'Mendeleev Trade')),'mt-brand'),
        h('nav',{class:'mt-nav','aria-label':t('Trade navigation','Навигация Mendeleev Trade')},
          ...nav.map(([path,en,ru])=>link('/'+path,t(en,ru),'',{'aria-current':slug===path?'page':undefined}))),
        link('/start-deal',t('Start Deal','Начать сделку'),'mt-btn',{'aria-current':slug==='start-deal'?'page':undefined}))),
      el('div','mt-wrap mt-body',el('div','mt-title',el('span','mt-label',t('Illustrative data','Демонстрационные данные')),
        h(title,ctx.field(section,'heading'),ctx.text(section,'heading',section.props.heading)),
        h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',section.props.subheading))),
      content),script?h('script',null,raw(script)):null);
  };
}
