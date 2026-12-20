<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
/*
 * Update check, read-only: php inc/preflight.php /path/to/live
 * Confirms the project, storage schema and server core version, and lists files the site owner changed since the
 * last build (SHA-256 checksums in data/deployment.json). inc/apply-update.php applies the same plan.
 */
class WbUpdateError extends RuntimeException {}
function fail(string $reason): never { throw new WbUpdateError($reason); }
function jsonFile(string $path): array {
  $raw = is_file($path) ? file_get_contents($path) : false;
  if ($raw === false) fail('Missing file: ' . $path);
  $value = json_decode($raw, true);
  if (!is_array($value)) fail('Invalid JSON: ' . $path);
  return $value;
}
/** Server core version "major.minor.patch". Installations without one predate checksums and run core 1.0.0. */
function wb_core_parts(string $v): array {
  if (!preg_match('/^(\d+)\.(\d+)\.(\d+)$/D', $v, $m)) fail('Invalid server core version: ' . $v);
  return [(int)$m[1], (int)$m[2], (int)$m[3]];
}
/** Inventory paths stay inside the site: relative, no "." or ".." segments, no backslashes or control characters. */
function wb_safe_path(string $p): bool {
  return $p !== '' && $p[0] !== '/' && !str_contains($p, '\\') && !preg_match('~(^|/)\.{1,2}(/|$)|//|[\x00-\x1f\x7f]~', $p);
}
/** Server core: a changed copy is never kept beside a new core. */
function wb_is_core(string $p): bool {
  return (bool)preg_match('~^(?:inc|admin|api)/|^data/[^/]+$|(?:^|/)\.htaccess$|\.php$~', $p);
}
/** Live data and secrets: never written, compared or listed as obsolete. */
function wb_is_live_data(string $p): bool {
  return (bool)preg_match('~^data/(?:config[.]php$|site[.]sqlite(?:$|-)|store[.]json(?:$|[.-])|backups/|\.)~', $p);
}

function wb_update_plan(string $payload, string $installed): array {
  if ($installed === $payload) fail('Extract the update into a separate staging directory.');
  $new = jsonFile($payload . '/data/deployment.json');
  $oldSite = jsonFile($installed . '/data/site.json');
  if (($new['projectId'] ?? '') === '' || $new['projectId'] !== ($oldSite['id'] ?? null)) fail('The update belongs to a different project.');
  if (!is_file($installed . '/data/config.php')) fail('Missing installation config.');
  $oldPath = $installed . '/data/deployment.json';
  $old = is_file($oldPath) ? jsonFile($oldPath) : ['schema' => 1, 'files' => []];
  if (($old['schema'] ?? null) !== ($new['schema'] ?? null)) fail('Storage schema migration is required.');
  $coreOld = (string)($old['core'] ?? '1.0.0');
  $coreNew = (string)($new['core'] ?? '1.0.0');
  $o = wb_core_parts($coreOld);
  $n = wb_core_parts($coreNew);
  if ($n[0] !== $o[0]) fail("Incompatible server core: installed $coreOld, update $coreNew. Migrate the installation first.");
  if ($n < $o) fail("The update is older than the installation: server core $coreNew < $coreOld.");
  $sqlite = is_file($installed . '/data/site.sqlite');
  $json = is_file($installed . '/data/store.json');
  if ($sqlite && $json) fail('Both stores exist. Resolve the active backend before deploying.');
  if ($sqlite && !extension_loaded('pdo_sqlite')) fail('Enable PDO SQLite before deploying.');

  $inventory = $new['files'] ?? null;
  $sums = $new['sha256'] ?? null;
  if (!is_array($inventory) || !is_array($sums)) fail('The update has no file checksums. Export the update again.');
  $files = [];
  foreach ($inventory as $p) {
    if (!is_string($p) || !wb_safe_path($p)) fail('Unsafe path in the update inventory: ' . json_encode($p));
    if ($p === 'data/deployment.json' || wb_is_live_data($p)) continue;
    $want = $sums[$p] ?? null;
    if (!is_string($want) || !is_file($payload . '/' . $p) || hash_file('sha256', $payload . '/' . $p) !== $want) fail('The update is incomplete or damaged: ' . $p);
    $files[$p] = $want;
  }
  $oldSums = is_array($old['sha256'] ?? null) ? $old['sha256'] : null;
  $create = []; $replace = []; $conflicts = []; $unchanged = 0;
  foreach ($files as $p => $want) {
    $live = $installed . '/' . $p;
    if (!file_exists($live) && !is_link($live)) { $create[] = $p; continue; }
    if (is_link($live) || !is_file($live)) fail('Not a regular file on the live site: ' . $p);
    $have = hash_file('sha256', $live);
    if ($have === $want) { $unchanged++; continue; }
    // Changed by the owner: the live copy differs from what the previous build installed.
    if ($oldSums !== null && isset($oldSums[$p]) && $oldSums[$p] !== $have) $conflicts[] = $p;
    else $replace[] = $p;
  }
  // Owner changes in files this update does not ship stay as they are.
  $keptAsIs = [];
  foreach ($oldSums ?? [] as $p => $h) {
    $p = (string)$p;
    if (isset($files[$p]) || !wb_safe_path($p) || wb_is_live_data($p) || !is_file($installed . '/' . $p)) continue;
    if (hash_file('sha256', $installed . '/' . $p) !== $h) $keptAsIs[] = $p;
  }
  $obsolete = array_values(array_filter(array_diff($old['files'] ?? [], $inventory),
    fn($p): bool => is_string($p) && !wb_is_live_data($p)));
  return [
    'projectId' => $new['projectId'],
    'storage' => $sqlite ? 'sqlite' : ($json ? 'json' : 'uninitialized'),
    'core' => ['installed' => $coreOld, 'update' => $coreNew, 'compatible' => true],
    'legacyInventory' => !is_file($oldPath),
    'checksums' => $oldSums !== null,
    'modifiedByOwner' => array_values(array_unique(array_merge($conflicts, $keptAsIs))),
    'conflicts' => $conflicts,
    'coreConflicts' => array_values(array_filter($conflicts, 'wb_is_core')),
    'keptAsIs' => $keptAsIs,
    'create' => $create,
    'replace' => $replace,
    'unchanged' => $unchanged,
    'obsoleteGeneratedFiles' => $obsolete,
  ];
}

if (!defined('WB_UPDATE_LIB')) {
  try {
    if ($argc !== 2 || !($installed = realpath($argv[1])) || !is_dir($installed)) fail('Usage: php inc/preflight.php /path/to/existing-installation');
    echo json_encode(wb_update_plan(dirname(__DIR__), $installed), JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR) . PHP_EOL;
  } catch (WbUpdateError $e) {
    fwrite(STDERR, $e->getMessage() . PHP_EOL);
    exit(1);
  }
}
