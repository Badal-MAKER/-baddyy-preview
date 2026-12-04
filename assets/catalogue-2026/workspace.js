import { g as getState, ct as closeProject, aD as settings, av as plans } from '../index-BIh05mbW.js';
import { downloadProject } from './workspace-export.js';

const tabs = ['structure', 'canvas', 'panel'];
const initialized = new WeakSet();

function mountTools(nav) {
  const shell = nav.parentElement;
  initialized.add(nav);
  shell.classList.add('app-workspace-shell');
  const tools = document.createElement('section');
  tools.dataset.baddyyEditorTools = '';
  const brand = document.createElement('strong');
  brand.textContent = 'webstudio baddyy';
  const status = document.createElement('span');
  status.setAttribute('role', 'status');
  const add = (label, action) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'baddyy-native-tool';
    button.addEventListener('click', action);
    tools.append(button);
    button.dataset.toolLabel = label;
    return button;
  };
  const go = catalogue => {
    closeProject();
    const destination = new URL(location.href);
    destination.search = catalogue ? '?view=catalogue' : '';
    destination.hash = '';
    try {
      history.replaceState(history.state, '', destination);
      window.dispatchEvent(new PopStateEvent('popstate'));
    } catch {
      location.assign(destination);
    }
  };
  tools.append(brand);
  add('home', () => go(false));
  add('catalogue', () => go(true));
  add('language', () => settings({lang: getState().lang === 'ru' ? 'en' : 'ru'}));
  add('plans', () => plans());
  add('export', () => {
    const {site, ent, lang} = getState();
    if (!site || !ent.can('export.html')) return plans('export.html');
    try {
      downloadProject(site, lang);
      status.textContent = lang === 'ru' ? 'HTML готов к скачиванию.' : 'HTML is ready to download.';
    } catch (error) {
      status.textContent = (lang === 'ru' ? 'Ошибка экспорта: ' : 'Export failed: ') + error.message;
    }
  });
  tools.append(status);
  shell.prepend(tools);
  function select(tab) {
    shell.dataset.baddyyWorkspaceTab = tab;
    Array.from(nav.querySelectorAll('button'), (button, index) =>
      button.setAttribute('aria-pressed', String(tabs[index] === tab)));
  }
  nav.addEventListener('click', event => {
    const index = [...nav.querySelectorAll('button')].indexOf(event.target.closest('button'));
    if (index >= 0) select(tabs[index]);
  });
  const activeIndex = [...nav.querySelectorAll('button')].findIndex(button => button.classList.contains('text-indigo-300'));
  if (!matchMedia('(min-width: 768px)').matches) select(tabs[activeIndex] || 'canvas');
}

export function mountWorkspace() {
  const observer = new MutationObserver(() => {
    const nav = document.querySelector('nav[aria-label="Editor"]');
    if (!nav) return;
    if (!initialized.has(nav)) mountTools(nav);
    const labels = getState().lang === 'ru'
      ? {home:'На главную',catalogue:'← В каталог',language:'EN',plans:'Тарифы',export:'Скачать HTML'}
      : {home:'Home',catalogue:'← Catalogue',language:'RU',plans:'Plans',export:'Download HTML'};
    for (const button of nav.parentElement.querySelectorAll('[data-tool-label]')) {
      const text = labels[button.dataset.toolLabel];
      if (button.textContent !== text) button.textContent = text;
    }
  });
  observer.observe(document.getElementById('root') || document.body, {childList:true,subtree:true,characterData:true});
}
