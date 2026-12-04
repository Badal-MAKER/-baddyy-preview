const preflightPHP = String.raw`<?php
declare(strict_types=1);
if (PHP_SAPI !== 'cli') { http_response_code(404); exit; }
function fail(string $reason): never { fwrite(STDERR, $reason . PHP_EOL); exit(1); }
function jsonFile(string $path): array {
  $raw = is_file($path) ? file_get_contents($path) : false;
  if ($raw === false) fail('Missing file: ' . $path);
  $value = json_decode($raw, true);
  if (!is_array($value)) fail('Invalid JSON: ' . $path);
  return $value;
}
if ($argc !== 2 || !($installed = realpath($argv[1])) || !is_dir($installed)) {
  fail('Usage: php inc/preflight.php /path/to/existing-installation');
}
$payload = dirname(__DIR__);
if ($installed === $payload) fail('Extract the update into a separate staging directory.');
$new = jsonFile($payload . '/data/deployment.json');
$oldSite = jsonFile($installed . '/data/site.json');
if (($new['projectId'] ?? '') === '' || $new['projectId'] !== ($oldSite['id'] ?? null)) {
  fail('The update belongs to a different project.');
}
if (!is_file($installed . '/data/config.php')) fail('Missing installation config.');
$oldPath = $installed . '/data/deployment.json';
$old = is_file($oldPath) ? jsonFile($oldPath) : ['schema' => 1, 'files' => []];
if (($old['schema'] ?? null) !== ($new['schema'] ?? null)) fail('Storage schema migration is required.');
$sqlite = is_file($installed . '/data/site.sqlite');
$json = is_file($installed . '/data/store.json');
if ($sqlite && $json) fail('Both stores exist. Resolve the active backend before deploying.');
if ($sqlite && !extension_loaded('pdo_sqlite')) fail('Enable PDO SQLite before deploying.');
$obsolete = array_values(array_filter(array_diff($old['files'] ?? [], $new['files']),
  fn(string $path): bool => !preg_match('~^data/(?:config[.]php$|site[.]sqlite(?:$|-)|store[.]json(?:$|[.-])|backups/)~', $path)));
echo json_encode([
  'projectId' => $new['projectId'],
  'storage' => $sqlite ? 'sqlite' : ($json ? 'json' : 'uninitialized'),
  'legacyInventory' => !is_file($oldPath),
  'obsoleteGeneratedFiles' => $obsolete
], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR) . PHP_EOL;
`;

export function addPhpDeployment(files, site) {
  const path = 'data/deployment.json';
  files.set('inc/preflight.php', preflightPHP);
  files.set(path, JSON.stringify({
    schema:1, projectId:site.id,
    files:[...files.keys(), path].filter(name => name !== 'data/config.php').sort()
  }, null, 2));
}
