/** Lead contract v1, step 3: ctx.lead() markup per target and the retry key of lead-client.js. */
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';
import { createCtx, templateById, toHtml } from '../src/core';
import '../src/catalogue';
import LEAD_CLIENT from '../src/catalogue/lead-client.js?raw';

describe('ctx.lead()', () => {
  const site = templateById('volume-studio')!.build();
  const page = site.pages[0]!;
  it('is null in the studio preview and for unknown forms', () => {
    expect(createCtx(site, page, { target: 'preview' }).lead('volume-request')).toBeNull();
    expect(createCtx(site, page, { target: 'php' }).lead('nope')).toBeNull();
  });
  it('binds PHP, Next and HTML exports to their endpoints', () => {
    const php = createCtx(site, page, { target: 'php' }).lead('volume-request')!;
    expect(php.attrs).toEqual({ 'data-lead': 'volume-request', 'data-lead-action': '/api/form.php', 'data-lead-csrf': 'php' });
    const phpHtml = php.hidden.map((n) => toHtml(n)).join('');
    expect(phpHtml).toContain('name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"');
    expect(phpHtml).toContain('name="website"');
    expect(createCtx(site, page, { target: 'next' }).lead('volume-request')!.attrs).toEqual({ 'data-lead': 'volume-request', 'data-lead-action': '/api/lead', 'data-lead-csrf': 'fetch' });
    const html = createCtx(site, page, { target: 'html' }).lead('volume-request')!;
    expect(html.attrs).toEqual({ 'data-lead': 'volume-request', 'data-lead-action': '' });
    expect(html.hidden.map((n) => toHtml(n)).join('')).not.toContain('_csrf');
    expect(html.live).toBe(true);
  });
});

describe('lead-client.js retry key', () => {
  function sandbox(replies: (() => Promise<Response>)[]) {
    const storage = new Map<string, string>();
    const sent: FormData[] = [];
    const window: Record<string, unknown> = {};
    const ctx = {
      window, location: { pathname: '/request/' }, FormData, Error, Math, Date, String, Object, Promise,
      sessionStorage: { getItem: (k: string) => storage.get(k) ?? null, setItem: (k: string, v: string) => storage.set(k, v), removeItem: (k: string) => storage.delete(k) },
      fetch: (_url: string, init?: { body?: FormData }) => { if (init?.body) sent.push(init.body); return replies.shift()!(); },
    };
    window.crypto = { randomUUID: () => 'uuid-' + sent.length + '-' + Math.random().toString(36).slice(2, 8) };
    runInNewContext(LEAD_CLIENT, ctx);
    const form = { getAttribute: (n: string) => ({ 'data-lead': 'order', 'data-lead-action': '/api/form.php', 'data-lead-csrf': '' } as Record<string, string>)[n] ?? null, querySelector: () => null };
    return { send: () => (window.baddyyLead as (f: unknown, d: unknown) => Promise<unknown>)(form, { name: 'Ann' }), sent, storage };
  }
  const json = (body: unknown, status = 200) => () => Promise.resolve(new Response(JSON.stringify(body), { status }));

  it('keeps the key across a network failure and clears it after success', async () => {
    const s = sandbox([() => Promise.reject(new TypeError('network')), json({ ok: true, duplicate: true }), json({ ok: true })]);
    await expect(s.send()).rejects.toThrow('network');
    expect(await s.send()).toEqual({ ok: true, duplicate: true });
    expect(s.sent[0]!.get('_key')).toBe(s.sent[1]!.get('_key'));
    expect([...s.storage.keys()]).toEqual([]);
    expect(await s.send()).toEqual({ ok: true, duplicate: false });
    expect(s.sent[2]!.get('_key')).not.toBe(s.sent[0]!.get('_key'));
  });

  it('keeps the key after a server error and sends _form, _ts and website', async () => {
    const s = sandbox([json({ ok: false, error: 'rate' }, 429), json({ ok: true })]);
    await expect(s.send()).rejects.toThrow('rate');
    await s.send();
    expect(s.sent[0]!.get('_key')).toBe(s.sent[1]!.get('_key'));
    expect(s.sent[1]!.get('_form')).toBe('order');
    expect(Number(s.sent[1]!.get('_ts'))).toBeGreaterThan(0);
    expect(s.sent[1]!.get('website')).toBe('');
  });
});
