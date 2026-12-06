export function createVolumeRenderer(h, raw, css, script) {
  return (section,ctx) => {
    const T=(en,ru)=>ctx.locale==='ru'?ru:en;
    const view=ctx.page.slug;
    const p=section.props;
    const collection=key=>(ctx.site.collections.find(c=>c.id==='volume-'+key)?.items||[]).filter(x=>!x.draft).map(x=>({
      ...x.data,slug:x.slug,title:ctx.str(x.data.title),summary:ctx.str(x.data.summary),
    }));
    const studios=collection('studios'),gear=collection('gear'),services=collection('services');
    const rule=collection('rules')[0]||{};
    const stages=studios.map(x=>({...x,dimensions:ctx.str(x.dimensions),access:ctx.str(x.access),included:ctx.str(x.included)}));
    const e=(tag,c,...kids)=>h(tag,{class:c},...kids);
    const a=(url,label,c)=>h('a',{href:ctx.href(url),class:c},label);
    const btn=(label,attrs={})=>h('button',{type:'button',class:'vs-button',...attrs},label);
    const money=n=>new Intl.NumberFormat(ctx.locale,{style:'currency',currency:'USD',maximumFractionDigits:2}).format(Number(n)||0);
    const img=(value,attrs={})=>value?.src?h('img',{src:ctx.asset(value.src),alt:ctx.str(value.alt),width:value.width,height:value.height,...attrs}):null;
    const titleTag=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const headline=()=>h(titleTag,ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    const intro=()=>e('div','vs-intro',headline(),h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)));
    const action=(url,en,ru)=>a(url,T(en,ru),'vs-button');
    const grid=(...items)=>e('div','vs-grid',...items);
    const panel=(...items)=>e('div','vs-panel',...items);
    const numeric=(key,label,min,max,value)=>labelled(label,h('input',{type:'number',name:key,min,max,value,step:key==='setup'||key==='shoot'||key==='strike'?0.5:1,required:true}));
    const labelled=(label,child)=>h('label',null,label,child);
    const select=(key,label,values)=>labelled(label,h('select',{name:key},...values.map(([value,text])=>h('option',{value},text))));
    const rows=(values)=>h('dl',{class:'vs-specs'},...values.map(([name,value])=>e('div','',h('dt',null,name),h('dd',null,value))));
    const descriptions={
      area:T('Area','Площадь'),height:T('Ceiling','Высота'),crew:T('Crew capacity','Вместимость'),
      access:T('Load-in','Разгрузка'),rate:T('Hourly rate','Тариф в час'),plan:T('Floor plan','План павильона'),included:T('Included equipment','Включённая техника'),
    };
    const stageFacts=x=>[[descriptions.area,x.area+' ft²'],[descriptions.height,x.height+' m'],[descriptions.crew,x.crew],[descriptions.access,x.access],[descriptions.rate,money(x.rate)],[descriptions.included,x.included]];
    const stageCard=x=>h('article',{class:'vs-stage','data-vs-stage':x.slug},
      img(x.image,{loading:view?'lazy':'eager'}),
      e('div','vs-stage-body',h('h3',null,a('/stage-'+x.slug,x.title)),h('p',null,x.area+' ft²'),
        h('p',{'data-vs-availability':x.slug},T('Check availability','Проверить доступность')),
        view==='studios'?btn(T('Compare','Сравнить'),{'data-vs-compare':x.slug,'aria-pressed':'false'}):a('/stage-'+x.slug,T('View studio','Открыть павильон')+' →')));
    const launch=collection('presets');
    const presets=()=>e('section','vs-presets',h('h2',null,T('Plan by production type','Готовые сценарии съёмки')),
      grid(...launch.map(x=>a('/booking?'+new URLSearchParams({studio:x.studio,preset:x.slug,gear:x.gear}).toString(),h('strong',null,x.title,' →'),'vs-preset'))));
    const home=()=>[
      e('div','vs-hero',img(p.image,{'data-wb-field':ctx.editable?section.id+'|image':undefined}),e('div','vs-hero-copy',headline(),h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)),
        a('/booking',h('span',ctx.field(section,'volumeAction'),ctx.text(section,'volumeAction',p.volumeAction),' →'),'vs-button'))),
      e('div','vs-wrap vs-mobile-booking',planner()),
      e('section','vs-availability',e('div','vs-availability-copy',h('h2',null,T('Studio availability','Доступность павильонов')),a('/studios',T('View all stages','Все павильоны')+' →')),
        ...studios.map(stageCard)),
      e('div','vs-wrap',presets()),
    ];
    const catalog=()=>[
      e('div','vs-toolbar',select('filter-kind',T('Stage type','Тип павильона'),[['',T('All stages','Все павильоны')],['cyc',T('Cyclorama','Циклорама')],['daylight',T('Daylight','Естественный свет')],['blackout',T('Blackout','Затемнение')]]),
        numeric('filter-crew',T('Crew size','Съёмочная команда'),1,500,1),action('/compare','Open comparison','Открыть сравнение'),btn(T('Reset filters','Сбросить фильтры'),{'data-vs-reset':''})),
      h('p',{hidden:true,role:'status','data-vs-empty':''},T('No stages match. Reset the filters or choose a smaller crew.','Подходящих павильонов нет. Сбросьте фильтры или уменьшите команду.')),
      grid(...studios.map(stageCard)),
    ];
    const stage=x=>x?e('div','vs-columns',panel(img(x.image),h('h2',null,descriptions.plan),
      h('figure',{class:'vs-plan'},
        h('svg',{viewBox:'0 0 300 170','aria-hidden':'true'},h('rect',{x:12,y:12,width:276,height:146,fill:'none',stroke:'currentColor','stroke-width':2}),
          h('path',{d:'M25 36H270V88 M12 121H60V158 M231 158V128H288',stroke:'currentColor',fill:'none','stroke-width':2,'stroke-dasharray':'5 4'})),
        h('figcaption',null,T('Illustrative floor plan','Схематичный план'),' · ',x.dimensions))),
      panel(rows(stageFacts(x)),action('/calendar?studio='+x.slug,'Open calendar','Открыть календарь'),action('/booking?studio='+x.slug,'Plan this stage','Запланировать смену'))):null;
    const compare=()=>e('div','vs-scroll',h('p',{'data-vs-compare-empty':'',hidden:true},T('Choose stages in the catalogue.','Выберите павильоны в каталоге.')),
      h('table',null,h('thead',null,h('tr',null,...[T('Stage','Павильон'),descriptions.area,descriptions.height,descriptions.crew,descriptions.access,descriptions.rate].map(label=>h('th',{scope:'col'},label)))),
        h('tbody',null,...stages.map(x=>h('tr',{'data-vs-comparison':x.slug},h('th',{scope:'row'},a('/stage-'+x.slug,x.title)),...stageFacts(x).slice(0,5).map(([,v])=>h('td',null,v)))))));
    const library=(items,route)=>grid(...items.map(x=>panel(h('h2',null,a('/'+route+'-'+x.slug,x.title)),h('p',null,x.summary),h('p',null,money(x.price)+' / '+T('shift','смена')),
      action('/booking?'+route+'='+x.slug,'Add to shift','Добавить к смене'))));
    const date=()=>labelled(T('Date','Дата'),h('input',{type:'date',name:'date',required:true}));
    const chooseStage=()=>select('studio',T('Studio','Павильон'),stages.map(x=>[x.slug,x.title]));
    const note=()=>h('div',{'data-vs-message':'',role:'status',class:'vs-message'});
    function planner() {
      return e('section','vs-planner',h('h2',null,T('Production booking','Конструктор смены')),
        h('form',{'data-vs-plan':''},e('div','vs-columns',
          panel(e('div','vs-inputs',chooseStage(),date(),labelled(T('Start time','Начало'),h('input',{name:'start',type:'time',required:true,step:1800})),numeric('crew',T('Crew size','Участники'),1,500,8)),
            h('fieldset',null,h('legend',null,T('Hours by phase','Часы по этапам')),e('div','vs-inputs',
              numeric('setup',T('Setup','Монтаж'),0,12,2),numeric('shoot',T('Shoot','Съёмка'),0.5,16,8),numeric('strike',T('Strike','Демонтаж'),0,12,2))),
            h('fieldset',null,h('legend',null,T('Equipment','Оборудование')),...gear.map(x=>numeric('gear-'+x.slug,x.title+' · '+money(x.price),0,50,0))),
            h('fieldset',null,h('legend',null,T('Services','Услуги')),...services.map(x=>h('label',{class:'vs-check'},h('input',{type:'checkbox',name:'service-'+x.slug}),x.title+' · '+money(x.price))))),
          panel(h('h3',null,T('Booking timeline','Шкала смены')),h('ol',{class:'vs-timeline','data-vs-timeline':''}),h('p',{'data-vs-total':'',class:'vs-total'}),
            note(),h('div',{'data-vs-suggestions':''}),h('button',{class:'vs-button',type:'submit'},T('Check availability & budget','Проверить доступность и смету'))))));
    }
    const estimate=()=>panel(h('div',{'data-vs-estimate':''}),note(),h('div',{'data-vs-suggestions':''}),action('/booking','Edit shift','Изменить смену'),' ',action('/request','Continue as a guest','Продолжить без регистрации'));
    // Exports send the request to the site's lead pipeline; the studio preview keeps the demo flow.
    const lead=ctx.target!=='preview'?(ctx.site.forms||[]).find(f=>f.id==='volume-request'):null;
    const leadAttrs=lead?{'data-lead':lead.id,'data-lead-action':ctx.target==='php'?'/api/form.php':ctx.target==='next'?'/api/lead':lead.endpoint||'',
      'data-lead-csrf':ctx.target==='php'?'php':ctx.target==='next'?'fetch':undefined}:{};
    const request=()=>panel(h('div',{'data-vs-estimate':''}),h('form',{'data-vs-request':'',...leadAttrs},
      ctx.target==='php'&&lead?raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"><input type="hidden" name="_ts" value="<?= time() ?>">'):null,
      lead?h('input',{type:'text',name:'website',tabindex:'-1',autocomplete:'off',hidden:true,'aria-hidden':'true'}):null,
      e('div','vs-inputs',
      ...[['name','Name','Имя','text'],['company','Company','Компания','text'],['email','Work email','Рабочая почта','email']].map(([key,en,ru,type])=>labelled(T(en,ru),h('input',{name:key,type,maxlength:120,required:true,autocomplete:key==='company'?'organization':key}))),
      labelled(T('Production notes','Комментарий'),h('textarea',{name:'notes',maxlength:500}))),
      lead?null:h('label',{class:'vs-check'},h('input',{type:'checkbox',name:'fail'}),T('Simulate a submission error','Сымитировать ошибку отправки')),
      note(),h('div',{'data-vs-suggestions':''}),
      h('button',{class:'vs-button',type:'submit'},ctx.text(section,'volumeAction',p.volumeAction))));
    const calendar=()=>panel(e('div','vs-inputs',chooseStage(),date()),h('div',{'data-vs-calendar':'',class:'vs-slots'}),note(),
      action('/booking','Open shift planner','Открыть конструктор'));
    const confirmation=()=>panel(h('div',{'data-vs-confirmation':''}),action('/history','Open request history','Открыть историю заявок'));
    const help=()=>panel(h('details',null,h('summary',null,T('Is this a real reservation?','Это реальный резерв?')),h('p',null,lead?T('No. A request is not a booking: we confirm availability by email.','Нет. Заявка — не бронирование: доступность мы подтвердим по электронной почте.'):T('This demo uses simulated availability and email previews.','В демо используются примерная доступность и предпросмотр писем.'))),
      h('details',null,h('summary',null,T('How can I change a shift?','Как изменить смену?')),h('p',null,T('Open History and copy the request into the planner.','Откройте историю и скопируйте заявку в конструктор.'))),
      action('/rules','Booking rules','Правила бронирования'));
    const content={
      studios:catalog,compare,equipment:()=>library(gear,'gear'),services:()=>library(services,'service'),calendar,booking:planner,estimate,request,confirmation,
      account:()=>panel(h('div',{'data-vs-history':'recent'}),action('/history','View all requests','Все заявки')),
      history:()=>panel(h('div',{'data-vs-history':''})),
      rules:()=>panel(h('h2',null,rule.title),h('p',null,rule.summary),rows([[T('Minimum shift','Минимальная смена'),rule.minimum+' h'],[T('Opening hours','Часы работы'),rule.opening+':00–'+rule.closing+':00'],[T('Temporary hold','Временный резерв'),rule.holdHours+' h']]),action('/help','Get help','Открыть помощь')),
      help,
    };
    const item=[...gear,...services].find(x=>view==='gear-'+x.slug||view==='service-'+x.slug);
    const viewContent=()=>content[view]?.()??(view.startsWith('stage-')?stage(stages.find(x=>view==='stage-'+x.slug)):item?panel(h('p',null,money(item.price)+' / '+T('shift','смена')),action('/booking?'+(view.startsWith('gear-')?'gear':'service')+'='+item.slug,'Add to shift','Добавить к смене')):null);
    const other=ctx.locale==='ru'?'en':'ru';
    const path=(other===ctx.site.meta.defaultLocale?'':'/'+other)+(view?'/'+view:'')+(ctx.target==='next'&&view?'':'/');
    const runtime={live:!!lead,
      view, locale:ctx.locale, key:ctx.site.meta.name, presets:launch, studios:stages.map(({image:_image,...x})=>x), gear, services,
      rule:{...rule,requested:ctx.str(rule.requested),held:ctx.str(rule.held),confirmed:ctx.str(rule.confirmed)},blocks:collection('blocks'),
      urls:Object.fromEntries(['booking','estimate','request','confirmation','history'].map(x=>[x,ctx.href('/'+x)])),
    };
    const nav=()=>ctx.site.navigation.filter(x=>x.href!=='/booking').map(x=>a(x.href,ctx.str(x.label)));
    return h('section',{class:'volume-studio',lang:ctx.locale,'data-volume-studio':'','data-volume-config':JSON.stringify(runtime),
      'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      e('header','vs-header',a('/','VOLUME STUDIO','vs-brand'),e('nav','vs-nav',...nav()),
        h('details',{class:'vs-menu'},h('summary',null,T('Menu','Меню')),h('nav',null,...nav(),a('/booking',T('Book a studio','Забронировать')))),
        h('a',{class:'vs-language',href:path,hreflang:other,lang:other},other.toUpperCase()),
        a('/booking',ctx.str(ctx.site.navigation.find(x=>x.href==='/booking')?.label)||T('Book a studio','Забронировать'),'vs-book')),
      view?e('div','vs-wrap',intro(),viewContent()):home(),
      e('footer','vs-footer',h('strong',null,'VOLUME STUDIO'),a('/account',T('Account','Кабинет')),a('/rules',T('Rules','Правила')),a('/help',T('Help','Помощь')),
        h('small',null,lead?T('Sample availability and prices.','Примерные цены и доступность.'):T('Demo availability, prices and requests.','Демонстрационные цены, доступность и заявки.'))),
      script?h('script',null,raw(script)):null);
  };
}
