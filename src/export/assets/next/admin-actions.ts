'use server';
/**
 * /admin server actions. Next.js verifies the Origin of every Server Action (CSRF);
 * cookies are httpOnly + SameSite=Strict; every write is backed up and logged.
 */
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { timingSafeEqual } from 'node:crypto';
import { applyCatalogue, backup, getSite, log, restoreBackup, saveSite, sha256, writeJson } from '@/lib/content';
import { currentUser, endSession, hashPassword, rateLimit, saveUsers, startSession, users, verifyPassword, type Role, type User } from '@/lib/auth';
import { forwardLead, integrations, LEAD_STATUSES, readAllLeads, retryNotify, updateLead, type Lead } from '@/lib/leads';
import { CONFIG } from '@/lib/config';
import { isPublicWebhookUrl, type Site } from '@/lib/core/schema';

const s = (fd: FormData, k: string) => { const v = fd.get(k); return typeof v === 'string' ? v.trim() : ''; };
const sameHash = (a: string, b: string) => {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
};
// Only trust proxy forwarding headers when explicitly behind a reverse proxy (WB_TRUST_PROXY=1);
// use the rightmost (proxy-appended) XFF entry so clients cannot bypass rate limits by spoofing the left side.
const ip = async () => {
  if (process.env.WB_TRUST_PROXY !== '1') return 'local';
  const h = await headers();
  const real = h.get('x-real-ip')?.trim();
  if (real) return real;
  const xff = (h.get('x-forwarded-for') ?? '').split(',').map((v) => v.trim()).filter(Boolean);
  return xff.at(-1) ?? 'local';
};

async function need(role: Role = 'editor'): Promise<User> {
  const u = await currentUser();
  if (!u) redirect('/admin?p=login');
  if (role === 'admin' && u.role !== 'admin') redirect('/admin?p=forbidden');
  return u;
}

function setDeep(obj: unknown, path: string[], value: unknown): unknown {
  const [k, ...rest] = path;
  if (k === undefined) return value;
  const base: Record<string, unknown> | unknown[] = Array.isArray(obj) ? [...obj] : obj && typeof obj === 'object' ? { ...(obj as Record<string, unknown>) } : /^\d+$/.test(k) ? [] : {};
  (base as Record<string, unknown>)[k] = setDeep((base as Record<string, unknown>)[k], rest, value);
  return base;
}

async function commit(site: Site, user: User, action: string, detail = '') {
  await saveSite(site, user.login, action, detail);
  revalidatePath('/', 'layout');
}

export async function setup(fd: FormData) {
  if ((await users()).length) redirect('/admin?p=login');
  if (!rateLimit(`setup:${await ip()}`, 10, 900_000)) redirect('/admin?p=setup&e=rate');
  if (!sameHash(sha256(s(fd, 'token')), CONFIG.setupTokenHash)) redirect('/admin?p=setup&e=token');
  if (!/^[a-z0-9._-]{3,40}$/i.test(s(fd, 'login')) || s(fd, 'password').length < 12) redirect('/admin?p=setup&e=input');
  await saveUsers([{ login: s(fd, 'login'), role: 'admin', hash: hashPassword(s(fd, 'password')), created: new Date().toISOString() }]);
  await log(s(fd, 'login'), 'setup', 'admin account created');
  await startSession(s(fd, 'login'));
  redirect('/admin');
}

export async function login(fd: FormData) {
  if (!rateLimit(`login:${await ip()}`, 8, 900_000)) redirect('/admin?p=login&e=rate');
  const u = (await users()).find((x) => x.login === s(fd, 'login'));
  if (!u || !verifyPassword(s(fd, 'password'), u.hash)) { await new Promise((r) => setTimeout(r, 400)); redirect('/admin?p=login&e=auth'); }
  await startSession(u.login);
  await log(u.login, 'login');
  redirect('/admin');
}

export async function logout() {
  const u = await currentUser();
  if (u) await log(u.login, 'logout');
  await endSession();
  redirect('/admin?p=login');
}

export async function saveTexts(fd: FormData) {
  const u = await need();
  let site = await getSite();
  const pageId = s(fd, 'page');
  let changed = 0;
  for (const [key, value] of fd.entries()) {
    if (!key.startsWith('t|') || typeof value !== 'string') continue;
    const [, secId, path, locale] = key.split('|');
    if (!secId || !path || !locale || !site.meta.locales.includes(locale)) continue;
    const segs = [...path.split('.'), locale];
    const apply = (sec: Site['pages'][number]['sections'][number]) => (sec.id === secId ? { ...sec, props: setDeep(sec.props, segs, value.slice(0, 5000)) as Record<string, unknown> } : sec);
    site = { ...site, pages: site.pages.map((p) => ({ ...p, sections: p.sections.map(apply) })), layout: { header: site.layout.header ? apply(site.layout.header) : null, footer: site.layout.footer ? apply(site.layout.footer) : null } };
    changed++;
  }
  await commit(site, u, 'texts', `${pageId}: ${changed} fields`);
  redirect(`/admin?p=pages&page=${encodeURIComponent(pageId)}&ok=1`);
}

