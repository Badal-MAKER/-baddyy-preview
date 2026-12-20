import * as core from './core-api';
import { pick } from '../app/i18n';

export function workspaceCoreExport(name, type = 'function') {
  const member = core[name];
  if (typeof member !== type) {
    throw new Error('Baddyy core contract: expected export "' + name + '" (' + type + ') in index-BIh05mbW.js');
  }
  return member;
}

const isRecord = value => value !== null && typeof value === 'object' && !Array.isArray(value);
const isID = value => typeof value === 'string' && value.trim().length > 0;

function visitSections(site, visit) {
  const seen = new Set();
  function visitSection(section, path) {
    if (!isRecord(section) || !isID(section.id)) throw new Error(path + ': invalid section ID');
    if (seen.has(section.id)) throw new Error(path + ': duplicate section ID ' + section.id);
    seen.add(section.id);
    visit(section);
  }
  if (!Array.isArray(site.pages)) throw new Error('pages: expected an array');
  site.pages.forEach((page, index) => {
    if (!Array.isArray(page?.sections)) throw new Error('pages.' + index + '.sections: expected an array');
    page.sections.forEach((section, i) => visitSection(section, 'pages.' + index + '.sections.' + i));
  });
  for (const key of ['header', 'footer']) {
    if (site.layout?.[key] != null) visitSection(site.layout[key], 'layout.' + key);
  }
}

function assertState(state) {
  if (!isRecord(state) || !isID(state.templateId)) throw new Error('templateId: invalid project template');
  if (!['simple', 'pro'].includes(state.mode)) throw new Error('mode: expected simple or pro');
  if (!isRecord(state.contentData) || state.contentData.meta?.templateId !== state.templateId) {
    throw new Error('contentData.meta.templateId: does not match the project template');
  }
  if (!isRecord(state.layoutOverrides) || !isRecord(state.layoutOverrides.theme)) {
    throw new Error('layoutOverrides.theme: expected an object');
  }
  if (state.layoutOverrides.sections !== undefined && !isRecord(state.layoutOverrides.sections)) {
    throw new Error('layoutOverrides.sections: expected an object');
  }
}

