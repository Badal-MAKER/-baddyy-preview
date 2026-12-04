import { copy } from './editorial-copy.js';
import optionRows from './options.js';
import { optionCopy } from './option-copy.js';
import b2b from './photos/b2b.js';
import saas from './photos/saas.js';
import ecommerce from './photos/ecommerce.js';
import realestate from './photos/realestate.js';
import agency from './photos/agency.js';
import horeca from './photos/horeca.js';
import medical from './photos/medical.js';
import landing from './photos/landing.js';
import education from './photos/education.js';
import media from './photos/media.js';
import events from './photos/events.js';
import portfolio from './photos/portfolio.js';
import linkinbio from './photos/linkinbio.js';

const photos = { b2b, saas, ecommerce, realestate, agency, horeca, medical, landing, education, media, events, portfolio, linkinbio };

// Page language and interaction follow the visitor's task in each category.
const categorySettings = {
  b2b: [['Explore services', 'Изучить услуги'], ['Discuss your site', 'Обсудить объект'], 'selection', '264F66', '783C25'],
  saas: [['Explore workflows', 'Изучить сценарии'], ['Request a walkthrough', 'Запросить демонстрацию'], 'features', '365589', '644590'],
  ecommerce: [['Browse the collection', 'Смотреть коллекцию'], ['Ask about an order', 'Уточнить заказ'], 'selection', '48643B', '98422D'],
  realestate: [['Explore spaces', 'Смотреть объекты'], ['Arrange a viewing', 'Записаться на просмотр'], 'selection', '3C5D53', '805332'],
  agency: [['Explore the work', 'Смотреть направления'], ['Discuss your brief', 'Обсудить задачу'], 'work', '4E3D80', '934238'],
  horeca: [['Explore the offer', 'Смотреть предложение'], ['Check availability', 'Уточнить наличие мест'], 'selection', '3F6053', '8C3C53'],
  medical: [['Find information', 'Найти информацию'], ['Contact reception', 'Связаться с регистратурой'], 'guide', '245D6B', '504581'],
  landing: [['See how it works', 'Узнать условия'], ['Register interest', 'Оставить заявку'], 'process', '345C41', '8D442B'],
  education: [['View the programme', 'Смотреть программу'], ['Ask about enrolment', 'Уточнить запись'], 'curriculum', '365F5D', '795137'],
  media: [['Read the journal', 'Читать журнал'], ['Contact the editors', 'Написать в редакцию'], 'search', '334F72', '91402B'],
  events: [['View the programme', 'Смотреть программу'], ['Ask about attending', 'Уточнить участие'], 'schedule', '445594', '8C3F58'],
  portfolio: [['View selected work', 'Смотреть избранные работы'], ['Discuss a project', 'Обсудить проект'], 'work', '515478', '805242'],
  linkinbio: [['Explore my links', 'Смотреть ссылки'], ['Get in touch', 'Написать мне'], 'links', '376255', '754874'],
};

const visualDirections = [
  { hero: 'split', header: 'default', footer: 'columns', cards: 'list', font: 'humanist', radius: 'sm', spacing: 'comfortable', container: 1200 },
  { hero: 'centered', header: 'floating', footer: 'minimal', cards: 'bento', font: 'geometric', radius: 'lg', spacing: 'compact', container: 1120 },
  { hero: 'editorial', header: 'centered', footer: 'statement', cards: 'list', font: 'system-serif', radius: 'none', spacing: 'spacious', container: 1280 },
  { hero: 'photo-panel', header: 'default', footer: 'columns', cards: 'cards', font: 'system-serif', radius: 'sm', spacing: 'comfortable', container: 1200 },
  { hero: 'image-bg', header: 'floating', footer: 'minimal', cards: 'bento', font: 'geometric', radius: 'md', spacing: 'spacious', container: 1280 },
];