export async function saveSeo(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const pages = site.pages.map((p) => {
    const title = { ...p.title }; const description = { ...p.description };
    for (const l of site.meta.locales) {
      const t = s(fd, `${p.id}|${l}|title`); const d = s(fd, `${p.id}|${l}|description`);
      if (t) title[l] = t.slice(0, 70);
      if (d) description[l] = d.slice(0, 170);
    }
    return { ...p, title, description, noindex: fd.get(`${p.id}|noindex`) === 'on' };
  });
  await commit({ ...site, pages }, u, 'seo');
  redirect('/admin?p=seo&ok=1');
}

export async function saveItem(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const cid = s(fd, 'collection');
  const col = site.collections.find((c) => c.id === cid);
  if (!col) redirect('/admin?p=collections');
  const id = s(fd, 'id') || `it_${Date.now().toString(36)}`;
  const prev = col.items.find((i) => i.id === id);
  const data: Record<string, unknown> = { ...(prev?.data ?? {}) };
  for (const f of col.fields) {
    if (f.type === 'image') {
      const src = s(fd, `f_${f.key}_src`);
      data[f.key] = src ? { src, alt: { [site.meta.defaultLocale]: s(fd, `f_${f.key}_alt`) }, width: 1600, height: 1000 } : undefined;
    } else if (f.localized) {
      data[f.key] = Object.fromEntries(site.meta.locales.map((l) => [l, s(fd, `f_${f.key}_${l}`)]));
    } else if (f.type === 'number') data[f.key] = s(fd, `f_${f.key}`) ? Number(s(fd, `f_${f.key}`)) : undefined;
    else if (f.type === 'boolean') data[f.key] = fd.get(`f_${f.key}`) === 'on';
    else data[f.key] = s(fd, `f_${f.key}`);
  }
  for (const k of Object.keys(data)) if (data[k] === undefined) delete data[k];
  const slug = s(fd, 'slug').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const item = { id, slug, data, draft: s(fd, 'status') === 'draft', publishedAt: s(fd, 'publishedAt') ? new Date(s(fd, 'publishedAt')).toISOString() : new Date().toISOString() };
  const items = prev ? col.items.map((i) => (i.id === id ? item : i)) : [item, ...col.items];
  await commit({ ...site, collections: site.collections.map((c) => (c.id === cid ? { ...c, items } : c)) }, u, 'item', `${cid}/${slug} (${item.draft ? 'draft' : 'published'})`);
  redirect(`/admin?p=collections&c=${cid}&ok=1`);
}

export async function deleteItem(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const cid = s(fd, 'collection');
  await commit({ ...site, collections: site.collections.map((c) => (c.id === cid ? { ...c, items: c.items.filter((i) => i.id !== s(fd, 'id')) } : c)) }, u, 'item delete', `${cid}/${s(fd, 'id')}`);
  redirect(`/admin?p=collections&c=${cid}&ok=1`);
}

export async function saveCategories(fd: FormData) {
  const u = await need();
  const site = await getSite();
  const cid = s(fd, 'collection');
  const cats = [...new Set(s(fd, 'categories').split('\n').map((x) => x.trim()).filter(Boolean))].slice(0, 100);
  const collections = site.collections.map((c) => (c.id !== cid ? c : { ...c, fields: c.fields.some((f) => f.key === 'category') ? c.fields.map((f) => (f.key === 'category' ? { ...f, type: 'select' as const, options: cats } : f)) : [...c.fields, { key: 'category', label: { [site.meta.defaultLocale]: 'Category' }, type: 'select' as const, required: false, localized: false, options: cats }] }));
  await commit({ ...site, collections }, u, 'categories', cid);
  redirect(`/admin?p=collections&c=${cid}&ok=1`);
}

export async function leadStatus(fd: FormData) {
  const u = await need();
  const status = s(fd, 'status') as Lead['status'];
  if (!LEAD_STATUSES.includes(status)) redirect('/admin?p=leads');
  await updateLead(s(fd, 'id'), (l) => ({ ...l, status }));
  await log(u.login, 'lead status', `${s(fd, 'id')} → ${status}`);
  redirect('/admin?p=leads&ok=1');
}

