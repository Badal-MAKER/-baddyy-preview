// @vitest-environment node
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeEach, describe, expect, it } from 'vitest';
import { templateById, type Site } from '../src/core';
import '../src/catalogue';
import { prepareExportFiles } from '../src/export';
import { PHP_CORE_VERSION, sha256Bytes } from '../src/export/php';
import { writeFileMap } from './helpers/fs';
import { freePort } from './helpers/port';

const hasPhp = (() => { try { execFileSync('php', ['-v']); return true; } catch { return false; } })();
const root = mkdtempSync(join(tmpdir(), 'wb-update-'));
const live = join(root, 'live');
const stage = join(root, 'stage');
afterAll(() => rmSync(root, { recursive: true, force: true }));

function project(): Site {
  const site = templateById('b2b-commodities')!.build();
  site.id = 'update-test-project';
  site.meta.baseUrl = 'https://old.example.test';
  site.admin.enabled = true;
  return site;
}
const opts = { badge: false, admin: true, random: (n: number) => 'ab'.repeat(n) };
const passport = { language: 'en' as const, qaErrors: 0 };

/** Live install of build 1 (with a SQLite store), staging update of build 2 (new base URL, one changed text). */
function setup(): void {
  rmSync(live, { recursive: true, force: true });
  writeFileMap(live, prepareExportFiles(project(), 'php', opts, passport).files);
  execFileSync('php', ['-r', `require 'inc/bootstrap.php'; wb_store()->set('live.mark', 'kept');`], { cwd: live });
  const next = project();
  next.meta.baseUrl = 'https://new.example.test';
  writeFileMap(stage, prepareExportFiles(next, 'php', opts, { ...passport, update: true }).files);
}
const run = (script: string, ...args: string[]) => {
  const r = spawnSync('php', [join(stage, 'inc', script), live, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout ? JSON.parse(r.stdout) : null, err: r.stderr };
};
const read = (p: string) => readFileSync(join(live, p), 'utf8');
const snapshot = (dir: string) => {
  const out: Record<string, string> = {};
  const walk = (d: string, rel = '') => {
    for (const e of readdirSync(d)) {
      const p = join(d, e), r = rel ? `${rel}/${e}` : e;
      if (r === 'data/backups' || r === 'data/.update.lock') continue;
      if (statSync(p).isDirectory()) { out[r + '/'] = 'dir'; walk(p, r); } else out[r] = sha256Bytes(readFileSync(p));
    }
  };
  walk(dir);
  return out;
};

describe('PHP update archive inventory', () => {
  it('records the server core version and SHA-256 of every shipped byte', () => {
    const { files } = prepareExportFiles(project(), 'php', opts, passport);
    const inv = JSON.parse(String(files.get('data/deployment.json')));
    expect(inv.core).toBe(PHP_CORE_VERSION);
    expect(inv.files).toContain('inc/apply-update.php');
    expect(Object.keys(inv.sha256).sort()).toEqual(inv.files.filter((p: string) => p !== 'data/deployment.json'));
    const body = files.get('inc/bootstrap.php')!;
    expect(inv.sha256['inc/bootstrap.php']).toBe(sha256Bytes(new TextEncoder().encode(String(body))));
    expect(inv.sha256['data/config.php']).toBeUndefined();
  });
});

describe.runIf(hasPhp)('PHP update: preflight and apply-update (real PHP)', () => {
  beforeEach(setup);

  it('applies a clean update with backups and keeps the data', () => {
    const before = read('data/config.php');
    const plan = run('preflight.php');
    expect(plan.code).toBe(0);
    expect(plan.out).toMatchObject({ core: { installed: PHP_CORE_VERSION, update: PHP_CORE_VERSION, compatible: true }, checksums: true, conflicts: [], modifiedByOwner: [] });
    expect(plan.out.replace).toContain('data/build-config.php');
    const r = run('apply-update.php');
    expect(r.code, r.err).toBe(0);
    expect(r.out.applied).toBe(true);
    expect(read('data/build-config.php')).toContain('new.example.test');
    expect(read('data/config.php')).toBe(before);
    expect(existsSync(join(live, 'data/backups', r.out.database))).toBe(true);
    expect(readFileSync(join(live, r.out.backup, 'files/data/build-config.php'), 'utf8')).toContain('old.example.test');
    expect(execFileSync('php', ['-r', `require 'inc/bootstrap.php'; echo wb_store()->get('live.mark');`], { cwd: live, encoding: 'utf8' })).toBe('kept');
    // The installed inventory is the new build: a second check sees nothing left to do.
    const again = run('preflight.php').out;
    expect([again.create, again.replace, again.conflicts]).toEqual([[], [], []]);
  });

  it('never overwrites a page changed on the server; core changes always stop the update', () => {
    writeFileSync(join(live, 'index.php'), read('index.php') + '<!-- owner edit -->');
    const plan = run('preflight.php').out;
    expect(plan.modifiedByOwner).toEqual(['index.php']);
    expect(plan.coreConflicts).toEqual(['index.php']);
    const before = snapshot(live);
    for (const flag of [[], ['--keep-modified']]) {
      const r = run('apply-update.php', ...flag);
      expect(r.code).toBe(2);
      expect(r.out.error).toMatch(/index\.php/);
      expect(snapshot(live)).toEqual(before);
    }
    const forced = run('apply-update.php', '--overwrite-modified');
    expect(forced.code, forced.err).toBe(0);
    expect(read('index.php')).not.toContain('owner edit');
    expect(readFileSync(join(live, forced.out.backup, 'files/index.php'), 'utf8')).toContain('owner edit');
  });

  it('keeps a changed asset with --keep-modified and stops without it', () => {
    const asset = Object.keys(JSON.parse(read('data/deployment.json')).sha256).find((p) => p.endsWith('.css'))!;
    writeFileSync(join(live, asset), read(asset) + '\n/* owner */');
    // Make the update change the same file, so it is a real conflict.
    writeFileSync(join(stage, asset), readFileSync(join(stage, asset), 'utf8') + '\n/* build 2 */');
    const inv = JSON.parse(readFileSync(join(stage, 'data/deployment.json'), 'utf8'));
    inv.sha256[asset] = sha256Bytes(readFileSync(join(stage, asset)));
    writeFileSync(join(stage, 'data/deployment.json'), JSON.stringify(inv));
    expect(run('apply-update.php').code).toBe(2);
    expect(read(asset)).toContain('/* owner */');
    const r = run('apply-update.php', '--keep-modified');
    expect(r.code, r.err).toBe(0);
    expect(r.out.keptModified).toEqual([asset]);
    expect(read(asset)).toContain('/* owner */');
    expect(read('data/build-config.php')).toContain('new.example.test');
  });

  it('refuses an incompatible or older server core before writing', () => {
    const before = snapshot(live);
    for (const [core, msg] of [['2.0.0', /Incompatible server core/], ['1.0.9', /older than the installation/]] as const) {
      const inv = JSON.parse(readFileSync(join(stage, 'data/deployment.json'), 'utf8'));
      writeFileSync(join(stage, 'data/deployment.json'), JSON.stringify({ ...inv, core }));
      expect(run('preflight.php').err).toMatch(msg);
      const r = run('apply-update.php');
      expect(r.code).toBe(2);
      expect(r.out.error).toMatch(msg);
    }
    expect(snapshot(live)).toEqual(before);
  });

  it('refuses a damaged update archive', () => {
    writeFileSync(join(stage, 'inc/bootstrap.php'), readFileSync(join(stage, 'inc/bootstrap.php'), 'utf8') + '//');
    expect(run('apply-update.php').out.error).toMatch(/damaged: inc\/bootstrap\.php/);
  });

  it('rolls back every file when a write fails midway', () => {
    // A new file whose directory collides with a regular file on the live site: fails after earlier writes.
    writeFileSync(join(live, 'zz-collide'), 'live file');
    const extra = 'zz-collide/new.txt';
    execFileSync('mkdir', ['-p', join(stage, 'zz-collide')]);
    writeFileSync(join(stage, extra), 'new');
    const inv = JSON.parse(readFileSync(join(stage, 'data/deployment.json'), 'utf8'));
    inv.files.push(extra);
    inv.sha256[extra] = sha256Bytes(new TextEncoder().encode('new'));
    writeFileSync(join(stage, 'data/deployment.json'), JSON.stringify(inv));
    const before = snapshot(live);
    const r = run('apply-update.php');
    expect(r.code).toBe(1);
    expect(r.out).toMatchObject({ applied: false, rolledBack: true, restoreFailed: [] });
    expect(r.out.error).toMatch(/zz-collide/);
    expect(snapshot(live)).toEqual(before);
    expect(read('data/build-config.php')).toContain('old.example.test');
  });

  it('a site without checksums needs explicit confirmation', () => {
    const inv = JSON.parse(read('data/deployment.json'));
    delete inv.sha256; delete inv.core;
    writeFileSync(join(live, 'data/deployment.json'), JSON.stringify(inv));
    const plan = run('preflight.php').out;
    expect(plan).toMatchObject({ checksums: false, core: { installed: '1.0.0' } });
    const r = run('apply-update.php');
    expect(r.code).toBe(2);
    expect(r.out.error).toMatch(/--accept-unverified/);
    expect(run('apply-update.php', '--accept-unverified').code).toBe(0);
    expect(JSON.parse(read('data/deployment.json')).core).toBe(PHP_CORE_VERSION);
  });

  it('is CLI only: over HTTP both tools answer 404 and run nothing', async () => {
    const port = await freePort();
    const server = spawn('php', ['-S', `127.0.0.1:${port}`, '-t', stage], { stdio: 'ignore' });
    try {
      const before = snapshot(live);
      for (const f of ['preflight.php', 'apply-update.php']) {
        let res: Response | undefined;
        for (let i = 0; i < 50 && !res; i++) {
          try { res = await fetch(`http://127.0.0.1:${port}/inc/${f}?${encodeURIComponent(live)}`); } catch { await new Promise((r) => setTimeout(r, 100)); }
        }
        expect(res!.status).toBe(404);
        expect(await res!.text()).toBe('');
      }
      expect(snapshot(live)).toEqual(before);
    } finally {
      server.kill();
    }
  });
});
