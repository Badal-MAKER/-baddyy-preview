import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const hasPhp = (() => { try { execFileSync('php', ['-v'], { stdio: 'ignore' }); return true; } catch { return false; } })();
if (process.env.CI && !hasPhp) throw new Error('PHP CLI required for backup regression tests in CI');
const bootstrap = resolve('src/export/assets/php/bootstrap.php');
let root: string;

const common = String.raw`
function check($ok, $message) { if (!$ok) throw new RuntimeException($message); }
function failed(callable $fn) {
  try { $fn(); } catch (Throwable $e) { return $e->getMessage(); }
  throw new RuntimeException('Expected operation to fail');
}
function conn($file = null) {
  return new PDO('sqlite:' . ($file ?? WB_DATA . '/site.sqlite'), null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
}
function snapshot(PDO $p) {
  $out = [];
  foreach (['kv', 'items', 'leads', 'hits'] as $t) $out[$t] = $p->query("SELECT * FROM $t ORDER BY rowid")->fetchAll();
  return $out;
}
function seed($tag) {
  $s = wb_store();
  $s->set('test', $tag);
  $s->saveItem(['id' => 'item', 'collection' => 'products', 'slug' => $tag, 'data' => ['tag' => $tag]]);
  $id = $s->addLead('contact', ['name' => $tag], 'key-' . $tag);
  $s->setLeadNotify($id, ['email' => 'off', 'telegram' => 'off', 'webhook' => 'off']);
  $s->hit('bucket-' . $tag, 300, 10);
}
function hashes() {
  $out = [];
  foreach (wb_backups() as $n) $out[$n] = hash_file('sha256', WB_DATA . '/backups/' . $n);
  return $out;
}
function sameOldBackups($old) {
  foreach ($old as $n => $hash) check(is_file(WB_DATA . '/backups/' . $n) && hash_file('sha256', WB_DATA . '/backups/' . $n) === $hash, 'Old backup changed: ' . $n);
}
function instrument() {
  $s = wb_store();
  $r = new ReflectionProperty(WbSqliteStore::class, 'db');
  $r->setAccessible(true);
  $old = $r->getValue($s);
  $p = new class('sqlite:' . $s->file(), null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]) extends PDO {
    public $hook = null;
    public function exec(string $statement): int|false {
      if ($this->hook) ($this->hook)($statement);
      return parent::exec($statement);
    }
  };
  $p->exec('PRAGMA foreign_keys=ON');
  $r->setValue($s, $p);
  unset($old);
  return $p;
}
`;

function php(code: string, json = false) {
  const result = execFileSync('php', [...(json ? ['-n'] : []), '-r',
    `define('WB_ROOT', ${JSON.stringify(root)}); require ${JSON.stringify(bootstrap)}; ${common} ${code}`],
  { encoding: 'utf8', timeout: 15000, maxBuffer: 2 * 1024 * 1024 });
  expect(result).toContain('PASS');
  return result;
}

