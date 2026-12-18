/** Lead endpoint: double-submit CSRF token, same-origin check, honeypot, time trap, rate limit, schema validation. */
import { NextResponse, type NextRequest } from 'next/server';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { getSite, log, readJson, updateJson } from '@/lib/content';
import { rateLimit } from '@/lib/auth';
import { notifyLead, type Lead } from '@/lib/leads';

export const dynamic = 'force-dynamic';
const COOKIE = 'wb_csrf';

export async function GET() {
  const token = randomBytes(24).toString('base64url');
  const res = NextResponse.json({ token }, { headers: { 'Cache-Control': 'no-store' } });
  res.cookies.set(COOKIE, token, { httpOnly: true, sameSite: 'strict', path: '/api/lead', secure: process.env.NODE_ENV === 'production' && process.env.WB_INSECURE_COOKIES !== '1', maxAge: 3600 });
  return res;
}

const fail = (status: number, error: string) => NextResponse.json({ ok: false, error }, { status });

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get(COOKIE)?.value ?? '';
  const header = req.headers.get('x-csrf-token') ?? '';
  if (!cookie || cookie.length !== header.length || !timingSafeEqual(Buffer.from(cookie), Buffer.from(header))) return fail(403, 'csrf');
  const origin = req.headers.get('origin');
  if (origin && new URL(origin).host !== req.headers.get('host')) return fail(403, 'origin');
  const ip = process.env.WB_TRUST_PROXY === '1'
    ? (req.headers.get('x-real-ip')?.trim() || (req.headers.get('x-forwarded-for') ?? '').split(',').map((v) => v.trim()).filter(Boolean).at(-1) || 'local')
    : 'local';

  const fd = await req.formData();
  const get = (k: string) => { const v = fd.get(k); return typeof v === 'string' ? v.trim() : ''; };
  if (get('website')) return NextResponse.json({ ok: true }); // honeypot: silently drop
  const ts = Number(get('_ts'));
  const now = Math.floor(Date.now() / 1000);
  if (!ts || now - ts < 3 || now - ts > 86400) return fail(422, 'timing');

  const site = await getSite();
  const form = site.forms.find((f) => f.id === get('_form'));
  if (!form) return fail(404, 'form');

  // Lead contract v1: a retry with the same key within 24 h is acknowledged without a second lead.
  const key = /^[A-Za-z0-9-]{8,64}$/.test(get('_key')) ? get('_key') : '';
  const since = new Date(Date.now() - 86400_000).toISOString();
  const seen = (leads: Lead[]) => !!key && leads.some((l) => l.key === key && l.form === form.id && l.createdAt >= since);
  if (seen(await readJson<Lead[]>('leads.json', []))) return NextResponse.json({ ok: true, duplicate: true });
  if (!rateLimit(`lead:${ip}`, 10, 3600_000)) return fail(429, 'rate');
  const data: Record<string, string> = {};
  for (const f of form.fields) {
    let v = get(f.name);
    if (f.type === 'checkbox') v = v ? 'yes' : '';
    if (v.length > f.maxLength) return fail(422, `too_long:${f.name}`);
    if (f.required && !v) return fail(422, `required:${f.name}`);
    if (f.type === 'date' && v) {
      const date = new Date(v + 'T00:00:00Z');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== v) return fail(422, `date:${f.name}`);
    }
    if (f.type === 'email' && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return fail(422, `email:${f.name}`);
    if (f.type === 'select' && v && !(f.options ?? []).includes(v)) return fail(422, `option:${f.name}`);
    data[f.name] = v;
  }
  const est = get('estimate');
  if (est) data.estimate = est.slice(0, 40);
  if ((Object.values(data).join(' ').match(/https?:\/\//gi) ?? []).length > 3) return fail(422, 'spam');

  // Optional machine-readable inputs of calculators (hidden in /admin, last column in CSV).
  const raw = get('_raw');
  if (raw) data._raw = raw.slice(0, 8000);

  // The lead is stored first (a failed notification never loses it); the delivery status is added after.
  const lead: Lead = { id: randomBytes(8).toString('hex'), form: form.id, data, createdAt: new Date().toISOString(), status: 'new', ...(key ? { key } : {}), notify: null };
  let duplicate = false;
  await updateJson<Lead[]>('leads.json', [], (leads) => {
    if (seen(leads)) { duplicate = true; return leads; }
    // Retain every accepted lead; retention/deletion must be an explicit owner decision.
    return [lead, ...leads];
  });
  if (duplicate) return NextResponse.json({ ok: true, duplicate: true });
  await log('visitor', 'lead', form.id);
  const notify = await notifyLead(site, lead);
  await updateJson<Lead[]>('leads.json', [], (leads) => leads.map((l) => (l.id === lead.id ? { ...l, notify } : l)));
  return NextResponse.json({ ok: true });
}
