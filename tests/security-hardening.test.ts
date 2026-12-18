import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Integrations, isPublicWebhookUrl } from '../src/core/schema';
import { TEMPLATES } from '../src/core';
import '../src/catalogue';
import { exportNext } from '../src/export/next';
import { exportPhp } from '../src/export/php';

const decode = (v: string | Uint8Array) => (typeof v === 'string' ? v : new TextDecoder().decode(v));

function hasPhp(): boolean {
  try { execFileSync('php', ['-v'], { stdio: 'ignore' }); return true; } catch { return false; }
}

describe('schema SSRF guard (isPublicWebhookUrl & Integrations)', () => {
  const blocked = [
    'http://hooks.example.com/lead',
    'https://localhost/hook',
    'https://sub.localhost/hook',
    'https://printer.local/hook',
    'https://metadata.google.internal/computeMetadata/v1/',
    'https://127.0.0.1/hook',
    'https://127.255.255.254/hook',
    'https://10.0.0.1/hook',
    'https://172.16.0.1/hook',
    'https://192.168.1.1/hook',
    'https://169.254.169.254/latest/meta-data/',
    'https://100.64.0.1/hook',
    'https://0.0.0.0/hook',
    'https://224.0.0.1/hook',
    'https://[::1]/hook',
    'https://[fc00::1]/hook',
    'https://[fe80::1]/hook',
    'https://[ff02::1]/hook',
    'https://[::ffff:127.0.0.1]/hook',
    'https://user:pass@hooks.example.com/hook',
  ];

  it.each(blocked)('rejects unsafe webhook URL: %s', (url) => {
    expect(isPublicWebhookUrl(url)).toBe(false);
    expect(Integrations.safeParse({ webhookUrl: url }).success).toBe(false);
  });

  it.each([
    'https://hooks.example.com/lead',
    'https://93.184.216.34/webhook',
    'https://[2606:2800:220:1:248:1893:25c8:1946]/hook',
  ])('accepts public HTTPS webhook URL: %s', (url) => {
    expect(isPublicWebhookUrl(url)).toBe(true);
    expect(Integrations.safeParse({ webhookUrl: url }).success).toBe(true);
  });

  it('allows empty webhookUrl', () => {
    expect(Integrations.safeParse({ webhookUrl: '' }).success).toBe(true);
  });
});

