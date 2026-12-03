import { g as getState, b5 as templates } from '../index-BIh05mbW.js';
import { passportCopy } from '../export-passport.js';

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
const planTitles = ['Тарифы webstudio Baddyy', 'webstudio Baddyy plans'];
const legacyKeyErrors = [
  'Это не похоже на ключ webstudio Baddyy (он начинается с WSB1.).',
  'This does not look like a webstudio Baddyy key (it starts with WSB1.).'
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

function syncHome(root, language) {
  const title = root.querySelector('#start-title');
  const intro = title?.nextElementSibling;
  if (intro?.tagName !== 'P') return;
  const hero = title.closest('section');
  const ru = language === 'ru';
  hero.classList.add('baddyy-home-hero');
  replaceText(title, ru ? 'Соберите сайт.\nЗаберите исходники.' : 'Build a site.\nKeep the code.');
  replaceText(intro, ru ? `${templates.length} шаблонов с живыми демо. Скачайте готовый сайт в ZIP для своего хостинга.` :
    `${templates.length} templates with live demos. Download your site as a ZIP for your own hosting.`);
  let preview = hero.querySelector('.baddyy-home-preview');
  if (!preview) {
    preview = document.createElement('a');
    preview.className = 'baddyy-home-preview';
    preview.href = './?demo=template%3Acommerce-pace';
    preview.dataset.baddyyPreview = 'commerce-pace';
    preview.id = 'home-template-demo';

    const image = document.createElement('img');
    image.src = './assets/catalogue-2026/thumbnails/commerce-pace.webp';
    image.alt = '';
    image.width = 640;
    image.height = 320;
    image.decoding = 'async';

    const caption = document.createElement('span');
    caption.className = 'baddyy-home-preview-caption';
    const label = document.createElement('strong');
    const demo = document.createElement('span');
    caption.append(label, demo);
    preview.append(image, caption);
    hero.append(preview);
  }
  const caption = preview.lastElementChild;
  replaceText(caption.firstElementChild, 'PACE DISTRICT');
  replaceText(caption.lastElementChild, ru ? 'Смотреть демо →' : 'View demo →');
  let local = hero.querySelector('.baddyy-home-local');
  if (!local) {
    local = document.createElement('p');
    local.className = 'baddyy-home-local';
    hero.append(local);
  }
  replaceText(local, ru ? 'Проекты хранятся на этом устройстве.' : 'Projects stay on this device.');
}

function syncExportPlans(root, language) {
  const intro = root.querySelector('#start-title')?.nextElementSibling;
  if (intro?.tagName !== 'P') return;
  let list = intro.nextElementSibling;
  if (list?.dataset.projectGuidance !== 'export-plans') {
    list = document.createElement('ul');
    list.dataset.projectGuidance = 'export-plans';
    list.className = 'mx-auto mt-3 flex w-fit flex-wrap justify-center gap-2';
    for (const [target, format] of [['html', 'HTML + Tailwind'], ['php', 'PHP/SQLite'], ['next', 'Next.js']]) {
      const item = document.createElement('li');
      item.className = 'rounded-full border border-slate-700 bg-white px-3 py-1 text-sm';
      item.textContent = format + ' · ' + passportCopy(target, language).plan;
      list.append(item);
    }
    intro.after(list);
  }
  const label = language === 'ru' ? 'Минимальный тариф для экспорта' : 'Minimum export plan';
  if (list.getAttribute('aria-label') !== label) list.setAttribute('aria-label', label);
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
    syncDialogs(root, labels);
    syncHome(root, state.lang);
    syncExportPlans(root, state.lang);
    syncLimit(root, state, labels);
  }
  new MutationObserver(sync).observe(root, { childList: true, subtree: true, characterData: true });
  sync();
}
