import { g as getState } from '../index-BIh05mbW.js';

// Each task opens the corresponding demo in the existing catalogue.
const tasks = [
  ['medical', 'IVA CLINIC', 'Показать услуги и запись в клинику', 'Show clinic services and appointments'],
  ['horeca', 'ATELIER TABLE', 'Показать меню и запрос брони', 'Show a menu and reservation enquiry'],
  ['agency', 'WAYWORD', 'Представить услуги и собрать бриф', 'Present services and collect a brief'],
  ['b2b', 'MERIDIAN COMMODITIES', 'Показать услуги поставщика', 'Present a supplier’s services'],
  ['saas', 'SWITCHYARD', 'Попробовать рабочий процесс SaaS', 'Try a SaaS workflow'],
  ['ecommerce', 'SIGNAL FORM', 'Дать покупателю собрать комплект', 'Let shoppers configure a bundle'],
  ['realestate', 'VARENNE RESIDENCES', 'Представить жилой проект', 'Showcase a residential development'],
  ['landing', 'OUTPOUR', 'Показать варианты продукта на лендинге', 'Show product options on a landing page'],
  ['education', 'PENCIL CITY', 'Показать программу обучения', 'Present a course programme'],
  ['media', 'AFTERSHIFT JOURNAL', 'Собрать материалы в журнал', 'Organise articles into a journal'],
  ['events', 'LIGHT CIRCUIT', 'Выбрать выступления в программе', 'Pick sessions from an event schedule'],
  ['portfolio', 'SOFT STRUCTURE', 'Показать портфолио по сериям', 'Present a portfolio by series'],
  ['linkinbio', 'ROUTE / MIRA', 'Собрать ссылки на одной странице', 'Collect links on one page']
];
const byId = new Map(tasks.map(task => [task[0], task]));
const root = document.getElementById('root');
const panel = document.createElement('div');
panel.className = 'baddyy-task-picks';

let shownLanguage;
let selectedTask = queryTask();
let activeTask;
let demoWasOpen = false;
function queryTask() {
  const id = new URL(location.href).searchParams.get('demo');
  return byId.has(id) ? id : null;
}
function taskUrl(id) {
  const url = new URL(location.href);
  url.searchParams.set('demo', id);
  url.hash = 'templates';
  return url;
}
function taskList(list, ru) {
  const ul = document.createElement('ul');
  ul.className = 'baddyy-task-list';
  for (const [id, title, russian, english] of list) {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = taskUrl(id);
    link.dataset.catalogueDemo = id;
    const label = document.createElement('strong');
    label.textContent = ru ? russian : english;
    const hint = document.createElement('span');
    hint.textContent = (ru ? 'Демо · ' : 'Demo · ') + title;
    link.append(label, hint);
    item.append(link);
    ul.append(item);
  }
  return ul;
}
function renderTasks(language) {
  const ru = language === 'ru';
  const heading = document.createElement('h3');
  heading.textContent = ru ? 'Начните с задачи' : 'Start with a task';
  const more = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = ru ? 'Ещё 10 задач' : '10 more tasks';
  more.append(summary, taskList(tasks.slice(3), ru));
  const example = document.createElement('a');
  example.href = './example-html.html';
  example.className = 'mt-3 inline-flex font-semibold underline underline-offset-2';
  example.textContent = ru ? 'Пример HTML-экспорта' : 'HTML export example';
  panel.replaceChildren(heading, taskList(tasks.slice(0, 3), ru), more, example);
}
function openSelectedTask(catalogue) {
  if (!selectedTask) return;
  const [id, title] = byId.get(selectedTask);
  const niche = catalogue.querySelector('section[aria-labelledby="niche-' + id + '"]');
  const demo = [...(niche?.querySelectorAll('button[aria-label]') ?? [])].find(button => {
    const label = button.getAttribute('aria-label');
    return label === 'View demo: ' + title || label === 'Смотреть демо: ' + title;
  });
  if (demo) {
    activeTask = selectedTask;
    selectedTask = null;
    demoWasOpen = false;
    demo.click();
    return;
  }
  const all = catalogue.querySelector('[role="group"] button[aria-pressed]');
  if (all?.getAttribute('aria-pressed') === 'false') all.click();
}
function clearClosedDemoLink() {
  if (!activeTask) return;
  const [, title] = byId.get(activeTask);
  const open = [...root.querySelectorAll('[role="dialog"]')].some(dialog => {
    const label = dialog.getAttribute('aria-label');
    return label === 'Demo: ' + title || label === 'Демо: ' + title;
  });
  if (open) {
    demoWasOpen = true;
  } else if (demoWasOpen) {
    if (queryTask() === activeTask) {
      const url = new URL(location.href);
      url.searchParams.delete('demo');
      try { history.replaceState(history.state, '', url); } catch {}
    }
    activeTask = null;
    demoWasOpen = false;
  }
}
function sync() {
  clearClosedDemoLink();
  const catalogue = root.querySelector('#templates');
  const heading = catalogue?.querySelector('h2');
  if (!heading) return;
  const language = getState().lang;
  if (language !== shownLanguage) {
    renderTasks(language);
    shownLanguage = language;
  }
  if (panel.previousElementSibling !== heading) heading.after(panel);
  openSelectedTask(catalogue);
}

panel.addEventListener('click', event => {
  const link = event.target.closest('a[data-catalogue-demo]');
  if (!link || event.defaultPrevented || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const url = taskUrl(link.dataset.catalogueDemo);
  try { if (location.href !== url.href) history.pushState(null, '', url); } catch {}
  selectedTask = link.dataset.catalogueDemo;
  sync();
});
window.addEventListener('popstate', () => { selectedTask = queryTask(); sync(); });
new MutationObserver(sync).observe(root, { childList: true, subtree: true, characterData: true });
sync();
