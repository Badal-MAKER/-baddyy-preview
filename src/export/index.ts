/**
 * Export entry point. Plan limits are NOT decided here: the caller passes options derived from
 * entitlements (badge, admin), so the exporter stays pure and testable.
 */
import { findWithdrawn, WithdrawnMaterialError, type Site } from '../core';
import { exportHtml } from './html';
import { exportNext } from './next';
import { exportPhp } from './php';
import { sanitizeFileName, type ExportOptions, type ExportResult, type ExportTarget } from './files';
import { zipFiles } from './zip';

export * from './files';
export { exportHtml } from './html';
export { exportPhp, sha256 } from './php';
export { exportNext, NEXT_VERSIONS } from './next';
export { zipFiles, unzipToMap } from './zip';

export function exportSite(site: Site, target: ExportTarget, opts: ExportOptions): ExportResult {
  // Withdrawn catalogue material never leaves the app, whichever caller asks (UI, CLI, tests).
  const withdrawn = findWithdrawn(site);
  if (withdrawn.length) throw new WithdrawnMaterialError(withdrawn);
  switch (target) {
    case 'html': return { files: exportHtml(site, opts), secrets: [], notes: [] };
    case 'php': return exportPhp(site, opts);
    case 'next': return exportNext(site, opts);
  }
}

export interface ZipExport extends ExportResult { zip: Uint8Array; fileName: string }

export function exportZip(site: Site, target: ExportTarget, opts: ExportOptions): ZipExport {
  const r = exportSite(site, target, opts);
  const base = `${sanitizeFileName(site.meta.name)}-${target}`;
  return { ...r, zip: zipFiles(r.files, base), fileName: `${base}.zip` };
}
