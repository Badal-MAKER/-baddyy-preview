// Серия «booking» каталога 2026. Перенесена из опубликованной сборки (ветка main, assets/index-BIh05mbW.js)
// скриптом scripts/port-bundle-series.mjs; помощники движка заменены функциями src/core/templates.
// Совпадение с опубликованной версией проверяет tests/catalogue-golden.test.ts.
import { buildTemplate } from '../../core/templates/build';
import { service, link, page, step, qa, pageHero, formOf, field, item } from '../../core/templates/helpers';
import { photo_chef, photo_park, photo_consult, photo_clinic, photo_conference, photo_workshop } from './photos.js';
// Функция, а не объект: в сборке фото загружаются по требованию (build/external-photos.ts), значения читаются при сборке шаблона.
const j9 = () => ({
  chef: photo_chef,
  park: photo_park,
  consult: photo_consult,
  clinic: photo_clinic,
  conference: photo_conference,
  workshop: photo_workshop
});
const D9 = [{
  id: 'horeca-chefs-table',
  image: 'chef',
  category: 'horeca',
  name: ['Chef’s table', 'Стол у шефа'],
  hero: ['An evening at the chef’s counter', 'Вечер за столом у шефа'],
  intro: ['Explore the seasonal menu and choose a service to request a seat.', 'Посмотрите сезонное меню и выберите сеанс для запроса брони.'],
  alt: ['A plated tasting course at a candlelit counter', 'Дегустационное блюдо у стойки при свечах'],
  browse: ['Menu and services', 'Меню и сеансы'],
  action: ['Request a table', 'Запросить бронь'],
  group: ['Service', 'Сеанс'],
  tag: ['Menu', 'Меню'],
  guide: ['Mention dietary needs when you request a table so the restaurant can confirm what it can accommodate.', 'Сообщите об особенностях питания в заявке, чтобы ресторан подтвердил, что может предложить.'],
  colors: {
    background: '#F6EEE0',
    surface: '#EAE0CF',
    text: '#2F2019',
    muted: '#665346',
    primary: '#653F2A',
    secondary: '#2C1D16',
    accent: '#794C30'
  },
  options: [['early', ['Early tasting · 17:30', 'Ранняя дегустация · 17:30'], ['Seasonal tasting at the counter. Request a date and party size.', 'Сезонная дегустация у стойки. Укажите дату и число гостей.'], ['Early', 'Ранний'], ['Seasonal', 'Сезонное']], ['evening', ['Evening tasting · 20:00', 'Вечерняя дегустация · 20:00'], ['The full evening experience with an optional non-alcoholic pairing.', 'Вечерняя дегустация с возможностью выбрать безалкогольное сопровождение.'], ['Evening', 'Вечерний'], ['Seasonal', 'Сезонное']], ['plant', ['Plant-led tasting · 20:00', 'Растительная дегустация · 20:00'], ['An illustrative menu built around vegetables, grains and herbs.', 'Пример меню на основе овощей, злаков и трав.'], ['Evening', 'Вечерний'], ['Plant-led', 'Растительное']]]
}, {
  id: 'horeca-family-holiday-park',
  image: 'park',
  category: 'horeca',
  name: ['Family holiday park', 'Семейный парк отдыха'],
  hero: ['Stay close to the trees', 'Отдых среди деревьев'],
  intro: ['Compare cabins and plan a family getaway around your dates and group size.', 'Сравните домики и спланируйте семейный отдых с учётом дат и состава группы.'],
  alt: ['Wooden holiday cabins on a sunlit woodland path', 'Деревянные домики у солнечной лесной тропы'],
  browse: ['Cabins and activities', 'Домики и занятия'],
  action: ['Ask about a stay', 'Запросить проживание'],
  group: ['Sleeps', 'Вместимость'],
  tag: ['Setting', 'Расположение'],
  guide: ['Tell the park your preferred dates, number of adults and children and any access requirements.', 'Укажите даты, число взрослых и детей и требования к доступности.'],
  colors: {
    background: '#F6F0DE',
    surface: '#EAE5D2',
    text: '#2D3126',
    muted: '#4F5346',
    primary: '#37543A',
    secondary: '#743F29',
    accent: '#864A30'
  },
  options: [['woodland', ['Woodland cabin', 'Лесной домик'], ['Sleeps four. Kitchen, covered porch and access to the woodland trail.', 'До четырёх гостей. Кухня, крытая веранда и выход к лесной тропе.'], ['4 guests', '4 гостя'], ['Woodland', 'Лес']], ['meadow', ['Meadow lodge', 'Домик на поляне'], ['Sleeps six. Two bedrooms and a dining space for families.', 'До шести гостей. Две спальни и общая столовая.'], ['6 guests', '6 гостей'], ['Meadow', 'Поляна']], ['step-free', ['Step-free lodge', 'Домик без ступеней'], ['Sleeps four. Ask the operator to confirm access dimensions for your needs.', 'До четырёх гостей. Уточните размеры проходов у администратора.'], ['4 guests', '4 гостя'], ['Meadow', 'Поляна']]]
}, {
  id: 'medical-online-consultations',
  image: 'consult',
  category: 'medical',
  name: ['Online consultations', 'Онлайн-консультации'],
  hero: ['Find the right online appointment', 'Подберите онлайн-консультацию'],
  intro: ['Choose a consultation type and request a time through the clinic. The template explains what happens before the visit.', 'Выберите тип консультации и запросите время у клиники. Шаблон объясняет, как подготовиться к визиту.'],
  alt: ['A fictional clinician in a bright consultation room', 'Демонстрационный портрет специалиста в светлом кабинете'],
  browse: ['Consultation types', 'Виды консультаций'],
  action: ['Request an appointment', 'Запросить запись'],
  group: ['Specialty', 'Направление'],
  tag: ['Visit type', 'Тип визита'],
  guide: ['The request form only needs your contact information and scheduling preference. Share medical information in your clinic’s secure patient portal.', 'В заявке нужны только контакты и предпочтительное время. Медицинскую информацию передавайте через защищённый кабинет клиники.'],
  colors: {
    background: '#F1F7FF',
    surface: '#E4EFFB',
    text: '#182B41',
    muted: '#4B5E76',
    primary: '#245397',
    secondary: '#17365F',
    accent: '#2C5592'
  },
  options: [['primary', ['Primary care introduction', 'Первичная консультация'], ['Request a first conversation with the primary care team.', 'Запросите первую беседу со специалистом первичного звена.'], ['Primary care', 'Первичное звено'], ['First visit', 'Первичный визит']], ['primary-followup', ['Primary care follow-up', 'Повторная консультация'], ['Ask your clinic for a follow-up time.', 'Запросите у клиники время повторной консультации.'], ['Primary care', 'Первичное звено'], ['Follow-up', 'Повторный визит']], ['nutrition', ['Nutrition consultation', 'Консультация по питанию'], ['Request an introduction to the nutrition team.', 'Запросите первую беседу со специалистом по питанию.'], ['Nutrition', 'Питание'], ['First visit', 'Первичный визит']]]
}, {
  id: 'medical-vaccination-clinic',
  image: 'clinic',
  category: 'medical',
  name: ['Vaccination clinic', 'Центр вакцинации'],
  hero: ['Plan your vaccination visit', 'Спланируйте визит на вакцинацию'],
  intro: ['Find the type of visit and ask the centre to confirm a time, location and preparation instructions.', 'Выберите тип визита. Центр подтвердит время, адрес и правила подготовки.'],
  alt: ['Quiet clinic reception with green chairs', 'Спокойная приёмная центра с зелёными креслами'],
  browse: ['Visit types', 'Типы визитов'],
  action: ['Request a visit', 'Запросить визит'],
  group: ['Visit purpose', 'Цель визита'],
  tag: ['Location', 'Локация'],
  guide: ['Ask the clinic which documents to bring and use its secure channel for any personal medical information.', 'Уточните в клинике, какие документы принести. Личную медицинскую информацию передавайте по защищённому каналу.'],
  colors: {
    background: '#F2F7EF',
    surface: '#E4EFE1',
    text: '#182D22',
    muted: '#4B5D50',
    primary: '#28583F',
    secondary: '#204333',
    accent: '#37664D'
  },
  options: [['routine', ['Routine appointment', 'Плановый визит'], ['Ask the main centre for a routine appointment.', 'Запросите плановый визит в главном центре.'], ['Routine', 'Плановый'], ['Main centre', 'Главный центр']], ['travel', ['Travel consultation', 'Консультация перед поездкой'], ['Request an appointment with the travel clinic team.', 'Запросите время у команды кабинета для путешественников.'], ['Travel', 'Путешествия'], ['Main centre', 'Главный центр']], ['community', ['Community clinic visit', 'Визит в районный кабинет'], ['Ask the community clinic to confirm what services are available.', 'Уточните в районном кабинете, какие услуги доступны.'], ['Routine', 'Плановый'], ['Community clinic', 'Районный кабинет']]]
}, {
  id: 'events-industry-conference',
  image: 'conference',
  category: 'events',
  name: ['Industry conference', 'Отраслевая конференция'],
  hero: ['Find the sessions that matter to you', 'Найдите доклады по своей теме'],
  intro: ['Explore agenda tracks, session times and speaker roles before sending a registration request.', 'Изучите треки, время докладов и роли спикеров перед отправкой заявки на регистрацию.'],
  alt: ['Industry conference stage lit in violet', 'Сцена отраслевой конференции в фиолетовом свете'],
  browse: ['Programme and speakers', 'Программа и спикеры'],
  action: ['Request registration', 'Запросить регистрацию'],
  group: ['Track', 'Трек'],
  tag: ['Day', 'День'],
  guide: ['Check the day and time of your session before requesting a place. Times in this template are illustrative.', 'Проверьте день и время доклада перед регистрацией. Время в шаблоне приведено для примера.'],
  colors: {
    background: '#21182E',
    surface: '#30243F',
    text: '#F9F0FF',
    muted: '#DBCAE8',
    primary: '#CFB0FC',
    secondary: '#22162F',
    accent: '#E1BCFC'
  },
  options: [['opening', ['Opening talk · 09:30', 'Открытие · 09:30'], ['A product lead introduces the day’s challenges and the format of the sessions.', 'Руководитель продукта рассказывает о задачах дня и формате сессий.'], ['Product', 'Продукт'], ['Day 1', 'День 1']], ['systems', ['Design systems · 11:00', 'Дизайн-системы · 11:00'], ['A design systems lead presents a practical component review.', 'Руководитель дизайн-системы показывает практический разбор компонентов.'], ['Design', 'Дизайн'], ['Day 1', 'День 1']], ['research', ['Product research · 14:15', 'Исследования продукта · 14:15'], ['A research lead shares an example of testing priorities with customers.', 'Руководитель исследований показывает пример проверки приоритетов с клиентами.'], ['Product', 'Продукт'], ['Day 2', 'День 2']]]
}, {
  id: 'events-workshop-series',
  image: 'workshop',
  category: 'events',
  name: ['Workshop series', 'Серия мастер-классов'],
  hero: ['Make something, one workshop at a time', 'Создавайте новое на каждом занятии'],
  intro: ['Choose a session by date and level, review the materials, then ask for a place.', 'Выберите занятие по дате и уровню, проверьте описание материалов и запросите место.'],
  alt: ['Sunlit workshop tables with clay and tools', 'Солнечная мастерская со столами, глиной и инструментами'],
  browse: ['Sessions and dates', 'Занятия и даты'],
  action: ['Request a place', 'Запросить место'],
  group: ['Level', 'Уровень'],
  tag: ['Day', 'День'],
  guide: ['Each session entry lists the level and materials. Ask the organiser to confirm the place before travelling.', 'В карточке занятия указан уровень и материалы. Перед поездкой дождитесь подтверждения от организатора.'],
  colors: {
    background: '#F8F1E8',
    surface: '#EFE2D5',
    text: '#33231B',
    muted: '#6A5041',
    primary: '#7F432C',
    secondary: '#553024',
    accent: '#854930'
  },
  options: [['basics', ['Clay basics · Saturday', 'Основы работы с глиной · суббота'], ['Beginner session. The studio provides clay and simple tools.', 'Для начинающих. Студия предоставляет глину и базовые инструменты.'], ['Beginner', 'Начальный'], ['Saturday', 'Суббота']], ['texture', ['Texture lab · Sunday', 'Фактуры · воскресенье'], ['Beginner session. Bring any texture samples you want to try.', 'Для начинающих. Можно принести образцы фактур, которые хочется попробовать.'], ['Beginner', 'Начальный'], ['Sunday', 'Воскресенье']], ['forms', ['Form study · Saturday', 'Форма · суббота'], ['Intermediate session. Bring a sketch or a reference object.', 'Для продолжающих. Принесите эскиз или предмет для ориентира.'], ['Intermediate', 'Средний'], ['Saturday', 'Суббота']]]
}];
function q9(e, a) {
  const o = {
      src: `/assets/img/booking-${e.image}.webp`,
      alt: a(...e.alt),
      width: 512,
      height: 512
    },
    l = ['about', {
      variant: e.image === 'chef' ? 'image-right' : 'image-left',
      props: {
        heading: a('Before your visit', 'Перед визитом'),
        body: a(...e.guide),
        image: o
      }
    }],
    d = ['selection', {
      variant: e.image === 'clinic' || e.image === 'workshop' ? 'compact' : 'single',
      props: {
        selectionKey: 'booking',
        heading: a(...e.browse),
        groupLabel: a(...e.group),
        attributeLabel: a(...e.tag),
        pickLabel: a('Select', 'Выбрать'),
        selectionTitle: a('Your selection', 'Ваш выбор'),
        action: link(a, e.action, '/request'),
        items: e.options.map(([x, S, H, q, I]) => ({
          key: x,
          title: a(...S),
          spec: a(...H),
          group: a(...q),
          attribute: a(...I),
          detail: link(a, ['Details', 'Подробнее'], `/option-${x}`)
        }))
      },
      style: {
        background: 'surface',
        paddingY: 'lg',
        columns: 1,
        align: 'left'
      }
    }],
    p = ['hero', {
      variant: e.image === 'chef' || e.image === 'conference' ? 'image-bg' : e.image === 'park' ? 'photo-panel' : 'split',
      props: {
        heading: a(...e.hero),
        subheading: a(...e.intro),
        image: {
          ...o,
          priority: true
        },
        primaryCta: link(a, e.browse, '/options'),
        secondaryCta: link(a, e.action, '/request')
      }
    }],
    m = ['process', {
      variant: e.image === 'conference' ? 'timeline' : 'numbered',
      props: {
        heading: a('How your request works', 'Как проходит запись'),
        items: [step(a, ['Choose an option', 'Выберите вариант'], ['Read the details and select what fits.', 'Прочитайте описание и выберите подходящий вариант.']), step(a, ['Send a request', 'Отправьте заявку'], ['Give your contact details and preferred timing.', 'Укажите контакты и предпочтительное время.']), step(a, ['Wait for confirmation', 'Дождитесь подтверждения'], ['The organiser confirms availability and next steps.', 'Организатор подтвердит наличие мест и дальнейшие действия.'])]
      }
    }],
    h = ['faq', {
      variant: 'accordion',
      props: {
        heading: a('Common questions', 'Частые вопросы'),
        items: [qa(a, ['Is my request a confirmed reservation?', 'Заявка подтверждает бронь?'], ['Wait for the organiser to confirm your time and availability.', 'Дождитесь, пока организатор подтвердит время и наличие мест.']), qa(a, ['Can I change the date later?', 'Можно поменять дату позже?'], ['Reply to the contact address supplied by the organiser.', 'Напишите организатору по адресу, который он укажет.'])]
      }
    }],
    g = ['features', {
      variant: 'bento',
      props: {
        heading: a('What to know', 'Что важно знать'),
        items: [item(a, 'calendar', ['Timing', 'Время'], ['Check the details for the selected option.', 'Проверьте время и детали выбранного варианта.']), item(a, 'check', ['Preparation', 'Подготовка'], e.guide)]
      }
    }],
    v = ['services', {
      variant: 'cards',
      props: {
        heading: a(...e.browse),
        items: e.options.map(([x, S, H]) => service(a, '', S, H, [['Details', 'Подробнее'], `/option-${x}`]))
      },
      style: {
        background: 'surface',
        paddingY: 'lg',
        columns: 3,
        align: 'left'
      }
    }],
    y = ['cta', {
      variant: 'card',
      props: {
        heading: a(...e.action),
        cta: link(a, e.action, '/request')
      }
    }],
    w = {
      chef: [p, l, d, h, y],
      park: [p, d, g, m, v],
      consult: [p, v, m, g, y],
      clinic: [p, d, l, h, g],
      conference: [p, d, g, m, y],
      workshop: [p, v, h, d, l]
    }[e.image];
  return {
    id: e.id,
    name: e.name[0],
    preset: e.image === 'conference' ? 'carbon' : 'paper',
    adminPreset: 'landing',
    themePatch: {
      colors: e.colors,
      fonts: {
        heading: e.image === 'chef' ? 'system-serif' : 'geometric',
        body: 'humanist'
      },
      radius: 'md',
      spacing: 'compact',
      container: 1280
    },
    org: {
      phone: ''
    },
    header: {
      props: {
        cta: link(a, e.action, '/request')
      }
    },
    footer: {
      variant: 'columns',
      props: {
        text: a('Demonstration template. Times, venues and services are illustrative.', 'Демонстрационный шаблон. Время, места и услуги приведены для примера.')
      }
    },
    nav: [['/options', ...e.browse], ['/guide', 'Practical information', 'Информация'], ['/request', 'Request', 'Заявка']],
    pages: [page('', e.name, e.intro, w), page('options', e.browse, [`Browse ${e.browse[0].toLowerCase()}, filter the available examples and choose one before sending a request.`, `Посмотрите раздел «${e.browse[1]}», примените фильтры и выберите подходящий вариант перед отправкой заявки.`], [pageHero(a, null, e.browse), d]), page('guide', ['Practical information', 'Практическая информация'], e.guide, [pageHero(a, null, ['Plan your visit', 'Спланируйте визит']), l, h]), ...e.options.map(([x, S, H]) => page(`option-${x}`, S, [`${H[0]} Ask the organiser to confirm details before booking.`, `${H[1]} До бронирования уточните детали у организатора.`], [pageHero(a, null, S, H), ['cta', {
      variant: 'card',
      props: {
        heading: a(...e.action),
        cta: link(a, e.action, `/request?selection=${encodeURIComponent(S[0])}`),
        secondaryCta: link(a, e.browse, '/options')
      }
    }]])), page('request', e.action, ['Send your selected option, contact details and scheduling preference so the organiser can confirm availability.', 'Отправьте выбранный вариант, контакты и предпочтительное время, чтобы организатор уточнил доступность.'], [pageHero(a, null, e.action), ['contact', {
      variant: 'cards',
      props: {
        heading: a('Your request', 'Ваша заявка'),
        intro: a(...e.guide),
        form: 'request'
      }
    }]])],
    forms: [formOf(a, 'request', [field.text(a, 'selection', ['Selected option', 'Выбранный вариант'], true), field.name(a), field.email(a), {
      name: 'date',
      type: 'date',
      label: a('Preferred date', 'Предпочтительная дата'),
      required: e.image === 'chef',
      maxLength: 10
    }, ...(e.image === 'chef' || e.image === 'park' ? [field.select(a, 'guests', ['Guests', 'Гости'], ['1', '2', '3', '4', '5', '6'], true)] : []), ...(e.image === 'park' ? [{
      name: 'departure',
      type: 'date',
      label: a('Departure date', 'Дата выезда'),
      required: false,
      maxLength: 10
    }] : [])], ['Send request', 'Отправить заявку'], ['Your request was received. Await confirmation from the organiser.', 'Заявка получена. Дождитесь подтверждения организатора.'])]
  };
}
const BOOKING_TEMPLATES = D9.map(e => ({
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
    const i = buildTemplate(o => q9(e, o), a);
    return i.assets = [{
      path: `/assets/img/booking-${e.image}.webp`,
      mime: 'image/webp',
      data: j9()[e.image].split(',')[1]
    }], i;
  }
}));
export { BOOKING_TEMPLATES };
