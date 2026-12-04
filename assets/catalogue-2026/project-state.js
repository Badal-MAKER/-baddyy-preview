import { al as validateSite } from '../index-BIh05mbW.js';

function visitSections(site, fn) {
  const pages = Array.isArray(site.pages) ? site.pages : [];
  for (const page of pages) {
    for (const section of Array.isArray(page.sections) ? page.sections : []) fn(section);
  }
  if (site.layout?.header) fn(site.layout.header);
  if (site.layout?.footer) fn(site.layout.footer);
}

export function readProjectState(site, mode) {
  const contentData = structuredClone(site);
  const {theme, ...content} = contentData;
  const sections = Object.create(null);
  visitSections(content, section => {
    const {style, attrs} = section;
    if (style !== undefined || attrs !== undefined) sections[section.id] = {style, attrs};
    delete section.style;
    delete section.attrs;
  });
  return {
    templateId: site.meta.templateId,
    mode: mode === 'pro' ? 'pro' : 'simple',
    contentData: content,
    layoutOverrides: {theme, sections}
  };
}

export function restoreProjectState(state, current) {
  if (state?.templateId !== current.meta.templateId ||
      !['simple', 'pro'].includes(state.mode) ||
      !state.contentData || !state.layoutOverrides) {
    throw new Error('Invalid project data or mismatched template');
  }
  const site = structuredClone(state.contentData);
  site.id = current.id;
  if (!site.meta || site.meta.templateId !== current.meta.templateId) throw new Error('Mismatched template');
  site.theme = structuredClone(state.layoutOverrides.theme);
  const styles = state.layoutOverrides.sections;
  visitSections(site, section => {
    if (!styles || !Object.hasOwn(styles, section.id)) return;
    const override = styles[section.id];
    if (override?.style !== undefined) section.style = structuredClone(override.style);
    if (override?.attrs !== undefined) section.attrs = structuredClone(override.attrs);
  });
  const result = validateSite(site);
  if (!result.ok) {
    throw new Error(result.issues.slice(0, 4).map(issue => issue.path + ': ' + issue.message).join('\n'));
  }
  return result.site;
}

export function showProjectData(state, lang, save) {
  const ru = lang === 'ru';
  const dialog = document.createElement('dialog');
  dialog.className = 'baddyy-workspace-dialog baddyy-project-data';
  const header = document.createElement('h2');
  header.id = 'baddyy-project-data-title';
  header.textContent = ru ? 'Данные проекта' : 'Project data';
  dialog.setAttribute('aria-labelledby', header.id);
  const form = document.createElement('form');
  const editor = document.createElement('textarea');
  editor.setAttribute('aria-label', header.textContent + ' JSON');
  editor.spellcheck = false;
  editor.value = JSON.stringify(state, null, 2);
  const status = document.createElement('p');
  status.setAttribute('role', 'alert');
  const controls = document.createElement('div');
  controls.className = 'baddyy-action-buttons';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'baddyy-workspace-close';
  close.textContent = ru ? 'Отмена' : 'Cancel';
  close.onclick = () => dialog.close();
  const apply = document.createElement('button');
  apply.type = 'submit';
  apply.className = 'baddyy-workspace-choice';
  apply.textContent = ru ? 'Применить' : 'Apply';
  controls.append(close, apply);
  form.append(editor, status, controls);
  dialog.append(header, form);
  form.onsubmit = async event => {
    event.preventDefault();
    apply.disabled = true;
    try {
      await save(JSON.parse(editor.value));
      dialog.close();
    } catch (error) {
      status.textContent = error.message;
      apply.disabled = false;
    }
  };
  const previous = document.activeElement;
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (previous?.isConnected) previous.focus({preventScroll:true});
  }, {once:true});
  document.body.append(dialog);
  dialog.showModal();
}
