import 'server-only';
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import { promises as fs } from 'node:fs';
import { randomBytes } from 'node:crypto';
import type { Site } from './core/schema';
import { DATA_DIR, readJson, withLock, writeJson } from './content';

export const LEAD_STATUSES = ['new', 'in_progress', 'paid', 'shipped', 'done', 'cancelled'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
/** Delivery of the owner notification per channel (lead contract v1). */
export type NotifyState = 'ok' | 'failed' | 'off';
export interface LeadNotify { email: NotifyState; telegram: NotifyState; webhook: NotifyState }
export interface Lead { id: string; form: string; data: Record<string, string>; createdAt: string; status: LeadStatus; key?: string; notify?: LeadNotify | null }

/**
 * Lead storage: data/leads.json holds the newest leads (at most leadsActiveMax()); on overflow the oldest
 * move to data/leads-archive-<time>-<rand>.json. Nothing is deleted. All writes share the leads.json lock;
 * the archive is written before leads.json, so a failure in between leaves a copy in both files and
 * readAllLeads() shows each lead once (the active copy wins).
 */
const LEADS = 'leads.json';
const ARCHIVE = /^leads-archive-[\w-]+\.json$/;
/** WB_LEADS_ACTIVE_MAX: a whole number ≥ 10 (smaller values would archive almost every lead); otherwise 25,000. */
export function leadsActiveMax(): number {
  const n = Number(process.env.WB_LEADS_ACTIVE_MAX);
  return Number.isSafeInteger(n) && n >= 10 ? n : 25_000;
}
async function archiveNames(): Promise<string[]> {
  const names = await fs.readdir(DATA_DIR).catch((e: NodeJS.ErrnoException) => { if (e.code === 'ENOENT') return [] as string[]; throw e; });
  return names.filter((n) => ARCHIVE.test(n)).sort().reverse(); // newest archive first
}

/** Every lead, newest first: leads.json, then the archives; each id once. */
export async function readAllLeads(): Promise<Lead[]> {
  const seen = new Set<string>();
  const out: Lead[] = [];
  for (const name of [LEADS, ...(await archiveNames())]) {
    for (const l of await readJson<Lead[]>(name, [])) if (!seen.has(l.id)) { seen.add(l.id); out.push(l); }
  }
  return out;
}

/** Stores a new lead unless isDuplicate(active leads); archives the oldest on overflow. Returns false for a duplicate. */
export function storeLead(lead: Lead, isDuplicate: (leads: Lead[]) => boolean): Promise<boolean> {
  return withLock(LEADS, async () => {
    const active = await readJson<Lead[]>(LEADS, []);
    // A retry key is checked for 24 h: archives written in that window may hold a just-archived lead.
    const cutoff = new Date(Date.now() - 86_400_000).toISOString().replace(/[:.]/g, '-');
    const fresh = (await archiveNames()).filter((n) => n.slice('leads-archive-'.length) >= cutoff);
    const recent = [...active, ...(await Promise.all(fresh.map((n) => readJson<Lead[]>(n, [])))).flat()];
    if (isDuplicate(recent)) return false;
    let next = [lead, ...active];
    const max = leadsActiveMax();
    if (next.length > max) {
      const keep = Math.max(1, max - Math.ceil(max / 5));
      await writeJson(`leads-archive-${new Date().toISOString().replace(/[:.]/g, '-')}-${randomBytes(4).toString('hex')}.json`, next.slice(keep));
      next = next.slice(0, keep);
    }
    await writeJson(LEADS, next);
    return true;
  });
}

/** Changes (or, with null, deletes) one lead wherever it is stored. Returns false if no lead has this id. */
export function updateLead(id: string, change: (lead: Lead) => Lead | null): Promise<boolean> {
  return withLock(LEADS, async () => {
    let found = false;
    for (const name of [LEADS, ...(await archiveNames())]) {
      const list = await readJson<Lead[]>(name, []);
      if (!list.some((l) => l.id === id)) continue;
      found = true;
      await writeJson(name, list.flatMap((l) => (l.id === id ? (change(l) ?? []) : [l])));
    }
    return found;
  });
}

/** Overall state: '' (older leads without a status) | 'off' | 'failed' | 'ok'. */
export function notifySummary(n: LeadNotify | null | undefined): '' | NotifyState {
  if (!n) return '';
  const set = Object.values(n).filter((v) => v !== 'off');
  if (!set.length) return 'off';
  return set.includes('failed') ? 'failed' : 'ok';
}

/** Field labels of a form: name → label in the given locale. */
export function formLabels(site: Site, formId: string, locale: string): Record<string, string> {
  const form = site.forms.find((f) => f.id === formId);
  const out: Record<string, string> = {};
  for (const f of form?.fields ?? []) {
    const l = (f.label as Record<string, string>)[locale] || (f.label as Record<string, string>)[site.meta.defaultLocale] || Object.values(f.label as Record<string, string>)[0] || '';
    if (l.trim()) out[f.name] = l;
  }
  return out;
}

/** Integrations edited in /admin (Telegram token never leaves the server). */
export interface IntegrationSettings { gaId: string; gtmId: string; webhookUrl: string; telegramToken: string; telegramChat: string }

export async function integrations(site: Site): Promise<IntegrationSettings> {
  const saved = await readJson<Partial<IntegrationSettings>>('integrations.json', {});
  return { gaId: site.integrations.gaId, gtmId: site.integrations.gtmId, webhookUrl: site.integrations.webhookUrl, telegramToken: '', telegramChat: '', ...saved };
}

function isPrivateIpv4(ip: string): boolean {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return true;
  const [a, b, c] = parts as [number, number, number, number];
  if (a === 0 || a === 10 || a === 127 || a >= 224) return true;
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT 100.64.0.0/10
  if (a === 169 && b === 254) return true; // link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true;
  if (a === 192 && (b === 168 || (b === 0 && (c === 0 || c === 2)))) return true;
  if (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) return true;
  if (a === 203 && b === 0 && c === 113) return true;
  return false;
}

/** Returns true if an IPv4/IPv6 address belongs to private, loopback, link-local, multicast, CGNAT, or reserved ranges. */
export function isPrivateIp(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase().replace(/^\[|\]$/g, '').split('%')[0] ?? '';
  const kind = isIP(ip);
  if (kind === 4) return isPrivateIpv4(ip);
  if (kind !== 6) return true;
  const mappedV4 = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(ip);
  if (mappedV4) return isPrivateIpv4(mappedV4[1]!);
  const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(ip);
  if (mappedHex) {
    const hi = parseInt(mappedHex[1]!, 16);
    const lo = parseInt(mappedHex[2]!, 16);
    return isPrivateIpv4(`${(hi >> 8) & 255}.${hi & 255}.${(lo >> 8) & 255}.${lo & 255}`);
  }
  // Expand compressed IPv6 to 8 16-bit groups.
  const halves = ip.split('::');
  if (halves.length > 2) return true;
  const left = halves[0] ? halves[0].split(':') : [];
  const right = halves[1] ? halves[1].split(':') : [];
  const missing = 8 - (left.length + right.length);
  if (missing < 0) return true;
  const groups = [...left, ...Array<string>(missing).fill('0'), ...right].map((g) => parseInt(g || '0', 16));
  if (groups.length !== 8 || groups.some((g) => Number.isNaN(g) || g < 0 || g > 0xffff)) return true;
  const [g0, g1, g2, g3, g4, g5, g6, g7] = groups as [number, number, number, number, number, number, number, number];
  // :: (unspecified) and ::1 (loopback)
  if (g0 === 0 && g1 === 0 && g2 === 0 && g3 === 0 && g4 === 0 && g5 === 0 && g6 === 0 && (g7 === 0 || g7 === 1)) return true;
  // ::ffff:0:0/96 (IPv4-mapped)
  if (g0 === 0 && g1 === 0 && g2 === 0 && g3 === 0 && g4 === 0 && g5 === 0xffff) {
    return isPrivateIpv4(`${(g6 >> 8) & 255}.${g6 & 255}.${(g7 >> 8) & 255}.${g7 & 255}`);
  }
  if ((g0 & 0xfe00) === 0xfc00) return true; // fc00::/7 ULA private
  if ((g0 & 0xffc0) === 0xfe80) return true; // fe80::/10 link-local
  if ((g0 & 0xffc0) === 0xfec0) return true; // fec0::/10 site-local
  if ((g0 & 0xff00) === 0xff00) return true; // ff00::/8 multicast
  if (g0 === 0x0100 && g1 === 0 && g2 === 0 && g3 === 0) return true; // 100::/64 discard
  if (g0 === 0x2001 && g1 === 0x0db8) return true; // 2001:db8::/32 documentation
  if (g0 === 0x0064 && g1 === 0xff9b && g2 === 0 && g3 === 0 && g4 === 0 && g5 === 0) return true; // 64:ff9b::/96 NAT64
  return false;
}

export type DnsResolver = (host: string) => Promise<Array<{ address: string }>>;

/** Verifies a webhook URL is HTTPS, non-local, and resolves exclusively to public IP addresses. */
export async function isSafeWebhookUrl(rawUrl: string, resolve: DnsResolver = (h) => lookup(h, { all: true, verbatim: true })): Promise<boolean> {
  let u: URL;
  try { u = new URL(rawUrl); } catch { return false; }
  if (u.protocol !== 'https:' || u.username || u.password) return false;
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local') || host.endsWith('.internal')) return false;
  const bare = host.startsWith('[') && host.endsWith(']') ? host.slice(1, -1) : host;
  if (isIP(bare)) return !isPrivateIp(bare);
  try {
    const records = await resolve(bare);
    return records.length > 0 && records.every((r) => !isPrivateIp(r.address));
  } catch {
    return false;
  }
}

export type NotifyChannel = keyof LeadNotify;
const ALL_CHANNELS: NotifyChannel[] = ['email', 'telegram', 'webhook'];

/** Forward to Telegram and/or webhook; never blocks or fails the visitor's request. `channels` limits a retry. */
export async function forwardLead(site: Site, lead: Lead, channels: NotifyChannel[] = ['telegram', 'webhook']): Promise<{ telegram: NotifyState; webhook: NotifyState }> {
  const i = await integrations(site);
  const res: { telegram: NotifyState; webhook: NotifyState } = { telegram: 'off', webhook: 'off' };
  const labels = formLabels(site, lead.form, site.meta.defaultLocale);
  const visible = Object.entries(lead.data).filter(([k]) => !k.startsWith('_'));
  const text = `${site.meta.name} — ${lead.form}\n` + visible.map(([k, v]) => `${labels[k] ?? k}: ${v}`).join('\n');
  const send = async (url: string, init: RequestInit) => {
    try { const r = await fetch(url, { ...init, redirect: 'error', signal: AbortSignal.timeout(5000) }); return r.ok; } catch { return false; }
  };
  if (i.telegramToken || i.telegramChat) res.telegram = 'failed';
  if (i.webhookUrl) res.webhook = 'failed';
  const ok = (sent: boolean): NotifyState => (sent ? 'ok' : 'failed');
  if (channels.includes('telegram') && /^\d+:[\w-]{20,}$/.test(i.telegramToken) && i.telegramChat) {
    res.telegram = ok(await send(`https://api.telegram.org/bot${i.telegramToken}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: i.telegramChat, text: text.slice(0, 4000) }) }));
  }
  if (channels.includes('webhook') && /^https:\/\/\S+$/.test(i.webhookUrl) && await isSafeWebhookUrl(i.webhookUrl)) {
    res.webhook = ok(await send(i.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ site: site.meta.name, id: lead.id, form: lead.form, data: Object.fromEntries(visible), createdAt: lead.createdAt }) }));
  }
  return res;
}

/** Resend e-mail API (fixed address: the key is never sent anywhere else). */
export const RESEND_API = 'https://api.resend.com/emails';
const EMAIL = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]+$/;

/**
 * Mail transport settings, only from the server environment (never from the site, /admin or the code):
 * RESEND_API_KEY and RESEND_FROM — an address on a domain verified in Resend, optionally "Name <address>".
 * Without both, e-mail notifications are honestly reported as "Not delivered".
 */
export function resendConfig(env: NodeJS.ProcessEnv = process.env): { key: string; from: string } | null {
  const key = (env.RESEND_API_KEY ?? '').trim();
  const from = (env.RESEND_FROM ?? '').trim();
  const addr = /^[^<>\r\n]{0,80}<([^<>]+)>$/.exec(from)?.[1] ?? from;
  return /^[\x21-\x7e]{8,200}$/.test(key) && EMAIL.test(addr) && !/[\r\n]/.test(from) ? { key, from } : null;
}

/** E-mail the lead to the form's notifyEmail through Resend. 'ok' = accepted by Resend, not read by the owner. */
export async function emailLead(site: Site, lead: Lead, to: string): Promise<NotifyState> {
  const cfg = resendConfig();
  if (!cfg || !EMAIL.test(to)) return 'failed';
  const labels = formLabels(site, lead.form, site.meta.defaultLocale);
  const text = Object.entries(lead.data).filter(([k]) => !k.startsWith('_')).map(([k, v]) => `${labels[k] ?? k}: ${String(v).replace(/[\r\n]+/g, ' ')}`).join('\n');
  try {
    const r = await fetch(RESEND_API, {
      method: 'POST', redirect: 'error', signal: AbortSignal.timeout(10_000),
      headers: { Authorization: `Bearer ${cfg.key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: cfg.from, to: [to], subject: `New request: ${site.meta.name}`.slice(0, 200), text: `${text}\n\n${lead.createdAt}` }),
    });
    return r.ok ? 'ok' : 'failed';
  } catch { return 'failed'; }
}

