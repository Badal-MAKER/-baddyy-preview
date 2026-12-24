<?php
/**
 * PHP runtime for exported sites (PHP 8.0+).
 * Storage: SQLite via PDO (data/site.sqlite) with automatic fallback to a JSON file (data/store.json).
 */
declare(strict_types=1);

if (!defined('WB_ROOT')) define('WB_ROOT', dirname(__DIR__));
define('WB_DATA', WB_ROOT . '/data');

function wb_config(string $k, $default = null) {
  static $config = null;
  if ($config === null) {
    $config = require WB_DATA . '/config.php';
    $build = WB_DATA . '/build-config.php';
    if (is_file($build)) $config = array_replace($config, require $build);
  }
  return $config[$k] ?? $default;
}

function wb_e($v): string { return htmlspecialchars((string)$v, ENT_QUOTES | ENT_SUBSTITUTE | ENT_HTML5, 'UTF-8'); }

function wb_json(string $file) {
  static $cache = [];
  if (!array_key_exists($file, $cache)) {
    $p = WB_DATA . '/' . $file;
    $cache[$file] = is_file($p) ? json_decode((string)file_get_contents($p), true) : null;
  }
  return $cache[$file];
}

function wb_session(): void {
  if (session_status() === PHP_SESSION_ACTIVE) return;
  $secure = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https');
  session_name('wbsid');
  session_set_cookie_params(['lifetime' => 0, 'path' => '/', 'secure' => $secure, 'httponly' => true, 'samesite' => 'Strict']);
  ini_set('session.use_strict_mode', '1');
  session_start();
}

function wb_csrf_token(): string {
  wb_session();
  if (empty($_SESSION['_csrf'])) $_SESSION['_csrf'] = bin2hex(random_bytes(32));
  return $_SESSION['_csrf'];
}

function wb_csrf_check(?string $token): bool {
  wb_session();
  return is_string($token) && !empty($_SESSION['_csrf']) && hash_equals($_SESSION['_csrf'], $token);
}

function wb_ip_hash(): string {
  return hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0', (string)wb_config('secret'));
}

// ------------------------------------------------------------------ storage

interface WbStore {
  public function get(string $key): ?string;
  public function set(string $key, ?string $value): void;
  public function overrides(): array;
  public function items(string $collection): array;
  public function saveItem(array $item): void;
  public function deleteItem(string $collection, string $id): void;
  /** Stores a lead and returns its id; $key is the client's retry key (lead contract v1). */
  public function addLead(string $form, array $data, string $key = ''): string;
  /** True when a lead with this form and retry key was stored within the last $seconds. */
  public function leadByKey(string $form, string $key, int $seconds): bool;
  /** Delivery status per channel: ['email' => 'ok'|'failed'|'off', 'telegram' => …, 'webhook' => …]. */
  public function setLeadNotify(string $id, array $notify): void;
  public function leads(): array;
  public function deleteLead(string $id): void;
  public function setLeadStatus(string $id, string $status): void;
  public function hit(string $bucket, int $windowSec, int $max): bool;
  public function file(): string;
}

