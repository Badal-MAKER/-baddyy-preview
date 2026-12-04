/** Domain wizard logic: validation, DNS record plan, redirect strategy. Pure functions. */

export interface DomainCheck { ok: boolean; domain: string; apex: string; www: string; isSubdomain: boolean; error?: string }

const LABEL = /^(?!-)[a-z0-9-]{1,63}(?<!-)$/;
/** Common multi-part public suffixes (enough to detect the apex for most real domains). */
const MULTI_SUFFIX = ['co.uk', 'org.uk', 'ac.uk', 'com.au', 'net.au', 'co.id', 'or.id', 'com.br', 'co.jp', 'co.kr', 'com.cn', 'com.tr', 'com.mx', 'co.za', 'com.sg', 'co.in', 'com.ua', 'msk.ru', 'spb.ru'];

export function normalizeDomain(input: string): string {
  return input.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '').replace(/:\d+$/, '').replace(/\.$/, '');
}

export function checkDomain(input: string): DomainCheck {
  const domain = normalizeDomain(input);
  const fail = (error: string): DomainCheck => ({ ok: false, domain, apex: '', www: '', isSubdomain: false, error });
  if (!domain) return fail('empty');
  if (domain.length > 253) return fail('too_long');
  let ascii = domain;
  try { ascii = new URL(`http://${domain}`).hostname; } catch { return fail('invalid'); }
  const labels = ascii.split('.');
  if (labels.length < 2 || !labels.every((l) => LABEL.test(l))) return fail('invalid');
  if (/^\d+$/.test(labels.at(-1)!)) return fail('ip_not_allowed');
  const suffixLen = MULTI_SUFFIX.some((s) => ascii.endsWith(`.${s}`)) ? 3 : 2;
  const apex = labels.slice(-suffixLen).join('.');
  const bare = ascii.startsWith('www.') ? ascii.slice(4) : ascii;
  const isSubdomain = bare !== apex;
  return { ok: true, domain: ascii, apex, www: isSubdomain ? bare : `www.${apex}`, isSubdomain };
}

export type HostingId = 'static-generic' | 'netlify' | 'cloudflare-pages' | 'github-pages' | 'vercel' | 'shared-php' | 'vps';

export interface DnsRecord { type: 'A' | 'AAAA' | 'CNAME' | 'TXT'; name: string; value: string; note?: string }
export interface DnsPlan { records: DnsRecord[]; canonical: string; redirectFrom: string; notes: string[] }

/** Provider targets (public documentation values). */
export const HOSTING_TARGETS: Record<HostingId, { label: string; apexA?: string[]; cname?: string; needsIp?: boolean }> = {
  'static-generic': { label: 'Static hosting (any)', needsIp: true },
  netlify: { label: 'Netlify', apexA: ['75.2.60.5'], cname: '<your-site>.netlify.app' },
  'cloudflare-pages': { label: 'Cloudflare Pages', cname: '<your-project>.pages.dev' },
  'github-pages': { label: 'GitHub Pages', apexA: ['185.199.108.153', '185.199.109.153', '185.199.110.153', '185.199.111.153'], cname: '<user>.github.io' },
  vercel: { label: 'Vercel', apexA: ['76.76.21.21'], cname: 'cname.vercel-dns.com' },
  'shared-php': { label: 'Shared PHP hosting (cPanel, Plesk…)', needsIp: true },
  vps: { label: 'VPS / own server (nginx, Docker)', needsIp: true },
};

/**
 * DNS records for "www as canonical" (recommended: CDN-friendly, cookies scoped) or "apex as canonical".
 * `ip` is required for hostings that give you a server IP.
 */
export function dnsPlan(check: DomainCheck, hosting: HostingId, opts: { ip?: string; ipv6?: string; canonical?: 'www' | 'apex' } = {}): DnsPlan {
  const t = HOSTING_TARGETS[hosting];
  const notes: string[] = [];
  const records: DnsRecord[] = [];
  const preferWww = (opts.canonical ?? 'www') === 'www' && !check.isSubdomain;
  if (check.isSubdomain) {
    const host = check.domain.slice(0, -check.apex.length - 1);
    if (t.cname) records.push({ type: 'CNAME', name: host, value: t.cname });
    else if (opts.ip) records.push({ type: 'A', name: host, value: opts.ip });
    return { records, canonical: `https://${check.domain}`, redirectFrom: '', notes };
  }
  const apexIps = t.apexA ?? (opts.ip ? [opts.ip] : []);
  if (!apexIps.length) notes.push('ip_required');
  for (const ip of apexIps) records.push({ type: 'A', name: '@', value: ip });
  if (opts.ipv6 && t.needsIp) records.push({ type: 'AAAA', name: '@', value: opts.ipv6 });
  records.push(t.cname ? { type: 'CNAME', name: 'www', value: t.cname } : { type: 'CNAME', name: 'www', value: `${check.apex}.` });
  if (hosting === 'cloudflare-pages') notes.push('cloudflare_apex_flattening');
  notes.push('remove_conflicting_records', 'ttl_300_while_testing');
  return {
    records,
    canonical: preferWww ? `https://${check.www}` : `https://${check.apex}`,
    redirectFrom: preferWww ? check.apex : check.www,
    notes,
  };
}

export function isIPv4(s: string): boolean {
  const p = s.trim().split('.');
  return p.length === 4 && p.every((x) => /^\d{1,3}$/.test(x) && Number(x) <= 255);
}
