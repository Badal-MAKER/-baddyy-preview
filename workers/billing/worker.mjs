import { sendNotices } from './notices.mjs';
import { legal } from './legal.mjs';
import { reader } from './rights.mjs';
import { account } from './account.mjs';
import { webQuote } from './quote.mjs';

// Ingress for provider snapshots. Account ownership is established separately by authenticated checkout.
const encoder = new TextEncoder();
async function verifiedPaddle(header, raw, secret, now) {
  if (!secret) return false;
  const parts = new URLSearchParams((header || '').replaceAll(';', '&'));
  const ts = parts.get('ts');
  if (!/^\d+$/.test(ts) || Math.abs(now / 1000 - Number(ts)) > 300) return false;
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['verify']);
  for (const sig of parts.getAll('h1')) {
    if (!/^[a-f0-9]{64}$/i.test(sig)) continue;
    const bytes = Uint8Array.from(sig.match(/../g), part => parseInt(part, 16));
    if (await crypto.subtle.verify('HMAC', key, bytes, encoder.encode(ts + ':' + raw))) return true;
  }
  return false;
}
// Constant-time check of a shared secret header: both sides are hashed to fixed-length digests first, so neither the
// length nor the first differing byte of the expected value shows in the response time.
async function sameSecret(given, expected) {
  if (typeof expected !== 'string' || !expected || typeof given !== 'string') return false;
  const [a, b] = await Promise.all([given, expected].map(v => crypto.subtle.digest('SHA-256', encoder.encode(v))));
  const x = new Uint8Array(a), y = new Uint8Array(b);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x[i] ^ y[i];
  return diff === 0;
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
  // A store the product is not sold through (Stripe, Amazon, promotional grants): the event is logged and acknowledged,
  // not projected — a 400 would only make RevenueCat retry it.
  if (!store) return null;
  return [e.original_transaction_id,e.app_user_id,store,e.product_id,e.type,e.expiration_at_ms ?? null,Number(e.type === 'CANCELLATION')];
}

