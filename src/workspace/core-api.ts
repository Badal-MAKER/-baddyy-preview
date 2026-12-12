/**
 * Адаптер ядра для слоя интерфейса из опубликованной сборки (src/workspace/*.js перенесены из main
 * assets/catalogue-2026 без изменения логики). В main эти модули импортируют `../index-BIh05mbW.js` и берут
 * сокращённые имена экспорта; здесь те же имена указывают на функции исходников:
 *   g → getState, ct → closeProject, aD → setPreferences (rA), av → openPaywall (Go), e → update (oE), aq → toast (bn),
 *   b5 → TEMPLATES (M8), bn → RENDERERS (d6), bX → h (f), bJ → assertSite (jC), bL → buildTemplate (se), bN → contactForm (Qe);
 * без сокращения: validateSite (sl), enumeratePages (CE), renderPage (v6), siteStyles (SE), siteScript (xE),
 * siteAssets (Mz), saveCurrentProject (iE), captureSavedExport, importPortableProject.
 */
// The catalogue is not imported here: the app loads it after the first paint (app/catalogue-loader.ts);
// the core-*.js entry (core.ts) imports it, so that entry stays self-contained for checks on a clean page.
import { assertSite, emptyCanvas, parseSite, renderDocument, TEMPLATES, type Site } from '../core';
import { buildTemplate, contactForm } from '../core/templates/build';
import { RENDERERS } from '../core/sections/library';
import { h } from '../core/render/vnode';
import { allPages, assetFiles, SITE_JS, siteCss, type ExportOptions, type ExportTarget } from '../export/files';
import { exportZip } from '../export';
import { captureSavedExport, closeProject, createProject, flushSave, getState, openPaywall, setPreferences, toast, update } from '../app/store';
import { pageDoc, templateSite } from '../app/TemplatePreview';
import { applyLegacyDefaults } from './project-state.js';
import { ensurePhotos } from '../catalogue/photo-loader';

export { ensurePhotos };

export {
  getState as g, closeProject as ct, setPreferences as aD, openPaywall as av, update as e, toast as aq,
  TEMPLATES as b5, RENDERERS as bn, h as bX, assertSite as bJ, buildTemplate as bL, contactForm as bN,
  allPages as enumeratePages, renderDocument as renderPage, siteCss as siteStyles, SITE_JS as siteScript, assetFiles as siteAssets,
  flushSave as saveCurrentProject, captureSavedExport,
};

/** main: `{ok, site} | {ok:false, issues:[{path, message}]}` — тот же контракт у parseSite. */
export const validateSite = parseSite;

interface TransferApi {
  parse(value: unknown): { content: { language: string; name: string; color: string; blocks: { title: string; body: string }[] }; snapshots: { main?: { projection: unknown; data: unknown } } };
  sameContent(a: unknown, b: unknown): boolean;
}

/** Как importPortableProject в main: нативный снимок, если проекция совпадает, иначе редактируемая копия из блоков. */
export async function importPortableProject(transfer: unknown) {
  const api = (globalThis as unknown as { BaddyyTransfer: TransferApi }).BaddyyTransfer;
  const { content, snapshots } = api.parse(transfer);
  const archive = snapshots.main;
  let site: Site & { portableTransfer?: unknown };
  if (archive && api.sameContent(archive.projection, content)) {
    const result = parseSite(archive.data);
    if (!result.ok) throw new Error('Invalid saved Site: ' + result.issues[0]?.message);
    site = applyLegacyDefaults(archive.data, result.site);
  } else {
    const base = emptyCanvas([content.language], content.name);
    base.theme.colors.primary = content.color;
    base.pages[0]!.sections = content.blocks.map((block, index) => ({
      id: 'portable-' + index, type: 'hero', variant: 'centered', hidden: false, style: {}, attrs: {},
      props: { heading: { [content.language]: block.title }, subheading: { [content.language]: block.body } },
    })) as unknown as Site['pages'][number]['sections'];
    const result = parseSite(base);
    if (!result.ok) throw new Error('Invalid portable Site: ' + result.issues[0]?.message);
    site = result.site;
  }
  site.portableTransfer = transfer;
  return createProject(site);
}

/** Для проверок main (server-export-smoke): аналоги `Gr`/`Jr` редактора main — полный архив и архив обновления PHP. */
export function archiveForTest(site: Site, target: ExportTarget, options: ExportOptions, qaErrors = 0) {
  return exportZip(site, target, options, { language: getState().lang, qaErrors });
}
export function updateForTest(site: Site, options: ExportOptions, qaErrors = 0) {
  return exportZip(site, 'php', options, { language: getState().lang, qaErrors, update: true });
}

/**
 * Для offline/build.py (через checks/build-offline-catalogue.mjs main): список шаблонов, затем страницы демо одного
 * шаблона на русском — тот же HTML, что в окне «Демо», плюс скрипт поиска. В main этот код дописывается к бандлу.
 */
export async function captureCatalogue(index?: number) {
  await ensurePhotos(index == null ? undefined : TEMPLATES[index]!.id);
  if (index == null) return TEMPLATES.map(({ id, category, name, description }) => ({ id, category, name, description }));
  const site = templateSite(TEMPLATES[index]!, 'ru');
  const locale = site.meta.defaultLocale;
  return allPages(site, 'preview').filter((entry) => entry.locale === locale).map(({ page, detail }) => ({
    id: page.id, slug: page.slug, title: page.title,
    html: pageDoc(site, site.pages.indexOf(page), false, '', detail).replace('</body>', () =>
      '<script data-demo-search="">' + SITE_JS + '</' + 'script></body>'),
  }));
}
