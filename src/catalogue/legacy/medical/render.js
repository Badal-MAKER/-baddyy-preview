export function makeMedicalRenderer(h, raw, css, script) {
  return (section, ctx) => {
    const props = section.props;
    const iva = props.clinicMode !== 'meridian';
    const t = (en,ru) => ctx.locale === 'ru' ? ru : en;
    const view = props.clinicView || 'home';
    const titleTag = ctx.h1Used ? 'h2' : 'h1';
    ctx.h1Used = true;
    const demo = t('Demo content','Демоданные');
    const link = (title,path,className) => h('a',{href:ctx.href(path),class:className},title);
    const heading = h(titleTag,ctx.field(section,'heading'),ctx.text(section,'heading',props.heading));
    const intro = props.subheading ? h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',props.subheading)) : null;
    const image = props.image?.src && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(props.image.src)
      ? h('img',{src:ctx.asset(props.image.src),alt:ctx.str(props.image.alt),width:props.image.width,height:props.image.height,fetchpriority:'high',decoding:'async'}) : null;
    const routeNames = {
      doctors:t('Doctors','Врачи'),services:t('Services','Услуги'),
      locations:t('Locations','Филиалы'),guide:t('Patient directory','Справочник пациента'),
      licenses:t('Licenses and documents','Лицензии и документы'),appointment:t('Request an appointment','Записаться'),
    };
    const paths = Object.keys(routeNames);
    const groups = {doctors:'clinic-doctors',services:'clinic-services',locations:'clinic-locations',guide:'clinic-guide',licenses:'clinic-documents'};
    const data = {view,iva,locale:ctx.locale,paths:Object.fromEntries(paths.map(key=>[key,ctx.href('/'+key)])),groups:{}};
    if (ctx.target !== 'php') {
      for (const [kind,id] of Object.entries(groups)) {
        data.groups[kind]=(ctx.site.collections.find(group=>group.id===id)?.items || []).filter(item=>!item.draft).map(item=>{
          const row={slug:item.slug};
          for (const key of ['title','summary','price','slots','category','url']) {
            const value=item.data[key];
            if (value != null) row[key]=typeof value==='object'?ctx.str(value):String(value);
          }
          const photo=item.data.image;
          if (photo?.src && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(photo.src))
            row.image={src:ctx.asset(photo.src),alt:ctx.str(photo.alt)};
          return row;
        });
      }
    }
    const search = h('div',{class:'bd-clinic-search'},
      h('form',{'data-clinic-search':'',role:'search'},
        h('label',null,h('span',{class:'bd-clinic-sr'},t('Search by doctor, service or symptom','Искать по врачу, услуге или симптому')),
          h('input',{type:'search',maxlength:100,'data-clinic-query':'',placeholder:t('Doctor, service or symptom','Врач, услуга или симптом'),autocomplete:'off'})),
        h('button',{type:'submit',class:'bd-clinic-button'},t('Find','Найти'))),
      h('ul',{'data-clinic-results':'',class:'bd-clinic-suggestions'}),
      h('p',{'data-clinic-search-status':'',class:'bd-clinic-sr',role:'status'}));
    const appointment = h('div',{class:'bd-clinic-book','data-clinic-book':''},
      h('label',null,t('Choose a doctor','Выбрать врача'),h('select',{'data-clinic-doctor':''},
        h('option',{value:''},t('Choose a doctor','Выбрать врача')))),
      h('div',{class:'bd-clinic-when'},h('span',null,t('Preferred time','Желаемое время')),
        h('div',{'data-clinic-times':'',class:'bd-clinic-times',role:'group','aria-label':t('Preferred time','Желаемое время')})),
      h('small',null,t('The clinic confirms each request. Demo schedule.','Клиника подтверждает заявки. Расписание демонстрационное.')),
      link(t('Continue booking','Продолжить запись'),'/appointment','bd-clinic-button'));
    const more = (label,path) => link(label,path,'bd-clinic-more');
    const stat = (key,label) => h('div',null,
      h('strong',null,h('span',ctx.field(section,key),ctx.text(section,key,props[key])),' ',label),h('small',null,demo));
    let body;
    if (view==='home' && iva) {
      body=[
        h('div',{class:'bd-clinic-stage'},h('div',{class:'bd-clinic-copy'},heading,intro,appointment),
          h('figure',{class:'bd-clinic-art'},image,props.clinicCaption?h('figcaption',null,
            h('strong',ctx.field(section,'clinicCaption'),ctx.text(section,'clinicCaption',props.clinicCaption)),
            h('small',null,demo)):null)),
        h('div',{class:'bd-clinic-popular'},h('h2',null,t('Popular services','Популярные услуги')),
          h('div',{'data-clinic-popular':''}),more(routeNames.licenses,'/licenses')),
      ];
    } else if (view==='home') {
      body=[
        h('div',{class:'bd-clinic-stage'},h('div',{class:'bd-clinic-copy'},heading,intro,search),
          h('figure',{class:'bd-clinic-art'},image)),
        h('div',{class:'bd-clinic-stats'},stat('clinicDoctorCount',t('doctors','врачей')),
          stat('clinicServiceCount',t('departments','направлений')),stat('clinicLocationCount',t('locations','филиалов')),
          h('div',null,more(t('Licenses','Лицензии'),'/licenses'))),
        h('div',{class:'bd-clinic-shortcuts'},more(t('All departments','Все направления'),'/services'),
          more(t('Clinic locations','Адреса филиалов'),'/locations'),more(routeNames.guide,'/guide')),
      ];
    } else {
      body=h('div',{class:'bd-clinic-inner'},heading,intro,
        groups[view]?h('div',{class:'bd-clinic-list','data-clinic-list':''}):null,
        view==='about'?h('div',{class:'bd-clinic-shortcuts'},more(routeNames.doctors,'/doctors'),more(routeNames.services,'/services'),more(routeNames.licenses,'/licenses')):null,
        view==='appointment'?more(t('Contact data privacy','Обработка контактных данных'),'/privacy'):null);
    }
    const php = ctx.target==='php' ? h('script',{type:'application/json','data-clinic-php':''},raw(
      '<?= json_encode(['+Object.entries(groups).map(([key,id])=>"'"+key+"' => wb_items('"+id+"')").join(', ')+
      '], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE) ?>')) : null;
    return h('section',{class:'bd-clinic bd-clinic-'+(iva?'iva':'meridian')+' bd-clinic-'+view,'data-medical-clinic':'',
      id:section.attrs.id,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,body,
      h('noscript',null,h('p',null,t('Enable JavaScript to use the directory and appointment preferences.','Включите JavaScript для поиска и выбора времени.'))),
      h('script',{type:'application/json','data-clinic-config':''},raw(JSON.stringify(data).replace(/</g,'\\u003c'))),
      php,script?h('script',null,raw(script)):null);
  };
}
