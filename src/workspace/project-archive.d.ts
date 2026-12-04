/* eslint-disable @typescript-eslint/no-explicit-any */
export function checkSiteJSON(json: string): void;
export function verifyProjectExport(zip: Uint8Array, options: Record<string, unknown>): Promise<void>;
export class ProjectArchiveError extends Error {}
export function readProjectArchive(file: unknown): Promise<any>;