export function readProjectState(site, mode) {
  if (!isRecord(site) || !isID(site.meta?.templateId)) throw new Error('meta.templateId: invalid project template');
  const {theme, ...content} = structuredClone(site);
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

export function materializeProjectState(state, id = state?.contentData?.id) {
  assertState(state);
  if (!isID(id)) throw new Error('id: invalid project ID');
  const site = structuredClone(state.contentData);
  site.id = id;
  const {theme, sections} = state.layoutOverrides;
  site.theme = structuredClone(theme);
  visitSections(site, section => {
    if (!sections || !Object.hasOwn(sections, section.id)) return;
    const override = sections[section.id];
    if (!isRecord(override)) throw new Error('layoutOverrides.sections.' + section.id + ': expected an object');
    if (override.style !== undefined) section.style = structuredClone(override.style);
    if (override.attrs !== undefined) section.attrs = structuredClone(override.attrs);
  });
  return site;
}

function checkedSite(site, context) {
  const result = workspaceCoreExport('validateSite')(site);
  if (result?.ok && isRecord(result.site)) return result.site;
  const issues = Array.isArray(result?.issues) ? result.issues : [];
  const details = issues.slice(0, 50).map(issue => {
    const path = Array.isArray(issue?.path) ? issue.path.join('.') : issue?.path;
    return (path || 'site') + ': ' + (issue?.message || 'invalid value');
  });
  const error = new Error(context + (details.length ? '\n' + details[0] : ''));
  error.heading = context;
  error.details = details;
  error.remaining = issues.length - details.length;
  throw error;
}

export function restoreProjectState(state, current) {
  if (!isID(current?.meta?.templateId) || state?.templateId !== current.meta.templateId) {
    throw new Error('templateId: does not match the open project');
  }
  const site = materializeProjectState(state, current.id);
  return applyLegacyDefaults(site, checkedSite(site, 'Invalid project data'));
}

export function applyLegacyDefaults(data, validated) {
  if (Array.isArray(validated)) {
    if (!Array.isArray(data)) return validated;
    const merged = data.slice();
    validated.forEach((value, index) => {
      merged[index] = applyLegacyDefaults(data[index], value);
    });
    return merged;
  }
  if (isRecord(validated)) {
    const original = isRecord(data) ? data : {};
    return {...original, ...Object.fromEntries(Object.entries(validated).map(([key, value]) =>
      [key, applyLegacyDefaults(Object.hasOwn(original, key) ? original[key] : undefined, value)]))};
  }
  return validated;
}

export function readProjectRecord(json, id, legacyMode) {
  if (!isID(id)) throw new Error('id: invalid project ID');
  let record;
  try {
    record = JSON.parse(json);
  } catch (cause) {
    throw new Error('Invalid stored project JSON: ' + cause.message, {cause});
  }
  if (!isRecord(record)) throw new Error('Stored project: expected an object');
  if (Object.hasOwn(record, 'projectStateVersion')) {
    if (record.projectStateVersion !== 1) throw new Error('Unsupported projectStateVersion: ' + record.projectStateVersion);
    const state = record.projectState;
    const site = restoreProjectState(state, {id, meta:{templateId:state?.templateId}});
    return {site, mode:state.mode === 'pro' ? 'pro' : 'beginner'};
  }
  const source = {...record, id};
  const site = applyLegacyDefaults(source, checkedSite(source, 'Invalid legacy site'));
  const mode = typeof legacyMode === 'function' ? legacyMode() : legacyMode;
  return {site, mode:mode === 'pro' ? 'pro' : 'beginner'};
}

export function writeProjectRecord(projectState) {
  assertState(projectState);
  return JSON.stringify({projectStateVersion:1, projectState});
}

export function showProjectData(state, lang, save) {
  const previous = document.activeElement;
  const dialog = document.createElement('dialog');
  dialog.className = 'baddyy-workspace-dialog baddyy-project-data';
  const header = document.createElement('h2');
  header.id = 'baddyy-project-data-title';
  header.textContent = pick(lang, 'Данные проекта', 'Project data');
  dialog.setAttribute('aria-labelledby', header.id);
  const form = document.createElement('form');
  const editor = document.createElement('textarea');
  editor.setAttribute('aria-label', header.textContent + ' JSON');
  editor.spellcheck = false;
  editor.value = JSON.stringify(state, null, 2);
  const status = document.createElement('div');
  status.className = 'baddyy-project-errors';
  status.setAttribute('role', 'alert');
  status.tabIndex = -1;

  function showError(error) {
    const message = document.createElement('p');
    message.textContent = error.heading || (error instanceof Error ? error.message : String(error));
    status.replaceChildren(message);
    if (!Array.isArray(error.details) || !error.details.length) return;
    const list = document.createElement('ul');
    for (const detail of error.details) {
      const item = document.createElement('li');
      item.textContent = detail;
      list.append(item);
    }
    status.append(list);
    if (error.remaining) {
      const more = document.createElement('p');
      more.textContent = (pick(lang, 'Ещё ошибок: ', 'Additional issues: ')) + error.remaining;
      status.append(more);
    }
  }
  const controls = document.createElement('div');
  controls.className = 'baddyy-action-buttons';
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'baddyy-workspace-close';
  close.textContent = pick(lang, 'Отмена', 'Cancel');
  close.onclick = () => dialog.close();
  const apply = document.createElement('button');
  apply.type = 'submit';
  apply.className = 'baddyy-workspace-choice';
  apply.textContent = pick(lang, 'Применить', 'Apply');
  controls.append(close, apply);
  form.append(editor, status, controls);
  dialog.append(header, form);
  let saving = false;
  dialog.addEventListener('cancel', event => {
    if (saving) event.preventDefault();
  });
  form.onsubmit = async event => {
    event.preventDefault();
    if (saving) return;
    let data;
    try {
      data = JSON.parse(editor.value);
    } catch (error) {
      status.textContent = (pick(lang, 'Ошибка JSON: ', 'Invalid JSON: ')) + error.message;
      editor.setAttribute('aria-invalid', 'true');
      editor.focus();
      return;
    }
    editor.removeAttribute('aria-invalid');
    status.replaceChildren();
    saving = true;
    apply.disabled = close.disabled = editor.readOnly = true;
    form.setAttribute('aria-busy', 'true');
    try {
      await save(data);
      dialog.close();
    } catch (error) {
      showError(error ?? new Error(pick(lang, 'Ошибка сохранения', 'Save failed')));
      status.focus();
    } finally {
      saving = false;
      apply.disabled = close.disabled = editor.readOnly = false;
      form.removeAttribute('aria-busy');
    }
  };
  dialog.addEventListener('close', () => {
    dialog.remove();
    if (previous?.isConnected) previous.focus({preventScroll:true});
  }, {once:true});
  document.body.append(dialog);
  dialog.showModal();
}
