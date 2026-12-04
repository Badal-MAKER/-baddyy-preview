/**
 * Windows desktop (Tauri 2). Only @tauri-apps/* packages are used here — never @capacitor/*.
 * Projects live in %APPDATA%\com.webstudiobaddyy.app\wsb; exports are written where the user chooses.
 */
import { save, open } from '@tauri-apps/plugin-dialog';
import { BaseDirectory, exists, mkdir, readDir, readFile, readTextFile, remove, writeFile, writeTextFile } from '@tauri-apps/plugin-fs';
import { fetch as tauriFetch } from '@tauri-apps/plugin-http';
import { openUrl } from '@tauri-apps/plugin-opener';
import { LicenseKeyProvider } from '../billing/providers/license';
import { SandboxProvider, sandboxEnabled } from '../billing/providers/sandbox';
import { safeKey } from './shared';
/** Owner's account page for licence holders (empty until VITE_PRODUCT_SITE is configured). */
const accountUrl = () => { const site = (import.meta.env.VITE_PRODUCT_SITE as string | undefined)?.replace(/\/+$/, ''); return site ? `${site}/account` : ''; };
import type { KeyValueStore, Platform, PlatformId } from './types';

const DIR = 'wsb';
const base = { baseDir: BaseDirectory.AppData };

function fsStore(): KeyValueStore {
  let ready: Promise<void> | null = null;
  const ensure = () => (ready ??= (async () => { if (!(await exists(DIR, base))) await mkdir(DIR, { ...base, recursive: true }); })());
  const file = (k: string) => `${DIR}/${safeKey(k)}.json`;
  return {
    async get(k) { await ensure(); return (await exists(file(k), base)) ? readTextFile(file(k), base) : null; },
    async set(k, v) { await ensure(); await writeTextFile(file(k), v, base); },
    async remove(k) { await ensure(); if (await exists(file(k), base)) await remove(file(k), base); },
    async keys(prefix = '') {
      await ensure();
      return (await readDir(DIR, base)).map((e) => e.name.replace(/\.json$/, '')).filter((n) => n.startsWith(safeKey(prefix)));
    },
  };
}

export async function createPlatform(): Promise<Platform> {
  const storage = fsStore();
  const os = navigator.userAgent.includes('Windows') ? 'windows' : navigator.userAgent.includes('Mac') ? 'macos' : 'linux';
  return {
    id: os as PlatformId,
    shell: 'tauri',
    storage,
    http: (input, init) => tauriFetch(input, init),
    corsFree: true,
    async saveFile(name, bytes) {
      const path = await save({ defaultPath: name, filters: [{ name: 'ZIP', extensions: ['zip'] }] });
      if (!path) return { how: 'cancelled' };
      await writeFile(path, bytes);
      return { how: 'file', path };
    },
    async pickFile(accept) {
      const path = await open({ multiple: false, directory: false, filters: [{ name: 'Files', extensions: accept.map((a) => a.replace(/^\./, '').replace(/^.*\//, '')) }] });
      if (!path || Array.isArray(path)) return null;
      const bytes = await readFile(path);
      const name = path.split(/[\\/]/).pop() ?? 'file';
      return { name, bytes, mime: name.endsWith('.json') ? 'application/json' : 'application/octet-stream' };
    },
    openExternal: (url) => openUrl(url),
    billingProviders: () => [...(sandboxEnabled() ? [new SandboxProvider()] : []), new LicenseKeyProvider(accountUrl(), () => storage.get('license-key'))],
    supportsLicenseKeys: true,
    aiHint: 'http://localhost:11434/v1',
  };
}
