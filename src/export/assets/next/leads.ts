import 'server-only';
import type { Site } from './core/schema';
import { readJson } from './content';

export const LEAD_STATUSES = ['new', 'in_progress', 'paid', 'shipped', 'done', 'cancelled'] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];
export interface Lead { id: string; form: string; data: Record<string, string>; createdAt: string; status: LeadStatus }

/** Integrations edited in /admin (Telegram token never leaves the server). */
export interface IntegrationSettings { gaId: string; gtmId: string; webhookUrl: string; telegramToken: string; telegramChat: string }

export async function integrations(site: Site): Promise<IntegrationSettings> {
  const saved = await readJson<Partial<IntegrationSettings>>('integrations.json', {});
  return { gaId: site.integrations.gaId, gtmId: site.integrations.gtmId, webhookUrl: site.integrations.webhookUrl, telegramToken: '', telegramChat: '', ...saved };
}

/** Forward to Telegram and/or webhook; never blocks or fails the visitor's request. */
export async function forwardLead(site: Site, lead: Lead): Promise<Record<string, boolean>> {
  const i = await integrations(site);
  const res: Record<string, boolean> = {};
  const text = `${site.meta.name} — ${lead.form}\n` + Object.entries(lead.data).map(([k, v]) => `${k}: ${v}`).join('\n');
  const send = async (url: string, init: RequestInit) => {
    try { const r = await fetch(url, { ...init, signal: AbortSignal.timeout(5000) }); return r.ok; } catch { return false; }
  };
  if (/^\d+:[\w-]{20,}$/.test(i.telegramToken) && i.telegramChat) {
    res.telegram = await send(`https://api.telegram.org/bot${i.telegramToken}/sendMessage`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ chat_id: i.telegramChat, text: text.slice(0, 4000) }) });
  }
  if (/^https:\/\/\S+$/.test(i.webhookUrl)) {
    res.webhook = await send(i.webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ site: site.meta.name, ...lead }) });
  }
  return res;
}
