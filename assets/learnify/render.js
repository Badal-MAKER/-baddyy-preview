export function createLearnifyRenderer(h, raw, css, script) {
  return (section, ctx) => {
    const t = (en, ru) => ctx.locale === 'ru' ? ru : en;
    const p = section.props;
    const slug = String(p.learnifyPage || '');
    const el = (tag, className, ...children) => h(tag,{class:className},...children);
    const label = (en,ru) => el('span','lf-tag',t(en,ru));
    const nav = [['','Courses','Курсы'],['tracks','Tracks','Треки'],['mentors','Mentors','Наставники'],['enterprise','Enterprise','Командам']];
    const a = (url,text,style='lf-link') => h('a',{class:style,href:ctx.href(url)},text);
    const action = (url,en,ru,style='lf-button') => a(url,t(en,ru),style);
    const btn = (key,text,style='lf-button lf-outline',attrs={}) => h('button',{type:'button',class:style,['data-lf-'+key]:'',...attrs},text);
    const field = name => h('span',ctx.field(section,name),ctx.text(section,name,p[name]));
    const box = (...children) => el('article','lf-card',...children);
    const grid = (...children) => el('div','lf-grid',...children);
    const stack = (...children) => el('div','lf-stack',...children);
    const heading = ctx.h1Used?'h2':'h1';
    ctx.h1Used = true;
    const items = id => ctx.site.collections.find(collection=>collection.id===id)?.items.filter(item=>!item.draft) || [];
    const status = () => h('p',{role:'status',class:'lf-status',tabindex:-1,'data-lf-request-status':''});
    const request = (en,ru) => btn('request',t(en,ru),'lf-button');
    const moduleRow = (en,ru,body,bodyRu) => el('details','lf-module',h('summary',null,t(en,ru)),h('p',null,t(body,bodyRu)));
    const select = (key,en,ru,options) => h('label',null,t(en,ru),h('select',{['data-lf-'+key]:''},...options.map(([value,english,russian])=>h('option',{value},t(english,russian)))));
    const trackPath = id => id === 'story' || id === 'trade' ? '/track-'+id : '/tracks';
    const currentTrack = items('lf-courses').find(item=>trackPath(item.id)==='/'+slug);
    const enroll = action('/tracks#learnify-enroll','Enroll Now','Записаться');
    const cards = items('lf-courses').map(({id,data})=>h('article',{class:'lf-card',id:'lf-course-'+id,'data-lf-course':String(data.levelKey)},label('Course','Курс'),h('h2',null,ctx.str(data.title)),
      h('p',null,ctx.str(data.summary)),el('span','lf-chip',ctx.str(data.level)),
      el('div','lf-gap',action(trackPath(id),'View learning track','Смотреть трек','lf-button lf-outline'))));
    const track = () => el('div','lf-layout',
      box(label('Certificate track','Трек с сертификатом'),h('h2',null,currentTrack ? ctx.str(currentTrack.data.title) : t('Applied NLP & AI','Прикладная обработка языка и ИИ')),
        el('ol','lf-steps',...[['Foundations','Основы'],['Applied Models','Модели'],['Capstone','Проект'],['Certificate','Сертификат']].map(([en,ru],i)=>el('li','lf-step',h('b',null,i+1),t(en,ru)))),
        el('div','lf-levels lf-actions',...[
          ['beginner','Beginner','Начальный'],['intermediate','Intermediate','Средний'],['advanced','Advanced','Продвинутый'],
        ].map(([key,en,ru],i)=>btn('level-button',t(en,ru),'',{'data-lf-level-button':key,'aria-pressed':String(i===0)}))),
        el('div','lf-chips lf-gap',...items('lf-courses').map(({id,data})=>a(trackPath(id),ctx.str(data.title),'lf-chip'))),
        h('h3',{class:'lf-gap'},t('Syllabus','Программа')),
        h('div',{'data-lf-level-panel':'beginner'},slug==='track-story'
          ? moduleRow('Story structure','Структура истории','Outline a short narrative with a clear turning point.','Составьте план короткой истории с переломным моментом.')
          : slug==='track-trade'
          ? moduleRow('Trade fundamentals','Основы торговли','Map the parties, documents and delivery steps.','Определите участников, документы и этапы доставки.')
          : [moduleRow('NLP foundations · 6 lessons','Основы NLP · 6 уроков','Prepare text and build a baseline.','Подготовьте текст и соберите базовую модель.'),
          moduleRow('Pre-trained models · 8 lessons','Готовые модели · 8 уроков','Compare example outputs and evaluate quality.','Сравните ответы и оцените качество.')]),
        h('div',{'data-lf-level-panel':'intermediate',hidden:true},slug==='track-story'
          ? moduleRow('Scenes and visual pacing','Сцены и темп','Story-board the opening and review the character arc.','Раскадруйте начало и разберите развитие героя.')
          : slug==='track-trade'
          ? moduleRow('Shipment planning','Планирование поставки','Compare routes and account for timing and cost.','Сравните маршруты по срокам и стоимости.')
          : moduleRow('Applied pipelines · 6 lessons','Прикладные пайплайны · 6 уроков','Build a text classification pipeline and review errors.','Соберите классификатор и разберите ошибки.')),
        h('div',{'data-lf-level-panel':'advanced',hidden:true},moduleRow('Capstone and assessment','Итоговый проект и оценка','Submit an end-to-end project and review the certificate requirements.','Подготовьте проект и проверьте требования к сертификату.'))),
      h('aside',{class:'lf-card lf-enroll',id:'learnify-enroll'},label('Enrollment','Запись'),h('h2',null,t('Next cohort','Ближайший поток')),
        el('p','lf-metric',t('Jan 12, 2027','12 января 2027')),
        h('p',null,t('6 weeks · 4–6 hours per week','6 недель · 4–6 часов в неделю')),
        h('p',null,t('Certificate after the final assessment. Example cohort date.','Сертификат после итоговой оценки. Дата потока приведена для примера.')),
        request('Enroll in this track','Записаться на трек'),status()));
    const mentors = () => stack(
      el('div','lf-card lf-filter',select('expertise','Expertise','Экспертиза',[
        ['','All expertise','Все направления'],['design','Product design','Дизайн'],['web','Web development','Веб-разработка'],['data','Data analysis','Аналитика данных'],
      ]),select('format','Feedback format','Формат обратной связи',[
        ['','All formats','Все форматы'],['review','1:1 reviews','Разборы 1:1'],['live','Live workshops','Живые занятия'],['written','Written feedback','Письменные отзывы'],
      ]),h('p',{class:'lf-status',role:'status','data-lf-mentor-status':''})),
      grid(...items('lf-mentors').map(({data})=>h('article',{class:'lf-card','data-lf-mentor':'','data-expertise':String(data.area),'data-formats':String(data.formats)},
        h('div',{class:'lf-portrait','aria-hidden':'true'}),h('h2',null,ctx.str(data.title)),h('p',null,ctx.str(data.summary)),
        label('Sample rating · ','Пример оценки · '),h('strong',null,' '+data.rating),
        h('p',{class:'lf-gap'},a('/#lf-course-'+(items('lf-courses').find(item=>ctx.str(item.data.title)===ctx.str(data.course))?.id || 'nlp'),ctx.str(data.course))),
        el('div','lf-chips',...String(data.formats).split(' ').map(key=>el('span','lf-chip',key==='review'?t('1:1 reviews','Разборы 1:1'):key==='live'?t('Live workshops','Живые занятия'):t('Written feedback','Письменные отзывы')))),
        el('details','lf-module lf-gap',h('summary',null,t('View profile','Открыть профиль')),h('p',null,ctx.str(data.bio)))))),
      box(label('Example feedback','Пример отзыва'),h('p',null,t('«My mentor gave me clear next steps after the project review.»','«После разбора проекта наставник подсказал, что улучшить дальше.»'))));
    const enterprise = () => stack(el('div','lf-layout',
      box(h('h2',null,t('Team size & plan estimator','Калькулятор для команды')),
        h('label',{for:'lf-seats'},t('Number of seats','Количество мест')),
        el('div','lf-seats',btn('seat-step','−','',{'data-lf-seat-step':'-1','aria-label':t('Remove one seat','Убрать одно место')}),
          h('input',{type:'number',id:'lf-seats','data-lf-seats':'',value:25,min:1,max:500,step:1}),
          btn('seat-step','+','',{'data-lf-seat-step':'1','aria-label':t('Add one seat','Добавить одно место')})),
        h('p',{role:'status','data-lf-seat-status':''}),
        h('table',{class:'lf-table'},h('thead',null,h('tr',null,h('th',{scope:'col'},t('Example plan','Пример тарифа')),h('th',{scope:'col'},'Team'),h('th',{scope:'col'},'Enterprise'))),
          h('tbody',null,h('tr',null,h('th',{scope:'row'},t('Per learner / month','За участника в месяц')),h('td',null,'$19'),h('td',null,'$29')),
            h('tr',null,h('th',{scope:'row'},t('Monthly estimate','Оценка за месяц')),h('td',{'data-lf-team-total':''}),h('td',{'data-lf-enterprise-total':''})),
            h('tr',null,h('th',{scope:'row'},t('Reporting','Отчёты')),h('td',null,t('Team progress','Прогресс команды')),h('td',null,t('Advanced analytics','Расширенная аналитика')))))),
      box(label('Corporate learning','Корпоративное обучение'),h('h2',null,t('Request team access','Запросить доступ')),
        h('p',null,t('Team includes courses and progress reports. Enterprise adds advanced analytics and rollout assistance.','Team включает курсы и отчёты. Enterprise добавляет аналитику и поддержку запуска.')),
        el('div','lf-actions',request('Request team access','Запросить доступ'),btn('request',t('Request a demo','Запросить демонстрацию'))),status())),
      h('h2',null,t('Sample metrics','Примеры метрик')),
      grid(...[['92%','Activation','Активация'],['76%','Course completion','Завершение курсов'],['88%','Skills progress','Прогресс навыков']].map(([value,en,ru])=>box(h('h3',null,t(en,ru)),el('p','lf-metric',value)))));
    const login = () => el('div','lf-layout',box(h('h2',null,t('Try the student workspace','Откройте демо-кабинет')),
      h('p',null,t('Preview your courses, live sessions and certificates. This template uses a sample account.','Посмотрите курсы, занятия и сертификаты в демонстрационном аккаунте.')),
      action('/student','Open demo dashboard','Открыть демо-кабинет')),box(label('Demo account','Демо-аккаунт'),
      h('p',null,t('No password or personal information is required.','Пароль и личные данные не нужны.'))));
    const student = () => stack(
      h('nav',{'aria-label':t('Student navigation','Навигация кабинета'),class:'lf-chips'},...[
        ['courses','My courses','Мои курсы'],['sessions','Live sessions','Живые занятия'],['certificates','Certificates','Сертификаты'],
      ].map(([id,en,ru])=>a('#lf-'+id,t(en,ru),'lf-chip'))),
      el('div','lf-layout',
        h('section',{id:'lf-courses',class:'lf-card'},h('h2',null,'Applied NLP'),
          h('p',{class:'lf-metric','data-lf-progress-label':''},'67% · 2/3'),h('progress',{max:3,value:2,'data-lf-progress':'','aria-label':t('Course progress','Прогресс курса')}),
          moduleRow('NLP foundations · Completed','Основы NLP · Готово','Review key NLP concepts.','Повторите основные понятия.'),
          moduleRow('Text processing · Completed','Обработка текста · Готово','Review your pipeline.','Повторите этапы обработки.'),
          el('div','lf-module',h('strong',null,t('Real-world NLP applications','Практика NLP')),h('p',{'data-lf-module-state':''}),
            h('details',null,h('summary',null,t('Continue learning','Продолжить обучение')),
              h('p',null,t('Compare the errors of two text classifiers on a small sample.','Сравните ошибки двух классификаторов текста на небольшой выборке.')),
              btn('complete',t('Mark demo module complete','Завершить демо-модуль'),'lf-button')))),
        stack(h('section',{id:'lf-sessions',class:'lf-card'},label('Upcoming session','Ближайшее занятие'),
          h('h2',null,t('Building NLP pipelines','Пайплайны NLP')),h('p',null,t('Jan 29 · 15:00–16:00 UTC · sample session','29 января · 15:00–16:00 UTC · пример занятия')),
          moduleRow('Session details','Подробности занятия','Live Q&A and pipeline walkthrough. This session is a demo.','Разбор пайплайна и ответы на вопросы. Это демо-занятие.')),
        h('section',{id:'lf-certificates',class:'lf-card'},h('h2',null,t('Certificates','Сертификаты')),
          h('p',{'data-lf-certificate-lock':''},t('Complete the last module to unlock your sample certificate.','Завершите последний модуль, чтобы открыть пример сертификата.')),
          h('a',{'data-lf-certificate':'',class:'lf-button lf-outline',hidden:true,download:'learnify-demo-certificate.txt',
            href:'data:text/plain;charset=utf-8,Learnify%20-%20Sample%20Certificate%20-%20Applied%20NLP%20-%20Demonstration%20only.'},
            t('Download sample certificate','Скачать пример сертификата'))))));
    const body = slug==='tracks'||slug.startsWith('track-')?track():slug==='mentors'?mentors():slug==='enterprise'?enterprise():slug==='login'?login():slug==='student'?student():stack(
      el('div','lf-actions lf-levels',...[
        ['','All levels','Все уровни'],['beginner','Beginner','Начальный'],['intermediate','Intermediate','Средний'],['advanced','Advanced','Продвинутый'],
      ].map(([key,en,ru],i)=>btn('course-level',t(en,ru),'',{'data-lf-course-level':key,'aria-pressed':String(i===0)}))),
      grid(...cards));
    return h('section',{class:'learnify','data-learnify':'',lang:ctx.locale,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      el('header','lf-header',el('div','lf-wrap lf-header-row',
        h('a',{class:'lf-brand',href:ctx.href('/')},h('span',{class:'lf-mark','aria-hidden':'true'},h('i'),h('i'),h('i')),'Learnify'),
        h('nav',{class:'lf-nav','aria-label':t('Main navigation','Главная навигация')},...nav.map(([path,en,ru])=>
          h('a',{href:ctx.href('/'+path),'aria-current':path===slug||path==='tracks'&&slug.startsWith('track-')?'page':undefined},t(en,ru)))),
        el('div','lf-search',h('input',{type:'search','data-lf-search':'','aria-label':t('Search Learnify','Поиск Learnify'),
          placeholder:t('What do you want to learn?','Что хотите изучить?'),'aria-expanded':'false'}),
          h('div',{class:'lf-results','data-lf-results':'',hidden:true},...nav.map(([path,en,ru])=>a('/'+path,t(en,ru))),
            ...items('lf-courses').map(({id,data})=>a(trackPath(id),ctx.str(data.title))),h('p',{'data-lf-no-results':'',hidden:true},t('No matches','Ничего не найдено')))),
        el('div','lf-actions',action('/login','Log In','Войти','lf-button lf-outline'),enroll))),
      el('div','lf-hero',el('div','lf-wrap lf-hero-row',
        el('div','lf-stack',h(heading,null,field('heading')),el('p','lf-intro',field('subheading')),
          !slug?el('div','lf-actions',action('/tracks','Explore Tracks','Смотреть треки','lf-button lf-teal'),action('/mentors','Meet mentors','Наставники','lf-button lf-outline')):null),
        h('div',{class:'lf-tiles','aria-hidden':'true'},...['✦','↗','✓'].map(icon=>h('span',null,icon))))),
      el('div','lf-wrap lf-body',body),
      script?h('script',null,raw(script)):null);
  };
}