final class WbSqliteStore implements WbStore {
  private PDO $db;
  public function __construct(private string $path) {
    $this->db = new PDO('sqlite:' . $path, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
    $this->db->exec('PRAGMA foreign_keys=ON;');
    wb_sqlite_journal($this->db);
    $this->db->exec('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT)');
    $this->db->exec('CREATE TABLE IF NOT EXISTS items (id TEXT NOT NULL, collection TEXT NOT NULL, slug TEXT NOT NULL, data TEXT NOT NULL, published_at TEXT, draft INTEGER DEFAULT 0, PRIMARY KEY (collection, id))');
    $this->db->exec('CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, form TEXT, data TEXT, created_at TEXT, status TEXT DEFAULT \'new\')');
    $this->db->exec('CREATE TABLE IF NOT EXISTS hits (bucket TEXT, at INTEGER)');
    // Lead contract v1: retry key and notification status (added to existing databases in place).
    $cols = array_column($this->db->query('PRAGMA table_info(leads)')->fetchAll(), 'name');
    if (!in_array('lead_key', $cols, true)) $this->db->exec('ALTER TABLE leads ADD COLUMN lead_key TEXT');
    if (!in_array('notify', $cols, true)) $this->db->exec('ALTER TABLE leads ADD COLUMN notify TEXT');
    $this->db->exec('CREATE INDEX IF NOT EXISTS leads_key ON leads (form, lead_key)');
  }
  private static function expectedSchema(): array {
    static $schema = null;
    if ($schema === null) {
      $reference = new self(':memory:');
      $schema = wb_sqlite_schema($reference->db);
    }
    return $schema;
  }

  public function backupTo(string $target): void {
    // A fresh connection reads the committed state (WAL frames included) even while restore holds a write reservation.
    $reader = wb_sqlite_connection($this->path, true);
    wb_sqlite_require_vacuum($reader);
    if (wb_sqlite_schema($reader) !== self::expectedSchema()) throw new RuntimeException('Incompatible SQLite storage schema.');
    $reader->exec('PRAGMA synchronous=FULL');
    $reader->exec('VACUUM INTO ' . wb_sqlite_quote($reader, $target));
    $reader = null;
    $snapshot = wb_sqlite_connection($target, true);
    wb_sqlite_validate($snapshot, self::expectedSchema());
  }

  public function restoreFromBackup(string $snapshot, bool &$cleanupFailed): string {
    $db = $this->db;
    wb_sqlite_require_vacuum($db);
    $expected = self::expectedSchema();
    $check = wb_sqlite_connection($snapshot, true);
    wb_sqlite_validate($check, $expected);
    $check = null;
    if (wb_sqlite_schema($db) !== $expected) throw new RuntimeException('Incompatible live SQLite storage schema.');
    $timeout = (int)$db->query('PRAGMA busy_timeout')->fetchColumn();
    $attached = false;
    $begun = false;
    try {
      $db->exec('PRAGMA busy_timeout=2000');
      $db->exec('ATTACH DATABASE ' . wb_sqlite_quote($db, $snapshot) . ' AS restore_src');
      $attached = true;
      $db->exec('BEGIN IMMEDIATE');
      $begun = true;
      // Recheck under the write reservation; the private snapshot cannot be pruned mid-restore.
      if (wb_sqlite_schema($db) !== $expected) throw new RuntimeException('Live SQLite schema changed before restore.');
      wb_sqlite_validate($db, $expected, 'restore_src');
      $safety = wb_create_backup($this, 'before-restore');
      $columns = [
        'kv' => 'k, v',
        'items' => 'id, collection, slug, data, published_at, draft',
        'leads' => 'id, form, data, created_at, status, lead_key, notify',
        'hits' => 'bucket, at',
      ];
      // This schema has no foreign keys or AUTOINCREMENT. Unknown schema objects are rejected.
      foreach ($columns as $table => $cols) {
        $db->exec('DELETE FROM main.' . $table);
        $db->exec("INSERT INTO main.$table ($cols) SELECT $cols FROM restore_src.$table");
      }
      foreach ($columns as $table => $cols) {
        // Multiset comparison includes duplicate hits, not merely row counts or distinct values.
        foreach ([['main', 'restore_src'], ['restore_src', 'main']] as [$from, $to]) {
          $different = $db->query("SELECT 1 FROM (SELECT $cols, COUNT(*) FROM $from.$table GROUP BY $cols EXCEPT SELECT $cols, COUNT(*) FROM $to.$table GROUP BY $cols) LIMIT 1")->fetchColumn();
          if ($different !== false) throw new RuntimeException('Restored SQLite data does not match snapshot.');
        }
      }
      wb_sqlite_validate($db, $expected);
      $db->exec('COMMIT');
      $begun = false;
      return $safety;
    } catch (Throwable $e) {
      if ($begun) {
        // SQLite may already have rolled back on SQLITE_FULL/IOERR.
        try { $db->exec('ROLLBACK'); } catch (Throwable $rollbackError) { error_log('SQLite restore rollback: ' . $rollbackError->getMessage()); }
      }
      if ($e instanceof PDOException) throw wb_sqlite_failure($e, 'restore');
      throw $e;
    } finally {
      try {
        if ($attached) $db->exec('DETACH DATABASE restore_src');
      } catch (Throwable $cleanupError) {
        $cleanupFailed = true;
        error_log('SQLite restore detach: ' . $cleanupError->getMessage());
        // Never reuse a connection that might still have the staged backup attached.
        unset($this->db);
        try {
          $replacement = wb_sqlite_connection($this->path);
          $replacement->exec('PRAGMA foreign_keys=ON');
          $this->db = $replacement;
        } catch (Throwable $reopenError) {
          error_log('SQLite restore reconnect: ' . $reopenError->getMessage());
        }
      }
      try {
        if (isset($this->db)) $this->db->exec('PRAGMA busy_timeout=' . $timeout);
      } catch (Throwable $cleanupError) {
        $cleanupFailed = true;
        error_log('SQLite restore timeout reset: ' . $cleanupError->getMessage());
      }
    }
  }
  public function file(): string { return $this->path; }
  public function get(string $key): ?string { $s = $this->db->prepare('SELECT v FROM kv WHERE k = ?'); $s->execute([$key]); $r = $s->fetchColumn(); return $r === false ? null : (string)$r; }
  public function set(string $key, ?string $value): void {
    if ($value === null) { $this->db->prepare('DELETE FROM kv WHERE k = ?')->execute([$key]); return; }
    $this->db->prepare('INSERT INTO kv (k, v) VALUES (?, ?) ON CONFLICT(k) DO UPDATE SET v = excluded.v')->execute([$key, $value]);
  }
  public function overrides(): array { return $this->db->query("SELECT k, v FROM kv")->fetchAll(PDO::FETCH_KEY_PAIR) ?: []; }
  public function items(string $collection): array {
    $s = $this->db->prepare('SELECT * FROM items WHERE collection = ? ORDER BY published_at DESC, id');
    $s->execute([$collection]);
    return array_map(fn($r) => ['id' => $r['id'], 'slug' => $r['slug'], 'data' => json_decode($r['data'], true) ?: [], 'publishedAt' => $r['published_at'], 'draft' => (bool)$r['draft']], $s->fetchAll());
  }
  public function saveItem(array $it): void {
    $this->db->prepare('INSERT INTO items (id, collection, slug, data, published_at, draft) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(collection, id) DO UPDATE SET slug = excluded.slug, data = excluded.data, published_at = excluded.published_at, draft = excluded.draft')
      ->execute([$it['id'], $it['collection'], $it['slug'], json_encode($it['data'], JSON_UNESCAPED_UNICODE), $it['publishedAt'] ?? null, !empty($it['draft']) ? 1 : 0]);
  }
  public function deleteItem(string $collection, string $id): void { $this->db->prepare('DELETE FROM items WHERE collection = ? AND id = ?')->execute([$collection, $id]); }
  public function addLead(string $form, array $data, string $key = ''): string {
    $id = bin2hex(random_bytes(8));
    $this->db->prepare('INSERT INTO leads (id, form, data, created_at, lead_key) VALUES (?, ?, ?, ?, ?)')->execute([$id, $form, json_encode($data, JSON_UNESCAPED_UNICODE), gmdate('c'), $key === '' ? null : $key]);
    return $id;
  }
  public function leadByKey(string $form, string $key, int $seconds): bool {
    $s = $this->db->prepare('SELECT 1 FROM leads WHERE form = ? AND lead_key = ? AND created_at >= ? LIMIT 1');
    $s->execute([$form, $key, gmdate('c', time() - $seconds)]);
    return $s->fetchColumn() !== false;
  }
  public function setLeadNotify(string $id, array $notify): void { $this->db->prepare('UPDATE leads SET notify = ? WHERE id = ?')->execute([json_encode($notify), $id]); }
  public function leads(): array { return array_map(fn($r) => ['id' => $r['id'], 'form' => $r['form'], 'data' => json_decode($r['data'], true) ?: [], 'createdAt' => $r['created_at'], 'status' => $r['status'] ?? 'new', 'key' => (string)($r['lead_key'] ?? ''), 'notify' => json_decode((string)($r['notify'] ?? ''), true) ?: null], $this->db->query('SELECT * FROM leads ORDER BY created_at DESC')->fetchAll()); }
  public function deleteLead(string $id): void { $this->db->prepare('DELETE FROM leads WHERE id = ?')->execute([$id]); }
  public function setLeadStatus(string $id, string $status): void { $this->db->prepare('UPDATE leads SET status = ? WHERE id = ?')->execute([$status, $id]); }
  public function hit(string $bucket, int $windowSec, int $max): bool {
    $now = time();
    $this->db->prepare('DELETE FROM hits WHERE at < ?')->execute([$now - 86400]);
    $s = $this->db->prepare('SELECT COUNT(*) FROM hits WHERE bucket = ? AND at >= ?');
    $s->execute([$bucket, $now - $windowSec]);
    if ((int)$s->fetchColumn() >= $max) return false;
    $this->db->prepare('INSERT INTO hits (bucket, at) VALUES (?, ?)')->execute([$bucket, $now]);
    return true;
  }
}

final class WbJsonStore implements WbStore {
  public function __construct(private string $path) {}
  public function file(): string { return $this->path; }
  private function decode(string $raw): array {
    $data = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);
    if (!is_array($data)) throw new RuntimeException('Invalid JSON store');
    $data += ['kv' => [], 'items' => [], 'leads' => [], 'hits' => []];
    foreach (['kv', 'items', 'leads', 'hits'] as $key) {
      if (!is_array($data[$key])) throw new RuntimeException('Invalid JSON store section');
    }
    return $data;
  }
  private function read(): array {
    clearstatcache(true, $this->path);
    if (!is_file($this->path)) return $this->decode('{}');
    $raw = file_get_contents($this->path);
    if ($raw === false) throw new RuntimeException('Could not read JSON store');
    return $this->decode($raw);
  }
  private function change(callable $operation) {
    // The sidecar inode is stable while successful writes replace the data inode.
    $lock = fopen($this->path . '.lock', 'c');
    if ($lock === false) throw new RuntimeException('Could not open JSON store lock');
    $tmp = false;
    try {
      if (!flock($lock, LOCK_EX)) throw new RuntimeException('Could not lock JSON store');
      $data = $this->read();
      $result = $operation($data);
      $json = json_encode($data, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
      $tmp = tempnam(dirname($this->path), '.store-');
      if ($tmp === false || file_put_contents($tmp, $json) !== strlen($json) || !rename($tmp, $this->path)) {
        throw new RuntimeException('Could not commit JSON store');
      }
      return $result;
    } finally {
      if ($tmp !== false && is_file($tmp)) unlink($tmp);
      fclose($lock);
    }
  }
  public function replaceFromBackup(string $path): void {
    $raw = file_get_contents($path);
    if ($raw === false) throw new RuntimeException('Could not read JSON backup');
    $snapshot = $this->decode($raw);
    $this->change(function (array &$data) use ($snapshot) { $data = $snapshot; });
  }
  public function seed(array $items): void {
    $this->change(function (array &$data) use ($items) {
      if (!empty($data['seeded'])) return;
      foreach ($items as $item) {
        $key = $item['collection'] . ':' . $item['id'];
        $data['items'][$key] ??= $item;
      }
      $data['seeded'] = true;
    });
  }
  public function get(string $key): ?string { return $this->read()['kv'][$key] ?? null; }
  public function updateKey(string $key, callable $replace): void {
    $this->change(function (array &$d) use ($key, $replace) {
      $value = $replace($d['kv'][$key] ?? null);
      if ($value === null) unset($d['kv'][$key]); else $d['kv'][$key] = $value;
    });
  }
  public function set(string $key, ?string $value): void { $this->updateKey($key, fn() => $value); }
  public function overrides(): array { return $this->read()['kv']; }
  public function items(string $collection): array {
    $list = array_values(array_filter($this->read()['items'], fn($i) => $i['collection'] === $collection));
    usort($list, fn($a, $b) => strcmp((string)($b['publishedAt'] ?? ''), (string)($a['publishedAt'] ?? '')));
    return $list;
  }
  public function saveItem(array $it): void {
    $this->change(function (array &$d) use ($it) { $d['items'][$it['collection'] . ':' . $it['id']] = $it; });
  }
  public function deleteItem(string $collection, string $id): void {
    $this->change(function (array &$d) use ($collection, $id) { unset($d['items'][$collection . ':' . $id]); });
  }
  public function addLead(string $form, array $data, string $key = ''): string {
    $id = bin2hex(random_bytes(8));
    $this->change(function (array &$d) use ($form, $data, $key, $id) {
      array_unshift($d['leads'], ['id' => $id, 'form' => $form, 'data' => $data, 'createdAt' => gmdate('c'), 'status' => 'new', 'key' => $key, 'notify' => null]);
    });
    return $id;
  }
  public function leadByKey(string $form, string $key, int $seconds): bool {
    $since = gmdate('c', time() - $seconds);
    foreach ($this->read()['leads'] as $lead) if (($lead['key'] ?? '') === $key && $lead['form'] === $form && $lead['createdAt'] >= $since) return true;
    return false;
  }
  public function setLeadNotify(string $id, array $notify): void {
    $this->change(function (array &$d) use ($id, $notify) {
      foreach ($d['leads'] as &$lead) if ($lead['id'] === $id) $lead['notify'] = $notify;
    });
  }
  public function setLeadStatus(string $id, string $status): void {
    $this->change(function (array &$d) use ($id, $status) {
      foreach ($d['leads'] as &$lead) if ($lead['id'] === $id) $lead['status'] = $status;
    });
  }
  public function leads(): array { return $this->read()['leads']; }
  public function deleteLead(string $id): void {
    $this->change(function (array &$d) use ($id) {
      $d['leads'] = array_values(array_filter($d['leads'], fn($lead) => $lead['id'] !== $id));
    });
  }
  public function hit(string $bucket, int $windowSec, int $max): bool {
    return $this->change(function (array &$d) use ($bucket, $windowSec, $max) {
      $now = time();
      $d['hits'] = array_values(array_filter($d['hits'], fn($h) => $h['at'] >= $now - 86400));
      $count = count(array_filter($d['hits'], fn($h) => $h['bucket'] === $bucket && $h['at'] >= $now - $windowSec));
      if ($count >= $max) return false;
      $d['hits'][] = ['bucket' => $bucket, 'at' => $now];
      return true;
    });
  }
}

function wb_store(): WbStore {
  static $store = null;
  if ($store) return $store;
  if (!is_dir(WB_DATA . '/backups')) @mkdir(WB_DATA . '/backups', 0750, true);
  $fresh = false;
  $sqlite = is_file(WB_DATA . '/site.sqlite');
  $json = is_file(WB_DATA . '/store.json');
  if ($sqlite && $json) throw new RuntimeException('Both storage backends exist');
  if ($sqlite && !extension_loaded('pdo_sqlite')) throw new RuntimeException('Existing SQLite installation requires PDO SQLite');
  if (!$json && extension_loaded('pdo_sqlite')) {
    $fresh = !$sqlite;
    $store = new WbSqliteStore(WB_DATA . '/site.sqlite');
  } else {
    $fresh = !$json;
    $store = new WbJsonStore(WB_DATA . '/store.json');
  }
  if ($fresh) { wb_seed($store); $store->set('sys.catalogue.version', wb_catalogue_version()); }
  return $store;
}

/** First run: copy collection items from the export into the store. */
function wb_seed(WbStore $s): void {
  $items = [];
  foreach ((wb_json('collections.json') ?? []) as $c) {
    foreach ($c['items'] as $it) $items[] = ['id' => $it['id'], 'collection' => $c['id'], 'slug' => $it['slug'], 'data' => $it['data'], 'publishedAt' => $it['publishedAt'] ?? null, 'draft' => $it['draft'] ?? false];
  }
  if ($s instanceof WbJsonStore) $s->seed($items);
  else foreach ($items as $item) $s->saveItem($item);
}

// ------------------------------------------------------------------ catalogue version (lead contract v1, step 6)
// A re-export with data/ kept does not replace collections or /admin text edits. The export's catalogue
// (collections, page texts, page list) has a version; /admin offers to apply a newer one.

/** Version of the catalogue shipped by this build. */
function wb_catalogue_version(): string {
  $h = '';
  foreach (['collections.json', 'texts.json', 'pages.json'] as $f) { $p = WB_DATA . '/' . $f; $h .= is_file($p) ? sha1_file($p) : '-'; }
  return substr(sha1($h), 0, 16);
}

/** True when the store holds another (or an unknown, pre-versioning) catalogue than this build. */
function wb_catalogue_outdated(): bool {
  return wb_store()->get('sys.catalogue.version') !== wb_catalogue_version();
}

/**
 * Apply the build's catalogue: automatic backup first, then collection items from the export replace the
 * stored ones and /admin text and SEO edits (t.*) are removed. Leads, users, integrations and other settings stay.
 * Returns the backup name.
 */
function wb_catalogue_apply(): string {
  $backup = wb_backup('before-catalogue');
  $s = wb_store();
  foreach ((wb_json('collections.json') ?? []) as $c) {
    foreach ($s->items($c['id']) as $it) $s->deleteItem($c['id'], $it['id']);
    foreach ($c['items'] as $it) $s->saveItem(['id' => $it['id'], 'collection' => $c['id'], 'slug' => $it['slug'], 'data' => $it['data'], 'publishedAt' => $it['publishedAt'] ?? null, 'draft' => $it['draft'] ?? false]);
  }
  foreach (array_keys($s->overrides()) as $k) if (str_starts_with((string)$k, 't.')) $s->set((string)$k, null);
  $s->set('sys.catalogue.version', wb_catalogue_version());
  return $backup;
}

// ------------------------------------------------------------------ backups (auto-backup + rollback)

/**
 * True when this SQLite build is known to have the fix for the WAL-reset race, which can corrupt a database in WAL mode
 * (3.7.0–3.51.2; fixed in 3.51.3, 3.53.0 and the 3.44.6 / 3.50.7 releases; 3.52.0 was withdrawn). A distribution may have
 * patched an older version: that cannot be seen from here, so such a build counts as not fixed.
 */
function wb_sqlite_wal_safe(string $version): bool {
  if ($version === '3.52.0') return false;
  return version_compare($version, '3.51.3', '>=') || in_array($version, ['3.44.6', '3.50.7'], true);
}

/** WAL on a fixed SQLite, the rollback journal otherwise. A database left in WAL by an earlier build is converted in place. */
function wb_sqlite_journal(PDO $db): void {
  $safe = wb_sqlite_wal_safe((string)$db->query('SELECT sqlite_version()')->fetchColumn());
  $mode = strtolower((string)$db->query('PRAGMA journal_mode')->fetchColumn());
  if ($mode === 'memory' || ($mode === 'wal') === $safe) return;
  $timeout = (int)$db->query('PRAGMA busy_timeout')->fetchColumn();
  try {
    $db->exec('PRAGMA busy_timeout=250');
    $db->query('PRAGMA journal_mode=' . ($safe ? 'WAL' : 'DELETE'))->fetchColumn();
  } catch (PDOException $e) {
    // Another request has the database open: nothing is changed or lost, the next request tries again.
  } finally {
    $db->exec('PRAGMA busy_timeout=' . $timeout);
  }
}

function wb_sqlite_diagnostics(PDO $db): array {
  $version = (string)$db->query('SELECT sqlite_version()')->fetchColumn();
  $sourceId = (string)$db->query('SELECT sqlite_source_id()')->fetchColumn();
  $journal = strtolower((string)$db->query('PRAGMA journal_mode')->fetchColumn());
  $warning = '';
  if (!wb_sqlite_wal_safe($version)) {
    $warning = $journal === 'wal'
      ? 'This SQLite version may have the WAL-reset bug and the database is still in WAL mode because it was in use. The site switches it to the rollback journal on a later request.'
      : 'This SQLite version may have the WAL-reset bug, so the site uses the rollback journal instead of WAL. SQLite 3.51.3 or 3.53.0+ turns WAL back on.';
  }
  return ['version' => $version, 'sourceId' => $sourceId, 'journal' => $journal, 'warning' => $warning];
}

function wb_sqlite_connection(string $file, bool $readOnly = false): PDO {
  // Use driver flags, not a URI assembled from a filesystem path. Never create a missing live database.
  $flag = defined('Pdo\\Sqlite::ATTR_OPEN_FLAGS') ? constant('Pdo\\Sqlite::ATTR_OPEN_FLAGS') : PDO::SQLITE_ATTR_OPEN_FLAGS;
  $mode = $readOnly ? 'OPEN_READONLY' : 'OPEN_READWRITE';
  $value = defined('Pdo\\Sqlite::' . $mode) ? constant('Pdo\\Sqlite::' . $mode) : constant('PDO::SQLITE_' . $mode);
  $db = new PDO('sqlite:' . $file, null, null, [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, $flag => $value]);
  $db->exec('PRAGMA busy_timeout=2000');
  return $db;
}
function wb_sqlite_require_vacuum(PDO $db): void {
  if (version_compare((string)$db->query('SELECT sqlite_version()')->fetchColumn(), '3.27.0', '<')) {
    throw new RuntimeException('Safe SQLite backups require SQLite 3.27.0 or newer.');
  }
}
function wb_sqlite_quote(PDO $db, string $path): string {
  $quoted = $db->quote($path);
  if ($quoted === false || str_contains($path, "\0")) throw new RuntimeException('Could not quote SQLite backup path.');
  return $quoted;
}
function wb_sqlite_schema(PDO $db, string $name = 'main'): array {
  // Only fixed internal aliases are used, never user input.
  if (!in_array($name, ['main', 'restore_src'], true)) throw new RuntimeException('Invalid schema alias.');
  return [
    'version' => (int)$db->query("PRAGMA $name.user_version")->fetchColumn(),
    'application' => (int)$db->query("PRAGMA $name.application_id")->fetchColumn(),
    'objects' => $db->query("SELECT type, name, tbl_name, sql FROM $name.sqlite_master ORDER BY type, name")->fetchAll(PDO::FETCH_ASSOC),
  ];
}
function wb_sqlite_validate(PDO $db, array $expected, string $name = 'main'): void {
  if (wb_sqlite_schema($db, $name) !== $expected) throw new RuntimeException('Incompatible SQLite backup schema.');
  if ($db->query("PRAGMA $name.integrity_check")->fetchAll(PDO::FETCH_COLUMN) !== ['ok']) throw new RuntimeException('SQLite integrity check failed.');
  if ($db->query("PRAGMA $name.foreign_key_check")->fetchAll() !== []) throw new RuntimeException('SQLite foreign key check failed.');
}
function wb_sqlite_failure(PDOException $e, string $operation): RuntimeException {
  $code = ((int)($e->errorInfo[1] ?? 0)) & 255;
  if ($code === 5 || $code === 6) return new RuntimeException('SQLite is busy or locked; retry the ' . $operation . '.', 0, $e);
  return new RuntimeException('SQLite ' . $operation . ' failed; check storage space, permissions and backup integrity.', 0, $e);
}

function wb_backup_temp(): string {
  $dir = WB_DATA . '/backups';
  $tmp = @tempnam($dir, '.wb-');
  if ($tmp === false || realpath(dirname($tmp)) !== realpath($dir)) {
    if ($tmp !== false) @unlink($tmp);
    throw new RuntimeException('Could not create temporary backup file.');
  }
  return $tmp;
}

/** Serializes backup publication, rotation and restore; the SQLite transaction locks database writers. */
function wb_with_backup_lock(callable $operation) {
  $lock = @fopen(WB_DATA . '/backups/.lock', 'c');
  if ($lock === false) throw new RuntimeException('Could not open backup lock.');
  try {
    if (!flock($lock, LOCK_EX | LOCK_NB)) throw new RuntimeException('Another backup or restore is in progress; retry.');
    return $operation();
  } finally {
    fclose($lock);
  }
}

/** Call with the backup lock held. Publish a complete snapshot but do not rotate yet. */
function wb_create_backup(WbStore $store, string $label): string {
  $name = gmdate('Ymd-His') . '-' . preg_replace('/[^a-z0-9-]/', '', strtolower($label)) . '-' . bin2hex(random_bytes(3)) . '.bak';
  $target = WB_DATA . '/backups/' . $name;
  $tmp = wb_backup_temp();
  try {
    if ($store instanceof WbSqliteStore) {
      $store->backupTo($tmp);
    } else {
      if (!@copy($store->file(), $tmp)) throw new RuntimeException('Could not copy JSON store.');
      // Reading validates the same format used by the JSON store.
      (new WbJsonStore($tmp))->overrides();
    }
    if ($store instanceof WbSqliteStore && is_file($tmp . '-wal')) throw new RuntimeException('Backup is not self-contained.');
    if (is_file($target) || !@rename($tmp, $target)) throw new RuntimeException('Could not publish backup.');
    return $name;
  } catch (PDOException $e) {
    throw wb_sqlite_failure($e, 'backup');
  } finally {
    foreach (['', '-wal', '-shm', '-journal'] as $suffix) if (is_file($tmp . $suffix)) @unlink($tmp . $suffix);
  }
}

/** Keep the just-written copies even when their timestamps coincide with other backups. */
function wb_rotate_backups(array $protected): void {
  $keep = max(count($protected), (int)wb_config('backupsKeep', 20), 1);
  $all = array_values(array_diff(wb_backups(), $protected));
  foreach (array_slice($all, $keep - count($protected)) as $old) @unlink(WB_DATA . '/backups/' . $old);
}

function wb_backup(string $label = 'auto'): string {
  $store = wb_store();
  return wb_with_backup_lock(function () use ($store, $label) {
    $name = wb_create_backup($store, $label);
    wb_rotate_backups([$name]);
    return $name;
  });
}

function wb_backups(): array {
  $files = array_map('basename', glob(WB_DATA . '/backups/*.bak') ?: []);
  rsort($files);
  return $files;
}

function wb_restore(string $name, ?bool &$cleanupFailed = null): bool {
  $cleanupFailed = false;
  if (!preg_match('/^[\w.-]+\.bak$/', $name)) return false;
  $store = wb_store();
  return wb_with_backup_lock(function () use ($store, $name, &$cleanupFailed) {
    $source = WB_DATA . '/backups/' . $name;
    if (!is_file($source)) return false;
    $tmp = wb_backup_temp();
    try {
      if ($store instanceof WbSqliteStore && is_file($source . '-wal')) throw new RuntimeException('Restore requires a self-contained SQLite backup.');
      if (!@copy($source, $tmp)) throw new RuntimeException('Could not stage backup for restore.');
      if ($store instanceof WbSqliteStore) {
        $safety = $store->restoreFromBackup($tmp, $cleanupFailed);
      } else {
        (new WbJsonStore($tmp))->overrides();
        $safety = wb_create_backup($store, 'before-restore');
        $store->replaceFromBackup($tmp);
      }
      // No previous backup is removed unless the restore has committed.
      wb_rotate_backups([$safety, $name]);
      return true;
    } catch (PDOException $e) {
      throw wb_sqlite_failure($e, 'restore');
    } finally {
      foreach (['', '-wal', '-shm', '-journal'] as $suffix) if (is_file($tmp . $suffix)) @unlink($tmp . $suffix);
    }
  });
}

// ------------------------------------------------------------------ rendering helpers used by pages

/** Editable text: admin override or the exported default (escaped). */
function wb_t(string $key, string $default): string {
  return wb_e(wb_t_raw($key, $default));
}

function wb_t_raw(string $key, string $default): string {
  static $o = null;
  if ($o === null) { try { $o = wb_store()->overrides(); } catch (Throwable $e) { $o = []; } }
  $v = $o['t.' . $key] ?? null;
  return ($v === null || $v === '') ? $default : $v;
}

/** SEO override for a page title/description. */
function wb_seo(string $key, string $default): string { return wb_t_raw('seo.' . $key, $default); }

/** Plain text → escaped paragraphs (blank line = new paragraph). */
function wb_paras(string $text): string {
  $out = '';
  foreach (preg_split('/\n{2,}/', trim($text)) ?: [] as $p) $out .= '<p>' . nl2br(wb_e($p), false) . '</p>';
  return $out;
}

function wb_locale(): string { return defined('WB_LOCALE') ? WB_LOCALE : (string)wb_config('defaultLocale'); }

function wb_l($v, ?string $locale = null) {
  $locale = $locale ?? wb_locale();
  if (is_array($v) && !isset($v['src'])) return $v[$locale] ?? $v[wb_config('defaultLocale')] ?? (count($v) ? reset($v) : '');
  return $v;
}

function wb_item_url(string $collection, string $slug, ?string $locale = null): string {
  $locale = $locale ?? wb_locale();
  $prefix = $locale === wb_config('defaultLocale') ? '' : '/' . $locale;
  return $prefix . '/' . $collection . '/' . rawurlencode($slug) . '/';
}

/** Internal page link for this locale with the trailing slash; a ?query and #anchor are kept. */
function wb_href(string $href): string {
  if ($href === '' || $href[0] !== '/' || str_starts_with($href, '//')) return $href;
  $hash = ''; $query = '';
  if (($i = strpos($href, '#')) !== false) { $hash = substr($href, $i); $href = substr($href, 0, $i); }
  if (($i = strpos($href, '?')) !== false) { $query = substr($href, $i); $href = substr($href, 0, $i); }
  $path = trim($href, '/');
  $locale = wb_locale();
  $prefix = $locale === wb_config('defaultLocale') ? '' : '/' . $locale;
  return ($path === '' ? ($prefix === '' ? '/' : $prefix . '/') : $prefix . '/' . $path . '/') . $query . $hash;
}

/** Published items of a collection, localised, for listing loops. */
function wb_items(string $collection, int $limit = 0): array {
  $out = [];
  foreach (wb_store()->items($collection) as $it) {
    if (!empty($it['draft'])) continue;
    $row = ['_url' => wb_item_url($collection, $it['slug']), 'slug' => $it['slug'], 'publishedAt' => substr((string)($it['publishedAt'] ?? ''), 0, 10)];
    foreach ($it['data'] as $k => $v) {
      if (is_array($v) && isset($v['src'])) $row[$k] = ['src' => $v['src'], 'alt' => wb_l($v['alt'] ?? '') ?: '', 'width' => $v['width'] ?? 1600, 'height' => $v['height'] ?? 1000];
      elseif (is_array($v) && isset($v['href'])) $row[$k] = ['label' => (string)wb_l($v['label'] ?? ''), 'href' => wb_href((string)$v['href'])];
      else $row[$k] = is_array($v) ? wb_l($v) : (string)$v;
    }
    $out[] = $row;
    if ($limit > 0 && count($out) >= $limit) break;
  }
  return $out;
}

function wb_item(string $collection, string $slug): ?array {
  foreach (wb_items($collection) as $it) if ($it['slug'] === $slug) return $it;
  return null;
}

// ------------------------------------------------------------------ users, roles, audit log (stored as JSON in kv)

const WB_ROLES = ['admin', 'editor'];

function wb_kv_json(string $key, $default) { $v = wb_store()->get($key); $d = $v === null ? null : json_decode($v, true); return $d ?? $default; }
function wb_kv_set_json(string $key, $value): void { wb_store()->set($key, json_encode($value, JSON_UNESCAPED_UNICODE)); }

function wb_users(): array { return wb_kv_json('sys.users', []); }
function wb_save_users(array $users): void { wb_kv_set_json('sys.users', array_values($users)); }
function wb_find_user(string $login): ?array { foreach (wb_users() as $u) if (hash_equals($u['login'], $login)) return $u; return null; }

function wb_log(string $user, string $action, string $detail = ''): void {
  $add = function (?string $raw) use ($user, $action, $detail): string {
    $log = $raw === null ? [] : (json_decode($raw, true) ?: []);
    array_unshift($log, ['at' => gmdate('c'), 'user' => $user, 'action' => $action, 'detail' => mb_substr($detail, 0, 300)]);
    return json_encode(array_slice($log,0,500), JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE);
  };
  $store = wb_store();
  if ($store instanceof WbJsonStore) $store->updateKey('sys.log', $add);
  else $store->set('sys.log', $add($store->get('sys.log')));
}

// ------------------------------------------------------------------ integrations & analytics

/** Exported defaults (build-config.php) overridden in /admin → Integrations. */
function wb_integrations(): array {
  $saved = wb_kv_json('sys.integrations', []);
  return array_merge(['gaId' => (string)wb_config('gaId', ''), 'gtmId' => (string)wb_config('gtmId', ''), 'webhookUrl' => (string)wb_config('webhookUrl', ''), 'telegramToken' => '', 'telegramChat' => ''], is_array($saved) ? $saved : []);
}

function wb_analytics_head(): string {
  $i = wb_integrations();
  $out = '';
  if (preg_match('/^GTM-[A-Z0-9]{4,}$/', $i['gtmId'])) {
    $id = $i['gtmId'];
    $out .= "<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','$id');</script>\n";
  }
  if (preg_match('/^G-[A-Z0-9]{4,}$/', $i['gaId'])) {
    $id = $i['gaId'];
    $out .= "<script async src=\"https://www.googletagmanager.com/gtag/js?id=$id\"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','$id',{anonymize_ip:true});</script>\n";
  }
  return $out;
}

function wb_analytics_body(): string {
  $id = wb_integrations()['gtmId'];
  return preg_match('/^GTM-[A-Z0-9]{4,}$/', $id) ? '<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=' . $id . '" height="0" width="0" style="display:none;visibility:hidden" title="GTM"></iframe></noscript>' : '';
}

/** True only when $ip is a public routable IPv4 or IPv6 address (blocks private, loopback, link-local, CGNAT, multicast, reserved). */
function wb_is_public_ip(string $ip): bool {
  $ip = trim($ip, " \t\n\r\0\x0B[]");
  if (($pos = strpos($ip, '%')) !== false) $ip = substr($ip, 0, $pos);
  if (filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_NO_PRIV_RANGE | FILTER_FLAG_NO_RES_RANGE) === false) return false;
  $bin = @inet_pton($ip);
  if ($bin === false) return false;
  if (strlen($bin) === 4) {
    $a = ord($bin[0]); $b = ord($bin[1]); $c = ord($bin[2]);
    if ($a === 0 || $a === 10 || $a === 127 || $a >= 224) return false;
    if ($a === 100 && $b >= 64 && $b <= 127) return false; // CGNAT 100.64.0.0/10
    if ($a === 169 && $b === 254) return false; // link-local / metadata
    if ($a === 172 && $b >= 16 && $b <= 31) return false;
    if ($a === 192 && ($b === 168 || ($b === 0 && ($c === 0 || $c === 2)))) return false;
    if ($a === 198 && ($b === 18 || $b === 19 || ($b === 51 && $c === 100))) return false;
    if ($a === 203 && $b === 0 && $c === 113) return false;
    return true;
  }
  if (strlen($bin) === 16) {
    // IPv4-mapped IPv6 ::ffff:0:0/96
    if (substr($bin, 0, 12) === "\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\xff\xff") {
      $v4 = @inet_ntop(substr($bin, 12, 4));
      return $v4 !== false && wb_is_public_ip($v4);
    }
    $b0 = ord($bin[0]); $b1 = ord($bin[1]);
    if ($bin === str_repeat("\x00", 16) || $bin === str_repeat("\x00", 15) . "\x01") return false; // :: and ::1
    if (($b0 & 0xfe) === 0xfc) return false; // fc00::/7 ULA
    if ($b0 === 0xfe && ($b1 & 0xc0) === 0x80) return false; // fe80::/10 link-local
    if ($b0 === 0xfe && ($b1 & 0xc0) === 0xc0) return false; // fec0::/10 site-local
    if ($b0 === 0xff) return false; // ff00::/8 multicast
    if ($b0 === 0x01 && $b1 === 0x00 && substr($bin, 2, 6) === "\x00\x00\x00\x00\x00\x00") return false; // 100::/64
    if ($b0 === 0x20 && $b1 === 0x01 && ord($bin[2]) === 0x0d && ord($bin[3]) === 0xb8) return false; // 2001:db8::/32
    if (substr($bin, 0, 12) === "\x00\x64\xff\x9b\x00\x00\x00\x00\x00\x00\x00\x00") return false; // 64:ff9b::/96 NAT64
    return true;
  }
  return false;
}

