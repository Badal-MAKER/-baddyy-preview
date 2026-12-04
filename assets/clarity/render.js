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
    const slug = String(p.portalPage || '');
    const selected = providers.find(item => item.id === p.provider);
    const specialty = providers.find(item => item.id === p.specialtyProvider);
    const areaName = value => {
      const area = areas.find(([id]) => id === value);
      return area ? t(area[1],area[2]) : String(value);
    };
    const exists = path => ctx.site.pages.some(page => '/'+page.slug === path);
    const route = (path, en, russian) => h('a',{class:'clarity-text-link',href:ctx.href(exists(path) ? path : exists('/patients') ? '/patients' : '/')},t(en,russian));
    const bookingLink = () => h('a',{class:'clarity-primary',href:'#clarity-book'},t('Choose a demo time','Выбрать время'));
    const card = (eyebrow, heading, body, action) => el('article','clarity-card',
      el('span','clarity-label',eyebrow),h('h3',null,heading),h('p',null,body),action);
    const cards = (...items) => el('div','clarity-card-grid',...items);
    const heading = (en, russian) => h('h2',null,t(en,russian));
    const directory = list => cards(...list.map(({id,data}) => h('article',{
      class:'clarity-card','data-directory-item':id,
    },el('span','clarity-initial',String(data.initials)),el('span','clarity-label',ctx.str(data.specialty)),
      h('h3',null,ctx.str(data.title)),h('p',null,ctx.str(data.details)+' · '+areaName(data.location)),
      h('p',null,data.video === 'yes' ? t('In clinic and video','В клинике и онлайн') : t('In clinic','В клинике')),
      route('/care-'+id+'-'+data.location,'View profile','Открыть профиль'))));
    const note = (en, russian) => el('p','clarity-notice',t(en,russian));
    const faq = (items) => el('div','clarity-faq',...items.map(([q,rq,a,ra]) =>
      h('details',null,h('summary',null,t(q,rq)),h('p',null,t(a,ra)))));
    function interior() {
      if (selected) return [
        cards(
          card(t('Profile','Профиль'),ctx.str(selected.data.title),ctx.str(selected.data.details)),
          card(t('Location','Филиал'),areaName(selected.data.location),t('Sample clinic location','Тестовый филиал'),route('/locations','Explore locations','Все филиалы')),
          card(t('Visit','Визит'),selected.data.video === 'yes' ? t('Clinic or video','Клиника или видео') : t('In clinic','В клинике'),
            t('Self-pay demo price: $','Тестовая цена: $')+selected.data.price,bookingLink())),
        heading('What you can do here','Что можно сделать здесь'),
        note('Compare formats and choose a sample slot using the calendar. The demo never sends patient information.','Сравните форматы и выберите слот в календаре. Демо не отправляет данные пациентов.'),
      ];
      if (specialty) return [
        heading('Meet the care team','Познакомьтесь с командой'),
        directory([specialty]),
        cards(card(t('Visit formats','Форматы визита'),specialty.data.video==='yes'?t('In clinic or video','В клинике или онлайн'):t('In clinic','В клинике'),
          t('Choose a sample appointment time in the booking panel.','Выберите тестовое время в блоке записи.'),bookingLink())),
      ];
      switch (slug) {
        case 'find-a-doctor':
          return [heading('Matching clinicians and services','Подходящие врачи и услуги'),directory(providers)];
        case 'specialties':
          return [heading('Browse by specialty','Выберите направление'),cards(...providers.map(({id,data}) =>
            card(t('Specialty','Направление'),ctx.str(data.specialty),ctx.str(data.title)+' · '+areaName(data.location),
              route('/specialty-'+id,'Explore specialty','Подробнее о направлении'))))];
        case 'check-ups':
          return [heading('Compare check-up programmes','Сравните программы чекапов'),cards(
            card('01',t('Annual review','Годовой осмотр'),t('30 min · sample $120 · a clinician reviews your goals and next steps.','30 мин · тестовая цена $120 · обсуждение целей и следующих шагов.'),route('/care-imani-riverside','See annual slots','Слоты годового осмотра')),
            card('02',t('Heart health visit','Консультация по здоровью сердца'),t('30 min · sample $120 · consultation in clinic or by video.','30 мин · тестовая цена $120 · очно или по видео.'),route('/care-elena-downtown','See cardiology slots','Слоты кардиолога')),
            card('03',t('Child wellness visit','Профилактический приём для ребёнка'),t('30 min · sample $120 · appointment with the paediatrics team.','30 мин · тестовая цена $120 · приём с командой педиатрии.'),route('/care-sam-north','See paediatric slots','Слоты педиатра'))),
            faq([['How do I prepare?','Как подготовиться?','A real clinic would send programme-specific instructions with the appointment.','В реальной клинике инструкции по подготовке пришли бы при подтверждении.']])];
        case 'locations':
          return [heading('Three example clinics','Три демонстрационных филиала'),cards(...areas.slice(1).map(([id,en,local],index) =>
            card(t('Demo branch','Демо-филиал'),t(en,local),[
              t('Central district · 07:00–22:00 · step-free entrance · cardiology and imaging','Центр · 07:00–22:00 · безбарьерный вход · кардиология и диагностика'),
              t('Riverside district · 08:00–20:00 · step-free entrance · dermatology and check-ups','Речной район · 08:00–20:00 · безбарьерный вход · дерматология и чекапы'),
              t('North district · 09:00–18:00 · step-free entrance · paediatrics','Северный район · 09:00–18:00 · безбарьерный вход · педиатрия'),
            ][index],route('/location-'+id,'View branch details','Подробнее о филиале'))))];
        case 'location-downtown':
        case 'location-riverside':
        case 'location-north': {
          const branch = slug.slice('location-'.length);
          return [heading('Care at this branch','Приём в этом филиале'),directory(providers.filter(item => item.data.location === branch)),
            note('This is a sample branch. Add your address, entrance directions and verified opening hours before publishing a clinic site.','Это демо-филиал. Добавьте адрес, схему входа и подтверждённые часы до публикации сайта клиники.')];
        }
        case 'prices':
          return [heading('Compare visit prices','Сравните цены визитов'),
            h('label',null,el('span','clarity-label',t('Price table coverage','Режим цен таблицы')),h('select',{'data-table-coverage':''},
              h('option',{value:'self'},t('Self-pay','Самооплата')),h('option',{value:'insurance'},t('With insurance','По страховке')))),
            el('div','clarity-table-scroll',h('table',{class:'clarity-table'},h('caption',null,t('Sample visit prices in USD','Тестовые цены визитов в USD')),
              h('thead',null,h('tr',null,...[t('Service','Услуга'),t('Format','Формат'),t('Estimate','Стоимость')].map(label=>h('th',{scope:'col'},label)))),
              h('tbody',null,...providers.map(({data})=>h('tr',null,h('th',{scope:'row'},ctx.str(data.specialty)),
                h('td',null,data.video==='yes'?t('Clinic / video','Клиника / видео'):t('Clinic','Клиника')),
                h('td',{'data-table-price':String(data.price)},'$'+data.price)))))),
            note('The $0 insured amount is sample data. Actual coverage depends on your provider and plan.','Сумма $0 по страховке приведена для примера. Покрытие зависит от договора и страховой компании.')];
        case 'patients':
          return [heading('Before and after your visit','До и после визита'),cards(
            card('01',t('Before a visit','Перед визитом'),t('Review the time, visit format and location in your appointment confirmation.','Проверьте время, формат и место в подтверждении визита.')),
            card('02',t('After a visit','После визита'),t('A patient portal can contain the visit summary and follow-up messages.','В кабинете могут быть выписка и сообщения после визита.'),route('/patient-portal','Open portal preview','Демо кабинета')),
            card('03',t('For visitors','Посетителям'),t('Check entrance access and hours for the selected branch.','Проверьте доступность входа и часы выбранного филиала.'),route('/locations','View clinics','Филиалы'))),
            faq([['Can I change a visit?','Можно изменить визит?','A connected clinic portal would handle changes. The demo does not reserve appointments.','В реальной клинике изменения обрабатывает кабинет. Демо не резервирует визиты.'],
              ['Where do I see a bill?','Где посмотреть счёт?','Use the billing section to see a sample statement.','Откройте раздел оплаты, чтобы увидеть пример счёта.']]),
            cards(card('',t('Billing','Оплата'),'',route('/billing','View sample bill','Пример счёта')),
              card('',t('Careers','Вакансии'),'',route('/careers','View sample roles','Примеры вакансий')),
              card('',t('Referrals','Направления'),'',route('/referrals','Referring physicians','Направляющим врачам')))];
        case 'billing':
          return [heading('Sample statement','Пример счёта'),cards(
            card('DEMO-2026',t('Consultation','Консультация'),t('$120 sample charge · $0 paid · $120 sample balance.','Тестовый счёт $120 · оплачено $0 · тестовый остаток $120.')),
            card(t('Payment','Оплата'),t('Payment preview','Предпросмотр оплаты'),t('Connect a payment provider before enabling real payments. No card entry is available in the demo.','Для приёма платежей подключите платёжный сервис. Демо не принимает данные карт.')))];
        case 'patient-portal':
          return [heading('Patient dashboard preview','Предпросмотр кабинета пациента'),cards(
            card('01',t('Visits','Визиты'),t('View available times in the public demo calendar.','Посмотрите доступные часы в демо-календаре.'),route('/find-a-doctor','Find a clinician','Найти врача')),
            card('02',t('Statements','Счета'),t('Open the sample statement without signing in.','Откройте пример счёта без входа.'),route('/billing','View sample bill','Пример счёта')),
            card('03',t('Visit summaries','Выписки'),t('A real portal needs patient authentication and a clinical records system.','Для настоящего кабинета нужны аутентификация и медицинская система.')))];
        case 'careers':
          return [heading('Example open roles','Примеры вакансий'),cards(
            card(t('Clinical team','Клиническая команда'),t('Registered nurse','Медсестра / медбрат'),t('Riverside · sample full-time role','Речной район · пример полной занятости')),
            card(t('Clinic operations','Работа клиники'),t('Patient coordinator','Координатор пациентов'),t('Downtown · sample part-time role','Центр · пример частичной занятости'))),
            note('These roles are placeholders. This template does not collect applications.','Это примеры вакансий. Шаблон не собирает отклики.')];
        case 'referrals':
          return [heading('Referral workflow','Как устроено направление'),cards(
            card('01',t('Choose a specialty','Выберите направление'),t('Browse the directory and identify a team.','Выберите команду в каталоге.'),route('/specialties','Browse specialties','Все направления')),
            card('02',t('Use a secure channel','Используйте защищённый канал'),t('A live clinic provides its approved referral channel. This demo accepts no patient documents.','Реальная клиника предоставляет защищённый канал. Демо не принимает документы пациентов.')),
            card('03',t('Track the referral','Проверьте статус'),t('A connected service can confirm receipt and coordinate the next step.','Подключённый сервис может подтвердить получение и согласовать дальнейшие действия.')))];
        default:
          return [];
      }
    }
    return h('section',{class:slug?'clarity clarity-interior':'clarity',lang:ctx.locale,'data-clarity':'','data-wb-section':ctx.editable?section.id:undefined},
      css ? h('style',null,raw(css)) : null,
      el('div','clarity-top',el('div','clarity-wrap clarity-bar',
        el('div','clarity-links',el('span','clarity-alert',t('Emergency services','Экстренная помощь')),
          h('span',null,t('ER wait: 14 min · demo','Ожидание в отделении: 14 мин · демо')),
          h('span',null,t('07:00–22:00 · 18 locations','07:00–22:00 · 18 филиалов'))),
        el('div','clarity-links',route('/billing','Pay a bill','Оплата счёта'),route('/careers','Careers','Вакансии'),
          route('/referrals','For referring physicians','Направляющим врачам'),
          ...ctx.site.meta.locales.filter(locale => locale !== ctx.locale).map(locale => {
            const prefix = locale === ctx.site.meta.defaultLocale ? '/' : '/' + locale + '/';
            return h('a',{href:prefix+(slug ? ctx.page.slug+'/' : ''),lang:locale},locale.toUpperCase());
          }),
          button(t('A+ Accessibility','A+ Доступность'),'accessibility',{'aria-pressed':'false'})))),
      el('div','clarity-nav-bg',el('div','clarity-wrap clarity-nav',
        h('a',{class:'clarity-brand',href:ctx.href('/')},h('span',{'aria-hidden':'true'},'+'),'Clarity Clinic'),
        h('nav',{class:'clarity-links','aria-label':t('Clinic navigation','Навигация клиники')},
          exists('/find-a-doctor') ? link('/find-a-doctor','Find a doctor','Найти врача') : link('#clarity-search','Find a doctor','Найти врача'),link('/specialties','Specialties','Направления'),
          link('/check-ups','Check-ups','Чекапы'),link('/locations','Locations','Филиалы'),
          link('/patients','Patients & visitors','Пациентам'),link('/prices','Prices','Цены')),
        el('div','clarity-links',route('/patient-portal','Patient portal','Личный кабинет'),
          h('a',{href:['billing','patient-portal','careers','referrals','patients'].includes(slug) ? ctx.href('/find-a-doctor#clarity-book') : '#clarity-book',class:'clarity-primary'},t('Book appointment','Записаться'))))),
      el('div','clarity-wrap clarity-grid',
        el('div','clarity-copy',
          slug ? h('nav',{'aria-label':t('Breadcrumb','Хлебные крошки'),class:'clarity-crumb'},link('/','Home','Главная'),h('span',null,' / '),field('heading','span')) : el('span','clarity-eyebrow',field('eyebrow','span')),
          h(title,null,field('heading','span'),slug ? null : field('highlight','span')),
          el('div','clarity-intro',field('subheading','p')),
          h('div',{class:'clarity-search',id:'clarity-search',hidden:Boolean(slug && slug !== 'find-a-doctor')},
            h('input',{type:'search','data-query':'','aria-label':t('Doctor, symptom or service','Врач, симптом или услуга'),placeholder:t('Doctor, symptom or service','Врач, симптом или услуга')}),
            h('select',{'data-location':'','aria-label':t('Location filter','Выбор района')},...areas.map(([id,en,russian]) => h('option',{value:id},t(en,russian)))),
            button(t('Search','Найти'),'search',{class:'clarity-primary'})),
          (!slug || slug === 'find-a-doctor') ? el('div','clarity-chips',...tags.map(([en,russian]) => button(t(en,russian),'tag'))) : null,
          h('p',{class:'clarity-live',role:'status','data-search-result':''}),
          slug ? null : el('div','clarity-trust',h('div',{class:'clarity-avatars','aria-hidden':'true'},...['AK','JM','SR','LT'].map(initials => h('span',null,initials))),
            h('strong',null,t('★ 4.9 · 12,480 reviews','★ 4,9 · 12 480 отзывов')),h('strong',null,t('40+ insurers','40+ страховых компаний'))),
          slug ? el('div','clarity-content',...interior()) : null,
          el('p','clarity-demo',t('Demo clinic. Ratings, wait times, availability and prices are sample data.','Демо-клиника. Рейтинги, ожидание, слоты и цены — тестовые данные.'))),
        h('div',{class:'clarity-book',id:'clarity-book',hidden:['billing','patient-portal','careers','referrals','patients'].includes(slug)},
          h('h2',null,t('Find your next appointment','Подберите время приёма')),
          el('div','clarity-tabs',...[
            ['clinic',t('In-clinic visit','В клинике')],['video',t('Video visit','Видеовизит')]
          ].map(([mode,label]) => h('button',{type:'button','data-mode':mode,'aria-pressed':String(mode==='clinic')},label))),
          h('label',null,el('span','clarity-label',t('Specialty & doctor','Специальность и врач')),
            h('select',{'data-doctor':''},h('option',{value:''},t('Select an option','Выберите вариант')), ...providers.filter(item => !(selected || specialty) || item.id === (selected || specialty).id).map(({id,data}) =>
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
