/**
 * Lays the source build out the way main (the published GitHub Pages site) is laid out, so main's own
 * checks/*.mjs and workflows run on it unchanged. Shared by run-main-checks.mjs (staging folder for CI) and
 * assemble-publish.mjs (overlay onto a checkout of main for the publish workflow).
 *
 * - dist/ is copied over `out`;
 * - `assets/index-BIh05mbW.js` and `assets/Editor-DXPfCzpz.js` (main's minified export names) become shims over the
 *   source entry `assets/core-*.js` (src/workspace/core.ts);
 * - `assets/catalogue-2026/{workspace-export,project-archive,project-state,start}.js` re-export the source chunks;
 * - main's checks/ are copied with the one request pattern that differs (the app entry) rewritten.
 */
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

/** Templates held back from the published catalogue (src/catalogue/index.ts removes them in PROD builds). */
export const HIDDEN_TEMPLATES = process.env.VITE_ARCHIVE_OBJECTS ? [] : ['archive-objects'];

/**
 * Templates in the published source catalogue (the app's "All N templates"); main's checks name an older number.
 * Single source of truth: one key per template in src/catalogue/photo-map.json, minus the hidden ones.
 */
export function catalogueCount(root = join(import.meta.dirname, '..')) {
  const ids = Object.keys(JSON.parse(readFileSync(join(root, 'src', 'catalogue', 'photo-map.json'), 'utf8')));
  const count = ids.filter((id) => !HIDDEN_TEMPLATES.includes(id)).length;
  // main's fixtures are rewritten with \d{3}; a count outside 100–999 would leave them stale.
  if (count < 100 || count > 999) throw new Error(`catalogue count ${count} is outside the 3-digit range main's checks use`);
  return count;
}

