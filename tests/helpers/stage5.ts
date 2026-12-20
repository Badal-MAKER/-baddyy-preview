// Stage 5 changes the shared server files of the PHP and Next.js exports (owner approved re-baselining only the
// php / php-update / next targets of tests/golden/live-export.json). The per-template baselines recorded in the
// main-port tests stay as they are: these exact new → old hunks (generated from git diff, see stage5-undo.json)
// turn the Stage 5 lines back before hashing, so those tests still prove the untouched pre-Stage-5 output byte for byte.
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
