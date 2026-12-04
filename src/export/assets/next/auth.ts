import 'server-only';
import { cookies } from 'next/headers';
import { createHmac, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { DATA_DIR, readJson, writeJson } from './content';

export type Role = 'admin' | 'editor';
export interface User { login: string; role: Role; hash: string; created: string }

/** HMAC secret: WB_SECRET env, or generated once into data/secret.key. */
function secret(): string {
  if (process.env.WB_SECRET && process.env.WB_SECRET.length >= 32) return process.env.WB_SECRET;
  const file = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'secret.key');
  if (!existsSync(file)) { mkdirSync(DATA_DIR, { recursive: true }); writeFileSync(file, randomBytes(48).toString('hex'), { mode: 0o600 }); }
  return readFileSync(file, 'utf8').trim();
}

const SCRYPT = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };

/** scrypt (N=2^15, r=8, p=1) — memory-hard password hashing from node:crypto. */
export function hashPassword(pw: string): string {
  const salt = randomBytes(16);
  const key = scryptSync(pw, salt, 64, SCRYPT);
  return `scrypt$${SCRYPT.N}$${salt.toString('base64')}$${key.toString('base64')}`;
}

export function verifyPassword(pw: string, stored: string): boolean {
  const [alg, n, salt, key] = stored.split('$');
  if (alg !== 'scrypt' || !n || !salt || !key) return false;
  const expected = Buffer.from(key, 'base64');
  const got = scryptSync(pw, Buffer.from(salt, 'base64'), expected.length, { ...SCRYPT, N: Number(n) });
  return timingSafeEqual(expected, got);
}

export const users = () => readJson<User[]>('users.json', []);
export const saveUsers = (u: User[]) => writeJson('users.json', u);

const COOKIE = 'wb_admin';
const sign = (v: string) => createHmac('sha256', secret()).update(v).digest('base64url');

export async function startSession(login: string): Promise<void> {
  const exp = Date.now() + 8 * 3600_000;
  const payload = Buffer.from(JSON.stringify({ login, exp, n: randomBytes(8).toString('hex') })).toString('base64url');
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true, sameSite: 'strict', path: '/', maxAge: 8 * 3600,
    secure: process.env.NODE_ENV === 'production' && process.env.WB_INSECURE_COOKIES !== '1',
  });
}

export async function endSession(): Promise<void> { (await cookies()).delete(COOKIE); }

export async function currentUser(): Promise<User | null> {
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return null;
  const [payload, sig] = value.split('.');
  if (!payload || !sig) return null;
  const expected = sign(payload);
  if (sig.length !== expected.length || !timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const { login, exp } = JSON.parse(Buffer.from(payload, 'base64url').toString()) as { login: string; exp: number };
    if (Date.now() > exp) return null;
    return (await users()).find((u) => u.login === login) ?? null;
  } catch {
    return null;
  }
}

// In-memory rate limiter (per server process) for login and lead endpoints.
const buckets = new Map<string, number[]>();
export function rateLimit(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const list = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length >= max) { buckets.set(key, list); return false; }
  list.push(now);
  buckets.set(key, list);
  return true;
}
