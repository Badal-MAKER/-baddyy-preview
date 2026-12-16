/**
 * iOS / Android (Capacitor 8). Only @capacitor/* and @revenuecat/* are used here — never @tauri-apps/*.
 * Exports are written with the native Filesystem API and handed to the system Share sheet
 * (Save to Files, AirDrop, Google Drive, mail …) — not a browser download.
 */
import { Capacitor, CapacitorHttp } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { RevenueCatProvider } from '../billing/providers/revenuecat';
import { AccountProvider } from '../billing/providers/account';
import { SandboxProvider, sandboxEnabled } from '../billing/providers/sandbox';
import type { BillingProvider } from '../billing/providers/types';
import { bytesToBase64, domPickFile, safeKey } from './shared';
import type { FetchLike, KeyValueStore, Platform } from './types';

const DIR = 'wsb';

function fsStore(): KeyValueStore {
  const path = (k: string) => `${DIR}/${safeKey(k)}.json`;
  return {
    async get(k) {
      try { return (await Filesystem.readFile({ path: path(k), directory: Directory.Data, encoding: Encoding.UTF8 })).data as string; } catch { return null; }
    },
    async set(k, v) { await Filesystem.writeFile({ path: path(k), data: v, directory: Directory.Data, encoding: Encoding.UTF8, recursive: true }); },
    async remove(k) { try { await Filesystem.deleteFile({ path: path(k), directory: Directory.Data }); } catch { /* already gone */ } },
    async keys(prefix = '') {
      try {
        const { files } = await Filesystem.readdir({ path: DIR, directory: Directory.Data });
        return files.map((f) => f.name.replace(/\.json$/, '')).filter((n) => n.startsWith(safeKey(prefix)));
      } catch { return []; }
    },
  };
}

/** Native HTTP (no WebView CORS) — reaches Ollama/LM Studio on the LAN and DNS-over-HTTPS. */
const nativeFetch: FetchLike = async (input, init = {}) => {
  const headers: Record<string, string> = {};
  new Headers(init.headers).forEach((v, k) => { headers[k] = v; });
  let data: unknown;
  if (typeof init.body === 'string') { try { data = JSON.parse(init.body); } catch { data = init.body; } }
  const res = await CapacitorHttp.request({ url: input, method: (init.method ?? 'GET').toUpperCase(), headers, data, connectTimeout: 10_000, readTimeout: 180_000 });
  const body = typeof res.data === 'string' ? res.data : JSON.stringify(res.data ?? null);
  return new Response(res.status === 204 ? null : body, { status: res.status, headers: res.headers });
};

export async function createPlatform(): Promise<Platform> {
  const os = Capacitor.getPlatform() === 'ios' ? 'ios' : 'android';
  const env = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};
  const rcKey = (os === 'ios' ? env.VITE_RC_IOS_KEY : env.VITE_RC_ANDROID_KEY) ?? '';
  const storage = fsStore();
  const origin = env.VITE_BILLING_ACCOUNT_ORIGIN;
  const guestReader = origin ? new AccountProvider(origin,storage,'guest-reader') : null;
  let creating: Promise<string> | undefined;
  async function ensureGuest() {
    if (!origin || !guestReader) throw Error('Billing is not configured');
    const stored = await storage.get('guest-identity');
    if (stored) {
      const identity=JSON.parse(stored);
      await storage.set('guest-reader',identity.token);
      return identity.appUser as string;
    }
    const response = await fetch(new URL('/billing/guest',origin),{method:'POST'});
    if (!response.ok) throw Error('Store synchronization unavailable');
    const identity=await response.json();
    await storage.set('guest-identity', JSON.stringify(identity));
    await storage.set('guest-reader', identity.token);
    return identity.appUser as string;
  }
  return {
    id: os,
    shell: 'capacitor',
    storage,
    http: nativeFetch,
    corsFree: true,
    async saveFile(name, bytes) {
      // 1) Native file in the app cache → 2) system share sheet (Save to Files / Drive / mail …).
      const written = await Filesystem.writeFile({ path: `exports/${name}`, data: bytesToBase64(bytes), directory: Directory.Cache, recursive: true });
      const { value: canShare } = await Share.canShare();
      if (canShare) {
        try {
          await Share.share({ title: name, text: 'Baddy site builder export', files: [written.uri], dialogTitle: 'Baddy site builder' });
          return { how: 'share', path: written.uri };
        } catch (e) {
          if (/cancel/i.test(String((e as Error)?.message))) return { how: 'cancelled' };
        }
      }
      // No share sheet available: keep a copy in the app's Documents folder (visible in Files on iOS).
      const doc = await Filesystem.writeFile({ path: `webstudio Baddyy/${name}`, data: bytesToBase64(bytes), directory: Directory.Documents, recursive: true });
      return { how: 'file', path: doc.uri };
    },
    pickFile: domPickFile,
    async openExternal(url) { window.open(url, '_system'); },
    billingProviders: (): BillingProvider[] => [
      ...(sandboxEnabled() ? [new SandboxProvider()] : []),
      new RevenueCatProvider(rcKey, os, undefined, () => creating ??= ensureGuest().finally(()=>{creating=undefined;}), async () => guestReader?.refresh() ?? null),
    ],
    supportsLicenseKeys: false,
    aiHint: 'http://192.168.1.10:11434/v1',
  };
}
