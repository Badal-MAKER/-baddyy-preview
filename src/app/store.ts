/**
 * Studio state: projects (persisted through the platform adapter), the open project with undo/redo,
 * auto-save + auto-backup snapshots, editing mode and entitlements (single source of truth).
 */
import { useSyncExternalStore } from 'react';
import { AI_PRESETS, type AiConfig } from '../ai';
import { BillingService, entitlementsFor, FREE_STATE, requiredTier, type Entitlements, type Feature } from '../billing';
import {
  addSnapshot, applyGuardrails, blankTemplate, History, restoreSnapshot, templateById, uid,
  type GuardNote, type Mode, type Site, type Snapshot,
} from '../core';
import { createPlatform, type Platform, type ProjectMeta } from '../platform';
import { AccountProvider } from '../billing/providers/account';
import { displacedProject, editableProjects } from './project-access';
import { detectLang, type UiLang } from './i18n';
import { readProjectRecord } from './project-record';
import { materializeProjectState, readProjectRecord as readStoredProject, readProjectState, writeProjectRecord, type ProjectState } from '../workspace/project-state.js';
import { isProjectTransfer, readProjectTransfer, type EditableSite } from './project-transfer';
import { workspaceDialog } from '../workspace/workspace-dialog.js';
import { assertPhotosLoaded, ensurePhotos, recordTemplateId } from '../catalogue/photo-loader';
import { afterFirstScreen, loadCatalogue, needsCatalogueFirst } from './catalogue-loader';

export type { ProjectMeta } from '../platform';
export type Panel = 'inspector' | 'theme' | 'seo' | 'data' | 'ai' | 'qa' | 'export' | 'publish' | 'settings';

export interface AppState {
  ready: boolean;
  /** All catalogue templates are registered (see catalogue-loader.ts). */
  catalogue: boolean;
  platform: Platform | null;
  lang: UiLang;
  screen: 'projects' | 'editor';
  projects: ProjectMeta[];
  /** Projects the user chose to keep editable over the plan limit (most recent choice first). */
  editableSelection: string[];
  storageUnavailable: boolean;
  site: EditableSite | null;
  /** Как в main (79102d1): содержимое, оформление и режим проекта хранятся раздельно (`projectStateVersion: 1`). */
  projectState: ProjectState | null;
  mode: Mode;
  pageId: string;
  sectionId: string | null;
  locale: string;
  panel: Panel;
  device: 390 | 768 | 1280;
  notes: GuardNote[];
  snapshots: Snapshot[];
  saving: 'idle' | 'saving' | 'saved' | 'error';
  ent: Entitlements;
  paywall: { open: boolean; feature?: Feature };
  licenseOpen: boolean;
  ai: AiConfig;
  toast: string | null;
}

let state: AppState = {
  ready: false, catalogue: false, platform: null, lang: detectLang(), screen: 'projects', projects: [], editableSelection: [], storageUnavailable: false, site: null, projectState: null, mode: 'beginner',
  pageId: '', sectionId: null, locale: 'en', panel: 'inspector', device: 1280, notes: [], snapshots: [], saving: 'idle',
  ent: entitlementsFor(FREE_STATE), paywall: { open: false }, licenseOpen: false,
  ai: { baseUrl: AI_PRESETS[0].baseUrl, model: '', timeoutMs: 180_000 }, toast: null,
};
const listeners = new Set<() => void>();
let history: History | null = null;
export let billing: BillingService | null = null;
let notifyProjects = () => {};
let projectSession: {id: string; body: string} | null = null;
let pendingWrites = Promise.resolve(false);