/** Verifies a webhook URL is HTTPS, non-local, and resolves exclusively to public IP addresses. */
function wb_is_safe_webhook_url(string $url): bool {
  $p = parse_url($url);
  if (!is_array($p) || ($p['scheme'] ?? '') !== 'https' || empty($p['host']) || isset($p['user']) || isset($p['pass'])) return false;
  $host = rtrim(strtolower((string)$p['host']), '.');
  if ($host === '' || $host === 'localhost' || str_ends_with($host, '.localhost') || str_ends_with($host, '.local') || str_ends_with($host, '.internal')) return false;
  $bare = trim($host, '[]');
  if (filter_var($bare, FILTER_VALIDATE_IP) !== false) return wb_is_public_ip($bare);
  $ips = [];
  if (function_exists('dns_get_record')) {
    $a = @dns_get_record($bare, DNS_A);
    if (is_array($a)) foreach ($a as $rec) if (!empty($rec['ip'])) $ips[] = $rec['ip'];
    $aaaa = @dns_get_record($bare, DNS_AAAA);
    if (is_array($aaaa)) foreach ($aaaa as $rec) if (!empty($rec['ipv6'])) $ips[] = $rec['ipv6'];
  }
  if (!$ips) {
    $v4 = @gethostbynamel($bare);
    if (is_array($v4)) $ips = $v4;
  }
  if (!$ips) return false;
  foreach ($ips as $ip) if (!wb_is_public_ip($ip)) return false;
  return true;
}

