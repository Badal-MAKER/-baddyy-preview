// webstudio Baddyy — offline licence keys for the Windows app (Ed25519).
//   node scripts/issue-license.mjs keygen                      → prints a new key pair (keep the private key secret!)
//   WSB_LICENSE_PRIVATE_KEY=<pkcs8 b64> node scripts/issue-license.mjs issue <plan> [email] [days]
// Plans: pro_monthly | pro_yearly | studio_monthly | studio_yearly | lifetime
import { webcrypto as crypto } from 'node:crypto';

const b64url = (b) => Buffer.from(b).toString('base64url');
const [cmd, plan, email, days] = process.argv.slice(2);

if (cmd === 'keygen') {
  const k = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
  console.log('PUBLIC (put into src/billing/license.ts → LICENSE_PUBLIC_KEY_B64):');
  console.log(Buffer.from(await crypto.subtle.exportKey('spki', k.publicKey)).toString('base64'));
  console.log('\nPRIVATE (store in a password manager / CI secret, never commit):');
  console.log(Buffer.from(await crypto.subtle.exportKey('pkcs8', k.privateKey)).toString('base64'));
} else if (cmd === 'issue') {
  const PLANS = ['pro_monthly', 'pro_yearly', 'studio_monthly', 'studio_yearly', 'lifetime'];
  if (!PLANS.includes(plan)) { console.error(`plan must be one of ${PLANS.join(', ')}`); process.exit(1); }
  const pk = process.env.WSB_LICENSE_PRIVATE_KEY;
  if (!pk) { console.error('Set WSB_LICENSE_PRIVATE_KEY'); process.exit(1); }
  const key = await crypto.subtle.importKey('pkcs8', Buffer.from(pk, 'base64'), { name: 'Ed25519' }, false, ['sign']);
  const d = Number(days) || (plan.endsWith('monthly') ? 31 : plan.endsWith('yearly') ? 366 : 0);
  const payload = { v: 1, id: `lic_${b64url(crypto.getRandomValues(new Uint8Array(9)))}`, plan, ...(email ? { email } : {}), issuedAt: new Date().toISOString(), ...(d ? { expiresAt: new Date(Date.now() + d * 864e5).toISOString() } : {}), product: 'com.webstudiobaddyy.app' };
  const body = b64url(JSON.stringify(payload));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, key, new TextEncoder().encode(body)));
  console.log(`WSB1.${body}.${b64url(sig)}`);
} else {
  console.log('usage: issue-license.mjs keygen | issue <plan> [email] [days]');
}
