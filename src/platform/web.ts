/** Browser / PWA implementation: IndexedDB storage, Blob download, plain fetch. */
import { LicenseKeyProvider } from '../billing/providers/license';
import { SandboxProvider, sandboxEnabled } from '../billing/providers/sandbox';
import type { BillingProvider } from '../billing/providers/types';
import { domPickFile } from './shared';
import { createProjectStorage, watchProjects } from './project-storage.js';
/** Owner's account page for licence holders (empty until VITE_PRODUCT_SITE is configured). */
const accountUrl = () => { const site = (import.meta.env.VITE_PRODUCT_SITE as string | undefined)?.replace(/\/+$/, ''); return site ? `${site}/account` : ''; };
import type { Platform } from './types';

export async function createPlatform(): Promise<Platform> {
  const storage = createProjectStorage();
  const sandbox = sandboxEnabled() ? [new SandboxProvider()] : [];
  const license = new LicenseKeyProvider(accountUrl(), () => storage.get('license-key'));
  return {
    id: 'web',
    shell: 'web',
    storage,
    projectStore: storage,
    watchProjects,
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
