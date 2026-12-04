import type { ExportTarget } from './files';

export function checkSiteJSON(json: string): void;
export function readProjectArchive(bytes: Uint8Array): Promise<string>;
export function verifyProjectExport(bytes: Uint8Array, options: { target: ExportTarget; update: boolean }): Promise<void>;
