/**
 * Studio state: projects (persisted through the platform adapter), the open project with undo/redo,
 * auto-save + auto-backup snapshots, editing mode and entitlements (single source of truth).
 */
import { useSyncExternalStore } from 'react';
import { AI_PRESETS, bindAiKey, type AiConfig } from '../ai/client';
import { BillingService, entitlementsFor, FREE_STATE, requiredTier, type Entitlements, type Feature } from '../billing';
import {
  addSnapshot, applyGuardrails, blankTemplate, emptyCanvas, History, migrateTemplateSite, restoreSnapshot, TEMPLATES, uid,
  type GuardNote, type Mode, type Site, type Snapshot,
} from '../core';
import { createPlatform, type Platform, type ProjectMeta } from '../platform';
import { AccountProvider } from '../billing/providers/account';
import { displacedProject, editableProjects } from './project-access';
import { baseLang, detectLang, ensureUiLang, isUiLang, pick, translate, type UiLang } from './i18n';
import { readProjectRecord } from './project-record';
import { materializeProjectState, readProjectRecord as readStoredProject, readProjectState, writeProjectRecord, type ProjectState } from '../workspace/project-state.js';
import { isProjectTransfer, readProjectTransfer, type EditableSite } from './project-transfer';
import { workspaceDialog } from '../workspace/workspace-dialog.js';
import { assertPhotosLoaded, ensurePhotos, recordTemplateId } from '../catalogue/photo-loader';
import { describeTransfer, transferBusinessCore } from './business-core';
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
  saveError: string | null;
  ent: Entitlements;
  paywall: { open: boolean; feature?: Feature };
  licenseOpen: boolean;
  ai: AiConfig;
  toast: string | null;
  /** Stage 4: the report of a business-data transfer, shown in the editor until dismissed. */
  transferReport: string[] | null;
}

let state: AppState = {
  ready: false, catalogue: false, platform: null, lang: baseLang(detectLang()), screen: 'projects', projects: [], editableSelection: [], storageUnavailable: false, site: null, projectState: null, mode: 'beginner',
  pageId: '', sectionId: null, locale: 'en', panel: 'inspector', device: 1280, notes: [], snapshots: [], saving: 'idle', saveError: null,
  ent: entitlementsFor(FREE_STATE), paywall: { open: false }, licenseOpen: false,
  ai: { baseUrl: AI_PRESETS[0].baseUrl, model: '', timeoutMs: 180_000 }, toast: null, transferReport: null,
};
const listeners = new Set<() => void>();
let history: History | null = null;
export let billing: BillingService | null = null;
let notifyProjects = () => {};
let projectSession: {id: string; body: string; snapshots: string | null} | null = null;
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

const KEY = { index: 'projects-index', project: (id: string) => `project-${id}`, snaps: (id: string) => `snapshots-${id}`, settings: 'settings', billing: 'billing-state', license: 'license-key', netlify: (id: string) => `netlify-${id}` };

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
    const lang = await uiLangReady(isUiLang(settings.lang) ? settings.lang : detectLang());
    const ent = await billing!.init();
    preferencesLoaded = true;
    set({
      ent, lang,
      ai: bindAiKey({ ...state.ai, baseUrl: platform.aiHint, ...(settings.ai ?? {}) }),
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
/** Stage 7.2: an interface language with a dictionary is switched to once its chunk has loaded; offline → English. */
async function uiLangReady(lang: UiLang): Promise<UiLang> {
  return ensureUiLang(lang).then(() => lang, () => baseLang(lang));
}

export async function setPreferences(changes: Partial<Pick<AppState, 'lang' | 'ai' | 'mode'>>) {
  const modeChanged = Object.hasOwn(changes, 'mode') && changes.mode !== state.mode;
  if (changes.lang) changes = { ...changes, lang: await uiLangReady(changes.lang) };
  set(changes);
  if (modeChanged && state.site) await flushSave();
  await state.platform?.storage.set(KEY.settings, JSON.stringify({ lang: state.lang, ai: state.ai, mode: state.mode })).catch(() => undefined);
}

export async function saveSettings(patch: Partial<Pick<AppState, 'lang' | 'ai' | 'mode'>>) {
  if (patch.lang) patch = { ...patch, lang: await uiLangReady(patch.lang) };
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
  if (state.projects.length >= state.ent.limits.projects) { openPaywall(); toast(pick(state.lang, `Лимит проектов тарифа: ${state.ent.limits.projects}`, `Plan project limit: ${state.ent.limits.projects}`)); return false; }
  // Imports and AI-generated sites obey the language limit too (audit F-BILL-4).
  if (site.meta.locales.length > state.ent.limits.locales) { openPaywall(); toast(pick(state.lang, `Тариф позволяет языков в проекте: ${state.ent.limits.locales}`, `Your plan allows ${state.ent.limits.locales} languages per project`)); return false; }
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
    toast(pick(state.lang, 'Не удалось сохранить новый проект на устройстве (хранилище браузера недоступно или переполнено). Освободите место и попробуйте ещё раз.', 'Could not save the new project on this device (browser storage unavailable or full). Free some space and try again.'));
    return false;
  }
  await openProject(s.id);
  return true;
}

export async function createFromTemplate(templateId: string, name?: string) {
  await loadCatalogue();
  const tpl = TEMPLATES.find((template) => template.id === templateId)
    ?? (await import('../core/templates/library')).templateById(templateId);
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
    toast(pick(state.lang, 'Не удалось сохранить выбор.', 'Could not save the selection.'));
  }
}

