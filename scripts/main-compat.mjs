// Prepares a fresh dist/ for the published site (branch main), where other contributors add template hooks directly
// (assets/luxury/catalogue-hook.js and the files it imports). Those hooks import chunk files of an earlier build by name
// and with minified export names. This script writes small compatibility modules that re-export the live instances of
// the current build (entry assets/hooks-api-*.js) under those names, and maps the old file URLs onto them with an import
// map in dist/index.html. The hooks' own files are never changed.
//   node scripts/main-compat.mjs [dist] [--hooks-from <main index.html>]
// --hooks-from lists main's extra module scripts (template hooks) as <meta name="baddy-hook"> in dist/index.html: the app
// imports them right after the catalogue (src/app/catalogue-loader.ts), so they never block or race the first paint.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const hooksAt = args.indexOf('--hooks-from');
const hooksFrom = hooksAt >= 0 ? args[hooksAt + 1] : undefined;
const dist = args.find((arg, i) => !arg.startsWith('--') && (hooksAt < 0 || i !== hooksAt + 1)) ?? 'dist';
const api = readdirSync(join(dist, 'assets')).find((name) => /^hooks-api-[\w-]+\.js$/.test(name));
if (!api) throw new Error('hooks-api entry missing in ' + dist);

// Old chunk file → { old export name: hooks-api export }. Add an entry when a new hook imports another build file.
const LEGACY = {
  'library-BmaWqP7l.js': { T: 'TEMPLATES' },
  'catalogue-variants-C3NDyviM.js': { S: 'SECTIONS', B: 'BOUND_VARIANTS', R: 'RENDERERS', b: 'buildTemplate', h: 'h', r: 'raw' },
  'photo-loader-CGKfTwtA.js': { a: 'registerPhotoModule', b: 'registerTemplateResource', c: 'assertPhotosLoaded', d: 'recordTemplateId', e: 'ensurePhotos', f: 'fillPhotos', r: 'readPhoto', s: 'rememberAssetSource' },
};
// Hooks import this store chunk for its side effect: the catalogue being installed before they register templates.
const STORE = 'store-BrlRHSEv.js';

// Compat files keep their names across builds; the query makes browsers fetch the new ones after a release.
const ver = api.replace(/^hooks-api-|\.js$/g, '');
mkdirSync(join(dist, 'assets/compat'), { recursive: true });
const imports = {};
for (const [file, names] of Object.entries(LEGACY)) {
  const list = Object.entries(names).map(([old, name]) => `${name} as ${old}`).join(', ');
  writeFileSync(join(dist, 'assets/compat', file), `export { ${list} } from '../${api}';\n`);
  imports[`./assets/${file}`] = `./assets/compat/${file}?v=${ver}`;
}
// Checks on main also read the app state from it: g = getState, e = update.
writeFileSync(join(dist, 'assets/compat', STORE), `import { catalogueInstalled } from '../${api}';\nexport { getState as g, update as e } from '../${api}';\nawait catalogueInstalled();\n`);
imports[`./assets/${STORE}`] = `./assets/compat/${STORE}?v=${ver}`;

const html = join(dist, 'index.html');
let page = readFileSync(html, 'utf8').replace(/\s*<script type="importmap">[\s\S]*?<\/script>/, '');
const map = `<script type="importmap">${JSON.stringify({ imports })}</script>`;
// The import map must come before every module script.
page = page.replace(/(\s*)(<script[^>]*type="module")/, `$1${map}$1$2`);
if (hooksFrom) {
  const entry = /src="\.\/assets\/(index-[\w-]+\.js)"/.exec(page)?.[1];
  const main = readFileSync(hooksFrom, 'utf8');
  // main lists hooks as <meta name="baddy-hook"> since the lazy catalogue; older pages had module scripts.
  const listed = [...main.matchAll(/<meta name="baddy-hook" content="([^"]+)">/g)].map((m) => m[1]);
  const scripts = [...main.matchAll(/<script\b[^>]*type="module"[^>]*\ssrc="([^"]+)"[^>]*><\/script>/g)]
    .map((m) => m[1]).filter((src) => !/^\.\/assets\/index-[\w-]+\.js$/.test(src) && !src.includes(entry));
  const hooks = [...new Set([...listed, ...scripts])];
  page = page.replace(/\s*<meta name="baddy-hook"[^>]*>/g, '');
  const tags = hooks.map((src) => `<meta name="baddy-hook" content="${src}">`).join('\n    ');
  if (tags) page = page.replace(/(\s*)(<script type="importmap">)/, `$1${tags}$1$2`);
  console.log('hooks:', hooks.join(', ') || 'none');
}
writeFileSync(html, page);
console.log('compat:', Object.keys(imports).length, 'files →', api);