/** Как `refreshProjects` в main: повторный вызов во время чтения ждёт то же чтение. */
export let refreshProjects: () => Promise<void> = async () => {};
function set(patch: Partial<AppState>) {
  const next = { ...state, ...patch };
  if (Object.hasOwn(patch, 'site')) {
    next.projectState = next.site ? readProjectState(next.site, next.mode) : null;
    next.site = next.projectState ? materializeProjectState(next.projectState) as EditableSite : null;
  } else if (next.projectState && next.mode !== state.mode) {
    next.projectState = { ...next.projectState, mode: next.mode === 'pro' ? 'pro' : 'simple' };
  }
  state = next;
  listeners.forEach((l) => l());
}
export const getState = () => state;
export function useApp<T>(sel: (s: AppState) => T): T {
  return useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => sel(state), () => sel(state));
}

const KEY = { index: 'projects-index', project: (id: string) => `project-${id}`, snaps: (id: string) => `snapshots-${id}`, settings: 'settings', billing: 'billing-state', license: 'license-key' };

export function toast(msg: string) {
  set({ toast: msg });
  setTimeout(() => { if (state.toast === msg) set({ toast: null }); }, 3500);
}

// ------------------------------------------------------------------ boot

/**
 * Как `tE` в main: сначала список проектов. Если хранилище не отвечает — экран с «Повторить» (storageUnavailable),
 * настройки и права читаются только после первого успешного чтения, поэтому зависшая база не держит запуск.
 */
export async function boot(): Promise<void> {
  const catalogue = (needsCatalogueFirst() ? loadCatalogue() : afterFirstScreen().then(loadCatalogue)).then(() => set({ catalogue: true }));
  if (needsCatalogueFirst()) await catalogue;
  const platform = await createPlatform();
  const s = platform.storage;
  const providers = platform.billingProviders();
  const accountOrigin = import.meta.env.VITE_BILLING_ACCOUNT_ORIGIN;
  if (accountOrigin) providers.push(new AccountProvider(accountOrigin, s));
  billing = new BillingService(providers[0]!, { load: () => s.get(KEY.billing), save: (v) => s.set(KEY.billing, v) }, providers.slice(1));
  let expiryTimer: ReturnType<typeof setTimeout> | undefined;
  function armExpiry() {
    clearTimeout(expiryTimer);
    const current = billing;
    const end = current?.billingState.expiresAt;
    if (!current || !end) return;
    const delay = Date.parse(end) - Date.now();
    if (!Number.isFinite(delay)) return;
    if (delay > 0) expiryTimer = setTimeout(armExpiry, Math.min(delay,2_147_000_000));
    else set({ ent: entitlementsFor(current.billingState) });
  }
  billing.subscribe((ent) => {
    // Entitlements changed (purchase, restore, licence, expiry): unlock instantly. Both editing modes are free.
    set({ ent });
    armExpiry();
  });
  window.addEventListener('focus', () => { void billing?.refresh(); });
  let refreshing: Promise<void> | null = null;
  let preferencesLoaded = false;
  async function loadPreferences() {
    if (preferencesLoaded) return;
    const raw = await s.get(KEY.settings);
    let settings: Partial<Pick<AppState, 'lang' | 'ai' | 'mode'>> = {};
    try { settings = (JSON.parse(raw ?? 'null') as typeof settings | null) ?? {}; } catch { /* повреждённые настройки = значения по умолчанию */ }
    const ent = await billing!.init();
    preferencesLoaded = true;
    set({
      ent, lang: settings.lang ?? state.lang,
      ai: { ...state.ai, baseUrl: platform.aiHint, ...(settings.ai ?? {}) },
      mode: settings.mode === 'pro' ? 'pro' : 'beginner',
    });
  }
  async function readProjects() {
    let projects: ProjectMeta[];
    try {
      projects = platform.projectStore ? await platform.projectStore.listProjects()
        : JSON.parse(await s.get(KEY.index) ?? '[]') as ProjectMeta[];
    } catch {
      set({ platform, ready: true, storageUnavailable: true });
      return;
    }
    await loadPreferences();
    // 'free-project' is the single choice saved by the first read-only version (Free only).
    let editableSelection: string[] = [];
    try { editableSelection = JSON.parse((await s.get('editable-projects')) || '[]'); } catch { /* corrupt: fall back to recency */ }
    if (!Array.isArray(editableSelection)) editableSelection = [];
    const legacy = await s.get('free-project');
    if (legacy && !editableSelection.includes(legacy)) editableSelection.push(legacy);
    set({ editableSelection: editableSelection.filter((x) => typeof x === 'string'), platform, ready: true, projects, storageUnavailable: false });
  }
  refreshProjects = () => {
    refreshing ??= readProjects().finally(() => { refreshing = null; });
    return refreshing;
  };
  await refreshProjects();
  notifyProjects = platform.watchProjects?.(() => void refreshProjects()) ?? (() => {});
}