// Order the directions by subject so the most useful photo composition leads.
const compositions = {
  b2b: [0, 1, 2, 4, 3],
  saas: [1, 2, 0, 3, 4],
  ecommerce: [0, 2, 1, 4, 3],
  realestate: [2, 4, 0, 3, 1],
  agency: [2, 0, 4, 1, 3],
  horeca: [3, 2, 1, 4, 0],
  medical: [0, 1, 2, 3, 4],
  landing: [0, 1, 3, 4, 2],
  education: [0, 3, 1, 2, 4],
  media: [2, 4, 3, 1, 0],
  events: [4, 2, 3, 0, 1],
  portfolio: [2, 3, 4, 0, 1],
  linkinbio: [1, 3, 4, 0, 2],
};

const steps = {
  selection: [
    ['Compare the choices', 'Сравните варианты'],
    ['Check the requirements', 'Проверьте условия'],
    ['Confirm the details', 'Уточните детали'],
  ],
  features: [
    ['See the shared workspace', 'Изучите общее рабочее пространство'],
    ['Choose a starting workflow', 'Выберите первый сценарий'],
    ['Review it with your team', 'Обсудите его с командой'],
  ],
  work: [
    ['Browse the work', 'Изучите работы'],
    ['Decide what fits your project', 'Определите, что подходит вашему проекту'],
    ['Share a short brief', 'Расскажите о задаче'],
  ],
  guide: [
    ['Choose the relevant topic', 'Выберите нужную тему'],
    ['Check with reception', 'Уточните детали в регистратуре'],
    ['Use the official contact route', 'Используйте официальный канал связи'],
  ],
  process: [
    ['Explore the project', 'Изучите проект'],
    ['Check how to take part', 'Узнайте, как участвовать'],
    ['Tell us what interests you', 'Расскажите, что вас интересует'],
  ],
  curriculum: [
    ['Review the programme', 'Посмотрите программу'],
    ['Choose a session', 'Выберите занятие'],
    ['Ask about joining', 'Уточните условия записи'],
  ],
  search: [
    ['Choose a topic', 'Выберите тему'],
    ['Explore the archive', 'Изучите архив'],
    ['Send the editors a tip', 'Предложите тему редакции'],
  ],
  schedule: [
    ['See what is planned', 'Изучите программу'],
    ['Choose a session', 'Выберите мероприятие'],
    ['Check arrival details', 'Уточните условия посещения'],
  ],
  links: [
    ['Find what you came for', 'Найдите нужный раздел'],
    ['Explore the details', 'Посмотрите подробности'],
    ['Send me a note', 'Напишите мне'],
  ],
};

const requestPath = '/request';
const indexPath = '/options';
const detailPath = index => `/option-${index + 1}`;

function colorTheme(direction, primary, secondary) {
  const tones = [
    ['#F2F6F5', '#FFFFFF', '#182628', '#435758', `#${primary}`, `#${secondary}`, `#${primary}`],
    ['#151B26', '#242C3A', '#F8F9FC', '#C2CAD8', '#D0E3F2', '#D1C4EF', '#F0CA9D'],
    ['#FAF5EA', '#FFFDF7', '#29251F', '#60564C', `#${secondary}`, `#${primary}`, `#${secondary}`],
    ['#FAF1F4', '#FFFAFC', '#2D2128', '#624A58', `#${secondary}`, `#${primary}`, `#${secondary}`],
    ['#EDF2E8', '#FCFDF9', '#222B21', '#495748', `#${primary}`, `#${secondary}`, `#${secondary}`],
  ];
  const [background, surface, text, muted, main, support, accent] = tones[direction];
  return { background, surface, text, muted, primary: main, secondary: support, accent };
}

function makePage(slug, title, description, sections) {
  return { slug, title, description, sections };
}

