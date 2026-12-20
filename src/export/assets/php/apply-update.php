<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
/*
 * Apply an update, from the extracted update directory: php inc/apply-update.php /path/to/live [option]
 *   --keep-modified       keep the owner's changed assets as they are (changed PHP and core files still stop the update)
 *   --overwrite-modified  replace the owner's changed files too (their copies go to the update backup)
 *   --accept-unverified   the live site has no checksums (exported before they existed): changes cannot be detected
 * Backs up the database and every file it replaces, writes each file atomically, checks it, and restores the
 * previous state on any error. Exit codes: 0 applied, 1 failed (restored), 2 stopped before writing.
 */
define('WB_UPDATE_LIB', true);
require __DIR__ . '/preflight.php';

function wb_out(array $report, int $code): never {
  echo json_encode($report, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE) . PHP_EOL;
  exit($code);
}
function wb_mkdirs(string $root, string $dir, array &$made): void {
  $parts = $dir === '.' ? [] : explode('/', $dir);
  $path = $root;
  foreach ($parts as $part) {
    $path .= '/' . $part;
    if (is_dir($path) && !is_link($path)) continue;
    if (file_exists($path) || is_link($path) || !@mkdir($path, 0755)) throw new RuntimeException('Could not create directory: ' . substr($path, strlen($root) + 1));
    $made[] = $path;
  }
}
/** Same-directory temporary file, checksum check, then rename: a reader sees the old file or the new one. */
function wb_put(string $from, string $to, string $sha): void {
  $tmp = $to . '.wb-update-' . bin2hex(random_bytes(4));
  try {
    if (!@copy($from, $tmp) || hash_file('sha256', $tmp) !== $sha) throw new RuntimeException('Could not write: ' . $to);
    @chmod($tmp, 0644);
    if (!@rename($tmp, $to)) throw new RuntimeException('Could not replace: ' . $to);
  } finally {
    if (is_file($tmp)) @unlink($tmp);
  }
}

$opts = array_slice($argv, 2);
$known = ['--keep-modified', '--overwrite-modified', '--accept-unverified'];
if ($argc < 2 || array_diff($opts, $known) || (in_array('--keep-modified', $opts, true) && in_array('--overwrite-modified', $opts, true))) {
  wb_out(['applied' => false, 'error' => 'Usage: php inc/apply-update.php /path/to/live [--keep-modified|--overwrite-modified] [--accept-unverified]'], 2);
}
$payload = dirname(__DIR__);
$live = realpath($argv[1]);
try {
  if ($live === false || !is_dir($live)) fail('The live site directory does not exist.');
  $plan = wb_update_plan($payload, $live);
} catch (WbUpdateError $e) {
  wb_out(['applied' => false, 'error' => $e->getMessage()], 2);
}
$stop = fn(string $why) => wb_out(['applied' => false, 'error' => $why, 'plan' => $plan], 2);
if (!$plan['checksums'] && !in_array('--accept-unverified', $opts, true)) {
  $stop('The live site has no checksums, so changes made on the server cannot be detected. Compare it with your last export, then rerun with --accept-unverified.');
}
$overwrite = in_array('--overwrite-modified', $opts, true);
$keep = $overwrite ? [] : $plan['conflicts'];
if (!$overwrite && $plan['coreConflicts']) {
  $stop('Changed on the server since the last build (PHP or core files, never kept beside a new core): ' . implode(', ', $plan['coreConflicts']) . '. Move the changes into the project and export again, or rerun with --overwrite-modified.');
}
if ($keep && !in_array('--keep-modified', $opts, true)) {
  $stop('Changed on the server since the last build: ' . implode(', ', $keep) . '. Rerun with --keep-modified to keep them or --overwrite-modified to replace them.');
}

$lock = @fopen($live . '/data/.update.lock', 'c');
if ($lock === false || !flock($lock, LOCK_EX | LOCK_NB)) $stop('Another update is running.');

$new = jsonFile($payload . '/data/deployment.json');
$write = array_values(array_diff(array_merge($plan['create'], $plan['replace'], $plan['conflicts']), $keep));
sort($write);
$write[] = 'data/deployment.json';
$new['sha256']['data/deployment.json'] = hash_file('sha256', $payload . '/data/deployment.json');
$stamp = gmdate('Ymd-His') . '-' . bin2hex(random_bytes(3));
$backup = $live . '/data/backups/update-' . $stamp;
$saved = []; $created = []; $dirs = []; $database = null;
try {
  if (!is_dir($live . '/data/backups') && !@mkdir($live . '/data/backups', 0750)) throw new RuntimeException('Could not create data/backups.');
  if (!@mkdir($backup, 0750)) throw new RuntimeException('Could not create the update backup.');
  if ($plan['storage'] !== 'uninitialized') {
    // The live site's own code makes the database backup, consistent with its store and lock.
    $code = 'define("WB_ROOT", $argv[1]); require $argv[1] . "/inc/bootstrap.php";'
      . ' if (!function_exists("wb_backup")) { fwrite(STDERR, "no wb_backup"); exit(1); } echo wb_backup("before-update");';
    $out = []; $status = 1;
    exec(escapeshellarg(PHP_BINARY) . ' -r ' . escapeshellarg($code) . ' ' . escapeshellarg($live) . ' 2>&1', $out, $status);
    $database = trim(implode("\n", $out));
    if ($status !== 0 || !preg_match('/^[\w.-]+\.bak$/D', $database) || !is_file($live . '/data/backups/' . $database)) {
      throw new RuntimeException('Database backup failed: ' . $database);
    }
  }
  foreach ($write as $p) {
    $to = $live . '/' . $p;
    if (is_file($to)) {
      $copy = $backup . '/files/' . $p;
      if (!is_dir(dirname($copy)) && !@mkdir(dirname($copy), 0750, true)) throw new RuntimeException('Could not back up: ' . $p);
      if (!@copy($to, $copy) || hash_file('sha256', $copy) !== hash_file('sha256', $to)) throw new RuntimeException('Could not back up: ' . $p);
      $saved[$p] = $copy;
    } else {
      wb_mkdirs($live, dirname($p), $dirs);
      $created[] = $p;
    }
    wb_put($payload . '/' . $p, $to, $new['sha256'][$p]);
  }
  file_put_contents($backup . '/update.json', json_encode([
    'applied' => gmdate('c'), 'database' => $database, 'replaced' => array_keys($saved), 'created' => $created,
  ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
} catch (Throwable $e) {
  $failed = [];
  foreach (array_reverse($saved, true) as $p => $copy) {
    try { wb_put($copy, $live . '/' . $p, hash_file('sha256', $copy)); } catch (Throwable) { $failed[] = $p; }
  }
  foreach ($created as $p) if (is_file($live . '/' . $p) && !@unlink($live . '/' . $p)) $failed[] = $p;
  foreach (array_reverse($dirs) as $d) @rmdir($d);
  wb_out([
    'applied' => false, 'rolledBack' => !$failed, 'error' => $e->getMessage(), 'restoreFailed' => $failed,
    'backup' => 'data/backups/update-' . $stamp, 'database' => $database,
  ], 1);
} finally {
  flock($lock, LOCK_UN);
  fclose($lock);
}
wb_out([
  'applied' => true,
  'core' => $plan['core'],
  'backup' => 'data/backups/update-' . $stamp,
  'database' => $database,
  'written' => count($write),
  'keptModified' => $keep,
  'keptAsIs' => $plan['keptAsIs'],
  'obsoleteGeneratedFiles' => $plan['obsoleteGeneratedFiles'],
  'next' => 'Reload PHP workers (PHP-FPM or Apache) to clear OPcache.',
], 0);
