// Серия «market» каталога 2026. Перенесена из опубликованной сборки (ветка main, assets/index-BIh05mbW.js)
// скриптом scripts/port-bundle-series.mjs; помощники движка заменены функциями src/core/templates.
// Совпадение с опубликованной версией проверяет tests/catalogue-golden.test.ts.
import { buildTemplate } from '../../core/templates/build';
import { link, page, step, qa, pageHero, formOf, field, item } from '../../core/templates/helpers';
import { photo_frames, photo_gear, photo_homes, photo_storage } from './photos.js';
// Функция, а не объект: в сборке фото загружаются по требованию (build/external-photos.ts), значения читаются при сборке шаблона.
const m9 = () => ({
  frames: photo_frames,
  gear: photo_gear,
  homes: photo_homes,
  storage: photo_storage
});
const f9 = [{
  id: 'shop-optical-frames',
  category: 'ecommerce',
  name: ['Optical frames', 'Магазин оправ'],
  headline: ['Find a frame that fits.', 'Найдите оправу, которая вам подходит.'],
  intro: ['Compare shape, frame width and finish before requesting your selection.', 'Сравните форму, ширину и цвет оправы перед отправкой заявки.'],
  photo: 'frames',
  alt: ['Tortoiseshell glasses on pale limestone', 'Черепаховая оправа на светлом камне'],
  colors: {
    background: '#FAF5EC',
    surface: '#F1E8DA',
    text: '#29201A',
    muted: '#604F44',
    primary: '#523729',
    secondary: '#29201A',
    accent: '#795127'
  },
  catalogue: ['Explore the frames', 'Смотреть оправы'],
  group: ['Shape', 'Форма'],
  attribute: ['Frame width', 'Ширина оправы'],
  pick: ['Add to cart', 'В корзину'],
  shortlist: ['Your cart', 'Ваша корзина'],
  action: ['Request the selected frames', 'Запросить выбранные оправы'],
  details: ['Use a frame you already wear as a reference. The numbers on the temple usually describe lens width, bridge and arm length.', 'Сравните с оправой, которую уже носите. На дужке обычно указаны ширина линзы, ширина переносицы и длина дужки.'],
  editorial: true,
  offers: [{
    key: 'round',
    title: ['Round tortoiseshell', 'Круглая черепаховая'],
    spec: ['Narrow · 126 mm · acetate · €95 demo price', 'Узкая · 126 мм · ацетат · 95 € демо'],
    group: ['Round', 'Круглая'],
    attribute: ['Narrow', 'Узкая']
  }, {
    key: 'square',
    title: ['Square graphite', 'Квадратная графитовая'],
    spec: ['Medium · 134 mm · acetate · €110 demo price', 'Средняя · 134 мм · ацетат · 110 € демо'],
    group: ['Square', 'Квадратная'],
    attribute: ['Medium', 'Средняя']
  }, {
    key: 'round-bronze',
    title: ['Round brushed bronze', 'Круглая бронзовая'],
    spec: ['Medium · 132 mm · metal · €120 demo price', 'Средняя · 132 мм · металл · 120 € демо'],
    group: ['Round', 'Круглая'],
    attribute: ['Medium', 'Средняя']
  }, {
    key: 'cat-eye',
    title: ['Matte cat-eye', 'Матовая «кошачий глаз»'],
    spec: ['Wide · 140 mm · acetate · €115 demo price', 'Широкая · 140 мм · ацетат · 115 € демо'],
    group: ['Cat-eye', 'Кошачий глаз'],
    attribute: ['Wide', 'Широкая']
  }]
}, {
  id: 'shop-outdoor-resale',
  category: 'ecommerce',
  name: ['Outdoor gear resale', 'Снаряжение с пробегом'],
  headline: ['Good gear for another trail.', 'Снаряжение для нового маршрута.'],
  intro: ['Browse inspected outdoor gear by type and condition, then ask about the exact item.', 'Подберите проверенное снаряжение по типу и состоянию и уточните наличие конкретного экземпляра.'],
  photo: 'gear',
  alt: ['Olive outdoor backpack on a forest trail', 'Оливковый рюкзак на лесной тропе'],
  colors: {
    background: '#F1F3E9',
    surface: '#E4EADB',
    text: '#17251B',
    muted: '#465748',
    primary: '#315032',
    secondary: '#182B20',
    accent: '#496B26'
  },
  catalogue: ['Browse used gear', 'Смотреть снаряжение'],
  group: ['Equipment', 'Тип снаряжения'],
  attribute: ['Condition', 'Состояние'],
  pick: ['Select item', 'Выбрать экземпляр'],
  shortlist: ['Selected item', 'Выбранный экземпляр'],
  action: ['Ask about this item', 'Уточнить наличие'],
  details: ['Condition labels are illustrative. Photograph wear, list any repaired areas and describe what is included before listing an actual item.', 'Оценки состояния демонстрационные. Перед продажей сфотографируйте следы износа, укажите ремонты и комплектацию.'],
  single: true,
  offers: [{
    key: 'pack-32',
    title: ['Trail pack 32 L', 'Походный рюкзак 32 л'],
    spec: ['Good · scuffs on base · €65 demo price', 'Хорошее · потёртости на дне · 65 € демо'],
    group: ['Packs', 'Рюкзаки'],
    attribute: ['Good', 'Хорошее']
  }, {
    key: 'pack-48',
    title: ['Trek pack 48 L', 'Треккинговый рюкзак 48 л'],
    spec: ['Excellent · all buckles intact · €95 demo price', 'Отличное · все пряжки целы · 95 € демо'],
    group: ['Packs', 'Рюкзаки'],
    attribute: ['Excellent', 'Отличное']
  }, {
    key: 'dry-bag',
    title: ['Roll-top dry bag', 'Гермомешок с закруткой'],
    spec: ['Good · repaired loop · €20 demo price', 'Хорошее · восстановленная петля · 20 € демо'],
    group: ['Accessories', 'Аксессуары'],
    attribute: ['Good', 'Хорошее']
  }]
}, {
  id: 'realestate-home-comparison',
  category: 'realestate',
  name: ['Homes to buy', 'Дома на продажу'],
  headline: ['Find a home worth seeing.', 'Найдите дом, который стоит увидеть.'],
  intro: ['Compare up to three homes by price and floor area, then request a viewing.', 'Сравните до трёх домов по цене и площади, затем запросите просмотр.'],
  photo: 'homes',
  alt: ['A contemporary stone and timber house at dusk', 'Современный дом из камня и дерева в сумерках'],
  colors: {
    background: '#F8F5EB',
    surface: '#ECE5D6',
    text: '#292723',
    muted: '#59544B',
    primary: '#443932',
    secondary: '#282925',
    accent: '#66523E'
  },
  catalogue: ['Explore homes', 'Смотреть дома'],
  group: ['Location', 'Расположение'],
  attribute: ['Bedrooms', 'Спальни'],
  pick: ['Compare home', 'Сравнить дом'],
  shortlist: ['Compare your homes', 'Сравнение домов'],
  action: ['Request a viewing', 'Запросить просмотр'],
  details: ['Compare the usable floor area, room layout and garden access before choosing which properties to visit.', 'Сравните полезную площадь, планировку комнат и выход в сад перед выбором объектов для просмотра.'],
  editorial: true,
  offers: [{
    key: 'courtyard',
    title: ['Courtyard House', 'Дом с внутренним двором'],
    spec: ['€485,000 · 142 m² · 3 bedrooms · demo listing', '485 000 € · 142 м² · 3 спальни · демо'],
    group: ['Suburban', 'Пригород'],
    attribute: ['3 bedrooms', '3 спальни']
  }, {
    key: 'garden',
    title: ['Garden House', 'Дом с садом'],
    spec: ['€535,000 · 165 m² · 4 bedrooms · demo listing', '535 000 € · 165 м² · 4 спальни · демо'],
    group: ['Suburban', 'Пригород'],
    attribute: ['4 bedrooms', '4 спальни']
  }, {
    key: 'terrace',
    title: ['Terrace House', 'Дом с террасой'],
    spec: ['€445,000 · 118 m² · 3 bedrooms · demo listing', '445 000 € · 118 м² · 3 спальни · демо'],
    group: ['Urban', 'Город'],
    attribute: ['3 bedrooms', '3 спальни']
  }, {
    key: 'stone',
    title: ['Stone House', 'Каменный дом'],
    spec: ['€615,000 · 190 m² · 4 bedrooms · demo listing', '615 000 € · 190 м² · 4 спальни · демо'],
    group: ['Urban', 'Город'],
    attribute: ['4 bedrooms', '4 спальни']
  }]
}, {
  id: 'realestate-storage-units',
  category: 'realestate',
  name: ['Storage units', 'Склады в аренду'],
  headline: ['Room for what you need to keep.', 'Место для того, что нужно сохранить.'],
  intro: ['Choose a unit based on what you need to store, then ask about availability for your dates.', 'Подберите помещение под свои вещи и уточните доступность на нужные даты.'],
  photo: 'storage',
  alt: ['Blue roller doors at a self-storage facility', 'Синие роллеты на складе индивидуального хранения'],
  colors: {
    background: '#F0F5F9',
    surface: '#E2ECF5',
    text: '#132838',
    muted: '#475B6A',
    primary: '#18517A',
    secondary: '#14364D',
    accent: '#255981'
  },
  catalogue: ['Find a unit size', 'Подобрать размер'],
  group: ['Location', 'Локация'],
  attribute: ['Unit size', 'Размер'],
  pick: ['Choose unit', 'Выбрать помещение'],
  shortlist: ['Your unit', 'Ваше помещение'],
  action: ['Check availability', 'Уточнить доступность'],
  details: ['Allow space for access between boxes. Measure bulky items and tell the storage operator your preferred move-in date.', 'Оставьте место для прохода между коробками. Измерьте крупные вещи и укажите желаемую дату заезда.'],
  single: true,
  offers: [{
    key: 'compact-north',
    title: ['3 m² · North location', '3 м² · Северная локация'],
    spec: ['Boxes and seasonal equipment', 'Коробки и сезонные вещи'],
    group: ['North', 'Север'],
    attribute: ['Compact', 'Компактный']
  }, {
    key: 'medium-north',
    title: ['7 m² · North location', '7 м² · Северная локация'],
    spec: ['Furniture from a small flat', 'Мебель из небольшой квартиры'],
    group: ['North', 'Север'],
    attribute: ['Medium', 'Средний']
  }, {
    key: 'large-east',
    title: ['12 m² · East location', '12 м² · Восточная локация'],
    spec: ['Household furniture or business stock', 'Домашняя мебель или запас товаров'],
    group: ['East', 'Восток'],
    attribute: ['Large', 'Большой']
  }]
}];
function h9(e, a) {
  const i = {
      src: `/assets/img/market-${e.photo}.webp`,
      alt: a(...e.alt),
      width: 512,
      height: 512
    },
    o = ['selection', {
      variant: e.photo === 'storage' ? 'compact' : e.single ? 'single' : 'multiple',
      props: {
        selectionKey: 'catalogue',
        heading: a(...e.catalogue),
        groupLabel: a(...e.group),
        attributeLabel: a(...e.attribute),
        pickLabel: a(...e.pick),
        selectionTitle: a(...e.shortlist),
        action: link(a, e.action, '/request'),
        items: e.offers.map(v => ({
          key: v.key,
          title: a(...v.title),
          spec: a(...v.spec),
          group: a(...v.group),
          attribute: a(...v.attribute),
          detail: link(a, ['Details', 'Подробнее'], `/item-${v.key}`)
        }))
      },
      style: {
        background: 'surface',
        paddingY: 'lg',
        columns: 1,
        align: 'left'
      }
    }],
    l = ['about', {
      variant: e.editorial ? 'image-left' : 'image-right',
      props: {
        heading: a('What to check before you choose', 'Что проверить перед выбором'),
        body: a(...e.details),
        image: i,
        cta: link(a, ['Read the guide', 'Открыть инструкцию'], '/guide')
      }
    }],
    d = ['process', {
      variant: e.single ? 'timeline' : 'numbered',
      props: {
        heading: a('How requests work', 'Как подать заявку'),
        items: [step(a, ['Choose in the catalogue', 'Выберите в каталоге'], ['Filter the list and review the specifications before selecting.', 'Примените фильтры, проверьте характеристики и сделайте выбор.']), step(a, ['Send a request', 'Отправьте заявку'], ['Include your contact details and any questions for the team.', 'Укажите контактные данные и вопросы для команды.']), step(a, ['Confirm the details', 'Уточните детали'], ['The site owner can confirm the options and next steps.', 'Владелец сайта сможет подтвердить варианты и следующие шаги.'])]
      }
    }],
    p = ['faq', {
      variant: e.single ? 'accordion' : 'two-column',
      props: {
        heading: a('Before you send a request', 'Перед отправкой заявки'),
        items: [qa(a, ['Am I making a payment?', 'Нужно ли платить сейчас?'], ['This form only sends a request. Discuss any price or availability with the site owner.', 'Форма отправляет заявку. Цену и наличие подтвердит владелец сайта.']), qa(a, ['Can I ask a question first?', 'Могу ли я сначала задать вопрос?'], ['Yes. Add your question to the request and leave an email for a reply.', 'Да. Добавьте вопрос к заявке и укажите электронную почту для ответа.'])]
      }
    }],
    m = ['hero', {
      variant: e.editorial ? 'editorial' : 'split',
      props: {
        heading: a(...e.headline),
        subheading: a(...e.intro),
        primaryCta: link(a, e.catalogue, '/catalogue'),
        secondaryCta: link(a, ['How to choose', 'Как выбрать'], '/guide'),
        image: {
          ...i,
          priority: true
        }
      }
    }],
    h = ['cta', {
      variant: 'card',
      props: {
        heading: a('Check the details before you decide', 'Проверьте детали перед выбором'),
        text: a(...e.details),
        cta: link(a, ['Read the guide', 'Открыть инструкцию'], '/guide')
      }
    }],
    g = e.photo === 'frames' ? [m, o, l, p, d] : e.photo === 'gear' ? [m, o, ['features', {
      variant: 'bento',
      props: {
        heading: a('How to read condition labels', 'Как читать отметки о состоянии'),
        items: [item(a, 'check', ['Excellent', 'Отличное'], ['Light signs of use. Check the description for exceptions.', 'Небольшие следы использования. Подробности смотрите в описании.']), item(a, 'box', ['Good', 'Хорошее'], ['Visible wear or a documented repair. Review the notes for the exact item.', 'Заметный износ или описанный ремонт. Проверьте примечания к экземпляру.'])]
      }
    }], h, d] : e.photo === 'homes' ? [m, l, o, d, p] : [m, o, h, p, d];
  return {
    id: e.id,
    name: a(...e.name).en ?? e.name[0],
    preset: 'paper',
    adminPreset: 'catalog',
    themePatch: {
      colors: e.colors,
      fonts: {
        heading: e.editorial ? 'system-serif' : 'geometric',
        body: 'humanist'
      },
      radius: e.photo === 'gear' ? 'sm' : 'md',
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
        text: a('Demonstration template. Listings and prices are illustrative.', 'Демонстрационный шаблон. Позиции и цены приведены для примера.')
      }
    },
    nav: [['/catalogue', ...e.catalogue], ['/guide', 'Guide', 'Инструкция'], ['/request', 'Request', 'Заявка']],
    pages: [page('', e.name, e.intro, g), page('catalogue', [`${e.catalogue[0]} — ${e.name[0]}`, `${e.catalogue[1]} — ${e.name[1]}`], [`Browse ${e.name[0].toLowerCase()} by ${e.group[0].toLowerCase()} and ${e.attribute[0].toLowerCase()}, review individual details and send a request.`, `Каталог «${e.name[1]}»: примените фильтры, изучите характеристики и отправьте заявку по выбранным позициям.`], [pageHero(a, null, e.catalogue), o]), ...e.offers.map(v => page(`item-${v.key}`, v.title, [`${v.spec[0]}. View the details for ${v.title[0]} and ask the site owner for more information.`, `${v.spec[1]}. Посмотрите характеристики позиции «${v.title[1]}» и отправьте вопрос владельцу сайта.`], [pageHero(a, null, v.title, v.spec), ['cta', {
      variant: 'card',
      props: {
        heading: a('Ask about this option', 'Уточните детали'),
        cta: link(a, e.action, `/request?selection=${encodeURIComponent(v.title[0])}`),
        secondaryCta: link(a, ['Back to catalogue', 'В каталог'], '/catalogue')
      }
    }]])), page('guide', [`Guide — ${e.name[0]}`, `Инструкция — ${e.name[1]}`], e.details, [pageHero(a, null, ['How to choose', 'Как выбрать']), ['features', {
      variant: 'list',
      props: {
        heading: a('Look at the details', 'Проверьте детали'),
        items: [item(a, 'check', ['What to look for', 'На что обратить внимание'], e.details)]
      }
    }], p]), page('request', [`Request — ${e.name[0]}`, `Заявка — ${e.name[1]}`], ['Send your selection and contact details so the site owner can follow up and confirm the next step.', 'Отправьте выбранные позиции и контактные данные, чтобы владелец сайта мог уточнить детали и связаться с вами.'], [pageHero(a, null, e.action), ['contact', {
      variant: 'cards',
      props: {
        heading: a('Your request', 'Ваша заявка'),
        form: 'request'
      }
    }]])],
    forms: [formOf(a, 'request', [field.text(a, 'selection', e.shortlist, true, 320), field.name(a), field.email(a), field.message(a, ['Questions or preferred dates', 'Вопросы или предпочтительные даты'], false)], ['Send request', 'Отправить заявку'], ['Your request was received.', 'Ваша заявка получена.'])]
  };
}
const MARKET_TEMPLATES = f9.map(e => ({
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
    const i = buildTemplate(o => h9(e, o), a);
    return i.assets = [{
      path: `/assets/img/market-${e.photo}.webp`,
      mime: 'image/webp',
      data: m9()[e.photo].split(',')[1]
    }], i;
  }
}));
export { MARKET_TEMPLATES };