/**
 * Stage 4 — Universal Business Data: a NEW project from `templateId` that takes the company core of the existing
 * project `fromId` (name, contacts, logo, social profiles, optionally the palette, request settings, integrations,
 * domain, /admin). The source project is not changed. The editor then shows what moved and what the template shows.
 */
export async function createFromTemplateWithBusiness(templateId: string, fromId: string, opts: { palette?: boolean } = {}): Promise<boolean> {
  await loadCatalogue();
  await pendingWrites;
  const lng = state.lang;
  try {
    const {projectStore, storage} = state.platform!;
    const raw = projectStore ? (await projectStore.loadProject(fromId)).body : await storage.get(KEY.project(fromId));
    if (raw === null) { toast(pick(lng, 'Проект с данными компании не найден', 'The project with the company data was not found')); return false; }
    await ensurePhotos(recordTemplateId(raw));
    const { site: from } = migrateTemplateSite(readStoredProject(raw, fromId, state.mode).site);
    const tpl = TEMPLATES.find((t) => t.id === templateId) ?? (await import('../core/templates/library')).templateById(templateId);
    if (!tpl) { toast(pick(lng, 'Шаблон не найден', 'Template not found')); return false; }
    await ensurePhotos(tpl.id);
    // The source as it was created (demo values that are not company data): catalogue template, starter skeleton or
    // empty canvas (its name depends on the interface language at creation, so both are known demo values).
    const sourceTemplate = TEMPLATES.find((t) => t.id === from.meta.templateId);
    const sourceDefault = sourceTemplate ? sourceTemplate.build({ locales: from.meta.locales })
      : from.meta.templateId === 'blank' ? blankTemplate(from.meta.locales)
      : from.meta.templateId === 'scratch' ? [emptyCanvas(from.meta.locales, 'My website'), emptyCanvas(from.meta.locales, 'Мой сайт')]
      : undefined;
    const locales = lng === 'ru' ? ['ru', 'en'] : ['en', 'ru'];
    const { site, report } = transferBusinessCore(from, tpl.build({ locales }), { palette: opts.palette, sourceDefault });
    if (!await createProject(site)) return false;
    set({ transferReport: describeTransfer(report, lng === 'ru').map((line) => translate(lng, line)) });
    return true;
  } catch (e) { toast((pick(lng, 'Не удалось перенести данные компании: ', 'Could not carry over the company data: ')) + (e as Error).message); return false; }
}

export function dismissTransferReport() { set({ transferReport: null }); }

