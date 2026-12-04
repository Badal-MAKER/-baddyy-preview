// Pure VNode renderer. The same function is embedded in Next.js exports.
export function makeFlagshipRenderer(h, raw, css, script) {
  return (section,ctx) => {
    const ru=ctx.locale==='ru';
    const t=(en,translated)=>ru?translated:en;
    const p=section.props;
    const mode=['sandbox','basket','compare','select','booking','search','schedule','links','config','course','estimate','stay','library'].includes(p.mode)?p.mode:'select';
    const look=['console','product','architecture','studio','cover','editorial','poster','gallery','profile','clinic','launch','syllabus','foundry','blueprint','ledger','retreat','zine'].includes(p.look)?p.look:'product';
    const el=(tag,cls,...children)=>h(tag,cls?{class:cls}:null,...children);
    const field=key=>ctx.field(section,key);
    const text=(key,fallback)=>p[key]?ctx.text(section,key,p[key]):fallback;
    const titleTag=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const button=(label,attrs)=>h('button',{type:'button',...attrs},label);
    function href(path) {
      return typeof path==='string' && /^\/(?![\/\\])/.test(path) ? ctx.href(path) : '#';
    }
    const link=(label,path,cls,attrs={})=>h('a',{class:cls,href:href(path),...attrs},label);
    const image=p.image?.src && typeof p.image.src==='string' && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(p.image.src)
      ? h('img',{src:ctx.asset(p.image.src),alt:ctx.str(p.image.alt),width:p.image.width,height:p.image.height}) : null;
    const rows=(Array.isArray(p.items)?p.items:[]).map((row,index)=>({row,index})).filter(({row})=>row&&typeof row.id==='string'&&/^[a-z0-9-]+$/.test(row.id));
    const label=t('Choose','Выбрать');
    const action={estimate:label,stay:label,library:t('Save','Сохранить'),sandbox:t('Assign','Назначить'),basket:t('Add','Добавить'),compare:t('Compare','Сравнить'),select:t('Save','Сохранить'),
      booking:label,search:'',schedule:t('Save','Сохранить'),links:'',config:label,course:t('Read exercise','Читать задание')}[mode];
    const groups=[...new Set(rows.map(({row})=>ctx.str(row.group)).filter(Boolean))];
    const nav=[t('All','Все'),...groups];
    const search=['search','compare','library'].includes(mode);
    const hasGroup=groups.length>1 && !['booking','config','course','links'].includes(mode);
    const isTableBooking=look==='cover'&&mode==='booking';
    const showShare=!p.privateSelection&&!['booking','search','links','course','stay','estimate'].includes(mode);
    const formPath=p.primaryCta?.href||'/request';
    const primary=p.primaryCta?.label?ctx.str(p.primaryCta.label):t('Continue','Продолжить');
    function card(row,index) {
      const prefix='items.'+index+'.';
      const slug='entry-'+row.id;
      const path=ctx.site.pages.some(page=>page.slug===slug)?'/'+slug:formPath;
      return h('li',{class:'fl-row','data-fl-id':row.id,'data-fl-group':ctx.str(row.group),'data-fl-amount':String(row.amount??'0'),
        'data-fl-value':String(row.value??'0'),'data-fl-start':row.start||'','data-fl-end':row.end||''},
        el('div','fl-row-text',h('small',field(prefix+'group'),ctx.text(section,prefix+'group',row.group)),
          link(ctx.text(section,prefix+'title',row.title),path,'fl-item-title',field(prefix+'title')),
          h('span',{...field(prefix+'detail'),'data-fl-detail':''},ctx.text(section,prefix+'detail',row.detail)),
          h('p',{hidden:true,'data-fl-body':'',...field(prefix+'body')},ctx.text(section,prefix+'body',row.body))),
        action?button(action,{'data-fl-pick':row.id,'aria-pressed':'false',class:'fl-pick','aria-label':action+' · '+ctx.str(row.title)}):null);
    }
    const controls=[
      search?h('label',{class:'fl-search'},t('Search','Поиск'),h('input',{type:'search',placeholder:t('Search titles and topics','Поиск по названию и теме'),'data-fl-search':''})):null,
      hasGroup?h('div',{class:'fl-chips','aria-label':t('Filter','Фильтр')},nav.map((item,i)=>button(item,{'data-fl-filter':i===0?'':item,'aria-pressed':String(i===0)}))):null,
      isTableBooking?el('div','fl-booking',
        h('label',null,t('Date','Дата'),h('input',{type:'date','data-fl-date':''})),
        h('label',null,t('Guests','Гости'),h('select',{'data-fl-guests':''},[1,2,3,4,5,6].map(n=>h('option',{value:n},n))))):null,
      mode==='estimate'?el('label','fl-search',ctx.str(p.unitLabel)||t('Quantity','Количество'),
        h('input',{type:'number',min:1,max:500,step:1,value:10,'data-fl-quantity':''})):null,
      mode==='stay'?el('div','fl-booking',
        h('label',null,t('Check in','Заезд'),h('input',{type:'date','data-fl-date':''})),
        h('label',null,t('Check out','Выезд'),h('input',{type:'date','data-fl-depart':''}))):null,
      mode==='sandbox'?el('div','fl-booking',
        h('label',null,t('Assign to','Назначить'),h('select',{'data-fl-owner':''},
          [t('Incoming shift','Следующая смена'),t('Duty engineer','Дежурный инженер'),t('Warehouse lead','Менеджер склада')].map(v=>h('option',{value:v},v)))),
        button(t('Reset demo','Сбросить демо'),{class:'fl-plain','data-fl-reset':''})):null,
    ];
    const widget=h('section',{class:'fl-widget','aria-label':ctx.str(p.widgetTitle)||t('Interactive preview','Интерактивное демо')},
      el('div','fl-widget-head',h('h2',field('widgetTitle'),text('widgetTitle',t('Explore options','Изучить варианты'))),
        el('span','fl-tag',t('DEMO','ДЕМО'))),...controls,
      el('ul','fl-list',rows.map(({row,index})=>card(row,index))),
      h('p',{class:'fl-empty','data-fl-empty':'',hidden:true},t('No matching options. Change the filter or the date.','Нет подходящих вариантов. Измените фильтр или дату.')),
      isTableBooking?link(t('Request the waiting list','Запросить лист ожидания'),formPath,'fl-plain',{hidden:true,'data-fl-waitlist':''}):null,
      h('section',{class:'fl-summary','data-fl-summary':'','aria-live':'polite',hidden:true}),
      el('div','fl-actions',
        link(primary,formPath,'fl-cta',{'data-fl-request':'',...field('primaryCta.label')}),
        showShare?button(t('Share selection','Поделиться выбором'),{class:'fl-plain','data-fl-share':''}):null,
        mode==='schedule'?button(t('Download calendar','Скачать календарь'),{class:'fl-plain','data-fl-calendar':''}):null,
        mode==='course'?button(t('Mark exercise done','Отметить выполнение'),{class:'fl-plain','data-fl-complete':''}):null),
      h('div',{class:'fl-share',hidden:true,'data-fl-share-box':''},h('input',{type:'text',readonly:true,'aria-label':t('Share link','Ссылка')})),
      h('small',{'data-fl-message':'',role:'status',class:'fl-message'}));
    const palette=Array.isArray(p.palette)?p.palette.filter(color=>typeof color==='string'&&/^#[0-9a-f]{6}$/i.test(color)):[];
    const invert=p.dark===true;
    const prose=el('div','fl-story',
      h('p',{class:'fl-brand',...field('eyebrow')},text('eyebrow',ctx.site.meta.name)),
      h(titleTag,{class:'fl-title',...field('heading')},text('heading',ctx.site.meta.name)),
      h('p',{class:'fl-intro',...field('subheading')},text('subheading','')),
      image?el('figure','fl-photo',image):null);
    const root=h('section',{class:'fl-hero fl-'+look+(invert?' fl-dark':''),id:section.attrs.id,'data-wb-section':ctx.editable?section.id:undefined,
      'data-fl-mode':mode,'data-fl-key':String(ctx.site.meta.templateId||section.id),'data-fl-ru':ru?'1':'0',
      'data-fl-host':ctx.site.meta.baseUrl||'','data-fl-private':p.privateSelection?'1':'0','data-fl-compare-label':ctx.str(p.comparisonLabel)||''},
      el('div','fl-shell',el('div','fl-stage',prose,widget),
        h('div',{class:'fl-evidence',...field('evidence')},text('evidence',''))));
    const colors=palette.length===7?'.fl-hero[data-fl-key="'+String(ctx.site.meta.templateId||section.id).replace(/[^a-z0-9_-]/gi,'')+'"]{'
      +['base','surface','ink','muted','accent','secondary','detail'].map((key,index)=>'--fl-'+key+':'+palette[index]).join(';')+'}':'';
    // React's renderer receives reusable CSS from globals.css and palette values as safe text.
    if(ctx.target==='next') return [colors?h('style',null,colors):null,root];
    return [h('style',null,raw(css+'\n'+colors)),root,h('script',null,raw(script))];
  };
}
