// Stage 5 changes the shared server files of the PHP and Next.js exports (owner approved re-baselining only the
// php / php-update / next targets of tests/golden/live-export.json). The per-template baselines recorded in the
// main-port tests stay as they are: these exact new → old hunks (generated from git diff, see stage5-undo.json)
// (and the later honest form status in site.js) turn those lines back before hashing, so those tests still prove the untouched pre-Stage-5 output byte for byte.
import { readFileSync } from 'node:fs';

const UNDO = JSON.parse(readFileSync(new URL('./stage5-undo.json', import.meta.url), 'utf8')) as { files: Record<string, [string, string][]> };

export function undoStage5(target: string, path: string, content: string | Uint8Array, count: { undone: number }): string | Uint8Array {
  const hunks = UNDO.files[`${target}:${path}`];
  if (!hunks || typeof content !== 'string') return content;
  let out = content;
  for (const [now, before] of hunks) {
    if (out.split(now).length !== 2) throw new Error(`Stage 5 undo: hunk not found exactly once in ${target}:${path}`);
    out = out.replace(now, () => before);
  }
  count.undone++;
  return out;
}

/** Stage 5.2 adds inc/apply-update.php and the core version + SHA-256 map to data/deployment.json (PHP targets):
 * drop the new file and rebuild the inventory and the passport file list exactly as before (JSON with 2 spaces). */
export function stage5Files<T>(target: string, files: Map<string, T>): Map<string, T> {
  if (target !== 'php' && target !== 'php-update') return files;
  const out = new Map(files);
  if (!out.delete('inc/apply-update.php')) throw new Error('Stage 5 undo: inc/apply-update.php missing');
  const inv = JSON.parse(String(out.get('data/deployment.json'))) as { schema: number; core: string; projectId: string; files: string[]; sha256: Record<string, string> };
  if (!inv.core || !inv.sha256) throw new Error('Stage 5 undo: deployment.json has no core version or checksums');
  out.set('data/deployment.json', JSON.stringify({
    schema: inv.schema, projectId: inv.projectId, files: inv.files.filter((p) => p !== 'inc/apply-update.php'),
  }, null, 2) as T);
  // the export passport lists every file of the archive
  const report = JSON.parse(String(out.get('export-report.json'))) as { files: string[] };
  out.set('export-report.json', JSON.stringify({ ...report, files: report.files.filter((p) => p !== 'inc/apply-update.php') }, null, 2) + '\n' as T);
  return out;
}
