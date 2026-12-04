// Part 6.8 — excluded material in the final build and in test ZIPs.
// Exported sites (ZIP contents) must contain none of it. The app bundle legitimately contains the
// fingerprints of withdrawn material (src/core/provenance.ts, used to block such exports) and the stop
// list nowhere else; every hit in the bundle must sit inside that fingerprint list. The release bundle
// must not contain the test plan switcher.
//   node scripts/scan-excluded.mjs <release-dist> <dir-with-zips> [<more dirs>…]
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { unzipSync } from 'fflate';

const [DIST, ...ZIPDIRS] = process.argv.slice(2);
const DENY = ['Mendeleev', 'Jakarta', 'Yerevan', 'Джакарт', 'Ереван', 'Northline Trade', 'Arman Petrosyan', 'Flowboard', 'Ledgerly', 'Codepath', 'Lisbon Congress Centre', 'Contoso', 'Northwind', 'Fabrikam', 'Globex', 'Initech', 'SOC 2', 'ISO 27001', '#0D7A70', '#128C7E', '#B5E23B'];
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : [p]; });
let bad = 0;
let zipBad = 0;

// 1) release bundle
const js = files(DIST).filter((f) => /\.(js|css|html)$/.test(f));
let fingerprintHits = 0;
for (const f of js) {
  const s = readFileSync(f, 'utf8');
  // The fingerprint list starts at the first rule id and ends after the second rule's phrases.
  const a = s.indexOf('third-party-company-facts');
  const b = a >= 0 ? s.indexOf('Initech', s.indexOf('real-brands', a)) + 400 : -1;
  if (/Sandbox · test plans|SandboxSwitcher|\(test\)`/.test(s)) { console.log(`✗ test switcher in release bundle: ${f}`); bad++; }
  for (const d of DENY) {
    let i = s.indexOf(d);
    while (i >= 0) {
      if (a >= 0 && i >= a - 2000 && i <= b) fingerprintHits++;
      else { console.log(`✗ ${d} outside the fingerprint list in ${f}: …${s.slice(Math.max(0, i - 60), i + 60).replace(/\s+/g, ' ')}…`); bad++; }
      i = s.indexOf(d, i + d.length);
    }
  }
}
console.log(`release bundle: ${js.length} files; stop-list strings only inside the withdrawn-material fingerprints: ${fingerprintHits}; test switcher: ${bad ? 'see above' : 'absent'}`);

// 2) exported sites
let zips = 0, entries = 0;
for (const dir of ZIPDIRS) for (const z of files(dir).filter((f) => f.endsWith('.zip'))) {
  zips++;
  for (const [name, data] of Object.entries(unzipSync(new Uint8Array(readFileSync(z))))) {
    if (name.endsWith('/') || /\.(png|jpe?g|webp|ico|woff2?)$/.test(name)) continue;
    entries++;
    const s = new TextDecoder().decode(data);
    for (const d of DENY) if (s.includes(d)) { console.log(`✗ ${d} in ${z} → ${name}`); bad++; zipBad++; }
  }
}
console.log(`test ZIPs: ${zips} archives, ${entries} text files; excluded material found: ${zipBad}`);
process.exit(bad ? 1 : 0);