function createDraft(t, entry) {
  const { id, category, brand, heading, intro, alt, detailLabel, options, slot, photo } = entry;
  const [explore, action, interaction, primary, secondary] = categorySettings[category];
  const directionIndex = compositions[category][slot];
  const direction = visualDirections[directionIndex];
  const [width, height, , imagePath] = photo;
  const image = { src: imagePath, width, height, alt: t(...alt) };
  const link = (label, href) => ({ label: t(...label), href });
  const optionDetails = (option, index) => link(option, detailPath(index));
  const detailCopy = index => optionCopy[category][index];
  const hero = (title, text, variant = 'split', cta = link(action, requestPath)) => ['hero', {
    variant,
    props: { heading: t(...title), subheading: t(...text), eyebrow: t(brand), image: { ...image, priority: true }, primaryCta: cta },
  }];
  const homeHero = hero(heading, intro, direction.hero, link(explore, indexPath));
  homeHero[1].props.secondaryCta = link(action, requestPath);

  const cards = ['services', {
    variant: direction.cards,
    style: { background: directionIndex === 1 || directionIndex === 3 ? 'surface' : 'background', columns: directionIndex === 2 ? 2 : 3 },
    props: {
      heading: t(...explore),
      items: options.map((option, i) => ({ title: t(...option), text: t(...detailCopy(i)), link: optionDetails(['View details', 'Подробнее'], i) })),
    },
  }];
  const choice = ['selection', {
    variant: ['compact', 'single', 'compact', 'multiple', 'single'][directionIndex],
    props: {
      selectionKey: id, heading: t(...explore), pickLabel: t('Select', 'Выбрать'),
      selectionTitle: t('Your selection', 'Ваш выбор'), action: link(action, requestPath),
      items: options.map((option, i) => ({
        key: `option-${i + 1}`, title: t(...option), detail: optionDetails(['View details', 'Подробнее'], i),
      })),
    },
  }];
  const info = ['columns', {
    variant: ['wide-left', 'equal', 'wide-right', 'wide-left', 'equal'][directionIndex],
    style: { background: 'surface', paddingY: 'lg', columns: 2, align: 'left' },
    props: {
      heading: t(...steps[interaction][1]),
      cols: [
        { blocks: [{ kind: 'heading', text: t(...detailLabel) }, { kind: 'text', text: t(...intro) }] },
        { blocks: options.map(optionDetails).map(item => ({ kind: 'link', link: item })) },
      ],
    },
  }];
  const choices = [0, 1].map(locale => options.map(option => option[locale]).join(' · '));
  const process = ['process', {
    variant: ['numbered', 'cards', 'timeline', 'numbered', 'timeline'][directionIndex],
    props: {
      heading: t(...steps[interaction][0]),
      items: steps[interaction].map((step, i) => ({
        title: t(...step),
        text: i === 0 ? t(...intro) : i === 1 ? t(...choices) :
          t('Tell us what you are interested in and leave an email for a reply.', 'Укажите, что вас интересует, и оставьте электронную почту для ответа.'),
      })),
    },
  }];
  const publishNote = category === 'medical'
    ? ['Leave an email for a reply. Please keep medical details and documents out of this form.', 'Оставьте электронную почту для ответа. Не указывайте здесь медицинские сведения и не отправляйте документы.']
    : ['Tell us which option you are interested in and how to reach you.', 'Укажите, какой вариант вас заинтересовал и как с вами связаться.'];
  const contact = ['contact', {
    variant: ['split', 'cards', 'centered', 'split', 'cards'][directionIndex],
    props: { heading: t(...action), intro: t(...publishNote), form: 'request' },
  }];
  const cta = ['cta', {
    variant: ['banner', 'centered', 'card', 'banner', 'card'][directionIndex],
    props: { heading: t(...action), cta: link(action, requestPath) },
  }];
  const profile = ['links', {
    variant: ['stack', 'grid', 'card', 'stack', 'grid'][directionIndex],
    style: { background: directionIndex === 4 || directionIndex === 3 ? 'surface' : 'background', paddingY: 'lg' },
    props: {
      heading: t(brand), bio: t(...intro), avatar: { ...image, priority: true },
      items: [...options.map(optionDetails), link(action, requestPath)],
    },
  }];
  const photograph = ['gallery', {
    variant: 'feature',
    props: { items: [{ image, caption: t(...alt) }], heading: undefined },
  }];
  const catalogue = {
    id: 'guide', label: t(...explore), kind: 'posts',
    fields: [
      { key: 'title', label: t('Title', 'Заголовок'), type: 'text', required: true, localized: true },
      { key: 'summary', label: t('Summary', 'Описание'), type: 'text', required: true, localized: true },
      { key: 'body', label: t('Text', 'Текст'), type: 'richtext', required: false, localized: true },
    ],
    items: options.map((option, index) => ({
      id: `it_catalogue_${index + 1}`,
      slug: `topic-${index + 1}`,
      publishedAt: '2026-11-30T09:00:00.000Z',
      draft: false,
      data: { title: t(...option), summary: t(...intro), body: t(...detailCopy(index)) },
    })),
  };
  const interactionSection = {
    selection: () => choice,
    features: () => ['features', {
      variant: direction.cards,
      props: { heading: t(...explore), items: options.map((option, i) => ({ icon: 'check', title: t(...option), text: t(...detailCopy(i)) })) },
    }],
    work: () => cards,
    guide: () => ['faq', {
      variant: ['accordion', 'two-column', 'grid', 'accordion', 'two-column'][directionIndex],
      props: { heading: t(...explore), items: options.map((option, i) => ({ q: t(...option), a: t(...detailCopy(i)) })) },
    }],
    process: () => process,
    curriculum: () => ['curriculum', {
      variant: ['timeline', 'accordion', 'grid', 'timeline', 'accordion'][directionIndex],
      props: { heading: t(...explore), modules: options.map((option, i) => ({ title: t(...option), lessons: t(...detailCopy(i)) })) },
    }],
    search: () => ['search', {
      variant: ['default', 'sidebar', 'hero', 'default', 'sidebar'][directionIndex],
      props: { heading: t(...explore), collection: 'guide', placeholder: t('Find a topic', 'Поиск по темам') },
    }],
    schedule: () => ['schedule', {
      variant: ['timeline', 'cards', 'list', 'timeline', 'cards'][directionIndex],
      props: {
        heading: t(...explore), booking: link(action, requestPath),
        days: [{ label: t('Sample programme', 'Пример программы'), sessions: options.map((option, i) => ({
          time: t(`${17 + i}:00`), title: t(...option), room: t(...detailLabel),
        })) }],
      },
    }],
    links: () => cards,
  }[interaction]();

  const unique = sections => sections.filter((section, index) => sections.indexOf(section) === index);
  const home = [
    [homeHero, interactionSection, info, cards, cta],
    [homeHero, cards, interactionSection, process, cta],
    [homeHero, info, cards, interactionSection, cta],
    [homeHero, interactionSection, cards, contact, info],
    [homeHero, cards, info, interactionSection, cta],
  ][directionIndex];
  if (interaction === 'links') {
    home.splice(0, 1, profile);
    if (directionIndex === 3 || directionIndex === 4) home.splice(1, 0, photograph);
  }

  const formFields = [
    { name: 'name', type: 'text', label: t('Name', 'Имя'), required: true, maxLength: 120 },
    { name: 'email', type: 'email', label: t('Email', 'Эл. почта'), required: true, maxLength: 200 },
    { name: 'selection', type: 'text', label: t('Selected option', 'Выбранный вариант'), required: false, maxLength: 160 },
    ...(category === 'medical' ? [] : [{ name: 'detail', type: 'text', label: t(...detailLabel), required: false, maxLength: 160 }]),
    { name: 'consent', type: 'checkbox', label: t('I agree to the processing of my personal data', 'Я согласен на обработку моих персональных данных'), required: true, maxLength: 10 },
  ];
  const secondaryHero = (title, description) => hero(title, description, 'centered', link(action, requestPath));
  const optionsTitle = [`${explore[0]} · ${brand}`, `${explore[1]} · ${brand}`];
  const requestTitle = [`${action[0]} · ${brand}`, `${action[1]} · ${brand}`];
  const requestHero = ['hero', {
    variant: 'centered',
    style: { paddingY: 'md' },
    props: { heading: t(...action), subheading: t(...publishNote), image: undefined, primaryCta: undefined, secondaryCta: undefined, eyebrow: undefined },
  }];
  const requestForm = [contact[0], {
    ...contact[1],
    props: { heading: t('Your contact details', 'Контактные данные'), intro: undefined, form: 'request' },
  }];
  return {
    id, name: brand, preset: 'paper', adminPreset: interaction === 'search' ? 'blog' : 'landing',
    noHeader: interaction === 'links', org: { phone: '' },
    themePatch: {
      colors: colorTheme(directionIndex, primary, secondary), fonts: { heading: direction.font, body: 'system-sans' },
      spacing: direction.spacing, radius: direction.radius, container: direction.container,
    },
    header: { variant: direction.header, props: { cta: link(action, requestPath) } },
    footer: { variant: direction.footer, props: { text: t(brand) } },
    nav: [['/', 'Home', 'Главная'], [indexPath, ...explore], [requestPath, ...action]],
    pages: [
      makePage('', [`${brand} · ${heading[0]}`, `${brand} · ${heading[1]}`], intro, unique(home)),
      makePage('options', optionsTitle, intro, unique([secondaryHero(explore, intro), interactionSection, cards, cta])),
      ...options.map((option, i) => makePage(detailPath(i).slice(1), option, detailCopy(i), [
        hero(option, detailCopy(i), directionIndex === 4 ? 'photo-panel' : 'split', link(action, `${requestPath}?selection=${encodeURIComponent(option[0])}`)),
        info,
      ])),
      makePage('request', requestTitle, publishNote, [requestHero, requestForm]),
    ],
    ...(interaction === 'search' ? { collections: [catalogue] } : {}),
    forms: [{
      id: 'request', fields: formFields, submitLabel: t(...action),
      successMessage: t('Request received. Look for a reply at the email you entered.', 'Заявка получена. Ответ придёт на указанную электронную почту.'),
    }],
  };
}

