import 'server-only';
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

/** Forward to Telegram and/or webhook; never blocks or fails the visitor's request. */
export async function forwardLead(site: Site, lead: Lead): Promise<{ telegram: NotifyState; webhook: NotifyState }> {
  const i = await integrations(site);
  const res: { telegram: NotifyState; webhook: NotifyState } = { telegram: 'off', webhook: 'off' };
  const labels = formLabels(site, lead.form, site.meta.defaultLocale);
  const visible = Object.entries(lead.data).filter(([k]) => !k.startsWith('_'));
  const text = `${site.meta.name} — ${lead.form}\n` + visible.map(([k, v]) => `${labels[k] ?? k}: ${v}`).join('\n');
  const send = async (url: string, init: RequestInit) => {
    try { const r = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) }); return r.ok; } catch { return false; }
  };
  if (i.telegramToken || i.telegramChat) res.telegram = 'failed';
  if (i.webhookUrl) res.webhook = 'failed';
  const ok = (sent: boolean): NotifyState => (sent ? 'ok' : 'failed');
  if (/^\d+:[\w-]{20,}$/.test(i.telegramToken) && i.telegramChat) {
    res.telegram = ok(await send(`https://api.telegram.org/bot${i.telegramToken}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: i.telegramChat, text: text.slice(0, 4000) }) }));
  }
  if (/^https:\/\/\S+$/.test(i.webhookUrl)) {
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
