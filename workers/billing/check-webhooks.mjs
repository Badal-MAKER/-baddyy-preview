import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { createHmac } from 'node:crypto';
import worker from './worker.mjs';

test('signature verification, duplicate, cancellation and out-of-order delivery', async () => {
  const db = new DatabaseSync(':memory:');
  db.exec(await readFile(new URL('./migrations/0001_billing.sql', import.meta.url),'utf8'));
  const env = { PADDLE_WEBHOOK_SECRET:'test', DB:{
    prepare:sql => ({bind:(...args) => () => db.prepare(sql).run(...args)}),
    batch:async writes => { db.exec('BEGIN'); try { writes.forEach(write => write()); db.exec('COMMIT'); } catch(e) { db.exec('ROLLBACK'); throw e; } },
  }};
  async function deliver(id, date, cancel, secret='test', offsetSec=0) {
    const body = JSON.stringify({event_id:id,event_type:'subscription.updated',occurred_at:date,data:{
      id:'sub',customer_id:'ctm',status:'active',items:[{price:{id:'pri'}}],scheduled_change:cancel ? {action:'cancel'} : null,
      current_billing_period:{ends_at:'2027-02-01T00:00:00Z'},
    }});
    const ts = Math.floor(Date.now()/1000) + offsetSec;
    const sig = createHmac('sha256',secret).update(ts + ':' + body).digest('hex');
    return (await worker.fetch(new Request('https://local/webhooks/paddle',{method:'POST',body,headers:{'Paddle-Signature':'ts='+ts+';h1='+sig}}), env)).status;
  }
  assert.equal(await deliver('bad','2027-01-02',true,'wrong'),401);
  assert.equal(await deliver('stale','2027-01-02',true,'test',-305),401);
  assert.equal(await deliver('future','2027-01-02',true,'test',305),401);
  assert.equal(await deliver('within-window','2027-01-01',true,'test',-290),204);
  assert.equal(await deliver('b','2027-01-02',true),204);
  assert.equal(await deliver('b','2027-01-02',true),204);
  assert.equal(await deliver('a','2027-01-01',false),204);
  assert.equal(db.prepare('select count(*) as n from billing_events').get().n,3);
  const row=db.prepare('select * from provider_subscriptions').get();
  assert.equal(row.event_id,'b');
  assert.equal(row.cancel_at_period_end,1);
  assert.equal(row.paid_until,Date.parse('2027-02-01T00:00:00Z'));
  db.close();
});

test('founder cutoff is exclusive and only changes annual plans', async () => {
  const { webQuote } = await import('./quote.mjs');
  assert.equal(webQuote('pro','yearly',500,499).amount,144);
  assert.equal(webQuote('studio','yearly',500,499).amount,288);
  assert.equal(webQuote('pro','yearly',500,500).amount,180);
  assert.equal(webQuote('studio','yearly',null,499).amount,348);
  assert.equal(webQuote('studio','monthly',500,499).amount,39);
  assert.equal(webQuote('lifetime','yearly',500,499),null);
});

test('email link requires confirmation, preserves the annual choice and cannot be replayed', async t => {
  const db = new DatabaseSync(':memory:');
  for (const file of ['0001_billing','0002_accounts']) db.exec(await readFile(new URL('./migrations/'+file+'.sql',import.meta.url),'utf8'));
  const adapt = (stmt,args=[]) => ({
    bind:(...values) => adapt(stmt,values),
    first:async () => stmt.get(...args),
    run:() => ({meta:{changes:stmt.run(...args).changes}}),
  });
  const env = {ACCOUNT_ORIGIN:'https://accounts.test',EMAIL_FROM:'auth@example.test',RESEND_API_KEY:'test',DB:{
    prepare:sql => adapt(db.prepare(sql)),batch:writes => writes.map(s => s.run())
  }};
  let link;
  t.mock.method(globalThis,'fetch',async (url,init) => {
    assert.equal(url,'https://api.resend.com/emails');
    link=JSON.parse(init.body).text.split(' ').at(-1);
    return Response.json({id:'mail'});
  });
  const post = (path,fields) => worker.fetch(new Request(env.ACCOUNT_ORIGIN+path,{method:'POST',body:new URLSearchParams(fields),headers:{Origin:env.ACCOUNT_ORIGIN}}),env);
  assert.equal((await post('/account/email',{email:'person@example.test',plan:'studio',billing:'yearly',channel:'desktop'})).status,200);
  assert.equal((await worker.fetch(new Request(link),env)).status,200);
  assert.equal(db.prepare('select count(*) as n from sessions').get().n,0);
  const code=new URL(link).searchParams.get('token');
  const session=await post('/account/confirm',{token:code});
  assert.equal(session.status,303);
  assert.equal(session.headers.get('Location'),'/account?plan=studio&billing=yearly&channel=desktop');
  assert.match(session.headers.get('Set-Cookie'),/HttpOnly/);
  assert.equal((await post('/account/confirm',{token:code})).status,400);
  db.close();
});

test('guest store purchase is projected only after authorized event and persists through cancellation', async () => {
  const db=new DatabaseSync(':memory:');
  db.exec('PRAGMA foreign_keys=ON');
  for(const file of ['0001_billing','0002_accounts','0003_notifications','0004_entitlements','0005_identity']) db.exec(await readFile(new URL('./migrations/'+file+'.sql',import.meta.url),'utf8'));
  const adapt=(stmt,args=[])=>({bind:(...values)=>adapt(stmt,values),first:()=>stmt.get(...args),all:()=>({results:stmt.all(...args)}),run:()=>({meta:{changes:stmt.run(...args).changes}})});
  const env={RC_AUTHORIZATION:'Bearer store-test',RC_ENVIRONMENT:'SANDBOX',APPLE_STUDIO_YEARLY:'studio.year',DB:{prepare:sql=>adapt(db.prepare(sql)),batch:writes=>{
    db.exec('BEGIN');try{const r=writes.map(w=>w.run());db.exec('COMMIT');return r;}catch(e){db.exec('ROLLBACK');throw e;}
  }}};
  const call=(url,init={})=>worker.fetch(new Request('https://test'+url,init),env);
  const guest=await(await call('/billing/guest',{method:'POST'})).json();
  const rights=async()=>await(await call('/billing/rights',{headers:{Authorization:'Bearer '+guest.token}})).json();
  assert.equal((await rights()).plan,'free');
  const now=Date.now(),end=now+86400000;
  const deliver=(type,time,auth='Bearer store-test')=>call('/webhooks/revenuecat',{method:'POST',headers:{Authorization:auth},body:JSON.stringify({event:{
    id:type,event_timestamp_ms:time,type,environment:'SANDBOX',store:'APP_STORE',app_user_id:guest.appUser,original_transaction_id:'tx',
    product_id:'studio.year',purchased_at_ms:now,expiration_at_ms:end
  }})});
  assert.equal((await deliver('INITIAL_PURCHASE',now,'wrong')).status,401);
  assert.equal((await rights()).plan,'free');
  assert.equal((await deliver('INITIAL_PURCHASE',now)).status,204);
  assert.equal((await rights()).plan,'studio_yearly');
  await deliver('CANCELLATION',now+5);
  assert.deepEqual(await rights(),{plan:'studio_yearly',end,willRenew:false});
  await deliver('RENEWAL',now+2);
  assert.equal((await rights()).willRenew,false);
  await deliver('EXPIRATION',now+8);
  assert.equal((await rights()).plan,'free');
  db.close();
});
