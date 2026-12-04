import { describe, expect, it } from 'vitest';
import { checkDomain, dnsPlan, isIPv4, publishGuide, verifyDnsPlan, checkHttps, type FetchLike } from '../src/publish';

describe('domain wizard', () => {
  it('validates and normalises domains (incl. IDN and multi-part suffixes)', () => {
    expect(checkDomain('https://WWW.Example.com/path').domain).toBe('www.example.com');
    const c = checkDomain('example.co.uk');
    expect(c.apex).toBe('example.co.uk');
    expect(c.www).toBe('www.example.co.uk');
    expect(checkDomain('shop.example.com').isSubdomain).toBe(true);
    expect(checkDomain('пример.рф').ok).toBe(true);
    expect(checkDomain('-bad-.com').ok).toBe(false);
    expect(checkDomain('localhost').ok).toBe(false);
    expect(checkDomain('1.2.3.4').ok).toBe(false);
    expect(isIPv4('203.0.113.7')).toBe(true);
    expect(isIPv4('256.1.1.1')).toBe(false);
  });
  it('plans DNS records per hosting', () => {
    const c = checkDomain('example.com');
    const v = dnsPlan(c, 'vercel');
    expect(v.records).toContainEqual({ type: 'A', name: '@', value: '76.76.21.21' });
    expect(v.records).toContainEqual({ type: 'CNAME', name: 'www', value: 'cname.vercel-dns.com' });
    expect(v.canonical).toBe('https://www.example.com');
    expect(v.redirectFrom).toBe('example.com');
    expect(dnsPlan(c, 'github-pages').records.filter((r) => r.type === 'A')).toHaveLength(4);
    const shared = dnsPlan(c, 'shared-php', { ip: '203.0.113.7', canonical: 'apex' });
    expect(shared.records[0]).toEqual({ type: 'A', name: '@', value: '203.0.113.7' });
    expect(shared.canonical).toBe('https://example.com');
    expect(dnsPlan(c, 'vps').notes).toContain('ip_required');
    expect(dnsPlan(checkDomain('shop.example.com'), 'netlify').records).toEqual([{ type: 'CNAME', name: 'shop', value: '<your-site>.netlify.app' }]);
  });
  it('builds hosting guides with redirect snippets and compatibility', () => {
    const c = checkDomain('example.com');
    const php = publishGuide('php', 'shared-php', c, dnsPlan(c, 'shared-php', { ip: '203.0.113.7' }));
    expect(php.compatible).toBe(true);
    expect(php.snippets[0]!.code).toContain('RewriteRule ^ https://www.example.com%{REQUEST_URI} [L,R=301]');
    const next = publishGuide('next', 'vps', c, dnsPlan(c, 'vps', { ip: '203.0.113.7' }));
    expect(next.snippets[0]!.code).toContain('proxy_pass http://127.0.0.1:3000');
    expect(next.snippets[0]!.code).toContain('return 301 https://www.example.com$request_uri');
    expect(publishGuide('php', 'netlify', c, dnsPlan(c, 'netlify')).compatible).toBe(false);
  });
  it('verifies live DNS via DoH and checks HTTPS', async () => {
    const fake: FetchLike = async (url) => {
      const u = new URL(url);
      const name = u.searchParams.get('name'); const type = u.searchParams.get('type');
      const ans = name === 'example.com' && type === 'A' ? [{ name, type: 1, data: '76.76.21.21', TTL: 300 }] : name === 'www.example.com' ? [{ name, type: 5, data: 'other.host.', TTL: 300 }] : [];
      return new Response(JSON.stringify({ Status: 0, Answer: ans }), { status: 200 });
    };
    const c = checkDomain('example.com');
    const st = await verifyDnsPlan(fake, c.apex, dnsPlan(c, 'vercel'));
    expect(st.map((s) => s.status)).toEqual(['ok', 'mismatch']);
    const off = await checkHttps(async () => { throw new TypeError('ECONNREFUSED'); }, 'example.com', true);
    expect(off.reachable).toBe(false);
    const on = await checkHttps(async () => new Response(null, { status: 301, headers: { location: 'https://www.example.com/' } }), 'example.com', true);
    expect(on).toMatchObject({ reachable: true, status: 301, redirectedTo: 'https://www.example.com/' });
  });
});
