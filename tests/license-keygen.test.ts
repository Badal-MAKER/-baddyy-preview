// Шаг 5: `npm run license keygen` пишет закрытый ключ только в файл вне репозитория (права 600) и печатает лишь открытый.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';
import { verifyLicense } from '../src/billing/license';

const script = join(import.meta.dirname, '../scripts/issue-license.mjs');
const dir = mkdtempSync(join(tmpdir(), 'baddyy-keygen-'));
afterAll(() => rmSync(dir, { recursive: true, force: true }));

describe('licence keygen', () => {
  it('keeps the private key out of stdout and the repository, and its licences verify', async () => {
    const file = join(dir, 'private.txt');
    const out = execFileSync(process.execPath, [script, 'keygen', file], { encoding: 'utf8' });
    const priv = readFileSync(file, 'utf8').trim();
    expect(statSync(file).mode & 0o777).toBe(0o600);
    expect(out).not.toContain(priv);
    const pub = out.trim().split('\n').at(-1)!;
    expect(execFileSync(process.execPath, [script, 'pubkey', file], { encoding: 'utf8' }).trim()).toBe(pub);
    const licence = execFileSync(process.execPath, [script, 'issue', 'lifetime'], { encoding: 'utf8', env: { ...process.env, WSB_LICENSE_PRIVATE_KEY_FILE: file } }).trim();
    expect((await verifyLicense(licence, pub)).ok).toBe(true);
    expect((await verifyLicense(licence)).ok).toBe(false);
    expect(spawnSync(process.execPath, [script, 'keygen', file]).status).toBe(1);
    expect(spawnSync(process.execPath, [script, 'keygen', join(import.meta.dirname, 'private.txt')]).status).toBe(1);
  });
});
