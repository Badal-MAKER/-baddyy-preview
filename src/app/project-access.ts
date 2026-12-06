import type { ProjectMeta } from '../platform/types';

/** Local project IDs and ISO timestamps come from the project index. */
export function freeProject(projects: readonly ProjectMeta[], selected: string | null): string | null {
  if (selected && projects.some((project) => project.id === selected)) return selected;
  return projects.reduce<ProjectMeta | null>((latest, project) => {
    if (!latest || project.updatedAt > latest.updatedAt ||
        (project.updatedAt === latest.updatedAt && project.id < latest.id)) return project;
    return latest;
  }, null)?.id ?? null;
}
