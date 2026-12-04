/**
 * Live checks: DNS records via DNS-over-HTTPS (Cloudflare, JSON API) and HTTPS reachability.
 * The transport is injected (Tauri plugin-http / CapacitorHttp / fetch) so it works without CORS issues.
 */
import type { DnsPlan, DnsRecord } from './domain';

export type FetchLike = (input: string, init?: RequestInit) => Promise<Response>;

export interface DnsAnswer { name: string; type: number; data: string; TTL: number }
const TYPE: Record<DnsRecord['type'], number> = { A: 1, AAAA: 28, CNAME: 5, TXT: 16 };

export async function resolveDns(fetchImpl: FetchLike, name: string, type: DnsRecord['type']): Promise<DnsAnswer[]> {
  const res = await fetchImpl(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(name)}&type=${type}`, { headers: { Accept: 'application/dns-json' } });
  if (!res.ok) throw new Error(`DoH HTTP ${res.status}`);
  const body = (await res.json()) as { Status: number; Answer?: DnsAnswer[] };
  if (body.Status === 3) return []; // NXDOMAIN
  return (body.Answer ?? []).filter((a) => a.type === TYPE[type] || (type === 'A' && a.type === 5));
}

export interface RecordStatus { record: DnsRecord; fqdn: string; found: string[]; status: 'ok' | 'missing' | 'mismatch' | 'error'; error?: string }

const clean = (s: string) => s.replace(/\.$/, '').toLowerCase();

/** Compare the live DNS with the plan. Placeholders like "<your-site>.netlify.app" match any value with that suffix. */
export async function verifyDnsPlan(fetchImpl: FetchLike, apex: string, plan: DnsPlan): Promise<RecordStatus[]> {
  return Promise.all(plan.records.map(async (record): Promise<RecordStatus> => {
    const fqdn = record.name === '@' ? apex : `${record.name}.${apex}`;
    try {
      const ans = await resolveDns(fetchImpl, fqdn, record.type);
      const found = ans.filter((a) => a.type === TYPE[record.type]).map((a) => clean(a.data));
      if (!found.length) return { record, fqdn, found, status: 'missing' };
      const want = clean(record.value);
      const ok = want.includes('<') ? found.some((f) => f.endsWith(want.slice(want.indexOf('>') + 1))) : found.includes(want);
      return { record, fqdn, found, status: ok ? 'ok' : 'mismatch' };
    } catch (e) {
      return { record, fqdn, found: [], status: 'error', error: (e as Error).message };
    }
  }));
}

export interface HttpsStatus { url: string; reachable: boolean; status?: number; redirectedTo?: string; error?: string }

/**
 * HTTPS check. With a CORS-free transport (desktop/mobile) the real status and redirect target are
 * read; in a plain browser an opaque `no-cors` response still proves TLS + reachability.
 */
export async function checkHttps(fetchImpl: FetchLike, host: string, corsFree: boolean): Promise<HttpsStatus> {
  const url = `https://${host}/`;
  try {
    const res = await fetchImpl(url, corsFree ? { method: 'GET', redirect: 'manual' } : { method: 'GET', mode: 'no-cors' });
    const loc = res.headers.get('location') ?? undefined;
    return { url, reachable: true, status: res.status || undefined, redirectedTo: loc };
  } catch (e) {
    return { url, reachable: false, error: (e as Error).message };
  }
}
