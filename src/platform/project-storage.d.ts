import type { KeyValueStore, ProjectStore } from './types';

export function createProjectStorage(): KeyValueStore & ProjectStore;
export function watchProjects(refresh: () => void): () => void;
