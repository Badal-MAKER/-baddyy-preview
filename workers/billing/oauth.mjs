// OAuth identities are keyed by issuer + subject. Email aliases never merge accounts.
const providers = {
  apple:{issuer:'https://appleid.apple.com',authorize:'https://appleid.apple.com/auth/authorize',token:'https://appleid.apple.com/auth/token',keys:'https://appleid.apple.com/auth/keys'},
  google:{issuer:'https://accounts.google.com',authorize:'https://accounts.google.com/o/oauth2/v2/auth',token:'https://oauth2.googleapis.com/token',keys:'https://www.googleapis.com/oauth2/v3/certs'},
};
const enc=new TextEncoder();
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
const bytes=s=>Uint8Array.from(atob(s.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
const random=()=>b64(crypto.getRandomValues(new Uint8Array(32)));
const hash=async v=>b64(await crypto.subtle.digest('SHA-256',enc.encode(v)));
async function tokenKey(env) {
  return crypto.subtle.importKey('raw',bytes(env.TOKEN_ENCRYPTION_KEY),'AES-GCM',false,['encrypt','decrypt']);
}
async function encrypt(value,env) {
  const iv=crypto.getRandomValues(new Uint8Array(12));
  const result=await crypto.subtle.encrypt({name:'AES-GCM',iv},await tokenKey(env),enc.encode(value));
  return b64(iv)+'.'+b64(result);
}
export async function revokeApple(stored,env) {
  const [iv,data]=stored.split('.');
  const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(iv)},await tokenKey(env),bytes(data));
  const result=await fetch('https://appleid.apple.com/auth/revoke',{method:'POST',body:new URLSearchParams({
    client_id:env.APPLE_CLIENT_ID,client_secret:env.APPLE_CLIENT_SECRET,token:new TextDecoder().decode(raw),token_type_hint:'refresh_token'
  })});
  return result.ok;
}
async function claims(jwt,p,client,nonce) {
  const parts=jwt.split('.');
  if(parts.length!==3) throw Error();
  const decode=s=>JSON.parse(new TextDecoder().decode(bytes(s)));
  const header=decode(parts[0]);
  if(header.alg!=='RS256') throw Error();
  const jwks=await (await fetch(p.keys)).json();
  const jwk=jwks.keys.find(k=>k.kid===header.kid && k.kty==='RSA');
  if(!jwk) throw Error();
  const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify']);
  if(!await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,bytes(parts[2]),enc.encode(parts[0]+'.'+parts[1]))) throw Error();
  const c=decode(parts[1]);
  if(c.iss!==p.issuer || c.aud!==client || c.nonce!==nonce || !Number.isFinite(c.exp) || c.exp*1000<=Date.now() || typeof c.sub!=='string' || !c.sub) throw Error();
  return c;
}
export async function oauth(request,env,name,callback,helpers) {
  const p=providers[name],client=env[name.toUpperCase()+'_CLIENT_ID'],secret=env[name.toUpperCase()+'_CLIENT_SECRET'];
  const {page,redirect,digest,token}=helpers;
  if(!p || !client || !secret || (name==='apple' && !env.TOKEN_ENCRYPTION_KEY)) return page('Sign-in provider is not configured.',503);
  const url=new URL(request.url), uri=url.origin+'/account/oauth/'+name+'/callback';
  if(!callback) {
    if(request.method!=='GET') return page('Method unavailable.',405);
    const state=random(),browser=random(),nonce=random(),verifier=random();
    const intent=new URLSearchParams();
    for(const [k,allowed] of Object.entries({plan:['pro','studio'],billing:['yearly','monthly'],channel:['web','desktop']})) {
      const v=url.searchParams.get(k); if(allowed.includes(v)) intent.set(k,v);
    }
    await env.DB.prepare('INSERT INTO oauth_states VALUES(?,?,?,?,?,?,?)').bind(await hash(state),await hash(browser),name,nonce,verifier,'/account?'+intent,Date.now()+600000).run();
    const dest=new URL(p.authorize);
    dest.search=new URLSearchParams({client_id:client,response_type:'code',redirect_uri:uri,scope:name==='apple'?'email':'openid email',state,nonce}).toString();
    if(name==='apple') dest.searchParams.set('response_mode','form_post');
    else { dest.searchParams.set('code_challenge_method','S256');dest.searchParams.set('code_challenge',await hash(verifier)); }
    return redirect(dest.href,{'Set-Cookie':'__Host-oauth='+browser+'; Secure; HttpOnly; Path=/; SameSite=None; Max-Age=600'});
  }
  if(request.method!==(name==='apple'?'POST':'GET')) return page('Method unavailable.',405);
  const fields=request.method==='POST'?await request.formData():url.searchParams;
  const cookie=/(?:^|;\s*)__Host-oauth=([\w-]+)(?:;|$)/.exec(request.headers.get('Cookie')||'')?.[1];
  if(!cookie || !fields.get('code')) return page('Sign-in expired.',400);
  const state=await env.DB.prepare('DELETE FROM oauth_states WHERE state_hash=? AND browser_hash=? AND provider=? AND expires>? RETURNING *')
    .bind(await hash(fields.get('state')||''),await hash(cookie),name,Date.now()).first();
  if(!state) return page('Sign-in expired.',400);
  const params=new URLSearchParams({grant_type:'authorization_code',code:fields.get('code'),redirect_uri:uri,client_id:client,client_secret:secret});
  if(name==='google') params.set('code_verifier',state.verifier);
  try {
    const res=await fetch(p.token,{method:'POST',body:params});
    if(!res.ok) throw Error();
    const data=await res.json(), c=await claims(data.id_token,p,client,state.nonce);
    // Internal address has no @ and cannot be used by the email sign-in route.
    const internal=name+':'+c.sub, session=token();
    const previous=await env.DB.prepare('SELECT encrypted_refresh FROM oauth_identities WHERE provider=? AND subject=?').bind(name,c.sub).first();
    const encrypted=name==='apple' && data.refresh_token ? await encrypt(data.refresh_token,env) : previous?.encrypted_refresh ?? null;
    if(name==='apple' && !encrypted) throw Error();
    await env.DB.batch([
      env.DB.prepare('INSERT INTO accounts VALUES(?,?) ON CONFLICT(email) DO NOTHING').bind(crypto.randomUUID(),internal),
      env.DB.prepare(`INSERT INTO oauth_identities SELECT ?,?,id,?,? FROM accounts WHERE email=? ON CONFLICT(provider,subject)
        DO UPDATE SET encrypted_refresh=coalesce(excluded.encrypted_refresh,encrypted_refresh),contact_email=coalesce(excluded.contact_email,contact_email)`).bind(name,c.sub,c.email_verified===true||c.email_verified==='true'?c.email:null,encrypted,internal),
      env.DB.prepare('INSERT INTO sessions SELECT ?,id,? FROM accounts WHERE email=?').bind(await digest(session),Date.now()+86400000,internal)
    ]);
    return redirect(state.return_path,{'Set-Cookie':'__Host-baddyy='+session+'; Secure; HttpOnly; Path=/; SameSite=Lax; Max-Age=86400'});
  } catch { return page('Sign-in could not be verified. Please try again.',400); }
}
