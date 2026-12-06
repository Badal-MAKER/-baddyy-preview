// Серия «studio» каталога 2026. Перенесена из опубликованной сборки (ветка main, assets/index-BIh05mbW.js)
// скриптом scripts/port-bundle-series.mjs; помощники движка заменены функциями src/core/templates.
// Совпадение с опубликованной версией проверяет tests/catalogue-golden.test.ts.
import { buildTemplate } from '../../core/templates/build';
import { link, page, step, qa, pageHero, formOf, field, item } from '../../core/templates/helpers';
import { photo_releases, photo_review, photo_product, photo_research } from './photos.js';
// Функция, а не объект: в сборке фото загружаются по требованию (build/external-photos.ts), значения читаются при сборке шаблона.
const w9 = () => ({
  releases: photo_releases,
  review: photo_review,
  product: photo_product,
  research: photo_research
});
const G0 = e => `/assets/img/studio-${e}.webp`;
const ow = ['Send a request', 'Отправить заявку'];
const A9 = ['View details', 'Подробнее'];
const k9 = {
  background: 'surface',
  paddingY: 'lg',
  columns: 3,
  align: 'left'
};
const x9 = [{
  id: 'saas-release-desk',
  key: 'releases',
  category: 'saas',
  name: ['Release Desk', 'Управление релизами'],
  headline: ['Plan, ship and track releases', 'Планируйте и отслеживайте релизы'],
  description: ['Follow release changes from planning to deployment. Explore example versions and the work that goes into shipping them.', 'Следите за изменениями от планирования до выпуска. Посмотрите примеры версий и этапы, которые проходит команда.'],
  alt: ['Illustrative release timeline on a dark display', 'Демонстрационная хронология релизов на тёмном экране'],
  primary: ['Request a demo', 'Запросить демо'],
  browse: ['Release notes', 'Релизы'],
  group: ['Release status', 'Статус релиза'],
  tag: ['Environment', 'Среда'],
  heading: ['Find a release', 'Найдите релиз'],
  selection: ['Selected release', 'Выбранный релиз'],
  colors: {
    background: '#19172C',
    surface: '#252241',
    text: '#F4F1FF',
    muted: '#C0B9D8',
    primary: '#C3A9FF',
    secondary: '#131223',
    accent: '#D3BEFF'
  },
  method: ['Release workflow', 'Как проходит выпуск'],
  guidance: ['Record what changed, where it was verified and what the team should check after rollout.', 'Укажите, что изменилось, где это проверили и что команда должна проверить после выпуска.'],
  entries: [{
    id: 'v24',
    title: ['Version 2.4.0', 'Версия 2.4.0'],
    description: ['Improved checkout layout and clearer order summaries. Demo release notes.', 'Улучшены оформление заказа и сводка по покупкам. Демонстрационный выпуск.'],
    group: ['Ready', 'Готов'],
    tag: ['Staging', 'Тестовая среда']
  }, {
    id: 'v23',
    title: ['Version 2.3.2', 'Версия 2.3.2'],
    description: ['Keyboard focus and reporting improvements are waiting for review.', 'Изменения фокуса клавиатуры и отчётов ждут проверки.'],
    group: ['In review', 'На проверке'],
    tag: ['Staging', 'Тестовая среда']
  }, {
    id: 'v22',
    title: ['Version 2.2.1', 'Версия 2.2.1'],
    description: ['Published queue improvements and clearer empty states in the demo environment.', 'В демонстрационной среде выпущены улучшения очереди и пустых состояний.'],
    group: ['Deployed', 'Выпущен'],
    tag: ['Production', 'Рабочая среда']
  }]
}, {
  id: 'saas-review-room',
  key: 'review',
  category: 'saas',
  name: ['Review Room', 'Согласование дизайна'],
  headline: ['Share, review and approve designs', 'Обсуждайте и согласовывайте дизайн'],
  description: ['Explore sample design revisions, compare the feedback for each and send a review decision with a comment.', 'Посмотрите версии макета, сравните комментарии к ним и отправьте решение с пояснением.'],
  alt: ['Lilac studio concept with a sculptural chair', 'Лиловый студийный макет с креслом'],
  primary: ['Send review feedback', 'Отправить отзыв о макете'],
  browse: ['Design revisions', 'Версии дизайна'],
  group: ['Review stage', 'Этап'],
  tag: ['Deliverable', 'Материал'],
  heading: ['Choose a revision to review', 'Выберите версию для проверки'],
  selection: ['Revision under review', 'Проверяемая версия'],
  colors: {
    background: '#F4EEFC',
    surface: '#EAE0F6',
    text: '#251C37',
    muted: '#584A69',
    primary: '#583380',
    secondary: '#36244F',
    accent: '#67458E'
  },
  method: ['How to review a revision', 'Как проверить версию'],
  guidance: ['Choose the correct revision, describe what you checked and give one clear action for the next round.', 'Выберите нужную версию, опишите проверку и сформулируйте одно понятное действие на следующий раунд.'],
  entries: [{
    id: 'hero-v3',
    title: ['Home concept · v3', 'Главная · версия 3'],
    description: ['Sample feedback: headline contrast improved. Check the mobile layout before approving.', 'Пример комментария: контраст заголовка улучшен. Проверьте мобильную версию перед согласованием.'],
    group: ['In review', 'На проверке'],
    tag: ['Website', 'Сайт']
  }, {
    id: 'hero-v2',
    title: ['Home concept · v2', 'Главная · версия 2'],
    description: ['Sample feedback: the primary action needed stronger emphasis on small screens.', 'Пример комментария: основную кнопку нужно было выделить на маленьком экране.'],
    group: ['Archived', 'В архиве'],
    tag: ['Website', 'Сайт']
  }, {
    id: 'campaign-v1',
    title: ['Campaign concept · v1', 'Кампания · версия 1'],
    description: ['Sample feedback: check how the headline and image adapt to portrait placement.', 'Пример комментария: проверьте заголовок и фото в вертикальном формате.'],
    group: ['In review', 'На проверке'],
    tag: ['Campaign', 'Кампания']
  }]
}, {
  id: 'agency-product-design-studio',
  key: 'product',
  category: 'agency',
  name: ['Product design studio', 'Студия продуктового дизайна'],
  headline: ['Design the next version of your product', 'Спроектируйте следующую версию продукта'],
  description: ['See how a design team can turn an unclear concept into a consistent product experience, then share a brief for your own project.', 'Посмотрите, как команда превращает неясную концепцию в последовательный продукт, и отправьте бриф по своей задаче.'],
  alt: ['Two original concept packages with contrasting white and blue finishes', 'Две демонстрационные упаковки в белом и синем цветах'],
  primary: ['Start a project brief', 'Заполнить бриф'],
  browse: ['Product design cases', 'Кейсы продуктового дизайна'],
  group: ['Project type', 'Тип проекта'],
  tag: ['Scope', 'Масштаб'],
  heading: ['Explore the work', 'Посмотрите работы'],
  selection: ['Project reference', 'Кейс для ориентира'],
  colors: {
    background: '#F7F7FB',
    surface: '#E9ECF9',
    text: '#171A37',
    muted: '#4C5169',
    primary: '#283DA4',
    secondary: '#172355',
    accent: '#344FC1'
  },
  method: ['From problem to prototype', 'От задачи до прототипа'],
  guidance: ['Bring the current experience and name the action you want customers to complete more easily.', 'Покажите текущий продукт и назовите действие, которое пользователям должно стать проще выполнить.'],
  entries: [{
    id: 'packaging',
    title: ['Packaging system', 'Система упаковки'],
    description: ['Before: variants blend together. After: a clearer hierarchy and a consistent finish. Illustrative concept.', 'До: варианты трудно различить. После: ясная иерархия и единая система оформления. Демонстрационный кейс.'],
    group: ['Physical product', 'Физический продукт'],
    tag: ['Redesign', 'Редизайн']
  }, {
    id: 'onboarding',
    title: ['Product onboarding', 'Знакомство с продуктом'],
    description: ['Before: too many decisions at once. After: one first task with contextual guidance.', 'До: слишком много решений сразу. После: одна первая задача с подсказками по ходу.'],
    group: ['Digital product', 'Цифровой продукт'],
    tag: ['Redesign', 'Редизайн']
  }, {
    id: 'dashboard',
    title: ['Operations dashboard', 'Панель операций'],
    description: ['A prototype organised around status, exceptions and the next action for each team member.', 'Прототип, построенный вокруг статуса, отклонений и следующего действия для каждого участника.'],
    group: ['Digital product', 'Цифровой продукт'],
    tag: ['New product', 'Новый продукт']
  }]
}, {
  id: 'agency-field-research-studio',
  key: 'research',
  category: 'agency',
  name: ['Field research studio', 'Исследовательская студия'],
  headline: ['Find out what people actually do', 'Узнайте, как люди действуют на самом деле'],
  description: ['Browse illustrative fieldwork by sector and method. Open the research question, sample observations and the decision the work is meant to support.', 'Посмотрите примеры полевых исследований по отраслям и методам. В кейсе видны вопрос, примеры наблюдений и решение, которое исследование помогает принять.'],
  alt: ['A fieldwork notebook and papers on a walnut desk', 'Полевой блокнот и бумаги на ореховом столе'],
  primary: ['Discuss your research brief', 'Обсудить исследование'],
  browse: ['Fieldwork cases', 'Кейсы исследований'],
  group: ['Sector', 'Отрасль'],
  tag: ['Method', 'Метод'],
  heading: ['Search by sector and method', 'Подберите кейсы по отрасли и методу'],
  selection: ['Related fieldwork', 'Подходящий кейс'],
  colors: {
    background: '#F5F0E6',
    surface: '#EBE2D2',
    text: '#312720',
    muted: '#625348',
    primary: '#513728',
    secondary: '#30261E',
    accent: '#735339'
  },
  method: ['Frame a useful research question', 'Сформулируйте вопрос исследования'],
  guidance: ['Describe the decision your team needs to make and what it cannot learn from existing data.', 'Опишите решение, которое предстоит принять, и какой информации пока не хватает.'],
  entries: [{
    id: 'retail',
    title: ['Retail routines', 'Поведение покупателей'],
    description: ['Observe where shoppers pause and what they check when comparing products. Illustrative case.', 'Наблюдение за тем, где покупатели останавливаются и что проверяют при сравнении товаров. Демонстрационный кейс.'],
    group: ['Retail', 'Розница'],
    tag: ['Observation', 'Наблюдение']
  }, {
    id: 'hotel',
    title: ['Guest arrival', 'Заезд гостей'],
    description: ['Interview guests about check-in expectations and the information they need before arrival.', 'Интервью с гостями об ожиданиях от заселения и информации, которая нужна до заезда.'],
    group: ['Hospitality', 'Гостеприимство'],
    tag: ['Interviews', 'Интервью']
  }, {
    id: 'service',
    title: ['In-store assistance', 'Помощь в магазине'],
    description: ['Talk to floor staff about frequent questions and workarounds during busy periods.', 'Беседы с сотрудниками зала о частых вопросах и обходных решениях в часы пик.'],
    group: ['Retail', 'Розница'],
    tag: ['Interviews', 'Интервью']
  }]
}];
function S9(e, a) {
  const i = {
      src: G0(e.key),
      alt: a(...e.alt),
      width: 512,
      height: 512
    },
    o = ['selection', {
      variant: e.key === 'research' ? 'compact' : 'single',
      style: k9,
      props: {
        selectionKey: 'library',
        heading: a(...e.heading),
        groupLabel: a(...e.group),
        attributeLabel: a(...e.tag),
        pickLabel: a('Select', 'Выбрать'),
        selectionTitle: a(...e.selection),
        action: link(a, e.primary, '/request'),
        items: e.entries.map(y => ({
          key: y.id,
          title: a(...y.title),
          spec: a(...y.description),
          group: a(...y.group),
          attribute: a(...y.tag),
          detail: link(a, A9, `/detail-${y.id}`)
        }))
      }
    }],
    l = ['hero', {
      variant: e.key === 'research' ? 'editorial' : e.key === 'review' ? 'photo-panel' : 'split',
      props: {
        heading: a(...e.headline),
        subheading: a(...e.description),
        image: {
          ...i,
          priority: true
        },
        primaryCta: link(a, e.primary, '/request'),
        secondaryCta: link(a, e.browse, '/library')
      }
    }],
    d = ['process', {
      variant: e.key === 'releases' ? 'timeline' : 'numbered',
      props: {
        heading: a(...e.method),
        items: [step(a, ['Select a reference', 'Выберите пример'], ['Use the library to see the available options and open the relevant details.', 'Найдите подходящий пример в каталоге и откройте подробности.']), step(a, ['Add context', 'Добавьте контекст'], e.guidance), step(a, ['Send your request', 'Отправьте заявку'], ['Include an email for a reply.', 'Оставьте электронную почту для ответа.'])]
      }
    }],
    p = ['features', {
      variant: e.key === 'research' ? 'list' : 'bento',
      props: {
        heading: a('Prepare the context', 'Подготовьте контекст'),
        items: [item(a, 'check', ['What should change?', 'Что должно измениться?'], e.guidance), item(a, 'box', ['What is available?', 'Что уже есть?'], ['List the existing material and your deadline.', 'Перечислите имеющиеся материалы и укажите срок.'])]
      }
    }],
    m = ['about', {
      variant: 'image-left',
      props: {
        heading: a(...e.method),
        body: a(...e.guidance),
        image: i,
        cta: link(a, ['See the process', 'Смотреть этапы'], '/process')
      }
    }],
    h = ['faq', {
      variant: 'accordion',
      props: {
        heading: a('Questions before you start', 'Вопросы перед началом'),
        items: [qa(a, ['Can I use an example in my request?', 'Можно сослаться на пример в заявке?'], ['Yes. Select it in the library and open the request form.', 'Да. Выберите пример в каталоге и перейдите к заявке.']), qa(a, ['Will I see real activity in the template?', 'В шаблоне отображаются реальные данные?'], ['The records are illustrative. Replace them with your own material in the editor.', 'Записи демонстрационные. Замените их своими материалами в редакторе.'])]
      }
    }],
    g = ['cta', {
      variant: 'card',
      props: {
        heading: a(...e.primary),
        cta: link(a, ow, '/request')
      }
    }],
    v = e.key === 'releases' ? [l, d, o, p, g] : e.key === 'review' ? [l, m, o, h, g] : e.key === 'product' ? [l, m, p, o, g] : [l, o, h, p, d];
  return {
    id: e.id,
    name: e.name[0],
    preset: e.key === 'releases' ? 'carbon' : 'paper',
    adminPreset: 'landing',
    themePatch: {
      colors: e.colors,
      fonts: {
        heading: e.key === 'research' ? 'system-serif' : 'geometric',
        body: 'humanist'
      },
      spacing: 'compact',
      radius: 'md',
      container: 1320
    },
    org: {
      phone: ''
    },
    header: {
      props: {
        cta: link(a, e.primary, '/request')
      }
    },
    footer: {
      variant: 'columns',
      props: {
        text: a('Demonstration template. Replace example content with your own information.', 'Демонстрационный шаблон. Замените примеры своими материалами.')
      }
    },
    nav: [['/library', ...e.browse], ['/process', ...e.method], ['/request', 'Request', 'Заявка']],
    pages: [page('', e.name, e.description, v), page('library', e.browse, [`Explore ${e.browse[0].toLowerCase()} by ${e.group[0].toLowerCase()} and ${e.tag[0].toLowerCase()}, then open the details.`, `Изучите раздел «${e.browse[1]}», примените фильтры и откройте подробности выбранной записи.`], [pageHero(a, null, e.browse), o]), page('process', e.method, [`${e.guidance[0]} Use the step-by-step guide to prepare for a request.`, `${e.guidance[1]} Воспользуйтесь пошаговой инструкцией для подготовки заявки.`], [pageHero(a, null, e.method), d, h]), ...e.entries.map(y => page(`detail-${y.id}`, y.title, [`${y.description[0]} Open the request form from this example.`, `${y.description[1]} Перейдите к заявке из этой записи.`], [pageHero(a, null, y.title, y.description), ['cta', {
      variant: 'banner',
      props: {
        heading: a(...e.primary),
        cta: link(a, ow, `/request?selection=${encodeURIComponent(y.title[0])}`),
        secondaryCta: link(a, e.browse, '/library')
      }
    }]])), page('request', e.primary, ['Send your selected reference, context and contact information for a follow-up.', 'Отправьте выбранный пример, контекст задачи и контактные данные для ответа.'], [pageHero(a, null, e.primary), ['contact', {
      variant: 'cards',
      props: {
        heading: a('Your request', 'Ваша заявка'),
        form: 'request'
      }
    }]])],
    forms: [formOf(a, 'request', [field.text(a, 'selection', e.selection), field.name(a), field.email(a), ...(e.key === 'review' ? [field.choice(a, 'decision', ['Decision', 'Решение'], [['Approve', ['Approve', 'Согласовано']], ['Changes requested', ['Changes requested', 'Нужны правки']]], true)] : []), field.message(a, e.key === 'review' ? ['Review comments', 'Комментарии к макету'] : ['Project context', 'Контекст задачи'], true)], ['Send request', 'Отправить заявку'], ['Your request was received.', 'Ваша заявка получена.'])]
  };
}
const STUDIO_TEMPLATES = x9.map(e => ({
  id: e.id,
  category: e.category,
  name: {
    en: e.name[0],
    ru: e.name[1]
  },
  description: {
    en: e.description[0],
    ru: e.description[1]
  },
  build: a => {
    const i = buildTemplate(o => S9(e, o), a);
    return i.assets = [{
      path: G0(e.key),
      mime: 'image/webp',
      data: w9()[e.key].split(',')[1]
    }], i;
  }
}));
export { STUDIO_TEMPLATES };
