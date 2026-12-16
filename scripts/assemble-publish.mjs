#!/usr/bin/env node
/**
 * Builds the tree that the publish workflow commits to the site branch: a checkout of main with the source build
 * laid over it by stage-site.mjs. main's .github, docs, README, offline/ and its checks (adapted) stay, so main's own
 * workflows run on the published commit. Older hashed assets stay too: a browser holding a cached index.html can
 * still load them.
 *
 *   node scripts/assemble-publish.mjs <checkout of main> [--key <public key b64>]
 *
 * With --key the build must carry that licence public key (VITE_LICENSE_PUBLIC_KEY), and it must not be the
 * development key from src/billing/license.ts. Run `npm run build` (with VITE_LICENSE_PUBLIC_KEY set) first.
 */
import { existsSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { webcrypto as crypto } from 'node:crypto';
import { stageSite } from './stage-site.mjs';

const argv = process.argv.slice(2);
const keyAt = argv.indexOf('--key');
const key = keyAt >= 0 ? argv[keyAt + 1]?.trim() : undefined;
const target = argv.find((arg, i) => !arg.startsWith('--') && (keyAt < 0 || i !== keyAt + 1));
if (!target) { console.error('usage: node scripts/assemble-publish.mjs <checkout of main> [--key <public key b64>]'); process.exit(2); }
const root = resolve(import.meta.dirname, '..');
const main = resolve(target);

if (keyAt >= 0) {
  if (!key) throw new Error('--key is empty: set the VITE_LICENSE_PUBLIC_KEY repository variable');
  const dev = /DEV_LICENSE_PUBLIC_KEY_B64 = '([^']+)'/.exec(readFileSync(join(root, 'src/billing/license.ts'), 'utf8'))?.[1];
  if (key === dev) throw new Error('VITE_LICENSE_PUBLIC_KEY is the development key; generate the owner key with `npm run license keygen`');
  await crypto.subtle.importKey('spki', Buffer.from(key, 'base64'), { name: 'Ed25519' }, false, ['verify'])
    .catch(() => { throw new Error('VITE_LICENSE_PUBLIC_KEY is not an Ed25519 public key (base64 SPKI)'); });
  const assets = join(root, 'dist/assets');
  if (!readdirSync(assets).some((name) => name.endsWith('.js') && readFileSync(join(assets, name), 'utf8').includes(key)))
    throw new Error('dist was built without this VITE_LICENSE_PUBLIC_KEY');
}

// The custom domain lives in main's CNAME file; a publish must never drop or change it.
const CNAME_DOMAIN = 'baddysitebuilder.com';
const cnameFile = join(main, 'CNAME');
const cnameBefore = existsSync(cnameFile) ? readFileSync(cnameFile, 'utf8').trim() : null;
if (cnameBefore !== CNAME_DOMAIN) throw new Error(`main's CNAME must contain ${CNAME_DOMAIN} (found ${cnameBefore ?? 'no CNAME file'}); refusing to publish`);

const isHashedChunk = (name) => {
  const m = /-([A-Za-z0-9_-]{8})\.(?:js|css)$/.exec(name);
  return Boolean(m && /[A-Z0-9]/.test(m[1]));
};

// Collect hashed chunks from the previous published release (grace period = 1 release) so browsers
// holding a cached index.html during CDN TTL don't hit ChunkLoadError on lazy imports.
function collectPreviousReleaseAssets(siteDir) {
  const keep = new Set();
  const assetsDir = join(siteDir, 'assets');
  if (!existsSync(assetsDir)) return keep;
  const queue = [];
  const seed = (filePath) => {
    if (!existsSync(filePath)) return;
    const text = readFileSync(filePath, 'utf8');
    for (const m of text.matchAll(/(?:\.\/assets\/|\.\.\/|\.\/)([A-Za-z0-9_.-]+\.(?:js|css))/g)) {
      const name = m[1];
      if (isHashedChunk(name) && !keep.has(name) && existsSync(join(assetsDir, name))) {
        keep.add(name);
        queue.push(name);
      }
    }
  };
  seed(join(siteDir, 'index.html'));
  seed(join(assetsDir, 'index-BIh05mbW.js'));
  seed(join(assetsDir, 'compat/library-BmaWqP7l.js'));
  while (queue.length) {
    const name = queue.pop();
    if (!name.endsWith('.js')) continue;
    const text = readFileSync(join(assetsDir, name), 'utf8');
    for (const m of text.matchAll(/["'`]\.\/([A-Za-z0-9_.-]+\.(?:js|css))["'`]/g)) {
      const dep = m[1];
      if (isHashedChunk(dep) && !keep.has(dep) && existsSync(join(assetsDir, dep))) {
        keep.add(dep);
        queue.push(dep);
      }
    }
  }
  return keep;
}

const previousAssets = collectPreviousReleaseAssets(main);
const { core, entry } = stageSite({ root, main, out: main, clean: false });
// Prune stale top-level hashed JS/CSS chunks older than the current + 1 previous release while
// preserving all compat/importmap contract entrypoints.
const keepAssets = new Set([
  ...readdirSync(join(root, 'dist/assets')),
  ...previousAssets,
  'index-BIh05mbW.js',
  'Editor-DXPfCzpz.js',
  'library-BmaWqP7l.js',
  'catalogue-variants-C3NDyviM.js',
  'photo-loader-CGKfTwtA.js',
  'store-BrlRHSEv.js',
]);
const mainAssets = join(main, 'assets');
let pruned = 0;
for (const item of readdirSync(mainAssets, { withFileTypes: true })) {
  if (item.isFile() && isHashedChunk(item.name) && !keepAssets.has(item.name)) {
    rmSync(join(mainAssets, item.name), { force: true });
    pruned++;
  }
}
const cnameAfter = existsSync(cnameFile) ? readFileSync(cnameFile, 'utf8').trim() : null;
if (cnameAfter !== CNAME_DOMAIN) throw new Error(`CNAME was lost or changed while assembling (now ${cnameAfter ?? 'missing'}); refusing to publish`);
// .nojekyll keeps GitHub Pages from skipping files that start with an underscore.
if (!existsSync(join(main, '.nojekyll'))) writeFileSync(join(main, '.nojekyll'), '');
console.log(`Assembled source build over ${main} (entry ${entry}, core ${core}, kept ${previousAssets.size} prev-release assets, pruned ${pruned} stale assets)${key ? ', owner licence key verified' : ''}`);
