/**
 * Service-layer gates: the code that PERFORMS a paid operation asks the entitlements here, so a
 * feature cannot be reached by skipping a UI button. Exporters stay pure; their options (badge,
 * /admin, white-label) are derived only from entitlements in this one function.
 */
import { assertCan, FeatureLockedError, type Entitlements, type Feature } from '../billing';
import type { Site } from '../core';
import type { ExportOptions, ExportTarget } from '../export/files';

export class LimitError extends Error {
  constructor(public kind: 'locales' | 'projects', public limit: number) {
    super(`Plan limit: ${kind} ≤ ${limit}`);
    this.name = 'LimitError';
  }
}

const EXPORT_FEATURE: Record<ExportTarget, Feature> = { html: 'export.html', php: 'export.php', next: 'export.next' };

export function assertLocales(site: Site, ent: Entitlements): void {
  if (site.meta.locales.length > ent.limits.locales) throw new LimitError('locales', ent.limits.locales);
}

/** Options for a real export. Throws FeatureLockedError / LimitError when the plan does not allow it. */
export function exportOptionsFor(site: Site, ent: Entitlements, target: ExportTarget): ExportOptions {
  assertCan(ent, EXPORT_FEATURE[target]);
  assertLocales(site, ent);
  const admin = target !== 'html' && site.admin.enabled && ent.can('admin');
  return {
    badge: !ent.can('branding.remove'),
    admin,
    adminBrand: admin && ent.can('admin.whiteLabel') && site.admin.brand.trim() ? site.admin.brand.trim() : undefined,
    // Studio white-label (owner decision 1): no studio name anywhere in the exported code or README.
    whiteLabel: ent.can('admin.whiteLabel'),
  };
}

/** Same derivation for audits (no throw: auditing is allowed on every plan). */
export function auditOptionsFor(site: Site, ent: Entitlements, target: ExportTarget): ExportOptions {
  return { badge: !ent.can('branding.remove'), admin: target !== 'html' && site.admin.enabled && ent.can('admin'), whiteLabel: ent.can('admin.whiteLabel') };
}

export { FeatureLockedError };
