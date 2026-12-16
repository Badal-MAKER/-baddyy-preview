import { sendEmail } from './account.mjs';

const day = 86400000;
export async function sendNotices(env, now) {
  const yearly = ['PADDLE_PRO_YEARLY','PADDLE_STUDIO_YEARLY','PADDLE_PRO_YEARLY_FOUNDER','PADDLE_STUDIO_YEARLY_FOUNDER','APPLE_PRO_YEARLY','APPLE_STUDIO_YEARLY','GOOGLE_PRO_YEARLY','GOOGLE_STUDIO_YEARLY']
    .map(key=>env[key]).filter(Boolean);
  for (const days of [30,7]) {
    if (!yearly.length) break;
    const rows = await env.DB.prepare(`SELECT s.*, coalesce(i.contact_email,a.email) as recipient
      FROM provider_subscriptions s JOIN subscription_owners o USING(provider,subscription_id)
      JOIN accounts a ON a.id=o.account_id LEFT JOIN oauth_identities i ON i.account_id=a.id
      WHERE s.cancel_at_period_end=0 AND s.status IN ('active','RENEWAL','INITIAL_PURCHASE','UNCANCELLATION')
      AND s.product_id IN (${yearly.map(()=>'?').join(',')}) AND s.paid_until>? AND s.paid_until<=?
      AND NOT EXISTS (SELECT 1 FROM renewal_notices n WHERE n.provider=s.provider AND n.subscription_id=s.subscription_id
      AND n.period_end=s.paid_until AND n.days_before=?) ORDER BY s.paid_until LIMIT 50`)
      .bind(...yearly,now+(days-1)*day,now+days*day,days).all();
    for (const s of rows.results) {
      if (!s.recipient.includes('@')) continue;
      const date=new Date(s.paid_until).toISOString().slice(0,10);
      const key=['renewal',s.provider,s.subscription_id,s.paid_until,days].join('/');
      await sendEmail(env,s.recipient,'Your Baddy site builder annual renewal','Your annual plan renews on '+date+'. Open your account to manage renewal: '+env.ACCOUNT_ORIGIN+'/account',key);
      await env.DB.prepare('INSERT INTO renewal_notices VALUES(?,?,?,?,?) ON CONFLICT DO NOTHING').bind(s.provider,s.subscription_id,s.paid_until,days,now).run();
    }
  }
  await env.DB.batch([
    env.DB.prepare('DELETE FROM oauth_states WHERE expires<=?').bind(now),
    env.DB.prepare('DELETE FROM email_links WHERE expires<=?').bind(now),
    env.DB.prepare('DELETE FROM sessions WHERE expires<=?').bind(now),
    env.DB.prepare('DELETE FROM sync_codes WHERE expires<=?').bind(now),
  ]);
  const pending=await env.DB.prepare('SELECT * FROM withdrawals WHERE receipt_sent IS NULL ORDER BY requested_at LIMIT 50').all();
  for(const w of pending.results) {
    await sendEmail(env,w.email,'Baddy site builder withdrawal confirmation','We received your withdrawal for transaction '+w.transaction_id+' on '+new Date(w.requested_at).toISOString()+'. Reference: '+w.id+'.','withdrawal/'+w.id);
    await env.DB.prepare('UPDATE withdrawals SET receipt_sent=? WHERE id=?').bind(now,w.id).run();
  }
}
