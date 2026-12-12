import { g as getState, b5 as templates } from './core-api';
import { storeCover } from './store-previews.js';

const copy = {
  ru: {
    licenseTitle: 'Активация лицензии',
    licenseIntro: 'Для Free ключ не нужен. Если у вас уже есть ключ Pro или Studio, введите его ниже.',
    keyFormat: 'Формат ключа не распознан. Вставьте ключ целиком, включая все части после WSB1.',
    checkout: 'Онлайн-оплата пока недоступна. Если у вас уже есть ключ, его можно активировать здесь.',
    limit: (count, max) => `Занято ${count} из ${max} мест. Для нового проекта или импорта освободите место или смените тариф.`,
    projects: 'К моим проектам'
  },
  en: {
    licenseTitle: 'Licence activation',
    licenseIntro: 'Free does not require a key. If you already have a Pro or Studio key, enter it below.',
    keyFormat: 'Key format not recognised. Paste the complete key, including every part after WSB1.',
    checkout: 'Online checkout is currently unavailable. If you already have a key, you can activate it here.',
    limit: (count, max) => `${count} of ${max} project slots used. Free a slot or change plans to create or import a project.`,
    projects: 'Go to my projects'
  }
};

const legacyLicenseTitles = ['Активация лицензии (Windows)', 'Licence activation (Windows)'];
const licenseTitles = [...legacyLicenseTitles, ...Object.values(copy).map(value => value.licenseTitle)];
const planTitles = ['Тарифы Baddy site builder', 'Baddy site builder plans'];
const legacyKeyErrors = [
  'Это не похоже на ключ Baddy site builder (он начинается с WSB1.).',
  'This does not look like a Baddy site builder key (it starts with WSB1.).'
];
function replaceText(element, text) {
  if (element && element.textContent !== text) element.textContent = text;
}
function noteBefore(anchor, kind, text) {
  if (!anchor) return;
  let note = anchor.previousElementSibling;
  if (note?.dataset.projectGuidance !== kind) {
    note = document.createElement('p');
    note.dataset.projectGuidance = kind;
    note.className = 'mb-3 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 text-sm text-slate-300';
    anchor.before(note);
  }
  replaceText(note, text);
}
function syncDialogs(root, labels) {
  for (const dialog of root.querySelectorAll('[role="dialog"]')) {
    const title = dialog.getAttribute('aria-label');
    if (licenseTitles.includes(title)) {
      const heading = dialog.querySelector('h2');
      if (title !== labels.licenseTitle) dialog.setAttribute('aria-label', labels.licenseTitle);
      replaceText(heading, labels.licenseTitle);
      const input = dialog.querySelector('[placeholder^="WSB1."]');
      const field = input?.closest('label') ?? input?.parentElement;
      noteBefore(field, 'license', labels.licenseIntro);
      const alert = dialog.querySelector('[role="alert"]');
      if (legacyKeyErrors.includes(alert?.textContent)) replaceText(alert, labels.keyFormat);
    }
    if (planTitles.includes(title)) {
      noteBefore(dialog.querySelector('[data-testid="plan-status"]'), 'checkout', labels.checkout);
    }
  }
}

// The H1 carries a short keyword label above the slogan; rebuilt only when its text differs (no observer loop).
function setHeading(title, kicker, slogan) {
  const label = title.firstElementChild;
  if (title.childElementCount === 2 && label.className === 'baddyy-hero-kicker' && label.textContent === kicker &&
    title.lastElementChild.textContent === slogan && title.childNodes.length === 2) return;
  const top = document.createElement('span');
  top.className = 'baddyy-hero-kicker';
  top.textContent = kicker;
  const line = document.createElement('span');
  line.className = 'baddyy-hero-slogan';
  line.textContent = slogan;
  title.replaceChildren(top, line);
}

const HOME_STEPS = {
  en: { title: 'How it works', steps: [
    ['Pick a template', 'Browse 280+ templates by industry and open a live demo before you choose.'],
    ['Edit it on the page', 'Change text, photos and sections right on the layout. No coding needed.'],
    ['Check it for search', 'The built-in check flags missing titles, descriptions, image alt text and other issues covered by Google’s guidelines.'],
    ['Download the ZIP', 'Get the full code of your site as HTML, PHP or Next.js and host it wherever you like.'],
  ]},
  ru: { title: 'Как это работает', steps: [
    ['Выберите шаблон', 'Более 280 шаблонов по отраслям. Откройте живое демо, прежде чем выбрать.'],
    ['Отредактируйте на странице', 'Меняйте тексты, фото и блоки прямо на макете — без программирования.'],
    ['Проверьте SEO', 'Встроенная проверка найдёт пропущенные заголовки, описания, подписи к фото и другие недочёты по рекомендациям Google.'],
    ['Скачайте ZIP', 'Полный код сайта в HTML, PHP или Next.js — разместите его на любом хостинге.'],
  ]},
};

