// Серия «industrial» каталога 2026. Перенесена из опубликованной сборки (ветка main, assets/index-BIh05mbW.js)
// скриптом scripts/port-bundle-series.mjs; помощники движка заменены функциями src/core/templates.
// Совпадение с опубликованной версией проверяет tests/catalogue-golden.test.ts.
import { buildTemplate } from '../../core/templates/build';
import { service, link, page, step, qa, pageHero, formOf, field, item } from '../../core/templates/helpers';
import { photo_welding, photo_vision, photo_conveyor, photo_ocean, photo_air, photo_road } from './photos.js';
// Функция, а не объект: в сборке фото загружаются по требованию (build/external-photos.ts), значения читаются при сборке шаблона.
const o9 = () => ({
  welding: photo_welding,
  vision: photo_vision,
  conveyor: photo_conveyor,
  ocean: photo_ocean,
  air: photo_air,
  road: photo_road
});
const V0 = e => `/assets/img/b2b-${e}.webp`;
const Oo = (L, a, i, o = false) => ({
  src: V0(a),
  alt: L(...i),
  width: 512,
  height: 512,
  priority: o
});
const Bo = {
  background: 'surface',
  paddingY: 'lg',
  columns: 3,
  align: 'left'
};
const rw = {
  background: 'secondary',
  paddingY: 'lg',
  columns: 3,
  align: 'left'
};
const Qs = ['Request a quote', 'Запросить ставку'];
const Di = ['Discuss your project', 'Обсудить проект'];
const s9 = L => {
  const a = [{
      slug: 'robotic-cells',
      title: ['Robotic cells', 'Роботизированные ячейки'],
      text: ['Plan welding and handling cells around the part, fixtures and operator workflow.', 'Проектирование ячеек сварки и перемещения с учётом детали, оснастки и работы оператора.'],
      image: 'welding',
      alt: ['Robot welding a steel chassis', 'Робот сваривает стальную раму']
    }, {
      slug: 'machine-vision',
      title: ['Machine vision', 'Машинное зрение'],
      text: ['Plan inspection around the feature to measure, lighting and how rejected parts are handled.', 'Подбор контроля с учётом измеряемого признака, освещения и отвода деталей с дефектами.'],
      image: 'vision',
      alt: ['Inspection camera above a precision part', 'Камера контроля над деталью']
    }, {
      slug: 'line-upgrades',
      title: ['Line upgrades', 'Модернизация линий'],
      text: ['Review controls and conveyor interfaces before planning a staged retrofit.', 'Анализ системы управления и интерфейсов конвейера перед поэтапной модернизацией.'],
      image: 'conveyor',
      alt: ['Industrial conveyor with a control enclosure', 'Промышленный конвейер со шкафом управления']
    }],
    i = a.map(d => service(L, '', d.title, d.text, [['View solution', 'Смотреть решение'], `/${d.slug}`], Oo(L, d.image, d.alt))),
    o = ['services', {
      variant: 'cards',
      props: {
        heading: L('Find the right system', 'Подберите решение'),
        items: i
      },
      style: Bo
    }],
    l = ['about', {
      variant: 'image-right',
      style: rw,
      props: {
        eyebrow: L('Illustrative case study', 'Демонстрационный кейс'),
        heading: L('Welding cell integration', 'Интеграция сварочной ячейки'),
        body: L('Example scope: fixture design, part handoff, operator access and acceptance criteria.', 'Пример состава работ: оснастка, передача детали, доступ оператора и критерии приёмки.'),
        image: Oo(L, 'welding', a[0].alt),
        cta: link(L, ['See the case study', 'Смотреть кейс'], '/case-studies')
      }
    }];
  return {
    id: 'b2b-ferroline-systems',
    name: 'Ferroline Systems',
    preset: 'paper',
    adminPreset: 'landing',
    themePatch: {
      colors: {
        background: '#F4F0E6',
        surface: '#FFFDF5',
        text: '#171B1E',
        muted: '#495052',
        primary: '#4D5700',
        secondary: '#171B1E',
        accent: '#536000'
      },
      fonts: {
        heading: 'geometric',
        body: 'system-sans'
      },
      radius: 'sm',
      spacing: 'compact',
      container: 1320
    },
    org: {
      email: 'info@example.com',
      phone: ''
    },
    header: {
      variant: 'default',
      props: {
        cta: link(L, Di, '/contact')
      }
    },
    footer: {
      variant: 'columns',
      props: {
        text: L('Demonstration template for industrial projects.', 'Демонстрационный шаблон для промышленных проектов.')
      }
    },
    nav: [['/solutions', 'Solutions', 'Решения'], ['/industries', 'Industries', 'Отрасли'], ['/case-studies', 'Case studies', 'Кейсы'], ['/resources', 'Resources', 'Материалы']],
    pages: [page('', ['Ferroline Systems — Industrial automation', 'Ferroline Systems — Промышленная автоматизация'], ['Industrial automation project template with robotic cells, machine vision, line upgrades and an editable engineering enquiry form.', 'Шаблон промышленной автоматизации с роботизированными ячейками, машинным зрением, модернизацией линий и формой заявки.'], [['hero', {
      variant: 'split',
      style: rw,
      attrs: {
        id: 'intro',
        className: '[&_.wb-btn:first-child]:bg-[#D8F544] [&_.wb-btn:first-child]:text-[#171B1E]',
        data: {}
      },
      props: {
        heading: L('Automation built for your line.', 'Автоматизация для вашей линии.'),
        subheading: L('Robotic cells, machine vision and staged line upgrades.', 'Роботизированные ячейки, машинное зрение и поэтапная модернизация линий.'),
        primaryCta: link(L, Di, '/contact'),
        secondaryCta: link(L, ['Explore solutions', 'Смотреть решения'], '/solutions'),
        image: Oo(L, 'welding', a[0].alt, true)
      }
    }], o, l, ['features', {
      variant: 'list',
      props: {
        heading: L('What goes into the specification', 'Что входит в техническое задание'),
        items: [item(L, 'box', ['Parts and fixtures', 'Детали и оснастка'], ['Share drawings and the part families that run on the line.', 'Приложите чертежи и перечень деталей, которые проходят по линии.']), item(L, 'cpu', ['Controls and signals', 'Управление и сигналы'], ['List the controller, interfaces and signals available on site.', 'Укажите контроллер, интерфейсы и доступные сигналы.']), item(L, 'check', ['Acceptance criteria', 'Критерии приёмки'], ['Define how to measure cycle time and product quality.', 'Опишите, как измерять время цикла и качество изделий.'])]
      },
      style: Bo
    }], ['cta', {
      variant: 'banner',
      props: {
        heading: L('Bring your line brief', 'Обсудим задачу вашей линии'),
        text: L('Start with the part, process and target cycle time.', 'Начните с детали, процесса и целевого времени цикла.'),
        cta: link(L, Di, '/contact')
      }
    }]]), page('solutions', ['Automation solutions — Ferroline Systems', 'Решения по автоматизации — Ferroline Systems'], ['Compare robotic cells, machine vision and staged line upgrades before discussing a project with an engineer.', 'Сравните роботизированные ячейки, машинное зрение и поэтапную модернизацию перед обсуждением проекта с инженером.'], [pageHero(L, null, ['Automation solutions', 'Решения по автоматизации']), o]), ...a.map(d => page(d.slug, [`${d.title[0]} — Ferroline Systems`, `${d.title[1]} — Ferroline Systems`], [`${d.text[0]} Review the inputs for a project enquiry and contact an engineer.`, `${d.text[1]} Посмотрите, какие данные нужны для первичной оценки проекта.`], [['hero', {
      variant: 'split',
      props: {
        heading: L(...d.title),
        subheading: L(...d.text),
        image: Oo(L, d.image, d.alt, true),
        primaryCta: link(L, Di, `/contact?solution=${d.slug}`)
      }
    }], ['process', {
      variant: 'numbered',
      props: {
        heading: L('What we review', 'Что оцениваем'),
        items: [step(L, ['Parts and throughput', 'Детали и производительность'], ['Provide part dimensions, material and target cycle time.', 'Укажите размеры, материал и целевое время цикла.']), step(L, ['Line interfaces', 'Интерфейсы линии'], ['List existing controls, available space and upstream equipment.', 'Перечислите действующие системы управления, доступное место и оборудование перед участком.']), step(L, ['Acceptance criteria', 'Критерии приёмки'], ['Describe how the team will verify the result on the line.', 'Опишите, как команда будет проверять результат на линии.'])]
      }
    }]])), page('industries', ['Industries — Ferroline Systems', 'Отрасли — Ferroline Systems'], ['Explore example automation tasks for metal fabrication, assembly and existing production lines.', 'Примеры задач автоматизации для металлообработки, сборки и действующих производственных линий.'], [pageHero(L, null, ['Where automation fits', 'Где применяется автоматизация']), o]), page('case-studies', ['Welding cell integration — Ferroline Systems', 'Интеграция сварочной ячейки — Ferroline Systems'], ['Read an illustrative project scope covering part fixtures, handoff, operator access and commissioning.', 'Демонстрационный пример проекта: оснастка, передача детали, доступ оператора и ввод в эксплуатацию.'], [pageHero(L, null, ['Welding cell project', 'Проект сварочной ячейки']), ['about', {
      ...l[1],
      props: {
        ...l[1]?.props,
        cta: link(L, Di, '/contact?solution=robotic-cells')
      }
    }]]), page('resources', ['Engineering project checklist — Ferroline Systems', 'Чек-лист проекта — Ferroline Systems'], ['Prepare part drawings, line layout, process requirements and the target acceptance criteria before asking for engineering input.', 'Подготовьте чертежи деталей, план линии, требования к процессу и критерии приёмки перед консультацией с инженером.'], [pageHero(L, null, ['Project brief checklist', 'Чек-лист для заявки'], ['Include drawings, the available footprint, cycle time and the line interfaces.', 'Укажите чертежи, доступное место, время цикла и интерфейсы линии.']), ['cta', {
      variant: 'centered',
      props: {
        heading: L('Ready to share your brief?', 'Готовы обсудить задачу?'),
        cta: link(L, Di, '/contact')
      }
    }]]), page('contact', ['Engineering enquiry — Ferroline Systems', 'Заявка инженеру — Ferroline Systems'], ['Describe your production line, required solution and target acceptance criteria in the engineering enquiry.', 'Опишите производственную линию, нужное решение и критерии приёмки в заявке инженеру.'], [pageHero(L, null, Di), ['contact', {
      variant: 'cards',
      props: {
        heading: L('Engineering enquiry', 'Заявка инженеру'),
        form: 'engineering'
      }
    }]])],
    forms: [formOf(L, 'engineering', [field.name(L), field.email(L), field.text(L, 'company', ['Company', 'Компания'], true), field.choice(L, 'solution', ['Solution', 'Решение'], a.map(d => [d.slug, d.title])), field.message(L, ['Describe your production line', 'Опишите вашу линию'])], ['Send project brief', 'Отправить заявку'], ['Your project brief was received.', 'Ваша заявка получена.'])]
  };
};
const l9 = L => {
  const a = [{
      id: 'Ocean',
      title: ['Ocean freight', 'Морские перевозки'],
      text: ['Container and consolidated freight between ports.', 'Контейнерные и сборные грузы между портами.'],
      photo: 'ocean',
      alt: ['Container ship alongside a port terminal', 'Контейнеровоз у портового терминала']
    }, {
      id: 'Air',
      title: ['Air freight', 'Авиаперевозки'],
      text: ['Air cargo for time-sensitive shipments.', 'Авиадоставка срочных грузов.'],
      photo: 'air',
      alt: ['Cargo aircraft on an airport apron', 'Грузовой самолёт на перроне аэропорта']
    }, {
      id: 'Road',
      title: ['Road freight', 'Автомобильные перевозки'],
      text: ['Full and shared truckloads on domestic and cross-border routes.', 'Полные и сборные автоперевозки внутри страны и через границу.'],
      photo: 'road',
      alt: ['Freight truck approaching an industrial terminal', 'Грузовик подъезжает к промышленному терминалу']
    }],
    i = ['contact', {
      variant: 'cards',
      style: Bo,
      props: {
        heading: L('Plan a shipment', 'Спланируйте отправку'),
        intro: L('Tell us where the shipment starts and ends. A freight specialist can follow up with a rate.', 'Укажите маршрут груза. Экспедитор сможет уточнить детали и подготовить ставку.'),
        form: 'quote'
      }
    }],
    o = ['services', {
      variant: 'cards',
      style: {
        ...Bo,
        background: 'background'
      },
      props: {
        heading: L('Choose how you ship', 'Выберите способ перевозки'),
        items: a.map(l => service(L, '', l.title, l.text, [Qs, `/quote?transport=${l.id}`], Oo(L, l.photo, l.alt)))
      }
    }];
  return {
    id: 'b2b-waymark-freight',
    name: 'Waymark Freight',
    preset: 'paper',
    adminPreset: 'landing',
    themePatch: {
      colors: {
        background: '#F8F5EF',
        surface: '#ECEFEB',
        text: '#102431',
        muted: '#4D5C62',
        primary: '#026B64',
        secondary: '#102431',
        accent: '#9B4128'
      },
      fonts: {
        heading: 'geometric',
        body: 'humanist'
      },
      radius: 'md',
      spacing: 'compact',
      container: 1320
    },
    org: {
      email: 'info@example.com',
      phone: ''
    },
    header: {
      variant: 'default',
      props: {
        cta: link(L, Qs, '/quote')
      }
    },
    footer: {
      variant: 'columns',
      props: {
        text: L('Demonstration template for freight forwarding.', 'Демонстрационный шаблон для экспедиторов.')
      }
    },
    nav: [['/services', 'Services', 'Услуги'], ['/trade-lanes', 'Trade lanes', 'Маршруты'], ['/tracking', 'Shipment tracking', 'Отслеживание'], ['/quote', 'Get a rate', 'Запрос ставки']],
    pages: [page('', ['Waymark Freight — Ocean, air and road freight', 'Waymark Freight — Морские, авиа- и автоперевозки'], ['Freight forwarding template with ocean, air and road services, a route-based quote request and a shipment status request.', 'Шаблон экспедитора с морскими, авиа- и автоперевозками, запросом ставки по маршруту и запросом статуса груза.'], [['hero', {
      variant: 'split',
      style: {
        ...Bo,
        background: 'background'
      },
      props: {
        heading: L('Freight with a clear next step.', 'Перевозки с понятным следующим шагом.'),
        subheading: L('Ocean, air and road freight for business.', 'Морские, авиационные и автомобильные перевозки для бизнеса.'),
        primaryCta: link(L, Qs, '/quote'),
        secondaryCta: link(L, ['Track a shipment', 'Отследить груз'], '/tracking'),
        image: Oo(L, 'ocean', a[0].alt, true)
      }
    }], i, o, ['process', {
      variant: 'timeline',
      props: {
        heading: L('From route to booking', 'От маршрута до бронирования'),
        items: [step(L, ['Send your route', 'Пришлите маршрут'], ['Include the origin, destination and transport mode.', 'Укажите пункт отправления, назначения и вид транспорта.']), step(L, ['Review the scope', 'Уточните условия'], ['Confirm cargo dimensions, pickup arrangements and delivery requirements.', 'Уточните габариты груза, условия забора и требования к доставке.']), step(L, ['Confirm the booking', 'Подтвердите бронирование'], ['Review the quoted service and arrange handover with the freight team.', 'Согласуйте предложенную услугу и передачу груза с экспедитором.'])]
      }
    }], ['faq', {
      variant: 'accordion',
      props: {
        heading: L('Before you ship', 'Перед отправкой'),
        items: [qa(L, ['What do I need for a quote?', 'Что нужно для расчёта ставки?'], ['Start with the route and transport mode. Add cargo dimensions, weight and the target delivery date if known.', 'Начните с маршрута и вида транспорта. Если известны габариты, вес и срок доставки, добавьте их.']), qa(L, ['Where do I ask about an existing shipment?', 'Где уточнить статус груза?'], ['Open Shipment tracking in the menu and submit your booking reference.', 'Откройте «Отслеживание» в меню и отправьте номер бронирования.'])]
      }
    }]]), page('services', ['Transport services — Waymark Freight', 'Транспортные услуги — Waymark Freight'], ['Compare ocean, air and road freight services and open a quote request with your transport mode already selected.', 'Сравните морские, авиа- и автоперевозки и откройте запрос ставки с выбранным видом транспорта.'], [pageHero(L, null, ['Transport services', 'Транспортные услуги']), o]), page('trade-lanes', ['Trade lane planning — Waymark Freight', 'Планирование маршрута — Waymark Freight'], ['Prepare origin, destination, cargo dimensions and delivery requirements for an international freight quote.', 'Подготовьте пункты отправления и назначения, габариты груза и требования к доставке для запроса ставки.'], [pageHero(L, null, ['Plan your trade lane', 'Спланируйте маршрут'], ['Start with the origin, destination and how the cargo needs to arrive.', 'Начните с пунктов отправления и назначения и требований к доставке.']), i]), page('quote', ['Request a freight quote — Waymark Freight', 'Запросить ставку — Waymark Freight'], ['Send the origin, destination and transport mode to request a freight rate, with optional details about your shipment.', 'Укажите пункты отправления и назначения, вид транспорта и дополнительные сведения о грузе для запроса ставки.'], [pageHero(L, null, Qs), i]), page('tracking', ['Shipment status request — Waymark Freight', 'Запрос статуса груза — Waymark Freight'], ['Send a shipment reference and ask the freight team for a status update.', 'Укажите номер отправления и запросите актуальный статус груза у экспедитора.'], [pageHero(L, null, ['Shipment tracking', 'Отслеживание груза']), ['contact', {
      variant: 'cards',
      style: Bo,
      props: {
        heading: L('Ask for a shipment update', 'Запросите статус груза'),
        intro: L('Use the booking or shipment reference so the freight team can look up your cargo.', 'Укажите номер бронирования или отправления, чтобы команда могла найти груз.'),
        form: 'tracking'
      }
    }]])],
    forms: [formOf(L, 'quote', [field.choice(L, 'transport', ['Transport mode', 'Вид транспорта'], a.map(l => [l.id, l.title]), true), field.text(L, 'origin', ['Origin', 'Пункт отправления'], true), field.text(L, 'destination', ['Destination', 'Пункт назначения'], true), field.name(L), field.email(L), field.message(L, ['Cargo details', 'Сведения о грузе'], false)], Qs, ['Your quote request was received.', 'Запрос ставки получен.']), formOf(L, 'tracking', [field.text(L, 'reference', ['Shipment reference', 'Номер отправления'], true), field.email(L)], ['Request an update', 'Запросить статус'], ['Your status request was received.', 'Запрос статуса получен.'])]
  };
};
function iw(e, a, i) {
  const o = buildTemplate(e, i);
  return o.assets = a.map(l => ({
    path: V0(l),
    mime: 'image/webp',
    data: o9()[l].split(',')[1]
  })), o;
}
const INDUSTRIAL_TEMPLATES = [{
  id: 'b2b-ferroline-systems',
  category: 'b2b',
  name: {
    en: 'B2B · Ferroline Systems',
    ru: 'B2B · Ferroline Systems'
  },
  description: {
    en: 'Industrial automation: three technical solutions, an illustrated case and an engineering enquiry.',
    ru: 'Промышленная автоматизация: три инженерных решения, иллюстрированный кейс и заявка инженеру.'
  },
  build: e => iw(s9, ['welding', 'vision', 'conveyor'], e)
}, {
  id: 'b2b-waymark-freight',
  category: 'b2b',
  name: {
    en: 'B2B · Waymark Freight',
    ru: 'B2B · Waymark Freight'
  },
  description: {
    en: 'International freight: route-based quotes, three transport modes and shipment status requests.',
    ru: 'Международная логистика: ставки по маршруту, три вида перевозок и запрос статуса груза.'
  },
  build: e => iw(l9, ['ocean', 'air', 'road'], e)
}];
export { INDUSTRIAL_TEMPLATES };
