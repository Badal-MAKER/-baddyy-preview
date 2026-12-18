import 'server-only';
import { cache } from 'react';
import { promises as fs, existsSync, mkdirSync } from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import path from 'node:path';
import { parseSite, type Site } from './core/schema';
import { CONFIG } from './config';

/** Writable runtime data (edited content, leads, users, backups). Needs a persistent disk (VPS, Docker volume). */
export const DATA_DIR = process.env.WB_DATA_DIR || path.join(/*turbopackIgnore: true*/ process.cwd(), 'data');
const SEED = path.join(process.cwd(), 'content', 'site.json');
const LIVE = () => path.join(/*turbopackIgnore: true*/ DATA_DIR, 'content.json');

function ensureDir(d: string) { if (!existsSync(d)) mkdirSync(d, { recursive: true }); }

export const getSite = cache(async (): Promise<Site> => {
  const file = existsSync(LIVE()) ? LIVE() : SEED;
  const r = parseSite(JSON.parse(await fs.readFile(file, 'utf8')));
  if (!r.ok) throw new Error('content is invalid: ' + r.issues.map((i) => `${i.path}: ${i.message}`).join('; '));
  return r.site;
});

export async function readJson<T>(name: string, fallback: T): Promise<T> {
  let raw: string;
  try {
    raw = await fs.readFile(path.join(/*turbopackIgnore: true*/ DATA_DIR, name), 'utf8');
  } catch (error) {
    // Only an absent file may be initialized from the fallback. Other I/O errors must stop an update.
    if (error && typeof error === 'object' && 'code' in error && error.code === 'ENOENT') return fallback;
    throw error;
  }
  // Invalid JSON must also stop an update, leaving the original file available for recovery.
  return JSON.parse(raw) as T;
}

/**
 * Serialise read-modify-write cycles per file inside this server process. Without it, parallel
 * requests (e.g. 20 leads at once) read the same old list and overwrite each other.
 */
const locks = new Map<string, Promise<unknown>>();
export function withLock<T>(name: string, fn: () => Promise<T>): Promise<T> {
  const prev = locks.get(name) ?? Promise.resolve();
  const run = prev.then(fn, fn);
  locks.set(name, run.catch(() => undefined));
  return run;
}

/** Atomic update of a JSON file: read → change → write under the file's lock. */
export function updateJson<T>(name: string, fallback: T, change: (cur: T) => T): Promise<T> {
  return withLock(name, async () => {
    const next = change(await readJson<T>(name, fallback));
    await writeJson(name, next);
    return next;
  });
}

export async function writeJson(name: string, value: unknown): Promise<void> {
  ensureDir(DATA_DIR);
  const file = path.join(/*turbopackIgnore: true*/ DATA_DIR, name);
  const tmp = `${file}.${randomBytes(4).toString('hex')}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(value, null, 1));
  await fs.rename(tmp, file);
}

export interface LogEntry { at: string; user: string; action: string; detail: string }

export async function log(user: string, action: string, detail = ''): Promise<void> {
  await updateJson<LogEntry[]>('log.json', [], (list) => [{ at: new Date().toISOString(), user, action, detail: detail.slice(0, 300) }, ...list].slice(0, 500));
}

/** Auto-backup, validate, save, log. */
export async function saveSite(site: Site, user: string, action: string, detail = ''): Promise<void> {
  const r = parseSite(site);
  if (!r.ok) throw new Error('Refusing to save invalid content: ' + (r.issues[0]?.message ?? ''));
  await withLock('content.json', async () => {
    // First /admin edit: remember which exported catalogue this content starts from (step 6).
    if (!existsSync(LIVE())) await writeJson('catalogue.json', { version: await seedVersion() });
    await backup('auto');
    await writeJson('content.json', { ...r.site, meta: { ...r.site.meta, updatedAt: new Date().toISOString() } });
  });
  await log(user, action, detail);
}

// Lead contract v1, step 6 (owner's variant A). After the first /admin edit data/content.json replaces the
// exported content, so a re-export does not reach the live site. /admin offers to apply the newer export.

/** Version of the exported content (content/site.json). */
export async function seedVersion(): Promise<string> { return sha256(await fs.readFile(SEED, 'utf8')).slice(0, 16); }

/** True when /admin edits exist and were made on another (or an unknown) exported version. */
export async function catalogueOutdated(): Promise<boolean> {
  if (!existsSync(LIVE())) return false;
  return (await readJson<{ version?: string }>('catalogue.json', {})).version !== await seedVersion();
}

/**
 * Apply the exported content: automatic backup first, then content/site.json replaces data/content.json
 * (all /admin content edits). Leads, users, integrations and logs are separate files and stay.
 */
export async function applyCatalogue(): Promise<string> {
  return withLock('content.json', async () => {
    const name = await backup('before-catalogue');
    const r = parseSite(JSON.parse(await fs.readFile(SEED, 'utf8')));
    if (!r.ok) throw new Error('content/site.json is invalid');
    const keep = await readJson<{ gaId?: string; gtmId?: string; webhookUrl?: string }>('integrations.json', {});
    const integrations = { ...r.site.integrations, ...(keep.gaId !== undefined ? { gaId: keep.gaId } : {}), ...(keep.gtmId !== undefined ? { gtmId: keep.gtmId } : {}), ...(keep.webhookUrl !== undefined ? { webhookUrl: keep.webhookUrl } : {}) };
    await writeJson('content.json', { ...r.site, integrations });
    await writeJson('catalogue.json', { version: await seedVersion() });
    return name;
  });
}

export async function backup(label: string): Promise<string> {
  const dir = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'backups');
  ensureDir(dir);
  const src = existsSync(LIVE()) ? LIVE() : SEED;
  const name = `${new Date().toISOString().replace(/[:.]/g, '-')}-${label.replace(/[^a-z0-9-]/gi, '')}.json`;
  await fs.copyFile(src, path.join(/*turbopackIgnore: true*/ dir, name));
  const all = (await fs.readdir(dir)).filter((f) => f.endsWith('.json')).sort().reverse();
  for (const old of all.slice(CONFIG.backupsKeep)) await fs.rm(path.join(/*turbopackIgnore: true*/ dir, old), { force: true });
  return name;
}

export async function listBackups(): Promise<string[]> {
  try { return (await fs.readdir(path.join(/*turbopackIgnore: true*/ DATA_DIR, 'backups'))).filter((f) => f.endsWith('.json')).sort().reverse(); } catch { return []; }
}

export async function restoreBackup(name: string): Promise<boolean> {
  if (!/^[\w.-]+\.json$/.test(name)) return false;
  const file = path.join(/*turbopackIgnore: true*/ DATA_DIR, 'backups', name);
  if (!existsSync(file)) return false;
  const r = parseSite(JSON.parse(await fs.readFile(file, 'utf8')));
  if (!r.ok) return false;
  await backup('before-restore');
  await writeJson('content.json', r.site);
  return true;
}

export function sha256(s: string): string { return createHash('sha256').update(s).digest('hex'); }