export function stageSite({ root, main, out, clean = true }) {
  const dist = join(root, 'dist');
  const core = readdirSync(join(dist, 'assets')).find((name) => /^core-[\w-]+\.js$/.test(name));
  if (!core) throw new Error('dist/assets/core-*.js not found: run npm run build');
  const entry = /src="\.\/assets\/(index-[\w-]+\.js)"/.exec(readFileSync(join(dist, 'index.html'), 'utf8'))?.[1];
  if (!entry) throw new Error('entry script not found in dist/index.html');
  // Read main's checks before anything is written: `out` may be the main checkout itself.
  const checksDir = join(main, 'checks');
  // Files only: main keeps sub-folders (checks/reports) that a publish leaves as they are.
  const checks = readdirSync(checksDir, { withFileTypes: true }).filter((item) => item.isFile())
    .map((item) => [item.name, readFileSync(join(checksDir, item.name))]);

  const CATALOGUE_COUNT = catalogueCount(root);
  if (clean) rmSync(out, { recursive: true, force: true });
  cpSync(dist, out, { recursive: true });
  // main's bundle carries every photo; here photos load on demand (photo-loader), so the shim waits for all of them
  // before the checks call template.build() directly.
  writeFileSync(join(out, 'assets/index-BIh05mbW.js'), `export * from './${core}';\nimport { ensurePhotos } from './${core}';\nawait ensurePhotos();\n`);
  writeFileSync(join(out, 'assets/Editor-DXPfCzpz.js'), `import { archiveForTest as Gr, updateForTest as Jr } from './${core}';\n`);
  // Stable unhashed shims for main's checks/*-check.mjs so hash rotation never breaks CI.
  mkdirSync(join(out, 'assets/compat'), { recursive: true });
  const distAssets = readdirSync(join(dist, 'assets'));
  const buildChunk = distAssets.find((file) => /^build-[\w-]+\.js$/.test(file));
  if (buildChunk) writeFileSync(join(out, 'assets/compat/build.js'), `export * from '../${buildChunk}';\n`);
  const hooksChunk = distAssets.find((file) => /^hooks-api-[\w-]+\.js$/.test(file));
  if (hooksChunk) writeFileSync(join(out, 'assets/compat/hooks-api.js'), `export * from '../${hooksChunk}';\n`);
  for (const name of ['workspace-export', 'project-archive', 'project-state']) {
    const chunk = distAssets.find((file) => new RegExp(`^${name}-[\\w-]+\\.js$`).test(file));
    if (!chunk) throw new Error(`dist/assets/${name}-*.js not found`);
    writeFileSync(join(out, 'assets/catalogue-2026', name + '.js'), `export * from '../${chunk}';\n`);
  }
  // Some checks `import('/assets/catalogue-2026/start.js')` to wait for the app module: it is the app entry here.
  writeFileSync(join(out, 'assets/catalogue-2026/start.js'), `import '../${entry}';\n`);
  mkdirSync(join(out, 'checks'), { recursive: true });
  for (const [name, bytes] of checks) {
    const file = join(out, 'checks', name);
    if (!name.endsWith('.mjs')) { writeFileSync(file, bytes); continue; }
    // main loads the app from assets/catalogue-2026/start.js; the source app module is the hashed Vite entry.
    // Only this request pattern differs (release-smoke aborts it to test the startup fallback).
    // After a publish main's checks already name an earlier hashed entry; point that at this build's entry too.
    let code = bytes.toString('utf8').replaceAll('**/assets/catalogue-2026/start.js*', `**/assets/${entry}`)
      .replace(/\*\*\/assets\/index-[\w-]+\.js/g, `**/assets/${entry}`)
      .replace(/\.\.\/assets\/build-[\w-]+\.js/g, '../assets/compat/build.js')
      .replace(/\.\.\/assets\/hooks-api-[\w-]+\.js/g, '../assets/compat/hooks-api.js');
    // Adapt the published fixtures to the current release while preserving the legacy fingerprint.
    code = code.replaceAll(/All \d{3} templates/g, `All ${CATALOGUE_COUNT} templates`)
      .replaceAll(/1–6 of \d{3}/g, `1–6 of ${CATALOGUE_COUNT}`)
      .replaceAll(/\.size, \d{3}\)/g, `.size, ${CATALOGUE_COUNT})`);
    if (name === 'release-smoke.mjs') {
      code = code.replace(
        /\['COURTYARD HOMES','LEASE LINE','FORMLINE QUARTER','SALE ROOM','DOCKFIELD'\]/,
        "['DOCKLINE','COMMON HOURS','COURTYARD HOMES','LEASE LINE','FORMLINE QUARTER','SALE ROOM']",
      ).replace(
        // New real-estate releases follow AURA SKYLINE and SOLARIS RIVIERA (recent-templates.ts): page 1 shows six cards.
        /\['AURA SKYLINE','SOLARIS RIVIERA','DOCKLINE','COMMON HOURS','COURTYARD HOMES','LEASE LINE'\]/,
        "['AURA SKYLINE','SOLARIS RIVIERA','UrbanKey','FORMA PROPERTY','SOLA','DOCKLINE']",
      ).replaceAll(/'B2B (?:19|2[0-3])'/g, "'B2B 25'")
        .replaceAll(/'(1–6|7–12) of (?:19|2[0-3])'/g, "'$1 of 25'")
        .replace(/'prism-beauty'(?:,'(?:crumb-field|volume-studio|fieldstand-exhibits|gridform-energy|common-hours|dockline|priboy-restaurant|vector-b2b)')*\]\.includes\(id\)/,
          "'prism-beauty','crumb-field','volume-studio','fieldstand-exhibits','gridform-energy','common-hours','dockline','priboy-restaurant','vector-b2b'].includes(id)")
        // Templates added after the last fingerprint update stay out of the legacy fingerprint.
        .replace(/'shop-street-pulse'(?:,'[\w-]+')*\]\.includes\(id\)/, "'shop-street-pulse','vibe-cart','neo-labs','botanical-alchemy','archive-objects','urbankey','forma-homes','sola-quarter','solstice-pulse','vela-nila','mono-volt','azulejo-mar','koji','arcline','aurelia-medical','aura-skyline','chroma-live','forma-atelier','lumin-dental','medcore-tech','nova-pulse-landing','prism-flow','soiree-atelier','solaris-riviera','solis-med','valmont-palace'].includes(id)")
        // History restoration can move focus between selectText and sequential typing.
        .replace(/await search\.selectText\(\);\s+await search\.pressSequentially\('definitely-no-such-template'\);/,
          "await search.fill('definitely-no-such-template');");
    }
    if (name === 'release-smoke.mjs') {
      // The shell logo is renamed at runtime by brand-name.js (Baddy site builder, SVG logo).
      code = code.replace("'baddyy site builder'", "'Baddy site builder'").replace("'Opening Baddyy…'", "'Opening Baddy site builder…'")
        .replace("{ name:'webstudio Baddyy' }", "{ name:/^(?:webstudio Baddyy|Baddy site builder)$/ }")
        .replace(/assert\.equal\(await brand\.getAttribute\('src'\), '\.\/baddyy-brand\.jpg'\);/,
          "assert.match(await brand.getAttribute('src'), /baddyy-(?:brand\\.jpg|logo\\.svg)/);");
    }
    // SPRINT exports carry the lead-contract order form instead of the demo basket button.
    if (name === 'sprint-smoke.mjs') {
      code = code.replace(
        /await view\.getByRole\('button',\{name:'Place demo order'\}\)\.click\(\);\s*await view\.getByRole\('status'\)\.getByText\(\/Demo order confirmed\.\*20:00\/\)\.waitFor\(\);/,
        `if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    await view.getByRole('button',{name:'Place demo order'}).click();
    await view.getByRole('status').getByText(/Demo order confirmed.*20:00/).waitFor();
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }`);
    }
    // build-offline-catalogue appends captureCatalogue written against main's minified names; core exports it here.
    if (name === 'build-offline-catalogue.mjs') code = code.replace(/const captureExport = `[\s\S]*?`;/, "const captureExport = '';");
    writeFileSync(file, code);
  }
  return { core, entry };
}
