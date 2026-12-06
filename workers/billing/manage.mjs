// Only subscriptions linked to checkout initiated by this account can be managed.
export async function listSubscriptions(env,id) {
  const result = await env.DB.prepare(`SELECT s.*, g.purchase_ms, g.product_id AS historical_product, g.purchase_ms IS NOT NULL AS verified_purchase
    FROM provider_subscriptions s JOIN subscription_owners o
    USING(provider,subscription_id) LEFT JOIN legacy_grants g USING(provider,subscription_id) WHERE (o.account_id=? OR o.account_id IN (SELECT guest_id FROM store_installations WHERE linked_account=?)) ORDER BY s.occurred_ms DESC`).bind(id,id).all();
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

/** Once submitted, reconcile an uncertain response in Paddle before any manual retry. */
export async function requestRefund(env,transaction) {
  if (!env.PADDLE_API_KEY || !['sandbox','live'].includes(env.PADDLE_ENVIRONMENT)) return;
  const claim=await env.DB.prepare("INSERT INTO refund_requests(transaction_id,status) VALUES(?,'submitting') ON CONFLICT DO NOTHING").bind(transaction).run();
  if (!claim.meta.changes) return;
  const host=env.PADDLE_ENVIRONMENT==='live'?'api.paddle.com':'sandbox-api.paddle.com';
  try {
    const result=await fetch('https://'+host+'/adjustments',{method:'POST',headers:{Authorization:'Bearer '+env.PADDLE_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({
      action:'refund',type:'full',reason:'Customer withdrawal within 14 days',transaction_id:transaction
    })});
    const adjustment=result.ok && (await result.json()).data;
    await env.DB.prepare("UPDATE refund_requests SET status=?,adjustment_id=? WHERE transaction_id=? AND status='submitting'")
      .bind(adjustment?'submitted':'review',adjustment?.id || null,transaction).run();
  } catch {
    await env.DB.prepare("UPDATE refund_requests SET status='review' WHERE transaction_id=? AND status='submitting'").bind(transaction).run();
  }
}
