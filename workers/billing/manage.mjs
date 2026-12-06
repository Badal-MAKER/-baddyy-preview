// Only subscriptions linked to checkout initiated by this account can be managed.
export async function listSubscriptions(env,id) {
  const result = await env.DB.prepare(`SELECT s.* FROM provider_subscriptions s JOIN subscription_owners o
    USING(provider,subscription_id) WHERE o.account_id=? ORDER BY s.occurred_ms DESC`).bind(id).all();
  return result.results;
}
export async function cancelSubscription(env,id,subscription) {
  const rows = await listSubscriptions(env,id);
  const sub = rows.find(s => s.provider==='paddle' && s.subscription_id===subscription);
  if (!sub) return 404;
  if (sub.cancel_at_period_end || sub.status==='canceled') return 200;
  if (!env.PADDLE_API_KEY || !['live','sandbox'].includes(env.PADDLE_ENVIRONMENT)) return 503;
  const host=env.PADDLE_ENVIRONMENT==='live'?'api.paddle.com':'sandbox-api.paddle.com';
  const r=await fetch('https://'+host+'/subscriptions/'+encodeURIComponent(subscription)+'/cancel',{
    method:'POST',headers:{Authorization:'Bearer '+env.PADDLE_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({effective_from:'next_billing_period'})
  });
  return r.ok ? 202 : 503;
}