/** Как `rA` в main: смена режима сразу сохраняет открытый проект (режим входит в его запись). */
export async function setPreferences(changes: Partial<Pick<AppState, 'lang' | 'ai' | 'mode'>>) {
  const modeChanged = Object.hasOwn(changes, 'mode') && changes.mode !== state.mode;
  set(changes);
  if (modeChanged && state.site) await flushSave();
  await state.platform?.storage.set(KEY.settings, JSON.stringify({ lang: state.lang, ai: state.ai, mode: state.mode })).catch(() => undefined);
}

export async function saveSettings(patch: Partial<Pick<AppState, 'lang' | 'ai' | 'mode'>>) {
  set(patch);
  // Settings stay in memory if the device storage refuses the write; the next change retries.
  await state.platform?.storage.set(KEY.settings, JSON.stringify({ lang: state.lang, ai: state.ai, mode: state.mode })).catch(() => undefined);
}

// ------------------------------------------------------------------ entitlements gate

/** Returns true when allowed; otherwise opens the Paywall for that feature. */
export function requireFeature(f: Feature): boolean {
  if (state.ent.can(f)) return true;
  set({ paywall: { open: true, feature: f } });
  return false;
}
export const openPaywall = (feature?: Feature) => set({ paywall: { open: true, feature } });
export const closePaywall = () => set({ paywall: { open: false } });
export const openLicense = (open = true) => set({ licenseOpen: open });
export { requiredTier };

// ------------------------------------------------------------------ projects

async function writeIndex(projects: ProjectMeta[]) {
  await state.platform!.storage.set(KEY.index, JSON.stringify(projects));
  set({ projects });
}

export async function createProject(site: Site): Promise<boolean> {
  assertPhotosLoaded(site);
  if (state.projects.length >= state.ent.limits.projects) { openPaywall(); toast(state.lang === 'ru' ? `Лимит проектов тарифа: ${state.ent.limits.projects}` : `Plan project limit: ${state.ent.limits.projects}`); return false; }
  // Imports and AI-generated sites obey the language limit too (audit F-BILL-4).
  if (site.meta.locales.length > state.ent.limits.locales) { openPaywall(); toast(state.lang === 'ru' ? `Тариф позволяет языков в проекте: ${state.ent.limits.locales}` : `Your plan allows ${state.ent.limits.locales} languages per project`); return false; }
  const s = { ...site, id: uid('prj') };
  try {
    const platform = state.platform!;
    const record = { id:s.id, name:s.meta.name, templateId:s.meta.templateId, updatedAt:s.meta.updatedAt };
    if (platform.projectStore) {
      const result = await platform.projectStore.createProject(s.id,{body:writeProjectRecord(readProjectState(s, state.mode)),record,limit:state.ent.limits.projects});
      set({projects:result.projects,storageUnavailable:false});
      if (result.status === 'limit') { openPaywall(); return false; }
      notifyProjects();
    } else {
      await platform.storage.set(KEY.project(s.id),writeProjectRecord(readProjectState(s, state.mode)));
      await writeIndex([record,...state.projects]);
    }
  } catch {
    toast(state.lang === 'ru' ? 'Не удалось сохранить новый проект на устройстве (хранилище браузера недоступно или переполнено). Освободите место и попробуйте ещё раз.' : 'Could not save the new project on this device (browser storage unavailable or full). Free some space and try again.');
    return false;
  }
  await openProject(s.id);
  return true;
}

