import { account } from './account.mjs';
import { webQuote } from './quote.mjs';

// Ingress for provider snapshots. Account ownership is established separately by authenticated checkout.
const encoder = new TextEncoder();
async function verifiedPaddle(header, raw, secret, now) {
  if (!secret) return false;
  const parts = new URLSearchParams((header || '').replaceAll(';', '&'));
  const ts = parts.get('ts');
  if (!/^\d+$/.test(ts) || Math.abs(now / 1000 - Number(ts)) > 5) return false;
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const sig of parts.getAll('h1')) {
    if (!/^[a-f0-9]{64}$/i.test(sig)) continue;
    const bytes = Uint8Array.from(sig.match(/../g), part => parseInt(part, 16));
    if (await crypto.subtle.verify('HMAC', key, bytes, encoder.encode(ts + ':' + raw))) return true;
  }
  return false;
}
const paddleTypes = new Set(['created','activated','trialing','updated','paused','resumed','past_due','canceled'].map(k => 'subscription.' + k));
const rcTypes = new Set(['INITIAL_PURCHASE','RENEWAL','UNCANCELLATION','CANCELLATION','EXPIRATION','NON_RENEWING_PURCHASE']);
function snapshot(provider, message, env) {
  if (provider === 'paddle') {
    if (!paddleTypes.has(message.event_type)) return null;
    const s = message.data;
    if (!s || s.items?.length !== 1) throw Error('Unexpected subscription');
    return [s.id,s.customer_id,'paddle',s.items[0].price?.id,s.status,
      s.current_billing_period?.ends_at ? Date.parse(s.current_billing_period.ends_at) : null,
      Number(s.scheduled_change?.action === 'cancel')];
  }
  const e = message.event;
  if (e.environment !== env.RC_ENVIRONMENT || !['SANDBOX','PRODUCTION'].includes(e.environment)) throw Error('Wrong environment');
  if (!rcTypes.has(e.type)) return null;
  const store = { APP_STORE:'apple', PLAY_STORE:'google' }[e.store];
  return [e.original_transaction_id,e.app_user_id,store,e.product_id,e.type,e.expiration_at_ms ?? null,Number(e.type === 'CANCELLATION')];
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === '/account' || path.startsWith('/account/')) return account(request,env);
    if (path === '/billing/quote' && request.method === 'GET') {
      const config = await env.DB.prepare('SELECT ends_at FROM founder_config WHERE singleton=1').first();
      const offer = webQuote(url.searchParams.get('plan'),url.searchParams.get('billing'),config?.ends_at,Date.now());
      return Response.json(offer, {status:offer ? 200 : 400, headers:{'Cache-Control':'no-store'}});
    }
    const provider = { '/webhooks/paddle':'paddle', '/webhooks/revenuecat':'revenuecat' }[path];
    if (!provider) return new Response(null, { status:404 });
    if (request.method !== 'POST') return new Response(null, { status:405 });
    const raw = await request.text();
    const verified = provider === 'paddle'
      ? await verifiedPaddle(request.headers.get('Paddle-Signature'), raw, env.PADDLE_WEBHOOK_SECRET, Date.now())
      : env.RC_AUTHORIZATION && request.headers.get('Authorization') === env.RC_AUTHORIZATION;
    if (!verified) return new Response(null, { status:401 });
    let id, kind, time, row, transaction;
    try {
      const message = JSON.parse(raw);
      [id,kind,time] = provider === 'paddle' ? [message.event_id,message.event_type,Date.parse(message.occurred_at)] :
        [message.event.id,message.event.type,message.event.event_timestamp_ms];
      if (![id,kind].every(x => typeof x === 'string' && x.length) || !Number.isSafeInteger(time)) throw Error();
      row = snapshot(provider, message, env);
      if (provider === 'paddle' && kind === 'subscription.created') transaction = message.data.transaction_id;
      if (row && (!row.slice(0,5).every(x => typeof x === 'string' && x.length) || (row[5] !== null && !Number.isSafeInteger(row[5])))) throw Error();
    } catch { return new Response(null, { status:400 }); }
    const writes = [env.DB.prepare('INSERT INTO billing_events VALUES(?,?,?,?) ON CONFLICT DO NOTHING').bind(provider,id,kind,time)];
    if (row) writes.push(env.DB.prepare(`INSERT INTO provider_subscriptions VALUES(?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(provider,subscription_id) DO UPDATE SET customer_id=excluded.customer_id, store=excluded.store,
      product_id=excluded.product_id, status=excluded.status, paid_until=excluded.paid_until,
      cancel_at_period_end=excluded.cancel_at_period_end, occurred_ms=excluded.occurred_ms, event_id=excluded.event_id
      WHERE excluded.occurred_ms > provider_subscriptions.occurred_ms`).bind(provider,...row,time,id));
    if (transaction && row) writes.push(env.DB.prepare(`INSERT INTO subscription_owners
      SELECT 'paddle',?,account_id FROM checkout_accounts WHERE transaction_id=? ON CONFLICT DO NOTHING`).bind(row[0],transaction));
    await env.DB.batch(writes);
    return new Response(null, {status:204});
  },
};
