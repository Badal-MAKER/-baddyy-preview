// Переносит читаемый слой интерфейса опубликованной сборки (ветка main, assets/catalogue-2026/*) в src/workspace/
// без изменения логики: меняются только импорты. Ядро сборки (`../index-BIh05mbW.js`, сокращённые имена экспорта)
// заменяется адаптером src/workspace/core.ts с теми же именами; preview-metadata пакетов — из src/catalogue/legacy.
// catalogue-tasks.js/.css в main не подключены (ни start.js, ни index.html), поэтому не переносятся.
// Статические файлы (миниатюры, логотипы, пример ZIP) копируются в public/ по тем же путям, что в main.
//   node scripts/vendor-workspace.mjs <папка main>
import { copyFile, mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';

const main = resolve(process.argv[2]);
const from = join(main, 'assets/catalogue-2026');
const to = resolve('src/workspace');
const MODULES = ['catalogue-view', 'delete-project-button', 'export-html', 'preview-metadata', 'project-archive',
  'project-archive-ui', 'project-guidance', 'project-state', 'project-storage', 'workspace-dialog', 'workspace-export', 'workspace-mode', 'workspace'];
const STYLES = ['brand', 'catalogue-view', 'workspace'];
const PACKS = ['agency', 'approved-studios', 'education-studios', 'landing-studios', 'linkbio-studios', 'realty-studios'];
// Статика корня опубликованного сайта: бренд, иконки и манифест из <head> main, примеры ZIP, старый редактор editor.html
// (нужен переносу проектов между редакторами), редирект старого адреса каталога и .nojekyll для GitHub Pages.
const PUBLIC = [
  'baddyy-brand.jpg', 'baddyy-logo.svg', 'baddyy-logo-white.svg', 'baddyy-mark.svg', 'baddyy-mark-white.svg', 'baddyy-mark-512.png',
  'baddyy-app-icon.svg', 'baddyy-app-icon-maskable.svg', 'favicon.ico', 'favicon.svg', 'favicon-16.png', 'favicon-32.png', 'favicon-48.png',
  'apple-touch-icon.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png', 'site.webmanifest',
  'example-html.html', 'example-pace.html', 'examples/baddyy-html-example.zip', 'examples/baddyy-html-walkthrough.mp4',
  'editor.html', 'catalogue-297.html', '.nojekyll',
];

const rewrite = (code) => code
  .replace(/(['"])\.\.\/index-BIh05mbW\.js\1/g, "'./core'")
  .replace(/(['"])\.\/([\w-]+\.js)\?release=[\w-]+\1/g, "'./$2'")
  .replace(/'\.\.\/([\w-]+)\/preview-metadata\.js'/g, "'../catalogue/legacy/$1/preview-metadata.js'");

await mkdir(to, { recursive: true });
for (const m of MODULES) await writeFile(join(to, m + '.js'), rewrite(await readFile(join(from, m + '.js'), 'utf8')));
for (const s of STYLES) await copyFile(join(from, s + '.css'), join(to, s + '.css'));
for (const p of PACKS) await copyFile(join(main, 'assets', p, 'preview-metadata.js'), resolve('src/catalogue/legacy', p, 'preview-metadata.js'));
await mkdir(resolve('public/assets/catalogue-2026/thumbnails'), { recursive: true });
let n = 0;
for (const f of await readdir(join(from, 'thumbnails'))) { await copyFile(join(from, 'thumbnails', f), resolve('public/assets/catalogue-2026/thumbnails', f)); n++; }
// brand.css also stays at its main path: editor.html links ./assets/catalogue-2026/brand.css.
await copyFile(join(from, 'brand.css'), resolve('public/assets/catalogue-2026/brand.css'));
for (const f of PUBLIC) {
  await mkdir(dirname(resolve('public', f)), { recursive: true });
  await copyFile(join(main, f), resolve('public', f));
}
console.log(`modules ${MODULES.length}, styles ${STYLES.length}, preview-metadata ${PACKS.length}, thumbnails ${n}, public ${PUBLIC.length}`);