export async function createFromTemplate(templateId: string, name?: string) {
  await loadCatalogue();
  const tpl = templateById(templateId);
  const locales = state.lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'];
  if (tpl) await ensurePhotos(tpl.id);
  return createProject(tpl ? tpl.build({ locales, name }) : blankTemplate(locales));
}

export async function importProject(json: string): Promise<string | null> {
  await loadCatalogue();
  try {
    const value: unknown = JSON.parse(json);
    const r = isProjectTransfer(value) ? readProjectTransfer(value) : readProjectRecord(value);
    if (!r.ok) return r.issues.slice(0, 3).map((i) => `${i.path}: ${i.message}`).join('\n');
    return await createProject(r.site) ? null : 'Project could not be imported';
  } catch (e) {
    return (e as Error).message;
  }
}

/** Over the plan's project limit the extra projects open read-only (never locked, never deleted). */
export function readOnlyProject(id: string, app = state): boolean {
  const limit = app.ent.limits.projects;
  return app.projects.length > limit && !editableProjects(app.projects, limit, app.editableSelection).has(id);
}

/** The project that becomes read-only if `id` is chosen for editing. */
export function displacedBy(id: string, app = state): string | null {
  return displacedProject(app.projects, app.ent.limits.projects, app.editableSelection, id);
}

export async function chooseEditableProject(id: string) {
  if (!state.platform || !state.projects.some((project) => project.id === id)) return;
  const selection = [id, ...editableProjects(state.projects, state.ent.limits.projects, state.editableSelection)].filter((x, i, all) => all.indexOf(x) === i)
    .slice(0, state.ent.limits.projects);
  try {
    await state.platform.storage.set('editable-projects', JSON.stringify(selection));
    set({ editableSelection: selection });
    notifyProjects();
  } catch {
    toast(state.lang === 'ru' ? 'Не удалось сохранить выбор.' : 'Could not save the selection.');
  }
}

export async function openProject(id: string) {
  await loadCatalogue();
  await pendingWrites;
  try {
    const raw = await state.platform!.storage.get(KEY.project(id));
    if (!raw) { toast('Project not found'); return; }
    // Запись хранит шаблон и изменения; сайт пересобирается из шаблона, поэтому сначала его фото (шаг 4).
    await ensurePhotos(recordTemplateId(raw));
    let legacyMode: Mode = state.mode;
    try {
      const choice = localStorage.getItem('baddyy-workspace-mode-v2:' + id);
      if (choice === 'simple' || choice === 'pro') legacyMode = choice === 'pro' ? 'pro' : 'beginner';
    } catch { /* storage optional */ }
    let record: { site: EditableSite; mode: Mode };
    try { record = readStoredProject(raw, id, legacyMode); } catch (error) { toast('Invalid project: ' + (error as Error).message); return; }
    const site = record.site;
    const snaps = await state.platform!.storage.get(KEY.snaps(id));
    lastSnapshot = 0;
    projectSession = {id,body:raw};
    history = new History(site);
    set({ site, mode: record.mode, screen: 'editor', pageId: site.pages[0]!.id, sectionId: null, locale: site.meta.defaultLocale, snapshots: snaps ? (JSON.parse(snaps) as Snapshot[]) : [], notes: [], saving: 'saved' });
  } catch (e) { toast((e as Error).message); }
}

/** Как main `nE`: ошибки не глушатся — их показывает DeleteProjectButton и оставляет диалог открытым. */
export async function deleteProject(id: string) {
  const platform = state.platform!;
  await pendingWrites;
  if (platform.projectStore) {
    const result = await platform.projectStore.deleteProject(id);
    set({projects:result.projects,storageUnavailable:false});
    notifyProjects();
  } else {
    await platform.storage.remove(KEY.project(id));
    await platform.storage.remove(KEY.snaps(id));
    await writeIndex(state.projects.filter((p) => p.id !== id));
  }
}