async function deliver(site: Site, lead: Lead, channels: NotifyChannel[]): Promise<Partial<LeadNotify>> {
  const form = site.forms.find((f) => f.id === lead.form);
  const out: Partial<LeadNotify> = {};
  if (channels.includes('email')) out.email = form?.notifyEmail ? await emailLead(site, lead, form.notifyEmail) : 'off';
  const rest = channels.filter((c): c is 'telegram' | 'webhook' => c !== 'email');
  if (rest.length) {
    let f: { telegram: NotifyState; webhook: NotifyState };
    try { f = await forwardLead(site, lead, rest); } catch { f = { telegram: 'failed', webhook: 'failed' }; }
    for (const c of rest) out[c] = f[c];
  }
  return out;
}

/** Notify the owner about a stored lead: e-mail through Resend (server environment) + Telegram/webhook. */
export async function notifyLead(site: Site, lead: Lead): Promise<LeadNotify> {
  return await deliver(site, lead, ALL_CHANNELS) as LeadNotify;
}

/**
 * Retry a stored lead's notification: only channels marked 'failed' are sent again, delivered ones stay as they
 * are (nobody gets a message twice). Returns the statuses to merge, or null when there is nothing to retry.
 */
export async function retryNotify(site: Site, lead: Lead): Promise<Partial<LeadNotify> | null> {
  const failed = ALL_CHANNELS.filter((c) => lead.notify?.[c] === 'failed');
  return failed.length ? deliver(site, lead, failed) : null;
}
