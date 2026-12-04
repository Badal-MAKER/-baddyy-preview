/**
 * Catalogue expansion, part 2: two more templates for landing pages, education, media, events,
 * portfolio and link-in-bio. Same rules as part 1: a different business task and composition per
 * template, fictional names and facts, generated illustrations only.
 */
import { buildTemplate, contactForm, type TemplateDecl, type TemplateInfo, type Tx } from './build';
import {
  field, formOf, img, item, link, logo, page, pageHero, person, plan, portrait, post, postsCol, product, productsCol, qa, quizForm, quizSteps, quote, service, shot, stat, step,
  type QuizStepDecl,
} from './helpers';

const register = (L: Tx, id: string, extra: ReturnType<typeof field.text>[] = []) =>
  formOf(L, id, [field.name(L), field.email(L), ...extra], ['Save my seat', 'Записаться'], ['You are registered! The joining link is on its way to your inbox.', 'Вы зарегистрированы! Ссылка для подключения уже в вашей почте.']);

// ================================================================== Landing

/** Free webinar / masterclass registration: agenda, host, proof, one form. */
const webinar = (L: Tx): TemplateDecl => ({
  id: 'landing-webinar',
  name: 'Orrin Academy',
  preset: 'plum',
  orgType: 'Organization',
  adminPreset: 'landing',
  footer: { variant: 'minimal', props: { legal: L('Free live session · recording sent to every registrant', 'Бесплатный эфир · запись получат все зарегистрированные') } },
  nav: [['/#learn', 'What you’ll learn', 'Программа'], ['/#agenda', 'Agenda', 'План эфира'], ['/#register', 'Register', 'Регистрация'], ['/contact', 'Questions', 'Вопросы']],
  pages: [
    page('', ['Price your freelance work with confidence — free masterclass', 'Как назначать цену за фриланс — бесплатный мастер-класс'], ['A free 75-minute live masterclass for freelancers: value-based pricing, writing proposals and raising rates without losing clients. Recording included.', 'Бесплатный 75-минутный эфир для фрилансеров: ценообразование от ценности, коммерческие предложения и повышение ставок без потери клиентов.'], [
      ['hero', { variant: 'centered', props: { eyebrow: L('Free live masterclass · Thursday 18:00 CET', 'Бесплатный эфир · четверг, 18:00 CET'), heading: L('Stop charging by the hour. Start pricing by value.', 'Перестаньте брать почасово. Назначайте цену по ценности.'), subheading: L('In 75 minutes you will rebuild one real proposal and leave with a pricing sheet you can use the next morning.', 'За 75 минут вы пересоберёте одно реальное предложение и уйдёте с прайс-листом, которым воспользуетесь уже утром.'), primaryCta: link(L, ['Save my free seat', 'Записаться бесплатно'], '#register'), secondaryCta: link(L, ['See the agenda', 'Посмотреть план'], '#agenda'), image: img(L, 'abstract', 301, ['Host presenting a pricing framework on screen', 'Ведущая показывает схему ценообразования'], true) } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '11,400', ['freelancers trained', 'фрилансеров прошли обучение']), stat(L, '+38%', ['average rate increase', 'средний рост ставки']), stat(L, '75 min', ['live, with Q&A', 'в эфире, с вопросами']), stat(L, '4.9/5', ['session rating', 'оценка эфира'])] } }],
      ['features', { variant: 'list', attrs: { id: 'learn', className: '', data: {} }, props: { eyebrow: L('What you’ll learn', 'Что вы узнаете'), heading: L('Four ideas that change how you quote', 'Четыре идеи, которые изменят ваши предложения'), items: [
        item(L, 'chart', ['Value over hours', 'Ценность вместо часов'], ['How to find the number your client actually cares about.', 'Как найти цифру, которая действительно важна клиенту.']),
        item(L, 'star', ['Three-option proposals', 'Предложение из трёх вариантов'], ['Why a good-better-best structure lifts the average deal.', 'Почему структура «хорошо — лучше — отлично» увеличивает средний чек.']),
        item(L, 'shield', ['Scope without creep', 'Объём без расползания'], ['Writing boundaries clients thank you for.', 'Как прописать рамки, за которые клиент скажет спасибо.']),
        item(L, 'users', ['Raising rates kindly', 'Деликатное повышение ставок'], ['A script for existing clients that keeps the relationship.', 'Сценарий для текущих клиентов, который сохраняет отношения.']),
      ] } }],
      ['schedule', { variant: 'list', attrs: { id: 'agenda', className: '', data: {} }, props: { eyebrow: L('Agenda', 'План эфира'), heading: L('Thursday’s session minute by minute', 'Эфир в четверг по минутам'), allLabel: L('All parts', 'Все части'), days: [{ label: L('Thursday, 18:00–19:15 CET', 'Четверг, 18:00–19:15 CET'), sessions: [
        { time: L('18:00'), title: L('Why hourly pricing caps your income', 'Почему почасовая оплата ограничивает доход'), speaker: L('Dana Orrin', 'Дана Оррин'), room: L('Talk', 'Лекция') },
        { time: L('18:20'), title: L('Live rebuild of a real proposal', 'Разбор реального предложения в прямом эфире'), speaker: L('Dana Orrin', 'Дана Оррин'), room: L('Workshop', 'Практика') },
        { time: L('18:50'), title: L('Your questions, answered', 'Ответы на ваши вопросы'), speaker: L('Dana Orrin and guests', 'Дана Оррин и гости'), room: L('Q&A', 'Вопросы') },
      ] }] } }],
      ['team', { variant: 'list', props: { heading: L('Your hosts', 'Ведущие'), intro: L('Practitioners who price their own work this way every week.', 'Практики, которые сами так назначают цену каждую неделю.'), items: [
        person(L, 1, ['Dana Orrin', 'Дана Оррин'], ['Founder, Orrin Academy', 'Основатель Orrin Academy']),
        person(L, 2, ['Kofi Mensah', 'Кофи Менса'], ['Brand designer, 12 years freelance', 'Бренд-дизайнер, 12 лет на фрилансе']),
        person(L, 3, ['Lena Vogt', 'Лена Фогт'], ['Copywriter and consultant', 'Копирайтер и консультант']),
      ] } }],
      ['testimonials', { variant: 'spotlight', props: { heading: L('After the masterclass', 'После мастер-класса'), items: [
        quote(L, ['I sent my first three-option proposal the next day. The client picked the middle one — at twice my old rate.', 'На следующий день отправила первое предложение из трёх вариантов. Клиент выбрал средний — вдвое дороже моей прежней ставки.'], ['Mara J.', 'Мара Дж.'], ['UX designer', 'UX-дизайнер']),
        quote(L, ['The scope template alone paid for a year of coffee.', 'Один только шаблон объёма работ окупил мне кофе на год вперёд.'], ['Tobias L.', 'Тобиас Л.'], ['Developer', 'Разработчик']),
        quote(L, ['Practical, no fluff, and the recording arrived the same evening.', 'Практично, без воды, а запись пришла в тот же вечер.'], ['Ines C.', 'Инес К.'], ['Photographer', 'Фотограф']),
      ] } }],
      ['contact', { variant: 'centered', attrs: { id: 'register', className: '', data: {} }, props: { heading: L('Save your free seat', 'Забронируйте бесплатное место'), intro: L('Can’t make it live? Register anyway — everyone receives the recording and the pricing sheet.', 'Не получается в прямом эфире? Всё равно регистрируйтесь — запись и прайс-лист получат все.'), form: 'register' }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }],
      ['faq', { variant: 'grid', props: { heading: L('Before you register', 'Перед регистрацией'), items: [
        qa(L, ['Is it really free?', 'Это правда бесплатно?'], ['Yes. At the end we mention our paid course once; there is no obligation.', 'Да. В конце один раз расскажем о платном курсе — без обязательств.']),
        qa(L, ['Will there be a recording?', 'Будет ли запись?'], ['Every registrant receives it within two hours of the session.', 'Все зарегистрированные получат её в течение двух часов после эфира.']),
        qa(L, ['Who is it for?', 'Для кого это?'], ['Designers, developers, writers and consultants who quote projects.', 'Дизайнеры, разработчики, авторы и консультанты, которые оценивают проекты.']),
        qa(L, ['What do I need?', 'Что понадобится?'], ['A browser and one proposal you want to improve.', 'Браузер и одно предложение, которое хотите улучшить.']),
      ] } }],
    ]),
    page('contact', ['Questions about the masterclass — Orrin', 'Вопросы о мастер-классе — Orrin'], ['Ask the Orrin Academy team about the free pricing masterclass, the recording, team registrations or accessibility. We reply within one working day.', 'Задайте команде Orrin Academy вопрос о мастер-классе, записи, регистрации команды или доступности. Отвечаем в течение рабочего дня.'], [
      pageHero(L, ['Questions', 'Вопросы'], ['Ask us anything about the session', 'Спросите нас об эфире']),
      ['contact', { variant: 'split', props: { heading: L('Write to the team', 'Написать команде'), form: 'contact' } }],
    ]),
  ],
  forms: [contactForm(L), register(L, 'register', [field.text(L, 'work', ['What do you do?', 'Чем вы занимаетесь?'], false, 120)])],
});

