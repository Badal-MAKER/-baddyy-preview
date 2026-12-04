/**
 * Offline Windows licence keys: `WSB1.<base64url(payload)>.<base64url(ed25519 signature)>`.
 * The app only contains the PUBLIC key; keys are issued by scripts/issue-license.mjs with the private key.
 */
import type { PlanId } from './plans';

export interface LicensePayload { v: 1; id: string; plan: PlanId; email?: string; issuedAt: string; expiresAt?: string; product: 'com.webstudiobaddyy.app' }

/** DEVELOPMENT public key (its private half is not in the repository). */
export const DEV_LICENSE_PUBLIC_KEY_B64 = 'MCowBQYDK2VwAyEAP+R0AkJdgGk6lLd0BVmh2Oq5JFiEZl/GI4KAGJ9Gfi4=';
/**
 * Public key that verifies licence keys. Release builds set VITE_LICENSE_PUBLIC_KEY to the owner's own key
 * (`node scripts/issue-license.mjs keygen`; the private half stays with the key shop, never in the app).
 * Test builds may use a throw-away pair. Only a public key is ever compiled in.
 */
export const LICENSE_PUBLIC_KEY_B64: string = ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_LICENSE_PUBLIC_KEY ?? '').trim() || DEV_LICENSE_PUBLIC_KEY_B64;
export const usesDevLicenseKey = (): boolean => LICENSE_PUBLIC_KEY_B64 === DEV_LICENSE_PUBLIC_KEY_B64;

const enc = new TextEncoder();
const dec = new TextDecoder();

export function b64urlEncode(bytes: Uint8Array): string {
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function b64urlDecode(s: string): Uint8Array {
  const b = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
  const out = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) out[i] = b.charCodeAt(i);
  return out;
}

async function importPublic(spkiB64: string): Promise<CryptoKey> {
  const raw = Uint8Array.from(atob(spkiB64), (c) => c.charCodeAt(0));
  return crypto.subtle.importKey('spki', raw, { name: 'Ed25519' }, false, ['verify']);
}

export type LicenseResult = { ok: true; payload: LicensePayload } | { ok: false; reason: 'format' | 'signature' | 'product' | 'expired' | 'unsupported' };

export async function verifyLicense(key: string, publicKeyB64 = LICENSE_PUBLIC_KEY_B64, now = new Date()): Promise<LicenseResult> {
  const parts = key.trim().split('.');
  if (parts.length !== 3 || parts[0] !== 'WSB1') return { ok: false, reason: 'format' };
  let payload: LicensePayload;
  let sig: Uint8Array;
  let body: Uint8Array;
  try {
    body = b64urlDecode(parts[1]!);
    sig = b64urlDecode(parts[2]!);
    payload = JSON.parse(dec.decode(body)) as LicensePayload;
  } catch {
    return { ok: false, reason: 'format' };
  }
  let valid = false;
  try {
    const k = await importPublic(publicKeyB64);
    valid = await crypto.subtle.verify({ name: 'Ed25519' }, k, sig as BufferSource, enc.encode(parts[1]!) as BufferSource);
  } catch {
    return { ok: false, reason: 'unsupported' };
  }
  if (!valid) return { ok: false, reason: 'signature' };
  if (payload.product !== 'com.webstudiobaddyy.app' || payload.v !== 1) return { ok: false, reason: 'product' };
  if (payload.expiresAt && new Date(payload.expiresAt).getTime() <= now.getTime()) return { ok: false, reason: 'expired' };
  return { ok: true, payload };
}

/** Issue a key (used by the issuing script and tests; needs the private key). */
export async function signLicense(payload: LicensePayload, privateKey: CryptoKey): Promise<string> {
  const body = b64urlEncode(enc.encode(JSON.stringify(payload)));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, privateKey, enc.encode(body) as BufferSource));
  return `WSB1.${body}.${b64urlEncode(sig)}`;
}
