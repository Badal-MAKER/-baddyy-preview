// Серия «edition» каталога 2026. Перенесена из опубликованной сборки (ветка main, assets/index-BIh05mbW.js)
// скриптом scripts/port-bundle-series.mjs; помощники движка заменены функциями src/core/templates.
// Совпадение с опубликованной версией проверяет tests/catalogue-golden.test.ts.
import { buildTemplate } from '../../core/templates/build';
import { service, link, page, step, qa, pageHero, formOf, field, stat, postsCol, post } from '../../core/templates/helpers';
import { video_identity, video_product, photo_preorder, photo_waitlist, photo_cohort, photo_exam, photo_data, photo_books, photo_motion, photo_interiors, photo_artist, photo_consultant } from './photos.js';
// Функция, а не объект: в сборке фото загружаются по требованию (build/external-photos.ts), значения читаются при сборке шаблона.
const G9 = () => ({
  preorder: photo_preorder,
  waitlist: photo_waitlist,
  cohort: photo_cohort,
  exam: photo_exam,
  data: photo_data,
  books: photo_books,
  motion: photo_motion,
  interiors: photo_interiors,
  artist: photo_artist,
  consultant: photo_consultant
});
const Y9 = [{
  id: 'landing-preorder-edition',
  image: 'preorder',
  category: 'landing',
  name: ['Product preorder', 'Предзаказ продукта'],
  hero: ['Task lighting for a better desk', 'Больше света для работы за столом'],
  intro: ['Choose a finish and request a reservation from the first production batch.', 'Выберите отделку и оставьте заявку на экземпляр из первой партии.'],
  browse: ['Finishes', 'Отделки'],
  action: ['Request preorder', 'Оставить предзаказ'],
  guide: ['Production and delivery dates are confirmed by email. A reservation request does not charge your card.', 'Сроки выпуска и доставки подтвердят письмом. Заявка не требует оплаты.'],
  colors: {
    background: '#F7F0E6',
    surface: '#ECE0D2',
    text: '#352B21',
    muted: '#695542',
    primary: '#6F412F',
    secondary: '#392820',
    accent: '#804C34'
  },
  alt: ['Adjustable desk lamp on a warm-toned backdrop', 'Настольная лампа с шарнирной ножкой на тёплом фоне'],
  tag: ['Topic', 'Тема'],
  group: ['Finishes', 'Отделки'],
  options: [['preorder-1', ['Sand', 'Песочный'], ['Warm matte finish with a linen texture.', 'Тёплое матовое покрытие с фактурой льна.'], ['Sand', 'Песочный'], ['Explore', 'Смотреть']], ['preorder-2', ['Slate', 'Графитовый'], ['Dark powder coat for a quiet contrast.', 'Тёмное порошковое покрытие с мягким контрастом.'], ['Slate', 'Графитовый'], ['Explore', 'Смотреть']]]
}, {
  id: 'landing-waitlist-edition',
  image: 'waitlist',
  category: 'landing',
  name: ['Demo waitlist', 'Лист ожидания демо'],
  hero: ['See the workspace in action', 'Посмотрите, как работает сервис'],
  intro: ['Pick an onboarding topic and join the queue for a guided product demo.', 'Выберите тему и запишитесь на демонстрацию продукта.'],
  browse: ['Demo topics', 'Темы демо'],
  action: ['Join waitlist', 'Встать в очередь'],
  guide: ['Invitations are sent by email. Include your company and team size to help tailor the walkthrough.', 'Приглашения приходят на почту. Укажите компанию и размер команды для подготовки демо.'],
  colors: {
    background: '#EEF0FF',
    surface: '#E0E4F8',
    text: '#171D40',
    muted: '#515777',
    primary: '#3C408D',
    secondary: '#252962',
    accent: '#4B4A93'
  },
  alt: ['Laptop showing a demo workspace', 'Ноутбук с демонстрационным интерфейсом'],
  tag: ['Topic', 'Тема'],
  group: ['Demo topics', 'Темы демо'],
  options: [['waitlist-1', ['Team setup', 'Настройка команды'], ['Set up roles, permissions and your first workspace.', 'Как настроить роли, права и рабочее пространство.'], ['Team setup', 'Настройка команды'], ['Explore', 'Смотреть']], ['waitlist-2', ['Reporting', 'Отчёты'], ['See how projects turn into a weekly status report.', 'Как собрать еженедельный отчёт по проектам.'], ['Reporting', 'Отчёты'], ['Explore', 'Смотреть']]]
}, {
  id: 'education-cohort-edition',
  image: 'cohort',
  category: 'education',
  name: ['Cohort course', 'Курс с группой'],
  hero: ['Learn research by doing it together', 'Научитесь исследовать в команде'],
  intro: ['Preview the syllabus and choose a cohort for a four-week field research course.', 'Посмотрите программу и выберите поток четырёхнедельного курса исследований.'],
  browse: ['Cohorts and syllabus', 'Потоки и программа'],
  action: ['Apply to a cohort', 'Подать заявку'],
  guide: ['Each week includes a live critique, a field assignment and an example deliverable. Ask about the final timetable before applying.', 'Каждая неделя включает разбор, практическое задание и пример результата. Уточните расписание перед записью.'],
  colors: {
    background: '#F6EEDC',
    surface: '#EBE2CE',
    text: '#333020',
    muted: '#63553D',
    primary: '#695027',
    secondary: '#433921',
    accent: '#795729'
  },
  alt: ['Course materials arranged on a desk', 'Учебные материалы на столе'],
  tag: ['Topic', 'Тема'],
  group: ['Cohorts and syllabus', 'Потоки и программа'],
  options: [['cohort-1', ['Weekday cohort', 'Будний поток'], ['Work on interview planning and synthesis on Tuesday evenings.', 'Планирование интервью и анализ результатов по вечерам во вторник.'], ['Weekday cohort', 'Будний поток'], ['Explore', 'Смотреть']], ['cohort-2', ['Weekend cohort', 'Поток выходного дня'], ['Work through the same assignments on Saturday mornings.', 'Те же задания по субботам утром.'], ['Weekend cohort', 'Поток выходного дня'], ['Explore', 'Смотреть']]]
}, {
  id: 'education-exam-edition',
  image: 'exam',
  category: 'education',
  name: ['Exam prep', 'Подготовка к экзамену'],
  hero: ['Turn practice into an exam plan', 'Подготовьтесь к экзамену по плану'],
  intro: ['Choose a practice topic, try a sample question and use the explanation to plan your next session.', 'Выберите тему, решите пробное задание и составьте план следующего занятия.'],
  browse: ['Practice topics', 'Темы для практики'],
  action: ['Request a study plan', 'Запросить план подготовки'],
  guide: ['Start with the topic you find hardest. Try the question before opening the answer.', 'Начните с самой сложной темы. Попробуйте решить задачу, прежде чем открыть ответ.'],
  colors: {
    background: '#F0F5FF',
    surface: '#E2EBFA',
    text: '#172B43',
    muted: '#4B6078',
    primary: '#1F5593',
    secondary: '#263759',
    accent: '#2F5A91'
  },
  alt: ['A study space with notebooks', 'Рабочее место с тетрадями'],
  tag: ['Topic', 'Тема'],
  group: ['Practice topics', 'Темы для практики'],
  options: [['exam-1', ['Quantitative reasoning', 'Количественное мышление'], ['A group of 40 loses 25% of its members. How many remain?', 'Из группы в 40 человек ушли 25%. Сколько осталось?'], ['Quantitative reasoning', 'Количественное мышление'], ['Explore', 'Смотреть']], ['exam-2', ['Reading comprehension', 'Понимание текста'], ['The train was cancelled, so Bea took a bus. Which event explains Bea’s decision?', 'Поезд отменили, поэтому Беа поехала на автобусе. Что объясняет её решение?'], ['Reading comprehension', 'Понимание текста'], ['Explore', 'Смотреть']]]
}, {
  id: 'media-data-edition',
  image: 'data',
  category: 'media',
  name: ['Data journal', 'Журнал данных'],
  hero: ['Read the numbers behind the story', 'Посмотрите на цифры за историей'],
  intro: ['Browse original sample notes about mobility and energy, with figures and methodology stated alongside the findings.', 'Изучите заметки о транспорте и энергии с цифрами и описанием методологии.'],
  browse: ['Research notes', 'Исследования'],
  action: ['Get the research digest', 'Получать дайджест'],
  guide: ['Figures here describe synthetic examples. Each note gives the period, the unit of measurement and the method.', 'Цифры взяты из демонстрационных наборов. В каждой заметке указаны период, единица измерения и метод.'],
  colors: {
    background: '#F4F6EB',
    surface: '#E6EBDE',
    text: '#233026',
    muted: '#4D6050',
    primary: '#30523D',
    secondary: '#203F2B',
    accent: '#426047'
  },
  alt: ['View of a city junction', 'Вид на городской перекрёсток'],
  tag: ['Topic', 'Тема'],
  group: ['Research notes', 'Исследования'],
  options: [['data-1', ['The morning commute', 'Утренние поездки'], ['Sample count at one junction from 8 to 9 a.m. on weekdays. Bicycle arrivals rose from 80 in April to 104 in May.', 'Пример подсчёта велосипедистов на одном перекрёстке в будни с 8 до 9 утра. С 80 в апреле до 104 в мае.'], ['The morning commute', 'Утренние поездки'], ['Explore', 'Смотреть']], ['data-2', ['Energy at closing time', 'Энергия после закрытия'], ['A sample meter reading fell from 15 to 12 kWh per evening after the timer was reset.', 'Демонстрационный расход снизился с 15 до 12 кВт·ч за вечер после перенастройки таймера.'], ['Energy at closing time', 'Энергия после закрытия'], ['Explore', 'Смотреть']]]
}, {
  id: 'media-books-edition',
  image: 'books',
  category: 'media',
  name: ['Book review index', 'Каталог книжных рецензий'],
  hero: ['Find your next good read', 'Найдите следующую книгу'],
  intro: ['Explore a compact index of fictional review entries with themes, reading notes and suggested audiences.', 'Посмотрите каталог вымышленных книг с темами, рецензиями и рекомендациями для читателей.'],
  browse: ['Review index', 'Каталог рецензий'],
  action: ['Subscribe to reading notes', 'Подписаться на рецензии'],
  guide: ['Reviews include a short reading note and tell you which readers might enjoy the book.', 'В каждой рецензии есть краткое впечатление и подсказка, кому может понравиться книга.'],
  colors: {
    background: '#FBF0E6',
    surface: '#EFE3D4',
    text: '#382623',
    muted: '#68514B',
    primary: '#7F443F',
    secondary: '#50322F',
    accent: '#82453F'
  },
  alt: ['A reading collection', 'Подборка книг'],
  tag: ['Topic', 'Тема'],
  group: ['Review index', 'Каталог рецензий'],
  options: [['books-1', ['Low Tide Letters', 'Письма отлива'], ['A quiet fictional novel about a harbour keeper and the letters that wash ashore. For readers of character-led fiction.', 'Вымышленный роман о смотрителе гавани и письмах, которые приносит море. Для любителей историй о людях.'], ['Low Tide Letters', 'Письма отлива'], ['Explore', 'Смотреть']], ['books-2', ['A Cabinet of Ordinary Things', 'Шкаф обыкновенных вещей'], ['A fictional essay collection about everyday objects and memory. For readers who enjoy short, reflective chapters.', 'Вымышленный сборник эссе о повседневных вещах и памяти. Для любителей коротких глав для размышления.'], ['A Cabinet of Ordinary Things', 'Шкаф обыкновенных вещей'], ['Explore', 'Смотреть']]]
}, {
  id: 'portfolio-motion-edition',
  image: 'motion',
  category: 'portfolio',
  name: ['Motion design', 'Моушн-дизайн'],
  hero: ['Make the idea move', 'Оживите идею'],
  intro: ['Explore motion studies with a short breakdown of timing, transitions and deliverables.', 'Посмотрите примеры анимации с разбором ритма, переходов и форматов.'],
  browse: ['Selected motion work', 'Избранные проекты'],
  action: ['Request a project estimate', 'Запросить оценку проекта'],
  guide: ['Share the intended placement, aspect ratios and launch date so the studio can scope the work.', 'Укажите площадку, форматы и дату запуска для оценки объёма работы.'],
  colors: {
    background: '#191B29',
    surface: '#25283C',
    text: '#F6F3FF',
    muted: '#C3C5DC',
    primary: '#D1B9FA',
    secondary: '#373258',
    accent: '#E0BFEF'
  },
  alt: ['Abstract forms in a motion design study', 'Абстрактные формы в проекте моушн-дизайна'],
  tag: ['Topic', 'Тема'],
  group: ['Selected motion work', 'Избранные проекты'],
  options: [['motion-1', ['Identity in motion', 'Айдентика в движении'], ['A brand mark builds from a three-beat rhythm. Deliverables include horizontal and vertical versions.', 'Знак собирается в три такта. В комплект входят горизонтальная и вертикальная версии.'], ['Identity in motion', 'Айдентика в движении'], ['Explore', 'Смотреть']], ['motion-2', ['Product loop', 'Анимация продукта'], ['A seamless loop introduces three features without dialogue. Deliverables include loop and still frames.', 'Бесшовная анимация показывает три функции без речи. В комплект входят ролик и кадры.'], ['Product loop', 'Анимация продукта'], ['Explore', 'Смотреть']]]
}, {
  id: 'portfolio-interiors-edition',
  image: 'interiors',
  category: 'portfolio',
  name: ['Interior design', 'Дизайн интерьеров'],
  hero: ['Rooms that work the way you live', 'Комнаты, в которых удобно жить'],
  intro: ['Explore residential projects through their materials, layout and constraints.', 'Изучите жилые проекты через материалы, планировку и ограничения.'],
  browse: ['Interior projects', 'Интерьерные проекты'],
  action: ['Discuss your space', 'Обсудить ваше пространство'],
  guide: ['Bring a floor plan and a rough timeline. The design consultation starts with how you use each room.', 'Подготовьте план и примерные сроки. Обсуждение начнётся с того, как вы пользуетесь каждой комнатой.'],
  colors: {
    background: '#F3EFE7',
    surface: '#E8E0D3',
    text: '#342F2A',
    muted: '#62584C',
    primary: '#634B37',
    secondary: '#43372C',
    accent: '#6E5744'
  },
  alt: ['A carefully furnished living space', 'Меблированное жилое пространство'],
  tag: ['Topic', 'Тема'],
  group: ['Interior projects', 'Интерьерные проекты'],
  options: [['interiors-1', ['Courtyard apartment', 'Квартира с видом во двор'], ['Oak joinery separates the work nook and kitchen without blocking incoming light.', 'Дубовая мебель отделяет рабочую зону от кухни и пропускает естественный свет.'], ['Courtyard apartment', 'Квартира с видом во двор'], ['Explore', 'Смотреть']], ['interiors-2', ['Linen house', 'Дом с льняными акцентами'], ['Soft plaster and a continuous floor connect the living and dining zones.', 'Мягкая штукатурка и единый пол связывают гостиную и столовую.'], ['Linen house', 'Дом с льняными акцентами'], ['Explore', 'Смотреть']]]
}, {
  id: 'linkinbio-artist-edition',
  image: 'artist',
  category: 'linkinbio',
  name: ['Independent artist', 'Независимый художник'],
  hero: ['Prints, process and studio news', 'Принты, процесс и новости мастерской'],
  intro: ['A compact home for exhibitions, print enquiries and studio updates.', 'Короткая страница с выставками, запросами на принты и новостями мастерской.'],
  browse: ['From the studio', 'Из мастерской'],
  action: ['Contact the artist', 'Написать художнику'],
  guide: ['Use the enquiry form to ask about sizes, editions, shipping or studio visits.', 'Через форму можно уточнить размеры, тираж, доставку или договориться о визите.'],
  colors: {
    background: '#F6EDF2',
    surface: '#ECE2EC',
    text: '#342739',
    muted: '#67536B',
    primary: '#6B4878',
    secondary: '#493451',
    accent: '#784F84'
  },
  alt: ['Original artwork from the studio', 'Работа из мастерской'],
  tag: ['Topic', 'Тема'],
  group: ['From the studio', 'Из мастерской'],
  options: [['artist-1', ['Colour studies prints', 'Серия принтов «Цветовые этюды»'], ['A small edition of prints made from colour studies in the studio.', 'Небольшой тираж по цветовым этюдам из мастерской.'], ['Colour studies prints', 'Серия принтов «Цветовые этюды»'], ['Explore', 'Смотреть']], ['artist-2', ['Open studio', 'Открытая мастерская'], ['Ask about the next chance to see works in progress in person.', 'Узнайте, когда можно увидеть работы в процессе.'], ['Open studio', 'Открытая мастерская'], ['Explore', 'Смотреть']]]
}, {
  id: 'linkinbio-consultant-edition',
  image: 'consultant',
  category: 'linkinbio',
  name: ['Independent consultant', 'Независимый консультант'],
  hero: ['A direct line for your next project', 'Прямой контакт для вашего проекта'],
  intro: ['Find consulting services, speaking topics and a short route to get in touch.', 'Услуги консультанта, темы выступлений и удобный способ договориться о встрече.'],
  browse: ['Work with me', 'Варианты сотрудничества'],
  action: ['Start a conversation', 'Начать разговор'],
  guide: ['Include a question, a preferred date and what you want to have decided after the call.', 'Укажите вопрос, удобную дату и решение, к которому хотите прийти после звонка.'],
  colors: {
    background: '#EAF5F3',
    surface: '#DDECE9',
    text: '#192D2E',
    muted: '#4B6061',
    primary: '#255A5C',
    secondary: '#203F40',
    accent: '#326766'
  },
  alt: ['Portrait for a consulting profile', 'Портрет для профиля консультанта'],
  tag: ['Topic', 'Тема'],
  group: ['Work with me', 'Варианты сотрудничества'],
  options: [['consultant-1', ['Team strategy session', 'Стратегическая сессия'], ['A kickoff for teams deciding which project to pursue next.', 'Первая встреча для команд, которым нужно выбрать следующий проект.'], ['Team strategy session', 'Стратегическая сессия'], ['Explore', 'Смотреть']], ['consultant-2', ['Speaking and workshops', 'Выступления и воркшопы'], ['A short talk or facilitated workshop on choosing what to measure.', 'Короткое выступление или воркшоп о выборе показателей.'], ['Speaking and workshops', 'Выступления и воркшопы'], ['Explore', 'Смотреть']]]
}];
const sw = [['30. One quarter of 40 is 10, and subtracting 10 from 40 gives 30.', '30. Четверть от 40 равна 10. После вычитания остаётся 30.'], ['The train was cancelled. «So» introduces the consequence: Bea took a bus.', 'Поезд отменили. Слово «поэтому» вводит следствие: Беа поехала на автобусе.']];
// Геттеры: в сборке видео загружаются по требованию (build/external-photos.ts), значение читается при сборке шаблона.
const K0 = [{
  name: 'identity',
  get source() { return video_identity; }
}, {
  name: 'product',
  get source() { return video_product; }
}];
const Im = {
  data: {
    path: '/assets/journal-data.csv',
    mime: 'application/octet-stream',
    data: btoa(`series,period,unit,value
commute,April,arrivals,80
commute,May,arrivals,104
energy,before,kWh,15
energy,after,kWh,12
`)
  },
  consultant: {
    path: '/assets/contact.vcf',
    mime: 'application/octet-stream',
    data: btoa(`BEGIN:VCARD\r
VERSION:3.0\r
FN:Independent Consultant\r
EMAIL:consultant@example.com\r
END:VCARD\r
`)
  }
};
function J9(e, a) {
  const i = {
      src: `/assets/img/next-${e.image}.webp`,
      alt: a(...e.alt),
      width: 512,
      height: 512
    },
    o = e.category === 'media',
    l = e.category === 'linkinbio',
    d = o || e.image === 'waitlist',
    p = te => `/topic-${te}`,
    m = o ? '/reading' : '/topics',
    h = '/request',
    g = te => ['cta', {
      variant: te,
      props: {
        heading: a(...e.action),
        cta: link(a, e.action, h)
      }
    }],
    v = te => ['hero', {
      variant: te,
      props: {
        heading: a(...e.hero),
        subheading: a(...e.intro),
        image: {
          ...i,
          priority: true
        },
        primaryCta: link(a, e.action, h),
        secondaryCta: link(a, e.browse, m)
      }
    }],
    y = te => ['services', {
      variant: te,
      props: {
        heading: a(...e.browse),
        items: e.options.map(([oe, fe, ue]) => service(a, '', fe, ue, [['Read more', 'Подробнее'], p(oe)]))
      }
    }],
    w = te => ['about', {
      variant: te,
      props: {
        heading: a('What to expect', 'Что вас ждёт'),
        body: a(...e.guide),
        image: i
      }
    }],
    x = ['process', {
      variant: 'cards',
      props: {
        heading: a('Next steps', 'Дальнейшие шаги'),
        items: [step(a, e.browse, e.intro), step(a, e.action, e.guide)]
      }
    }],
    S = ['faq', {
      variant: e.image === 'exam' ? 'grid' : 'two-column',
      props: {
        heading: a(e.image === 'exam' ? 'Check the answers' : 'Practical details', e.image === 'exam' ? 'Проверьте ответы' : 'Практическая информация'),
        items: e.image === 'exam' ? e.options.map(([, te, oe], fe) => qa(a, [`${te[0]}: ${oe[0]}`, `${te[1]}: ${oe[1]}`], sw[fe])) : [qa(a, ['How do I start?', 'С чего начать?'], e.guide), qa(a, ['Where can I find the details?', 'Где узнать подробности?'], e.intro)]
      }
    }],
    H = ['curriculum', {
      variant: 'accordion',
      props: {
        heading: a('Four weeks of fieldwork', 'Четыре недели практики'),
        modules: [{
          title: a('Define the question', 'Сформулируйте вопрос'),
          duration: a('Week 1', 'Неделя 1'),
          lessons: a(`Research brief
Participant criteria`, `План исследования
Критерии отбора участников`)
        }, {
          title: a('Interview and observe', 'Интервью и наблюдение'),
          duration: a('Week 2', 'Неделя 2'),
          lessons: a(`Interview guide
Observation log`, `Сценарий интервью
Дневник наблюдений`)
        }, {
          title: a('Synthesize findings', 'Обобщите результаты'),
          duration: a('Week 3', 'Неделя 3'),
          lessons: a(`Sort notes
Test emerging patterns`, `Сортировка заметок
Проверка закономерностей`)
        }, {
          title: a('Present a recommendation', 'Представьте рекомендацию'),
          duration: a('Week 4', 'Неделя 4'),
          lessons: a(`Evidence map
Peer critique`, `Карта доказательств
Разбор с коллегами`)
        }]
      }
    }],
    q = ['stats', {
      variant: 'band',
      props: {
        heading: a('Changes in the sample', 'Изменения в примере'),
        items: [stat(a, '+30%', ['Bicycle arrivals', 'Прибытия велосипедистов']), stat(a, '−20%', ['Evening electricity use', 'Вечернее потребление энергии'])]
      }
    }],
    I = ['search', {
      variant: e.image === 'books' ? 'hero' : 'sidebar',
      props: {
        heading: a(...e.browse),
        collection: 'reading',
        placeholder: a('Search by title or subject', 'Поиск по заголовку или теме')
      }
    }],
    re = ['selection', {
      variant: e.image === 'preorder' ? 'single' : 'compact',
      props: {
        selectionKey: 'editions',
        heading: a(...e.browse),
        groupLabel: a(...e.group),
        attributeLabel: a(...e.tag),
        selectionTitle: a('Your selection', 'Ваш выбор'),
        action: link(a, e.action, h),
        items: e.options.map(([te, oe, fe, ue, be]) => ({
          key: te,
          title: a(...oe),
          spec: a(...fe),
          group: a(...ue),
          attribute: a(...be),
          detail: link(a, ['Details', 'Подробнее'], p(te))
        }))
      }
    }],
    ie = ['links', {
      variant: e.image === 'artist' ? 'grid' : 'stack',
      props: {
        heading: a(...e.name),
        bio: a(...e.intro),
        avatar: i,
        items: [{
          icon: 'arrow',
          ...link(a, e.browse, m)
        }, {
          icon: 'mail',
          ...link(a, e.action, h)
        }, ...(e.image === 'artist' ? [{
          icon: 'calendar',
          ...link(a, ['Open studio', 'Открытая мастерская'], p(e.options[1][0]))
        }] : []), ...(e.image === 'consultant' ? [{
          icon: 'user',
          ...link(a, ['Save demo contact', 'Сохранить демо-контакт'], Im.consultant.path)
        }] : [])]
      }
    }],
    $ = {
      preorder: [v('photo-panel'), re, y('bento'), S, g('banner')],
      waitlist: [v('centered'), x, re, g('centered'), S],
      cohort: [v('editorial'), H, w('image-right'), y('list'), g('banner')],
      exam: [v('split'), y('list'), S, x, g('banner')],
      data: [v('editorial'), q, I, y('bento'), w('editorial'), g('centered')],
      books: [v('photo-panel'), I, w('editorial'), y('list'), g('centered')],
      motion: [v('image-bg'), y('bento'), x, w('editorial'), g('banner')],
      interiors: [v('image-bg'), w('image-right'), y('cards'), g('banner'), S],
      artist: [ie, w('image-left'), y('cards'), S, g('banner')],
      consultant: [ie, x, g('centered'), y('list'), w('editorial')]
    }[e.image],
    J = [page('', e.name[0].length < 10 ? e.hero : e.name, e.intro, $), page(m.slice(1), e.browse, [`Explore ${e.options.map(([, te]) => te[0]).join(' and ')} in the ${e.name[0].toLowerCase()} catalogue.`, `Посмотрите «${e.options[0][1][1]}» и «${e.options[1][1][1]}» в разделе «${e.browse[1]}».`], [pageHero(a, null, e.browse, e.intro), ...(o ? [I, y('cards')] : [re]), ...(e.image === 'cohort' ? [H] : [])]), ...e.options.map(([te, oe, fe], ue) => page(p(te).slice(1), oe, [fe[0].length < 50 ? `${fe[0]} Read the details and explore related options.` : fe[0], fe[1].length < 50 ? `${fe[1]} Узнайте подробности и сравните варианты.` : fe[1]], [pageHero(a, null, oe, fe), ...(e.image === 'motion' ? [['about', {
      variant: 'editorial',
      props: {
        heading: a('Motion study', 'Демонстрация анимации'),
        image: i,
        video: a(`/assets/motion-${K0[ue].name}.webm`),
        body: ue === 0 ? a('Three vertical forms appear one by one against a dark background.', 'На тёмном фоне по очереди появляются три вертикальные формы.') : a('Three horizontal elements appear and disappear in reverse order.', 'Три горизонтальных элемента появляются и исчезают в обратном порядке.')
      }
    }]] : []), ...(e.image === 'exam' ? [['faq', {
      variant: 'accordion',
      props: {
        heading: a('Explanation', 'Объяснение'),
        items: [qa(a, ['Reveal answer', 'Открыть ответ'], sw[ue])]
      }
    }]] : []), ...(e.image === 'data' ? [['cta', {
      variant: 'card',
      props: {
        heading: a('Use the sample data', 'Используйте пример данных'),
        cta: link(a, ['Download CSV', 'Скачать CSV'], Im.data.path)
      }
    }]] : []), ['cta', {
      variant: 'card',
      props: {
        heading: a(...e.action),
        cta: link(a, e.action, `${h}?selection=${encodeURIComponent(oe[0])}`),
        secondaryCta: link(a, e.browse, m)
      }
    }]])), page('request', e.action, e.guide, [pageHero(a, null, e.action), ['contact', {
      variant: 'centered',
      props: {
        heading: a('Your details', 'Ваши данные'),
        intro: a(...e.guide),
        form: 'request'
      }
    }]])];
  return {
    id: e.id,
    name: e.name[0],
    noHeader: l,
    preset: e.image === 'motion' ? 'carbon' : 'paper',
    adminPreset: 'landing',
    themePatch: {
      colors: e.colors,
      fonts: {
        heading: o || e.image === 'interiors' ? 'system-serif' : 'geometric',
        body: 'humanist'
      },
      radius: l ? 'lg' : 'md',
      spacing: l ? 'compact' : 'comfortable',
      container: l ? 960 : 1200
    },
    header: {
      variant: l ? 'centered' : 'default',
      props: {
        cta: link(a, e.action, h)
      }
    },
    footer: {
      variant: 'minimal',
      props: {
        text: a('Demonstration website', 'Демонстрационный сайт')
      }
    },
    nav: [...(l ? [['/', 'Home', 'Главная']] : []), [m, ...e.browse], [h, ...e.action]],
    pages: J,
    ...(o ? {
      collections: [postsCol(a, 'reading', e.browse, e.options.map(([te, oe, fe], ue) => post(a, te, `2026-10-0${ue + 1}`, [`Index: ${oe[0]}`, `Каталог: ${oe[1]}`], [`${oe[0]} in the ${e.name[0].toLowerCase()} index. See the related topics and reading notes.`, `Материал «${oe[1]}» в разделе «${e.browse[1]}». Посмотрите похожие темы и заметки.`], ue + 1, fe)))]
    } : {}),
    forms: [formOf(a, 'request', [field.name(a), field.email(a), field.text(a, 'selection', ['Selected topic', 'Выбранная тема'], false), ...(e.image === 'preorder' ? [field.select(a, 'quantity', ['Quantity', 'Количество'], ['1', '2', '3'], true)] : []), ...(e.image === 'waitlist' ? [field.text(a, 'company', ['Company', 'Компания'], true), field.select(a, 'team_size', ['Team size', 'Размер команды'], ['1–10', '11–50', '51+'], true)] : []), ...(!d && e.image !== 'preorder' ? [field.message(a, ['What would you like us to know?', 'Что нам стоит знать?'])] : [])], e.action, ['Thanks, your details have been received.', 'Спасибо, ваши данные получены.'])]
  };
}
const EDITION_TEMPLATES = Y9.map(e => ({
  id: e.id,
  category: e.category,
  name: {
    en: e.name[0],
    ru: e.name[1]
  },
  description: {
    en: e.intro[0],
    ru: e.intro[1]
  },
  build: a => {
    const i = buildTemplate(o => J9(e, o), a);
    if (i.assets = [{
      path: `/assets/img/next-${e.image}.webp`,
      mime: 'image/webp',
      data: G9()[e.image].split(',')[1]
    }], e.image === 'motion') for (const o of K0) i.assets.push({
      path: `/assets/motion-${o.name}.webm`,
      mime: 'video/webm',
      data: o.source.split(',')[1]
    });
    return (e.image === 'data' || e.image === 'consultant') && i.assets.push(Im[e.image]), i;
  }
}));
export { EDITION_TEMPLATES };