export default {
  scheduled(event, env, ctx) { ctx.waitUntil(sendNotices(env,event.scheduledTime)); },
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    if (path === '/version') {
      if (request.method !== 'GET') return new Response(null, { status:405 });
      // BUILD_SHA is set at deploy (`wrangler deploy --var BUILD_SHA:<commit>`): the live Worker can be checked against GitHub.
      const sha = typeof env.BUILD_SHA === 'string' && /^[0-9a-f]{7,40}$/i.test(env.BUILD_SHA) ? env.BUILD_SHA : 'unknown';
      return Response.json({ worker:'billing', sha }, { headers:{'Cache-Control':'no-store'} });
    }
    if (path.startsWith('/legal/') && request.method==='GET') return legal(url,env);
    if (path === '/billing/guest' || path === '/billing/rights' || path === '/billing/sync') return reader(request,env);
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
      : await sameSecret(request.headers.get('Authorization'), env.RC_AUTHORIZATION);
    if (!verified) return new Response(null, { status:401 });
    let id, kind, time, row, transaction, receipt, historical, adjustment, transfer;
    try {
      const message = JSON.parse(raw);
      [id,kind,time] = provider === 'paddle' ? [message.event_id,message.event_type,Date.parse(message.occurred_at)] :
        [message.event.id,message.event.type,message.event.event_timestamp_ms];
      if (![id,kind].every(x => typeof x === 'string' && x.length) || !Number.isSafeInteger(time)) throw Error();
      if (provider === 'paddle' && kind === 'transaction.completed' && message.data?.subscription_id) {
        receipt=[message.data.id,message.data.subscription_id,time];
      }
      if (provider==='paddle' && ['adjustment.created','adjustment.updated'].includes(kind) && message.data.action==='refund') adjustment=message.data;
      if (provider==='revenuecat' && kind==='TRANSFER') transfer=message.event;
      row = snapshot(provider, message, env);
      if (provider==='revenuecat' && row && ['INITIAL_PURCHASE','NON_RENEWING_PURCHASE'].includes(kind)) {
        historical=[provider,row[0],row[3],message.event.purchased_at_ms];
      }
      if (provider==='paddle' && row && kind==='subscription.created') historical=[provider,row[0],row[3],Date.parse(message.data.started_at || message.data.created_at)];
      if (provider === 'paddle' && kind === 'subscription.created') transaction = message.data.transaction_id;
      if (row && (!row.slice(0,5).every(x => typeof x === 'string' && x.length) || (row[5] !== null && !Number.isSafeInteger(row[5])))) throw Error();
    } catch { return new Response(null, { status:400 }); }
    const writes = [env.DB.prepare('INSERT INTO billing_events VALUES(?,?,?,?) ON CONFLICT DO NOTHING').bind(provider,id,kind,time)];
    if (row) writes.push(env.DB.prepare(`INSERT INTO provider_subscriptions VALUES(?,?,?,?,?,?,?,?,?,?)
      ON CONFLICT(provider,subscription_id) DO UPDATE SET customer_id=excluded.customer_id, store=excluded.store,
      product_id=excluded.product_id, status=excluded.status, paid_until=excluded.paid_until,
      cancel_at_period_end=excluded.cancel_at_period_end, occurred_ms=excluded.occurred_ms, event_id=excluded.event_id
      WHERE excluded.occurred_ms > provider_subscriptions.occurred_ms`).bind(provider,...row,time,id));
    if (row && [env.PADDLE_PRO_YEARLY_FOUNDER,env.PADDLE_STUDIO_YEARLY_FOUNDER].includes(row[3]) && (row[6] || ['canceled','paused','past_due'].includes(row[4]))) {
      writes.push(env.DB.prepare('INSERT INTO founder_lapses VALUES(?,?) ON CONFLICT DO NOTHING').bind(provider,row[0]));
    }
    if (adjustment) writes.push(env.DB.prepare('UPDATE refund_requests SET status=?,adjustment_id=?,event_ms=? WHERE transaction_id=? AND event_ms<?').bind(adjustment.status,adjustment.id,time,adjustment.transaction_id,time));
    if (transfer && Array.isArray(transfer.transferred_from) && Array.isArray(transfer.transferred_to)) {
      const dest = transfer.transferred_to.find(id=>typeof id==='string' && !id.startsWith('$RCAnonymousID:'));
      if (dest) for (const from of transfer.transferred_from) {
        writes.push(env.DB.prepare(`INSERT INTO transfer_events VALUES(?,?,?) ON CONFLICT(from_user) DO UPDATE
          SET to_user=excluded.to_user,occurred_ms=excluded.occurred_ms WHERE excluded.occurred_ms>transfer_events.occurred_ms`).bind(from,dest,time));
        writes.push(env.DB.prepare(`UPDATE subscription_owners SET account_id=(SELECT guest_id FROM store_installations WHERE app_user_id=?)
          WHERE provider='revenuecat' AND account_id=(SELECT guest_id FROM store_installations WHERE app_user_id=?)
          AND EXISTS(SELECT 1 FROM store_installations WHERE app_user_id=?) AND EXISTS(SELECT 1 FROM transfer_events WHERE from_user=? AND to_user=? AND occurred_ms=?)`).bind(dest,from,dest,from,dest,time));
      }
    }
    if (historical && Number.isSafeInteger(historical[3])) writes.push(env.DB.prepare('INSERT INTO legacy_grants VALUES(?,?,?,?) ON CONFLICT DO NOTHING').bind(...historical));
    if (provider==='revenuecat' && row) writes.push(env.DB.prepare(`INSERT INTO subscription_owners
      SELECT 'revenuecat',?,guest_id FROM store_installations WHERE app_user_id=? ON CONFLICT(provider,subscription_id) DO NOTHING`).bind(row[0],row[1]));
    if (receipt) writes.push(env.DB.prepare('INSERT INTO paid_transactions VALUES(?,?,?) ON CONFLICT DO NOTHING').bind(...receipt));
    if (transaction && row) writes.push(env.DB.prepare(`INSERT INTO subscription_owners
      SELECT 'paddle',?,account_id FROM checkout_accounts WHERE transaction_id=? ON CONFLICT DO NOTHING`).bind(row[0],transaction));
    await env.DB.batch(writes);
    return new Response(null, {status:204});
  },
};