export async function duplicateProject(id: string) {
  await loadCatalogue();
  try {
    const raw = await state.platform!.storage.get(KEY.project(id));
    if (!raw) return;
    await ensurePhotos(recordTemplateId(raw));
    const { site } = readStoredProject(raw, id, state.mode);
    await createProject({ ...site, meta: { ...site.meta, name: site.meta.name + ' (copy)' } });
  } catch (e) { toast('Invalid project: ' + (e as Error).message); }
}

export async function closeProject() {
  if (state.site && !await flushSave() && !await workspaceDialog(state.lang === 'ru'
    ? 'Запись не подтверждена. Выйти без сохранения последних изменений?'
    : 'The write was not confirmed. Leave without saving the latest changes?')) return;
  projectSession = null;
  history = null;
  set({ screen: 'projects', site: null, sectionId: null });
}

// ------------------------------------------------------------------ editing

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let lastSnapshot = 0;

function persist(site: Site): Promise<boolean> {
  const platform = state.platform!;
  const session = projectSession;
  if (!session || session.id !== site.id || state.site !== site) return Promise.resolve(false);
  const current = () => projectSession === session && state.site === site;
  set({ saving: 'saving' });
  pendingWrites = pendingWrites.then(async () => {
    if (!current() || readOnlyProject(site.id)) return false;
    try {
      const body = writeProjectRecord(current() ? state.projectState! : readProjectState(site, state.mode));
      const now = Date.now();
      const snapshots = current() && now - lastSnapshot > 5 * 60_000 ? addSnapshot(state.snapshots, site, 'auto', 30) : undefined;
      if (platform.projectStore) {
        const result = await platform.projectStore.saveProject(site.id,{
          body,expectedBody:session.body,record:{name:site.meta.name,updatedAt:site.meta.updatedAt},
          snapshots:snapshots ? JSON.stringify(snapshots) : undefined,
        });
        set({projects:result.projects,storageUnavailable:false});
        if (result.status === 'missing') {
          if (projectSession === session) {
            projectSession = null; history = null;
            set({screen:'projects',site:null,sectionId:null,notes:[],snapshots:[],saving:'idle'});
            toast(state.lang === 'ru' ? 'Этот проект уже удалён.' : 'This project has already been deleted.');
          }
          return false;
        }
        if (result.status === 'conflict') throw new Error(state.lang === 'ru'
          ? 'Проект изменён в другой вкладке. Откройте его заново.' : 'Project changed in another tab. Reopen it.');
        if (result.status !== 'saved') throw new Error('Project save failed');
        notifyProjects();
      } else {
        if (await platform.storage.get(KEY.project(site.id)) !== session.body) throw new Error('Project changed on disk');
        await platform.storage.set(KEY.project(site.id),body);
        session.body = body;
        if (snapshots) await platform.storage.set(KEY.snaps(site.id),JSON.stringify(snapshots)).catch(() => undefined);
        await writeIndex(state.projects.map(x => x.id === site.id ? {...x,name:site.meta.name,updatedAt:site.meta.updatedAt} : x));
      }
      session.body = body;
      if (!current()) return false;
      if (snapshots) { lastSnapshot = now; set({snapshots}); }
      set({saving:'saved'});
      return true;
    } catch (error) {
      if (current()) {
        set({saving:'error'});
        toast(error instanceof Error ? error.message : 'Project save failed');
      }
      return false;
    }
  });
  return pendingWrites;
}

export async function flushSave(): Promise<boolean> {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (state.site && readOnlyProject(state.site.id)) return state.saving === 'saved';
  return state.site ? persist(state.site) : false;
}