describe.runIf(hasPhp)('PHP backup/restore safety', () => {
  beforeEach(() => {
    // The apostrophe also exercises PDO::quote for VACUUM INTO and ATTACH paths.
    root = mkdtempSync(join(tmpdir(), "baddy-wal-'"));
    mkdirSync(join(root, 'data'));
    writeFileSync(join(root, 'data/config.php'), "<?php return ['backupsKeep' => 2];");
  });
  afterEach(() => rmSync(root, { recursive: true, force: true }));

  it('reports actual PDO SQLite library and preserves uncheckpointed WAL data in a verified snapshot', () => {
    const result = php(String.raw`
      $s = wb_store(); $p = conn();
      echo 'PDO sqlite_version()=' . $p->query('SELECT sqlite_version()')->fetchColumn() . PHP_EOL;
      echo 'PDO sqlite_source_id()=' . $p->query('SELECT sqlite_source_id()')->fetchColumn() . PHP_EOL;
      echo json_encode(wb_sqlite_diagnostics($p)) . PHP_EOL;
      check($p->query('PRAGMA journal_mode=WAL')->fetchColumn() === 'wal', 'Fixture is not in WAL');
      $p->exec('PRAGMA wal_checkpoint(TRUNCATE)');
      $p->exec('PRAGMA wal_autocheckpoint=0');
      $p->exec("INSERT INTO kv VALUES ('wal-only','retained')");
      clearstatcache();
      check(filesize($s->file() . '-wal') > 0, 'WAL has no frames');
      copy($s->file(), WB_DATA . '/raw.sqlite');
      $raw = conn(WB_DATA . '/raw.sqlite');
      check($raw->query("SELECT v FROM kv WHERE k='wal-only'")->fetchColumn() === false, 'Fixture already checkpointed');
      $raw = null;
      $name = wb_backup('wal');
      $backup = conn(WB_DATA . '/backups/' . $name);
      check($backup->query('PRAGMA integrity_check')->fetchColumn() === 'ok', 'Backup failed integrity');
      check(snapshot($backup) === snapshot($p), 'Backup not complete');
      echo 'PASS';
    `);
    process.stdout.write(result + '\n');
    try {
      process.stdout.write('libsqlite3-0 package: ' + execFileSync('dpkg-query', ['-W', '-f=${Version}\\n', 'libsqlite3-0'], { encoding: 'utf8' }).trim() + '\n');
    } catch { /* non-Debian hosts */ }
  });

  it('uses WAL only on an SQLite known to have the WAL-reset fix', () => {
    php(String.raw`
      foreach (['3.44.6', '3.50.7', '3.51.3', '3.53.0', '3.60.1'] as $v) check(wb_sqlite_wal_safe($v), 'Fixed: ' . $v);
      foreach (['3.7.0', '3.37.2', '3.45.1', '3.50.6', '3.51.2', '3.52.0'] as $v) check(!wb_sqlite_wal_safe($v), 'Not fixed: ' . $v);
      seed('first'); $p = conn(); $safe = wb_sqlite_wal_safe($p->query('SELECT sqlite_version()')->fetchColumn());
      check($p->query('PRAGMA journal_mode')->fetchColumn() === ($safe ? 'wal' : 'delete'), 'Journal mode does not match the version');
      check(wb_sqlite_diagnostics($p)['journal'] === ($safe ? 'wal' : 'delete'), 'Diagnostics journal');
      check((wb_sqlite_diagnostics($p)['warning'] === '') === $safe, 'Diagnostics warning');
      echo 'PASS';
    `);
  });

  it('converts a database an earlier build left in WAL without losing rows; a busy database is kept and converted later', () => {
    php(String.raw`
      seed('first'); $p = conn();
      if (wb_sqlite_wal_safe($p->query('SELECT sqlite_version()')->fetchColumn())) { echo 'PASS'; return; }
      check($p->query('PRAGMA journal_mode=WAL')->fetchColumn() === 'wal', 'Fixture is not in WAL');
      $p->exec('PRAGMA wal_autocheckpoint=0'); $p->exec("INSERT INTO kv VALUES ('wal-only','retained')");
      $expected = snapshot($p); $file = wb_store()->file();
      $p->exec('BEGIN'); $p->query('SELECT count(*) FROM kv')->fetchAll();
      $start = microtime(true); $busy = new WbSqliteStore($file);
      check(microtime(true) - $start < 2, 'A busy database delays the request');
      check($p->query('PRAGMA journal_mode')->fetchColumn() === 'wal', 'Busy database was converted');
      $busy->set('while-busy', 'ok'); check($busy->get('while-busy') === 'ok', 'Busy store does not work');
      check((int)(new ReflectionProperty(WbSqliteStore::class, 'db'))->getValue($busy)->query('PRAGMA busy_timeout')->fetchColumn() >= 2000, 'Timeout not restored');
      $p->exec('COMMIT'); $p->exec("DELETE FROM kv WHERE k='while-busy'"); $p = null; $busy = null;
      // A new request: a fresh process has no other connection of this one open.
      $code = 'define("WB_ROOT", ' . var_export(WB_ROOT, true) . '); require ' . var_export((new ReflectionFunction('wb_store'))->getFileName(), true) . '; wb_store()->overrides();';
      (function () { $r = new ReflectionProperty(WbSqliteStore::class, 'db'); $r->setValue(wb_store(), new PDO('sqlite::memory:')); })();
      exec(escapeshellarg(PHP_BINARY) . ' -r ' . escapeshellarg($code) . ' 2>&1', $out, $status);
      check($status === 0, 'Next request failed: ' . implode(' ', $out));
      $p = conn(); check($p->query('PRAGMA journal_mode')->fetchColumn() === 'delete', 'Not converted on the next request');
      clearstatcache(); check(!is_file($file . '-wal'), 'WAL file left behind');
      check(snapshot($p) === $expected, 'Rows changed by the conversion'); check($p->query('PRAGMA integrity_check')->fetchColumn() === 'ok', 'Integrity');
      echo 'PASS';
    `);
  });

  it('restores all tables with an active reader, rejects a concurrent writer and retains source at rotation limit', () => {
    php(String.raw`
      seed('first'); $p = conn(); $expected = snapshot($p);
      $chosen = wb_backup('old');
      seed('second'); wb_backup('new');
      check(count(wb_backups()) === 2, 'Rotation fixture wrong');
      $before = snapshot($p); $writer = conn(); $writer->exec('PRAGMA busy_timeout=0');
      $reader = conn(); $instrument = instrument(); $seen = false;
      $instrument->hook = function($sql) use ($reader, $writer, $before, &$seen) {
        if (!$seen && str_contains($sql, 'INSERT INTO main.')) {
          $seen = true;
          check(snapshot($reader) === $before, 'Reader saw partial restore');
          $msg = failed(fn() => $writer->exec("INSERT INTO kv VALUES ('race','bad')"));
          check(str_contains(strtolower($msg), 'locked') || str_contains(strtolower($msg), 'busy'), 'Writer not blocked: ' . $msg);
        }
      };
      check(wb_restore($chosen), 'Restore failed');
      check($seen, 'Did not observe restore transaction');
      check(snapshot($reader) === $expected, 'Restored state differs');
      check($reader->query('PRAGMA integrity_check')->fetchColumn() === 'ok', 'Restore integrity');
      check(in_array($chosen, wb_backups(), true), 'Selected backup pruned');
      $safety = array_values(array_filter(wb_backups(), fn($n) => str_contains($n, 'before-restore')));
      check(count($safety) === 1, 'Safety backup not retained');
      check(snapshot(conn(WB_DATA . '/backups/' . $safety[0])) === $before, 'Safety state differs');
      echo 'PASS';
    `);
  });

  it('rejects corrupt and incompatible snapshots and rolls back a failed restore without pruning old backups', () => {
    php(String.raw`
      seed('first'); $chosen = wb_backup('old');
      seed('second'); wb_backup('new');
      $p = conn(); $before = snapshot($p);
      $old = hashes();
      file_put_contents(WB_DATA . '/backups/corrupt.bak', 'not a database');
      failed(fn() => wb_restore('corrupt.bak'));
      check(snapshot($p) === $before, 'Corrupt snapshot modified data');
      sameOldBackups($old);
      copy(WB_DATA . '/backups/' . $chosen, WB_DATA . '/backups/incompatible.bak');
      $bad = conn(WB_DATA . '/backups/incompatible.bak'); $bad->exec('CREATE TABLE surprise (id INTEGER)'); $bad = null;
      failed(fn() => wb_restore('incompatible.bak'));
      check(snapshot($p) === $before, 'Incompatible snapshot modified data');
      sameOldBackups($old);
      $instrument = instrument(); $injected = false;
      $instrument->hook = function($sql) use (&$injected) {
        if (!$injected && str_contains($sql, 'INSERT INTO main.')) { $injected = true; throw new RuntimeException('simulated disk failure during restore'); }
      };
      failed(fn() => wb_restore($chosen));
      check($injected, 'No failure was injected'); check(snapshot($p) === $before, 'Rollback lost data');
      sameOldBackups($old);
      check($p->query('PRAGMA integrity_check')->fetchColumn() === 'ok', 'Rollback integrity');
      $instrument->hook = null;
      check(wb_restore($chosen), 'Retry after rollback failed');
      echo 'PASS';
    `);
  });

  it('reports a committed restore when detach and reconnect both fail', () => {
    php(String.raw`
      seed('first'); $p = conn(); $expected = snapshot($p); $chosen = wb_backup('old');
      seed('second'); $before = snapshot($p); wb_backup('new');
      $store = wb_store(); $path = new ReflectionProperty(WbSqliteStore::class, 'path');
      $originalPath = $store->file();
      $instrument = instrument();
      $instrument->hook = function($sql) use ($store, $path, $p, $expected) {
        if ($sql !== 'DETACH DATABASE restore_src') return;
        check(snapshot($p) === $expected, 'Cleanup ran before commit');
        $path->setValue($store, WB_DATA . '/missing/site.sqlite');
        throw new RuntimeException('simulated detach failure');
      };
      $cleanupFailed = false;
      try {
        check(wb_restore($chosen, $cleanupFailed), 'Restore did not report success after commit');
        check($cleanupFailed, 'Restore did not report the cleanup failure');
      } finally {
        $path->setValue($store, $originalPath);
      }
      check(snapshot($p) === $expected, 'Committed rows are missing');
      check(in_array($chosen, wb_backups(), true), 'Selected backup pruned');
      $safety = array_values(array_filter(wb_backups(), fn($n) => str_contains($n, 'before-restore')));
      check(count($safety) === 1, 'Safety backup not retained');
      check(snapshot(conn(WB_DATA . '/backups/' . $safety[0])) === $before, 'Safety state differs');
      echo 'PASS';
    `);
  });

  it('rejects a busy restore, and backup directory failure never changes live data or prior copies', () => {
    php(String.raw`
      seed('first'); $chosen = wb_backup('old'); seed('second'); $p = conn(); $before = snapshot($p); $old = hashes();
      $writer = conn(); $writer->exec('BEGIN IMMEDIATE');
      $msg = failed(fn() => wb_restore($chosen));
      check(str_contains(strtolower($msg), 'busy') || str_contains(strtolower($msg), 'locked'), 'Expected busy failure');
      $writer->exec('ROLLBACK');
      check(snapshot($p) === $before, 'Busy restore modified live state'); sameOldBackups($old);
      rename(WB_DATA . '/backups', WB_DATA . '/saved-backups');
      file_put_contents(WB_DATA . '/backups', 'not a directory');
      failed(fn() => wb_backup('failure'));
      check(snapshot($p) === $before, 'Failed backup changed live state');
      unlink(WB_DATA . '/backups'); rename(WB_DATA . '/saved-backups', WB_DATA . '/backups');
      sameOldBackups($old);
      echo 'PASS';
    `);
  });

  it('retains JSON backend, including backup, rejection and real restore', () => {
    php(String.raw`
      check(wb_store() instanceof WbJsonStore, 'Not JSON backend');
      seed('first'); $expected = json_decode(file_get_contents(wb_store()->file()), true);
      $chosen = wb_backup('json-old');
      seed('second'); wb_backup('json-new');
      $before = file_get_contents(wb_store()->file()); $old = hashes();
      file_put_contents(WB_DATA . '/backups/corrupt.bak', 'bad JSON');
      failed(fn() => wb_restore('corrupt.bak'));
      check(file_get_contents(wb_store()->file()) === $before, 'Invalid JSON restore changed store');
      sameOldBackups($old);
      check(wb_restore($chosen), 'JSON restore failed');
      check(json_decode(file_get_contents(wb_store()->file()), true) === $expected, 'JSON restore differs');
      check(in_array($chosen, wb_backups(), true), 'JSON source pruned');
      echo 'PASS';
    `, true);
  });
});
