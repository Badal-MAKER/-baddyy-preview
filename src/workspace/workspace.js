import { g as getState, ct as closeProject, aD as settings, av as plans, e as applySite, saveCurrentProject, captureSavedExport } from './core-api';
import { applyWorkspaceMode } from './workspace-mode.js';
import { restoreProjectState, showProjectData } from './project-state.js';
import { downloadProject } from './workspace-export.js';
import { localize, pick } from '../app/i18n';

const tabs = ['structure', 'canvas', 'panel'];
// Same key as CATALOGUE_RETURN in catalogue-view.js (kept literal so the editor does not load the catalogue module).
const CATALOGUE_RETURN = 'baddyy-catalogue-return';
const initialized = new WeakSet();

/** The catalogue view the open template came from (niche, search, page), so returning does not reset the filter. */
function catalogueSearch() {
  const next = new URLSearchParams({view: 'templates'});
  try {
    const saved = new URLSearchParams(sessionStorage.getItem(CATALOGUE_RETURN) || '');
    for (const key of ['niche', 'q', 'page']) if (saved.get(key)) next.set(key, saved.get(key));
  } catch {}
  return '?' + next;
}

function mountTools(nav) {
  const shell = nav.parentElement;
  initialized.add(nav);
  shell.classList.add('app-workspace-shell');
  shell.addEventListener('click', event => {
    const toggle = event.target.closest('button[aria-pressed]');
    if (!toggle || !toggle.closest('header')) return;
    const mode = toggle.dataset.editMode;
    if (mode !== 'beginner' && mode !== 'pro') return;
    event.stopPropagation();
    applyWorkspaceMode(mode === 'pro' ? 'pro' : 'simple');
  }, true);
  const tools = document.createElement('section');
  tools.dataset.baddyyEditorTools = '';
  const brand = document.createElement('span');
  brand.className = 'baddyy-brand-window baddyy-editor-brand';
  const brandImage = document.createElement('img');
  brandImage.src = './baddyy-logo.svg';
  brandImage.alt = 'Baddy site builder';
  brandImage.width = 713;
  brandImage.height = 176;
  brand.append(brandImage);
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
  const go = async catalogue => {
    if (!await closeProject()) return;
    const destination = new URL(location.href);
    destination.search = catalogue ? catalogueSearch() : '';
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
  add('data', () => {
    const {site, mode, lang, projectState} = getState();
    if (!site || mode !== 'pro') return;
    showProjectData(projectState, lang, async patch => {
      const current = getState().site;
      if (current?.id !== site.id) throw new Error(pick(lang, 'Открыт другой проект', 'A different project is open'));
      await applySite(restoreProjectState(patch, current));
      if (patch.mode === getState().projectState.mode) await saveCurrentProject();
      else await applyWorkspaceMode(patch.mode);
      if (getState().site?.id !== site.id || getState().saving !== 'saved') {
        throw new Error(pick(lang, 'Сохранение проекта не подтверждено. Повторите попытку.', 'Project save could not be confirmed. Please try again.'));
      }
    });
  });
  add('transfer', async () => {
    const {lang} = getState();
    try {
      const {site,verify} = await captureSavedExport();
      const api = globalThis.BaddyyTransfer;
      const {portableTransfer, ...native} = site;
      await api.download(api.pack('main',native,api.fromSite(native,portableTransfer),portableTransfer), verify);
    } catch (error) {
      status.textContent = (pick(lang, 'Ошибка переноса: ', 'Transfer error: ')) + error.message;
    }
  });
  const exportButton = add('export', async () => {
    const {site, ent, lang} = getState();
    if (!site || !ent.can('export.html')) return plans('export.html');
    try {
      exportButton.disabled = true;
      const saved = await captureSavedExport();
      await downloadProject(saved.site, saved.lang, saved.projectState.mode, saved.projectState, saved.verify);
      status.textContent = pick(lang, 'HTML готов к скачиванию.', 'HTML is ready to download.');
    } catch (error) {
      status.textContent = (pick(lang, 'Ошибка экспорта: ', 'Export failed: ')) + error.message;
    } finally {
      exportButton.disabled = false;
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
      ? {home:'На главную',catalogue:'← В каталог',language:'EN',plans:'Тарифы',data:'Данные проекта',transfer:'Перенос проекта',export:'Скачать HTML'}
      : localize(getState().lang, {home:'Home',catalogue:'← Catalogue',language:'RU',plans:'Plans',data:'Project data',transfer:'Export transfer',export:'Download HTML'});
    for (const button of nav.parentElement.querySelectorAll('[data-tool-label]')) {
      const text = labels[button.dataset.toolLabel];
      if (button.dataset.toolLabel === 'data') button.hidden = getState().mode !== 'pro';
      if (button.textContent !== text) button.textContent = text;
    }
  });
  observer.observe(document.getElementById('root') || document.body, {childList:true,subtree:true,characterData:true});
}