export async function captureSavedExport() {
  const {site,platform,lang} = state;
  const session = projectSession;
  const changed = () => state.site !== site || projectSession !== session || state.saving !== 'saved';
  const invalid = () => new Error(lang === 'ru' ? 'Экспорт остановлен. Сохраните актуальную версию проекта и повторите.'
    : 'Export stopped. Save the current project and try again.');
  if (!site || !platform || !session || !await flushSave() || changed()) throw invalid();
  const body = session.body;
  const {projectState} = state;
  return {site, projectState, lang, async verify() {
    if (changed() || await platform.storage.get(KEY.project(site.id)) !== body || changed()) throw invalid();
  }};
}

/**
 * Apply an edit. Design Guardrails run in the editor with the 'safe' policy: they never cut texts, drop
 * items, change columns/colours or hide sections (that would silently lose user content) — such cases
 * are shown as warnings; destructive repairs happen only through an explicit Auto-Fix.
 * `transient` edits (typing) do not create an undo step.
 */
export function update(next: Site, opts: { transient?: boolean; guard?: boolean } = {}) {
  if (state.site && readOnlyProject(state.site.id)) return;
  let site: EditableSite = next;
  let notes = state.notes;
  if (opts.guard !== false && !opts.transient) {
    const g = applyGuardrails(next, state.mode, { policy: 'safe' });
    site = g.site;
    notes = g.notes;
  }
  if (state.site?.portableTransfer !== undefined) site = { ...site, portableTransfer: state.site.portableTransfer };
  if (history) { if (opts.transient) history.replace(site); else history.push(site); }
  set({ site, notes, saving: state.saving === 'error' ? 'error' : 'saving' }); // pending until the debounced write
  if (saveTimer) clearTimeout(saveTimer);
  const saved = state.site!; // set() rebuilds the site from projectState
  saveTimer = setTimeout(() => void persist(saved), 600);
}

export function undo() { if (state.site && readOnlyProject(state.site.id)) return; const s = history?.undo(); if (s) { set({ site: s }); void persist(state.site!); } }
export function redo() { if (state.site && readOnlyProject(state.site.id)) return; const s = history?.redo(); if (s) { set({ site: s }); void persist(state.site!); } }
export const canUndo = () => !!history?.canUndo;
export const canRedo = () => !!history?.canRedo;

export async function snapshotNow(label: string) {
  if (!state.site || readOnlyProject(state.site.id)) return;
  const snapshots = addSnapshot(state.snapshots, state.site, label, 30);
  set({ snapshots });
  const { platform, site } = state;
  const body = JSON.stringify(snapshots);
  await (platform!.projectStore
    ? platform!.projectStore.saveSnapshots(site!.id, body)
    : platform!.storage.set(KEY.snaps(site!.id), body)).catch(() => undefined);
}

export function rollback(id: string) {
  const s = restoreSnapshot(state.snapshots, id);
  if (s) { void snapshotNow('before-rollback'); update(s, { guard: false }); toast(state.lang === 'ru' ? 'Откат выполнен' : 'Rolled back'); }
}

export function setMode(mode: Mode) {
  void saveSettings({ mode });
  // Switching modes never rewrites the project: only the warnings are recomputed.
  if (state.site) set({ notes: applyGuardrails(state.site, mode, { policy: 'safe' }).notes.filter((n) => n.level === 'warning') });
}

/** From a Simple-start control that needs Flexible editing: switch (free on every plan) and say how to go back. */
export function goFlexible() {
  if (state.mode === 'pro') return;
  setMode('pro');
  toast(state.lang === 'ru' ? 'Включена «Гибкая настройка» — она бесплатна. Вернуться к «Простому старту» можно переключателем вверху.' : 'Flexible editing is on — it is free. Switch back to Simple start with the toggle at the top.');
}
export const select = (sectionId: string | null) => set({ sectionId, panel: sectionId ? 'inspector' : state.panel });
export const setPage = (pageId: string) => set({ pageId, sectionId: null });
export const setPanel = (panel: Panel) => set({ panel });
export const setDevice = (device: AppState['device']) => set({ device });
export const setLocale = (locale: string) => set({ locale });

export async function saveLicenseKey(key: string) { await state.platform!.storage.set(KEY.license, key); }