/** Forward a lead to Telegram and/or a webhook. Failures never block the visitor. Returns 'ok' | 'failed' | 'off' per channel.
 *  $channels limits the attempt (a retry sends only what failed); $createdAt keeps the lead's own time on a retry. */
function wb_forward_lead(string $form, array $data, array $channels = ['telegram', 'webhook'], string $createdAt = ''): array {
  $i = wb_integrations();
  $res = ['telegram' => 'off', 'webhook' => 'off'];
  $data = array_filter($data, fn($k) => !str_starts_with((string)$k, '_'), ARRAY_FILTER_USE_KEY);
  $text = '📩 ' . wb_config('name') . ' — ' . $form . "\n" . implode("\n", array_map(fn($k, $v) => $k . ': ' . $v, array_keys($data), $data));
  $post = function (string $url, string $body, string $type): bool {
    $ctx = stream_context_create(['http' => [
      'method' => 'POST',
      'header' => "Content-Type: $type\r\n",
      'content' => $body,
      'timeout' => 5,
      'follow_location' => 0,
      'max_redirects' => 0,
      'ignore_errors' => true,
    ]]);
    $http_response_header = [];
    $r = @file_get_contents($url, false, $ctx);
    if ($r === false || empty($http_response_header[0])) return false;
    return (bool)preg_match('#^HTTP/\S+\s+2\d\d\b#', $http_response_header[0]);
  };
  if ($i['telegramToken'] !== '' || $i['telegramChat'] !== '') $res['telegram'] = 'failed';
  if (in_array('telegram', $channels, true) && $i['telegramToken'] !== '' && $i['telegramChat'] !== '' && preg_match('/^\d+:[\w-]{20,}$/', $i['telegramToken'])) {
    $res['telegram'] = $post('https://api.telegram.org/bot' . $i['telegramToken'] . '/sendMessage', http_build_query(['chat_id' => $i['telegramChat'], 'text' => mb_substr($text, 0, 4000)]), 'application/x-www-form-urlencoded') ? 'ok' : 'failed';
  }
  if ($i['webhookUrl'] !== '') $res['webhook'] = 'failed';
  if (in_array('webhook', $channels, true) && preg_match('~^https://\S+$~', $i['webhookUrl']) && wb_is_safe_webhook_url($i['webhookUrl'])) {
    $res['webhook'] = $post($i['webhookUrl'], json_encode(['site' => wb_config('name'), 'form' => $form, 'data' => $data, 'createdAt' => $createdAt !== '' ? $createdAt : gmdate('c')], JSON_UNESCAPED_UNICODE), 'application/json') ? 'ok' : 'failed';
  }
  return array_intersect_key($res, array_flip($channels));
}

