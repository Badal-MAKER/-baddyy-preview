import type { ProjectMeta } from '../platform/types';

/**
 * Over the plan's project limit (e.g. after a downgrade) no project is ever locked: every one stays readable and
 * exportable, `limit` of them stay editable. The user's explicit choice wins (most recent choice first); the rest of
 * the editable slots go to the most recently changed projects. Local project IDs and ISO timestamps come from the
 * project index.
 */
export function editableProjects(projects: readonly ProjectMeta[], limit: number, selected: readonly string[]): Set<string> {
  if (projects.length <= limit) return new Set(projects.map((project) => project.id));
  const known = new Set(projects.map((project) => project.id));
  const out = new Set<string>();
  for (const id of selected) if (out.size < limit && known.has(id)) out.add(id);
  const byRecency = [...projects].sort((a, b) => (a.updatedAt === b.updatedAt ? (a.id < b.id ? -1 : 1) : a.updatedAt > b.updatedAt ? -1 : 1));
  for (const project of byRecency) if (out.size < limit) out.add(project.id);
  return out;
}

/** The project that stops being editable when `id` is chosen instead (null when nothing changes). */
export function displacedProject(projects: readonly ProjectMeta[], limit: number, selected: readonly string[], id: string): string | null {
  const now = editableProjects(projects, limit, selected);
  if (now.has(id)) return null;
  const next = editableProjects(projects, limit, [id, ...now]);
  return [...now].find((x) => !next.has(x)) ?? null;
}

/** Free (one editable project): kept for callers that ask for the single project. */
export function freeProject(projects: readonly ProjectMeta[], selected: string | null): string | null {
  return [...editableProjects(projects, 1, selected ? [selected] : [])][0] ?? null;
}