export function createEdition(buildSite, defaultForm, validateSite) {
  const briefs = Object.fromEntries(Object.entries(copy).map(([category, text]) => [
    category, text.trim().split('\n').map(row => row.split('|')),
  ]));
  const counts = {};
  const entries = optionRows.split('\n').map(row => {
    const [category, key, detailEn, detailRu, optionList] = row.split('|');
    const id = `catalogue-five-${key}`;
    const slot = counts[category] ?? 0;
    counts[category] = slot + 1;
    const [brand, headingEn, headingRu, introEn, introRu, altEn, altRu] = briefs[category][slot];
    const imagePath = `/assets/img/${key}.webp`;
    const entry = {
      id, category, brand, heading: [headingEn, headingRu], intro: [introEn, introRu], alt: [altEn, altRu],
      detailLabel: [detailEn, detailRu], options: optionList.split(';').map(option => option.split('~')),
      slot, photo: [...photos[category][slot], imagePath],
    };
    return {
      id, category,
      name: { en: brand, ru: brand },
      description: { en: introEn, ru: introRu },
      build(settings) {
        const site = buildSite(t => {
          const draft = createDraft(t, entry);
          draft.forms = draft.forms.map(form => ({ ...defaultForm(t), ...form }));
          return draft;
        }, settings);
        // Данные фото читаются при сборке, а не из копии `entry.photo`: в сборке фото загружаются по требованию.
        site.assets.push({ path: imagePath, mime: 'image/webp', data: photos[entry.category][entry.slot][2] });
        return validateSite(site);
      },
    };
  });
  if (entries.length !== 65 || Object.keys(categorySettings).some(category => counts[category] !== 5)) {
    throw new Error('The catalogue edition must have five templates per category.');
  }
  return entries;
}