/** Notify the owner about a stored lead: e-mail (form notifyEmail) + Telegram/webhook. Returns the status per channel. */
function wb_notify_lead(array $form, array $data, array $channels = ['email', 'telegram', 'webhook'], string $createdAt = ''): array {
  $email = 'off';
  $to = (string)($form['notifyEmail'] ?? '');
  if ($to !== '' && in_array('email', $channels, true)) {
    $email = 'failed';
    if (filter_var($to, FILTER_VALIDATE_EMAIL) && function_exists('mail')) {
      $labels = wb_form_labels($form);
      $lines = [];
      foreach ($data as $k => $v) if (!str_starts_with((string)$k, '_')) $lines[] = ($labels[$k] ?? $k) . ': ' . str_replace(["\r", "\n"], ' ', (string)$v);
      $host = preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
      // mail() returning true means the message was handed to the mail server, not that it was read.
      if (mail($to, '=?UTF-8?B?' . base64_encode('New request: ' . wb_config('name')) . '?=', implode("\n", $lines), 'From: noreply@' . $host . "\r\nContent-Type: text/plain; charset=UTF-8")) $email = 'ok';
    }
  }
  $out = in_array('email', $channels, true) ? ['email' => $email] : [];
  return $out + wb_forward_lead((string)$form['id'], $data, array_values(array_intersect(['telegram', 'webhook'], $channels)), $createdAt);
}

