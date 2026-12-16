// Verifies platform isolation (owner review №2, point 1): each production bundle contains only its own native SDK.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const read = (dir) => readdirSync(dir).flatMap((f) => { const p = join(dir, f); return statSync(p).isDirectory() ? read(p) : p.endsWith('.js') ? [readFileSync(p, 'utf8')] : []; }).join('\n');
const SIG = { tauri: /__TAURI_INTERNALS__|plugin:fs\|/, capacitor: /CapacitorHttp|registerPlugin\("Filesystem"|Capacitor\.getPlatform/, revenuecat: /PurchasesCapacitor|"Purchases"/ };
const expect = {
  'dist-windows': { tauri: true, capacitor: false, revenuecat: false },
  'dist-mobile': { tauri: false, capacitor: true, revenuecat: true },
  dist: { tauri: false, capacitor: false, revenuecat: false },
};
let failed = false;
for (const [dir, want] of Object.entries(expect)) {
  let js;
  try { js = read(dir); } catch { console.error(`✗ ${dir}: not built`); failed = true; continue; }
  for (const [sdk, should] of Object.entries(want)) {
    const has = SIG[sdk].test(js);
    const ok = has === should;
    if (!ok) failed = true;
    console.log(`${ok ? '✓' : '✗'} ${dir}: ${sdk} ${has ? 'present' : 'absent'} (expected ${should ? 'present' : 'absent'})`);
  }
  if (!js.includes('Baddy site builder')) { console.error(`✗ ${dir}: product name missing`); failed = true; }
}
process.exit(failed ? 1 : 0);
