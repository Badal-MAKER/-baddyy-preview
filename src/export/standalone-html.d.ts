import type { Site } from '../core';

export function prepareProjectHTMLFile(site: Site, lang: string, badge: boolean): Promise<{ name: string; bytes: Uint8Array }>;
