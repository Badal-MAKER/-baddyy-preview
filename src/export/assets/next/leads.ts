import 'server-only';
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';
import type { Site } from './core/schema';
import { readJson } from './content';

export const LEAD_STATUSES = ['new', 'in_progress', 'paid', 'shipped', 'done', 'cancelled'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
/** Delivery of the owner notification per channel (lead contract v1). */
export type NotifyState = 'ok' | 'failed' | 'off';
export interface LeadNotify { email: NotifyState; telegram: NotifyState; webhook: NotifyState }
export interface Lead { id: string; form: string; data: Record<string, string>; createdAt: string; status: LeadStatus; key?: string; notify?: LeadNotify | null }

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

/** Forward to Telegram and/or webhook; never blocks or fails the visitor's request. */
export async function forwardLead(site: Site, lead: Lead): Promise<{ telegram: NotifyState; webhook: NotifyState }> {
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
  if (/^\d+:[\w-]{20,}$/.test(i.telegramToken) && i.telegramChat) {
    res.telegram = ok(await send(`https://api.telegram.org/bot${i.telegramToken}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: i.telegramChat, text: text.slice(0, 4000) }) }));
  }
  if (/^https:\/\/\S+$/.test(i.webhookUrl) && await isSafeWebhookUrl(i.webhookUrl)) {
    res.webhook = ok(await send(i.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ site: site.meta.name, id: lead.id, form: lead.form, data: Object.fromEntries(visible), createdAt: lead.createdAt }) }));
  }
  return res;
}

/**
 * Notify the owner about a stored lead. The Next.js export has no mail transport: a form with notifyEmail
 * is reported as 'failed' for e-mail (shown in /admin) — use Telegram or a webhook (e.g. to a mail service).
 */
export async function notifyLead(site: Site, lead: Lead): Promise<LeadNotify> {
  const form = site.forms.find((f) => f.id === lead.form);
  const email: NotifyState = form?.notifyEmail ? 'failed' : 'off';
  try { return { email, ...(await forwardLead(site, lead)) }; } catch { return { email, telegram: 'failed', webhook: 'failed' }; }
}
