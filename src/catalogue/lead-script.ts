// Lead contract v1: what catalogue modules need to send their own forms (docs/LEAD-CONTRACT.md).
// Legacy packs (src/catalogue/legacy) are also loaded by plain Node scripts (scripts/build-store-demos.mjs), so they
// get these pieces through the core object (LegacyCore.lead) instead of importing the ?raw client themselves.
import leadClient from './lead-client.js?raw';
import { orderForm, ORDER_FORM_ID } from './order-form';

/** Prepends the lead client (window.baddyyLead) to a template's page script. */
export const withLeadClient = (script: string): string => leadClient + '\n;' + script;

export const LEGACY_LEAD = { withClient: withLeadClient, orderForm, orderFormId: ORDER_FORM_ID } as const;
export type LegacyLead = typeof LEGACY_LEAD;