// «Как это работает» at the end of the homepage: crawlable text that explains the product in four steps.
function syncSteps(main, language) {
  const lang = language === 'ru' ? 'ru' : 'en';
  let section = main.querySelector(':scope > .baddyy-home-steps');
  if (section?.dataset.lang === lang && !section.nextElementSibling) return;
  if (!section) {
    section = document.createElement('section');
    section.className = 'baddyy-home-steps';
    section.setAttribute('aria-labelledby', 'home-steps-title');
  }
  if (section.dataset.lang !== lang) {
    const copy = HOME_STEPS[lang];
    const heading = document.createElement('h2');
    heading.id = 'home-steps-title';
    heading.textContent = copy.title;
    const list = document.createElement('ol');
    for (const [name, text] of copy.steps) {
      const item = document.createElement('li');
      const head = document.createElement('h3');
      head.textContent = name;
      const body = document.createElement('p');
      body.textContent = text;
      item.append(head, body);
      list.append(item);
    }
    section.replaceChildren(heading, list);
    section.dataset.lang = lang;
  }
  if (section.parentElement !== main || section.nextElementSibling) main.append(section);
}

function syncHome(root, language) {
  const title = root.querySelector('#start-title');
  const intro = title?.nextElementSibling;
  if (intro?.tagName !== 'P') {
    root.querySelector('.baddyy-home-steps')?.remove();
    return;
  }
  const hero = title.closest('section');
  const ru = language === 'ru';
  const proof = hero.querySelector('.baddyy-zip-example');
  const proofHref = './example-prism.html?lang=' + (ru ? 'ru' : 'en');
  if (proof?.getAttribute('href') !== proofHref) proof?.setAttribute('href', proofHref);
  replaceText(proof, ru ? 'Посмотреть пример ZIP' : 'See an example ZIP');
  hero.classList.add('baddyy-home-hero');
  setHeading(title, ru ? 'Конструктор сайтов' : 'Website builder', ru ? 'Соберите сайт.\nЗаберите исходники.' : 'Build a site.\nKeep the code.');
  // Until the catalogue has loaded the count is unknown: the sentence starts without it.
  const count = getState().catalogue ? templates.length : 0;
  replaceText(intro, ru ? `${count ? count + ' шаблонов' : 'Шаблоны'} с живыми демо. Скачайте готовый сайт в ZIP для своего хостинга.` :
    `${count ? count + ' templates' : 'Templates'} with live demos. Download your site as a ZIP for your own hosting.`);
  const tools = hero.querySelector(':scope > .flex');
  let toggle = hero.querySelector('.baddyy-home-tools');
  if (tools && !toggle) {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'baddyy-home-tools';
    toggle.setAttribute('aria-expanded', 'false');
    tools.id = 'home-tools';
    tools.hidden = true;
    toggle.setAttribute('aria-controls', tools.id);
    toggle.addEventListener('click', () => {
      tools.hidden = !tools.hidden;
      toggle.setAttribute('aria-expanded', String(!tools.hidden));
    });
    tools.before(toggle);
  }
  replaceText(toggle, ru ? 'Другие способы' : 'Other ways to start');

  const existing = root.querySelector('.baddyy-continue button');
  let recent = hero.querySelector('.baddyy-home-recent');
  if (existing && !recent) {
    recent = document.createElement('button');
    recent.type = 'button';
    recent.className = 'baddyy-home-recent';
    recent.addEventListener('click', () => root.querySelector('.baddyy-continue button')?.click());
    hero.append(recent);
  }
  if (existing) replaceText(recent, existing.textContent);
  else {
    recent?.remove();
    recent = null;
  }

  let preview = hero.querySelector('.baddyy-home-preview');
  if (!preview) {
    preview = document.createElement('a');
    preview.className = 'baddyy-home-preview';
    preview.href = './?demo=template%3Aprism-beauty&demoPage=finder';
    preview.dataset.baddyyPreview = 'prism-beauty';
    preview.dataset.demoPage = 'finder';
    preview.id = 'home-template-demo';
    preview.tabIndex = 0;

    // Homepage of the PRISM BEAUTY demo, the same high-resolution cover as its catalogue card.
    const cover = storeCover('prism-beauty', language);
    const image = document.createElement('img');
    // sizes first: WebKit starts fetching as soon as srcset is set, and without sizes it picks the 1280w file.
    image.sizes = '(min-width: 820px) min(45vw, 560px), 90vw';
    image.srcset = cover.srcSet;
    image.src = cover.src;
    image.alt = '';
    image.width = cover.width;
    image.height = cover.height;
    image.decoding = 'async';
    image.fetchPriority = 'high';

    const caption = document.createElement('span');
    caption.className = 'baddyy-home-preview-caption';
    const label = document.createElement('strong');
    const demo = document.createElement('span');
    caption.append(label, demo);
    preview.append(image, caption);
    hero.append(preview);
  }
  // The cover follows the interface language (English or Russian demo homepage).
  const coverNow = storeCover('prism-beauty', language);
  const coverImage = preview.querySelector('img');
  if (coverImage && coverImage.getAttribute('src') !== coverNow.src) {
    coverImage.srcset = coverNow.srcSet;
    coverImage.src = coverNow.src;
  }
  const caption = preview.lastElementChild;
  replaceText(caption.firstElementChild, ru ? 'PRISM BEAUTY · Магазин' : 'PRISM BEAUTY · Store');
  replaceText(caption.lastElementChild, ru ? 'Подобрать уход →' : 'Find your routine →');
  // Match the keyboard order to the visual order of the start actions.
  if (toggle && preview.nextElementSibling !== toggle) toggle.before(preview);
  if (recent && recent.nextElementSibling !== preview) preview.before(recent);
  const afterProof = recent || preview;
  if (proof && proof.nextElementSibling !== afterProof) afterProof.before(proof);

  let local = hero.querySelector('.baddyy-home-local');
  if (!local) {
    local = document.createElement('p');
    local.className = 'baddyy-home-local';
    hero.append(local);
  }
  replaceText(local, ru ? 'Проекты хранятся на этом устройстве.' : 'Projects stay on this device.');
  if (hero.parentElement?.tagName === 'MAIN') syncSteps(hero.parentElement, language);
}

