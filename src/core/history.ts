/** Undo/redo stack + auto-backup snapshots with rollback. */
import type { Site } from './schema';

export class History {
  private past: Site[] = [];
  private future: Site[] = [];
  constructor(public present: Site, private limit = 150) {}

  push(next: Site): void {
    this.draft = null;
    if (next === this.present) return;
    this.past.push(this.present);
    if (this.past.length > this.limit) this.past.shift();
    this.present = next;
    this.future = [];
  }

  /**
   * Intermediate state while typing (no history entry; call push on blur). It does not overwrite the
   * last committed state, so undo after the commit returns to the text as it was before the edit.
   */
  replace(next: Site): void { this.draft = next; }
  private draft: Site | null = null;

  undo(): Site | undefined {
    if (this.draft) { this.draft = null; return this.present; } // undo while typing drops the unfinished edit
    const prev = this.past.pop();
    if (!prev) return undefined;
    this.future.push(this.present);
    this.present = prev;
    return prev;
  }

  redo(): Site | undefined {
    const next = this.future.pop();
    if (!next) return undefined;
    this.past.push(this.present);
    this.present = next;
    return next;
  }

  get canUndo(): boolean { return this.past.length > 0; }
  get canRedo(): boolean { return this.future.length > 0; }
}

export interface Snapshot { id: string; at: string; label: string; site: Site }

/** Keep the newest `keep` snapshots; skip if nothing changed since the last one. */
export function addSnapshot(list: Snapshot[], site: Site, label: string, keep = 30): Snapshot[] {
  const last = list[0];
  if (last && JSON.stringify(last.site) === JSON.stringify(site)) return list;
  const at = new Date().toISOString();
  return [{ id: `snap_${at}`, at, label, site: structuredClone(site) }, ...list].slice(0, keep);
}

export function restoreSnapshot(list: Snapshot[], id: string): Site | undefined {
  const s = list.find((x) => x.id === id);
  return s ? structuredClone(s.site) : undefined;
}
