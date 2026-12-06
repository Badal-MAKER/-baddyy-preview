<?php
/** webstudio Baddyy — form endpoint: CSRF, honeypot, time-trap, rate limit, server-side validation. */
declare(strict_types=1);
define('WB_ROOT', dirname(__DIR__));
require WB_ROOT . '/inc/bootstrap.php';
wb_security_headers();
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function wb_reply(int $code, array $body): never { http_response_code($code); echo json_encode($body, JSON_UNESCAPED_UNICODE); exit; }

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') wb_reply(405, ['ok' => false, 'error' => 'method']);
if (!wb_csrf_check($_POST['_csrf'] ?? null)) wb_reply(403, ['ok' => false, 'error' => 'csrf']);

// Same-origin check (defence in depth on top of the CSRF token).
// Compare host AND port: HTTP_HOST carries the port on non-default ports (e.g. 127.0.0.1:8080).
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $o = parse_url($origin);
  $originHost = strtolower(($o['host'] ?? '') . (isset($o['port']) ? ':' . $o['port'] : ''));
  $selfHost = strtolower((string)($_SERVER['HTTP_HOST'] ?? ''));
  $strip = fn(string $h, string $scheme) => preg_replace($scheme === 'https' ? '/:443$/' : '/:80$/', '', $h);
  if ($strip($originHost, $o['scheme'] ?? 'http') !== $strip($selfHost, $o['scheme'] ?? 'http')) wb_reply(403, ['ok' => false, 'error' => 'origin']);
}

// Anti-spam: honeypot must stay empty; humans need at least 3 s; tokens older than 1 day are rejected.
if (trim((string)($_POST['website'] ?? '')) !== '') wb_reply(200, ['ok' => true]); // silently drop bots
$ts = (int)($_POST['_ts'] ?? 0);
if ($ts <= 0 || time() - $ts < 3 || time() - $ts > 86400) wb_reply(422, ['ok' => false, 'error' => 'timing']);

$formId = (string)($_POST['_form'] ?? '');
$form = null;
foreach ((wb_json('forms.json') ?? []) as $f) if ($f['id'] === $formId) $form = $f;
if (!$form) wb_reply(404, ['ok' => false, 'error' => 'form']);

// Lead contract v1: a retry with the same key within 24 h is acknowledged without a second lead.
$key = (string)($_POST['_key'] ?? '');
if (!preg_match('/^[A-Za-z0-9-]{8,64}$/', $key)) $key = '';
if ($key !== '' && wb_store()->leadByKey($formId, $key, 86400)) wb_reply(200, ['ok' => true, 'duplicate' => true]);

if (!wb_store()->hit('form:' . wb_ip_hash(), 3600, 10)) wb_reply(429, ['ok' => false, 'error' => 'rate']);

$data = [];
foreach ($form['fields'] as $f) {
  $name = $f['name'];
  $v = $_POST[$name] ?? '';
  if ($f['type'] === 'checkbox') $v = !empty($v) ? 'yes' : '';
  $v = is_string($v) ? trim($v) : '';
  if (mb_strlen($v) > (int)($f['maxLength'] ?? 2000)) wb_reply(422, ['ok' => false, 'error' => 'too_long', 'field' => $name]);
  if (!empty($f['required']) && $v === '') wb_reply(422, ['ok' => false, 'error' => 'required', 'field' => $name]);
  if ($f['type'] === 'date' && $v !== '') {
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $v);
    if (!$date || $date->format('Y-m-d') !== $v) wb_reply(422, ['ok' => false, 'error' => 'date', 'field' => $name]);
  }
  if ($f['type'] === 'email' && $v !== '' && !filter_var($v, FILTER_VALIDATE_EMAIL)) wb_reply(422, ['ok' => false, 'error' => 'email', 'field' => $name]);
  if ($f['type'] === 'select' && $v !== '' && !in_array($v, $f['options'] ?? [], true)) wb_reply(422, ['ok' => false, 'error' => 'option', 'field' => $name]);
  $data[$name] = $v;
}
// Links in every field are a strong spam signal.
if (preg_match_all('~https?://~i', implode(' ', $data)) > 3) wb_reply(422, ['ok' => false, 'error' => 'spam']);

// Optional machine-readable inputs of calculators (hidden in /admin, last column in CSV).
$raw = trim((string)($_POST['_raw'] ?? ''));
if ($raw !== '') $data['_raw'] = mb_substr($raw, 0, 8000);

// The lead is stored first: a failed notification never loses it. Its delivery status is shown in /admin.
$id = wb_store()->addLead($formId, $data, $key);
try { $notify = wb_notify_lead($form, $data); } catch (Throwable $e) { $notify = ['email' => 'failed', 'telegram' => 'failed', 'webhook' => 'failed']; }
wb_store()->setLeadNotify($id, $notify);
wb_reply(200, ['ok' => true]);
