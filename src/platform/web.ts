/** Browser / PWA implementation: IndexedDB storage, Blob download, plain fetch. */
import { LicenseKeyProvider } from '../billing/providers/license';
import { SandboxProvider, sandboxEnabled } from '../billing/providers/sandbox';
import type { BillingProvider } from '../billing/providers/types';
import { domPickFile, memoryStore } from './shared';
/** Owner's account page for licence holders (empty until VITE_PRODUCT_SITE is configured). */
const accountUrl = () => { const site = (import.meta.env.VITE_PRODUCT_SITE as string | undefined)?.replace(/\/+$/, ''); return site ? `${site}/account` : ''; };
import type { KeyValueStore, Platform } from './types';

function idbStore(): KeyValueStore {
  if (typeof indexedDB === 'undefined') return memoryStore();
  const db = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open('webstudio-baddyy', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('kv');
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  const tx = async <T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> => {
    const d = await db;
    return new Promise<T>((resolve, reject) => {
      const r = fn(d.transaction('kv', mode).objectStore('kv'));
      r.onsuccess = () => resolve(r.result);
      r.onerror = () => reject(r.error);
    });
  };
  const fallback = memoryStore();
  const guard = async <T>(p: () => Promise<T>, f: () => Promise<T>) => { try { return await p(); } catch { return f(); } };
  return {
    get: (k) => guard(async () => ((await tx('readonly', (s) => s.get(k))) as string | undefined) ?? null, () => fallback.get(k)),
    // Writes never fall back silently: a memory copy would look "saved" and vanish on reload (data loss).
    // The error reaches the editor, which keeps the edit and offers "retry".
    set: async (k, v) => { await tx('readwrite', (s) => s.put(v, k)); },
    remove: async (k) => { await tx('readwrite', (s) => s.delete(k)); },
    keys: (prefix = '') => guard(async () => ((await tx('readonly', (s) => s.getAllKeys())) as string[]).filter((k) => k.startsWith(prefix)), () => fallback.keys(prefix)),
  };
}

export async function createPlatform(): Promise<Platform> {
  const storage = idbStore();
  const sandbox = sandboxEnabled() ? [new SandboxProvider()] : [];
  const license = new LicenseKeyProvider(accountUrl(), () => storage.get('license-key'));
  return {
    id: 'web',
    shell: 'web',
    storage,
    http: (input, init) => globalThis.fetch(input, init),
    corsFree: false,
    async saveFile(name, bytes, mime) {
      const url = URL.createObjectURL(new Blob([bytes as BlobPart], { type: mime }));
      const a = Object.assign(document.createElement('a'), { href: url, download: name });
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
      return { how: 'download' };
    },
    pickFile: domPickFile,
    async openExternal(url) { window.open(url, '_blank', 'noopener'); },
    billingProviders: (): BillingProvider[] => [...sandbox, license],
    supportsLicenseKeys: true,
    aiHint: 'http://localhost:11434/v1',
  };
}
