<?php
/** webstudio Baddyy — dynamic sitemap (includes items added in /admin). */
declare(strict_types=1);
define('WB_ROOT', __DIR__);
require WB_ROOT . '/inc/bootstrap.php';
header('Content-Type: application/xml; charset=utf-8');
$base = rtrim((string)wb_config('baseUrl'), '/');
$locales = wb_config('locales');
$def = wb_config('defaultLocale');
$prefix = fn(string $l) => $l === $def ? '' : '/' . $l;
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n" . '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n";
$emit = function (array $paths) use ($base) {
  foreach ($paths as $l => $p) {
    echo "  <url>\n    <loc>" . wb_e($base . $p) . "</loc>\n";
    if (count($paths) > 1) foreach ($paths as $al => $ap) echo '    <xhtml:link rel="alternate" hreflang="' . wb_e($al) . '" href="' . wb_e($base . $ap) . "\"/>\n";
    echo "  </url>\n";
  }
};
foreach ((wb_json('pages.json') ?? []) as $pg) {
  if (!empty($pg['noindex'])) continue;
  $paths = [];
  foreach ($locales as $l) $paths[$l] = $prefix($l) . ($pg['slug'] === '' ? '/' : '/' . $pg['slug'] . '/');
  $emit($paths);
}
foreach ((wb_json('collections.json') ?? []) as $c) {
  if ($c['kind'] === 'generic') continue;
  foreach (wb_store()->items($c['id']) as $it) {
    if (!empty($it['draft'])) continue;
    $paths = [];
    foreach ($locales as $l) $paths[$l] = wb_item_url($c['id'], $it['slug'], $l);
    $emit($paths);
  }
}
echo "</urlset>\n";
