import { currentUser } from '@/lib/auth';
import { getSite, log, readJson } from '@/lib/content';
import { formLabels, notifySummary, type Lead } from '@/lib/leads';

export const dynamic = 'force-dynamic';

/** Leads / orders as CSV (UTF-8 BOM for Excel, spreadsheet-formula injection neutralised). */
export async function GET() {
  const user = await currentUser();
  if (!user) return new Response('Unauthorized', { status: 401 });
  const leads = await readJson<Lead[]>('leads.json', []);
  const site = await getSite();
  const labels: Record<string, string> = {};
  for (const f of site.forms) for (const [k, v] of Object.entries(formLabels(site, f.id, site.meta.defaultLocale))) labels[k] ??= v;
  // Service fields (_raw, …) go last; visible columns are titled with the form labels.
  const keys = [...new Set(leads.flatMap((l) => Object.keys(l.data)))].sort((a, b) => Number(a.startsWith('_')) - Number(b.startsWith('_')));
  const cell = (v: unknown) => {
    let s = String(v ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const rows = [['date', 'form', 'status', 'notification', ...keys.map((k) => labels[k] ?? k)], ...leads.map((l) => [l.createdAt, l.form, l.status, notifySummary(l.notify), ...keys.map((k) => l.data[k] ?? '')])];
  await log(user.login, 'leads export', `${leads.length} rows`);
  return new Response('﻿' + rows.map((r) => r.map(cell).join(',')).join('\r\n'), {
    headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': `attachment; filename="leads-${new Date().toISOString().slice(0, 10)}.csv"`, 'Cache-Control': 'no-store' },
  });
}
