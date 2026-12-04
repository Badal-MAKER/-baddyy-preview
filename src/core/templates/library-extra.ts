/**
 * Extended niches (owner addendum №3): conversion landing with quiz, online school, media / knowledge
 * base, events & booking, expert portfolio and link-in-bio. English master, native Russian translation.
 */
import { art, buildTemplate, contactForm, postFields, productFields, type TemplateDecl, type TemplateInfo, type Tx } from './build';

type SectionDecl = TemplateDecl['pages'][number]['sections'][number];
const centeredHero = (L: Tx, en: string, ru: string, subEn = '', subRu = ''): SectionDecl =>
  ['hero', { variant: 'centered', props: { heading: L(en, ru), subheading: subEn ? L(subEn, subRu) : undefined, eyebrow: undefined, image: undefined, primaryCta: undefined, secondaryCta: undefined } }];

// ------------------------------------------------------------------ landing + quiz

const landing = (L: Tx): TemplateDecl => ({
  id: 'landing-quiz',
  name: 'BrightRoof Solar',
  preset: 'ocean',
  orgType: 'LocalBusiness',
  adminPreset: 'landing',
  org: { phone: '+1 555 010 3000', address: 'Austin, Texas' },
  nav: [['/#how', 'How it works', 'Как это работает'], ['/#estimate', 'Get an estimate', 'Расчёт'], ['/#faq', 'FAQ', 'Вопросы'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['BrightRoof Solar — rooftop solar with a fixed price', 'BrightRoof Solar — солнечные панели по фиксированной цене'],
      description: ['Rooftop solar for homes in Texas: free estimate in one minute, fixed price, installation in 3 weeks and a 25-year performance warranty.', 'Солнечные панели для домов в Техасе: расчёт за минуту, фиксированная цена, монтаж за 3 недели и гарантия 25 лет.'],
      sections: [
        ['hero', { variant: 'split', props: { eyebrow: L('Licensed installer · 1,200+ homes', 'Лицензированный монтажник · 1200+ домов'), heading: L('Cut your power bill by up to 70% with rooftop solar', 'Сократите счёт за электричество до 70% с солнечными панелями'), subheading: L('Answer four questions and get a fixed-price estimate for your home in one minute — no calls, no obligation.', 'Ответьте на четыре вопроса и получите фиксированную цену для вашего дома за минуту — без звонков и обязательств.'), primaryCta: { label: L('Calculate my price', 'Рассчитать стоимость'), href: '#estimate' }, secondaryCta: { label: L('How it works', 'Как это работает'), href: '#how' }, image: { ...art('industry', 21, L('Solar panels on a family house roof', 'Солнечные панели на крыше семейного дома')), priority: true } } }],
        ['stats', { props: { items: [{ value: L('1,200+'), label: L('homes installed', 'установленных систем') }, { value: L('3 weeks'), label: L('from contract to power', 'от договора до запуска') }, { value: L('25 years'), label: L('performance warranty', 'гарантия выработки') }, { value: L('4.9/5'), label: L('average customer rating', 'средняя оценка клиентов') }] } }],
        ['features', { attrs: { id: 'how', className: '', data: {} }, props: { eyebrow: L('How it works', 'Как это работает'), heading: L('From estimate to first kilowatt in three steps', 'От расчёта до первого киловатта за три шага'), items: [
          { icon: 'chart', title: L('1. Online estimate', '1. Онлайн-расчёт'), text: L('Fixed price based on roof size, orientation and your monthly bill.', 'Фиксированная цена по площади и ориентации крыши и вашему счёту.') },
          { icon: 'home', title: L('2. Free site survey', '2. Бесплатный выезд'), text: L('An engineer checks the roof and wiring — the price stays the same.', 'Инженер проверяет крышу и проводку — цена не меняется.') },
          { icon: 'bolt', title: L('3. Installation & permits', '3. Монтаж и разрешения'), text: L('We handle permits, utility paperwork and installation in one visit.', 'Берём на себя разрешения, документы для сетевой компании и монтаж.') },
        ] }, style: { background: 'background', paddingY: 'lg', columns: 3, align: 'center' } }],
        ['quiz', { attrs: { id: 'estimate', className: '', data: {} }, props: {
          eyebrow: L('Free estimate', 'Бесплатный расчёт'), heading: L('Get your fixed price in one minute', 'Узнайте фиксированную цену за минуту'), intro: L('The estimate updates with every answer. We never share your contacts.', 'Расчёт обновляется после каждого ответа. Мы не передаём ваши контакты.'),
          form: 'quiz', basePrice: 6900, currency: L('$'),
          steps: [
            { field: 'roof', question: L('What type of roof do you have?', 'Какой у вас тип крыши?'), options: [{ label: L('Asphalt shingle', 'Мягкая черепица'), price: 0 }, { label: L('Metal', 'Металл'), price: 400 }, { label: L('Tile', 'Керамическая черепица'), price: 1200 }, { label: L('Flat', 'Плоская'), price: 900 }] },
            { field: 'bill', question: L('Your average monthly power bill?', 'Ваш средний счёт за электричество в месяц?'), options: [{ label: L('Under $100', 'До $100'), price: 0 }, { label: L('$100–200', '$100–200'), price: 3500 }, { label: L('$200–350', '$200–350'), price: 7800 }, { label: L('Over $350', 'Более $350'), price: 12500 }] },
            { field: 'battery', question: L('Do you want battery backup?', 'Нужен ли резервный аккумулятор?'), options: [{ label: L('No battery', 'Без аккумулятора'), price: 0 }, { label: L('One battery (13.5 kWh)', 'Один аккумулятор (13,5 кВт·ч)'), price: 9200 }, { label: L('Two batteries (27 kWh)', 'Два аккумулятора (27 кВт·ч)'), price: 17600 }] },
            { field: 'timing', question: L('When would you like to install?', 'Когда планируете установку?'), options: [{ label: L('As soon as possible', 'Как можно скорее'), price: 0 }, { label: L('In 1–3 months', 'Через 1–3 месяца'), price: 0 }, { label: L('Just exploring', 'Пока изучаю'), price: 0 }] },
          ],
          finalTitle: L('Where should we send your estimate?', 'Куда отправить расчёт?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад'),
        } }],
        ['testimonials', { props: { heading: L('What homeowners say', 'Что говорят владельцы домов'), items: [
          { quote: L('The online price was exactly what we paid. Installation took one day.', 'Цена из онлайн-расчёта совпала с итоговой. Монтаж занял один день.'), author: L('Jordan & Casey M.', 'Джордан и Кейси М.'), role: L('Round Rock, TX', 'Раунд-Рок, Техас') },
          { quote: L('Our summer bill dropped from $310 to $64.', 'Летний счёт снизился с $310 до $64.'), author: L('Priya S.', 'Прия С.'), role: L('Austin, TX', 'Остин, Техас') },
          { quote: L('They handled every permit — we did nothing but sign.', 'Все разрешения оформили сами — от нас нужна была только подпись.'), author: L('Mark T.', 'Марк Т.'), role: L('Cedar Park, TX', 'Сидар-Парк, Техас') },
        ] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['faq', { attrs: { id: 'faq', className: '', data: {} }, props: { heading: L('Questions homeowners ask', 'Частые вопросы'), items: [
          { q: L('Is the online price really fixed?', 'Онлайн-цена действительно фиксированная?'), a: L('Yes. If the site survey confirms your answers, the price in the contract is the same.', 'Да. Если выезд инженера подтверждает ваши ответы, цена в договоре та же.') },
          { q: L('What happens on cloudy days?', 'Что будет в пасмурные дни?'), a: L('Panels still produce power; the grid or your battery covers the difference.', 'Панели продолжают вырабатывать энергию; разницу покрывает сеть или аккумулятор.') },
          { q: L('Do you offer financing?', 'Есть ли рассрочка?'), a: L('Yes, 0% financing for up to 60 months for qualified customers.', 'Да, 0% до 60 месяцев при одобрении.') },
        ] } }],
        ['cta', { props: { heading: L('See your price before anyone calls you', 'Узнайте цену до любого звонка'), text: L('The estimate takes one minute and is free.', 'Расчёт занимает минуту и бесплатен.'), cta: { label: L('Calculate my price', 'Рассчитать стоимость'), href: '#estimate' } }, style: { background: 'primary', paddingY: 'lg', columns: 1, align: 'center' } }],
      ],
    },
    { slug: 'contact', title: ['Contact BrightRoof Solar', 'Контакты BrightRoof Solar'], description: ['Questions about solar for your home? Call, email or send a message — our engineers reply the same business day.', 'Вопросы о солнечных панелях для дома? Позвоните, напишите или оставьте сообщение — инженер ответит в тот же день.'], sections: [centeredHero(L, 'Talk to a solar engineer', 'Поговорите с инженером', 'No sales scripts — just answers.', 'Без скриптов продаж — только ответы.'), ['contact', {}]] },
  ],
  forms: [
    contactForm(L),
    {
      id: 'quiz',
      fields: [
        { name: 'roof', type: 'select', label: L('Roof', 'Крыша'), required: true, options: ['Asphalt shingle', 'Metal', 'Tile', 'Flat', 'Мягкая черепица', 'Металл', 'Керамическая черепица', 'Плоская'], maxLength: 60 },
        { name: 'bill', type: 'select', label: L('Monthly bill', 'Счёт в месяц'), required: true, options: ['Under $100', '$100–200', '$200–350', 'Over $350', 'До $100', 'Более $350'], maxLength: 60 },
        { name: 'battery', type: 'select', label: L('Battery', 'Аккумулятор'), required: true, options: ['No battery', 'One battery (13.5 kWh)', 'Two batteries (27 kWh)', 'Без аккумулятора', 'Один аккумулятор (13,5 кВт·ч)', 'Два аккумулятора (27 кВт·ч)'], maxLength: 60 },
        { name: 'timing', type: 'select', label: L('Timing', 'Сроки'), required: true, options: ['As soon as possible', 'In 1–3 months', 'Just exploring', 'Как можно скорее', 'Через 1–3 месяца', 'Пока изучаю'], maxLength: 60 },
        { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 120 },
        { name: 'phone', type: 'tel', label: L('Phone', 'Телефон'), required: true, maxLength: 40 },
        { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: false, maxLength: 200 },
        { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
      ],
      submitLabel: L('Get my estimate', 'Получить расчёт'),
      successMessage: L('Thank you! Your estimate is on its way — an engineer will confirm it within one business day.', 'Спасибо! Расчёт отправлен — инженер подтвердит его в течение рабочего дня.'),
      endpoint: '',
      notifyEmail: '',
    },
  ],
});

// ------------------------------------------------------------------ online school

const school = (L: Tx): TemplateDecl => ({
  id: 'online-school',
  name: 'Quillbridge School of Code',
  preset: 'indigo',
  orgType: 'Organization',
  adminPreset: 'catalog',
  nav: [['/', 'Home', 'Главная'], ['/products', 'Courses', 'Курсы'], ['/#program', 'Programme', 'Программа'], ['/#pricing', 'Pricing', 'Тарифы'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Become a frontend developer in 6 months — Quillbridge', 'Фронтенд-разработчик за 6 месяцев — Quillbridge'],
      description: ['Online frontend course with live mentors: HTML, CSS, JavaScript, React and TypeScript, 12 real projects and career support until you are hired.', 'Онлайн-курс фронтенд-разработки с наставниками: HTML, CSS, JavaScript, React и TypeScript, 12 реальных проектов и помощь с трудоустройством.'],
      sections: [
        ['hero', { variant: 'split', props: { eyebrow: L('Next cohort starts 12 January', 'Следующий поток стартует 12 января'), heading: L('Become a frontend developer in 6 months', 'Станьте фронтенд-разработчиком за 6 месяцев'), subheading: L('Live mentors, weekly code reviews and 12 portfolio projects. Study 10–12 hours a week alongside your job.', 'Живые наставники, еженедельное ревью кода и 12 проектов в портфолио. 10–12 часов в неделю, можно совмещать с работой.'), primaryCta: { label: L('Choose a plan', 'Выбрать тариф'), href: '#pricing' }, secondaryCta: { label: L('See the programme', 'Смотреть программу'), href: '#program' }, image: { ...art('abstract', 22, L('Student coding on a laptop with mentor feedback', 'Студент пишет код с комментариями наставника')), priority: true } } }],
        ['stats', { props: { items: [{ value: L('6'), label: L('months of study', 'месяцев обучения') }, { value: L('12'), label: L('portfolio projects', 'проектов в портфолио') }, { value: L('1:8'), label: L('mentor-to-student ratio', 'наставник на 8 студентов') }, { value: L('82%'), label: L('graduates hired within 6 months', 'выпускников трудоустроены за 6 месяцев') }] } }],
        ['curriculum', { attrs: { id: 'program', className: '', data: {} }, props: { eyebrow: L('Programme', 'Программа'), heading: L('Six modules from zero to job-ready', 'Шесть модулей с нуля до готовности к работе'), modules: [
          { title: L('Web foundations: HTML and CSS', 'Основы веба: HTML и CSS'), duration: L('4 weeks · 2 projects', '4 недели · 2 проекта'), lessons: L('Semantic HTML and accessibility\nModern CSS: Flexbox and Grid\nResponsive design\nProject: landing page', 'Семантический HTML и доступность\nСовременный CSS: Flexbox и Grid\nАдаптивная вёрстка\nПроект: лендинг') },
          { title: L('JavaScript essentials', 'Основы JavaScript'), duration: L('5 weeks · 3 projects', '5 недель · 3 проекта'), lessons: L('Variables, functions and data structures\nDOM and events\nAsync code and fetch\nProject: weather app', 'Переменные, функции и структуры данных\nDOM и события\nАсинхронный код и fetch\nПроект: приложение погоды') },
          { title: L('Git, tooling and teamwork', 'Git, инструменты и командная работа'), duration: L('2 weeks · 1 project', '2 недели · 1 проект'), lessons: L('Git and pull requests\nnpm, Vite and linting\nCode review practice', 'Git и pull request\nnpm, Vite и линтеры\nПрактика код-ревью') },
          { title: L('React', 'React'), duration: L('6 weeks · 3 projects', '6 недель · 3 проекта'), lessons: L('Components, props and state\nHooks and data fetching\nRouting and forms\nProject: online store', 'Компоненты, props и состояние\nХуки и загрузка данных\nРоутинг и формы\nПроект: интернет-магазин') },
          { title: L('TypeScript and testing', 'TypeScript и тестирование'), duration: L('4 weeks · 2 projects', '4 недели · 2 проекта'), lessons: L('Types and generics\nTyping React apps\nUnit and component tests', 'Типы и дженерики\nТипизация React-приложений\nUnit- и компонентные тесты') },
          { title: L('Final project and career', 'Дипломный проект и карьера'), duration: L('5 weeks · 1 project', '5 недель · 1 проект'), lessons: L('Team project with a real client brief\nPortfolio and CV review\nMock interviews', 'Командный проект по брифу реального заказчика\nРевью портфолио и резюме\nТренировочные собеседования') },
        ] } }],
        ['team', { props: { heading: L('Your mentors', 'Ваши наставники'), items: [
          { name: L('Daniel Okafor', 'Дэниел Окафор'), role: L('Senior Frontend Engineer, fintech', 'Senior Frontend Engineer, финтех'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Daniel Okafor', 'Портрет Дэниела Окафора'), width: 400, height: 400 } },
          { name: L('Sofia Marin', 'София Марин'), role: L('Design systems lead', 'Руководитель дизайн-систем'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Sofia Marin', 'Портрет Софии Марин'), width: 400, height: 400 } },
          { name: L('Kenji Watanabe', 'Кэндзи Ватанабэ'), role: L('Staff Engineer, e-commerce', 'Staff Engineer, e-commerce'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Kenji Watanabe', 'Портрет Кэндзи Ватанабэ'), width: 400, height: 400 } },
          { name: L('Amira Haddad', 'Амира Хаддад'), role: L('Career coach, ex-recruiter', 'Карьерный консультант, бывший рекрутер'), photo: { src: '/assets/img/wb-portrait-4.svg', alt: L('Portrait of Amira Haddad', 'Портрет Амиры Хаддад'), width: 400, height: 400 } },
        ] } }],
        ['pricing', { attrs: { id: 'pricing', className: '', data: {} }, props: { heading: L('Choose how you learn', 'Выберите формат обучения'), intro: L('All plans include lifetime access to course materials.', 'Во всех тарифах — бессрочный доступ к материалам.'), items: [
          { name: L('Self-paced', 'Самостоятельно'), price: L('$490', '$490'), period: L(' one-time', ' разово'), features: L('All 6 modules\nAutomated checks\nCommunity chat', 'Все 6 модулей\nАвтоматические проверки\nЧат сообщества'), cta: { label: L('Start learning', 'Начать'), href: '/contact' } },
          { name: L('Mentored', 'С наставником'), price: L('$290', '$290'), period: L('/month × 6', '/мес × 6'), features: L('Everything in Self-paced\nWeekly code review\nLive group sessions\nCareer support', 'Всё из «Самостоятельно»\nЕженедельное ревью кода\nГрупповые онлайн-занятия\nПомощь с трудоустройством'), cta: { label: L('Join the cohort', 'Записаться в поток'), href: '/contact' }, featured: true },
          { name: L('Team', 'Для команд'), price: L('Custom', 'Индивидуально'), period: L(''), features: L('Private cohort for 5+ people\nProgramme adapted to your stack\nProgress reports', 'Отдельный поток от 5 человек\nПрограмма под ваш стек\nОтчёты о прогрессе'), cta: { label: L('Request a quote', 'Запросить предложение'), href: '/contact' } },
        ] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'center' } }],
        ['testimonials', { props: { heading: L('Graduates about the course', 'Выпускники о курсе'), items: [{ quote: L('I went from warehouse shifts to a junior frontend role in seven months.', 'За семь месяцев я перешёл от смен на складе к позиции junior frontend.'), author: L('Carlos M.', 'Карлос М.'), role: L('Frontend developer, Brisk & Lowe', 'Фронтенд-разработчик, Brisk & Lowe') }, { quote: L('Weekly code reviews taught me more than two years of tutorials.', 'Еженедельное ревью кода научило меня большему, чем два года самостоятельных уроков.'), author: L('Julia W.', 'Юлия В.'), role: L('Graduate, cohort 14', 'Выпускница 14-го потока') }, { quote: L('The final project with a real client got me my first offer.', 'Дипломный проект с реальным заказчиком принёс мне первый оффер.'), author: L('Ahmed R.', 'Ахмед Р.'), role: L('React developer, Quillon Freight', 'React-разработчик, Quillon Freight') }] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'left' } }],
        ['faq', { props: { heading: L('Before you enrol', 'Перед записью'), items: [
          { q: L('Do I need any experience?', 'Нужен ли опыт?'), a: L('No. The first module starts from zero; you need a computer and 10–12 hours a week.', 'Нет. Первый модуль начинается с нуля; нужен компьютер и 10–12 часов в неделю.') },
          { q: L('Can I get a refund?', 'Можно ли вернуть деньги?'), a: L('Yes, a full refund within the first 14 days, no questions asked.', 'Да, полный возврат в течение первых 14 дней без объяснения причин.') },
          { q: L('Will I get a certificate?', 'Будет ли сертификат?'), a: L('Yes, after you complete the final project.', 'Да, после защиты дипломного проекта.') },
        ] } }],
      ],
    },
    { slug: 'products', title: ['All courses — Quillbridge School of Code', 'Все курсы — Quillbridge School of Code'], description: ['Online courses in frontend, backend and UX design with mentors and real projects. Compare duration, format and price.', 'Онлайн-курсы по фронтенду, бэкенду и UX-дизайну с наставниками и реальными проектами. Сравните длительность, формат и цену.'], sections: [centeredHero(L, 'All courses', 'Все курсы', 'Every course includes mentor reviews and portfolio projects.', 'В каждом курсе — ревью наставника и проекты в портфолио.'), ['catalog', { props: { heading: L('Courses', 'Курсы'), limit: 0, showPrice: true } }]] },
    { slug: 'contact', title: ['Enrol or ask a question — Quillbridge School of Code', 'Запись и вопросы — Quillbridge School of Code'], description: ['Book a free consultation with an admissions advisor: choose a course, check your schedule and find the right plan.', 'Запишитесь на бесплатную консультацию: подберём курс, график и подходящий тариф.'], sections: [centeredHero(L, 'Talk to admissions', 'Консультация по обучению'), ['contact', {}]] },
  ],
  collections: [{ id: 'products', label: L('Courses', 'Курсы'), kind: 'products', fields: productFields(L), items: [
    { id: 'it_frontend', slug: 'frontend-developer', draft: false, data: { title: L('Frontend developer', 'Фронтенд-разработчик'), summary: L('6 months · HTML, CSS, JavaScript, React, TypeScript.', '6 месяцев · HTML, CSS, JavaScript, React, TypeScript.'), body: L('## Who this course is for\n\nBeginners and career changers who want a job in web development.\n\n## What you will build\n\nTwelve projects, from a landing page to a full online store.', '## Для кого курс\n\nДля новичков и тех, кто меняет профессию и хочет работать в веб-разработке.\n\n## Что вы создадите\n\nДвенадцать проектов — от лендинга до полноценного интернет-магазина.'), category: 'Development', price: 'from $290/mo', priceValue: 290, currency: 'USD', image: art('abstract', 23, L('Frontend course cover', 'Обложка курса фронтенда')) } },
    { id: 'it_backend', slug: 'backend-nodejs', draft: false, data: { title: L('Backend with Node.js', 'Бэкенд на Node.js'), summary: L('5 months · Node.js, PostgreSQL, APIs, Docker.', '5 месяцев · Node.js, PostgreSQL, API, Docker.'), body: L('Build secure APIs and deploy them to production.', 'Создавайте безопасные API и выводите их в продакшен.'), category: 'Development', price: 'from $290/mo', priceValue: 290, currency: 'USD', image: art('abstract', 24, L('Backend course cover', 'Обложка курса бэкенда')) } },
    { id: 'it_ux', slug: 'ux-ui-design', draft: false, data: { title: L('UX/UI design', 'UX/UI-дизайн'), summary: L('4 months · research, Figma, design systems.', '4 месяца · исследования, Figma, дизайн-системы.'), body: L('From user research to a polished design system.', 'От исследований пользователей до готовой дизайн-системы.'), category: 'Design', price: 'from $250/mo', priceValue: 250, currency: 'USD', image: art('abstract', 25, L('UX course cover', 'Обложка курса UX')) } },
  ] }],
  forms: [contactForm(L, [{ name: 'course', type: 'select', label: L('Course', 'Курс'), required: false, options: ['Frontend developer', 'Backend with Node.js', 'UX/UI design'], maxLength: 60 }])],
});

// ------------------------------------------------------------------ media / knowledge base

const kbPost = (L: Tx, slug: string, date: string, cat: string, t: [string, string], s: [string, string], body: [string, string], n: number) => ({
  id: `it_${slug}`, slug, publishedAt: `${date}T08:00:00.000Z`, draft: false,
  data: { title: L(...t), summary: L(...s), body: L(...body), category: cat, image: art('abstract', n, L(...t)) },
});

const media = (L: Tx): TemplateDecl => ({
  id: 'media-kb',
  name: 'Smallwork Notes',
  preset: 'graphite',
  adminPreset: 'blog',
  nav: [['/', 'Home', 'Главная'], ['/news', 'All articles', 'Все статьи'], ['/about', 'About', 'О проекте'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Smallwork Notes — practical guides for small business owners', 'Smallwork Notes — гайды для владельцев малого бизнеса'],
      description: ['Clear, tested guides on pricing, hiring, marketing and finance for small business owners. Search the knowledge base or browse by topic.', 'Понятные проверенные гайды о ценах, найме, маркетинге и финансах для малого бизнеса. Ищите по базе знаний или по рубрикам.'],
      sections: [
        ['hero', { variant: 'centered', props: { eyebrow: L('Knowledge base', 'База знаний'), heading: L('Practical answers for running a small business', 'Практичные ответы для управления малым бизнесом'), subheading: L('Step-by-step guides written by operators, reviewed by accountants and lawyers.', 'Пошаговые гайды от практиков, проверенные бухгалтерами и юристами.'), primaryCta: { label: L('Browse articles', 'Смотреть статьи'), href: '/news' }, image: undefined, secondaryCta: undefined } }],
        ['search', { props: { heading: L('Find a guide', 'Найдите гайд'), collection: 'news' } }],
        ['news', { props: { eyebrow: L('Latest', 'Новое'), heading: L('Recently published', 'Недавно опубликовано'), limit: 6, allLink: { label: L('All articles', 'Все статьи'), href: '/news' } } }],
        ['features', { props: { heading: L('How we write', 'Как мы пишем'), items: [
          { icon: 'check', title: L('Tested in practice', 'Проверено на практике'), text: L('Every guide is based on a real business case.', 'Каждый гайд основан на реальном кейсе.') },
          { icon: 'shield', title: L('Expert reviewed', 'Проверено экспертами'), text: L('Finance and legal articles are reviewed by licensed professionals.', 'Финансовые и юридические статьи проверяют лицензированные специалисты.') },
          { icon: 'clock', title: L('Kept up to date', 'Актуально'), text: L('We review every article at least once a year.', 'Пересматриваем каждую статью минимум раз в год.') },
        ] } }],
        ['cta', { props: { heading: L('Get one useful guide every week', 'Один полезный гайд в неделю'), text: L('No spam — unsubscribe in one click.', 'Без спама — отписка в один клик.'), cta: { label: L('Subscribe', 'Подписаться'), href: '/contact' } } }],
      ],
    },
    { slug: 'news', title: ['All articles — Smallwork Notes', 'Все статьи — Smallwork Notes'], description: ['Every Smallwork Notes guide by topic: pricing, hiring, marketing, finance and operations. Search by keyword or filter by category.', 'Все гайды Smallwork Notes по темам: цены, найм, маркетинг, финансы и операции. Поиск по словам и фильтр по рубрикам.'], sections: [centeredHero(L, 'All articles', 'Все статьи'), ['search', { props: { heading: L('Search and filter', 'Поиск и рубрики'), collection: 'news' } }], ['news', { props: { heading: L('Articles', 'Статьи'), limit: 0 } }]] },
    { slug: 'about', title: ['About Smallwork Notes', 'О проекте Smallwork Notes'], description: ['Smallwork Notes is an independent knowledge base for small business owners, funded by readers and free of sponsored content.', 'Smallwork Notes — независимая база знаний для владельцев малого бизнеса, без спонсорских материалов.'], sections: [centeredHero(L, 'Independent and reader-funded', 'Независимый проект на поддержке читателей'), ['about', { props: { eyebrow: L('Our mission', 'Наша миссия'), heading: L('No sponsored content, ever', 'Никаких спонсорских материалов'), body: L('Smallwork Notes is funded by 4,000 readers who support us monthly.\n\nWe never accept payment for coverage, so every recommendation is independent.', 'Smallwork Notes существует благодаря 4000 читателей, которые поддерживают нас ежемесячно.\n\nМы никогда не берём деньги за публикации, поэтому каждая рекомендация независима.'), image: art('abstract', 36, L('Editors reviewing an article draft', 'Редакторы проверяют черновик статьи')) } }], ['team', { props: { heading: L('Editors', 'Редакция'), items: [{ name: L('Grace Holloway', 'Грейс Холлоуэй'), role: L('Editor-in-chief', 'Главный редактор'), photo: { src: '/assets/img/wb-portrait-1.svg', alt: L('Portrait of Grace Holloway', 'Портрет: Грейс Холлоуэй'), width: 400, height: 400 } }, { name: L('Ivan Petrov', 'Иван Петров'), role: L('Finance editor, CPA', 'Редактор по финансам, CPA'), photo: { src: '/assets/img/wb-portrait-2.svg', alt: L('Portrait of Ivan Petrov', 'Портрет: Иван Петров'), width: 400, height: 400 } }, { name: L('Nadia Rahman', 'Надя Рахман'), role: L('Marketing editor', 'Редактор по маркетингу'), photo: { src: '/assets/img/wb-portrait-3.svg', alt: L('Portrait of Nadia Rahman', 'Портрет: Надя Рахман'), width: 400, height: 400 } }] } }]] },
    { slug: 'contact', title: ['Contact Smallwork Notes', 'Контакты Smallwork Notes'], description: ['Suggest a topic, report an error in an article or ask about partnerships. We read every message.', 'Предложите тему, сообщите об ошибке в статье или задайте вопрос о партнёрстве. Мы читаем каждое письмо.'], sections: [centeredHero(L, 'Write to the editors', 'Напишите редакции'), ['contact', {}]] },
  ],
  collections: [{ id: 'news', label: L('Articles', 'Статьи'), kind: 'posts', fields: [...postFields(L), { key: 'category', label: L('Category', 'Рубрика'), type: 'select', required: true, localized: false, options: ['Pricing', 'Hiring', 'Marketing', 'Finance'] }], items: [
    kbPost(L, 'how-to-raise-prices', '2026-11-21', 'Pricing', ['How to raise prices without losing customers', 'Как поднять цены и не потерять клиентов'], ['A five-step plan, with email templates for announcing the change.', 'План из пяти шагов и шаблоны писем для объявления.'], ['## Check your margins first\n\nList your top ten products and their real cost, including time.\n\n## Announce early and explain\n\nGive regular customers 30 days’ notice and explain what improves.\n\n## Measure the result\n\nTrack churn and average order value for two months.', '## Сначала проверьте маржу\n\nВыпишите десять главных товаров и их реальную себестоимость, включая время.\n\n## Предупредите заранее и объясните\n\nДайте постоянным клиентам 30 дней и расскажите, что станет лучше.\n\n## Измерьте результат\n\nОтслеживайте отток и средний чек в течение двух месяцев.'], 26),
    kbPost(L, 'first-hire-checklist', '2026-11-14', 'Hiring', ['Your first hire: a complete checklist', 'Первый сотрудник: полный чек-лист'], ['Contracts, payroll, onboarding and the mistakes to avoid.', 'Договор, зарплата, адаптация и ошибки, которых стоит избежать.'], ['## Before the job ad\n\nWrite down the outcomes you expect in the first 90 days.\n\n## Paperwork\n\nPrepare the contract, payroll registration and access rights.\n\n## The first week\n\nPlan each day and assign a buddy.', '## До публикации вакансии\n\nЗапишите результаты, которых ждёте за первые 90 дней.\n\n## Документы\n\nПодготовьте договор, регистрацию в зарплатной системе и доступы.\n\n## Первая неделя\n\nРаспланируйте каждый день и назначьте наставника.'], 27),
    kbPost(L, 'local-seo-basics', '2026-11-07', 'Marketing', ['Local SEO in one afternoon', 'Локальное SEO за один день'], ['Business profile, reviews and pages that bring nearby customers.', 'Профиль компании, отзывы и страницы, которые приводят клиентов поблизости.'], ['## Claim your business profile\n\nAdd hours, photos and categories.\n\n## Ask for reviews\n\nSend a short link after every completed order.\n\n## One page per service area\n\nWrite useful local content, not keyword lists.', '## Подтвердите профиль компании\n\nДобавьте часы работы, фото и категории.\n\n## Просите отзывы\n\nОтправляйте короткую ссылку после каждого заказа.\n\n## Страница на каждый район\n\nПишите полезный локальный текст, а не списки ключевых слов.'], 28),
    kbPost(L, 'cash-flow-forecast', '2026-10-31', 'Finance', ['Build a 13-week cash-flow forecast', 'Прогноз денежного потока на 13 недель'], ['A simple spreadsheet method that warns you about gaps early.', 'Простой метод в таблице, который заранее предупреждает о кассовых разрывах.'], ['## List every inflow\n\nUse invoice due dates, not sales dates.\n\n## List every outflow\n\nInclude taxes, rent and annual subscriptions.\n\n## Update weekly\n\nCompare forecast and actuals every Monday.', '## Перечислите все поступления\n\nИспользуйте даты оплаты счетов, а не продаж.\n\n## Перечислите все платежи\n\nВключите налоги, аренду и годовые подписки.\n\n## Обновляйте еженедельно\n\nСравнивайте прогноз и факт каждый понедельник.'], 29),
  ] }],
});

// ------------------------------------------------------------------ events & booking

const events = (L: Tx): TemplateDecl => ({
  id: 'events',
  name: 'Northlight Summit',
  preset: 'midnight',
  orgType: 'Organization',
  adminPreset: 'catalog',
  org: { address: 'Riverside Forum, Lisbon, Lisbon' },
  nav: [['/', 'Summit', 'Саммит'], ['/#schedule', 'Schedule', 'Расписание'], ['/#tickets', 'Tickets', 'Билеты'], ['/contact', 'Register', 'Регистрация']],
  pages: [
    {
      slug: '',
      title: ['Northlight Summit 2027 — 14–15 May, Lisbon', 'Northlight Summit 2027 — 14–15 мая, Лиссабон'],
      description: ['Two days, three halls and 40 speakers on applied AI, product and engineering leadership. Lisbon, 14–15 May 2027. Early-bird tickets on sale.', 'Два дня, три зала и 40 спикеров о прикладном ИИ, продукте и инженерном лидерстве. Лиссабон, 14–15 мая 2027. Ранние билеты в продаже.'],
      sections: [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('14–15 May 2027 · Lisbon', '14–15 мая 2027 · Лиссабон'), heading: L('Two days with the people who ship applied AI', 'Два дня с теми, кто внедряет прикладной ИИ'), subheading: L('40 speakers, 3 halls and hands-on workshops for product and engineering leaders.', '40 спикеров, 3 зала и практические воркшопы для лидеров продукта и разработки.'), primaryCta: { label: L('Request tickets', 'Заявка на билеты'), href: '#tickets' }, secondaryCta: { label: L('See the schedule', 'Смотреть расписание'), href: '#schedule' }, image: { ...art('abstract', 30, L('Conference stage with audience', 'Сцена конференции и зрители')), priority: true } } }],
        ['stats', { props: { items: [{ value: L('40'), label: L('speakers', 'спикеров') }, { value: L('3'), label: L('halls', 'зала') }, { value: L('1,500'), label: L('attendees', 'участников') }, { value: L('12'), label: L('workshops', 'воркшопов') }] }, style: { background: 'dark', paddingY: 'md', columns: 4, align: 'left' } }],
        ['schedule', { attrs: { id: 'schedule', className: '', data: {} }, props: { eyebrow: L('Programme', 'Программа'), heading: L('Schedule by day and hall', 'Расписание по дням и залам'), allLabel: L('All halls', 'Все залы'), days: [
          { label: L('Day 1 · Friday, 14 May', 'День 1 · пятница, 14 мая'), sessions: [
            { time: L('09:00'), title: L('Registration and coffee', 'Регистрация и кофе'), speaker: L(''), room: L('Foyer', 'Фойе') },
            { time: L('10:00'), title: L('Opening keynote: AI that pays for itself', 'Открытие: ИИ, который окупается'), speaker: L('Lena Fischer, CTO', 'Лена Фишер, CTO'), room: L('Main hall', 'Главный зал') },
            { time: L('11:30'), title: L('Evaluating LLM features in production', 'Оценка LLM-функций в продакшене'), speaker: L('Rafael Costa', 'Рафаэл Кошта'), room: L('Hall B', 'Зал B') },
            { time: L('11:30'), title: L('Workshop: retrieval pipelines', 'Воркшоп: пайплайны поиска'), speaker: L('Mei Lin', 'Мэй Линь'), room: L('Workshop room', 'Зал воркшопов') },
            { time: L('14:00'), title: L('Panel: hiring for AI teams', 'Панель: найм в ИИ-команды'), speaker: L('Four engineering leaders', 'Четыре инженерных руководителя'), room: L('Main hall', 'Главный зал') },
          ] },
          { label: L('Day 2 · Saturday, 15 May', 'День 2 · суббота, 15 мая'), sessions: [
            { time: L('10:00'), title: L('Product strategy when models change monthly', 'Продуктовая стратегия, когда модели меняются ежемесячно'), speaker: L('Aisha Bello', 'Айша Белло'), room: L('Main hall', 'Главный зал') },
            { time: L('11:30'), title: L('Cost control for inference', 'Контроль затрат на инференс'), speaker: L('Tomás Rivera', 'Томас Ривера'), room: L('Hall B', 'Зал B') },
            { time: L('11:30'), title: L('Workshop: agent testing', 'Воркшоп: тестирование агентов'), speaker: L('Jonas Berg', 'Йонас Берг'), room: L('Workshop room', 'Зал воркшопов') },
            { time: L('16:00'), title: L('Closing keynote and networking', 'Закрытие и нетворкинг'), speaker: L('Organisers', 'Организаторы'), room: L('Main hall', 'Главный зал') },
          ] },
        ] } }],
        ['team', { props: { heading: L('Featured speakers', 'Спикеры'), items: [
          { name: L('Lena Fischer'), role: L('CTO, logistics platform', 'CTO, логистическая платформа'), photo: { src: '/assets/img/wb-portrait-5.svg', alt: L('Portrait of Lena Fischer', 'Портрет Лены Фишер'), width: 400, height: 400 } },
          { name: L('Rafael Costa'), role: L('ML platform lead', 'Руководитель ML-платформы'), photo: { src: '/assets/img/wb-portrait-6.svg', alt: L('Portrait of Rafael Costa', 'Портрет Рафаэла Кошты'), width: 400, height: 400 } },
          { name: L('Mei Lin'), role: L('Search engineer', 'Инженер поиска'), photo: { src: '/assets/img/wb-portrait-7.svg', alt: L('Portrait of Mei Lin', 'Портрет Мэй Линь'), width: 400, height: 400 } },
          { name: L('Aisha Bello'), role: L('VP Product', 'VP Product'), photo: { src: '/assets/img/wb-portrait-8.svg', alt: L('Portrait of Aisha Bello', 'Портрет Айши Белло'), width: 400, height: 400 } },
        ] } }],
        ['pricing', { attrs: { id: 'tickets', className: '', data: {} }, props: { heading: L('Tickets', 'Билеты'), intro: L('Prices include VAT. Free cancellation until 1 April.', 'Цены с НДС. Бесплатная отмена до 1 апреля.'), items: [
          { name: L('Early bird', 'Ранний'), price: L('€390'), period: L(' until 31 Jan', ' до 31 янв'), features: L('Both days\nAll talks and panels\nLunch and coffee', 'Оба дня\nВсе доклады и панели\nОбед и кофе'), cta: { label: L('Register', 'Зарегистрироваться'), href: '/contact' }, featured: true },
          { name: L('Standard', 'Стандарт'), price: L('€590'), period: L(''), features: L('Both days\nAll talks and panels\nLunch and coffee', 'Оба дня\nВсе доклады и панели\nОбед и кофе'), cta: { label: L('Register', 'Зарегистрироваться'), href: '/contact' } },
          { name: L('Workshop pass', 'С воркшопами'), price: L('€890'), period: L(''), features: L('Everything in Standard\nTwo workshops of your choice\nSpeakers’ dinner', 'Всё из «Стандарта»\nДва воркшопа на выбор\nУжин со спикерами'), cta: { label: L('Register', 'Зарегистрироваться'), href: '/contact' } },
        ] }, style: { background: 'surface', paddingY: 'lg', columns: 3, align: 'center' } }],
        ['faq', { props: { heading: L('Practical information', 'Практическая информация'), items: [
          { q: L('Where is the venue?', 'Где проходит мероприятие?'), a: L('Riverside Forum, Lisbon, 10 minutes by metro from the city centre.', 'Riverside Forum (Лиссабон), 10 минут на метро от центра.') },
          { q: L('Can I transfer my ticket?', 'Можно ли передать билет?'), a: L('Yes, free of charge until 7 May.', 'Да, бесплатно до 7 мая.') },
          { q: L('Will talks be recorded?', 'Будут ли записи докладов?'), a: L('Main hall talks are recorded and shared with attendees within two weeks.', 'Доклады главного зала записываются и доступны участникам в течение двух недель.') },
        ] } }],
      ],
    },
    { slug: 'contact', title: ['Register for Northlight Summit 2027', 'Регистрация на Northlight Summit 2027'], description: ['Register for Northlight Summit 2027 in Lisbon: choose your ticket, add workshops and receive the invoice by email.', 'Регистрация на Northlight Summit 2027 в Лиссабоне: выберите билет, добавьте воркшопы и получите счёт по почте.'], sections: [centeredHero(L, 'Register', 'Регистрация', 'We will email the invoice and your e-ticket.', 'Мы пришлём счёт и электронный билет на почту.'), ['contact', { props: { heading: L('Your registration', 'Ваша регистрация'), form: 'registration' } }]] },
  ],
  forms: [{
    ...contactForm(L),
    id: 'registration',
    fields: [
      { name: 'name', type: 'text', label: L('Full name', 'Имя и фамилия'), required: true, maxLength: 120 },
      { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: true, maxLength: 200 },
      { name: 'company', type: 'text', label: L('Company', 'Компания'), required: false, maxLength: 160 },
      { name: 'ticket', type: 'select', label: L('Ticket', 'Билет'), required: true, options: ['Early bird', 'Standard', 'Workshop pass'], maxLength: 40 },
      { name: 'quantity', type: 'select', label: L('Number of tickets', 'Количество билетов'), required: true, options: ['1', '2', '3', '4', '5'], maxLength: 2 },
      { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
    ],
    submitLabel: L('Register', 'Зарегистрироваться'),
    successMessage: L('Thank you! The invoice and your e-ticket are on their way to your inbox.', 'Спасибо! Счёт и электронный билет отправлены на вашу почту.'),
  }],
});

// ------------------------------------------------------------------ expert portfolio

const portfolio = (L: Tx): TemplateDecl => ({
  id: 'portfolio',
  name: 'Elena Park',
  preset: 'sand',
  orgType: 'Organization',
  adminPreset: 'blog',
  nav: [['/', 'Work', 'Работы'], ['/news', 'Case studies', 'Кейсы'], ['/about', 'About', 'Обо мне'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    {
      slug: '',
      title: ['Elena Park — product designer for B2B software', 'Елена Пак — продуктовый дизайнер B2B-сервисов'],
      description: ['Independent product designer helping B2B SaaS teams simplify complex workflows. Case studies, services and availability for new projects.', 'Независимый продуктовый дизайнер: помогаю B2B SaaS-командам упрощать сложные сценарии. Кейсы, услуги и свободные даты.'],
      sections: [
        ['hero', { variant: 'split', props: { eyebrow: L('Available from February', 'Свободна с февраля'), heading: L('I design B2B software people actually enjoy using', 'Проектирую B2B-сервисы, которыми приятно пользоваться'), subheading: L('Ten years of product design for fintech, logistics and developer tools. I work with founders and product teams from research to shipped UI.', 'Десять лет продуктового дизайна для финтеха, логистики и инструментов разработчиков. Работаю с основателями и продуктовыми командами — от исследования до готового интерфейса.'), primaryCta: { label: L('Discuss a project', 'Обсудить проект'), href: '/contact' }, secondaryCta: { label: L('See case studies', 'Смотреть кейсы'), href: '/news' }, image: { src: '/assets/img/wb-portrait-9.svg', alt: L('Portrait of Elena Park', 'Портрет Елены Пак'), width: 400, height: 400, priority: true } } }],
        ['logos', { props: { heading: L('Selected clients', 'Избранные клиенты'), items: ['Varnhold', 'Quillon Freight', 'Orvane Labs', 'Tessaly Bank', 'Brisk & Lowe'].map((n) => ({ name: L(n) })) } }],
        ['news', { props: { eyebrow: L('Case studies', 'Кейсы'), heading: L('Recent work', 'Недавние работы'), limit: 3, allLink: { label: L('All case studies', 'Все кейсы'), href: '/news' } } }],
        ['services', { props: { heading: L('How I can help', 'Чем могу помочь'), items: [
          { icon: 'spark', title: L('Product discovery', 'Продуктовое исследование'), text: L('Interviews, journey maps and a prioritised problem list in 3 weeks.', 'Интервью, карты пути пользователя и приоритизированный список проблем за 3 недели.') },
          { icon: 'code', title: L('UX/UI design', 'UX/UI-дизайн'), text: L('Flows, prototypes and developer-ready UI in Figma.', 'Сценарии, прототипы и готовый для разработки интерфейс в Figma.') },
          { icon: 'box', title: L('Design systems', 'Дизайн-системы'), text: L('Tokens, components and documentation your team can maintain.', 'Токены, компоненты и документация, которые команда сможет поддерживать.') },
        ] } }],
        ['testimonials', { props: { heading: L('Kind words', 'Отзывы'), items: [
          { quote: L('Elena turned a 14-step onboarding into four screens. Activation rose 38%.', 'Елена превратила онбординг из 14 шагов в четыре экрана. Активация выросла на 38%.'), author: L('Marcus Lee', 'Маркус Ли'), role: L('CEO, Varnhold', 'CEO, Varnhold') },
          { quote: L('The design system she built still saves us weeks every quarter.', 'Созданная ею дизайн-система до сих пор экономит нам недели каждый квартал.'), author: L('Hanna Novak', 'Ханна Новак'), role: L('Head of Product, Quillon Freight', 'Head of Product, Quillon Freight') },
        ] } }],
        ['cta', { props: { heading: L('Have a complex product to simplify?', 'Есть сложный продукт, который нужно упростить?'), text: L('Tell me about it — I reply within two working days.', 'Расскажите о нём — отвечу в течение двух рабочих дней.'), cta: { label: L('Get in touch', 'Связаться'), href: '/contact' } } }],
      ],
    },
    { slug: 'news', title: ['Case studies — Elena Park', 'Кейсы — Елена Пак'], description: ['Product design case studies: the problem, the process and measurable results for B2B SaaS, fintech and logistics teams.', 'Кейсы продуктового дизайна: задача, процесс и измеримый результат для B2B SaaS, финтеха и логистики.'], sections: [centeredHero(L, 'Case studies', 'Кейсы'), ['news', { props: { heading: L('All projects', 'Все проекты'), limit: 0 } }]] },
    { slug: 'about', title: ['About Elena Park', 'Обо мне — Елена Пак'], description: ['Product designer based in Berlin, working remotely with teams in Europe and North America. Background, process and tools.', 'Продуктовый дизайнер из Берлина, работаю удалённо с командами в Европе и Северной Америке. Опыт, процесс и инструменты.'], sections: [centeredHero(L, 'Hi, I’m Elena', 'Привет, я Елена'), ['about', { props: { heading: L('Background', 'Опыт'), body: L('I started as a frontend developer, which is why my designs are always buildable.\n\nToday I help B2B teams turn complex workflows into calm, fast interfaces.', 'Я начинала как фронтенд-разработчик, поэтому мои макеты всегда реализуемы.\n\nСегодня я помогаю B2B-командам превращать сложные процессы в спокойные и быстрые интерфейсы.'), image: { src: '/assets/img/wb-portrait-9.svg', alt: L('Elena Park at her desk', 'Елена Пак за рабочим столом'), width: 400, height: 400 } } }], ['stats', { props: { items: [{ value: L('10'), label: L('years in product design', 'лет в продуктовом дизайне') }, { value: L('45+'), label: L('B2B products shipped', 'запущенных B2B-продуктов') }, { value: L('+38%'), label: L('best activation uplift', 'лучший рост активации') }, { value: L('2 days'), label: L('reply time', 'срок ответа') }] }, style: { background: 'surface', paddingY: 'md', columns: 4, align: 'left' } }]] },
    { slug: 'contact', title: ['Contact Elena Park', 'Контакты — Елена Пак'], description: ['Start a product design project: share your goals, timeline and budget. I reply within two working days.', 'Начните проект: расскажите о целях, сроках и бюджете. Отвечаю в течение двух рабочих дней.'], sections: [centeredHero(L, 'Let’s work together', 'Давайте поработаем вместе'), ['contact', {}]] },
  ],
  collections: [{ id: 'news', label: L('Case studies', 'Кейсы'), kind: 'posts', fields: postFields(L), items: [
    { id: 'it_varnhold', slug: 'varnhold-onboarding', publishedAt: '2026-10-12T09:00:00.000Z', draft: false, data: { title: L('Varnhold: onboarding from 14 steps to 4', 'Varnhold: онбординг с 14 шагов до 4'), summary: L('Activation +38% in two months.', 'Активация +38% за два месяца.'), body: L('## The problem\n\nNew accounts dropped off before connecting a bank.\n\n## What we changed\n\nWe deferred optional settings and pre-filled company data.\n\n## Result\n\nActivation rose 38% and support tickets fell by a third.', '## Проблема\n\nНовые пользователи уходили до подключения банка.\n\n## Что изменили\n\nОтложили необязательные настройки и заполнили данные компании автоматически.\n\n## Результат\n\nАктивация выросла на 38%, обращений в поддержку стало на треть меньше.'), image: art('abstract', 31, L('Varnhold onboarding screens', 'Экраны онбординга Varnhold')) } },
    { id: 'it_quillon', slug: 'quillon-design-system', publishedAt: '2026-08-03T09:00:00.000Z', draft: false, data: { title: L('Quillon Freight: a design system for 6 products', 'Quillon Freight: дизайн-система для 6 продуктов'), summary: L('One component library, 40% faster UI delivery.', 'Одна библиотека компонентов, интерфейсы на 40% быстрее.'), body: L('A shared token set and 60 components replaced four diverging UI kits.', 'Общие токены и 60 компонентов заменили четыре разрозненных UI-кита.'), image: art('abstract', 32, L('Quillon Freight component library', 'Библиотека компонентов Quillon Freight')) } },
    { id: 'it_orvane', slug: 'orvane-dashboard', publishedAt: '2026-05-20T09:00:00.000Z', draft: false, data: { title: L('Orvane Labs: a dashboard developers trust', 'Orvane Labs: дашборд, которому доверяют разработчики'), summary: L('Weekly active use doubled after the redesign.', 'Еженедельное использование выросло вдвое после редизайна.'), body: L('We replaced vanity charts with three actionable views.', 'Мы заменили «красивые» графики тремя практичными представлениями.'), image: art('abstract', 33, L('Orvane Labs analytics dashboard', 'Аналитический дашборд Orvane Labs')) } },
  ] }],
});

// ------------------------------------------------------------------ link in bio

const linkInBio = (L: Tx): TemplateDecl => ({
  id: 'link-in-bio',
  noHeader: true,
  footer: { props: { columns: [], text: L('Handmade in Porto, Portugal.', 'Сделано вручную в Порту, Португалия.') } },
  name: 'Mira Lane',
  preset: 'coral',
  adminPreset: 'landing',
  nav: [],
  pages: [
    {
      slug: '',
      title: ['Mira Lane — ceramics, workshops and shop', 'Мира Лейн — керамика, мастер-классы и магазин'],
      description: ['Ceramic artist in Porto. Book a pottery workshop, shop handmade tableware, watch tutorials and follow new collections.', 'Художник-керамист из Порту. Мастер-классы по гончарному делу, посуда ручной работы, видеоуроки и новые коллекции.'],
      sections: [
        ['links', { props: {
          heading: L('Mira Lane'), bio: L('Ceramic artist in Porto · handmade tableware and weekend pottery workshops', 'Художник-керамист из Порту · посуда ручной работы и мастер-классы по выходным'),
          avatar: { src: '/assets/img/wb-portrait-10.svg', alt: L('Portrait of Mira Lane', 'Портрет Миры Лейн'), width: 400, height: 400 },
          items: [
            { icon: 'key', label: L('Book a pottery workshop', 'Записаться на мастер-класс'), href: '#book' },
            { icon: 'cart', label: L('Shop the new collection', 'Новая коллекция в магазине'), href: 'https://shop.example.com', external: true },
            { icon: 'star', label: L('Free glazing guide (PDF)', 'Бесплатный гайд по глазури (PDF)'), href: 'https://example.com/glazing-guide.pdf', external: true },
            { icon: 'globe', label: L('Watch tutorials', 'Смотреть видеоуроки'), href: 'https://video.example.com/@miralane', external: true },
            { icon: 'mail', label: L('Wholesale and collaborations', 'Опт и коллаборации'), href: 'mailto:hello@example.com' },
          ],
        } }],
        ['contact', { attrs: { id: 'book', className: '', data: {} }, props: { heading: L('Book a workshop', 'Запись на мастер-класс'), intro: L('Saturdays 10:00–13:00, up to 6 people, all materials and firing included — €75.', 'Суббота 10:00–13:00, до 6 человек, материалы и обжиг включены — €75.'), form: 'booking' }, style: { background: 'background', paddingY: 'lg', columns: 1, align: 'left' } }],
      ],
    },
  ],
  forms: [{
    ...contactForm(L),
    id: 'booking',
    fields: [
      { name: 'name', type: 'text', label: L('Name', 'Имя'), required: true, maxLength: 120 },
      { name: 'email', type: 'email', label: L('Email', 'Эл. почта'), required: true, maxLength: 200 },
      { name: 'date', type: 'select', label: L('Workshop date', 'Дата мастер-класса'), required: true, options: ['Saturday 6 Feb', 'Saturday 13 Feb', 'Saturday 20 Feb', 'Saturday 27 Feb'], maxLength: 40 },
      { name: 'people', type: 'select', label: L('People', 'Человек'), required: true, options: ['1', '2', '3', '4', '5', '6'], maxLength: 2 },
      { name: 'consent', type: 'checkbox', label: L('I agree to the processing of my personal data', 'Я согласен на обработку персональных данных'), required: true, maxLength: 10 },
    ],
    submitLabel: L('Request a place', 'Запросить место'),
    successMessage: L('Thank you! I will confirm your place by email within a day.', 'Спасибо! Я подтвержу место по почте в течение дня.'),
  }],
});

export const EXTRA_TEMPLATES: TemplateInfo[] = [
  { id: 'landing-quiz', category: 'landing', name: { en: 'Landing page · Quiz calculator', ru: 'Лендинг · Квиз-калькулятор' }, description: { en: 'High-converting landing with a 4-step estimate quiz, proof and FAQ.', ru: 'Конверсионный лендинг с 4-шаговым квизом-расчётом, доказательствами и FAQ.' }, build: (o) => buildTemplate(landing, o) },
  { id: 'online-school', category: 'education', name: { en: 'Online school · Courses', ru: 'Онлайн-школа · Курсы' }, description: { en: 'Course programme by modules, mentors, study plans and enrolment.', ru: 'Программа по модулям, наставники, тарифы обучения и запись.' }, build: (o) => buildTemplate(school, o) },
  { id: 'media-kb', category: 'media', name: { en: 'Media blog · Knowledge base', ru: 'Медиа-блог · База знаний' }, description: { en: 'Categories, instant search and articles with a table of contents.', ru: 'Рубрики, мгновенный поиск и статьи с оглавлением.' }, build: (o) => buildTemplate(media, o) },
  { id: 'events', category: 'events', name: { en: 'Event · Booking', ru: 'Мероприятие · Бронирование' }, description: { en: 'Schedule by day and hall, speakers, tickets and registration.', ru: 'Расписание по дням и залам, спикеры, билеты и регистрация.' }, build: (o) => buildTemplate(events, o) },
  { id: 'portfolio', category: 'portfolio', name: { en: 'Expert portfolio', ru: 'Портфолио эксперта' }, description: { en: 'Case studies, services, testimonials and project enquiries.', ru: 'Кейсы, услуги, отзывы и заявки на проект.' }, build: (o) => buildTemplate(portfolio, o) },
  { id: 'link-in-bio', category: 'linkinbio', name: { en: 'Link in bio (mobile)', ru: 'Мультиссылка (Link-in-Bio)' }, description: { en: 'One mobile page with big links and a booking form.', ru: 'Одна мобильная страница с крупными ссылками и формой записи.' }, build: (o) => buildTemplate(linkInBio, o) },
];