/** Send a lead's notification again: only the channels marked "Not delivered"; rate-limited per user; logged. */
export async function retryLeadNotify(fd: FormData) {
  const u = await need();
  if (!rateLimit(`retry:${u.login}`, 30, 3_600_000)) redirect('/admin?p=leads&retry=rate');
  const id = s(fd, 'id');
  const lead = (await readAllLeads()).find((l) => l.id === id);
  const again = lead ? await retryNotify(await getSite(), lead) : null;
  if (!lead || !again) redirect('/admin?p=leads&retry=none');
  await updateLead(id, (l) => ({ ...l, notify: { email: 'off', telegram: 'off', webhook: 'off', ...l.notify, ...again } }));
  await log(u.login, 'lead notify retry', `${id} → ${JSON.stringify(again)}`);
  redirect(`/admin?p=leads&retry=${Object.values(again).includes('failed') ? 'failed' : 'ok'}`);
}

export async function deleteLead(fd: FormData) {
  const u = await need('admin');
  await updateLead(s(fd, 'id'), () => null);
  await log(u.login, 'lead delete', s(fd, 'id'));
  redirect('/admin?p=leads&ok=1');
}

export async function saveIntegrations(fd: FormData) {
  const u = await need('admin');
  const site = await getSite();
  const cur = await integrations(site);
  const ga = s(fd, 'gaId').toUpperCase(); const gtm = s(fd, 'gtmId').toUpperCase(); const hook = s(fd, 'webhookUrl'); const tok = s(fd, 'telegramToken'); const chat = s(fd, 'telegramChat');
  const next = {
    gaId: /^(G-[A-Z0-9]{4,})?$/.test(ga) ? ga : cur.gaId,
    gtmId: /^(GTM-[A-Z0-9]{4,})?$/.test(gtm) ? gtm : cur.gtmId,
    webhookUrl: !hook || (/^https:\/\/\S+$/.test(hook) && isPublicWebhookUrl(hook)) ? hook : cur.webhookUrl,
    telegramToken: tok === '••••••' ? cur.telegramToken : !tok || /^\d+:[\w-]{20,}$/.test(tok) ? tok : cur.telegramToken,
    telegramChat: /^(-?\d{1,20}|@\w{4,})?$/.test(chat) ? chat : cur.telegramChat,
  };
  await writeJson('integrations.json', next);
  // GA/GTM ids are rendered by the site layout from site.json → keep them in sync.
  await commit({ ...site, integrations: { gaId: next.gaId, gtmId: next.gtmId, webhookUrl: next.webhookUrl } }, u, 'integrations', `GA ${next.gaId || '—'}, GTM ${next.gtmId || '—'}, webhook ${next.webhookUrl ? 'on' : 'off'}, telegram ${next.telegramToken ? 'on' : 'off'}`);
  if (s(fd, 'test') === '1') {
    const r = await forwardLead(await getSite(), { id: 'test', form: 'test', data: { message: 'Test from /admin' }, createdAt: new Date().toISOString(), status: 'new' });
    redirect(`/admin?p=integrations&ok=1&test=${encodeURIComponent(JSON.stringify(r))}`);
  }
  redirect('/admin?p=integrations&ok=1');
}

export async function manageUsers(fd: FormData) {
  const u = await need('admin');
  const list = await users();
  const action = s(fd, 'action'); const loginName = s(fd, 'login'); const pw = s(fd, 'password'); const role = s(fd, 'role') as Role;
  if (action === 'add' && /^[a-z0-9._-]{3,40}$/i.test(loginName) && pw.length >= 12 && (role === 'admin' || role === 'editor') && !list.some((x) => x.login === loginName)) {
    await saveUsers([...list, { login: loginName, role, hash: hashPassword(pw), created: new Date().toISOString() }]);
    await log(u.login, 'user add', `${loginName} (${role})`);
  } else if (action === 'delete' && loginName !== u.login) {
    await saveUsers(list.filter((x) => x.login !== loginName));
    await log(u.login, 'user delete', loginName);
  } else if (action === 'password' && pw.length >= 12) {
    await saveUsers(list.map((x) => (x.login === loginName ? { ...x, hash: hashPassword(pw) } : x)));
    await log(u.login, 'user password', loginName);
  } else redirect('/admin?p=users&e=input');
  redirect('/admin?p=users&ok=1');
}

export async function backups(fd: FormData) {
  const u = await need('admin');
  if (s(fd, 'action') === 'create') { await backup('manual'); await log(u.login, 'backup', 'manual'); }
  if (s(fd, 'action') === 'restore') { const ok = await restoreBackup(s(fd, 'name')); await log(u.login, 'restore', s(fd, 'name')); revalidatePath('/', 'layout'); if (!ok) redirect('/admin?p=backups&e=missing'); }
  redirect('/admin?p=backups&ok=1');
}

/** Lead contract v1, step 6: apply the exported catalogue (admin only, automatic backup first). */
export async function catalogueApply() {
  const u = await need('admin');
  const name = await applyCatalogue();
  await log(u.login, 'catalogue apply', name);
  revalidatePath('/', 'layout');
  redirect('/admin?ok=1');
}