/** Mobile app launch: waitlist-style landing with bento features, plans and reviews. */
const app = (L: Tx): TemplateDecl => ({
  id: 'landing-app-launch',
  name: 'Pebblo',
  preset: 'indigo',
  themePatch: { colors: { primary: '#0F766E', secondary: '#134E4A', accent: '#B4235A', background: '#FFFFFF', surface: '#F0FDFA', text: '#0B1F1D', muted: '#3F5753' }, radius: 'lg' },
  orgType: 'SoftwareApplication',
  adminPreset: 'landing',
  header: { variant: 'floating' },
  footer: { variant: 'minimal', props: { legal: L('Available for iOS and Android', 'Доступно для iOS и Android') } },
  nav: [['/#how', 'How it works', 'Как работает'], ['/#plans', 'Plans', 'Тарифы'], ['/#faq', 'FAQ', 'Вопросы'], ['/contact', 'Support', 'Поддержка']],
  pages: [
    page('', ['Pebblo — a habit app that forgives missed days', 'Pebblo — трекер привычек, который прощает пропуски'], ['Build habits in small steps: two-minute starts, gentle reminders and streaks that survive a missed day. Free for three habits, Plus for unlimited.', 'Привычки маленькими шагами: старт за две минуты, мягкие напоминания и серии, которые переживают пропуск. Три привычки бесплатно.'], [
      ['hero', { variant: 'split', props: { eyebrow: L('New · 4.8 stars from 21,000 reviews', 'Новинка · 4,8 звезды из 21 000 отзывов'), heading: L('Habits that survive a bad week', 'Привычки, которые переживут тяжёлую неделю'), subheading: L('Pebblo starts every habit at two minutes and keeps your streak when life gets in the way.', 'Pebblo начинает каждую привычку с двух минут и сохраняет серию, когда жизнь вносит коррективы.'), primaryCta: link(L, ['Download free', 'Скачать бесплатно'], '#plans'), secondaryCta: link(L, ['How it works', 'Как это работает'], '#how'), image: img(L, 'abstract', 311, ['Pebblo app on a phone with a habit streak', 'Приложение Pebblo на телефоне с серией привычек'], true) } }],
      ['logos', { variant: 'inline', props: { heading: L('Featured in', 'О нас писали'), items: ['Kettlebrook Daily', 'Pinewire', 'Habitline Weekly', 'Morrowfield Post'].map((n) => logo(L, n)) } }],
      ['process', { variant: 'numbered', attrs: { id: 'how', className: '', data: {} }, props: { eyebrow: L('How it works', 'Как это работает'), heading: L('Small enough to start today', 'Достаточно мало, чтобы начать сегодня'), items: [
        step(L, ['Pick one habit', 'Выберите одну привычку'], ['Read, stretch, drink water — anything that matters to you.', 'Читать, тянуться, пить воду — всё, что для вас важно.']),
        step(L, ['Start at two minutes', 'Начните с двух минут'], ['The app grows the habit only when it feels easy.', 'Приложение увеличивает нагрузку, только когда становится легко.']),
        step(L, ['Miss a day, keep the streak', 'Пропуск не обнуляет серию'], ['One rest day a week never breaks your progress.', 'Один день отдыха в неделю не прерывает прогресс.']),
      ] } }],
      ['features', { variant: 'bento', props: { heading: L('Designed around real life', 'Создано для реальной жизни'), items: [
        item(L, 'heart', ['Forgiving streaks', 'Прощающие серии'], ['Rest days and “minimum version” check-ins keep you going when the week falls apart.', 'Дни отдыха и «минимальная версия» привычки помогают не бросить, даже когда неделя рушится.']),
        item(L, 'clock', ['Smart reminders', 'Умные напоминания'], ['Nudges at the time you actually do it.', 'Напоминания в то время, когда вы и правда это делаете.']),
        item(L, 'users', ['Buddy check-ins', 'Поддержка друга'], ['Share one habit with a friend.', 'Делитесь одной привычкой с другом.']),
        item(L, 'chart', ['Weekly reflection', 'Итоги недели'], ['A two-question review every Sunday that shows what helped and what got in the way.', 'Два вопроса каждое воскресенье: что помогло, а что мешало.']),
        item(L, 'lock', ['Private by default', 'Приватность по умолчанию'], ['No ads, no data selling, ever.', 'Без рекламы и продажи данных — никогда.']),
        item(L, 'phone', ['Widgets', 'Виджеты'], ['Check in from your home screen.', 'Отмечайте прямо с экрана «Домой».']),
      ] } }],
      ['pricing', { variant: 'compact', attrs: { id: 'plans', className: '', data: {} }, props: { heading: L('Free to start, Plus when you are ready', 'Бесплатно на старте, Plus — когда будете готовы'), items: [
        plan(L, ['Free', 'Бесплатно'], ['€0', '€0'], ['', ''], ['Three habits\nReminders\nWidgets', 'Три привычки\nНапоминания\nВиджеты'], [['Download', 'Скачать'], '/contact']),
        plan(L, ['Plus', 'Plus'], ['€3.99', '€3.99'], ['/month', '/мес'], ['Unlimited habits\nBuddy check-ins\nWeekly reflection', 'Без ограничений\nПоддержка друга\nИтоги недели'], [['Try Plus free for 14 days', 'Plus бесплатно 14 дней'], '/contact'], true),
        plan(L, ['Plus yearly', 'Plus на год'], ['€29.99', '€29.99'], ['/year', '/год'], ['Everything in Plus\nTwo months free', 'Всё из Plus\nДва месяца в подарок'], [['Choose yearly', 'Выбрать годовой'], '/contact']),
      ] } }],
      ['testimonials', { variant: 'wall', props: { heading: L('From the reviews', 'Из отзывов'), items: [
        quote(L, ['First habit app I did not delete after a week.', 'Первый трекер привычек, который я не удалила через неделю.'], ['Clara', 'Клара'], ['App Store review', 'Отзыв в App Store']),
        quote(L, ['Rest days are genius. I run three times a week now.', 'Дни отдыха — гениально. Теперь бегаю три раза в неделю.'], ['Marcus', 'Маркус'], ['Google Play review', 'Отзыв в Google Play']),
        quote(L, ['Two minutes of reading turned into a book a month.', 'Две минуты чтения превратились в книгу в месяц.'], ['Aisha', 'Айша'], ['App Store review', 'Отзыв в App Store']),
        quote(L, ['My partner and I share a water habit. Weirdly motivating.', 'У нас с партнёром общая привычка пить воду. Странно, но мотивирует.'], ['Jun', 'Джун'], ['Google Play review', 'Отзыв в Google Play']),
      ] } }],
      ['faq', { variant: 'accordion', attrs: { id: 'faq', className: '', data: {} }, props: { heading: L('Questions', 'Вопросы'), items: [
        qa(L, ['Does it work offline?', 'Работает без интернета?'], ['Yes, check-ins sync when you are back online.', 'Да, отметки синхронизируются, когда появится сеть.']),
        qa(L, ['Can I cancel Plus anytime?', 'Можно отменить Plus в любой момент?'], ['Yes, in your App Store or Google Play subscriptions.', 'Да, в подписках App Store или Google Play.']),
        qa(L, ['Is my data private?', 'Мои данные в безопасности?'], ['Habits are encrypted and never sold or shared.', 'Привычки зашифрованы и никогда не продаются и не передаются.']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('Start with two minutes today', 'Начните с двух минут уже сегодня'), text: L('Free on iOS and Android.', 'Бесплатно для iOS и Android.'), cta: link(L, ['Download free', 'Скачать бесплатно'], '#plans') } }],
    ]),
    page('contact', ['Pebblo support and feedback', 'Поддержка и отзывы Pebblo'], ['Questions about your Pebblo account, subscription or data? Send a message to our small support team — we reply within one working day.', 'Вопросы об аккаунте, подписке или данных Pebblo? Напишите нашей небольшой команде поддержки — ответим в течение рабочего дня.'], [
      pageHero(L, ['Support', 'Поддержка'], ['How can we help?', 'Чем помочь?']),
      ['contact', { variant: 'centered', props: { heading: L('Write to support', 'Написать в поддержку'), form: 'contact' } }],
    ]),
  ],
  forms: [contactForm(L, [field.select(L, 'device', ['Device', 'Устройство'], ['iPhone', 'iPad', 'Android phone', 'Android tablet'])])],
});

// ================================================================== Education

/** Language school: levels grid, group timetable, comparison table, course-price quiz. */
const language = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'format', question: ['How would you like to study?', 'Как вы хотите заниматься?'], options: [[['Small group (max 6)', 'Мини-группа (до 6 человек)'], 0], [['One-to-one online', 'Индивидуально онлайн'], 360], [['One-to-one in class', 'Индивидуально в классе'], 480]] },
    { field: 'intensity', question: ['How intensive?', 'Какая интенсивность?'], options: [[['2 lessons a week', '2 урока в неделю'], 0], [['4 lessons a week', '4 урока в неделю'], 220], [['Daily intensive', 'Ежедневный интенсив'], 540]] },
    { field: 'level', question: ['What is your level now?', 'Какой у вас уровень сейчас?'], options: [[['Complete beginner', 'С нуля'], 0], [['Some basics (A1–A2)', 'Есть основы (A1–A2)'], 0], [['Intermediate (B1–B2)', 'Средний (B1–B2)'], 40], [['Advanced (C1)', 'Продвинутый (C1)'], 80]] },
  ];
  return {
    id: 'education-language',
    name: 'Vervell Language Studio',
    preset: 'emerald',
    themePatch: { colors: { primary: '#1D5C8C', secondary: '#123E5F', accent: '#B0461B', background: '#FFFFFF', surface: '#EFF5FA', text: '#0F1E2A', muted: '#475A6A' }, radius: 'lg' },
    orgType: 'Organization',
    adminPreset: 'landing',
    org: { phone: '+34 93 555 0130', address: 'Gràcia, Barcelona' },
    nav: [['/', 'School', 'Школа'], ['/courses', 'Courses & timetable', 'Курсы и расписание'], ['/#price', 'Price', 'Стоимость'], ['/contact', 'Free trial lesson', 'Пробный урок']],
    pages: [
      page('', ['Vervell — Spanish courses in Barcelona and online', 'Vervell — курсы испанского в Барселоне и онлайн'], ['Spanish courses from A1 to C1 in groups of up to six or one-to-one, in Barcelona or online. DELE exam preparation and a free trial lesson.', 'Испанский от A1 до C1 в группах до шести человек или индивидуально, в Барселоне и онлайн. Подготовка к DELE и бесплатный пробный урок.'], [
        ['hero', { variant: 'split', props: { eyebrow: L('Groups of up to six · in class or online', 'Группы до шести человек · в классе или онлайн'), heading: L('Speak Spanish from the very first lesson', 'Говорите по-испански с первого урока'), subheading: L('Communicative courses from A1 to C1 with native teachers, DELE preparation and a free trial lesson.', 'Разговорные курсы от A1 до C1 с носителями языка, подготовка к DELE и бесплатный пробный урок.'), primaryCta: link(L, ['Book a free trial lesson', 'Записаться на пробный урок'], '/contact'), secondaryCta: link(L, ['Calculate the price', 'Рассчитать стоимость'], '#price'), image: img(L, 'abstract', 321, ['Small group in a bright classroom', 'Мини-группа в светлом классе'], true) } }],
        ['curriculum', { variant: 'grid', props: { eyebrow: L('Levels', 'Уровни'), heading: L('Six levels, twelve weeks each', 'Шесть уровней по двенадцать недель'), intro: L('Each level follows the Common European Framework and ends with a speaking assessment.', 'Каждый уровень соответствует общеевропейской шкале и заканчивается устной аттестацией.'), modules: [
          { title: L('A1 · First steps', 'A1 · Первые шаги'), duration: L('12 weeks', '12 недель'), lessons: L('Introducing yourself\nOrdering food\nPresent tense', 'Знакомство\nЗаказ в кафе\nНастоящее время') },
          { title: L('A2 · Everyday Spanish', 'A2 · Испанский на каждый день'), duration: L('12 weeks', '12 недель'), lessons: L('Past experiences\nTravel and directions\nShopping', 'Прошлый опыт\nПутешествия и маршруты\nПокупки') },
          { title: L('B1 · Independent', 'B1 · Самостоятельный'), duration: L('12 weeks', '12 недель'), lessons: L('Opinions and plans\nWork conversations\nSubjunctive basics', 'Мнения и планы\nРабочие разговоры\nОсновы сослагательного наклонения') },
          { title: L('B2 · Confident', 'B2 · Уверенный'), duration: L('12 weeks', '12 недель'), lessons: L('Debates\nNews and media\nFormal writing', 'Дебаты\nНовости и СМИ\nОфициальная переписка') },
          { title: L('C1 · Advanced', 'C1 · Продвинутый'), duration: L('12 weeks', '12 недель'), lessons: L('Presentations\nIdioms and humour\nAcademic texts', 'Презентации\nИдиомы и юмор\nАкадемические тексты') },
          { title: L('DELE preparation', 'Подготовка к DELE'), duration: L('8 weeks', '8 недель'), lessons: L('Exam strategy\nMock tests\nSpeaking practice', 'Стратегия экзамена\nПробные тесты\nПрактика устной части') },
        ] } }],
        ['schedule', { variant: 'cards', props: { eyebrow: L('Starting soon', 'Скоро старт'), heading: L('Group timetable', 'Расписание групп'), allLabel: L('All formats', 'Все форматы'), days: [
          { label: L('Mondays and Wednesdays', 'Понедельник и среда'), sessions: [{ time: L('09:30'), title: L('A1 morning group', 'A1, утренняя группа'), speaker: L('Lucía Romero', 'Лусия Ромеро'), room: L('In class', 'В классе') }, { time: L('19:00'), title: L('B1 evening group', 'B1, вечерняя группа'), speaker: L('Javier Soler', 'Хавьер Солер'), room: L('Online', 'Онлайн') }] },
          { label: L('Tuesdays and Thursdays', 'Вторник и четверг'), sessions: [{ time: L('18:30'), title: L('A2 evening group', 'A2, вечерняя группа'), speaker: L('Lucía Romero', 'Лусия Ромеро'), room: L('In class', 'В классе') }, { time: L('20:00'), title: L('DELE B2 preparation', 'Подготовка к DELE B2'), speaker: L('Marta Vidal', 'Марта Видаль'), room: L('Online', 'Онлайн') }] },
        ] } }],
        ['quiz', { variant: 'steps', attrs: { id: 'price', className: '', data: {} }, props: { eyebrow: L('Course price', 'Стоимость курса'), heading: L('Calculate your monthly price', 'Рассчитайте стоимость в месяц'), intro: L('Three questions, an indicative monthly price and a free trial lesson.', 'Три вопроса — ориентировочная цена в месяц и бесплатный пробный урок.'), form: 'price', basePrice: 160, currency: L('€'), steps: quizSteps(L, steps), finalTitle: L('Where should we send the details?', 'Куда отправить подробности?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'center' } }],
        ['team', { variant: 'cards', props: { heading: L('Your teachers', 'Ваши преподаватели'), items: [
          person(L, 1, ['Lucía Romero', 'Лусия Ромеро'], ['A1–A2, 9 years teaching', 'A1–A2, стаж 9 лет']),
          person(L, 2, ['Javier Soler', 'Хавьер Солер'], ['B1–B2, business Spanish', 'B1–B2, деловой испанский']),
          person(L, 3, ['Marta Vidal', 'Марта Видаль'], ['DELE examiner', 'Экзаменатор DELE']),
          person(L, 4, ['Pau Ferrer', 'Пау Феррер'], ['C1, literature and media', 'C1, литература и медиа']),
        ] } }],
        ['testimonials', { variant: 'cards', props: { heading: L('Students say', 'Отзывы студентов'), items: [
          quote(L, ['After A2 I could finally talk to my neighbours, not just say hello.', 'После A2 я наконец смогла говорить с соседями, а не только здороваться.'], ['Emma W.', 'Эмма У.'], ['Moved to Barcelona in 2025', 'Переехала в Барселону в 2025 году']),
          quote(L, ['Passed DELE B2 on the first attempt thanks to the mock tests.', 'Сдал DELE B2 с первой попытки благодаря пробным тестам.'], ['Kenji T.', 'Кэндзи Т.'], ['Engineer', 'Инженер']),
          quote(L, ['Online groups feel just as personal as the classroom.', 'Онлайн-группы такие же живые, как занятия в классе.'], ['Sofia B.', 'София Б.'], ['Studies from Lisbon', 'Занимается из Лиссабона']),
        ] } }],
        ['faq', { variant: 'two-column', props: { heading: L('Before you start', 'Перед началом'), items: [
          qa(L, ['How do you know my level?', 'Как вы определите мой уровень?'], ['A 15-minute conversation during the free trial lesson.', 'По 15-минутному разговору на бесплатном пробном уроке.']),
          qa(L, ['Can I switch between online and class?', 'Можно переходить между онлайн и классом?'], ['Yes, with a week’s notice, at no extra cost.', 'Да, предупредив за неделю, без доплаты.']),
          qa(L, ['Do you issue certificates?', 'Выдаёте ли сертификаты?'], ['A certificate of attendance and level after every course.', 'Сертификат об обучении и уровне — после каждого курса.']),
        ] } }],
      ]),
      page('courses', ['Spanish courses and timetable — Vervell', 'Курсы испанского и расписание — Vervell'], ['Group and one-to-one Spanish courses, DELE preparation and intensive weeks, with prices per month and the timetable for the next intake.', 'Групповые и индивидуальные курсы испанского, подготовка к DELE и интенсивы: цены в месяц и расписание ближайшего набора.'], [
        pageHero(L, ['Courses', 'Курсы'], ['Courses, formats and prices', 'Курсы, форматы и цены']),
        ['pricing', { variant: 'table', props: { heading: L('Compare formats', 'Сравните форматы'), intro: L('Monthly prices, materials included.', 'Цены в месяц, материалы включены.'), items: [
          plan(L, ['Group', 'Группа'], ['€160', '€160'], ['/month', '/мес'], ['8 lessons a month\nGroups of up to 6\nCourse materials', '8 уроков в месяц\nГруппы до 6 человек\nУчебные материалы'], [['Book a trial', 'Пробный урок'], '/contact']),
          plan(L, ['Group intensive', 'Групповой интенсив'], ['€380', '€380'], ['/month', '/мес'], ['20 lessons a month\nGroups of up to 6\nCourse materials\nConversation club', '20 уроков в месяц\nГруппы до 6 человек\nУчебные материалы\nРазговорный клуб'], [['Book a trial', 'Пробный урок'], '/contact'], true),
          plan(L, ['One-to-one', 'Индивидуально'], ['€520', '€520'], ['/month', '/мес'], ['8 lessons a month\nCourse materials\nConversation club\nFlexible schedule', '8 уроков в месяц\nУчебные материалы\nРазговорный клуб\nГибкий график'], [['Book a trial', 'Пробный урок'], '/contact']),
        ] } }],
        ['schedule', { variant: 'list', props: { heading: L('Next intake: 2 March', 'Ближайший набор: 2 марта'), allLabel: L('All formats', 'Все форматы'), days: [{ label: L('Weekly timetable', 'Еженедельное расписание'), sessions: [
          { time: L('Mon/Wed 09:30'), title: L('A1 morning group', 'A1, утренняя группа'), speaker: L('Lucía Romero', 'Лусия Ромеро'), room: L('In class', 'В классе') },
          { time: L('Tue/Thu 18:30'), title: L('A2 evening group', 'A2, вечерняя группа'), speaker: L('Lucía Romero', 'Лусия Ромеро'), room: L('In class', 'В классе') },
          { time: L('Mon/Wed 19:00'), title: L('B1 evening group', 'B1, вечерняя группа'), speaker: L('Javier Soler', 'Хавьер Солер'), room: L('Online', 'Онлайн') },
          { time: L('Tue/Thu 20:00'), title: L('DELE B2 preparation', 'Подготовка к DELE B2'), speaker: L('Marta Vidal', 'Марта Видаль'), room: L('Online', 'Онлайн') },
        ] }] } }],
      ]),
      page('contact', ['Free trial lesson — Vervell Language Studio', 'Бесплатный пробный урок — Vervell'], ['Book a free 30-minute trial lesson in Barcelona or online. We check your level, recommend a group and answer every question about the course.', 'Запишитесь на бесплатный 30-минутный пробный урок в Барселоне или онлайн. Определим уровень, подберём группу и ответим на вопросы.'], [
        pageHero(L, ['Trial lesson', 'Пробный урок'], ['Book your free trial lesson', 'Запишитесь на бесплатный урок']),
        ['contact', { variant: 'cards', props: { heading: L('Trial lesson request', 'Заявка на пробный урок'), form: 'contact' } }],
      ]),
    ],
    forms: [contactForm(L, [field.select(L, 'format', ['Preferred format', 'Удобный формат'], ['In class', 'Online', 'Either'])]), quizForm(L, 'price', steps, ['Send me the details', 'Получить подробности'], ['Thank you! We will email the course details and a trial lesson time today.', 'Спасибо! Сегодня пришлём описание курса и время пробного урока.'])],
  };
};

/** Executive programme: editorial, faculty, admissions timeline, tuition. */
const executive = (L: Tx): TemplateDecl => ({
  id: 'education-executive',
  name: 'Orvell Executive Programme',
  preset: 'paper',
  orgType: 'Organization',
  adminPreset: 'blog',
  header: { variant: 'centered' },
  footer: { variant: 'statement', props: { text: L('Twenty-four leaders per cohort. Nine months. One question: what will you change?', 'Двадцать четыре руководителя в потоке. Девять месяцев. Один вопрос: что вы измените?'), legal: L('Applications for the September cohort close on 30 April', 'Приём заявок на сентябрьский поток — до 30 апреля') } },
  nav: [['/', 'Programme', 'Программа'], ['/admissions', 'Admissions', 'Поступление'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    page('', ['Orvell Executive Programme — leadership in practice', 'Orvell Executive Programme — лидерство на практике'], ['A nine-month part-time leadership programme for senior managers: six residential modules, a live strategic project and a cohort of twenty-four peers.', 'Девятимесячная программа лидерства для топ-менеджеров без отрыва от работы: шесть очных модулей, живой стратегический проект и поток из 24 человек.'], [
        ['hero', { variant: 'editorial', props: { eyebrow: L('September cohort · applications open', 'Сентябрьский поток · приём заявок открыт'), heading: L('Lead the change you have been postponing', 'Возглавьте перемены, которые вы откладывали'), subheading: L('Nine months, six residential modules and one strategic project from your own organisation — with twenty-three peers who will challenge it.', 'Девять месяцев, шесть очных модулей и стратегический проект из вашей организации — вместе с двадцатью тремя коллегами, которые не дадут вам расслабиться.'), primaryCta: link(L, ['Start your application', 'Подать заявку'], '/admissions'), secondaryCta: link(L, ['Download the brochure', 'Скачать брошюру'], '/contact'), image: img(L, 'abstract', 331, ['Seminar room with participants in discussion', 'Участники обсуждают в аудитории'], true) } }],
        ['about', { variant: 'editorial', props: { heading: L('Who the programme is for', 'Для кого программа'), body: L('Senior managers with a decade in management who now lead other leaders — and want a structured year to work on one real strategic problem with peers from other industries.\n\nYou keep your job: six residential weeks in Lisbon, the rest online and in your own organisation.', 'Для руководителей с опытом около десяти лет, которые управляют другими руководителями и хотят за год системно поработать над одной реальной стратегической задачей вместе с коллегами из других отраслей.\n\nРаботу оставлять не нужно: шесть очных недель в Лиссабоне, остальное — онлайн и в вашей организации.') } }],
        ['curriculum', { variant: 'timeline', props: { eyebrow: L('Programme', 'Программа'), heading: L('Six modules, one strategic project', 'Шесть модулей и один стратегический проект'), modules: [
          { title: L('Leading yourself', 'Управление собой'), duration: L('Module 1 · September', 'Модуль 1 · сентябрь'), lessons: L('360° feedback\nDecision habits\nPersonal leadership plan', 'Обратная связь 360°\nПривычки принятия решений\nЛичный план развития') },
          { title: L('Strategy under uncertainty', 'Стратегия в условиях неопределённости'), duration: L('Module 2 · November', 'Модуль 2 · ноябрь'), lessons: L('Scenario planning\nCompetitive dynamics\nProject framing', 'Сценарное планирование\nДинамика конкуренции\nПостановка проекта') },
          { title: L('Finance for leaders', 'Финансы для руководителей'), duration: L('Module 3 · January', 'Модуль 3 · январь'), lessons: L('Value creation\nCapital allocation\nBusiness cases', 'Создание стоимости\nРаспределение капитала\nБизнес-кейсы') },
          { title: L('Leading change', 'Управление изменениями'), duration: L('Module 4 · March', 'Модуль 4 · март'), lessons: L('Coalitions\nResistance\nCommunication', 'Коалиции\nСопротивление\nКоммуникация') },
          { title: L('Digital and AI strategy', 'Цифровая стратегия и ИИ'), duration: L('Module 5 · April', 'Модуль 5 · апрель'), lessons: L('Operating models\nData governance\nResponsible AI', 'Операционные модели\nУправление данными\nОтветственный ИИ') },
          { title: L('Project defence', 'Защита проекта'), duration: L('Module 6 · June', 'Модуль 6 · июнь'), lessons: L('Board presentation\nPeer review\nGraduation', 'Презентация совету\nВзаимная оценка\nВыпуск') },
        ] } }],
        ['team', { variant: 'list', props: { heading: L('Faculty', 'Преподаватели'), intro: L('Academics and practitioners who still run organisations.', 'Учёные и практики, которые сами руководят организациями.'), items: [
          person(L, 1, ['Prof. Helena Marsh', 'Проф. Хелена Марш'], ['Programme director, strategy', 'Директор программы, стратегия']),
          person(L, 2, ['Dr. Amadou Diallo', 'Д-р Амаду Диалло'], ['Finance and valuation', 'Финансы и оценка']),
          person(L, 3, ['Ingrid Halvorsen', 'Ингрид Халворсен'], ['Former COO, change leadership', 'Бывший операционный директор, управление изменениями']),
          person(L, 4, ['Dr. Wei Chen', 'Д-р Вэй Чэнь'], ['Digital strategy and AI', 'Цифровая стратегия и ИИ']),
        ] } }],
        ['testimonials', { variant: 'spotlight', props: { items: [
          quote(L, ['My strategic project became the company’s three-year plan. The cohort made it twice as good.', 'Мой стратегический проект стал трёхлетним планом компании. Поток сделал его вдвое лучше.'], ['Sophie Laurent', 'Софи Лоран'], ['Managing director, industrial services', 'Генеральный директор, промышленный сервис']),
          quote(L, ['The finance module alone changed how I argue for investment.', 'Один только финансовый модуль изменил то, как я защищаю инвестиции.'], ['Rafael Gómez', 'Рафаэль Гомес'], ['Head of operations, retail', 'Руководитель операций, ритейл']),
        ] } }],
        ['columns', { variant: 'wide-right', props: { heading: L('Tuition and funding', 'Стоимость и оплата'), cols: [
          { blocks: [{ kind: 'heading', text: L('What is included', 'Что входит') }, { kind: 'list', text: L('Six residential modules with accommodation and meals\nExecutive coaching\nAlumni network', 'Шесть очных модулей с проживанием и питанием\nЭкзекьютив-коучинг\nСообщество выпускников') }] },
          { blocks: [{ kind: 'heading', text: L('Sponsored by your employer?', 'Оплачивает работодатель?') }, { kind: 'text', text: L('Most participants are sponsored; we invoice the company. Fees, instalments and scholarships are on the admissions page.', 'Большинство участников направляет компания — мы выставляем счёт ей. Стоимость, рассрочка и стипендии — на странице поступления.') }, { kind: 'link', link: { label: L('Admissions and fees', 'Поступление и стоимость'), href: '/admissions' } }] },
        ] } }],
    ]),
    page('admissions', ['Admissions — Orvell Executive Programme', 'Поступление — Orvell Executive Programme'], ['How to apply to the Orvell Executive Programme: eligibility, application steps, interview, deadlines and scholarship options for the September cohort.', 'Как поступить в Orvell Executive Programme: требования, этапы заявки, собеседование, сроки и стипендии для сентябрьского потока.'], [
      pageHero(L, ['Admissions', 'Поступление'], ['Four steps to the September cohort', 'Четыре шага к сентябрьскому потоку'], undefined, 'editorial'),
      ['process', { variant: 'timeline', props: { heading: L('Application timeline', 'Этапы поступления'), items: [
        step(L, ['Online application', 'Онлайн-заявка'], ['CV, a one-page statement and your employer’s support letter.', 'Резюме, мотивационное письмо на одну страницу и письмо работодателя.'], ['By 30 April', 'До 30 апреля']),
        step(L, ['Interview', 'Собеседование'], ['A 45-minute conversation with the programme director.', '45-минутный разговор с директором программы.'], ['May', 'Май']),
        step(L, ['Offer', 'Приглашение'], ['Decision within ten days of the interview.', 'Решение в течение десяти дней после собеседования.'], ['Late May', 'Конец мая']),
        step(L, ['Pre-programme', 'Подготовка'], ['360° feedback and project scoping with your coach.', 'Обратная связь 360° и постановка проекта с коучем.'], ['Summer', 'Лето']),
      ] } }],
      ['pricing', { variant: 'compact', props: { heading: L('Tuition', 'Стоимость обучения'), intro: L('Accommodation and meals during residential modules are included.', 'Проживание и питание во время очных модулей включены.'), items: [
        plan(L, ['Full programme', 'Полная программа'], ['€38,500', '€38,500'], ['', ''], ['Six modules\nExecutive coaching\nAlumni network', 'Шесть модулей\nЭкзекьютив-коучинг\nСообщество выпускников'], [['Apply now', 'Подать заявку'], '/admissions'], true),
        plan(L, ['Three instalments', 'Три платежа'], ['€13,000', '€13,000'], ['× 3', '× 3'], ['Same programme\nPaid September, January, April', 'Та же программа\nОплата в сентябре, январе и апреле'], [['Apply now', 'Подать заявку'], '/admissions']),
      ] } }],
      ['faq', { variant: 'two-column', props: { heading: L('Common questions', 'Частые вопросы'), items: [
        qa(L, ['How much time does it take?', 'Сколько времени это занимает?'], ['Six residential weeks plus about four hours a week on your project.', 'Шесть очных недель и около четырёх часов в неделю на проект.']),
        qa(L, ['Do I need a degree?', 'Нужен ли диплом?'], ['A decade of work, five of them leading teams, matters more than a degree.', 'Важнее десять лет работы, из них пять — в руководстве командой.']),
        qa(L, ['Can my employer pay?', 'Может ли оплатить работодатель?'], ['Yes, most participants are sponsored; we invoice the company.', 'Да, большинство участников направляют компании; счёт выставляем организации.']),
      ] } }],
      ['contact', { variant: 'cards', props: { heading: L('Start your application', 'Подать заявку'), intro: L('Leave your details — the admissions team sends the application pack within one working day.', 'Оставьте данные — приёмная комиссия пришлёт пакет документов в течение рабочего дня.'), form: 'apply' } }],
    ]),
    page('contact', ['Contact the Orvell programme team', 'Контакты программы Orvell'], ['Request the brochure, ask about sponsorship or arrange a call with the programme director of the Orvell Executive Programme.', 'Запросите брошюру, задайте вопрос о спонсорстве или договоритесь о звонке с директором программы Orvell.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Talk to the programme team', 'Свяжитесь с командой программы']),
      ['contact', { variant: 'split', props: { heading: L('Request the brochure', 'Запросить брошюру'), form: 'contact' } }],
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'company', ['Organisation', 'Организация'])]), formOf(L, 'apply', [field.name(L), field.email(L), field.phone(L), field.text(L, 'role', ['Current role', 'Текущая должность'], true), field.text(L, 'company', ['Organisation', 'Организация'], true)], ['Request the application pack', 'Запросить пакет документов'], ['Thank you! The application pack will arrive within one working day.', 'Спасибо! Пакет документов придёт в течение рабочего дня.'])],
});

// ================================================================== Media

/** Long-form magazine: editorial lead, essays list, about, newsletter. */
const magazine = (L: Tx): TemplateDecl => ({
  id: 'media-magazine',
  name: 'The Longleaf Review',
  preset: 'paper',
  themePatch: { fonts: { heading: 'system-serif', body: 'system-serif' } },
  orgType: 'Organization',
  adminPreset: 'blog',
  header: { variant: 'centered' },
  footer: { variant: 'statement', props: { text: L('Independent, reader-funded long-form journalism about cities, work and the places we share.', 'Независимая журналистика больших форм на средства читателей — о городах, работе и общих пространствах.'), legal: L('No advertising · Published every Sunday', 'Без рекламы · Выходит по воскресеньям') } },
  nav: [['/', 'Latest', 'Свежее'], ['/essays', 'Essays', 'Эссе'], ['/about', 'About', 'О журнале'], ['/subscribe', 'Subscribe', 'Подписка']],
  pages: [
    page('', ['The Longleaf Review — essays on cities and work', 'The Longleaf Review — эссе о городах и работе'], ['A reader-funded weekly magazine of long-form essays and reporting about cities, work and public space. New issue every Sunday, free to read.', 'Еженедельный журнал на средства читателей: эссе и репортажи о городах, работе и общественных пространствах. Новый номер по воскресеньям.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('Issue 148 · this Sunday', 'Номер 148 · в это воскресенье'), heading: L('The library that stayed open all night', 'Библиотека, которая работала всю ночь'), subheading: L('A city tried keeping its central library open around the clock. Who came, what changed, and why it closed again.', 'Город попробовал не закрывать центральную библиотеку ни на час. Кто приходил, что изменилось и почему её снова закрыли.'), primaryCta: link(L, ['Read the essay', 'Читать эссе'], '/essays'), secondaryCta: link(L, ['Get it every Sunday', 'Получать по воскресеньям'], '/subscribe'), image: img(L, 'building', 341, ['Reading room lit at night', 'Читальный зал ночью'], true) } }],
      ['news', { variant: 'feature', props: { eyebrow: L('This week', 'На этой неделе'), heading: L('From the latest issue', 'Из свежего номера'), collection: 'news', limit: 3, allLink: link(L, ['All essays', 'Все эссе'], '/essays') } }],
      ['news', { variant: 'list', props: { heading: L('From the archive', 'Из архива'), collection: 'news', limit: 5 } }],
      ['about', { variant: 'editorial', props: { eyebrow: L('Why we exist', 'Зачем мы существуем'), heading: L('Slow journalism for fast cities', 'Медленная журналистика для быстрых городов'), body: L('We publish one long essay and two shorter pieces every week, each reported for at least a month.\n\nThere are no ads and no paywall. Around 3,200 readers fund everything, from reporting trips to the photographers we pay fairly.', 'Каждую неделю мы публикуем одно большое эссе и два материала поменьше — над каждым работаем не меньше месяца.\n\nРекламы и платного доступа нет. Около 3 200 читателей оплачивают всё — от командировок до честных гонораров фотографам.'), cta: link(L, ['About the magazine', 'О журнале'], '/about') } }],
      ['testimonials', { variant: 'spotlight', props: { items: [
        quote(L, ['The only newsletter I read slowly, with coffee, on purpose.', 'Единственная рассылка, которую я специально читаю медленно, с кофе.'], ['Ruth A.', 'Рут А.'], ['Reader since 2022', 'Читательница с 2022 года']),
      ] } }],
      ['contact', { variant: 'centered', props: { heading: L('Get the Sunday issue', 'Получайте воскресный номер'), intro: L('One email a week. Free. Unsubscribe with one click.', 'Одно письмо в неделю. Бесплатно. Отписаться — одним кликом.'), form: 'newsletter' }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }],
    ]),
    page('essays', ['All essays — The Longleaf Review', 'Все эссе — The Longleaf Review'], ['Every essay and report published by The Longleaf Review about cities, work and public space, newest first. Free to read, no paywall.', 'Все эссе и репортажи The Longleaf Review о городах, работе и общественных пространствах — сначала новые. Читать бесплатно.'], [
      pageHero(L, ['Archive', 'Архив'], ['Every essay we have published', 'Все опубликованные эссе'], undefined, 'editorial'),
      ['news', { variant: 'list', props: { heading: L('Essays and reports', 'Эссе и репортажи'), collection: 'news', limit: 0 } }],
    ]),
    page('about', ['About The Longleaf Review', 'О журнале The Longleaf Review'], ['Who writes The Longleaf Review, how reporting is funded by readers, our editorial standards and how to pitch an essay to the editors.', 'Кто пишет для The Longleaf Review, как читатели финансируют работу, наши редакционные стандарты и как предложить эссе.'], [
      pageHero(L, ['About', 'О журнале'], ['A small magazine with a long attention span', 'Небольшой журнал с длинным дыханием'], undefined, 'editorial'),
      ['team', { variant: 'list', props: { heading: L('Editors', 'Редакция'), items: [
        person(L, 1, ['Hannah Okafor', 'Ханна Окафор'], ['Editor-in-chief', 'Главный редактор']),
        person(L, 2, ['Mateo Ruiz', 'Матео Руис'], ['Features editor', 'Редактор больших материалов']),
        person(L, 3, ['Eva Lindgren', 'Эва Линдгрен'], ['Photo editor', 'Фоторедактор']),
      ] } }],
      ['faq', { variant: 'grid', props: { heading: L('For writers', 'Авторам'), items: [
        qa(L, ['Do you accept pitches?', 'Принимаете ли заявки?'], ['Yes — a paragraph and two links to previous work.', 'Да — один абзац и две ссылки на прошлые работы.']),
        qa(L, ['How much do you pay?', 'Сколько платите?'], ['€0.60 per word for essays, plus reporting expenses.', '€0,60 за слово для эссе плюс расходы на командировки.']),
      ] } }],
    ]),
    page('subscribe', ['Subscribe to The Longleaf Review', 'Подписка на The Longleaf Review'], ['Get the Sunday issue by email for free, or become a supporting reader from €5 a month and fund independent long-form journalism.', 'Получайте воскресный номер бесплатно или поддержите журнал от €5 в месяц и помогите независимой журналистике.'], [
      pageHero(L, ['Subscribe', 'Подписка'], ['Free to read, funded by readers', 'Читать бесплатно, на средства читателей']),
      ['pricing', { variant: 'cards', props: { heading: L('Ways to read and support', 'Как читать и поддерживать'), items: [
        plan(L, ['Newsletter', 'Рассылка'], ['Free', 'Бесплатно'], ['', ''], ['Sunday issue by email\nFull archive', 'Воскресный номер на почту\nВесь архив'], [['Sign up', 'Подписаться'], '/subscribe']),
        plan(L, ['Supporting reader', 'Читатель-партнёр'], ['€5', '€5'], ['/month', '/мес'], ['Everything free readers get\nPrinted annual\nReader events', 'Всё, что у бесплатных читателей\nПечатный годовой выпуск\nВстречи с читателями'], [['Support us', 'Поддержать'], '/subscribe'], true),
      ] } }],
      ['contact', { variant: 'centered', props: { heading: L('Join the newsletter', 'Подписаться на рассылку'), form: 'newsletter' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'news', ['Essays', 'Эссе'], [
      post(L, 'all-night-library', '2026-11-22', ['The library that stayed open all night', 'Библиотека, которая работала всю ночь'], ['A city experiment with a 24-hour library, and why it ended.', 'Городской эксперимент с круглосуточной библиотекой и почему он закончился.'], 342, ['For eleven months the central library never closed. Night-shift workers, students and people with nowhere warm to go made it their own.', 'Одиннадцать месяцев центральная библиотека не закрывалась. Её своим домом сделали работники ночных смен, студенты и те, кому некуда было пойти в холод.'], 'Cities', 'building'),
      post(L, 'four-day-bakery', '2026-11-15', ['What a four-day week did to a bakery', 'Что четырёхдневка сделала с пекарней'], ['Fewer hours, the same bread and a waiting list of applicants.', 'Меньше часов, тот же хлеб и очередь из соискателей.'], 343, ['A family bakery moved to four days and discovered that the hardest part was not the money.', 'Семейная пекарня перешла на четырёхдневку и выяснила, что самое сложное — вовсе не деньги.'], 'Work', 'food'),
      post(L, 'benches-and-belonging', '2026-11-08', ['Benches, and who gets to sit', 'Скамейки и право присесть'], ['How street furniture decides who feels welcome.', 'Как городская мебель решает, кому здесь рады.'], 344, ['A year of counting who sits where in three squares revealed a quiet design politics.', 'Год наблюдений за тем, кто и где сидит на трёх площадях, показал тихую политику дизайна.'], 'Cities', 'building'),
      post(L, 'night-bus-drivers', '2026-11-01', ['Night bus drivers keep the city awake', 'Водители ночных автобусов не дают городу уснуть'], ['Twelve hours on the N29 with the people who drive it.', 'Двенадцать часов на маршруте N29 с теми, кто его водит.'], 345, ['The night network carries nurses, cleaners and bakers. Its drivers see a city most of us never meet.', 'Ночные маршруты возят медсестёр, уборщиков и пекарей. Водители видят город, который большинство из нас не знает.'], 'Work', 'building'),
      post(L, 'rooftop-allotments', '2026-10-25', ['Growing vegetables above the traffic', 'Огород над потоком машин'], ['Rooftop allotments on social housing, five years on.', 'Огороды на крышах социального жилья — пять лет спустя.'], 346, ['Residents of three estates now grow a fifth of their summer vegetables on their own roofs.', 'Жители трёх кварталов теперь выращивают пятую часть летних овощей на собственных крышах.'], 'Cities', 'food'),
    ], true),
  ],
  forms: [contactForm(L), formOf(L, 'newsletter', [field.name(L), field.email(L)], ['Subscribe for free', 'Подписаться бесплатно'], ['Thank you! Please confirm your address — the next issue arrives on Sunday.', 'Спасибо! Подтвердите адрес — следующий номер придёт в воскресенье.'])],
});

/** Product help centre: search-first, topic bento, popular articles, support form. */
const helpCentre = (L: Tx): TemplateDecl => ({
  id: 'media-help-centre',
  name: 'Tessio Help Centre',
  preset: 'sage',
  themePatch: { colors: { primary: '#3D4FB8', secondary: '#273581', accent: '#A3401C', background: '#FFFFFF', surface: '#F2F4FB', text: '#151A33', muted: '#4B5170' }, radius: 'lg', fonts: { heading: 'geometric', body: 'system-sans' } },
  orgType: 'Organization',
  adminPreset: 'blog',
  nav: [['/', 'Help Centre', 'Справка'], ['/articles', 'All articles', 'Все статьи'], ['/contact', 'Contact support', 'Поддержка']],
  pages: [
    page('', ['Tessio Help Centre — guides and answers', 'Справочный центр Tessio — инструкции и ответы'], ['Search step-by-step guides for Tessio invoicing: getting started, invoices and payments, taxes, integrations and account security. Support replies in 4 hours.', 'Поиск по инструкциям сервиса счетов Tessio: начало работы, счета и оплаты, налоги, интеграции и безопасность. Поддержка отвечает за 4 часа.'], [
      ['search', { variant: 'hero', props: { eyebrow: L('Tessio Help Centre', 'Справочный центр Tessio'), heading: L('How can we help?', 'Чем можем помочь?'), intro: L('Search 120 guides or pick a topic below.', 'Ищите среди 120 инструкций или выберите тему ниже.'), collection: 'news', placeholder: L('e.g. “recurring invoice” or “VAT”', 'например, «регулярный счёт» или «НДС»'), emptyText: L('No guides found — try another word or contact support.', 'Инструкций не найдено — попробуйте другое слово или напишите в поддержку.') }, style: { background: 'secondary', paddingY: 'xl', columns: 1, align: 'center' } }],
      ['features', { variant: 'bento', props: { heading: L('Browse by topic', 'Темы'), items: [
        item(L, 'spark', ['Getting started', 'Начало работы'], ['Create your account, add your logo and send your first invoice in ten minutes.', 'Создайте аккаунт, добавьте логотип и отправьте первый счёт за десять минут.']),
        item(L, 'mail', ['Invoices', 'Счета'], ['Templates, recurring invoices and reminders.', 'Шаблоны, регулярные счета и напоминания.']),
        item(L, 'cart', ['Payments', 'Платежи'], ['Card payments, bank transfers and refunds.', 'Оплата картой, переводы и возвраты.']),
        item(L, 'chart', ['Taxes and reports', 'Налоги и отчёты'], ['VAT rates, tax reports and exports for your accountant.', 'Ставки НДС, налоговые отчёты и выгрузки для бухгалтера.']),
        item(L, 'code', ['Integrations', 'Интеграции'], ['Connect accounting tools and the API.', 'Подключение учётных систем и API.']),
        item(L, 'lock', ['Account security', 'Безопасность'], ['Two-factor login and team permissions.', 'Двухфакторный вход и права команды.']),
      ] } }],
      ['news', { variant: 'list', props: { eyebrow: L('Popular', 'Популярное'), heading: L('Most-read guides this week', 'Самые читаемые на этой неделе'), collection: 'news', limit: 4, allLink: link(L, ['All articles', 'Все статьи'], '/articles') } }],
      ['faq', { variant: 'grid', props: { heading: L('Quick answers', 'Быстрые ответы'), items: [
        qa(L, ['How do I change my invoice numbering?', 'Как изменить нумерацию счетов?'], ['Settings → Invoices → Numbering. New numbers apply to the next invoice.', 'Настройки → Счета → Нумерация. Новая нумерация начнётся со следующего счёта.']),
        qa(L, ['Can clients pay by card?', 'Клиенты могут платить картой?'], ['Yes, once you connect a payment provider in Settings → Payments.', 'Да, после подключения платёжного провайдера в разделе Настройки → Платежи.']),
        qa(L, ['How do I export for my accountant?', 'Как выгрузить данные бухгалтеру?'], ['Reports → Export → choose period and format (CSV or PDF).', 'Отчёты → Экспорт → выберите период и формат (CSV или PDF).']),
        qa(L, ['How do I close my account?', 'Как закрыть аккаунт?'], ['Settings → Account → Close account. Data is kept 30 days for recovery.', 'Настройки → Аккаунт → Закрыть аккаунт. Данные хранятся 30 дней для восстановления.']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('Still stuck?', 'Не нашли ответ?'), text: L('A real person replies within four working hours, Monday to Friday.', 'Живой специалист ответит в течение четырёх рабочих часов, с понедельника по пятницу.'), cta: link(L, ['Contact support', 'Написать в поддержку'], '/contact') } }],
    ]),
    page('articles', ['All help articles — Tessio Help Centre', 'Все статьи справки — Tessio'], ['Every Tessio help article by topic: getting started, invoices, payments, taxes, integrations and security. Search by keyword or filter by topic.', 'Все статьи справки Tessio по темам: начало работы, счета, платежи, налоги, интеграции и безопасность. Поиск и фильтр по темам.'], [
      pageHero(L, ['Articles', 'Статьи'], ['All help articles', 'Все статьи справки']),
      ['search', { variant: 'sidebar', props: { heading: L('Search and filter', 'Поиск и фильтр'), collection: 'news', placeholder: L('Search articles…', 'Поиск по статьям…'), emptyText: L('Nothing found.', 'Ничего не найдено.') } }],
      ['news', { variant: 'list', props: { heading: L('Articles', 'Статьи'), collection: 'news', limit: 0 } }],
    ]),
    page('contact', ['Contact Tessio support', 'Связаться с поддержкой Tessio'], ['Write to Tessio support about billing, invoices, payments or your account. A real person replies within four working hours, Monday to Friday.', 'Напишите в поддержку Tessio об оплате, счетах, платежах или аккаунте. Специалист ответит за четыре рабочих часа, пн–пт.'], [
      pageHero(L, ['Support', 'Поддержка'], ['Contact our support team', 'Напишите нашей поддержке']),
      ['contact', { variant: 'cards', props: { heading: L('Support request', 'Обращение в поддержку'), form: 'contact' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'news', ['Help articles', 'Статьи справки'], [
      post(L, 'first-invoice', '2026-11-20', ['Send your first invoice in ten minutes', 'Первый счёт за десять минут'], ['Add your business details, a client and a line item, then send.', 'Добавьте реквизиты, клиента и позицию — и отправляйте.'], 351, ['Go to Invoices → New, choose a client, add at least one line item and press Send. The client receives a link to view and pay.', 'Откройте Счета → Новый, выберите клиента, добавьте хотя бы одну позицию и нажмите «Отправить». Клиент получит ссылку для просмотра и оплаты.'], 'Getting started'),
      post(L, 'recurring-invoices', '2026-11-12', ['Set up recurring invoices', 'Настройка регулярных счетов'], ['Bill retainers automatically every week, month or year.', 'Автоматические счета за абонентское обслуживание каждую неделю, месяц или год.'], 352, ['Open any invoice, choose Repeat, set the frequency and end date. Each copy is sent on schedule with the same terms.', 'Откройте счёт, выберите «Повторять», задайте частоту и дату окончания. Копии будут отправляться по расписанию на тех же условиях.'], 'Invoices'),
      post(L, 'card-payments', '2026-11-05', ['Accept card payments on invoices', 'Приём оплаты картой по счетам'], ['Connect a payment provider and add a Pay button to every invoice.', 'Подключите платёжного провайдера и добавьте кнопку оплаты в каждый счёт.'], 353, ['In Settings → Payments, connect a provider. A Pay by card button then appears on every new invoice.', 'В разделе Настройки → Платежи подключите провайдера. После этого в новых счетах появится кнопка оплаты картой.'], 'Payments'),
      post(L, 'vat-rates', '2026-10-28', ['Add VAT rates and reverse charge', 'Ставки НДС и обратное начисление'], ['Configure tax rates and EU reverse-charge invoices.', 'Настройка ставок НДС и счетов с обратным начислением в ЕС.'], 354, ['Add each rate under Settings → Taxes. For EU business clients, tick Reverse charge and the invoice shows the required wording.', 'Добавьте ставки в разделе Настройки → Налоги. Для бизнес-клиентов из ЕС отметьте «Обратное начисление» — в счёте появится нужная формулировка.'], 'Taxes'),
      post(L, 'two-factor', '2026-10-20', ['Turn on two-factor login', 'Включение двухфакторного входа'], ['Protect your account with an authenticator app.', 'Защитите аккаунт с помощью приложения-аутентификатора.'], 355, ['Settings → Security → Two-factor login. Scan the code with an authenticator app and save the backup codes.', 'Настройки → Безопасность → Двухфакторный вход. Отсканируйте код приложением-аутентификатором и сохраните резервные коды.'], 'Security'),
    ], true),
  ],
  forms: [contactForm(L, [field.select(L, 'topic', ['Topic', 'Тема'], ['Billing', 'Invoices', 'Payments', 'Taxes', 'Account'])])],
});

// ================================================================== Events

/** Wedding & event venue: spaces, packages, planning steps, enquiry quiz. */
const venue = (L: Tx): TemplateDecl => {
  const steps: QuizStepDecl[] = [
    { field: 'event', question: ['What are you celebrating?', 'Что вы празднуете?'], options: [[['Wedding', 'Свадьба'], 2500], [['Company event', 'Корпоративное мероприятие'], 900], [['Private party', 'Частный праздник'], 400]] },
    { field: 'guests', question: ['How many guests?', 'Сколько гостей?'], options: [[['Up to 40', 'До 40'], 0], [['40–90', '40–90'], 1800], [['90–150', '90–150'], 3600]] },
    { field: 'season', question: ['When?', 'Когда?'], options: [[['Spring or autumn', 'Весна или осень'], 0], [['Summer Saturday', 'Летняя суббота'], 1500], [['Winter', 'Зима'], -500]] },
    { field: 'catering', question: ['Catering?', 'Кейтеринг?'], options: [[['Our kitchen', 'Наша кухня'], 0], [['Own caterer', 'Свой кейтеринг'], 600]] },
  ];
  return {
    id: 'events-venue',
    name: 'Willowmere Barn',
    preset: 'terracotta',
    themePatch: { colors: { primary: '#5B4636', secondary: '#3A2C21', accent: '#97561F', background: '#FFFCF7', surface: '#F4ECE1', text: '#241A12', muted: '#5D5045' }, radius: 'md' },
    orgType: 'LocalBusiness',
    adminPreset: 'catalog',
    org: { phone: '+44 1608 555 014', address: 'Willowmere Farm, Oxfordshire' },
    header: { variant: 'centered' },
    nav: [['/', 'Venue', 'Площадка'], ['/spaces', 'Spaces', 'Пространства'], ['/#enquire', 'Check a date', 'Узнать дату'], ['/contact', 'Visit us', 'Приехать']],
    pages: [
      page('', ['Willowmere Barn — weddings and events in the Cotswolds', 'Willowmere Barn — свадьбы и события в Котсуолдсе'], ['A restored 18th-century barn, walled garden and orchard for weddings, company days and celebrations of up to 150 guests. Check your date online.', 'Отреставрированный амбар XVIII века, сад и фруктовый сад для свадеб, корпоративов и праздников до 150 гостей. Проверьте дату онлайн.'], [
        ['hero', { variant: 'image-bg', props: { eyebrow: L('One celebration per day, exclusively yours', 'Одно событие в день — только ваше'), heading: L('A barn, an orchard and the whole day to yourselves', 'Амбар, сад и целый день только для вас'), subheading: L('Exclusive use of a restored 18th-century barn and walled garden for up to 150 guests.', 'Отреставрированный амбар XVIII века и сад в вашем полном распоряжении — до 150 гостей.'), primaryCta: link(L, ['Check your date', 'Проверить дату'], '#enquire'), secondaryCta: link(L, ['Explore the spaces', 'Пространства'], '/spaces'), image: img(L, 'building', 361, ['Stone barn with festoon lights at dusk', 'Каменный амбар с гирляндами в сумерках'], true) } }],
        ['stats', { variant: 'band', props: { items: [stat(L, '150', ['guests seated', 'гостей за столами']), stat(L, '4', ['spaces on one estate', 'пространства на одной территории']), stat(L, '1', ['event per day', 'событие в день']), stat(L, '12', ['bedrooms on site', 'спален на территории'])] } }],
        ['gallery', { variant: 'masonry', props: { heading: L('Days at Willowmere', 'Дни в Willowmere'), items: [
          shot(L, 'building', 362, ['Ceremony in the orchard', 'Церемония в саду']),
          shot(L, 'food', 363, ['Long tables in the barn', 'Длинные столы в амбаре']),
          shot(L, 'building', 364, ['Walled garden at golden hour', 'Сад в золотой час']),
          shot(L, 'food', 365, ['Seasonal sharing platters', 'Сезонные блюда на большой компанию']),
          shot(L, 'building', 366, ['Dance floor under oak beams', 'Танцпол под дубовыми балками']),
          shot(L, 'building', 367, ['Bridal suite window', 'Окно номера для молодожёнов']),
        ] } }],
        ['catalog', { variant: 'cards', props: { eyebrow: L('Spaces', 'Пространства'), heading: L('Four spaces, one estate', 'Четыре пространства на одной территории'), collection: 'products', limit: 4, showPrice: false, allLink: link(L, ['See all spaces', 'Все пространства'], '/spaces') } }],
        ['process', { variant: 'numbered', props: { eyebrow: L('Planning with us', 'Подготовка с нами'), heading: L('From first visit to last dance', 'От первого визита до последнего танца'), items: [
          step(L, ['Visit', 'Визит'], ['A private tour with our events manager.', 'Индивидуальная экскурсия с менеджером.'], ['Any weekday', 'Любой будний день']),
          step(L, ['Hold the date', 'Бронь даты'], ['A 25% deposit secures your day.', 'Депозит 25% закрепляет дату за вами.'], ['Within 14 days', 'В течение 14 дней']),
          step(L, ['Plan', 'Планирование'], ['Menu tasting and a layout meeting.', 'Дегустация меню и встреча по рассадке.'], ['3 months before', 'За 3 месяца']),
          step(L, ['Celebrate', 'Праздник'], ['A coordinator runs the day from 08:00 to midnight.', 'Координатор ведёт день с 08:00 до полуночи.'], ['Your day', 'Ваш день']),
        ] } }],
        ['testimonials', { variant: 'spotlight', props: { items: [
          quote(L, ['Every guest still talks about dinner under the beams. The team thought of things we had not.', 'Все гости до сих пор вспоминают ужин под балками. Команда продумала то, о чём мы даже не подумали.'], ['Hannah & Ollie', 'Ханна и Олли'], ['Married in June', 'Поженились в июне']),
          quote(L, ['Our company summer day ran itself — we just turned up.', 'Летний корпоратив прошёл сам собой — нам оставалось просто приехать.'], ['Priti S.', 'Прити С.'], ['People team, design agency', 'HR-команда дизайн-агентства']),
        ] } }],
        ['quiz', { variant: 'split', attrs: { id: 'enquire', className: '', data: {} }, props: { eyebrow: L('Check a date', 'Проверить дату'), heading: L('Get an indicative price and available dates', 'Узнайте цену и свободные даты'), intro: L('Four questions — we reply with available dates and a full proposal within one working day.', 'Четыре вопроса — в течение рабочего дня пришлём свободные даты и полное предложение.'), form: 'enquire', basePrice: 4500, currency: L('£'), steps: quizSteps(L, steps), finalTitle: L('Where should we send your proposal?', 'Куда отправить предложение?'), nextLabel: L('Next', 'Далее'), backLabel: L('Back', 'Назад') }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }],
      ]),
      page('spaces', ['Spaces and packages — Willowmere Barn', 'Пространства и пакеты — Willowmere Barn'], ['The barn, the walled garden, the orchard and the farmhouse: capacities, layouts and venue-hire packages for weddings, company days and parties.', 'Амбар, сад, фруктовый сад и фермерский дом: вместимость, рассадка и пакеты аренды для свадеб, корпоративов и праздников.'], [
        pageHero(L, ['Spaces', 'Пространства'], ['Spaces, capacities and packages', 'Пространства, вместимость и пакеты']),
        ['catalog', { variant: 'list', props: { heading: L('All spaces', 'Все пространства'), collection: 'products', limit: 0, showPrice: false } }],
        ['pricing', { variant: 'compact', props: { heading: L('Venue hire', 'Аренда площадки'), intro: L('Exclusive use from 08:00 to midnight. Catering priced per guest.', 'В вашем распоряжении с 08:00 до полуночи. Кейтеринг — за гостя.'), items: [
          plan(L, ['Weekday', 'Будний день'], ['£4,500', '£4,500'], ['', ''], ['All four spaces\nEvents coordinator\nFurniture and lighting', 'Все четыре пространства\nКоординатор\nМебель и освещение'], [['Check a date', 'Проверить дату'], '/#enquire']),
          plan(L, ['Saturday, May–September', 'Суббота, май–сентябрь'], ['£7,900', '£7,900'], ['', ''], ['All four spaces\nEvents coordinator\nTwelve bedrooms', 'Все четыре пространства\nКоординатор\nДвенадцать спален'], [['Check a date', 'Проверить дату'], '/#enquire'], true),
          plan(L, ['Winter weekend', 'Зимние выходные'], ['£5,200', '£5,200'], ['', ''], ['Barn and farmhouse\nFirepits and blankets\nTwelve bedrooms', 'Амбар и фермерский дом\nКострища и пледы\nДвенадцать спален'], [['Check a date', 'Проверить дату'], '/#enquire']),
        ] } }],
      ]),
      page('contact', ['Visit Willowmere Barn', 'Приезжайте в Willowmere Barn'], ['Arrange a private tour of Willowmere Barn on any weekday, or ask our events manager about dates, catering, accommodation and accessibility.', 'Договоритесь об индивидуальной экскурсии в любой будний день или спросите менеджера о датах, кейтеринге, проживании и доступности.'], [
        pageHero(L, ['Visit', 'Визит'], ['Come and see the barn', 'Приезжайте посмотреть амбар']),
        ['contact', { variant: 'centered', props: { heading: L('Book a private tour', 'Записаться на экскурсию'), form: 'contact' } }],
      ]),
    ],
    collections: [
      productsCol(L, 'products', ['Spaces', 'Пространства'], [
        product(L, 'the-great-barn', ['The Great Barn, 150 seated', 'Большой амбар, 150 мест'], ['Oak beams, stone floor, dance floor and bar.', 'Дубовые балки, каменный пол, танцпол и бар.'], 'Barn', 'Included', 0, 'building', 368, undefined, 'GBP'),
        product(L, 'walled-garden', ['The walled garden ceremony lawn', 'Сад для выездной церемонии'], ['Outdoor ceremonies and drinks receptions for 150.', 'Выездные церемонии и фуршеты на 150 гостей.'], 'Garden', 'Included', 0, 'building', 369, undefined, 'GBP'),
        product(L, 'the-orchard', ['The orchard picnic meadow', 'Фруктовый сад и луг для пикника'], ['Lawn games, picnics and evening firepits.', 'Игры на газоне, пикники и вечерние костры.'], 'Outdoor', 'Included', 0, 'building', 370, undefined, 'GBP'),
        product(L, 'the-farmhouse', ['The farmhouse with twelve bedrooms', 'Фермерский дом на двенадцать спален'], ['Bridal suite, lounge and breakfast room.', 'Номер для молодожёнов, гостиная и столовая.'], 'Accommodation', 'Included', 0, 'building', 371, undefined, 'GBP'),
      ]),
    ],
    forms: [contactForm(L, [field.text(L, 'date', ['Preferred visit date', 'Желаемая дата визита'], false, 40)]), quizForm(L, 'enquire', steps, ['Send my proposal', 'Получить предложение'], ['Thank you! Available dates and a full proposal will arrive within one working day.', 'Спасибо! Свободные даты и полное предложение придут в течение рабочего дня.'])],
  };
};

/** Half marathon: race-day timeline, entry tiers, route facilities, registration. */
const race = (L: Tx): TemplateDecl => ({
  id: 'events-race',
  name: 'Ashvale Half Marathon',
  preset: 'coral',
  themePatch: { colors: { primary: '#B42318', secondary: '#1F2937', accent: '#0B6E4F', background: '#FFFFFF', surface: '#FFF3F0', text: '#171717', muted: '#4A4A4A' }, radius: 'md', fonts: { heading: 'geometric', body: 'system-sans' } },
  orgType: 'Organization',
  adminPreset: 'landing',
  header: { variant: 'floating' },
  nav: [['/', 'Race', 'Забег'], ['/#day', 'Race day', 'День забега'], ['/course', 'Course', 'Трасса'], ['/register', 'Enter', 'Регистрация']],
  pages: [
    page('', ['Ashvale Half Marathon — Sunday 19 April 2027', 'Ashvale Half Marathon — воскресенье, 19 апреля 2027'], ['A flat, fast 21.1 km road race along the Ashvale river with chip timing, five water stations and a 5 km family run. Entries from €39.', 'Ровная и быстрая трасса 21,1 км вдоль реки с электронным хронометражем, пятью пунктами питья и семейным забегом на 5 км. Взнос от €39.'], [
      ['hero', { variant: 'centered', props: { eyebrow: L('Sunday 19 April 2027 · 09:00 start', 'Воскресенье, 19 апреля 2027 · старт в 09:00'), heading: L('Run the flattest half marathon in the valley', 'Пробегите самый ровный полумарафон в долине'), subheading: L('21.1 km along the river, closed roads, chip timing and a finish in the old market square.', '21,1 км вдоль реки по перекрытым дорогам, электронный хронометраж и финиш на старой рыночной площади.'), primaryCta: link(L, ['Enter the race', 'Зарегистрироваться'], '/register'), secondaryCta: link(L, ['See the course', 'Трасса'], '/course'), image: img(L, 'abstract', 381, ['Runners crossing a river bridge', 'Бегуны на мосту через реку'], true) } }],
      ['stats', { variant: 'cards', props: { items: [stat(L, '21.1 km', ['closed-road course', 'по перекрытым дорогам']), stat(L, '+38 m', ['total elevation', 'общий набор высоты']), stat(L, '4,000', ['runners', 'участников']), stat(L, '5', ['water stations', 'пунктов питья'])] } }],
      ['schedule', { variant: 'timeline', attrs: { id: 'day', className: '', data: {} }, props: { eyebrow: L('Race day', 'День забега'), heading: L('Sunday, hour by hour', 'Воскресенье по часам'), allLabel: L('All areas', 'Все зоны'), days: [{ label: L('Sunday 19 April', 'Воскресенье, 19 апреля'), sessions: [
        { time: L('07:00'), title: L('Race village and bag drop open', 'Открытие стартового городка и камеры хранения'), speaker: L('Market square', 'Рыночная площадь'), room: L('Village', 'Городок') },
        { time: L('08:30'), title: L('Start pens close', 'Закрытие стартовых коридоров'), speaker: L('Pens A–E by expected finish time', 'Коридоры A–E по ожидаемому времени'), room: L('Start', 'Старт') },
        { time: L('09:00'), title: L('Half marathon start', 'Старт полумарафона'), speaker: L('Wheelchair race starts at 08:55', 'Старт колясочников в 08:55'), room: L('Start', 'Старт') },
        { time: L('11:00'), title: L('5 km family run', 'Семейный забег 5 км'), speaker: L('All ages, buggies welcome', 'Для всех возрастов, можно с колясками'), room: L('Start', 'Старт') },
        { time: L('12:30'), title: L('Awards and course closes', 'Награждение и закрытие трассы'), speaker: L('Cut-off 3 h 30 min', 'Лимит времени 3 ч 30 мин'), room: L('Village', 'Городок') },
      ] }] } }],
      ['pricing', { variant: 'cards', props: { heading: L('Entry fees', 'Стартовые взносы'), intro: L('Prices rise on 1 February. Transfers allowed until 31 March.', 'Цены вырастут 1 февраля. Передать слот можно до 31 марта.'), items: [
        plan(L, ['5 km family run', 'Семейный забег 5 км'], ['€15', '€15'], ['', ''], ['Medal\nChip timing\nKids under 12 free', 'Медаль\nЭлектронный хронометраж\nДетям до 12 бесплатно'], [['Enter 5 km', 'Регистрация на 5 км'], '/register']),
        plan(L, ['Half marathon', 'Полумарафон'], ['€39', '€39'], ['early bird', 'ранняя цена'], ['Medal and technical tee\nChip timing\nPhotos included', 'Медаль и беговая футболка\nЭлектронный хронометраж\nФотографии включены'], [['Enter the half', 'Регистрация на полумарафон'], '/register'], true),
        plan(L, ['Charity place', 'Благотворительный слот'], ['€0', '€0'], ['+ €250 raised', '+ €250 сбора'], ['Medal and technical tee\nChip timing\nCharity team support', 'Медаль и беговая футболка\nЭлектронный хронометраж\nПоддержка команды фонда'], [['Choose a charity', 'Выбрать фонд'], '/register']),
      ] } }],
      ['features', { variant: 'list', props: { eyebrow: L('On the course', 'На трассе'), heading: L('Everything you need between start and finish', 'Всё нужное между стартом и финишем'), items: [
        item(L, 'globe', ['Flat river route', 'Ровная трасса вдоль реки'], ['Two short bridges are the only climbs.', 'Единственные подъёмы — два коротких моста.']),
        item(L, 'clock', ['Pacers every 5 minutes', 'Пейсмейкеры каждые 5 минут'], ['From 1:30 to 2:45 finish times.', 'На результаты от 1:30 до 2:45.']),
        item(L, 'heart', ['Medical points', 'Медицинские пункты'], ['Every 3 km plus a finish-line medical tent.', 'Каждые 3 км и медпалатка на финише.']),
        item(L, 'users', ['Music and cheer zones', 'Музыка и зоны поддержки'], ['Six bands and the famous bridge choir.', 'Шесть групп и знаменитый хор на мосту.']),
      ] } }],
      ['faq', { variant: 'grid', props: { heading: L('Runner questions', 'Вопросы бегунов'), items: [
        qa(L, ['Is there a time limit?', 'Есть ли лимит времени?'], ['3 hours 30 minutes; a sweeper bus follows the last runner.', '3 часа 30 минут; за последним бегуном идёт автобус-«метла».']),
        qa(L, ['Can I transfer my place?', 'Можно передать слот?'], ['Yes, until 31 March, for a €5 admin fee.', 'Да, до 31 марта, сбор €5.']),
        qa(L, ['Where do I collect my number?', 'Где получить номер?'], ['By post, two weeks before the race.', 'Почтой, за две недели до старта.']),
        qa(L, ['Are headphones allowed?', 'Можно в наушниках?'], ['Bone-conduction headphones only, for safety.', 'Только с костной проводимостью — ради безопасности.']),
      ] } }],
      ['cta', { variant: 'banner', props: { heading: L('Early-bird entries close on 31 January', 'Ранняя регистрация до 31 января'), text: L('Half marathon €39 until then, €49 after.', 'Полумарафон — €39 до этой даты, затем €49.'), cta: link(L, ['Enter now', 'Зарегистрироваться'], '/register') } }],
    ]),
    page('course', ['Course map and facilities — Ashvale Half', 'Трасса и инфраструктура — Ashvale Half'], ['The Ashvale Half Marathon course: a flat 21.1 km loop along the river with five water stations, toilets, medical points and spectator zones.', 'Трасса Ashvale Half Marathon: ровная петля 21,1 км вдоль реки с пятью пунктами питья, туалетами, медпунктами и зонами для зрителей.'], [
      pageHero(L, ['Course', 'Трасса'], ['A flat loop along the river', 'Ровная петля вдоль реки']),
      ['about', { variant: 'editorial', props: { heading: L('Start and finish in the market square', 'Старт и финиш на рыночной площади'), body: L('The course leaves the old town, follows the north bank for eight kilometres, crosses the weir bridge and returns along the south bank.\n\nWater stations are at 4, 8, 12, 16 and 19 km, with energy gels at 12 km. Toilets are at every water station.', 'Трасса выходит из старого города, восемь километров идёт по северному берегу, пересекает мост у плотины и возвращается по южному.\n\nПункты питья — на 4, 8, 12, 16 и 19 км, гели — на 12 км. Туалеты — у каждого пункта питья.'), image: img(L, 'abstract', 382, ['Course map along the river', 'Карта трассы вдоль реки']) } }],
      ['gallery', { variant: 'grid', props: { heading: L('Along the route', 'Вдоль трассы'), items: [
        shot(L, 'abstract', 383, ['Runners on the north bank', 'Бегуны на северном берегу'], ['North bank, km 5', 'Северный берег, 5 км']),
        shot(L, 'abstract', 384, ['Weir bridge crossing', 'Мост у плотины'], ['Weir bridge, km 10', 'Мост у плотины, 10 км']),
        shot(L, 'abstract', 385, ['Finish in the market square', 'Финиш на рыночной площади'], ['Finish line', 'Финиш']),
      ] } }],
    ]),
    page('register', ['Enter the Ashvale Half Marathon', 'Регистрация на Ashvale Half Marathon'], ['Register for the Ashvale Half Marathon or the 5 km family run. Choose your distance and expected finish time; confirmation and payment link by email.', 'Регистрация на Ashvale Half Marathon или семейный забег 5 км. Выберите дистанцию и ожидаемое время — подтверждение и ссылка на оплату придут на почту.'], [
      pageHero(L, ['Registration', 'Регистрация'], ['Enter the race', 'Зарегистрируйтесь на забег']),
      ['contact', { variant: 'cards', props: { heading: L('Race entry', 'Заявка на участие'), intro: L('We email a payment link to confirm your place.', 'Пришлём ссылку на оплату для подтверждения участия.'), form: 'contact' } }],
    ]),
  ],
  forms: [formOf(L, 'contact', [field.name(L), field.email(L), field.select(L, 'distance', ['Distance', 'Дистанция'], ['21.1 km', '5 km']), field.select(L, 'pen', ['Expected finish time', 'Ожидаемое время'], ['< 1:30', '1:30–1:50', '1:50–2:10', '2:10–2:30', '> 2:30']), field.text(L, 'club', ['Running club (optional)', 'Беговой клуб (необязательно)'])], ['Send my entry', 'Отправить заявку'], ['Thank you! A payment link to confirm your place is on its way.', 'Спасибо! Ссылка на оплату для подтверждения участия уже отправлена.'])],
});

// ================================================================== Portfolio

/** Photographer: image-led, commissions, packages, enquiry. */
const photographer = (L: Tx): TemplateDecl => ({
  id: 'portfolio-photographer',
  name: 'Ilse Marten Photography',
  preset: 'graphite',
  themePatch: { colors: { primary: '#1A1A1A', secondary: '#333333', accent: '#8C5A2B', background: '#FFFFFF', surface: '#F4F2EF', text: '#141414', muted: '#545454' }, radius: 'none', fonts: { heading: 'system-serif', body: 'system-sans' }, container: 1320 },
  orgType: 'Organization',
  adminPreset: 'blog',
  header: { variant: 'centered' },
  footer: { variant: 'minimal', props: { legal: L('All images © Ilse Marten · Based in Amsterdam, available worldwide', 'Все фотографии © Ilse Marten · Амстердам, работаю по всему миру') } },
  nav: [['/', 'Portfolio', 'Портфолио'], ['/work', 'Selected work', 'Работы'], ['/#commissions', 'Commissions', 'Заказы'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    page('', ['Ilse Marten — documentary and portrait photographer', 'Ilse Marten — документальный и портретный фотограф'], ['Documentary, portrait and editorial photography for magazines, NGOs and brands. Based in Amsterdam and available for commissions worldwide.', 'Документальная, портретная и редакционная съёмка для журналов, фондов и брендов. Амстердам, заказы по всему миру.'], [
      ['hero', { variant: 'image-bg', props: { eyebrow: L('Documentary · portrait · editorial', 'Документальная съёмка · портрет · редакционная'), heading: L('Quiet pictures of people at work', 'Тихие фотографии людей за работой'), subheading: L('Commissioned stories for magazines, NGOs and companies that want to be seen honestly.', 'Истории на заказ для журналов, фондов и компаний, которые хотят, чтобы их видели честно.'), primaryCta: link(L, ['See selected work', 'Смотреть работы'], '/work'), secondaryCta: link(L, ['Commission a story', 'Заказать съёмку'], '/contact'), image: img(L, 'abstract', 391, ['Fisherman mending nets at dawn', 'Рыбак чинит сети на рассвете'], true) } }],
      ['gallery', { variant: 'masonry', props: { heading: L('Recent stories', 'Недавние истории'), items: [
        shot(L, 'abstract', 392, ['Weaver at a loom', 'Ткачиха за станком'], ['The last weavers of Tilburg', 'Последние ткачи Тилбурга']),
        shot(L, 'abstract', 393, ['Night shift nurse', 'Медсестра в ночную смену'], ['Night shift', 'Ночная смена']),
        shot(L, 'abstract', 394, ['Ferry crossing in fog', 'Паром в тумане'], ['Island ferries', 'Островные паромы']),
        shot(L, 'abstract', 395, ['Portrait of a chef', 'Портрет шеф-повара'], ['Portrait for a food magazine', 'Портрет для журнала о еде']),
        shot(L, 'abstract', 396, ['Students in a lecture hall', 'Студенты в аудитории'], ['University annual report', 'Годовой отчёт университета']),
        shot(L, 'abstract', 397, ['Harbour workers on a crane', 'Портовые рабочие на кране'], ['Harbour at work', 'Порт за работой']),
      ] } }],
      ['services', { variant: 'list', attrs: { id: 'commissions', className: '', data: {} }, props: { eyebrow: L('Commissions', 'Заказы'), heading: L('What I photograph', 'Что я снимаю'), items: [
        service(L, 'star', ['Editorial stories', 'Редакционные истории'], ['Reportage and portraits for magazines and newspapers.', 'Репортаж и портреты для журналов и газет.']),
        service(L, 'users', ['Annual reports', 'Годовые отчёты'], ['People and places for NGOs and companies.', 'Люди и места для фондов и компаний.']),
        service(L, 'heart', ['Portraits', 'Портреты'], ['Executive and author portraits on location.', 'Портреты руководителей и авторов на локации.']),
      ] } }],
      ['testimonials', { variant: 'spotlight', props: { items: [
        quote(L, ['Ilse disappears into a room and comes back with the pictures everyone else missed.', 'Ильзе растворяется в помещении и возвращается с кадрами, которые все остальные пропустили.'], ['Noor van Dijk', 'Нор ван Дейк'], ['Photo editor, weekly magazine', 'Фоторедактор еженедельного журнала']),
      ] } }],
      ['pricing', { variant: 'compact', props: { heading: L('Day rates', 'Дневные ставки'), intro: L('Usage licences are quoted per project.', 'Лицензия на использование рассчитывается для каждого проекта.'), items: [
        plan(L, ['Half day', 'Полдня'], ['€950', '€950'], ['', ''], ['Up to 4 hours\n30 edited images', 'До 4 часов\n30 обработанных снимков'], [['Enquire', 'Узнать даты'], '/contact']),
        plan(L, ['Full day', 'Полный день'], ['€1,600', '€1,600'], ['', ''], ['Up to 8 hours\n60 edited images\nOne location change', 'До 8 часов\n60 обработанных снимков\nОдна смена локации'], [['Enquire', 'Узнать даты'], '/contact'], true),
      ] } }],
      ['contact', { variant: 'centered', props: { heading: L('Commission a story', 'Заказать съёмку'), intro: L('Tell me the story, the dates and where it will be published.', 'Расскажите об истории, датах и где она будет опубликована.'), form: 'contact' } }],
    ]),
    page('work', ['Selected work — Ilse Marten Photography', 'Избранные работы — Ilse Marten'], ['Selected documentary stories and portraits by Ilse Marten: weaving mills, night-shift hospitals, island ferries and harbour workers.', 'Избранные документальные истории и портреты Ильзе Мартен: ткацкие фабрики, ночные смены в больницах, паромы и портовые рабочие.'], [
      pageHero(L, ['Work', 'Работы'], ['Selected stories, 2020–2026', 'Избранные истории 2020–2026']),
      ['gallery', { variant: 'feature', props: { heading: L('Stories', 'Истории'), items: [
        shot(L, 'abstract', 398, ['Loom close-up with thread', 'Ткацкий станок крупным планом'], ['The last weavers', 'Последние ткачи']),
        shot(L, 'abstract', 399, ['Hospital corridor at night', 'Больничный коридор ночью'], ['Night shift', 'Ночная смена']),
        shot(L, 'abstract', 400, ['Ferry deck in the rain', 'Палуба парома под дождём'], ['Island ferries', 'Паромы']),
        shot(L, 'abstract', 401, ['Crane operator cabin', 'Кабина крановщика'], ['Harbour', 'Порт']),
        shot(L, 'abstract', 402, ['Writer at her desk', 'Писательница за столом'], ['Author portraits', 'Портреты авторов']),
      ] } }],
    ]),
    page('contact', ['Contact Ilse Marten Photography', 'Контакты — Ilse Marten Photography'], ['Commission a documentary story, portrait or annual-report shoot with Ilse Marten. Share the dates, location and publication; replies within two days.', 'Закажите документальную историю, портрет или съёмку для отчёта. Укажите даты, место и издание — ответ в течение двух дней.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Let’s talk about your story', 'Давайте обсудим вашу историю']),
      ['contact', { variant: 'split', props: { heading: L('Commission enquiry', 'Заявка на съёмку'), form: 'contact' } }],
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'dates', ['Dates', 'Даты'], false, 80), field.text(L, 'publication', ['Where will it be published?', 'Где будет опубликовано?'], false, 160)])],
});

/** Product designer CV-portfolio: case studies collection, experience timeline. */
const designer = (L: Tx): TemplateDecl => ({
  id: 'portfolio-product-designer',
  name: 'Tomas Rehn',
  preset: 'midnight',
  themePatch: { colors: { primary: '#F4B860', secondary: '#9DB4FF', accent: '#7EE0C3', background: '#0E1116', surface: '#171B22', text: '#ECEFF4', muted: '#A7AFBD' }, radius: 'md' },
  orgType: 'Organization',
  adminPreset: 'blog',
  header: { variant: 'floating' },
  footer: { variant: 'minimal', props: { legal: L('Currently open to senior and lead product design roles', 'Открыт к позициям senior и lead product designer') } },
  nav: [['/', 'Home', 'Главная'], ['/work', 'Case studies', 'Кейсы'], ['/about', 'About', 'Обо мне'], ['/contact', 'Contact', 'Контакты']],
  pages: [
    page('', ['Tomas Rehn — senior product designer', 'Томас Рен — ведущий продуктовый дизайнер'], ['Senior product designer with nine years in fintech and health: complex workflows made simple, design systems and research-led product decisions.', 'Продуктовый дизайнер с девятилетним опытом в финтехе и медицине: сложные процессы — просто, дизайн-системы и решения на основе исследований.'], [
      ['hero', { variant: 'editorial', props: { eyebrow: L('Senior product designer · Berlin', 'Ведущий продуктовый дизайнер · Берлин'), heading: L('I make complicated products feel obvious', 'Я делаю сложные продукты очевидными'), subheading: L('Nine years designing banking, insurance and health tools used by millions — from research to shipped interface.', 'Девять лет проектирую банковские, страховые и медицинские сервисы для миллионов пользователей — от исследования до готового интерфейса.'), primaryCta: link(L, ['Read case studies', 'Читать кейсы'], '/work'), secondaryCta: link(L, ['Get in touch', 'Связаться'], '/contact'), image: img(L, 'abstract', 411, ['Interface sketches on a desk', 'Наброски интерфейса на столе'], true) } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '9 yrs', ['in product design', 'в продуктовом дизайне']), stat(L, '14M', ['monthly users of my work', 'пользователей в месяц']), stat(L, '3', ['design systems built', 'дизайн-системы']), stat(L, '−42%', ['support tickets after redesign', 'обращений после редизайна'])] } }],
      ['news', { variant: 'feature', props: { eyebrow: L('Selected case studies', 'Избранные кейсы'), heading: L('Problems I have solved', 'Задачи, которые я решил'), collection: 'work', limit: 3, allLink: link(L, ['All case studies', 'Все кейсы'], '/work') } }],
      ['logos', { variant: 'inline', props: { heading: L('Teams I have worked with', 'Команды, с которыми я работал'), items: ['Ostrand Bank', 'Mendwell', 'Quellan Insurance', 'Inkfield'].map((n) => logo(L, n)) } }],
      ['testimonials', { variant: 'wall', props: { heading: L('What colleagues say', 'Что говорят коллеги'), items: [
        quote(L, ['Tomas turns a messy brief into three clear options before the first meeting ends.', 'Томас превращает запутанное ТЗ в три понятных варианта ещё до конца первой встречи.'], ['Julia Brandt', 'Юлия Брандт'], ['Head of product, health app', 'Руководитель продукта, медицинское приложение']),
        quote(L, ['Engineers love his specs — every edge case is already there.', 'Разработчики любят его спецификации — все пограничные случаи уже учтены.'], ['Ravi Menon', 'Рави Менон'], ['Engineering lead, bank', 'Тимлид разработки, банк']),
        quote(L, ['He runs research like a scientist and presents it like a storyteller.', 'Он проводит исследования как учёный, а рассказывает о них как писатель.'], ['Elena Costa', 'Елена Коста'], ['UX researcher', 'UX-исследователь']),
      ] } }],
      ['cta', { variant: 'card', props: { heading: L('Hiring a senior product designer?', 'Ищете ведущего продуктового дизайнера?'), text: L('I am open to senior and lead roles from March, remote or in Berlin.', 'Открыт к позициям senior и lead с марта — удалённо или в Берлине.'), cta: link(L, ['Get in touch', 'Связаться'], '/contact'), secondaryCta: link(L, ['About me', 'Обо мне'], '/about') } }],
    ]),
    page('work', ['Case studies — Tomas Rehn, product design', 'Кейсы — Томас Рен, продуктовый дизайн'], ['Product design case studies by Tomas Rehn: banking onboarding, insurance claims, a health app and a design system — problem, process and measured results.', 'Кейсы Томаса Рена: онбординг в банке, страховые выплаты, медицинское приложение и дизайн-система — задача, процесс и измеренный результат.'], [
      pageHero(L, ['Work', 'Кейсы'], ['Case studies with measured results', 'Кейсы с измеренным результатом'], undefined, 'editorial'),
      ['news', { variant: 'list', props: { heading: L('All case studies', 'Все кейсы'), collection: 'work', limit: 0 } }],
    ]),
    page('about', ['About Tomas Rehn — experience and approach', 'О Томасе Рене — опыт и подход'], ['Experience, design approach and tools of Tomas Rehn, senior product designer in Berlin: nine years across fintech, insurance and digital health.', 'Опыт, подход и инструменты Томаса Рена, ведущего продуктового дизайнера из Берлина: девять лет в финтехе, страховании и цифровой медицине.'], [
      pageHero(L, ['About', 'Обо мне'], ['Nine years, four products, one habit: ask why', 'Девять лет, четыре продукта и привычка спрашивать «зачем»'], undefined, 'editorial'),
      ['process', { variant: 'timeline', props: { heading: L('Experience', 'Опыт'), items: [
        step(L, ['Lead product designer, Mendwell', 'Ведущий дизайнер, Mendwell'], ['Patient app and clinician tools; built the design system.', 'Приложение для пациентов и инструменты для врачей; создал дизайн-систему.'], ['2023–now', '2023 — сейчас']),
        step(L, ['Senior product designer, Ostrand Bank', 'Старший дизайнер, Ostrand Bank'], ['Onboarding and payments for 9M customers.', 'Онбординг и платежи для 9 млн клиентов.'], ['2020–2023', '2020–2023']),
        step(L, ['Product designer, Quellan Insurance', 'Продуктовый дизайнер, Quellan Insurance'], ['Claims journey redesign.', 'Редизайн процесса страховых выплат.'], ['2018–2020', '2018–2020']),
        step(L, ['UX designer, Inkfield studio', 'UX-дизайнер, студия Inkfield'], ['Client work across retail and travel.', 'Клиентские проекты в ритейле и тревеле.'], ['2016–2018', '2016–2018']),
      ] } }],
      ['features', { variant: 'cards', props: { heading: L('How I work', 'Как я работаю'), items: [
        item(L, 'users', ['Research first', 'Сначала исследование'], ['Five interviews before the first wireframe.', 'Пять интервью до первого прототипа.']),
        item(L, 'code', ['Close to engineering', 'Рядом с разработкой'], ['Specs, tokens and pairing sessions.', 'Спецификации, токены и совместная работа с разработчиками.']),
        item(L, 'chart', ['Measured outcomes', 'Измеримый результат'], ['Every project ships with a success metric.', 'У каждого проекта есть метрика успеха.']),
      ] } }],
    ]),
    page('contact', ['Contact Tomas Rehn', 'Связаться с Томасом Реном'], ['Get in touch with Tomas Rehn about senior or lead product design roles, freelance design system work or speaking. Replies within two working days.', 'Напишите Томасу Рену о позициях senior или lead, проектах по дизайн-системам или выступлениях. Ответ в течение двух рабочих дней.'], [
      pageHero(L, ['Contact', 'Контакты'], ['Let’s talk', 'Давайте поговорим']),
      ['contact', { variant: 'centered', props: { heading: L('Send a message', 'Написать'), form: 'contact' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'work', ['Case studies', 'Кейсы'], [
      post(L, 'bank-onboarding', '2026-09-10', ['Bank onboarding in four minutes', 'Онбординг в банке за четыре минуты'], ['Account opening went from 19 to 4 minutes; completion rose 31%.', 'Открытие счёта сократилось с 19 до 4 минут, доля завершивших выросла на 31%.'], 412, ['We cut 14 screens to 6 by moving identity checks to the background and asking only what regulation requires.', 'Мы сократили 14 экранов до 6, перенеся проверку личности в фон и оставив только обязательные по закону вопросы.']),
      post(L, 'claims-journey', '2026-06-02', ['Insurance claims without phone calls', 'Страховые выплаты без звонков'], ['Self-service claims reduced support tickets by 42%.', 'Самостоятельная подача заявлений сократила обращения в поддержку на 42%.'], 413, ['A guided claim flow with photo upload and live status replaced three phone calls per claim.', 'Пошаговая подача с загрузкой фото и статусом в реальном времени заменила три звонка на каждое заявление.']),
      post(L, 'clinician-design-system', '2026-02-15', ['A design system for clinicians', 'Дизайн-система для врачей'], ['One component library for four products and two platforms.', 'Одна библиотека компонентов для четырёх продуктов и двух платформ.'], 414, ['Accessible, dense components designed with clinicians cut design-to-release time by half.', 'Доступные и компактные компоненты, созданные вместе с врачами, вдвое сократили путь от макета до релиза.']),
    ]),
  ],
  forms: [contactForm(L, [field.select(L, 'reason', ['Reason', 'Тема'], ['Full-time role', 'Freelance project', 'Speaking', 'Other'])])],
});

// ================================================================== Link in bio

/** Food creator: tile links, stats, digital products, collaborations form. */
const creator = (L: Tx): TemplateDecl => ({
  id: 'linkinbio-creator',
  name: 'Sana Oduya',
  preset: 'coral',
  themePatch: { colors: { primary: '#9A3412', secondary: '#7C2D12', accent: '#0F766E', background: '#FFFBF7', surface: '#FDEEE3', text: '#2A140A', muted: '#5C4134' }, radius: 'lg' },
  orgType: 'Organization',
  adminPreset: 'landing',
  noHeader: true,
  footer: { variant: 'minimal', props: { legal: L('Recipes tested in a small London kitchen', 'Рецепты проверены на маленькой лондонской кухне') } },
  nav: [['/', 'Links', 'Ссылки'], ['/contact', 'Collaborations', 'Сотрудничество']],
  pages: [
    page('', ['Sana Oduya — West African home cooking, made easy', 'Сана Одуйя — западноафриканская домашняя кухня'], ['Recipes, cookbook, weekly meal plans and cooking classes from Sana Oduya. All links in one place: videos, e-book, newsletter and brand collaborations.', 'Рецепты, кулинарная книга, меню на неделю и кулинарные классы от Саны Одуйи. Все ссылки в одном месте: видео, книга, рассылка и сотрудничество.'], [
      ['links', { variant: 'grid', props: { avatar: portrait(L, 2, ['Sana Oduya', 'Сана Одуйя']), heading: L('Sana Oduya', 'Сана Одуйя'), bio: L('West African home cooking in 30 minutes · 640k followers', 'Западноафриканская домашняя кухня за 30 минут · 640 тыс. подписчиков'), items: [
        { icon: 'star', label: L('New: jollof in one pan (video)', 'Новое: джолоф в одной сковороде (видео)'), href: '/#recipes' },
        { icon: 'box', label: L('Cookbook e-book', 'Кулинарная книга'), href: '/#shop' },
        { icon: 'mail', label: L('Weekly meal plan', 'Меню на неделю'), href: '/#shop' },
        { icon: 'utensils', label: L('Cooking classes', 'Кулинарные классы'), href: '/#shop' },
        { icon: 'users', label: L('Brand collaborations', 'Сотрудничество'), href: '/contact' },
        { icon: 'heart', label: L('Kitchen kit I use', 'Моя кухонная утварь'), href: '/#shop' },
      ] } }],
      ['stats', { variant: 'band', props: { items: [stat(L, '640k', ['followers', 'подписчиков']), stat(L, '210', ['tested recipes', 'проверенных рецептов']), stat(L, '38k', ['newsletter readers', 'читателей рассылки'])] } }],
      ['gallery', { variant: 'feature', attrs: { id: 'recipes', className: '', data: {} }, props: { heading: L('This week’s recipes', 'Рецепты недели'), items: [
        shot(L, 'food', 421, ['One-pan jollof rice', 'Джолоф в одной сковороде'], ['One-pan jollof', 'Джолоф в одной сковороде']),
        shot(L, 'food', 422, ['Suya-spiced chicken skewers', 'Шашлычки из курицы со специями суйя'], ['Suya skewers', 'Шашлычки суйя']),
        shot(L, 'food', 423, ['Plantain and black-eyed bean stew', 'Рагу из плантанов и фасоли'], ['Plantain stew', 'Рагу с плантанами']),
        shot(L, 'food', 424, ['Puff-puff with cinnamon sugar', 'Пуф-пуф с корицей'], ['Puff-puff', 'Пуф-пуф']),
        shot(L, 'food', 425, ['Pepper soup in a bowl', 'Перечный суп'], ['Pepper soup', 'Перечный суп']),
      ] } }],
      ['catalog', { variant: 'list', attrs: { id: 'shop', className: '', data: {} }, props: { heading: L('Cookbook, plans and classes', 'Книга, меню и классы'), collection: 'products', limit: 0, showPrice: true } }],
      ['contact', { variant: 'centered', props: { heading: L('Work with me', 'Сотрудничество'), intro: L('Recipe development, sponsored videos and live cooking events.', 'Разработка рецептов, спонсорские видео и кулинарные мероприятия.'), form: 'contact' } }],
    ]),
    page('contact', ['Brand collaborations — Sana Oduya', 'Сотрудничество с брендами — Сана Одуйя'], ['Brand partnerships, recipe development and cooking events with food creator Sana Oduya. Share your brief and timeline; replies within three days.', 'Партнёрства с брендами, разработка рецептов и кулинарные события с Саной Одуйей. Опишите задачу и сроки — ответ в течение трёх дней.'], [
      pageHero(L, ['Collaborations', 'Сотрудничество'], ['Let’s cook something together', 'Давайте приготовим что-то вместе']),
      ['contact', { variant: 'cards', props: { heading: L('Collaboration brief', 'Бриф на сотрудничество'), form: 'contact' } }],
    ]),
  ],
  collections: [
    productsCol(L, 'products', ['Shop', 'Магазин'], [
      product(L, 'thirty-minute-cookbook', ['The 30-Minute Pot e-book', 'Книга «Кастрюля за 30 минут»'], ['60 recipes, shopping lists and swaps.', '60 рецептов, списки покупок и замены.'], 'E-book', '£14', 14, 'food', 426, undefined, 'GBP'),
      product(L, 'weekly-meal-plan', ['Weekly meal plan subscription', 'Подписка на меню недели'], ['Five dinners and one shopping list every Friday.', 'Пять ужинов и один список покупок каждую пятницу.'], 'Subscription', '£4/month', 4, 'food', 427, undefined, 'GBP'),
      product(L, 'live-cooking-class', ['Live online cooking class', 'Онлайн-класс в прямом эфире'], ['90 minutes, cook along, recording included.', '90 минут готовим вместе, запись включена.'], 'Class', '£25', 25, 'food', 428, undefined, 'GBP'),
    ]),
  ],
  forms: [contactForm(L, [field.text(L, 'brand', ['Brand or company', 'Бренд или компания']), field.select(L, 'type', ['Type of collaboration', 'Формат сотрудничества'], ['Sponsored video', 'Recipe development', 'Live event', 'Other'])])],
});

/** Musician: card links, tour dates, releases, newsletter and booking. */
const musician = (L: Tx): TemplateDecl => ({
  id: 'linkinbio-musician',
  name: 'Elio Marsh',
  preset: 'midnight',
  themePatch: { colors: { primary: '#E8C547', secondary: '#C084FC', accent: '#5EEAD4', background: '#0C0A12', surface: '#17131F', text: '#F1EEF7', muted: '#ABA3BA' }, radius: 'md' },
  orgType: 'Organization',
  adminPreset: 'blog',
  noHeader: true,
  footer: { variant: 'minimal', props: { legal: L('Booking and press: see the contact page', 'Букинг и пресса — на странице контактов') } },
  nav: [['/', 'Links', 'Ссылки'], ['/contact', 'Booking', 'Букинг']],
  pages: [
    page('', ['Elio Marsh — new album “Low Tide Radio” out now', 'Elio Marsh — новый альбом «Low Tide Radio»'], ['Singer-songwriter Elio Marsh: listen to the new album Low Tide Radio, see 2027 tour dates, join the mailing list and book live shows. All links in one place.', 'Автор-исполнитель Элио Марш: новый альбом Low Tide Radio, даты тура 2027, рассылка и букинг концертов. Все ссылки в одном месте.'], [
      ['links', { variant: 'card', props: { avatar: portrait(L, 3, ['Elio Marsh', 'Элио Марш']), heading: L('Elio Marsh', 'Элио Марш'), bio: L('Songs about coastlines and late trains. New album out now.', 'Песни о побережьях и поздних поездах. Новый альбом уже вышел.'), items: [
        { icon: 'star', label: L('Listen to “Low Tide Radio”', 'Слушать «Low Tide Radio»'), href: '/#releases' },
        { icon: 'pin', label: L('Tour dates 2027', 'Даты тура 2027'), href: '/#tour' },
        { icon: 'mail', label: L('Join the mailing list', 'Подписаться на рассылку'), href: '/#list' },
        { icon: 'cart', label: L('Vinyl and merch', 'Винил и мерч'), href: '/#releases' },
        { icon: 'users', label: L('Booking and press', 'Букинг и пресса'), href: '/contact' },
      ] } }],
      ['schedule', { variant: 'list', attrs: { id: 'tour', className: '', data: {} }, props: { eyebrow: L('On tour', 'Тур'), heading: L('Spring tour 2027', 'Весенний тур 2027'), allLabel: L('All countries', 'Все страны'), days: [{ label: L('March–April 2027', 'Март–апрель 2027'), sessions: [
        { time: L('12 Mar'), title: L('Bristol, The Ropewalk Rooms', 'Бристоль, The Ropewalk Rooms'), speaker: L('With strings', 'Со струнным квартетом'), room: L('UK', 'Великобритания') },
        { time: L('15 Mar'), title: L('Dublin, Harbour Hall', 'Дублин, Harbour Hall'), speaker: L('Sold out — waiting list', 'Билетов нет — лист ожидания'), room: L('Ireland', 'Ирландия') },
        { time: L('21 Mar'), title: L('Amsterdam, Zaal Noord', 'Амстердам, Zaal Noord'), speaker: L('Solo set', 'Сольный сет'), room: L('Netherlands', 'Нидерланды') },
        { time: L('4 Apr'), title: L('Berlin, Kanalhaus', 'Берлин, Kanalhaus'), speaker: L('With band', 'С группой'), room: L('Germany', 'Германия') },
      ] }] } }],
      ['news', { variant: 'list', attrs: { id: 'releases', className: '', data: {} }, props: { heading: L('Releases', 'Релизы'), collection: 'news', limit: 3 } }],
      ['gallery', { variant: 'masonry', props: { heading: L('From the road', 'С гастролей'), items: [
        shot(L, 'abstract', 431, ['Stage lit in blue', 'Сцена в синем свете']),
        shot(L, 'abstract', 432, ['Guitar case on a train platform', 'Гитарный кейс на перроне']),
        shot(L, 'abstract', 433, ['Crowd singing along', 'Зал поёт вместе']),
        shot(L, 'abstract', 434, ['Soundcheck in an empty hall', 'Саундчек в пустом зале']),
      ] } }],
      ['contact', { variant: 'centered', attrs: { id: 'list', className: '', data: {} }, props: { heading: L('Join the mailing list', 'Подпишитесь на рассылку'), intro: L('First to hear about new songs and presales. Four emails a year.', 'Первыми узнавайте о новых песнях и предпродажах. Четыре письма в год.'), form: 'list' }, style: { background: 'surface', paddingY: 'lg', columns: 1, align: 'left' } }],
    ]),
    page('contact', ['Booking and press — Elio Marsh', 'Букинг и пресса — Элио Марш'], ['Booking enquiries for live shows and festivals, press requests and sync licensing for Elio Marsh. Include date, city and venue capacity.', 'Заявки на концерты и фестивали, запросы прессы и лицензирование музыки Элио Марша. Укажите дату, город и вместимость площадки.'], [
      pageHero(L, ['Booking', 'Букинг'], ['Booking and press enquiries', 'Букинг и запросы прессы']),
      ['contact', { variant: 'cards', props: { heading: L('Send an enquiry', 'Отправить запрос'), form: 'contact' } }],
    ]),
  ],
  collections: [
    postsCol(L, 'news', ['Releases', 'Релизы'], [
      post(L, 'low-tide-radio', '2026-11-06', ['“Low Tide Radio” — the new album', '«Low Tide Radio» — новый альбом'], ['Ten songs recorded live in a seaside chapel.', 'Десять песен, записанных вживую в приморской часовне.'], 435, ['Recorded over five nights with a string quartet, released on vinyl, CD and all streaming services.', 'Записан за пять вечеров со струнным квартетом; вышел на виниле, CD и на всех стриминговых сервисах.']),
      post(L, 'last-train-single', '2026-09-18', ['“Last Train North” single', 'Сингл «Last Train North»'], ['The first single from the album, with a video shot on night trains.', 'Первый сингл с альбома и клип, снятый в ночных поездах.'], 436, ['A song about leaving and the video that took three night journeys to film.', 'Песня об отъезде и клип, на съёмки которого ушло три ночных поездки.']),
      post(L, 'harbour-sessions', '2026-05-30', ['“Harbour Sessions” live EP', 'Концертный EP «Harbour Sessions»'], ['Four songs recorded live at Harbour Hall, Dublin.', 'Четыре песни, записанные вживую в Harbour Hall, Дублин.'], 437, ['A live EP from the sold-out Dublin show, mixed by the venue’s own engineer.', 'Концертный EP с аншлагового выступления в Дублине, сведён звукорежиссёром площадки.']),
    ]),
  ],
  forms: [contactForm(L, [field.select(L, 'type', ['Enquiry type', 'Тип запроса'], ['Live show', 'Festival', 'Press', 'Sync licensing'])]), formOf(L, 'list', [field.name(L), field.email(L)], ['Join the list', 'Подписаться'], ['Thank you! Please confirm your address in the email we just sent.', 'Спасибо! Подтвердите адрес в письме, которое мы только что отправили.'])],
});

export const PRO_TEMPLATES_2: TemplateInfo[] = [
  { id: 'landing-webinar', category: 'landing', name: { en: 'Landing · Webinar registration', ru: 'Лендинг · Регистрация на вебинар' }, description: { en: 'Free masterclass: agenda, hosts, proof and one registration form.', ru: 'Бесплатный эфир: план, ведущие, отзывы и одна форма регистрации.' }, build: (o) => buildTemplate(webinar, o) },
  { id: 'landing-app-launch', category: 'landing', name: { en: 'Landing · Mobile app launch', ru: 'Лендинг · Запуск приложения' }, description: { en: 'App launch with bento features, plans, reviews wall and FAQ.', ru: 'Запуск приложения: bento-возможности, тарифы, стена отзывов и FAQ.' }, build: (o) => buildTemplate(app, o) },
  { id: 'education-language', category: 'education', name: { en: 'Education · Language school', ru: 'Образование · Языковая школа' }, description: { en: 'Levels grid, group timetable, format comparison and price quiz.', ru: 'Сетка уровней, расписание групп, сравнение форматов и квиз-расчёт.' }, build: (o) => buildTemplate(language, o) },
  { id: 'education-executive', category: 'education', name: { en: 'Education · Executive programme', ru: 'Образование · Программа для руководителей' }, description: { en: 'Editorial programme page, faculty, admissions timeline and tuition.', ru: 'Редакционная страница программы, преподаватели, этапы поступления.' }, build: (o) => buildTemplate(executive, o) },
  { id: 'media-magazine', category: 'media', name: { en: 'Media · Long-form magazine', ru: 'Медиа · Журнал больших форм' }, description: { en: 'Editorial lead story, essays archive, about and newsletter.', ru: 'Главный материал, архив эссе, о журнале и рассылка.' }, build: (o) => buildTemplate(magazine, o) },
  { id: 'media-help-centre', category: 'media', name: { en: 'Media · Product help centre', ru: 'Медиа · Справочный центр продукта' }, description: { en: 'Search-first help centre with topics, popular guides and support.', ru: 'Справка с поиском, темами, популярными статьями и поддержкой.' }, build: (o) => buildTemplate(helpCentre, o) },
  { id: 'events-venue', category: 'events', name: { en: 'Events · Wedding & event venue', ru: 'События · Площадка для свадеб' }, description: { en: 'Spaces, packages, planning steps and a date-check quiz.', ru: 'Пространства, пакеты, этапы подготовки и квиз-проверка даты.' }, build: (o) => buildTemplate(venue, o) },
  { id: 'events-race', category: 'events', name: { en: 'Events · Running race', ru: 'События · Забег' }, description: { en: 'Race-day timeline, entry fees, course page and registration.', ru: 'План дня забега, взносы, страница трассы и регистрация.' }, build: (o) => buildTemplate(race, o) },
  { id: 'portfolio-photographer', category: 'portfolio', name: { en: 'Portfolio · Photographer', ru: 'Портфолио · Фотограф' }, description: { en: 'Image-led masonry, commissions, day rates and enquiry.', ru: 'Фотографии в masonry-сетке, заказы, ставки и заявка.' }, build: (o) => buildTemplate(photographer, o) },
  { id: 'portfolio-product-designer', category: 'portfolio', name: { en: 'Portfolio · Product designer (CV)', ru: 'Портфолио · Продуктовый дизайнер (резюме)' }, description: { en: 'Dark CV-portfolio with case studies and an experience timeline.', ru: 'Тёмное портфолио-резюме с кейсами и опытом работы.' }, build: (o) => buildTemplate(designer, o) },
  { id: 'linkinbio-creator', category: 'linkinbio', name: { en: 'Link in bio · Food creator', ru: 'Мультиссылка · Фуд-блогер' }, description: { en: 'Tile links, recipe gallery, digital products and collaborations.', ru: 'Плитки ссылок, рецепты, цифровые товары и сотрудничество.' }, build: (o) => buildTemplate(creator, o) },
  { id: 'linkinbio-musician', category: 'linkinbio', name: { en: 'Link in bio · Musician', ru: 'Мультиссылка · Музыкант' }, description: { en: 'Card links, tour dates, releases and a mailing list.', ru: 'Ссылки в карточке, даты тура, релизы и рассылка.' }, build: (o) => buildTemplate(musician, o) },
];
