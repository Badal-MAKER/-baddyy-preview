// webstudio Baddyy — offline licence keys for the Windows app (Ed25519).
//   node scripts/issue-license.mjs keygen [private-key-file]   → writes the private key to a file (mode 600) and
//        prints only the public key. Default file: ~/.baddyy/license-private-key.txt. Refuses to overwrite a file
//        or to write inside this repository: the private key is never committed and never printed.
//   node scripts/issue-license.mjs pubkey [private-key-file]   → prints the public key of a stored private key
//   WSB_LICENSE_PRIVATE_KEY=<pkcs8 b64> node scripts/issue-license.mjs issue <plan> [email] [days]
//   WSB_LICENSE_PRIVATE_KEY_FILE=<file>  node scripts/issue-license.mjs issue <plan> [email] [days]
// Plans: pro_monthly | pro_yearly | studio_monthly | studio_yearly | lifetime
import { webcrypto as crypto, createPrivateKey, createPublicKey } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, relative, resolve, isAbsolute } from 'node:path';

const b64url = (b) => Buffer.from(b).toString('base64url');
const [cmd, plan, email, days] = process.argv.slice(2);
const repo = resolve(import.meta.dirname, '..');
const defaultFile = join(homedir(), '.baddyy', 'license-private-key.txt');

function publicOf(pkcs8B64) {
  const priv = createPrivateKey({ key: Buffer.from(pkcs8B64, 'base64'), format: 'der', type: 'pkcs8' });
  return createPublicKey(priv).export({ format: 'der', type: 'spki' }).toString('base64');
}

if (cmd === 'keygen') {
  const file = resolve(plan || defaultFile);
  const inside = relative(repo, file);
  if (!inside.startsWith('..') && !isAbsolute(inside)) { console.error(`Refusing to write the private key inside the repository (${file})`); process.exit(1); }
  if (existsSync(file)) { console.error(`${file} already exists; not overwriting an existing private key`); process.exit(1); }
  const k = await crypto.subtle.generateKey({ name: 'Ed25519' }, true, ['sign', 'verify']);
  mkdirSync(dirname(file), { recursive: true, mode: 0o700 });
  writeFileSync(file, Buffer.from(await crypto.subtle.exportKey('pkcs8', k.privateKey)).toString('base64') + '\n', { mode: 0o600, flag: 'wx' });
  console.log('Private key written to ' + file + ' (mode 600). Back it up in a password manager; never commit or share it.');
  console.log('\nPUBLIC key — set it as the repository variable VITE_LICENSE_PUBLIC_KEY (Settings → Secrets and variables → Actions → Variables):');
  console.log(Buffer.from(await crypto.subtle.exportKey('spki', k.publicKey)).toString('base64'));
} else if (cmd === 'pubkey') {
  console.log(publicOf(readFileSync(resolve(plan || defaultFile), 'utf8').trim()));
} else if (cmd === 'issue') {
  const PLANS = ['pro_monthly', 'pro_yearly', 'studio_monthly', 'studio_yearly', 'lifetime'];
  if (!PLANS.includes(plan)) { console.error(`plan must be one of ${PLANS.join(', ')}`); process.exit(1); }
  const keyFile = process.env.WSB_LICENSE_PRIVATE_KEY_FILE;
  const pk = process.env.WSB_LICENSE_PRIVATE_KEY || (keyFile ? readFileSync(resolve(keyFile), 'utf8').trim() : '');
  if (!pk) { console.error('Set WSB_LICENSE_PRIVATE_KEY or WSB_LICENSE_PRIVATE_KEY_FILE'); process.exit(1); }
  const key = await crypto.subtle.importKey('pkcs8', Buffer.from(pk, 'base64'), { name: 'Ed25519' }, false, ['sign']);
  const d = Number(days) || (plan.endsWith('monthly') ? 31 : plan.endsWith('yearly') ? 366 : 0);
  const payload = { v: 1, id: `lic_${b64url(crypto.getRandomValues(new Uint8Array(9)))}`, plan, ...(email ? { email } : {}), issuedAt: new Date().toISOString(), ...(d ? { expiresAt: new Date(Date.now() + d * 864e5).toISOString() } : {}), product: 'com.webstudiobaddyy.app' };
  const body = b64url(JSON.stringify(payload));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'Ed25519' }, key, new TextEncoder().encode(body)));
  console.log(`WSB1.${body}.${b64url(sig)}`);
} else {
  console.log('usage: issue-license.mjs keygen [private-key-file] | pubkey [private-key-file] | issue <plan> [email] [days]');
}
