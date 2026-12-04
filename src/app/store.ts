/**
 * Studio state: projects (persisted through the platform adapter), the open project with undo/redo,
 * auto-save + auto-backup snapshots, editing mode and entitlements (single source of truth).
 */
import { useSyncExternalStore } from 'react';
import { AI_PRESETS, type AiConfig } from '../ai';
import { BillingService, entitlementsFor, FREE_STATE, requiredTier, type Entitlements, type Feature } from '../billing';
import {
  addSnapshot, applyGuardrails, blankTemplate, History, parseSite, restoreSnapshot, serializeSite, templateById, uid,
  type GuardNote, type Mode, type Site, type Snapshot,
} from '../core';
import { createPlatform, type Platform } from '../platform';
import { detectLang, type UiLang } from './i18n';

export interface ProjectMeta { id: string; name: string; templateId: string; updatedAt: string }
export type Panel = 'inspector' | 'theme' | 'seo' | 'data' | 'ai' | 'qa' | 'export' | 'publish' | 'settings';

export interface AppState {
  ready: boolean;
  platform: Platform | null;
  lang: UiLang;
  screen: 'projects' | 'editor';
  projects: ProjectMeta[];
  site: Site | null;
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
  ready: false, platform: null, lang: detectLang(), screen: 'projects', projects: [], site: null, mode: 'beginner',
  pageId: '', sectionId: null, locale: 'en', panel: 'inspector', device: 1280, notes: [], snapshots: [], saving: 'idle',
  ent: entitlementsFor(FREE_STATE), paywall: { open: false }, licenseOpen: false,
  ai: { baseUrl: AI_PRESETS[0].baseUrl, model: '', timeoutMs: 180_000 }, toast: null,
};
const listeners = new Set<() => void>();
let history: History | null = null;
export let billing: BillingService | null = null;

function set(patch: Partial<AppState>) {
  state = { ...state, ...patch };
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

export async function boot(): Promise<void> {
  const platform = await createPlatform();
  const s = platform.storage;
  const [index, settings] = await Promise.all([s.get(KEY.index), s.get(KEY.settings)]);
  const parsedSettings = settings ? (JSON.parse(settings) as Partial<Pick<AppState, 'lang' | 'ai' | 'mode'>>) : {};
  const providers = platform.billingProviders();
  billing = new BillingService(providers[0]!, { load: () => s.get(KEY.billing), save: (v) => s.set(KEY.billing, v) }, providers.slice(1));
  billing.subscribe((ent) => {
    // Entitlements changed (purchase, restore, licence, expiry): unlock instantly; downgrade Pro mode if lost.
    set({ ent, mode: ent.can('mode.pro') ? state.mode : 'beginner' });
  });
  const ent = await billing.init();
  set({
    ready: true, platform, ent,
    projects: index ? (JSON.parse(index) as ProjectMeta[]) : [],
    lang: parsedSettings.lang ?? state.lang,
    ai: { ...state.ai, baseUrl: platform.aiHint, ...(parsedSettings.ai ?? {}) },
    mode: parsedSettings.mode === 'pro' && ent.can('mode.pro') ? 'pro' : 'beginner',
  });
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
  set({ projects });
  await state.platform!.storage.set(KEY.index, JSON.stringify(projects));
}

export async function createProject(site: Site): Promise<boolean> {
  if (state.projects.length >= state.ent.limits.projects) { openPaywall(); toast(state.lang === 'ru' ? `Лимит проектов тарифа: ${state.ent.limits.projects}` : `Plan project limit: ${state.ent.limits.projects}`); return false; }
  // Imports and AI-generated sites obey the language limit too (audit F-BILL-4).
  if (site.meta.locales.length > state.ent.limits.locales) { openPaywall(); toast(state.lang === 'ru' ? `Тариф позволяет языков в проекте: ${state.ent.limits.locales}` : `Your plan allows ${state.ent.limits.locales} languages per project`); return false; }
  const s = { ...site, id: uid('prj') };
  try {
    await state.platform!.storage.set(KEY.project(s.id), serializeSite(s));
    await writeIndex([{ id: s.id, name: s.meta.name, templateId: s.meta.templateId, updatedAt: s.meta.updatedAt }, ...state.projects]);
  } catch {
    toast(state.lang === 'ru' ? 'Не удалось сохранить новый проект на устройстве (хранилище браузера недоступно или переполнено). Освободите место и попробуйте ещё раз.' : 'Could not save the new project on this device (browser storage unavailable or full). Free some space and try again.');
    return false;
  }
  await openProject(s.id);
  return true;
}

export async function createFromTemplate(templateId: string, name?: string) {
  const tpl = templateById(templateId);
  const locales = state.lang === 'ru' ? ['ru', 'en'] : ['en', 'ru'];
  return createProject(tpl ? tpl.build({ locales, name }) : blankTemplate(locales));
}

export async function importProject(json: string): Promise<string | null> {
  try {
    const r = parseSite(JSON.parse(json));
    if (!r.ok) return r.issues.slice(0, 3).map((i) => `${i.path}: ${i.message}`).join('\n');
    await createProject(r.site);
    return null;
  } catch (e) {
    return (e as Error).message;
  }
}

export async function openProject(id: string) {
  const raw = await state.platform!.storage.get(KEY.project(id));
  if (!raw) { toast('Project not found'); return; }
  const r = parseSite(JSON.parse(raw));
  if (!r.ok) { toast(`Invalid project: ${r.issues[0]?.message}`); return; }
  const snaps = await state.platform!.storage.get(KEY.snaps(id));
  history = new History(r.site);
  set({ site: r.site, screen: 'editor', pageId: r.site.pages[0]!.id, sectionId: null, locale: r.site.meta.defaultLocale, snapshots: snaps ? (JSON.parse(snaps) as Snapshot[]) : [], notes: [], saving: 'saved' });
}

export async function deleteProject(id: string) {
  await state.platform!.storage.remove(KEY.project(id));
  await state.platform!.storage.remove(KEY.snaps(id));
  await writeIndex(state.projects.filter((p) => p.id !== id));
}

export async function duplicateProject(id: string) {
  const raw = await state.platform!.storage.get(KEY.project(id));
  if (!raw) return;
  const r = parseSite(JSON.parse(raw));
  if (r.ok) await createProject({ ...r.site, meta: { ...r.site.meta, name: `${r.site.meta.name} (copy)` } });
}

export function closeProject() {
  void flushSave();
  history = null;
  set({ screen: 'projects', site: null, sectionId: null });
}

// ------------------------------------------------------------------ editing

let saveTimer: ReturnType<typeof setTimeout> | null = null;
let lastSnapshot = 0;

async function persist(site: Site) {
  const p = state.platform!;
  set({ saving: 'saving' });
  try {
    await p.storage.set(KEY.project(site.id), serializeSite(site));
    if (Date.now() - lastSnapshot > 5 * 60_000) { // auto-backup every 5 minutes of editing
      lastSnapshot = Date.now();
      const snapshots = addSnapshot(state.snapshots, site, 'auto', 30);
      set({ snapshots });
      await p.storage.set(KEY.snaps(site.id), JSON.stringify(snapshots)).catch(() => undefined); // backup copy only; the project itself was saved above
    }
    await writeIndex(state.projects.map((x) => (x.id === site.id ? { ...x, name: site.meta.name, updatedAt: site.meta.updatedAt } : x)));
    set({ saving: 'saved' });
  } catch {
    // The edit stays in memory (editor and undo history); the header offers "retry".
    if (state.saving !== 'error') toast(state.lang === 'ru' ? 'Не удалось сохранить проект на устройстве. Изменения в редакторе сохранены — нажмите «повторить».' : 'Could not save the project on this device. Your changes are still in the editor — press "retry".');
    set({ saving: 'error' });
  }
}

export async function flushSave() {
  if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; }
  if (state.site) await persist(state.site);
}