/** Retry the owner notification of a stored lead: only the channels that failed are sent again; delivered ones stay as
 *  they are, so nobody gets a message twice. Returns the new status per channel (null: nothing to retry). */
function wb_retry_lead_notify(array $lead, ?array $form): ?array {
  $prev = is_array($lead['notify'] ?? null) ? $lead['notify'] : [];
  $failed = array_keys(array_filter($prev, fn($v) => $v === 'failed'));
  if (!$failed || !$form) return null;
  try { $again = wb_notify_lead($form, $lead['data'] ?? [], $failed, (string)($lead['createdAt'] ?? '')); }
  catch (Throwable $e) { $again = array_fill_keys($failed, 'failed'); }
  return array_replace($prev, array_intersect_key($again, array_flip($failed)));
}

/** Overall notification state: '' (unknown, older leads) | 'off' | 'failed' | 'ok'. */
function wb_notify_summary(?array $notify): string {
  if (!$notify) return '';
  $set = array_filter($notify, fn($v) => $v !== 'off');
  if (!$set) return 'off';
  return in_array('failed', $set, true) ? 'failed' : 'ok';
}

/** Field labels of a form in the admin language: name => label. */
function wb_form_labels(?array $form, ?string $locale = null): array {
  $out = [];
  foreach (($form['fields'] ?? []) as $f) { $l = trim((string)wb_l($f['label'] ?? '', $locale)); if ($l !== '') $out[$f['name']] = $l; }
  return $out;
}

function wb_security_headers(): void {
  header('X-Content-Type-Options: nosniff');
  header('Referrer-Policy: strict-origin-when-cross-origin');
  header('X-Frame-Options: SAMEORIGIN');
}