describe('exported Next.js runtime hardening', () => {
  const site = TEMPLATES.find((t) => t.id === 'crumb-field')!.build({ locales: ['en'] });
  const files = exportNext(site, { badge: false, admin: true }).files;

  it('ships DNS-resolving SSRF guard and redirect: error in lib/leads.ts', () => {
    const leads = decode(files.get('lib/leads.ts')!);
    expect(leads).toContain("from 'node:dns/promises'");
    expect(leads).toContain('export function isPrivateIp');
    expect(leads).toContain('export async function isSafeWebhookUrl');
    expect(leads).toContain("redirect: 'error'");
    expect(leads).toContain('await isSafeWebhookUrl(i.webhookUrl)');
  });

  it('uses timingSafeEqual for setupTokenHash and WB_TRUST_PROXY opt-in in admin actions & lead route', () => {
    const actions = decode(files.get('app/(admin)/admin/actions.ts')!);
    expect(actions).toContain("from 'node:crypto'");
    expect(actions).toContain('timingSafeEqual(');
    expect(actions).not.toContain('sha256(s(fd, \'token\')) !== CONFIG.setupTokenHash');
    expect(actions).toContain("process.env.WB_TRUST_PROXY !== '1'");
    expect(actions).toContain('isPublicWebhookUrl(hook)');

    const leadRoute = decode(files.get('app/api/lead/route.ts')!);
    expect(leadRoute).toContain("process.env.WB_TRUST_PROXY === '1'");
  });

  it('Next.js isPrivateIp and isSafeWebhookUrl block private, loopback, metadata, multicast, and mixed DNS', async () => {
    // Evaluate pure IP/SSRF logic exported from src/export/assets/next/leads.ts via dynamic import stubbing server-only.
    const src = readFileSync('src/export/assets/next/leads.ts', 'utf8');
    // Execute the exported pure functions in isolation using a clean ESM data URL (without server-only).
    const clean = src
      .replace("import 'server-only';\n", '')
      .replace(/import type \{ Site \} from '\.\/core\/schema';\n/, '')
      .replace(/import \{ DATA_DIR, readJson, withLock, writeJson \} from '\.\/content';\n/, 'const readJson = async () => ({}); const DATA_DIR = ""; const withLock = (_n, fn) => fn(); const writeJson = async () => {};\n');
    const ts = await import('typescript');
    const js = ts.transpileModule(clean, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
    const mod = await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`) as {
      isPrivateIp: (ip: string) => boolean;
      isSafeWebhookUrl: (url: string, resolve: (h: string) => Promise<Array<{ address: string }>>) => Promise<boolean>;
    };

    for (const badIp of ['127.0.0.1', '10.0.0.1', '172.16.5.1', '192.168.0.1', '169.254.169.254', '100.64.0.1', '224.0.0.1', '0.0.0.0', '::1', '::', 'fc00::1', 'fd12::1', 'fe80::1', 'ff02::1', '::ffff:127.0.0.1', '::ffff:169.254.169.254', '::ffff:7f00:1']) {
      expect(mod.isPrivateIp(badIp), badIp).toBe(true);
    }
    for (const goodIp of ['93.184.216.34', '1.1.1.1', '8.8.8.8', '2606:2800:220:1:248:1893:25c8:1946']) {
      expect(mod.isPrivateIp(goodIp), goodIp).toBe(false);
    }

    expect(await mod.isSafeWebhookUrl('https://hooks.example.com/a', async () => [{ address: '93.184.216.34' }])).toBe(true);
    expect(await mod.isSafeWebhookUrl('https://rebind.example.com/a', async () => [{ address: '93.184.216.34' }, { address: '169.254.169.254' }])).toBe(false);
    expect(await mod.isSafeWebhookUrl('https://internal.example.com/a', async () => [{ address: '10.0.0.5' }])).toBe(false);
    expect(await mod.isSafeWebhookUrl('https://loop.example.com/a', async () => [{ address: '::1' }])).toBe(false);
    expect(await mod.isSafeWebhookUrl('https://empty.example.com/a', async () => [])).toBe(false);
    expect(await mod.isSafeWebhookUrl('https://localhost/a', async () => [{ address: '93.184.216.34' }])).toBe(false);
    expect(await mod.isSafeWebhookUrl('http://hooks.example.com/a', async () => [{ address: '93.184.216.34' }])).toBe(false);
  });
});

describe('exported PHP runtime hardening', () => {
  const site = TEMPLATES.find((t) => t.id === 'crumb-field')!.build({ locales: ['en'] });
  const files = exportPhp(site, { badge: false, admin: true }).files;

  it('ships DNS-resolving SSRF guard, follow_location => 0, and HTTP 2xx header check', () => {
    const boot = decode(files.get('inc/bootstrap.php')!);
    expect(boot).toContain('function wb_is_public_ip');
    expect(boot).toContain('function wb_is_safe_webhook_url');
    expect(boot).toContain("'follow_location' => 0");
    expect(boot).toContain("preg_match('#^HTTP/\\S+\\s+2\\d\\d\\b#', $http_response_header[0])");
    expect(boot).toContain("wb_is_safe_webhook_url($i['webhookUrl'])");
  });

  it.runIf(hasPhp())('PHP wb_is_public_ip and wb_is_safe_webhook_url block private/loopback/metadata/multicast IPs', () => {
    const script = `
      require 'src/export/assets/php/bootstrap.php';
      $badIps = ['127.0.0.1','10.0.0.1','172.16.0.1','192.168.1.1','169.254.169.254','100.64.0.1','224.0.0.1','0.0.0.0','::1','::','fc00::1','fe80::1','ff02::1','::ffff:127.0.0.1','::ffff:169.254.169.254'];
      foreach ($badIps as $ip) { if (wb_is_public_ip($ip)) { fwrite(STDERR, "FAIL badIp $ip\\n"); exit(1); } }
      $goodIps = ['93.184.216.34','1.1.1.1','2606:2800:220:1:248:1893:25c8:1946'];
      foreach ($goodIps as $ip) { if (!wb_is_public_ip($ip)) { fwrite(STDERR, "FAIL goodIp $ip\\n"); exit(1); } }
      $badUrls = ['http://93.184.216.34/x','https://127.0.0.1/x','https://169.254.169.254/latest','https://[::1]/x','https://localhost/x','https://foo.internal/x','https://user:pass@93.184.216.34/x'];
      foreach ($badUrls as $u) { if (wb_is_safe_webhook_url($u)) { fwrite(STDERR, "FAIL badUrl $u\\n"); exit(1); } }
      if (!wb_is_safe_webhook_url('https://93.184.216.34/hook')) { fwrite(STDERR, "FAIL goodUrl\\n"); exit(1); }
      echo 'OK';
    `;
    const out = execFileSync('php', ['-r', script], { encoding: 'utf8' });
    expect(out.trim()).toBe('OK');
  });
});

describe('Canvas srcdoc postMessage & selector hardening', () => {
  const canvas = readFileSync('src/app/Canvas.tsx', 'utf8');

  it('verifies e.source === parent and escapes section IDs with CSS.escape', () => {
    expect(canvas).toContain('if (e.source !== parent) return;');
    expect(canvas).toContain('CSS.escape');
    expect(canvas).toContain("document.querySelector('[data-wb-section=\"' + escAttr(d.id) + '\"]')");
    expect(canvas).toContain("document.querySelector('[data-wb-section=\"' + escAttr(id) + '\"]')");
    expect(canvas).not.toContain("document.querySelector('[data-wb-section=\"' + d.id + '\"]')");
  });
});
