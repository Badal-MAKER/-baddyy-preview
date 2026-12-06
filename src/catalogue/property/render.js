export function makePropertyRenderer(h, raw, styles, script) {
  return (section, ctx) => {
    const id=section.variant, dock=id==='dockline', ru=ctx.locale==='ru';
    const t=(en,russian)=>ru?russian:en;
    const p=section.props, view=String(p.propertyView||'home');
    const list=dock?'properties':'homes', feature=dock?'site-fit':'dates', account=dock?'viewings':'requests';
    const places=dock?'locations':'cities';
    const read=key=>(ctx.site.collections.find(c=>c.id===key)?.items||[]).filter(item=>!item.draft).map(item=>({
      ...item.data,id:item.slug,title:ctx.str(item.data.title),summary:ctx.str(item.data.summary),
    }));
    const rows=read('listings'), locations=read('locations'), scenarios=read('scenarios');
    const rules=read('demo-rules')[0]||{};
    const labels=Object.fromEntries(read('form-labels').map(x=>[x.fieldKey||x.id,x.title]));
    const getLabel=(key,fallback)=>labels[key]||fallback||key;
    const row=rows.find(x=>x.id===p.propertyItem);
    const location=locations.find(x=>x.id===p.propertyItem);
    const linkPath=(slug,query)=>ctx.href('/'+slug)+(query?'?'+new URLSearchParams(query):'');
    const link=(slug,text,classname,query)=>ctx.site.pages.some(page=>page.slug===slug)?h('a',{href:linkPath(slug,query),class:classname},text):null;
    const action=(slug,text,query)=>link(slug,text,'pr-action',query);
    const tag=(name,cls,...body)=>h(name,{class:cls},...body);
    const panel=(...body)=>tag('section','pr-panel',...body);
    const image=(value,extra={})=>value?.src?h('img',{src:ctx.asset(value.src),alt:ctx.str(value.alt),width:value.width,height:value.height,...extra}):null;
    const title=()=>{
      const node=h(ctx.h1Used?'h2':'h1',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
      ctx.h1Used=true;
      return node;
    };
    const description=()=>h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading));
    const button=(text,task,value,cls='pr-action')=>h('button',{type:'button',class:cls,'data-pr-task':task,'data-pr-value':value},text);
    const submit=(text)=>h('button',{type:'submit',class:'pr-action'},text,' →');
    const out=(key)=>h('div',{'data-pr-output':key,role:['availability','quote','fit','count','status'].includes(key)?'status':undefined});
    const input=(name,attrs={},label)=>h('label',null,h('span',null,getLabel(name,label)),h('input',{name,...attrs}));
    const select=(name,items,label)=>h('label',null,h('span',null,getLabel(name,label)),
      h('select',{name},h('option',{value:''},t('Any','Любой вариант')),...items.map(([value,text])=>h('option',{value},text))));
    const check=(name,label)=>h('label',{class:'pr-check'},h('input',{name,type:'checkbox'}),getLabel(name,label));
    const dates=()=>[input('start',{type:'date'}),input('end',{type:'date'})];
    const city=()=>select('city',locations.filter(x=>!x.parent).map(x=>[x.id,x.title]));
    const zone=()=>select('zone',locations.filter(x=>dock||x.parent).map(x=>[x.id,x.title]));
    const currency=/^[A-Z]{3}$/.test(rules.currency)?rules.currency:'USD';
    const money=value=>new Intl.NumberFormat(ctx.locale,{style:'currency',currency,maximumFractionDigits:dock?2:0}).format(value);
    const priceText=item=>Number.isFinite(item.price)?money(item.price)+(dock?t(' / m² / month',' / м² / мес.'):t(' / month',' / мес.')):t('Rate on request','Ставка по запросу');
    const fields=(...children)=>tag('div','pr-fields',...children);
    const grid=(...children)=>tag('div','pr-grid',...children);
    const number=(name,attrs={})=>input(name,{type:'number',min:0,step:'any',...attrs});
    const fitFields=()=>['area','height','docks','power','available','access'].map(name=>tag('div','pr-fit-field',
      name==='available'?input(name,{type:'date'}):name==='access'?check(name):number(name,name==='docks'?{step:1}:{}),
      h('label',{class:'pr-check'},h('input',{type:'checkbox',name:'required-'+name}),t('Required','Обязательно'))));
    const actions=(...children)=>tag('div','pr-actions',...children);
    const fact=(label,value)=>tag('div','',h('dt',null,label),h('dd',null,value??t('Check with the broker','Уточнить у брокера')));
    const facts=item=>tag('dl','pr-facts',
      fact(t('Area','Площадь'),item.area+' m²'),
      ...(dock?[fact(getLabel('height'),item.height!=null?item.height+' m':null),fact(getLabel('docks'),item.docks),fact(getLabel('power'),item.power!=null?item.power+' kW':null),fact(getLabel('access'),item.access==null?null:item.access?t('Available','Есть'):t('Unavailable','Нет'))]:
        [fact(getLabel('rooms'),item.rooms),fact(t('Minimum stay','Минимальный срок'),item.minimum+' '+t('nights','ночей')),fact(getLabel('desk'),item.desk?t('Included','Есть'):t('No','Нет')),fact(getLabel('laundry'),item.laundry?t('Included','Есть'):t('No','Нет')),fact(getLabel('pets'),item.pets?t('Allowed','Разрешены'):t('Not allowed','Запрещены'))]));
    const card=(item,filtered=false)=>h('article',{class:'pr-card','data-pr-listing':filtered?item.id:undefined},
      link(item.id,image(item.image,{loading:view==='home'?'eager':'lazy'}),'pr-card-photo'),
      tag('div','pr-card-copy',
        h('h3',null,link(item.id,item.title)),
        tag('p','pr-rate',priceText(item)),
        h('p',null,item.summary),
        filtered? h('p',{'data-pr-row-status':''}):null,
        actions(button(t('Save','В избранное'),'save',item.id,'pr-quiet'),button(t('Compare','Сравнить'),'compare',item.id,'pr-quiet'))));
    const locationCards=(items,prefix='area-')=>grid(...items.map(item=>tag('article','pr-card',
      link(prefix+item.id,image(item.image,{loading:'lazy'}),'pr-card-photo'),
      tag('div','pr-card-copy',h('h3',null,link(prefix+item.id,item.title)),h('p',null,item.summary),link(prefix+item.id,t('Explore','Открыть')+' →')))));
    const quick=()=>h('form',{'data-pr-form':dock?'fit-quick':'search',class:'pr-quick',novalidate:true},
      fields(...(dock?[number('area'),number('height'),number('docks',{step:1})]:[city(),...dates()])),
      submit(h('span',ctx.field(section,'projectAction'),ctx.text(section,'projectAction',p.projectAction))),out('status'));
    const home=()=>[
      tag('div','pr-hero',tag('div','pr-hero-copy',title(),description()),
        image(p.image,{fetchpriority:'high','data-wb-field':ctx.editable?section.id+'|image':undefined}),
        dock?null:tag('aside','pr-hero-note',h('h2',null,t('Furnished monthly stays','Меблированное жильё на месяц')),
          h('p',null,t('Move-in ready homes','Всё готово к въезду')),h('p',null,t('Stay for weeks or months','На недели и месяцы')))),
      quick(),
      tag('section','pr-wrap',
        tag('div','pr-between',h('h2',null,t(dock?'Explore properties':'Featured apartments',dock?'Посмотрите площадки':'Меблированные квартиры')),link(list,t('See all','Смотреть все')+' →')),
        grid(...rows.slice(0,2).map(item=>card(item)),dock?panel(h('h3',null,t('Inspect the site plan','Изучите схему площадки')),
          image(rows[0]?.plan),rows[0]?link(rows[0].id+'-plan',t('Open site plan','Посмотреть схему')+' →'):null):
          panel(h('h3',null,t('Total for your dates','Стоимость на ваши даты')),out('quote'),rows.length?h('a',{href:linkPath('cost'),class:'pr-action','data-pr-cost-link':''},t('Full price breakdown','Посмотреть полную стоимость')):null)),
        actions(action(feature,t(dock?'Check your site fit':'A six-week relocation',dock?'Проверить склад под мой процесс':'Переезд на 6 недель'),dock?{example:1}:{example:1}),
          link(dock?'use-cases':'how-it-works',t(dock?'Use cases':'How it works',dock?'Отраслевые сценарии':'Как это работает')))),
    ];
    const prepareFilters=()=>h('form',{'data-pr-form':'filters',novalidate:true},
      fields(...(dock?[select('type',[['warehouse',t('Warehouse','Склад')],['industrial',t('Industrial','Производственное помещение')]]),zone(),number('area'),number('maxArea'),number('height'),number('docks'),number('power'),number('price'),input('available',{type:'date'}),check('access')]:
        [city(),zone(),...dates(),number('budget'),number('rooms',{step:1}),number('minimum'),check('desk'),check('laundry'),check('pets')]),
        select('sort',[['price',t('Price, low to high','Сначала дешевле')],['area',t('Largest area','Сначала больше площадь')]],t('Sort','Сортировка'))),
      actions(submit(t('Apply filters','Применить фильтры')),button(t('Reset filters','Сбросить фильтры'),'reset',null,'pr-quiet')),out('status'));
    const listing=()=>[
      h('details',{class:'pr-filter',open:true},h('summary',null,t('Filters and sorting','Фильтры и сортировка')),prepareFilters()),
      out('count'),out('alternative'),h('div',{class:'pr-grid','data-pr-list':''},...rows.map(item=>card(item,true))),
      actions(action('compare',t('Open comparison','Открыть сравнение')),link('saved',t('Saved properties','Избранные объекты'))),
    ];
    const dateEditor=()=>h('form',{'data-pr-form':'dates',novalidate:true},fields(city(),...dates()),submit(t('Check dates','Проверить даты')),out('status'));
    const gallery=item=>tag('section','pr-gallery',image(item.image),button(t('Open gallery','Открыть галерею'),'gallery',null,'pr-quiet'),
      h('dialog',{'data-pr-dialog':'', 'aria-label':t('Property gallery','Галерея объекта')},
        button(t('Close gallery','Закрыть галерею'),'close-gallery',null,'pr-quiet'),
        tag('div','pr-gallery-grid',image(item.image),image(item.gallery))));
    const detail=()=>!row?panel(h('p',null,t('This property is unavailable.','Объект недоступен.')),action(list,t('Return to catalogue','Вернуться в каталог'))):
      tag('div','pr-layout',gallery(row),panel(h('h2',null,row.title),h('p',null,row.summary),tag('p','pr-rate',priceText(row)),facts(row),
        out(dock?'fit':'availability'),dock?null:out('calendar'),dock?null:out('alternative'),dock?null:out('quote'),
        actions(action('request',t(dock?'Request a site tour':'Request these dates',dock?'Запросить осмотр':'Запросить эти даты'),{item:row.id}),
          action(dock?row.id+'-plan':feature,t(dock?'View site plan':'Change dates',dock?'Посмотреть схему':'Изменить даты'),{item:row.id})),
        actions(button(t('Save','В избранное'),'save',row.id,'pr-quiet'),button(t('Compare','Сравнить'),'compare',row.id,'pr-quiet'),
          link(dock?'contact':'terms',t(dock?'Contact the broker':'Stay terms',dock?'Связаться с брокером':'Условия проживания'),null,{item:row.id}))));
    const fit=()=>[h('form',{'data-pr-form':'fit',class:'pr-panel',novalidate:true},fields(...fitFields()),
      select('units',[['metric',t('Metric','Метрическая')],['imperial',t('US customary','Футы и кв. футы')]],t('Units','Единицы измерения')),
      submit(t('Check requirements','Проверить требования')),out('status')),
      out('fit-list'),actions(action(list,t('Open catalogue','Открыть каталог')),action('compare',t('Compare properties','Сравнить объекты')))];
    // Exports send the request to the site's lead pipeline; the studio preview has no server and keeps the demo flow.
    const lead=ctx.target!=='preview'?(ctx.site.forms||[]).find(f=>f.id==='property-request'):null;
    const leadAttrs=lead?{'data-pr-lead':lead.id,
      'data-pr-action':ctx.target==='php'?'/api/form.php':ctx.target==='next'?'/api/lead':lead.endpoint||'',
      'data-pr-csrf':ctx.target==='php'?'php':ctx.target==='next'?'fetch':undefined}:{};
    const request=()=>tag('div','pr-layout',panel(h('h2',null,t('Your selection','Ваш выбор')),out('selection'),
      action(dock?feature:'dates',t(dock?'Edit requirements':'Edit dates',dock?'Изменить требования':'Изменить даты'),row?{item:row.id}:undefined)),
      panel(h('form',{'data-pr-form':'request',novalidate:true,...leadAttrs},
        ctx.target==='php'&&lead?raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"><input type="hidden" name="_ts" value="<?= time() ?>">'):null,
        lead?h('input',{type:'text',name:'website',tabindex:'-1',autocomplete:'off',hidden:true,'aria-hidden':'true'}):null,
        fields(input('name',{maxlength:100,autocomplete:'name',required:true}),
          dock?input('company',{maxlength:120,autocomplete:'organization'}):null,
          input('email',{type:'email',maxlength:160,autocomplete:'email',required:true})),
        dock?out('slots'):null,h('label',null,getLabel('notes'),h('textarea',{name:'notes',rows:5,maxlength:600})),
        lead?null:check('simulate',t('Simulate a failed submission once','Один раз сымитировать ошибку отправки')),
        lead?null:check('changed',t('Simulate changed availability once','Один раз сымитировать изменение доступности')),
        out('status'),submit(lead?ctx.str(lead.submitLabel):t('Send demo request','Отправить демо-заявку')))));
    const questions=dock?[
      [t('Does a match certify the building?','Совпадение подтверждает пригодность здания?'),t('No. The check compares entered values with illustrative listing data.','Нет. Проверка сопоставляет требования с иллюстративными данными объявления.')],
      [t('How do I ask about an unknown value?','Как уточнить неизвестный параметр?'),t('Add the item to the broker questions and open a tour request.','Добавьте параметр в вопросы брокеру и откройте заявку на осмотр.')],
    ]:[
      [t('Does a request hold my apartment?','Заявка резервирует квартиру?'),lead?t('No. A request is not a booking: we confirm availability by email.','Нет. Заявка — не бронирование: доступность мы подтвердим по электронной почте.'):t('No. The confirmation records your demo request only.','Нет. Подтверждение фиксирует только демонстрационный запрос.')],
      [t('What happens when a day is busy?','Что будет, если день занят?'),t('Compare a continuous alternative in this home or an available home on your dates.','Сравните свободный непрерывный период в этой квартире или другой объект на ваши даты.')],
    ];
    const pages={
      list:listing, detail,
      feature:()=>dock?fit():[panel(dateEditor(),out('availability')),panel(out('calendar'),out('alternative'),actions(action(list,t('See available homes','Посмотреть доступные квартиры')),action('cost',t('Price breakdown','Разбивка стоимости'))))],
      compare:()=>panel(out('compare'),actions(button(t('Share comparison','Поделиться сравнением'),'share'),action('request',t(dock?'Send selection to a broker':'Request these dates',dock?'Отправить подборку брокеру':'Запросить эти даты'))),out('status')),
      saved:()=>[out('saved-empty'),h('div',{class:'pr-grid','data-pr-saved':''},...rows.map(x=>h('div',{'data-pr-saved-id':x.id},card(x)))),
        actions(action('compare',t('Open comparison','Открыть сравнение')),action(list,t('Browse properties','Смотреть объекты')))],
      locations:()=>locationCards(locations),
      location:()=>location?tag('div','pr-layout',image(location.image),panel(h('p',null,location.summary),
        action(list,t('Browse properties here','Посмотреть объекты здесь'),{[dock||location.parent?'zone':'city']:location.id}),
        locationCards(locations.filter(x=>x.parent===location.id)),grid(...rows.filter(x=>x.zone===location.id||locations.some(place=>place.id===x.zone&&place.parent===location.id)).map(item=>card(item))))):null,
      uses:()=>locationCards(scenarios,''),
      use:()=>{const use=scenarios.find(x=>x.id===p.propertyItem);return use?tag('div','pr-layout',image(use.image),panel(h('p',null,use.summary),action(feature,t('Use these requirements','Взять эти требования'),{preset:use.id}))):null;},
      plan:()=>row?tag('div','pr-layout',image(row.plan),panel(h('h2',null,t('Illustrative layout','Иллюстративная схема')),
        h('p',null,t('The shaded block shows the building, the lower edge shows the gates and the surrounding area is for access.','Окрашенный блок обозначает здание, снизу показаны ворота, снаружи — подъезд.')),
        facts(row),h('a',{href:ctx.target==='preview'?'/assets/docs/'+row.id+'-passport.txt':ctx.asset('/assets/docs/'+row.id+'-passport.txt'),download:row.id+'-passport.txt',class:'pr-quiet'},t('Download demo property passport','Скачать демо-паспорт объекта')),action(row.id,t('Back to property','К объекту')))):null,
      cost:()=>panel(out('quote'),actions(action(feature,t('Change dates','Изменить даты')),action('request',t('Request these dates','Запросить эти даты')))),
      request,
      confirmation:()=>panel(out('confirmation'),action(account,t('Open request history','Открыть историю заявок'))),
      account:()=>panel(out('history'),out('status'),link('contact',t('Get support','Связаться с поддержкой'))),
      help:()=>panel(...questions.map(([question,answer])=>h('details',null,h('summary',null,question),h('p',null,answer))),action('contact',t('Contact support','Связаться с поддержкой'))),
      contact:()=>panel(out('context'),h('p',null,lead?t('Use the request form to attach the current selection or reference.','Используйте форму заявки, чтобы приложить подборку или номер заявки.'):t('Use the demo request form to attach the current selection or reference.','Используйте демо-форму, чтобы приложить подборку или номер заявки.')),action('request',t('Open request form','Открыть форму заявки'))),
      guide:()=>grid(panel(h('h2',null,t('1. Choose your dates','1. Выберите даты')),action('dates',t('Open calendar','Открыть календарь'))),
        panel(h('h2',null,t('2. Review your estimate','2. Проверьте стоимость')),action('cost',t('Open breakdown','Открыть разбивку'))),
        panel(h('h2',null,t('3. Send a request','3. Отправьте запрос')),action('request',t('Start request','Открыть форму')))),
      terms:()=>panel(h('h2',null,t('Minimum stays and changes','Минимальный срок и изменения')),
        h('p',null,t('The minimum applies to the whole uninterrupted period. Changing your dates recalculates rent and fees before you confirm.','Минимальный срок относится ко всему непрерывному периоду. При смене дат аренда и сборы пересчитываются перед подтверждением.')),
        h('p',null,t('A refundable deposit is shown separately. The demonstration does not collect payment.','Возвратный депозит указан отдельно. В демо оплата не взимается.')),action('dates',t('Check your dates','Проверить даты'))),
    };
    const other=ru?'en':'ru',slug=ctx.page.slug;
    const alternate=(other===ctx.site.meta.defaultLocale?'':'/'+other)+(slug?'/'+slug:'')+(ctx.target==='next'&&slug?'':'/');
    const links=()=>ctx.site.navigation.map(item=>h('a',{href:ctx.href(item.href)},ctx.str(item.label)));
    const photoFree=({image:_image,gallery:_gallery,plan:_plan,...item})=>item;
    const cfg={id,projectId:ctx.site.id,locale:ctx.locale,live:!!lead,view, list, feature, account, item:p.propertyItem,
      rows:rows.map(photoFree),locations:locations.map(photoFree),currency,labels,
      status:['received','review','alternative','confirmed','closed'].map(key=>ctx.str(rules[key])),
      urls:Object.fromEntries(ctx.site.pages.map(page=>[page.slug,linkPath(page.slug)])),
    };
    const colors=ctx.site.theme.colors;
    // React (Next export) takes style as an object; the HTML/PHP renderer takes the CSS string.
    const theme='--pr-surface:'+colors.surface+';--pr-ink:'+colors.text+';--pr-primary:'+colors.primary+';--pr-accent:'+colors.accent+';--pr-secondary:'+colors.secondary;
    return h('section',{class:'pr-site '+(dock?'pr-dock':'pr-stay'),lang:ctx.locale,style:ctx.target==='next'?Object.fromEntries(theme.split(';').map(pair=>pair.split(':'))):theme,'data-b2b-project':'',
      'data-property-config':JSON.stringify(cfg),'data-wb-section':ctx.editable?section.id:undefined},
      styles?h('style',null,raw(styles)):null,
      tag('header','pr-header',link('',ctx.site.meta.name,'pr-brand'),
        h('nav',{class:'pr-nav','aria-label':t('Main navigation','Главная навигация')},...links()),
        h('details',{class:'pr-mobile'},h('summary',null,t('Menu','Меню')),h('nav',null,...links(),link(account,t('My requests','Мои заявки')))),
        link(account,t(dock?'My viewings':'My requests',dock?'Мои осмотры':'Мои заявки'),'pr-account'),
        h('a',{href:alternate,lang:other,hreflang:other,class:'pr-lang'},other.toUpperCase())),
      view==='home'?home():tag('div','pr-wrap',tag('div','pr-intro',title(),description()),pages[view]?.()),
      tag('footer','pr-footer',h('strong',null,ctx.site.meta.name),link(places,t('Locations','Локации')),link('help',t('Help','Помощь')),
        link('contact',t('Contact','Контакты')),h('small',null,t('Demonstration · sample properties and prices','Демонстрация · вымышленные объекты и цены'))),
      script?h('script',null,raw(script)):null);
  };
}