function syncLimit(root, state, labels) {
  const plans = root.querySelector('#start-title')?.closest('section');
  if (!plans) return;
  const count = state.projects.length;
  const max = state.ent.limits.projects;
  let notice = plans.querySelector('[data-project-guidance="limit"]');
  if (!Number.isFinite(max) || count < max) {
    notice?.remove();
    return;
  }
  const projectSection = plans.nextElementSibling;
  if (!projectSection?.matches('section')) return;
  if (!projectSection.id) projectSection.id = 'baddyy-projects';
  if (!notice) {
    notice = document.createElement('p');
    notice.dataset.projectGuidance = 'limit';
    notice.className = 'mt-4 rounded-lg border border-slate-700 bg-white px-3 py-2 text-sm';
    notice.append(document.createElement('span'), document.createTextNode(' '), document.createElement('a'));
    notice.lastElementChild.className = 'font-semibold underline underline-offset-2';
    plans.append(notice);
  }
  replaceText(notice.firstElementChild, labels.limit(count, max));
  const link = notice.lastElementChild;
  link.href = '#' + projectSection.id;
  replaceText(link, labels.projects);
}

const root = document.getElementById('root');
if (root) {
  function sync() {
    const state = getState();
    if (!state.ready) return;
    const labels = copy[state.lang === 'ru' ? 'ru' : 'en'];
    // Язык страницы и заголовок вкладки следуют языку интерфейса (Google читает lang и title после отрисовки).
    const lang = state.lang === 'ru' ? 'ru' : 'en';
    if (document.documentElement.lang !== lang) document.documentElement.lang = lang;
    const n = templates.length;
    const word = { one: 'шаблон', few: 'шаблона', many: 'шаблонов' }[new Intl.PluralRules('ru').select(n)] || 'шаблонов';
    const title = lang === 'ru' ? `Конструктор сайтов Baddy site builder: ${n} ${word} и экспорт в ZIP` : `Baddy site builder: ${n} website templates, ZIP export`;
    if (state.catalogue && document.title !== title) document.title = title;
    const description = lang === 'ru'
      ? 'Бесплатный конструктор сайтов: 280+ шаблонов с живыми демо, визуальный редактор, проверка по рекомендациям Google и полный код сайта в ZIP для любого хостинга.'
      : 'Free website builder with 280+ templates and live demos. Edit visually, check your site against Google search guidelines and download its full code as a ZIP.';
    const meta = document.querySelector('meta[name="description"]');
    if (meta && meta.content !== description) meta.content = description;
    syncDialogs(root, labels);
    syncHome(root, state.lang);
    syncLimit(root, state, labels);
  }
  new MutationObserver(sync).observe(root, { childList: true, subtree: true, characterData: true });
  sync();
}
