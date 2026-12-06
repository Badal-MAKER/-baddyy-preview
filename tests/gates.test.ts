/** The layer that performs exports enforces the plan (audit: enforcement existed only in UI buttons). */
import { describe, expect, it } from 'vitest';
import { entitlementsFor, FeatureLockedError, type PlanId } from '../src/billing';
import { addLocale, templateById } from '../src/core';
import { exportOptionsFor } from '../src/app/gates';
import { exportNext } from '../src/export/next';

const ent = (plan: PlanId) => entitlementsFor({ plan, source: 'sandbox', updatedAt: '' });
const site = () => { const s = templateById('saas')!.build(); s.admin.enabled = true; s.admin.brand = 'Acme CMS'; return s; };

describe('export gates', () => {
  it('refuses paid formats on lower plans and allows them on the right plan', () => {
    expect(() => exportOptionsFor(site(), ent('free'), 'php')).toThrow(FeatureLockedError);
    expect(() => exportOptionsFor(site(), ent('pro_monthly'), 'next')).toThrow(FeatureLockedError);
    expect(exportOptionsFor(site(), ent('free'), 'html')).toEqual({ badge: true, admin: false, adminBrand: undefined, whiteLabel: false });
    expect(exportOptionsFor(site(), ent('pro_yearly'), 'php')).toEqual({ badge: false, admin: false, adminBrand: undefined, whiteLabel: false });
    expect(exportOptionsFor(site(), ent('studio_monthly'), 'next')).toEqual({ badge: false, admin: true, adminBrand: 'Acme CMS', whiteLabel: true });
    expect(exportOptionsFor(site(), ent('lifetime'), 'php').admin).toBe(true);
  });
  it('white-label really reaches the exported /admin (audit F-BILL-2)', () => {
    const r = exportNext(site(), exportOptionsFor(site(), ent('studio_yearly'), 'next'));
    expect(String(r.files.get('lib/config.ts'))).toContain('"adminBrand": "Acme CMS"');
  });
  it('Free has no language limit (billing v1): a multilingual project exports on every tier', () => {
    const many = addLocale(addLocale(site(), 'de'), 'fr');
    expect(() => exportOptionsFor(many, ent('free'), 'html')).not.toThrow();
    expect(() => exportOptionsFor(many, ent('pro_monthly'), 'html')).not.toThrow();
  });
});
