export function makeProjectRenderer(h, raw, styles, script) {
  return (section, ctx) => {
    const id = section.variant;
    const energy = id === 'gridform-energy';
    const ru = ctx.locale === 'ru';
    const L = (en, rus) => ru ? rus : en;
    // Exports send the request to the site's lead pipeline; the studio preview keeps the demo flow.
    const lead=ctx.target!=='preview'?(ctx.site.forms||[]).find(f=>f.id==='project-request'):null;
    const leadAttrs=lead?{'data-lead':lead.id,'data-lead-action':ctx.target==='php'?'/api/form.php':ctx.target==='next'?'/api/lead':lead.endpoint||'',
      'data-lead-csrf':ctx.target==='php'?'php':ctx.target==='next'?'fetch':undefined}:{};
    const p = section.props;
    const view = String(p.projectView || 'home');
    const mainSlug = energy ? 'calculator' : 'brief';
    const listSlug = energy ? 'solutions' : 'systems';
    const requestSlug = energy ? 'assessment' : 'request';
    const parent = { systems:listSlug, cases:'projects', sectors:'industries', services:'services' };
    const group = key => (ctx.site.collections.find(c => c.id === key)?.items || []).filter(row => !row.draft).map(row => ({
      ...row.data, id:row.slug, title:ctx.str(row.data.title), summary:ctx.str(row.data.summary),
      contents:ctx.str(row.data.contents),
    }));
    const systems = group('systems'), cases = group('cases'), services = group('services'), sectors = group('sectors');
    const data = {systems,cases,services,sectors};
    const rule = group('rules')[0] || {};
    const labels = Object.fromEntries(group('form-labels').map(row=>[row.id,row.title]));
    const labelFor = (name,label) => labels[name] || label;
    const hasPage = slug => ctx.site.pages.some(page => page.slug === slug);
    const url = (slug, params) => ctx.href('/' + slug) + (params ? '?' + new URLSearchParams(params) : '');
    const tag = (name, className, ...body) => h(name, {class:className}, ...body);
    const box = (...body) => tag('section','bp-panel',...body);
    const link = (slug, label, className, params) => hasPage(slug) ? h('a',{href:url(slug,params),class:className},label) : null;
    const action = (slug, label, params) => link(slug,label,'bp-action',params);
    const img = (photo, extra={}) => photo?.src ? h('img',{
      src:ctx.asset(photo.src), alt:ctx.str(photo.alt), width:photo.width, height:photo.height, ...extra,
    }) : null;
    const money = value => new Intl.NumberFormat(ctx.locale,{style:'currency',currency:'USD',maximumFractionDigits:0}).format(Number(value)||0);
    const headline = () => {
      const node = h(ctx.h1Used ? 'h2' : 'h1',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
      ctx.h1Used = true;
      return node;
    };
    const subhead = () => h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading));
    const input = (name,label,attrs={}) => h('label',null,h('span',null,labelFor(name,label)),h('input',{name,...attrs}));
    const select = (name,label,options) => h('label',null,h('span',null,labelFor(name,label)),
      h('select',{name},...options.map(([id,label])=>h('option',{value:id},label))));
    const button = (label,attrs={}) => h('button',{type:'button',class:'bp-action',...attrs},label);
    const output = key => h('div',{'data-bp-output':key});
    const status = () => h('p',{role:'status','aria-live':'polite','data-bp-status':'',class:'bp-status'});
    const footLabel = lead ? L('Sample prices and estimates','Примерные цены и расчёты') : L('Demonstration · no real orders or messages','Демонстрация · без реальных заказов и отправок');
    const viewLink = (key,row) => parent[key]+'-'+row.id;
    const area = row => Number(row.width)*Number(row.depth);
    const details = rows => h('dl',{class:'bp-facts'},...rows.map(([label,value])=>tag('div','',h('dt',null,label),h('dd',null,value))));
    const shape = row => h('svg',{viewBox:'0 0 104 72',width:104,height:72,'aria-hidden':'true'},
      h('path',{d:row.category==='island'?'M5 43L53 19L99 42L52 67Z':'M5 43L53 19L99 42L52 67Z M5 43V22L53 2V19 M53 2L99 25V42',fill:'none',stroke:'currentColor','stroke-width':'2'}),
      h('path',{d:'M6 43L53 20L98 42L52 66Z',fill:'var(--bp-primary)',opacity:'.8'}));
    const card = (key,row) => h('article',{class:'bp-card','data-bp-card':row.id,'data-area':area(row)||undefined,'data-sides':row.sides},
      tag('div','bp-card-copy',
        tag('div','bp-card-title',h('h3',null,link(viewLink(key,row),row.title) || row.title),!energy && key==='systems'?shape(row):null),
        h('p',null,row.summary),
        row.price!==undefined?h('p',{class:'bp-small'},L('Demo from','Демо от'),' ',money(row.price)):null),
      img(row.image,{loading:view==='home'?'eager':'lazy'}),
      tag('div','bp-card-link',link(viewLink(key,row),L('View details','Подробнее')+' →')) );
    const cards = (key, rows) => tag('div','bp-cards',...rows.map(row=>card(key,row)));
    const miniChart = () => h('figure',{class:'bp-hero-graph','aria-label':L('Illustrative energy cost trend','Демонстрационная динамика затрат')},
      h('figcaption',null,L('Illustrative energy cost index','Демонстрационный индекс затрат')),
      h('svg',{viewBox:'0 0 510 112',width:510,height:112,'aria-hidden':'true'},
        h('path',{d:'M4 20H507 M4 50H507 M4 80H507 M4 110H507',stroke:'currentColor',opacity:'.29',fill:'none'}),
        h('path',{d:'M4 60L49 52L101 57L157 66L214 63L273 60L333 69L394 66L452 71L505 73',stroke:'var(--bp-accent)','stroke-width':'3','stroke-dasharray':'8 8',fill:'none'}),
        h('path',{d:'M4 62L49 66L101 62L157 73L214 76L273 79L333 76L394 88L452 91L505 100',stroke:'var(--bp-primary)','stroke-width':'3',fill:'none'})));
    const home = () => [
      tag('section','bp-hero',
        tag('div','bp-hero-copy',
          tag('p','bp-kicker',L(energy?'Commercial solar & storage':'Design • Build • Install',energy?'Коммерческая генерация и накопители':'Дизайн • Производство • Монтаж')),
          headline(),subhead(),
          tag('div','bp-actions',action(mainSlug,h('span',ctx.field(section,'projectAction'),ctx.text(section,'projectAction',p.projectAction),' →')),
            energy ? link('projects',L('View projects','Посмотреть проекты'),'bp-outline') : null),
          energy ? miniChart() : tag('ul','bp-hero-tags',...[L('Modular builds','Модульные конструкции'),L('Custom graphics','Графика под бренд'),L('On-site assembly','Монтаж на площадке')].map(x=>h('li',null,x)))),
        img(p.image,{'data-wb-field':ctx.editable?section.id+'|image':undefined,fetchpriority:'high'})),
      energy ? tag('section','bp-energy-quick',
        tag('div','',h('p',{class:'bp-kicker'},L('Scenario calculator','Калькулятор сценариев')),
          h('h2',null,L('Model the business case','Смоделируйте сценарий')),
          h('p',null,L('Run a demonstration estimate for one site or a network.','Оцените один объект или целую сеть в демо.'))),
        h('form',{'data-bp-quick':'',class:'bp-panel'},
          tag('div','bp-fields',input('annual',L('Annual electricity use, kWh','Годовое потребление, кВт⋅ч'),{type:'number',min:1,max:1e10,value:1200000,required:true}),
            input('count',L('Sites','Объекты'),{type:'number',min:1,max:12,value:1,required:true}),
            select('scenario',L('Starting scenario','Начальный сценарий'),[['storage',L('Solar + storage','Генерация + накопитель')],['solar',L('Solar only','Только генерация')]])),
          h('button',{type:'submit',class:'bp-action'},L('Open calculator','Открыть калькулятор')+' →'))) : null,
      tag('section','bp-home-cards',
        tag('div','bp-section-head',h('h2',null,L(energy?'Energy solutions':'Stand footprints',energy?'Энергетические решения':'Форматы стендов')),
          link(listSlug,L('View all','Смотреть все')+' →')), cards('systems',systems)),
      tag('section','bp-wrap',tag('div','bp-section-head',h('h2',null,L('Selected projects','Избранные проекты')),link('projects',L('View all','Смотреть все')+' →')),cards('cases',cases)),
    ];
    const listing = key => [
      key==='systems'&&!energy ? tag('div','bp-fields bp-filter',
        input('maxArea',L('Maximum area, m²','Максимальная площадь, м²'),{type:'number',min:1,'data-bp-filter':''}),
        select('sides',L('Open sides','Открытые стороны'),[['',L('Any','Все')],['1','1'],['2','2'],['4','4']]),
        button(L('Reset filters','Сбросить фильтры'),{'data-bp-action':'reset-filters'})) : null,
      h('p',{hidden:true,role:'status','data-bp-empty':''},L('No stand matches these filters. Try a larger area or reset the filters.','Стенды не найдены. Увеличьте площадь или сбросьте фильтры.')),
      cards(key,data[key]),
    ];
    const current = key => data[key].find(x=>x.id===p.projectItem);
    const itemDetail = key => {
      const row = current(key);
      if(!row) return box(h('p',null,L('This item is unavailable.','Эта позиция недоступна.')),link(parent[key],L('Back to catalogue','Вернуться в каталог')));
      const config = !energy && key==='systems'?details([
        [L('Footprint','Площадь'),area(row)+' m²'],[L('Open sides','Открытые стороны'),row.sides],
        [L('Included','В комплекте'),row.contents],[L('Demo lead time','Демо-срок'),row.lead+' '+L('days','дн.')],
      ]):null;
      const params = energy ? {preset:key==='sectors'?row.id:row.category||'warehouse',...(row.id==='storage'?{scenario:'storage'}:{})}
        : key==='cases'?{project:row.id}:key==='services'?{service:row.id}:{stand:row.id};
      return tag('div','bp-split',row.image?box(img(row.image)):null,box(h('p',null,row.summary),config,
        row.price!==undefined?h('p',null,L('Demo from','Демо от'),' ',money(row.price)):null,
        action(mainSlug,key==='cases'&&!energy?L('Adapt to another show','Адаптировать для другой выставки'):L(energy?'Model this scenario':'Use in my brief',energy?'Смоделировать сценарий':'Добавить в бриф'),params)));
    };
    const formGroup = (index,legend,...children) => h('fieldset',{'data-bp-step':index,hidden:index!==0},h('legend',{tabindex:'-1'},legend),...children);
    const brief = () => h('form',{'data-bp-brief':'',novalidate:true,class:'bp-panel'},
      h('ol',{class:'bp-steps'},...[L('Date & venue','Дата и площадка'),L('Footprint','Размеры'),L('Options & files','Услуги и файлы'),L('Estimate','Смета')]
        .map((label,i)=>h('li',{'data-bp-step-label':i,'aria-current':i===0?'step':undefined},h('span',null,i+1),h('strong',null,label)))),
      formGroup(0,L('Date and venue','Дата и площадка'),tag('div','bp-fields',
        input('event',L('Event name','Название мероприятия'),{maxlength:120,required:true}),
        input('venue',L('Venue and city','Площадка и город'),{maxlength:120,required:true}),
        input('date',L('Show opens','Начало выставки'),{type:'date',required:true}),
        input('end',L('Show closes','Окончание выставки'),{type:'date',required:true}))),
      formGroup(1,L('Stand footprint','Размеры стенда'),tag('div','bp-fields',
        select('stand',L('Stand system','Конструкция'),systems.map(x=>[x.id,x.title])),
        input('width',L('Available width, m','Доступная ширина, м'),{type:'number',min:1,max:100,step:0.1,required:true}),
        input('depth',L('Available depth, m','Доступная глубина, м'),{type:'number',min:1,max:100,step:0.1,required:true}))),
      formGroup(2,L('Services and files','Услуги и файлы'),
        tag('div','bp-options',...services.map(x=>h('label',null,h('input',{type:'checkbox',name:'option',value:x.id}),tag('span','',x.title,' · ',money(x.price))))),
        tag('div','bp-fields',
          select('zone',L('Primary zone','Основная зона'),[['display',L('Product display','Показ продукта')],['meeting',L('Meetings','Переговоры')],['demo',L('Live demonstrations','Демонстрации')]]),
          select('attachment',L('Demo attachment','Демонстрационное вложение'),[['',L('No attachment','Без вложения')],['plan',L('Example floor plan','Пример плана')],['brand',L('Example brand book','Пример брендбука')],['invalid',L('Simulate upload failure','Сымитировать сбой загрузки')]])),
        h('p',{class:'bp-small'},L('Sample attachments are simulated. Your files never leave this page.','Доступны тестовые вложения. Реальные файлы не передаются.'))),
      formGroup(3,L('Review your estimate','Проверьте смету'),output('estimate')),
      status(),tag('div','bp-actions',
        button(L('Back','Назад'),{'data-bp-action':'previous-step',hidden:true}),
        h('button',{type:'submit',class:'bp-action','data-bp-next':''},L('Continue','Продолжить')+' →')) );
    const calculate = () => [
      tag('div','bp-split bp-calculator',box(h('h2',null,L('Site inputs','Параметры объекта')),
        h('form',{'data-bp-calculator':'',novalidate:true},
          output('site-select'),
          tag('div','bp-fields',
            input('name',L('Site name','Название объекта'),{maxlength:100,required:true}),
            input('annual',L('Annual consumption, kWh','Годовое потребление, кВт⋅ч'),{type:'number',min:0,max:1e10,step:'any',required:true}),
            input('tariff',L('Electricity tariff, USD/kWh','Тариф, USD/кВт⋅ч'),{type:'number',min:0,max:100,step:'any',required:true}),
            input('solar',L('Solar system, kW','Мощность генерации, кВт'),{type:'number',min:0,max:1e6,step:'any',required:true}),
            input('battery',L('Battery, kWh','Ёмкость накопителя, кВт⋅ч'),{type:'number',min:0,max:1e6,step:'any',required:true})),
          status(),tag('div','bp-actions',button(L('Add site','Добавить объект'),{'data-bp-action':'add-site'}),
            button(L('Remove this site','Удалить объект'),{'data-bp-action':'remove-site'}),
            h('button',{type:'submit',class:'bp-action'},L('Compare scenarios','Сравнить сценарии')+' →')))),
        box(output('comparison'),action(requestSlug,L('Request a site assessment','Запросить обследование')))),
    ];
    const estimate = () => box(output('estimate'),status(),tag('div','bp-actions',
      link('brief',L('Edit brief','Изменить бриф'),'bp-outline'),action(requestSlug,L('Continue to request','Перейти к заявке'))));
    const comparison = () => box(output('comparison'),tag('div','bp-actions',
      link('calculator',L('Edit site inputs','Изменить исходные данные'),'bp-outline'),
      action('portfolio',L('Which site first?','Какой объект модернизировать первым?')),action(requestSlug,L('Request a site assessment','Запросить обследование'))));
    const portfolio = () => box(output('portfolio'),status(),tag('div','bp-actions',
      button(L('Save scenario summary','Сохранить сводку'),{'data-bp-action':'save-summary'}),action(requestSlug,L('Request an assessment','Запросить обследование')),link('account',L('Open workspace','Открыть кабинет'))));
    const request = () => tag('div','bp-split',
      box(energy?output('request-sites'):output('estimate')),
      box(h('form',{'data-bp-request':'',novalidate:true,...leadAttrs},
        ctx.target==='php'&&lead?raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"><input type="hidden" name="_ts" value="<?= time() ?>">'):null,
        lead?h('input',{type:'text',name:'website',tabindex:'-1',autocomplete:'off',hidden:true,'aria-hidden':'true'}):null,
        h('h2',null,L('Project contact','Контакт по проекту')),
        tag('div','bp-fields',input('company',L('Company','Компания'),{maxlength:120,required:true,autocomplete:'organization'}),
          input('contact',L('Contact name','Контактное лицо'),{maxlength:120,required:true,autocomplete:'name'}),
          input('email',L('Work email','Рабочая почта'),{type:'email',maxlength:160,required:true,autocomplete:'email'})),
        h('label',null,labelFor('notes',L('Notes','Примечания')),h('textarea',{name:'notes',maxlength:500,rows:3})),
        energy?select('scenario',L('Preferred scenario','Выбранный сценарий'),[['baseline',L('Current baseline','Текущий вариант')],['solar',L('Solar only','Только генерация')],['storage',L('Solar + storage','Генерация + накопитель')]]):null,
        lead?null:h('label',{class:'bp-check'},h('input',{type:'checkbox',name:'simulate'}),L('Simulate a submission error','Сымитировать сбой отправки')),
        status(),h('button',{type:'submit',class:'bp-action'},lead?L('Send request','Отправить заявку'):labelFor('submit',L('Send demo request','Отправить демо-заявку'))))));
    const faq = () => box(
      ...[[L('Is this a real quotation?','Это настоящее предложение?'),L('The site models the workflow with sample data. It does not send orders or emails.','Сайт показывает сценарий на примерах. Заказы и письма не отправляются.')],
        [L('How do I revisit a project?','Как вернуться к проекту?'),lead?L('Open the workspace to view requests sent from this device and reuse their inputs.','Откройте кабинет, чтобы просмотреть заявки, отправленные с этого устройства, и использовать их параметры.'):L('Open the workspace to view demo requests and reuse their inputs.','Откройте кабинет, чтобы просмотреть демо-заявки и использовать их параметры.')],
        [L('What happens when inputs change?','Что произойдёт при изменении данных?'),L('The current draft is updated. Previously submitted requests retain their original snapshot.','Черновик обновится. Отправленные заявки сохранят первоначальные данные.')]]
        .map(([question,answer])=>h('details',null,h('summary',null,question),h('p',null,answer))),
      action(requestSlug,L('Open contact form','Открыть форму связи')));
    const pages = {
      systems:()=>listing('systems'), cases:()=>listing('cases'), sectors:()=>listing('sectors'), services:()=>listing('services'),
      system:()=>itemDetail('systems'), case:()=>itemDetail('cases'), sector:()=>itemDetail('sectors'), service:()=>itemDetail('services'),
      brief, estimate, calculator:calculate, comparison, portfolio, request,
      confirmation:()=>box(output('confirmation'),action('account',L('Open workspace','Открыть кабинет'))),
      history:()=>box(output('history'),link('history',L('Request history','История заявок'))),
      help:faq, contact:()=>box(subhead(),action(requestSlug,L('Start a request','Открыть заявку')),link('help',L('Get help','Помощь'))),
    };
    const links = () => ctx.site.navigation.map(item=>h('a',{href:ctx.href(item.href)},ctx.str(item.label)));
    const other = ru?'en':'ru';
    const slug=ctx.page.slug;
    const base=other===ctx.site.meta.defaultLocale?'':'/'+other;
    const alternate=base+(slug?'/'+slug:'')+(ctx.target==='next'&&base+slug?'':'/');
    const language = ctx.site.meta.locales.includes(other)?h('a',{href:alternate,lang:other,hreflang:other,class:'bp-language'},other.toUpperCase()):null;
    const payload = {
      id, view, locale:ctx.locale, urls:Object.fromEntries(ctx.site.pages.map(page=>[page.slug,url(page.slug)])),
      systems:systems.map(({image:_image,...row})=>row),cases:cases.map(({image:_image,...row})=>row),services,sectors:sectors.map(({image:_image,...row})=>row),
      rule:{...rule,received:ctx.str(rule.received),review:ctx.str(rule.review),done:ctx.str(rule.done)},
      projectId:ctx.site.id, item:p.projectItem,
    };
    return h('section',{class:'bp-site '+(energy?'bp-energy':'bp-exhibit'),lang:ctx.locale,'data-b2b-project':'','data-bp-config':JSON.stringify(payload),
      'data-wb-section':ctx.editable?section.id:undefined},
      styles?h('style',null,raw(styles)):null,
      tag('header','bp-header',link('',ctx.site.meta.name,'bp-brand'),
        h('nav',{class:'bp-nav','aria-label':L('Main navigation','Главная навигация')},...links()),
        h('details',{class:'bp-mobile'},h('summary',null,L('Menu','Меню')),h('nav',{'aria-label':L('Mobile navigation','Мобильная навигация')},...links(),link(mainSlug,L(energy?'Calculate savings':'Build a brief',energy?'Рассчитать сценарий':'Собрать бриф')))),
        language,action(energy?requestSlug:mainSlug,L(energy?'Request an assessment':'Build a stand brief',energy?'Запросить оценку':'Собрать бриф')+' →')),
      view==='home'?home():tag('div','bp-wrap',tag('div','bp-intro',headline(),subhead()),pages[view]?.()),
      tag('footer','bp-footer',h('strong',null,ctx.site.meta.name),link('account',L('Workspace','Кабинет')),
        link('help',L('Help','Помощь')),link('contact',L('Contact','Контакты')),h('small',null,footLabel)),
      script?h('script',null,raw(script)):null);
  };
}