export async function openProject(id: string) {
  await loadCatalogue();
  await pendingWrites;
  try {
    const {projectStore, storage} = state.platform!;
    const stored = projectStore ? await projectStore.loadProject(id)
      : {body: await storage.get(KEY.project(id)), snapshots: await storage.get(KEY.snaps(id))};
    const raw = stored.body;
    if (raw === null) { toast('Project not found'); return; }
    // Запись хранит шаблон и изменения; сайт пересобирается из шаблона, поэтому сначала его фото (шаг 4).
    await ensurePhotos(recordTemplateId(raw));
    const record = readStoredProject(raw, id, () => {
      const choice = localStorage.getItem('baddyy-workspace-mode-v2:' + id);
      if (choice === 'simple' || choice === 'pro') return choice === 'pro' ? 'pro' : 'beginner';
      return state.mode;
    });
    // Stage 3.3: the template upgrade runs on a copy and keeps every owner edit; Undo goes back to the site as stored.
    const upgrade = migrateTemplateSite(record.site);
    const site = upgrade.site;
    const snapshots: unknown = stored.snapshots === null ? [] : JSON.parse(stored.snapshots);
    if (!Array.isArray(snapshots) || snapshots.some(s => !s || typeof s.id !== 'string' ||
      typeof s.at !== 'string' || typeof s.label !== 'string' || !s.site || s.site.id !== id)) {
      throw new Error('Invalid project snapshots');
    }
    if (!readOnlyProject(id)) await import('./Editor');
    lastSnapshot = 0;
    projectSession = {id,body:raw,snapshots:stored.snapshots};
    history = new History(record.site);
    if (upgrade.status === 'migrated') history.push(site);
    set({ site, mode: record.mode, screen: 'editor', pageId: site.pages[0]!.id, sectionId: null, locale: site.meta.defaultLocale, snapshots, notes: [], saving: 'saved', saveError:null, transferReport: null });
    const lng = state.lang;
    if (upgrade.status === 'migrated') toast(pick(lng, `Шаблон обновлён до версии ${upgrade.to}; ваши правки сохранены (отменить — Undo). ${upgrade.applied.join(' ')}`, `Template upgraded to version ${upgrade.to}; your edits are kept (Undo reverts). ${upgrade.applied.join(' ')}`));
    else if (upgrade.status === 'newer') toast(pick(lng, `Сайт создан в более новой версии шаблона (${upgrade.from}); открыт без изменений.`, `The site was made with a newer template version (${upgrade.from}); opened unchanged.`));
    else if (upgrade.status === 'failed') toast(pick(lng, 'Обновление шаблона пропущено, сайт не изменён.', 'Template upgrade skipped; the site is unchanged.'));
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
  // The remembered Netlify site link (Stage 4.2, no secrets) goes with the project; the Netlify site itself stays in the user's account.
  await platform.storage.remove(KEY.netlify(id)).catch(() => undefined);
}

export async function duplicateProject(id: string) {
  await loadCatalogue();
  try {
    const {projectStore, storage} = state.platform!;
    const raw = projectStore ? (await projectStore.loadProject(id)).body : await storage.get(KEY.project(id));
    if (raw === null) { toast('Project not found'); return; }
    await ensurePhotos(recordTemplateId(raw));
    const { site } = migrateTemplateSite(readStoredProject(raw, id, state.mode).site);
    await createProject({ ...site, meta: { ...site.meta, name: site.meta.name + ' (copy)' } });
  } catch (e) { toast('Invalid project: ' + (e as Error).message); }
}

export async function closeProject() {
  if (state.site && state.saving !== 'saved' && !await flushSave() && !await workspaceDialog(pick(state.lang, 'Запись не подтверждена. Выйти без сохранения последних изменений?', 'The write was not confirmed. Leave without saving the latest changes?'))) return false;
  projectSession = null;
  history = null;
  set({ screen: 'projects', site: null, sectionId: null, saving:'idle', saveError:null });
  return true;
}

// ------------------------------------------------------------------ editing

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let lastSnapshot = 0;

function storageError(error: unknown) {
  if (error instanceof Error && error.name === 'QuotaExceededError') {
    return pick(state.lang, 'Хранилище браузера переполнено. Скачайте копию изменений или освободите место и повторите сохранение.', 'Browser storage is full. Download a recovery copy or free space and retry saving.');
  }
  return error instanceof Error ? error.message : 'Project save failed';
}

function projectWriteError(status: string) {
  const lng = state.lang;
  if (status === 'missing') return new Error(pick(lng, 'Проект удалён в другой вкладке.', 'The project was deleted in another tab.'));
  if (status === 'conflict') return new Error(pick(lng, 'Проект или резервные копии изменены в другой вкладке.', 'The project or its backups changed in another tab.'));
  return new Error(pick(lng, 'Не удалось сохранить проект.', 'Project save failed'));
}

function persist(site: Site): Promise<boolean> {
  const {platform, projectState} = state;
  const session = projectSession;
  if (!platform || !projectState || !session || session.id !== site.id || state.site !== site) return Promise.resolve(false);
  const current = () => projectSession === session && state.projectState === projectState;
  set({ saving: 'saving' });
  pendingWrites = pendingWrites.then(async () => {
    if (!current() || readOnlyProject(site.id)) return false;
    try {
      const body = writeProjectRecord(projectState);
      const now = Date.now();
      const snapshots = now - lastSnapshot > 5 * 60_000 ? addSnapshot(state.snapshots, site, 'auto', 30) : undefined;
      const snapshotBody = snapshots ? JSON.stringify(snapshots) : undefined;
      if (platform.projectStore) {
        const result = await platform.projectStore.saveProject(site.id,{
          body,expectedBody:session.body,record:{name:site.meta.name,updatedAt:site.meta.updatedAt},
          snapshotUpdate:snapshotBody === undefined ? undefined : {snapshots:snapshotBody, expectedSnapshots:session.snapshots},
        });
        set({projects:result.projects,storageUnavailable:false});
        if (result.status !== 'saved') throw projectWriteError(result.status);
        notifyProjects();
      } else {
        if (await platform.storage.get(KEY.project(site.id)) !== session.body) throw new Error('Project changed on disk');
        await platform.storage.set(KEY.project(site.id),body);
        session.body = body;
        if (snapshotBody !== undefined) await platform.storage.set(KEY.snaps(site.id),snapshotBody);
        await writeIndex(state.projects.map(x => x.id === site.id ? {...x,name:site.meta.name,updatedAt:site.meta.updatedAt} : x));
      }
      session.body = body;
      if (snapshotBody !== undefined && projectSession === session) {
        session.snapshots = snapshotBody;
        lastSnapshot = now;
        set({snapshots});
      }
      if (!current()) return false;
      set({saving:'saved', saveError:null});
      return true;
    } catch (error) {
      if (current()) {
        const message = storageError(error);
        set({saving:'error', saveError:message});
        toast(message);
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

export async function downloadRecoveryCopy() {
  const {site, projectState, platform} = state;
  if (!site || !projectState || !platform) return;
  try {
    const name = (site.meta.name.replace(/[^\p{L}\p{N}-]+/gu, '-') || 'baddyy') + '.recovery.json';
    await platform.saveFile(name, new TextEncoder().encode(writeProjectRecord(projectState)), 'application/json');
  } catch (error) { toast(storageError(error)); }
}

export async function captureSavedExport() {
  const {site,platform,lang,projectState} = state;
  const session = projectSession;
  const changed = () => state.projectState !== projectState || projectSession !== session || state.saving !== 'saved';
  const invalid = () => new Error(pick(lang, 'Экспорт остановлен. Сохраните актуальную версию проекта и повторите.', 'Export stopped. Save the current project and try again.'));
  if (!site || !platform || !session || !await flushSave() || changed()) throw invalid();
  const body = session.body;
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
  const { platform, site } = state;
  const session = projectSession;
  if (!platform || !site || !session || readOnlyProject(site.id)) return false;
  pendingWrites = pendingWrites.then(async () => {
    if (state.site !== site || projectSession !== session || readOnlyProject(site.id)) return false;
    try {
      const snapshots = addSnapshot(state.snapshots, site, label, 30);
      const body = JSON.stringify(snapshots);
      if (platform.projectStore) {
        const result = await platform.projectStore.saveSnapshots(site.id, session.body, {snapshots:body, expectedSnapshots:session.snapshots});
        if (result.status !== 'saved') throw projectWriteError(result.status);
      } else {
        await platform.storage.set(KEY.snaps(site.id), body);
      }
      session.snapshots = body;
      if (projectSession === session) set({snapshots});
      return true;
    } catch (error) {
      if (projectSession === session) toast(storageError(error));
      return false;
    }
  });
  return pendingWrites;
}

export async function rollback(id: string) {
  const site = state.site;
  const s = restoreSnapshot(state.snapshots, id);
  if (!s || !await snapshotNow('before-rollback') || state.site !== site) return;
  update(s, { guard: false });
  if (await flushSave()) toast(pick(state.lang, 'Откат выполнен', 'Rolled back'));
}

export function setMode(mode: Mode) {
  void setPreferences({ mode });
  if (state.site) set({ notes: applyGuardrails(state.site, mode, { policy: 'safe' }).notes.filter((n) => n.level === 'warning') });
}

/** From a Simple-start control that needs Flexible editing: switch (free on every plan) and say how to go back. */
export function goFlexible() {
  if (state.mode === 'pro') return;
  setMode('pro');
  toast(pick(state.lang, 'Включена «Гибкая настройка» — она бесплатна. Вернуться к «Простому старту» можно переключателем вверху.', 'Flexible editing is on — it is free. Switch back to Simple start with the toggle at the top.'));
}
export const select = (sectionId: string | null) => set({ sectionId, panel: sectionId ? 'inspector' : state.panel });
export const setPage = (pageId: string) => set({ pageId, sectionId: null });
export const setPanel = (panel: Panel) => set({ panel });
export const setDevice = (device: AppState['device']) => set({ device });
export const setLocale = (locale: string) => set({ locale });

export async function saveLicenseKey(key: string) { await state.platform!.storage.set(KEY.license, key); }
