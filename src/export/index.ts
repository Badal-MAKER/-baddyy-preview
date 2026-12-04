/**
 * Export entry point. Plan limits are NOT decided here: the caller passes options derived from
 * entitlements (badge, admin), so the exporter stays pure and testable.
 */
import { findWithdrawn, WithdrawnMaterialError, type Site } from '../core';
import { exportHtml } from './html';
import { exportNext } from './next';
import { addPhpDeployment, exportPhp, phpUpdateFiles } from './php';
import { addExportPassport, type ExportPassportOptions } from './passport';
import { sanitizeFileName, type ExportOptions, type ExportResult, type ExportTarget } from './files';
import { zipFiles } from './zip';
import { assertPhotosLoaded } from '../catalogue/photo-loader';

export * from './files';
export { passportCopy } from './passport';
export { exportHtml } from './html';
export { exportPhp, sha256 } from './php';
export { exportNext, NEXT_VERSIONS } from './next';
export { zipFiles, unzipToMap } from './zip';

export function exportSite(site: Site, target: ExportTarget, opts: ExportOptions): ExportResult {
  // Withdrawn catalogue material never leaves the app, whichever caller asks (UI, CLI, tests).
  const withdrawn = findWithdrawn(site);
  if (withdrawn.length) throw new WithdrawnMaterialError(withdrawn);
  assertPhotosLoaded(site);
  const { portableTransfer: _transfer, ...publicSite } = site as Site & { portableTransfer?: unknown };
  switch (target) {
    case 'html': return { files: exportHtml(publicSite, opts), secrets: [], notes: [] };
    case 'php': return exportPhp(publicSite, opts);
    case 'next': return exportNext(publicSite, opts);
  }
}

export interface ZipExport extends ExportResult { zip: Uint8Array; fileName: string }

export type ZipExportOptions = Omit<ExportPassportOptions, 'target'>;

export function prepareExportFiles(
  site: Site, target: ExportTarget, opts: ExportOptions, passport: ZipExportOptions = { language: 'en', qaErrors: 0 },
): ExportResult {
  if (passport.update && target !== 'php') throw new Error('Only PHP has an update archive');
  const r = exportSite(site, target, opts);
  if (passport.update) {
    phpUpdateFiles(r.files);
    r.secrets = [];
  }
  if (target === 'php') addPhpDeployment(r.files, site);
  addExportPassport(r.files, { ...passport, target });
  return r;
}

export function exportZip(
  site: Site, target: ExportTarget, opts: ExportOptions, passport: ZipExportOptions = { language: 'en', qaErrors: 0 },
): ZipExport {
  const r = prepareExportFiles(site, target, opts, passport);
  const base = `${sanitizeFileName(site.meta.name)}-${passport.update ? 'php-update' : target}`;
  return { ...r, zip: zipFiles(r.files, base), fileName: `${base}.zip` };
}
