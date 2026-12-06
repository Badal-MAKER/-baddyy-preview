// Shared renderer for the catalogue, editor and exported projects.
export function makeAetherRenderer(h, raw, css, script) {
  return function renderAether(section, ctx) {
    const t = (en, ru) => ctx.locale === 'ru' ? ru : en;
    const p = section.props;
    const field = key => ctx.field(section,key);
    const copy = (key,en,ru) => p[key] && ctx.str(p[key]) ? ctx.text(section,key,p[key]) : t(en,ru);
    const el = (tag,cls,...children) => h(tag,cls ? {class:cls} : null,...children);
    const glyph = value => h('span',{class:'ae-icon','aria-hidden':true},value);
    const dot = () => h('span',{class:'ae-dot','aria-hidden':true});
    const a = (text,href,cls='ae-link',opts={}) => {
      const safe = typeof href==='string' && /^(?:\/(?![\/\\])|#|https?:\/\/)/i.test(href) ? href : '#';
      return h('a',{class:cls,href:ctx.href(safe),...opts},text);
    };
    const b = (text,cls,opts={}) => h('button',{type:'button',class:cls,...opts},text);
    const attrs = {class:'aether ae-'+section.type+' '+(section.attrs.className||''),
      id:section.attrs.id,'data-aether':section.type,'data-wb-section':ctx.editable?section.id:undefined};
    const software = ctx.target === 'next' ? [] : [h('style',null,raw(css)),h('script',null,raw(script))];

    if (section.type==='header') {
      const nav = ctx.site.navigation.map(item => a(ctx.str(item.label),item.href,'ae-nav-link',
        ctx.page.slug===item.href.replace(/^\/|\/$/g,'')?{'aria-current':'page'}:{}));
      return [h('header',attrs,
        el('div','ae-shell ae-top',
          h('a',{class:'ae-brand',href:ctx.href('/')},glyph('A'),el('span',null,
            h('strong',field('logoText'),copy('logoText','AETHER','AETHER')),el('small',null,t('SUPPLY CHAIN PLATFORM','ПЛАТФОРМА ЦЕПОЧЕК ПОСТАВОК')))),
          h('nav',{'aria-label':t('Main navigation','Основная навигация')},nav),
          b(t('⌕  Search workspace','⌕  Поиск по платформе'),'ae-search',{'data-ae-search':''}),
          h('button',{type:'button',class:'ae-profile','data-ae-profile':''},el('span','ae-avatar','EP'),
            el('span',null,el('b',null,'Elena Petrova'),el('small',null,t('Supply Manager','Менеджер по поставкам'))))),
        h('dialog',{class:'ae-dialog','aria-label':t('Workspace','Платформа')},
          el('div','ae-dialog-top',h('strong',{'data-ae-dialog-title':''}),b(t('Close','Закрыть'),'ae-link',{'data-ae-close':''})),
          el('div','ae-dialog-search',h('input',{type:'search',placeholder:t('Find a section or action','Найти раздел или действие'),'aria-label':t('Search workspace','Поиск по платформе')}),h('ul',{'data-ae-results':''})),
          h('p',{'data-ae-person':'',hidden:true},t('Elena Petrova · Supply Manager (demo profile).','Елена Петрова · менеджер по поставкам (демо-профиль).')))),...software];
    }
    if (section.type==='footer') {
      return h('footer',attrs,el('div','ae-shell ae-trust',
        el('div','ae-proof-title',h('strong',field('text'),copy('text','Trusted by Industry Leaders','Доверие лидеров отрасли')),
          el('small',null,t('Example logos & certifications','Примеры логотипов и сертификатов'))),
        h('div',{class:'ae-wordmarks','aria-label':t('Example logos','Примеры логотипов')},
          ['✦ MAERSK','▪ BASF','SIEMENS','Cargill','Glencore'].map((x,i)=>el('span',i===3?'ae-cargill':i===4?'ae-glencore':'',x))),
        h('div',{class:'ae-badges','aria-label':t('Example certifications','Примеры сертификатов')},
          ['ISO 9001','AEO Certified','ISO 27001'].map(x=>el('span',null,el('i',null,'✓ '),x)))));
    }

    const cardHead = (icon,title,tail) => el('div','ae-card-head',el('div','ae-card-label',glyph(icon),el('h2',null,title)),tail);
    const card = (cls,...children) => el('section','ae-card '+cls,...children);
    const metric = (key,value,label,cls) => el('div',null,
      h('strong',{...field(key),class:cls},copy(key,value,value)),el('span',null,label));
    const chip = (label,cls='ae-chip') => el('span',cls,dot(),label);
    const route = (label,id,ports) => el('label',null,label,h('select',{'data-ae-route':id,'aria-label':label},
      ports.map(([port,value])=>h('option',{value},port))));
    const range = (id,label,value,unit,min,max) => el('label','ae-range',
      el('span',null,label,h('output',{'data-ae-output':id},value+' '+unit)),
      h('input',{type:'range',min,max,value,'data-ae-range':id,'aria-label':label}));
    const quote = t('Request Quote','Запросить расчёт');
    const quoteHref = p.primaryCta?.href || '/request';
    const roles=[t('Procurement','Закупки'),t('Logistics Director','Логистика'),t('Finance','Финансы'),t('Operations','Операции')];
    const portCall=t('Rotterdam berth confirmed','Роттердам · причал подтверждён');
    const lines=[[portCall,t('SG-4182 cleared for departure','SG-4182 · выпуск разрешён')],
      [portCall,t('Busan arrival revised','Пусан · прибытие уточнено')],
      [t('Rotterdam freight estimate revised','Роттердам · смета обновлена'),t('SG-4182 duty review complete','SG-4182 · пошлина проверена')],
      [portCall,t('Gate slot released for SG-4182','SG-4182 · окно въезда открыто')]];
    const types=[[t('PORT CALL','ПОРТ'),t('CUSTOMS','ТАМОЖНЯ')],[t('PORT CALL','ПОРТ'),t('FLEET','ФЛОТ')],
      [t('QUOTE','СМЕТА'),t('CUSTOMS','ТАМОЖНЯ')],[t('PORT CALL','ПОРТ'),t('TERMINAL','ТЕРМИНАЛ')]];
    const event = (i,icon,time) => el('div',null,glyph(icon),h('b',{'data-ae-event':i},lines[0][i]),
      h('span',{'data-ae-event-type':i},types[0][i]),el('time',null,time));
    const titleTag = ctx.h1Used?'h2':'h1';
    ctx.h1Used = true;
    const day = t('days','дн.');
    return [h('section',{...attrs,'data-ae-roles':JSON.stringify({lines,types}),'data-ae-days':day,'data-ae-locale':t('en-US','ru-RU'),'data-ae-host':ctx.site.meta.baseUrl||''},
      el('div','ae-shell',
        el('div','ae-intro',
          el('div','ae-heading',
            el('div',null,
              h('p',{class:'ae-eyebrow',...field('eyebrow')},copy('eyebrow','GLOBAL FREIGHT & INDUSTRIAL SUPPLY','ГРУЗОПЕРЕВОЗКИ И ПРОМЫШЛЕННЫЕ ПОСТАВКИ')),
              h(titleTag,{class:'ae-headline'},
                h('span',field('heading'),copy('heading','Supply chains,','Цепочки поставок —')),' ',
                h('em',field('accentText'),copy('accentText','in sync.','в унисон.'))),
              h('p',{class:'ae-lede',...field('subheading')},copy('subheading','Plan with precision. Quote, book and track shipments with partners you can verify.','Точно планируйте, бронируйте и отслеживайте поставки с проверяемыми партнёрами.'))),
            el('aside','ae-health',dot(),el('div',null,el('strong',null,t('Network operational','Сеть в работе')),
              el('small',null,t('Illustrative live data · UTC','Демонстрационные данные · UTC'))))),
          el('div','ae-rolebar',el('span',null,t('View as','Роль')),h('div',{class:'ae-roles','aria-label':t('Workspace role','Роль в платформе')},
            roles.map((role,i)=>b(role,'',{'data-ae-role':i,'aria-pressed':String(i===0)}))))),
        el('div','ae-grid',
          card('ae-network',cardHead('◎',t('Global Network','Глобальная сеть'),a(t('Explore','Смотреть'),'/network')),
            typeof p.image?.src==='string' && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(p.image.src) ? el('div','ae-map',h('img',{src:ctx.asset(p.image.src),alt:ctx.str(p.image.alt),width:p.image.width,height:p.image.height,...field('image.alt')})) : null,
            el('div','ae-mapstats',metric('ports','184',t('Ports connected','Портов')),metric('markets','62',t('Markets served','Рынка')),metric('capacity','+8%',t('Capacity vs. Q3','Мощность к III кв.'),'ae-green'))),
          card('ae-calculator',cardHead('≋',t('Live Shipment & RFQ Calculator','Калькулятор поставки и RFQ'),chip(t('Estimate','Оценка'))),
            el('div','ae-route',route(t('Origin','Отправление'),'from',[[t('Shanghai, CN','Шанхай, CN'),0],[t('Singapore, SG','Сингапур, SG'),1100],[t('Busan, KR','Пусан, KR'),800]]),
              el('span',null,'→'),route(t('Destination','Назначение'),'to',[[t('Rotterdam, NL','Роттердам, NL'),0],[t('Hamburg, DE','Гамбург, DE'),1700],[t('Los Angeles, US','Лос-Анджелес, US'),2600]])),
            range('volume',t('Shipment volume','Объём поставки'),30,'TEU',2,60),range('lead',t('Target lead time','Целевой срок'),28,day,10,48),
            el('div','ae-calc-end',
              el('div',null,el('span',null,t('Estimated freight','Оценка фрахта')),h('strong',{'data-ae-cost':'',class:'ae-green'},'$45,900')),
              el('div',null,el('span',null,t('Transit','В пути')),h('strong',{'data-ae-transit':''},'21 '+day)),
              a(p.primaryCta?.label ? ctx.str(p.primaryCta.label) : quote,quoteHref,'ae-primary',{'data-ae-quote':'',...field('primaryCta.label')})),
            el('div','ae-compare-tools',b(t('Save route for comparison','Сохранить для сравнения'),'ae-link',{'data-ae-compare':''}),
              b(t('Share route','Поделиться маршрутом'),'ae-link',{'data-ae-share':''})),
            h('section',{hidden:true,'aria-live':'polite','data-ae-compare-output':'',class:'ae-compare-output'}),
            h('input',{type:'text',hidden:true,readonly:true,'aria-label':t('Route link','Ссылка на маршрут'),'data-ae-share-url':''}),
            h('p',{hidden:true,role:'status',class:'ae-compare-output','data-ae-notice':''})),
          card('ae-warehouse',cardHead('⊞',t('Warehouse Capacity','Загрузка складов')),
            el('div','ae-capacity',el('div',null,el('strong',null,'92',el('em',null,'%')),el('small',null,t('Global utilisation','Общая загрузка'))),h('div',{class:'ae-ring','aria-hidden':true})),
            el('div','ae-depots',[[t('Asia Pacific','АТР'),89],[t('Europe','Европа'),96],[t('Americas','Америка'),91]].map(([region,value])=>el('div',null,el('span',null,region),h('meter',{value,max:100,'aria-label':region},value+'%'),el('b',null,value+'%'))))),
          card('ae-fleet',cardHead('◈',t('Fleet Status','Статус флота'),a(t('Track fleet','Отследить'),'/track')),
            el('div','ae-fleet-inner',metric('fleet','240',t('Vessels in transit','Судов в пути')),metric('delayed','03',t('Delayed','С задержкой'),'ae-amber'),
              h('div',{class:'ae-bars','aria-hidden':true},Array.from({length:7},()=>h('i'))))),
          card('ae-updates',cardHead('≡',t('Shipment Activity','События поставок'),chip(t('LIVE FEED','ЛЕНТА'),'ae-live')),el('div','ae-events',event(0,'P','08:42'),event(1,'✓','08:16'))),
          card('ae-quick',cardHead('↗',t('Quick Actions','Быстрые действия')),
            el('div','ae-actions',a(t('Book Shipment','Бронировать'),'/request?selection=Booking','ae-action ae-featured'),
              a(quote,quoteHref,'ae-action',{'data-ae-quote':''}),a(t('Track Order','Отследить заказ'),'/track','ae-action'),
              a(t('Manage Docs','Документы'),'/compliance','ae-action')))))),...software];
  };
}
