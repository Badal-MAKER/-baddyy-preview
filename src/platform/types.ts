/**
 * Platform contract. Exactly ONE implementation is bundled per build:
 *   vite --mode windows → tauri.ts     (Windows desktop, Tauri 2)
 *   vite --mode mobile  → capacitor.ts (iOS / Android, Capacitor 8)
 *   default             → web.ts       (browser / PWA / tests)
 * The alias `@platform-impl` is resolved in vite.config.ts, so Tauri code never ships in the mobile
 * app and Capacitor code never ships in the Windows app (no dependency or file-API conflicts).
 */
import type { BillingProvider } from '../billing/providers/types';

export type PlatformId = 'web' | 'windows' | 'macos' | 'linux' | 'ios' | 'android';
export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export interface ProjectMeta { id: string; name: string; templateId: string; updatedAt: string }
export interface ProjectWriteResult { status: 'saved' | 'missing' | 'conflict' | 'limit'; projects: ProjectMeta[] }
export interface ProjectStore {
  listProjects(): Promise<ProjectMeta[]>;
  loadProject(id: string): Promise<{body: string | null; snapshots: string | null}>;
  createProject(id: string, changes: {body:string; record:ProjectMeta; limit:number}): Promise<ProjectWriteResult>;
  saveProject(id: string, changes: {body:string; expectedBody:string; record:Partial<ProjectMeta>; snapshotUpdate?: ProjectSnapshotUpdate}): Promise<ProjectWriteResult>;
  deleteProject(id: string): Promise<ProjectWriteResult>;
  saveSnapshots(id: string, expectedBody: string, update: ProjectSnapshotUpdate): Promise<ProjectWriteResult>;
}

export interface ProjectSnapshotUpdate { snapshots: string; expectedSnapshots: string | null }

export interface KeyValueStore {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
  keys(prefix?: string): Promise<string[]>;
}

export interface SaveResult {
  /** download = browser download; file = written to a user-chosen path; share = system share sheet. */
  how: 'download' | 'file' | 'share' | 'cancelled';
  path?: string;
}

export interface PickedFile { name: string; bytes: Uint8Array; mime: string }

export interface Platform {
  id: PlatformId;
  shell: 'web' | 'tauri' | 'capacitor';
  /** Persistent app storage (projects, settings, snapshots). */
  storage: KeyValueStore;
  projectStore?: ProjectStore;
  watchProjects?(refresh: () => void): () => void;
  /** HTTP transport for local AI and the domain wizard. */
  http: FetchLike;
  /** True when `http` is not subject to browser CORS (Tauri plugin-http, CapacitorHttp). */
  corsFree: boolean;
  /** Save an export (ZIP) the native way for this platform. */
  saveFile(name: string, bytes: Uint8Array, mime: string): Promise<SaveResult>;
  pickFile(accept: string[]): Promise<PickedFile | null>;
  openExternal(url: string): Promise<void>;
  /** Billing providers in priority order (store first). */
  billingProviders(): BillingProvider[];
  /** Windows licence keys are entered in the app (store builds use in-app purchases instead). */
  supportsLicenseKeys: boolean;
  /** Default AI base URL hint (localhost on desktop, LAN address on phones). */
  aiHint: string;
}
