/**
 * Where a site asset's bytes came from. Template photos are fetched from static .webp files and kept as base64 in the
 * site model (exports need the bytes). A preview of such a photo can point at the file itself instead of inlining a
 * data: URI: the demo HTML stays small, the browser caches and lazily decodes the image, and repeated photos cost
 * nothing. Exports and the offline catalogue keep inlining; only the live «Demo» window links (app/TemplatePreview.tsx).
 */
const sources = new Map<string, string>();

/** Records that `data` (base64) is the exact content of the file at absolute `url`. */
export function rememberAssetSource(data: string, url: string): void {
  if (data && /^https?:\/\//.test(url)) sources.set(data, url);
}

/** The file URL holding exactly these bytes, if they were loaded from one. */
export function assetSource(data: string): string | undefined {
  return sources.get(data);
}
