import { cancelSubscription, listSubscriptions } from './manage.mjs';
import { webQuote } from './quote.mjs';

const encoder = new TextEncoder();
function hex(bytes) { return Array.from(bytes,b => b.toString(16).padStart(2,'0')).join(''); }
const token = () => hex(crypto.getRandomValues(new Uint8Array(32)));
const digest = async value => hex(new Uint8Array(await crypto.subtle.digest('SHA-256',encoder.encode(value))));
const page = (html, status=200, headers={}) => new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Baddyy account</title><main>'+html+'</main></html>',{
  status,headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store','Referrer-Policy':'no-referrer','Content-Security-Policy':"default-src 'none'; form-action 'self' https://*.paddle.com; frame-ancestors 'none'; base-uri 'none'",...headers},
});
const redirect = (location,headers={}) => new Response(null,{status:303,headers:{Location:location,'Cache-Control':'no-store',...headers}});
const esc = value => String(value ?? '').replace(/[&<>"']/g,c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export async function sendEmail(env,to,subject,text) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM || env.EMAIL_FROM.endsWith('.invalid')) throw Error('Email delivery is not configured');
  const sent = await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:env.EMAIL_FROM,to:[to],subject,text})});
  if (!sent.ok) throw Error('Email delivery unavailable');
}
export async function account(request,env) {
  const url = new URL(request.url);
  if (url.origin !== env.ACCOUNT_ORIGIN) return page('Account domain is not configured.',503);
  const now = Date.now();
  const post = request.method === 'POST';
  if (post && request.headers.get('Origin') !== url.origin) return page('Invalid origin.',403);
  if (!post && request.method !== 'GET') return page('Method unavailable.',405);
  const form = post ? await request.formData() : url.searchParams;
  const config = await env.DB.prepare('SELECT ends_at FROM founder_config WHERE singleton=1').first();
  const offer = webQuote(form.get('plan'),form.get('billing'),config?.ends_at,now);
  const channel = form.get('channel') === 'desktop' ? 'desktop' : 'web';
  const intent = offer ? '?plan='+offer.plan+'&billing='+offer.billing+'&channel='+channel : '';
  const hidden = offer ? '<input type="hidden" name="channel" value="'+channel+'"><input type="hidden" name="plan" value="'+offer.plan+'"><input type="hidden" name="billing" value="'+offer.billing+'">' : '';
  if (url.pathname === '/account/email' && post) {
    const email = String(form.get('email') || '').trim().toLowerCase();
    if (email.length > 254 || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return page('Enter a valid email.',400);
    const code = token();
    const hash = await digest(code);
    const result = await env.DB.prepare(`INSERT INTO email_links VALUES(?,?,?,?,?,?,?)
      ON CONFLICT(email) DO UPDATE SET token_hash=excluded.token_hash, expires=excluded.expires,
      requested_at=excluded.requested_at, plan=excluded.plan, billing=excluded.billing, channel=excluded.channel
      WHERE email_links.requested_at <= excluded.requested_at - 60000`)
      .bind(email,hash,now+600000,now,offer?.plan ?? null,offer?.billing ?? null,channel).run();
    if (result.meta.changes) {
      try { await sendEmail(env,email,'Sign in to Baddyy','Confirm your sign-in within 10 minutes: '+url.origin+'/account/confirm?token='+code); }
      catch { await env.DB.prepare('DELETE FROM email_links WHERE token_hash=?').bind(hash).run(); return page('Email delivery unavailable. Try again later.',503); }
    }
    return page('Check your email for a sign-in link.');
  }
  if (url.pathname === '/account/confirm') {
    const code = String(form.get('token') || '');
    if (!/^[a-f0-9]{64}$/.test(code)) return page('Invalid sign-in link.',400);
    if (!post) return page('<form method="post" action="/account/confirm"><input type="hidden" name="token" value="'+code+'"><button>Confirm sign-in</button></form>');
    const hash = await digest(code);
    const session = token();
    const sessionHash = await digest(session);
    const link = await env.DB.prepare('SELECT plan,billing,channel FROM email_links WHERE token_hash=? AND expires>?').bind(hash,now).first();
    if (!link) return page('Link expired or already used.',400);
    const result = await env.DB.batch([
      env.DB.prepare('INSERT INTO accounts SELECT ?,email FROM email_links WHERE token_hash=? AND expires>? ON CONFLICT(email) DO NOTHING').bind(crypto.randomUUID(),hash,now),
      env.DB.prepare('INSERT INTO sessions SELECT ?,a.id,? FROM accounts a JOIN email_links l USING(email) WHERE l.token_hash=? AND l.expires>?').bind(sessionHash,now+86400000,hash,now),
      env.DB.prepare('DELETE FROM email_links WHERE token_hash=?').bind(hash)
    ]);
    if (!result[1].meta.changes) return page('Link already used.',400);
    return redirect('/account'+(link.plan ? '?plan='+link.plan+'&billing='+link.billing+'&channel='+link.channel : ''),{'Set-Cookie':'__Host-baddyy='+session+'; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=86400'});
  }
  const cookie = /(?:^|;\s*)__Host-baddyy=([a-f0-9]{64})(?:;|$)/.exec(request.headers.get('Cookie') || '')?.[1];
  const user = cookie && await env.DB.prepare('SELECT a.id,a.email FROM sessions s JOIN accounts a ON a.id=s.account_id WHERE s.token_hash=? AND s.expires>?').bind(await digest(cookie),now).first();
  if (!user) return page('<h1>Sign in to Baddyy</h1><form method="post" action="/account/email">'+hidden+'<label>Email <input type="email" name="email" required></label><button>Email me a sign-in link</button></form>');
  if (url.pathname === '/account/cancel' && post) {
    const status=await cancelSubscription(env,user.id,form.get('subscription'));
    return page(status < 300 ? 'Cancellation requested. Access continues until the end of your paid period.' : 'Unable to cancel this subscription.',status);
  }
  if (url.pathname === '/account/checkout' && post && offer) {
    if (form.get('accept') !== 'yes' || form.get('amount') !== String(offer.amount)) return redirect('/account'+intent);
    const key = ('PADDLE_'+offer.plan+'_'+offer.billing+(offer.founder ? '_FOUNDER' : '')).toUpperCase();
    if (!env[key] || !env.PADDLE_API_KEY || !['sandbox','live'].includes(env.PADDLE_ENVIRONMENT)) return page('Checkout is not configured.',503);
    const host = env.PADDLE_ENVIRONMENT === 'live' ? 'api.paddle.com' : 'sandbox-api.paddle.com';
    const res = await fetch('https://'+host+'/transactions',{method:'POST',headers:{Authorization:'Bearer '+env.PADDLE_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({
      items:[{price_id:env[key],quantity:1}],collection_mode:'automatic',custom_data:{baddyy_account_id:user.id}
    })});
    const transaction = res.ok && (await res.json()).data;
    const checkout = transaction?.checkout?.url;
    if (!checkout || new URL(checkout).protocol !== 'https:') return page('Checkout unavailable.',503);
    await env.DB.prepare('INSERT INTO checkout_accounts VALUES(?,?,?,?)').bind(transaction.id,user.id,form.get('channel') === 'desktop' ? 'desktop' : 'web',now).run();
    return redirect(checkout);
  }
  if (url.pathname !== '/account' || post) return page('Page unavailable.',404);
  const buy = offer ? '<h2>'+esc(offer.plan)+'</h2><h3>$'+offer.amount+' / '+offer.billing+'</h3>'+(offer.billing==='yearly'?'≈ $'+offer.monthlyEquivalent+' / month':'')+'<p>Renews automatically until cancelled. Taxes and the final amount are shown at checkout.</p><form method="post" action="/account/checkout">'+hidden+'<input type="hidden" name="amount" value="'+offer.amount+'"><label><input type="checkbox" name="accept" value="yes" required> I agree to the Terms and Privacy Policy.</label><button>Continue to Paddle</button></form>' : '';
  const subs = await listSubscriptions(env,user.id);
  const management = subs.map(s => '<section><h2>'+esc(s.product_id)+'</h2><p>'+esc(s.status)+' · '+esc(s.paid_until ? new Date(s.paid_until).toISOString().slice(0,10) : '')+'</p>'+
    (s.cancel_at_period_end ? '<p>Auto-renewal is off.</p>' : s.provider==='paddle' && s.status==='active' ? '<form method="post" action="/account/cancel"><input type="hidden" name="subscription" value="'+esc(s.subscription_id)+'"><button>Turn off renewal</button></form>' : '')+'</section>').join('');
  return page('<h1>Baddyy account</h1><p>'+esc(user.email)+'</p>'+management+buy);
}
