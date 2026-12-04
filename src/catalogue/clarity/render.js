export function createClarityRenderer(h, raw, css, script) {
  return (section, ctx) => {
    const ru = ctx.locale === 'ru';
    const t = (en, russian) => ru ? russian : en;
    const p = section.props;
    const el = (tag, className, ...children) => h(tag, {class:className}, ...children);
    const button = (label, key, attrs = {}) => h('button', {type:'button', ['data-'+key]:'', ...attrs}, label);
    const link = (path, en, russian) => h('a',{href:ctx.href(path)},t(en,russian));
    const field = (name, tag) => h(tag,ctx.field(section,name),ctx.text(section,name,p[name]));
    const title = ctx.h1Used ? 'h2' : 'h1';
    ctx.h1Used = true;
    const areas = [['','Any location','Любой район'],['downtown','Downtown','Центр'],['riverside','Riverside','Речной район'],['north','North Park','Северный парк']];
    const tags = [['Cardiology','Кардиология'],['Dermatology','Дерматология'],['Pediatrics','Педиатрия'],['MRI scan','МРТ'],['Annual check-up','Годовой чекап']];
    const providers = ctx.site.collections.find(c => c.id === 'care-options')?.items.filter(item => !item.draft) || [];
    return h('section',{class:'clarity',lang:ctx.locale,'data-clarity':'','data-wb-section':ctx.editable?section.id:undefined},
      css ? h('style',null,raw(css)) : null,
      el('div','clarity-top',el('div','clarity-wrap clarity-bar',
        el('div','clarity-links',el('span','clarity-alert',t('Emergency services','Экстренная помощь')),
          h('span',null,t('ER wait: 14 min · demo','Ожидание в отделении: 14 мин · демо')),
          h('span',null,t('07:00–22:00 · 18 locations','07:00–22:00 · 18 филиалов'))),
        el('div','clarity-links',link('/patients','Pay a bill','Оплата счёта'),link('/patients','Careers','Вакансии'),
          link('/patients','For referring physicians','Направляющим врачам'),
          ...ctx.site.meta.locales.filter(locale => locale !== ctx.locale).map(locale => {
            const prefix = locale === ctx.site.meta.defaultLocale ? '/' : '/' + locale + '/';
            return h('a',{href:prefix,lang:locale},locale.toUpperCase());
          }),
          button(t('A+ Accessibility','A+ Доступность'),'accessibility',{'aria-pressed':'false'})))),
      el('div','clarity-nav-bg',el('div','clarity-wrap clarity-nav',
        h('a',{class:'clarity-brand',href:ctx.href('/')},h('span',{'aria-hidden':'true'},'+'),'Clarity Clinic'),
        h('nav',{class:'clarity-links','aria-label':t('Clinic navigation','Навигация клиники')},
          link('#clarity-search','Find a doctor','Найти врача'),link('/specialties','Specialties','Направления'),
          link('/check-ups','Check-ups','Чекапы'),link('/locations','Locations','Филиалы'),
          link('/patients','Patients & visitors','Пациентам'),link('/prices','Prices','Цены')),
        el('div','clarity-links',link('/patients','Patient portal','Личный кабинет'),
          h('a',{href:'#clarity-book',class:'clarity-primary'},t('Book appointment','Записаться'))))),
      el('div','clarity-wrap clarity-grid',
        el('div','clarity-copy',
          el('span','clarity-eyebrow',field('eyebrow','span')),
          h(title,null,field('heading','span'),field('highlight','span')),
          el('div','clarity-intro',field('subheading','p')),
          h('div',{class:'clarity-search',id:'clarity-search'},
            h('input',{type:'search','data-query':'','aria-label':t('Doctor, symptom or service','Врач, симптом или услуга'),placeholder:t('Doctor, symptom or service','Врач, симптом или услуга')}),
            h('select',{'data-location':'','aria-label':t('Location filter','Выбор района')},...areas.map(([id,en,russian]) => h('option',{value:id},t(en,russian)))),
            button(t('Search','Найти'),'search',{class:'clarity-primary'})),
          el('div','clarity-chips',...tags.map(([en,russian]) => button(t(en,russian),'tag'))),
          h('p',{class:'clarity-live',role:'status','data-search-result':''}),
          el('div','clarity-trust',h('div',{class:'clarity-avatars','aria-hidden':'true'},...['AK','JM','SR','LT'].map(initials => h('span',null,initials))),
            h('strong',null,t('★ 4.9 · 12,480 reviews','★ 4,9 · 12 480 отзывов')),h('strong',null,t('40+ insurers','40+ страховых компаний'))),
          el('p','clarity-demo',t('Demo clinic. Ratings, wait times, availability and prices are sample data.','Демо-клиника. Рейтинги, ожидание, слоты и цены — тестовые данные.'))),
        h('div',{class:'clarity-book',id:'clarity-book'},
          h('h2',null,t('Find your next appointment','Подберите время приёма')),
          el('div','clarity-tabs',...[
            ['clinic',t('In-clinic visit','В клинике')],['video',t('Video visit','Видеовизит')]
          ].map(([mode,label]) => h('button',{type:'button','data-mode':mode,'aria-pressed':String(mode==='clinic')},label))),
          h('label',null,el('span','clarity-label',t('Specialty & doctor','Специальность и врач')),
            h('select',{'data-doctor':''},h('option',{value:''},t('Select an option','Выберите вариант')), ...providers.map(({id,data}) =>
              h('option',{value:id,'data-location':String(data.location),'data-video':String(data.video === 'yes'),
                'data-profile':ctx.href('/care-' + id + '-' + data.location),'data-name':ctx.str(data.title),'data-initials':String(data.initials),'data-price':String(data.price),
                'data-details':ctx.str(data.details),'data-search':[ctx.str(data.title),ctx.str(data.specialty),ctx.str(data.keywords)].join(' ')},
              ctx.str(data.specialty) + ' · ' + ctx.str(data.title))))),
          el('div','clarity-doctor',h('span',{class:'clarity-initial','data-avatar':'','aria-hidden':'true'},'+'),
            h('div',null,h('strong',{'data-doctor-name':''}),h('br'),h('small',{'data-doctor-details':''})), h('a',{'data-profile-link':'',hidden:true},t('Profile','Профиль'))),
          el('p','clarity-label',t('Next six days','Ближайшие шесть дней')),h('div',{class:'clarity-dates','data-dates':''}),
          h('p',{class:'clarity-label','data-slot-count':''}),h('div',{class:'clarity-slots','data-slots':''}),
          el('div','clarity-actions',
            h('label',null,el('span','clarity-label',t('How will you pay?','Как вы оплатите визит?')),
              h('select',{'data-coverage':''},h('option',{value:'insurance'},t('With insurance','По страховке')),h('option',{value:'self'},t('Self-pay','Самооплата')))),
            h('small',{'data-estimate':'',role:'status'},t('Consultation $0 with insurance · $120 self-pay','Консультация $0 по страховке · $120 при самооплате')),
            button(t('Select a time','Выберите время'),'confirm',{class:'clarity-primary',disabled:true})),
          h('p',{class:'clarity-live','data-booking-status':'',role:'status'}),
          el('div','clarity-bottom',h('small',null,t('Average clinic wait: 7 min · demo','Среднее ожидание: 7 мин · демо')),
            button(t('Ask a nurse','Спросить медсестру'),'nurse',{'aria-expanded':'false'})),
          h('div',{class:'clarity-chat','data-chat':'',hidden:true},
            h('p',null,t('Nurse chat preview. No nurse is connected.','Демо чата. Медсестра не подключена.')),
            el('div','clarity-chips',
              button(t('Visit formats','Форматы визита'),'chat-topic',{'data-chat-topic':'format'}),
              button(t('Billing','Оплата'),'chat-topic',{'data-chat-topic':'billing'}),
              button(t('Clinic hours','Часы работы'),'chat-topic',{'data-chat-topic':'hours'})),
            h('p',{'data-chat-answer':'',role:'status'})))),
      script ? h('script',null,raw(script)) : null);
  };
}
