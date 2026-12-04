export * from './plans';
export * from './entitlements';
export * from './license';
export * from './service';
export * from './providers/types';
// Store adapters (RevenueCat / StoreKit / Play Billing) are imported only by platform/capacitor.ts,
// so the Windows and web bundles never contain mobile billing code.
export { LicenseKeyProvider } from './providers/license';
export { SandboxProvider, sandboxEnabled } from './providers/sandbox';
