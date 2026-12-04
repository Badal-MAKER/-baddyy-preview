/**
 * Owner-configured product website (licence shop, account page). Empty until the owner sets
 * VITE_PRODUCT_SITE at build time — then no button points to a non-existent domain (audit: placeholder URLs).
 */
export const PRODUCT_SITE: string = (import.meta.env.VITE_PRODUCT_SITE as string | undefined)?.replace(/\/+$/, '') ?? '';

/** Store name for the current platform (Apple 2.3.10: do not mention other platforms). */
export function storeName(platformId: string | undefined): string | null {
  return platformId === 'ios' ? 'App Store' : platformId === 'android' ? 'Google Play' : null;
}
