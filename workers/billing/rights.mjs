import { listSubscriptions } from './manage.mjs';
const bytes=s=>new TextEncoder().encode(s);
export const digestHex=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes(s))),b=>b.toString(16).padStart(2,'0')).join('');
export function projectedRight(rows,env,now) {
  const plans=['pro_monthly','pro_yearly','studio_monthly','studio_yearly'];
  let best=null,rank=0;
  for (const row of rows) {
    const prefix=row.store.toUpperCase()+'_';
    const legacy=(env.LEGACY_PRODUCT_IDS || '').split(',').filter(Boolean);
    const permanent=legacy.includes(row.store+'/'+row.historical_product) && env.LINEUP_LAUNCH_AT && row.purchase_ms>0 && row.purchase_ms<Date.parse(env.LINEUP_LAUNCH_AT);
    if (permanent && row.verified_purchase && !row.revoked) return {plan:'lifetime'};
    if (!['active','trialing','CANCELLATION','RENEWAL','INITIAL_PURCHASE','UNCANCELLATION'].includes(row.status) || !row.paid_until || row.paid_until<=now) continue;
    const plan=plans.find(p=>env[prefix+p.toUpperCase()]===row.product_id || (p.endsWith('yearly') && env[prefix+p.toUpperCase()+'_FOUNDER']===row.product_id));
    if(!plan) continue;
    const weight=plan.startsWith('studio')?2:1;
    if(weight>rank || (weight===rank && row.paid_until>best.end)) {
      rank=weight; best={plan,end:row.paid_until,willRenew:!row.cancel_at_period_end};
    }
  }
  return best || {plan:'free'};
}
export async function reader(request,env) {
  const url=new URL(request.url);
  const headers={'Cache-Control':'no-store','Access-Control-Allow-Origin':'*','Access-Control-Allow-Headers':'Authorization, Content-Type, X-Guest-Token','Access-Control-Allow-Methods':'POST, GET, OPTIONS'};
  if(request.method==='OPTIONS') return new Response(null,{status:204,headers});
  const respond=(v,status=200)=>Response.json(v,{status,headers});
  if (url.pathname==='/billing/guest' && request.method==='POST') {
    const appUser=crypto.randomUUID(), id=crypto.randomUUID();
    const token=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
    await env.DB.batch([env.DB.prepare('INSERT INTO accounts VALUES(?,?)').bind(id,'guest:'+id),
      env.DB.prepare('INSERT INTO store_installations VALUES(?,?,NULL)').bind(appUser,id),
      env.DB.prepare('INSERT INTO reader_tokens VALUES(?,?)').bind(await digestHex(token),id)]);
    return respond({appUser,token});
  }
  const credential=/^Bearer ([a-f0-9]{64})$/.exec(request.headers.get('Authorization') || '')?.[1];
  if(!credential) return respond(null,401);
  const hash=await digestHex(credential);
  if(url.pathname==='/billing/sync' && request.method==='POST') {
    const token=crypto.randomUUID().replaceAll('-','')+crypto.randomUUID().replaceAll('-','');
    const now=Date.now();
    const guestToken = request.headers.get('X-Guest-Token');
    const writes = [
      env.DB.prepare('INSERT INTO reader_tokens SELECT ?,account_id FROM sync_codes WHERE hash=? AND expires>?').bind(await digestHex(token),hash,now),
    ];
    if (guestToken && /^[a-f0-9]{64}$/.test(guestToken)) {
      writes.push(env.DB.prepare(`UPDATE store_installations SET linked_account=(SELECT account_id FROM sync_codes WHERE hash=? AND expires>?)
        WHERE linked_account IS NULL AND guest_id=(SELECT account_id FROM reader_tokens WHERE hash=?)
        AND EXISTS(SELECT 1 FROM sync_codes WHERE hash=? AND expires>?)`).bind(hash,now,await digestHex(guestToken),hash,now));
    }
    writes.push(env.DB.prepare('DELETE FROM sync_codes WHERE hash=?').bind(hash));
    const result=await env.DB.batch(writes);
    return result[0].meta.changes ? respond({token}) : respond(null,401);
  }
  if(url.pathname!=='/billing/rights' || request.method!=='GET') return respond(null,405);
  const user=await env.DB.prepare('SELECT account_id FROM reader_tokens WHERE hash=?').bind(hash).first();
  if(!user) return respond(null,401);
  return respond(projectedRight(await listSubscriptions(env,user.account_id),env,Date.now()));
}
