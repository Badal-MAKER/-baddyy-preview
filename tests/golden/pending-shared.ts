// Контракт заявки v1 — временно, до единственной пересборки golden-эталонов (Шаг 5 плана, после «да» владельца).
// Общие runtime-файлы, изменённые на Шагах 2–3, сверяются по точным хешам: новая проверенная версия → хеш
// опубликованной версии (main). Все остальные файлы всех шаблонов по-прежнему сверяются байт в байт; любое
// другое изменение (или иная версия этих файлов) роняет тест. При пересборке эталонов файл удаляется.
import { NEXT_DATA_NOTE } from '../../src/export/next';
import SITE_JS_NEW from '../../src/export/assets/site.js?raw';
import CONTEXT_NEW from '../../src/core/render/context.ts?raw';
import SITE_JS_OLD from './pending/site.js.txt?raw';
import CONTEXT_OLD from './pending/context.ts.txt?raw';

/**
 * Step 4a: templates moved onto the lead contract. Their own output changes on purpose (form in site.forms, live
 * checkout/forms, lead-client in the page script), so the golden comparison skips exactly these ids until the single
 * re-baseline (Step 5), where the diff of each one is shown to the owner. Their behaviour is covered meanwhile by
 * tests/lead-contract-4a.test.ts. Every other template is still compared byte for byte.
 */
export const PENDING_TEMPLATES: readonly string[] = ['field-standard', 'object-mobile', 'sprint', 'lime-current', 'phase-shift', 'forgefield', 'vortex-labs', 'pop-arcade-studio'];

/** Shared sources that are copied into exports (also inside larger files, e.g. Next public/site.js): new → published copy. */
const COPIED: [string, string][] = [[SITE_JS_NEW, SITE_JS_OLD], [CONTEXT_NEW, CONTEXT_OLD]];

/** export path → { new sha256 (reviewed): published sha256 } */
const SHARED: Record<string, Record<string, string>> = {
  'inc/bootstrap.php': { 'b0a2d4efa0444cfd09caf91d685fec1d6525cf22a9a796f5e53cbb37b3dd45c5': 'd6239ee51e696a3ef2fe9b44072d7643209c9ed6dcbcefd2ab33ce9d1c769a00' },
  'api/form.php': { '1a283da9d8441b2289f6965fddb00e0b102600029e117d83c36502e1dc244015': 'cf4ca2051c4d26fc3a755c010c306971ab3aec57fccb760bc6e1eba4c3fe682a' },
  'admin/index.php': { 'aa9ac60cf2618ac4bd555c9ec6e11d8028680c02ad0ba0057c6243d8fa730aa1': 'dd0c31f3dbc2b46a2e8ac176132cc654b1e9a938037d7f1d15b01f65feff3c0d' },
  'lib/leads.ts': { 'ddf2f8748f12fe37886be08dc8349bc6e4c04e5a4279423aedfb79c35c88a26d': '0c5c1436352d79104c848da7ba28f51a7a698116ce9d11fcd4a43537cf712920' },
  'app/api/lead/route.ts': { '44b2bafc31b7b265676e003cef9c7f684fcf1ca6d0024011ff003016580238e5': 'dcb4637e9887fb2d8e530903f9f78c7ad4e474b3e5100f834a0546f69128f534' },
  'app/(admin)/admin/page.tsx': { '88c01b7f1975cd00a9d4ac671da7e1053ce53027d268d2ee1b2ee73bc27b068f': 'f56ad12eda561fe193b43cfe480a64a6aef5af453d9357b1d16191aec0fef2d9' },
  'app/(admin)/admin/leads.csv/route.ts': { '966c4ae55cd0d82495d6b4fa02e5a0ae9f70bbbd733555a4f6252ce8f45b720e': '604c0456db527d3a14161c3d28fb95fd1e0d7375af64a96d868ba279846996ec' },
};

/** Hash of an export file as the published catalogue had it, for files changed by the lead contract. */
export function publishedHash(target: string, path: string, content: string | Uint8Array, hash: (v: string | Uint8Array) => string): string {
  // Next.js README: the persistent-disk line (Step 2) is the only addition.
  if (target === 'next' && path === 'README.md' && typeof content === 'string') return hash(content.replace(NEXT_DATA_NOTE, ''));
  if (typeof content === 'string') for (const [now, published] of COPIED) if (content.includes(now)) content = content.split(now).join(published);
  const own = hash(content);
  return SHARED[path]?.[own] ?? own;
}
