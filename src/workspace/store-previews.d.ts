export const storePreviewWidth: number;
export const storePreviewHeight: number;
export const storeCoverRoutes: Record<string, string>;
export function storeCover(template: string, lang: string): { src: string; srcSet: string; sizes: string; width: number; height: number } | null;
