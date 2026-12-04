import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { FileMap } from '../../src/export/files';

/** Write an export to disk. `keep` entries (e.g. node_modules) survive between runs. */
export function writeFileMap(dir: string, files: FileMap, keep: string[] = []): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) if (!keep.includes(entry)) rmSync(join(dir, entry), { recursive: true, force: true });
  for (const [path, content] of files) {
    const p = join(dir, path);
    mkdirSync(dirname(p), { recursive: true });
    writeFileSync(p, content);
  }
}
