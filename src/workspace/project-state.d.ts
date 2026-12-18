import type { Site } from '../core';
export interface ProjectState {
  templateId: string;
  mode: 'simple' | 'pro';
  contentData: Record<string, unknown>;
  layoutOverrides: { theme: Site['theme']; sections?: Record<string, { style?: unknown; attrs?: unknown }> };
}
export function workspaceCoreExport(name: string, type?: string): unknown;
export function readProjectState(site: Site, mode: string): ProjectState;
export function materializeProjectState(state: ProjectState, id?: string): Site;
export function restoreProjectState(state: ProjectState, current: Site): Site;
export function applyLegacyDefaults<T>(data: unknown, validated: T): T;
export function readProjectRecord(json: string, id: string, legacyMode: string | (() => string)): { site: Site; mode: 'pro' | 'beginner' };
export function writeProjectRecord(state: ProjectState): string;
export function showProjectData(state: ProjectState, lang: string, save: (data: unknown) => Promise<void>): void;
