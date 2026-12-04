/** Lead endpoint: double-submit CSRF token, same-origin check, honeypot, time trap, rate limit, schema validation. */
import { NextResponse, type NextRequest } from 'next/server';
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { getSite, log, updateJson } from '@/lib/content';
import { rateLimit } from '@/lib/auth';
import { forwardLead, type Lead } from '@/lib/leads';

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
  const ip = (req.headers.get('x-forwarded-for') ?? '').split(',')[0]?.trim() || 'local';
  if (!rateLimit(`lead:${ip}`, 10, 3600_000)) return fail(429, 'rate');

  const fd = await req.formData();
  const get = (k: string) => { const v = fd.get(k); return typeof v === 'string' ? v.trim() : ''; };
  if (get('website')) return NextResponse.json({ ok: true }); // honeypot: silently drop
  const ts = Number(get('_ts'));
  const now = Math.floor(Date.now() / 1000);
  if (!ts || now - ts < 3 || now - ts > 86400) return fail(422, 'timing');

  const site = await getSite();
  const form = site.forms.find((f) => f.id === get('_form'));
  if (!form) return fail(404, 'form');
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

  const lead: Lead = { id: randomBytes(8).toString('hex'), form: form.id, data, createdAt: new Date().toISOString(), status: 'new' };
  await updateJson<Lead[]>('leads.json', [], (leads) => [lead, ...leads].slice(0, 20000));
  await log('visitor', 'lead', form.id);
  void forwardLead(site, lead);
  return NextResponse.json({ ok: true });
}