/**
 * Apply an edit. Design Guardrails run in the editor with the 'safe' policy: they never cut texts, drop
 * items, change columns/colours or hide sections (that would silently lose user content) — such cases
 * are shown as warnings; destructive repairs happen only through an explicit Auto-Fix.
 * `transient` edits (typing) do not create an undo step.
 */
export function update(next: Site, opts: { transient?: boolean; guard?: boolean } = {}) {
  let site = next;
  let notes = state.notes;
  if (opts.guard !== false && !opts.transient) {
    const g = applyGuardrails(next, state.mode, { policy: 'safe' });
    site = g.site;
    notes = g.notes;
  }
  if (history) { if (opts.transient) history.replace(site); else history.push(site); }
  set({ site, notes, saving: state.saving === 'error' ? 'error' : 'saving' }); // pending until the debounced write
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => void persist(site), 600);
}

export function undo() { const s = history?.undo(); if (s) { set({ site: s }); void persist(s); } }
export function redo() { const s = history?.redo(); if (s) { set({ site: s }); void persist(s); } }
export const canUndo = () => !!history?.canUndo;
export const canRedo = () => !!history?.canRedo;

export async function snapshotNow(label: string) {
  if (!state.site) return;
  const snapshots = addSnapshot(state.snapshots, state.site, label, 30);
  set({ snapshots });
  await state.platform!.storage.set(KEY.snaps(state.site.id), JSON.stringify(snapshots)).catch(() => undefined); // snapshots are a convenience
}

export function rollback(id: string) {
  const s = restoreSnapshot(state.snapshots, id);
  if (s) { void snapshotNow('before-rollback'); update(s, { guard: false }); toast(state.lang === 'ru' ? 'Откат выполнен' : 'Rolled back'); }
}

export function setMode(mode: Mode) {
  if (mode === 'pro' && !requireFeature('mode.pro')) return;
  void saveSettings({ mode });
  // Switching modes never rewrites the project: only the warnings are recomputed.
  if (state.site) set({ notes: applyGuardrails(state.site, mode, { policy: 'safe' }).notes.filter((n) => n.level === 'warning') });
}

export const select = (sectionId: string | null) => set({ sectionId, panel: sectionId ? 'inspector' : state.panel });
export const setPage = (pageId: string) => set({ pageId, sectionId: null });
export const setPanel = (panel: Panel) => set({ panel });
export const setDevice = (device: AppState['device']) => set({ device });
export const setLocale = (locale: string) => set({ locale });

export async function saveLicenseKey(key: string) { await state.platform!.storage.set(KEY.license, key); }
