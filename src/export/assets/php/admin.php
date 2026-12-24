<?php
/**
 * /admin for PHP exports.
 * Roles: admin (everything) and editor (content, collections, SEO, leads).
 * Security: password_hash/verify, session hardening, CSRF on every POST, login rate limit,
 * output escaping, CSP, noindex, auto-backup before each write, audit log.
 */
declare(strict_types=1);
define('WB_ROOT', dirname(__DIR__));
require WB_ROOT . '/inc/bootstrap.php';

wb_session();
wb_security_headers();
header('X-Robots-Tag: noindex, nofollow');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
header('Cache-Control: no-store');

$preset = (string)wb_config('adminPreset', 'landing');
$brand = (string)wb_config('adminBrand', 'Admin');
$L = (string)wb_config('adminLocale', 'en');
$I18N = [
  'en' => ['dashboard' => 'Dashboard', 'pages' => 'Texts', 'collections' => 'Content', 'seo' => 'SEO', 'leads' => 'Leads', 'orders' => 'Orders', 'integrations' => 'Integrations & analytics', 'users' => 'Users', 'backups' => 'Backups', 'log' => 'Change log', 'logout' => 'Log out', 'save' => 'Save', 'login' => 'Log in', 'password' => 'Password', 'user' => 'Login', 'saved' => 'Saved. A backup was created automatically.', 'new' => 'New', 'delete' => 'Delete', 'edit' => 'Edit', 'draft' => 'Draft', 'published' => 'Published', 'export_csv' => 'Export CSV', 'status' => 'Status', 'restore' => 'Restore', 'create_backup' => 'Create backup', 'role' => 'Role', 'categories' => 'Categories'],
  'ru' => ['dashboard' => 'Обзор', 'pages' => 'Тексты', 'collections' => 'Контент', 'seo' => 'SEO', 'leads' => 'Заявки', 'orders' => 'Заказы', 'integrations' => 'Интеграции и аналитика', 'users' => 'Пользователи', 'backups' => 'Бэкапы', 'log' => 'Журнал изменений', 'logout' => 'Выйти', 'save' => 'Сохранить', 'login' => 'Войти', 'password' => 'Пароль', 'user' => 'Логин', 'saved' => 'Сохранено. Резервная копия создана автоматически.', 'new' => 'Создать', 'delete' => 'Удалить', 'edit' => 'Изменить', 'draft' => 'Черновик', 'published' => 'Опубликовано', 'export_csv' => 'Выгрузить CSV', 'status' => 'Статус', 'restore' => 'Восстановить', 'create_backup' => 'Создать бэкап', 'role' => 'Роль', 'categories' => 'Рубрики'],
];
// Lead contract v1: notification delivery status.
$I18N['en'] += ['notify_retry' => 'Retry sending', 'notify_retry_ok' => 'Notification sent again: delivered.', 'notify_retry_failed' => 'Notification still not delivered. Check Integrations and the form e-mail, then retry.', 'notify_retry_none' => 'Nothing to retry for this request.', 'notify_retry_rate' => 'Too many retries. Try again in an hour.'];
$I18N['ru'] += ['notify_retry' => 'Повторить отправку', 'notify_retry_ok' => 'Уведомление отправлено повторно: доставлено.', 'notify_retry_failed' => 'Уведомление снова не доставлено. Проверьте «Интеграции» и почту формы и повторите.', 'notify_retry_none' => 'По этой заявке повторять нечего.', 'notify_retry_rate' => 'Слишком много повторов. Попробуйте через час.'];
$I18N['en'] += ['notify' => 'Notification', 'notify_ok' => 'Sent', 'notify_failed' => 'Not delivered', 'notify_off' => 'Not set up', 'notify_banner' => 'Notification not delivered for %d request(s). The requests are saved here; check Integrations and the form e-mail.'];
$I18N['ru'] += ['notify' => 'Уведомление', 'notify_ok' => 'Отправлено', 'notify_failed' => 'Не доставлено', 'notify_off' => 'Не настроено', 'notify_banner' => 'Уведомление не доставлено по заявкам: %d. Заявки сохранены здесь; проверьте «Интеграции» и почту формы.'];
function tr(string $k): string { global $I18N, $L; return $I18N[$L][$k] ?? $I18N['en'][$k] ?? $k; }

$STATUSES = ['new' => ['New', 'Новая'], 'in_progress' => ['In progress', 'В работе'], 'confirmed' => ['Confirmed', 'Подтверждена'], 'paid' => ['Paid', 'Оплачен'], 'shipped' => ['Shipped', 'Отправлен'], 'done' => ['Done', 'Выполнена'], 'cancelled' => ['Cancelled', 'Отменена']];
$statusLabel = fn(string $s) => $STATUSES[$s][$L === 'ru' ? 1 : 0] ?? $s;

// Section order and naming follow the preset chosen for the site type.
$NAV = match ($preset) {
  'catalog' => ['dashboard', 'collections', 'leads', 'pages', 'seo', 'integrations', 'users', 'backups', 'log'],
  'blog' => ['dashboard', 'collections', 'pages', 'seo', 'leads', 'integrations', 'users', 'backups', 'log'],
  default => ['dashboard', 'pages', 'seo', 'leads', 'collections', 'integrations', 'users', 'backups', 'log'],
};
$ADMIN_ONLY = ['integrations', 'users', 'backups', 'log'];
$leadsLabel = $preset === 'catalog' ? tr('orders') : tr('leads');

function me(): ?array { return isset($_SESSION['wb_user']) ? wb_find_user($_SESSION['wb_user']) : null; }
function csrf_field(): string { return '<input type="hidden" name="_csrf" value="' . wb_e(wb_csrf_token()) . '">'; }
function redirect(string $q): never { header('Location: ?' . $q, true, 303); exit; }
function post(string $k, string $d = ''): string { $v = $_POST[$k] ?? $d; return is_string($v) ? trim($v) : $d; }

$page = preg_replace('/[^a-z_]/', '', (string)($_GET['p'] ?? 'dashboard'));
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$flash = $_SESSION['flash'] ?? null; unset($_SESSION['flash']);
$error = null;

if ($method === 'POST' && !wb_csrf_check($_POST['_csrf'] ?? null)) { http_response_code(403); exit('CSRF check failed'); }

// ------------------------------------------------------------------ first run: create the admin account

if (!wb_users()) {
  if ($method === 'POST' && $page === 'setup') {
    $token = post('token');
    $hash = (string)wb_config('setupTokenHash');
    if (!wb_store()->hit('setup:' . wb_ip_hash(), 900, 10)) $error = 'Too many attempts. Try again in 15 minutes.';
    elseif (!hash_equals($hash, hash('sha256', $token))) $error = 'Invalid setup token.';
    elseif (!preg_match('/^[a-z0-9._-]{3,40}$/i', post('login'))) $error = 'Login: 3–40 letters, digits, . _ -';
    elseif (mb_strlen(post('password')) < 12) $error = 'Password must be at least 12 characters.';
    else {
      wb_save_users([['login' => post('login'), 'role' => 'admin', 'hash' => password_hash(post('password'), PASSWORD_DEFAULT), 'created' => gmdate('c')]]);
      wb_log(post('login'), 'setup', 'admin account created');
      session_regenerate_id(true);
      $_SESSION['wb_user'] = post('login');
      redirect('p=dashboard');
    }
  }
  $page = 'setup';
}

// ------------------------------------------------------------------ login / logout

if ($page === 'logout' && $method === 'POST') { wb_log((string)($_SESSION['wb_user'] ?? '?'), 'logout'); $_SESSION = []; session_regenerate_id(true); redirect('p=login'); }

if ($page !== 'setup' && !me()) {
  if ($method === 'POST' && $page === 'login') {
    if (!wb_store()->hit('login:' . wb_ip_hash(), 900, 8)) $error = 'Too many attempts. Try again in 15 minutes.';
    else {
      $u = wb_find_user(post('login'));
      if ($u && password_verify(post('password'), $u['hash'])) {
        if (password_needs_rehash($u['hash'], PASSWORD_DEFAULT)) {
          $users = wb_users(); foreach ($users as &$x) if ($x['login'] === $u['login']) $x['hash'] = password_hash(post('password'), PASSWORD_DEFAULT); unset($x); wb_save_users($users);
        }
        session_regenerate_id(true);
        $_SESSION['wb_user'] = $u['login'];
        wb_log($u['login'], 'login');
        redirect('p=dashboard');
      }
      usleep(400000);
      $error = 'Wrong login or password.';
    }
  }
  $page = 'login';
}

$user = me();
$isAdmin = ($user['role'] ?? '') === 'admin';
if ($user && in_array($page, $ADMIN_ONLY, true) && !$isAdmin) { http_response_code(403); $page = 'forbidden'; }

/** Every write: backup first, then log. */
function write(string $what, callable $fn): void {
  global $user;
  wb_backup('auto');
  $fn();
  wb_log($user['login'] ?? '?', $what, (string)($_POST['_detail'] ?? ''));
  $_SESSION['flash'] = tr('saved');
}

// ------------------------------------------------------------------ actions

$collections = wb_json('collections.json') ?? [];
$colById = []; foreach ($collections as $c) $colById[$c['id']] = $c;

if ($user && $method === 'POST') {
  switch ($page) {
    case 'pages':
      write('texts', function () {
        foreach (($_POST['t'] ?? []) as $k => $v) {
          if (!is_string($k) || !is_string($v) || !preg_match('/^[\w.-]+$/', $k)) continue;
          wb_store()->set('t.' . $k, trim($v) === '' ? null : mb_substr($v, 0, 5000));
        }
        $_POST['_detail'] = 'page ' . post('page');
      });
      redirect('p=pages&page=' . rawurlencode(post('page')));
    case 'seo':
      write('seo', function () {
        foreach (($_POST['s'] ?? []) as $k => $v) {
          if (!is_string($k) || !is_string($v) || !preg_match('/^[\w.-]+$/', $k)) continue;
          wb_store()->set('t.seo.' . $k, trim($v) === '' ? null : mb_substr(trim($v), 0, 300));
        }
      });
      redirect('p=seo');
    case 'item_save':
      $cid = post('collection');
      if (!isset($colById[$cid])) redirect('p=collections');
      $col = $colById[$cid];
      write('item ' . $cid, function () use ($col, $cid) {
        $existing = null;
        foreach (wb_store()->items($cid) as $it) if ($it['id'] === post('id')) $existing = $it;
        $data = $existing['data'] ?? [];
        foreach ($col['fields'] as $f) {
          $k = $f['key'];
          if ($f['type'] === 'image') {
            $src = post('f_' . $k . '_src');
            // Only site-relative paths or https URLs — never javascript:/data: or other schemes.
            if ($src !== '' && !preg_match('~^(/[\w./%-]+|https://[^\s"\'<>]+)$~i', $src)) $src = '';
            $data[$k] = $src === '' ? null : ['src' => $src, 'alt' => is_array($data[$k]['alt'] ?? null) ? array_merge($data[$k]['alt'], [wb_locale() => post('f_' . $k . '_alt')]) : [wb_locale() => post('f_' . $k . '_alt')], 'width' => (int)($data[$k]['width'] ?? 1600), 'height' => (int)($data[$k]['height'] ?? 1000)];
            continue;
          }
          if (!empty($f['localized'])) {
            $cur = is_array($data[$k] ?? null) ? $data[$k] : [];
            foreach (wb_config('locales') as $loc) { $v = post('f_' . $k . '_' . $loc); if ($v !== '' || isset($cur[$loc])) $cur[$loc] = $v; }
            $data[$k] = $cur;
          } elseif ($f['type'] === 'number') $data[$k] = post('f_' . $k) === '' ? null : (float)post('f_' . $k);
          elseif ($f['type'] === 'boolean') $data[$k] = !empty($_POST['f_' . $k]);
          else $data[$k] = post('f_' . $k);
        }
        $slug = strtolower(preg_replace('/[^a-z0-9]+/i', '-', post('slug')) ?? '');
        $slug = trim($slug, '-') ?: 'item-' . bin2hex(random_bytes(3));
        wb_store()->saveItem(['id' => post('id') ?: 'it_' . bin2hex(random_bytes(6)), 'collection' => $cid, 'slug' => $slug, 'data' => $data, 'publishedAt' => post('publishedAt') ? gmdate('c', strtotime(post('publishedAt')) ?: time()) : gmdate('c'), 'draft' => post('status') === 'draft']);
        $_POST['_detail'] = $cid . '/' . $slug . ' (' . post('status') . ')';
      });
      redirect('p=collections&c=' . rawurlencode($cid));
    case 'item_delete':
      write('item delete', function () { wb_store()->deleteItem(post('collection'), post('id')); $_POST['_detail'] = post('collection') . '/' . post('id'); });
      redirect('p=collections&c=' . rawurlencode(post('collection')));
    case 'categories':
      write('categories', function () {
        $cats = array_values(array_unique(array_filter(array_map('trim', explode("\n", post('categories'))))));
        wb_kv_set_json('sys.categories.' . preg_replace('/[^a-z0-9-]/', '', post('collection')), array_slice($cats, 0, 100));
        $_POST['_detail'] = post('collection');
      });
      redirect('p=collections&c=' . rawurlencode(post('collection')));
    case 'lead_status':
      if (isset($STATUSES[post('status')])) write('lead status', function () { wb_store()->setLeadStatus(post('id'), post('status')); $_POST['_detail'] = post('id') . ' → ' . post('status'); });
      redirect('p=leads');
    case 'lead_retry':
      // Only channels marked "Not delivered" are sent again; rate-limited per user; backup + change log via write().
      if (!wb_store()->hit('retry:' . ($user['login'] ?? '?'), 3600, 30)) { $_SESSION['flash'] = tr('notify_retry_rate'); redirect('p=leads'); }
      $retryLead = null;
      foreach (wb_store()->leads() as $l) if ($l['id'] === post('id')) $retryLead = $l;
      $retryForm = null;
      if ($retryLead) foreach ((wb_json('forms.json') ?? []) as $f) if ($f['id'] === $retryLead['form']) $retryForm = $f;
      $retried = $retryLead ? wb_retry_lead_notify($retryLead, $retryForm) : null;
      if ($retried === null) { $_SESSION['flash'] = tr('notify_retry_none'); redirect('p=leads'); }
      write('lead notify retry', function () use ($retryLead, $retried) { wb_store()->setLeadNotify($retryLead['id'], $retried); $_POST['_detail'] = $retryLead['id'] . ' → ' . json_encode($retried); });
      $_SESSION['flash'] = tr(wb_notify_summary($retried) === 'failed' ? 'notify_retry_failed' : 'notify_retry_ok');
      redirect('p=leads');
    case 'lead_delete':
      if ($isAdmin) write('lead delete', function () { wb_store()->deleteLead(post('id')); $_POST['_detail'] = post('id'); });
      redirect('p=leads');
    case 'integrations':
      write('integrations', function () {
        $cur = wb_integrations();
        $ga = strtoupper(post('gaId')); $gtm = strtoupper(post('gtmId')); $hook = post('webhookUrl'); $tok = post('telegramToken'); $chat = post('telegramChat');
        $next = [
          'gaId' => preg_match('/^(G-[A-Z0-9]{4,})?$/', $ga) ? $ga : $cur['gaId'],
          'gtmId' => preg_match('/^(GTM-[A-Z0-9]{4,})?$/', $gtm) ? $gtm : $cur['gtmId'],
          'webhookUrl' => ($hook === '' || (preg_match('~^https://\S+$~', $hook) && wb_is_safe_webhook_url($hook))) ? $hook : $cur['webhookUrl'],
          'telegramToken' => $tok === '••••••' ? $cur['telegramToken'] : (($tok === '' || preg_match('/^\d+:[\w-]{20,}$/', $tok)) ? $tok : $cur['telegramToken']),
          'telegramChat' => preg_match('/^-?\d{1,20}$|^@\w{4,}$|^$/', $chat) ? $chat : $cur['telegramChat'],
        ];
        wb_kv_set_json('sys.integrations', $next);
        $_POST['_detail'] = 'GA ' . ($next['gaId'] ?: '—') . ', GTM ' . ($next['gtmId'] ?: '—') . ', webhook ' . ($next['webhookUrl'] ? 'on' : 'off') . ', telegram ' . ($next['telegramToken'] ? 'on' : 'off');
      });
      if (post('test') === '1') { $r = wb_forward_lead('test', ['message' => 'Test from ' . wb_config('name') . ' /admin']); $_SESSION['flash'] = 'Test sent: ' . json_encode($r); }
      redirect('p=integrations');
    case 'users':
      if (post('action') === 'add' && preg_match('/^[a-z0-9._-]{3,40}$/i', post('login')) && mb_strlen(post('password')) >= 12 && in_array(post('role'), WB_ROLES, true) && !wb_find_user(post('login'))) {
        write('user add', function () { $u = wb_users(); $u[] = ['login' => post('login'), 'role' => post('role'), 'hash' => password_hash(post('password'), PASSWORD_DEFAULT), 'created' => gmdate('c')]; wb_save_users($u); $_POST['_detail'] = post('login') . ' (' . post('role') . ')'; });
      } elseif (post('action') === 'delete' && post('login') !== $user['login']) {
        write('user delete', function () { wb_save_users(array_filter(wb_users(), fn($u) => $u['login'] !== post('login'))); $_POST['_detail'] = post('login'); });
      } elseif (post('action') === 'password' && mb_strlen(post('password')) >= 12) {
        write('user password', function () { $u = wb_users(); foreach ($u as &$x) if ($x['login'] === post('login')) $x['hash'] = password_hash(post('password'), PASSWORD_DEFAULT); unset($x); wb_save_users($u); $_POST['_detail'] = post('login'); });
      } else $_SESSION['flash'] = 'Check the login (3–40 characters), password (12+ characters) and role.';
      redirect('p=users');
    case 'catalogue':
      // Lead contract v1, step 6: apply the catalogue of the current build (admin only, auto-backup first).
      if ($isAdmin && post('action') === 'apply') { $b = wb_catalogue_apply(); wb_log($user['login'], 'catalogue apply', $b); $_SESSION['flash'] = $L === 'ru' ? 'Новая версия каталога применена. Резервная копия: ' . $b : 'The new catalogue version is applied. Backup: ' . $b; }
      redirect('p=dashboard');
    case 'backups':
      if (post('action') === 'create') {
        try { wb_backup('manual'); }
        catch (Throwable $e) {
          error_log('Backup failed: ' . $e->getMessage());
          $_SESSION['flash'] = 'Backup failed: ' . ($e instanceof RuntimeException && !($e instanceof PDOException) ? $e->getMessage() : 'Check server logs.');
          redirect('p=backups');
        }
        wb_log($user['login'], 'backup', 'manual'); $_SESSION['flash'] = 'Backup created.';
      }
      if (post('action') === 'restore') {
        try {
          $ok = wb_restore(post('name'), $cleanupFailed);
          $_SESSION['flash'] = $ok ? 'Restored. The previous state was backed up first.' : 'Backup not found.';
          if ($ok && $cleanupFailed) $_SESSION['flash'] .= ' SQLite connection cleanup failed. Check the server logs before taking further action.';
        } catch (Throwable $e) {
          error_log('Backup restore failed: ' . $e->getMessage());
          $_SESSION['flash'] = 'Restore failed: ' . ($e instanceof RuntimeException && !($e instanceof PDOException) ? $e->getMessage() : 'Check backup integrity and server logs.');
          redirect('p=backups');
        }
        if ($ok) {
          try { wb_log($user['login'], 'restore', post('name')); }
          catch (Throwable $e) {
            error_log('Restored but audit log failed: ' . $e->getMessage());
            $_SESSION['flash'] .= ' The audit log could not be written.';
          }
        }
      }
      redirect('p=backups');
  }
}

// CSV export of leads / orders (Excel-friendly UTF-8 BOM, formula-injection safe).
if ($user && $page === 'leads_csv') {
  header('Content-Type: text/csv; charset=utf-8');
  header('Content-Disposition: attachment; filename="leads-' . gmdate('Y-m-d') . '.csv"');
  $out = fopen('php://output', 'w');
  fwrite($out, "\xEF\xBB\xBF");
  $leads = wb_store()->leads();
  $keys = [];
  $labels = [];
  foreach ((wb_json('forms.json') ?? []) as $f) $labels += wb_form_labels($f, $L);
  foreach ($leads as $l) foreach (array_keys($l['data']) as $k) $keys[$k] = true;
  // Service fields (_raw, …) go last; visible columns are titled with the form labels.
  uksort($keys, fn($a, $b) => (int)str_starts_with((string)$a, '_') <=> (int)str_starts_with((string)$b, '_'));
  $safe = fn($v) => preg_match('/^[=+\-@\t\r]/', (string)$v) ? "'" . $v : (string)$v;
  fputcsv($out, array_merge(['date', 'form', 'status', 'notification'], array_map(fn($k) => $labels[$k] ?? $k, array_keys($keys))));
  foreach ($leads as $l) fputcsv($out, array_map($safe, array_merge([$l['createdAt'], $l['form'], $l['status'] ?? 'new', wb_notify_summary($l['notify'] ?? null)], array_map(fn($k) => $l['data'][$k] ?? '', array_keys($keys)))));
  wb_log($user['login'], 'leads export', count($leads) . ' rows');
  exit;
}

// ------------------------------------------------------------------ views

function layout_start(string $title): void {
  global $brand, $user, $NAV, $ADMIN_ONLY, $isAdmin, $page, $flash, $leadsLabel, $L;
  echo '<!doctype html><html lang="' . wb_e($L) . '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><title>' . wb_e($title . ' · ' . $brand) . '</title><style>' . ADMIN_CSS . '</style></head><body>';
  if ($user) {
    echo '<header class="top"><strong>' . wb_e($brand) . '</strong><span class="muted">' . wb_e(wb_config('name')) . '</span><form method="post" action="?p=logout" class="inline">' . csrf_field() . '<span class="muted">' . wb_e($user['login']) . ' · ' . wb_e($user['role']) . '</span> <button class="link">' . tr('logout') . '</button></form></header><div class="wrap"><nav class="side">';
    foreach ($NAV as $n) {
      if (in_array($n, $ADMIN_ONLY, true) && !$isAdmin) continue;
      $label = $n === 'leads' ? $leadsLabel : tr($n);
      echo '<a href="?p=' . $n . '"' . ($page === $n ? ' aria-current="page"' : '') . '>' . wb_e($label) . '</a>';
    }
    echo '<a href="/" target="_blank" rel="noopener">↗ Site</a></nav><main>';
  } else echo '<main class="narrow">';
  if ($flash) echo '<p class="flash" role="status">' . wb_e($flash) . '</p>';
  // Lead contract v1, step 6: a newer catalogue from the editor (prices, items, texts) waits to be applied.
  if ($user && $isAdmin && wb_catalogue_outdated()) {
    $ru = $L === 'ru';
    echo '<form class="card notice" method="post" action="?p=catalogue" data-confirm="' . wb_e($ru ? 'Применить новую версию каталога? Правки цен и текстов в /admin будут заменены.' : 'Apply the new catalogue version? Price and text edits made in /admin will be replaced.') . '">' . csrf_field()
      . '<p><strong>' . wb_e($ru ? 'Есть новая версия каталога из редактора' : 'A new catalogue version from the editor is available') . '</strong></p>'
      . '<p class="muted">' . wb_e($ru ? 'Перед применением создаётся резервная копия. Заявки, пользователи и настройки сохраняются. Цены, позиции каталога и тексты, изменённые в /admin, будут заменены версией из редактора.' : 'A backup is made first. Leads, users and settings are kept. Prices, catalogue items and texts edited in /admin are replaced with the editor version.') . '</p>'
      . '<button name="action" value="apply">' . wb_e($ru ? 'Применить' : 'Apply') . '</button></form>';
  }
  echo '<h1>' . wb_e($title) . '</h1>';
}
function layout_end(): void {
    global $user;
    echo '</main>' . ($user ? '</div>' : '');
    ?>
    <dialog id="admin-confirm"><form method="dialog">
      <p id="admin-confirm-text"></p>
      <button value="cancel">Cancel</button>
      <button value="proceed">Continue</button>
    </form></dialog>
    <script>
    (() => {
      const dialog = document.getElementById('admin-confirm');
      let pending;
      let approved;
      document.addEventListener('submit', event => {
        const source = event.submitter?.hasAttribute('data-confirm') ? event.submitter : event.target;
        if (!source.hasAttribute('data-confirm') || approved === source) return;
        event.preventDefault();
        pending = {form:event.target, submitter:event.submitter, source};
        document.getElementById('admin-confirm-text').textContent = source.getAttribute('data-confirm');
        dialog.returnValue = '';
        dialog.showModal();
      });
      dialog.addEventListener('close', () => {
        if (!pending || dialog.returnValue !== 'proceed') { pending = null; return; }
        const {form,submitter,source} = pending;
        pending = null;
        approved = source;
        try { form.requestSubmit(submitter || undefined); } finally { approved = null; }
      });
    })();
    </script></body></html>
    <?php
}

const ADMIN_CSS = 'body{margin:0;font:15px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:#F5F6FA;color:#111827}a{color:#4338CA}.top{display:flex;gap:1rem;align-items:center;padding:.75rem 1.25rem;background:#111827;color:#fff}.top .muted{color:#C7CBD6}.top form{margin-left:auto}.wrap{display:flex;min-height:calc(100vh - 52px)}.side{width:220px;flex-shrink:0;background:#fff;border-right:1px solid #E5E7EB;padding:1rem .5rem;display:flex;flex-direction:column;gap:2px}.side a{padding:.55rem .75rem;border-radius:8px;text-decoration:none;color:#111827}.side a[aria-current]{background:#EEF2FF;color:#3730A3;font-weight:600}main{flex:1;padding:1.5rem;max-width:1100px}main.narrow{max-width:420px;margin:8vh auto;background:#fff;border-radius:14px;box-shadow:0 10px 30px rgb(0 0 0/.08)}h1{font-size:1.5rem;margin:0 0 1rem}h2{font-size:1.1rem;margin:1.5rem 0 .5rem}.card{background:#fff;border:1px solid #E5E7EB;border-radius:12px;padding:1rem 1.25rem;margin-bottom:1rem}label{display:block;font-weight:600;font-size:.85rem;margin:.75rem 0 .25rem}input,textarea,select{width:100%;box-sizing:border-box;padding:.55rem .7rem;border:1px solid #D1D5DB;border-radius:8px;font:inherit;background:#fff}textarea{min-height:5rem}button,.btn{display:inline-block;margin-top:1rem;padding:.6rem 1.1rem;border:0;border-radius:8px;background:#4338CA;color:#fff;font:600 14px system-ui;cursor:pointer;text-decoration:none}button.danger{background:#B42318}button.link{background:none;color:#C7CBD6;padding:0;margin:0;text-decoration:underline}table{width:100%;border-collapse:collapse;background:#fff;border:1px solid #E5E7EB;border-radius:12px;overflow:hidden}th,td{text-align:left;padding:.6rem .75rem;border-bottom:1px solid #F0F1F4;vertical-align:top;font-size:.9rem}th{background:#F9FAFB;font-size:.75rem;text-transform:uppercase;letter-spacing:.04em;color:#4B5563}.muted{color:#6B7280;font-size:.85rem}.notice{border-left:4px solid #D97706;margin-bottom:1rem}.flash{background:#ECFDF3;color:#067647;padding:.6rem 1rem;border-radius:8px}.err{background:#FEF3F2;color:#B42318;padding:.6rem 1rem;border-radius:8px}.inline{display:inline}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:1rem}.stat{font-size:2rem;font-weight:700}.pill{display:inline-block;padding:.1rem .55rem;border-radius:99px;background:#EEF2FF;color:#3730A3;font-size:.75rem;font-weight:600}.pill.draft{background:#FEF0C7;color:#93370D}@media(max-width:760px){.wrap{flex-direction:column}.side{width:auto;flex-direction:row;flex-wrap:wrap;border-right:0;border-bottom:1px solid #E5E7EB}}';

$locales = wb_config('locales');

switch ($page) {
  case 'setup':
    layout_start('Set up ' . $brand);
    if ($error) echo '<p class="err">' . wb_e($error) . '</p>';
    echo '<p class="muted">Enter the one-time setup token shown in the editor when you exported the site, then create the administrator account.</p><form method="post" action="?p=setup">' . csrf_field() . '<label for="token">Setup token</label><input id="token" name="token" required autocomplete="off"><label for="login">' . tr('user') . '</label><input id="login" name="login" required autocomplete="username"><label for="password">' . tr('password') . ' (12+)</label><input id="password" name="password" type="password" minlength="12" required autocomplete="new-password"><button>Create administrator</button></form>';
    layout_end(); break;

  case 'login':
    layout_start(tr('login'));
    if ($error) echo '<p class="err">' . wb_e($error) . '</p>';
    echo '<form method="post" action="?p=login">' . csrf_field() . '<label for="login">' . tr('user') . '</label><input id="login" name="login" required autocomplete="username"><label for="password">' . tr('password') . '</label><input id="password" name="password" type="password" required autocomplete="current-password"><button>' . tr('login') . '</button></form>';
    layout_end(); break;

  case 'forbidden':
    layout_start('403'); echo '<p>This section is available to administrators only.</p>'; layout_end(); break;

  case 'pages':
    layout_start(tr('pages'));
    $texts = wb_json('texts.json') ?? [];
    $pagesList = array_values(array_unique(array_map(fn($t) => $t['page'], $texts)));
    $cur = (string)($_GET['page'] ?? ($pagesList[0] ?? ''));
    echo '<p>'; foreach ($pagesList as $pg) echo '<a class="pill" href="?p=pages&page=' . rawurlencode($pg) . '">' . wb_e($pg ?: 'home') . '</a> '; echo '</p>';
    $ov = wb_store()->overrides();
    echo '<form method="post" action="?p=pages">' . csrf_field() . '<input type="hidden" name="page" value="' . wb_e($cur) . '">';
    foreach ($texts as $t) {
      if ($t['page'] !== $cur) continue;
      $val = $ov['t.' . $t['key']] ?? '';
      $id = 'f' . substr(md5($t['key']), 0, 10);
      echo '<label for="' . $id . '">' . wb_e($t['label']) . ' <span class="muted">[' . wb_e($t['locale']) . ']</span></label>';
      $ph = wb_e($t['default']);
      echo mb_strlen($t['default']) > 90 || !empty($t['multiline'])
        ? '<textarea id="' . $id . '" name="t[' . wb_e($t['key']) . ']" placeholder="' . $ph . '">' . wb_e($val) . '</textarea>'
        : '<input id="' . $id . '" name="t[' . wb_e($t['key']) . ']" value="' . wb_e($val) . '" placeholder="' . $ph . '">';
    }
    echo '<p class="muted">Empty field = text from the original export (shown as a hint).</p><button>' . tr('save') . '</button></form>';
    layout_end(); break;

  case 'seo':
    layout_start(tr('seo'));
    $ov = wb_store()->overrides();
    echo '<form method="post" action="?p=seo">' . csrf_field() . '<table><tr><th>Page</th><th>Title (30–60)</th><th>Description (120–160)</th></tr>';
    foreach ((wb_json('pages.json') ?? []) as $pg) foreach ($locales as $loc) {
      $k = $pg['id'] . '.' . $loc;
      echo '<tr><td>' . wb_e('/' . $pg['slug']) . ' <span class="muted">' . wb_e($loc) . '</span></td><td><input aria-label="Title ' . wb_e($k) . '" name="s[' . wb_e($k) . '.title]" maxlength="70" value="' . wb_e($ov['t.seo.' . $k . '.title'] ?? '') . '" placeholder="' . wb_e($pg['title'][$loc] ?? '') . '"></td><td><textarea aria-label="Description ' . wb_e($k) . '" name="s[' . wb_e($k) . '.description]" maxlength="170" placeholder="' . wb_e($pg['description'][$loc] ?? '') . '">' . wb_e($ov['t.seo.' . $k . '.description'] ?? '') . '</textarea></td></tr>';
    }
    echo '</table><button>' . tr('save') . '</button></form>';
    layout_end(); break;

  case 'collections':
    layout_start(tr('collections'));
    $cid = (string)($_GET['c'] ?? ($collections[0]['id'] ?? ''));
    echo '<p>'; foreach ($collections as $c) echo '<a class="pill" href="?p=collections&c=' . rawurlencode($c['id']) . '">' . wb_e(wb_l($c['label'])) . '</a> '; echo '</p>';
    if (!isset($colById[$cid])) { echo '<p class="muted">No collections in this site.</p>'; layout_end(); break; }
    $col = $colById[$cid];
    $hasCategory = (bool)array_filter($col['fields'], fn($f) => $f['key'] === 'category');
    $cats = array_values(array_unique(array_merge(array_values(array_filter($col['fields'], fn($f) => $f['key'] === 'category'))[0]['options'] ?? [], wb_kv_json('sys.categories.' . $cid, []))));
    $editId = (string)($_GET['edit'] ?? '');
    $items = wb_store()->items($cid);
    if (isset($_GET['edit'])) {
      $it = ['id' => '', 'slug' => '', 'data' => [], 'publishedAt' => gmdate('c'), 'draft' => true];
      foreach ($items as $x) if ($x['id'] === $editId) $it = $x;
      echo '<form class="card" method="post" action="?p=item_save">' . csrf_field() . '<input type="hidden" name="collection" value="' . wb_e($cid) . '"><input type="hidden" name="id" value="' . wb_e($it['id']) . '">';
      echo '<label for="slug">Slug (URL)</label><input id="slug" name="slug" value="' . wb_e($it['slug']) . '" pattern="[a-z0-9-]+" required>';
      foreach ($col['fields'] as $f) {
        $k = $f['key']; $v = $it['data'][$k] ?? null; $lab = wb_e(wb_l($f['label'] ?? $k) ?: $k) . (!empty($f['required']) ? ' *' : '');
        if ($f['type'] === 'image') { echo '<label for="i_' . wb_e($k) . '">' . $lab . ' — path</label><input id="i_' . wb_e($k) . '" name="f_' . wb_e($k) . '_src" value="' . wb_e($v['src'] ?? '') . '" placeholder="/assets/img/photo.jpg"><label for="a_' . wb_e($k) . '">Alt</label><input id="a_' . wb_e($k) . '" name="f_' . wb_e($k) . '_alt" value="' . wb_e(is_array($v['alt'] ?? null) ? wb_l($v['alt']) : '') . '">'; continue; }
        if (!empty($f['localized'])) { foreach ($locales as $loc) { $id = 'x_' . $k . '_' . $loc; $lv = is_array($v) ? ($v[$loc] ?? '') : ''; echo '<label for="' . wb_e($id) . '">' . $lab . ' [' . wb_e($loc) . ']</label>' . ($f['type'] === 'richtext' ? '<textarea id="' . wb_e($id) . '" name="f_' . wb_e($k . '_' . $loc) . '" rows="8">' . wb_e($lv) . '</textarea>' : '<input id="' . wb_e($id) . '" name="f_' . wb_e($k . '_' . $loc) . '" value="' . wb_e($lv) . '">'); } continue; }
        $id = 'x_' . $k;
        if ($k === 'category' && $cats) { echo '<label for="' . $id . '">' . $lab . '</label><select id="' . $id . '" name="f_category"><option value=""></option>'; foreach ($cats as $c) echo '<option' . ($c === $v ? ' selected' : '') . '>' . wb_e($c) . '</option>'; echo '</select>'; continue; }
        if ($f['type'] === 'boolean') { echo '<label><input type="checkbox" name="f_' . wb_e($k) . '"' . ($v ? ' checked' : '') . ' style="width:auto"> ' . $lab . '</label>'; continue; }
        echo '<label for="' . $id . '">' . $lab . '</label><input id="' . $id . '" name="f_' . wb_e($k) . '" value="' . wb_e(is_scalar($v) ? (string)$v : '') . '"' . ($f['type'] === 'number' ? ' inputmode="decimal"' : '') . '>';
      }
      echo '<label for="pub">Date</label><input id="pub" name="publishedAt" type="date" value="' . wb_e(substr((string)$it['publishedAt'], 0, 10)) . '"><label for="st">' . tr('status') . '</label><select id="st" name="status"><option value="published"' . (empty($it['draft']) ? ' selected' : '') . '>' . tr('published') . '</option><option value="draft"' . (!empty($it['draft']) ? ' selected' : '') . '>' . tr('draft') . '</option></select><button>' . tr('save') . '</button> <a class="btn" style="background:#6B7280" href="?p=collections&c=' . rawurlencode($cid) . '">Cancel</a></form>';
    } else {
      echo '<a class="btn" href="?p=collections&c=' . rawurlencode($cid) . '&edit=">+ ' . tr('new') . '</a>';
      echo '<table style="margin-top:1rem"><tr><th>Title</th>' . ($hasCategory ? '<th>Category</th>' : '') . (array_filter($col['fields'], fn($f) => $f['key'] === 'price') ? '<th>Price</th>' : '') . '<th>' . tr('status') . '</th><th>Date</th><th></th></tr>';
      foreach ($items as $x) {
        echo '<tr><td><a href="?p=collections&c=' . rawurlencode($cid) . '&edit=' . rawurlencode($x['id']) . '">' . wb_e(wb_l($x['data']['title'] ?? $x['slug'])) . '</a><div class="muted">/' . wb_e($cid . '/' . $x['slug']) . '/</div></td>' . ($hasCategory ? '<td>' . wb_e((string)($x['data']['category'] ?? '')) . '</td>' : '') . (array_filter($col['fields'], fn($f) => $f['key'] === 'price') ? '<td>' . wb_e((string)($x['data']['price'] ?? '')) . '</td>' : '') . '<td><span class="pill' . (!empty($x['draft']) ? ' draft' : '') . '">' . (!empty($x['draft']) ? tr('draft') : tr('published')) . '</span></td><td>' . wb_e(substr((string)$x['publishedAt'], 0, 10)) . '</td><td><form method="post" action="?p=item_delete" class="inline" data-confirm="Delete?">' . csrf_field() . '<input type="hidden" name="collection" value="' . wb_e($cid) . '"><input type="hidden" name="id" value="' . wb_e($x['id']) . '"><button class="danger" style="margin:0">' . tr('delete') . '</button></form></td></tr>';
      }
      echo '</table>';
      if ($hasCategory) echo '<form class="card" style="margin-top:1rem" method="post" action="?p=categories">' . csrf_field() . '<input type="hidden" name="collection" value="' . wb_e($cid) . '"><label for="cats">' . tr('categories') . ' (one per line)</label><textarea id="cats" name="categories">' . wb_e(implode("\n", $cats)) . '</textarea><button>' . tr('save') . '</button></form>';
    }
    layout_end(); break;

  case 'leads':
    layout_start($leadsLabel);
    $leads = wb_store()->leads();
    $filter = (string)($_GET['status'] ?? '');
    $notifyFilter = (string)($_GET['notify'] ?? '') === 'failed';
    $formLabels = [];
    foreach ((wb_json('forms.json') ?? []) as $f) $formLabels[$f['id']] = wb_form_labels($f, $L);
    $failed = count(array_filter($leads, fn($l) => wb_notify_summary($l['notify'] ?? null) === 'failed'));
    if ($failed) echo '<p class="card" role="status" style="border-color:#B91C1C">' . wb_e(sprintf(tr('notify_banner'), $failed)) . '</p>';
    echo '<p><a class="btn" href="?p=leads_csv">' . tr('export_csv') . '</a> ';
    foreach ($STATUSES as $k => $_) echo '<a class="pill" href="?p=leads&status=' . $k . '">' . wb_e($statusLabel($k)) . ' (' . count(array_filter($leads, fn($l) => ($l['status'] ?? 'new') === $k)) . ')</a> ';
    echo '<a class="pill" href="?p=leads&notify=failed">' . wb_e(tr('notify_failed')) . ' (' . $failed . ')</a> ';
    echo '</p><table><tr><th>Date</th><th>Form</th><th>Data</th><th>' . tr('status') . '</th><th>' . tr('notify') . '</th><th></th></tr>';
    foreach ($leads as $l) {
      if ($filter && ($l['status'] ?? 'new') !== $filter) continue;
      $summary = wb_notify_summary($l['notify'] ?? null);
      if ($notifyFilter && $summary !== 'failed') continue;
      echo '<tr><td>' . wb_e(substr($l['createdAt'], 0, 16)) . '</td><td>' . wb_e($l['form']) . '</td><td>';
      foreach ($l['data'] as $k => $v) if (!str_starts_with((string)$k, '_')) echo '<div><span class="muted">' . wb_e($formLabels[$l['form']][$k] ?? $k) . ':</span> ' . nl2br(wb_e($v), false) . '</div>';
      $channels = implode(', ', array_map(fn($c, $v) => $c . ': ' . tr('notify_' . $v), array_keys($l['notify'] ?? []), $l['notify'] ?? []));
      $retry = $summary === 'failed' ? '<form method="post" action="?p=lead_retry" class="inline">' . csrf_field() . '<input type="hidden" name="id" value="' . wb_e($l['id']) . '"><button style="margin:0" data-notify-retry>' . tr('notify_retry') . '</button></form>' : '';
      $notifyCell = '<td title="' . wb_e($channels) . '">' . ($summary === '' ? '—' : wb_e(tr('notify_' . $summary))) . ($retry !== '' ? '<br>' . $retry : '') . '</td>';
      echo '</td><td><form method="post" action="?p=lead_status" class="inline">' . csrf_field() . '<input type="hidden" name="id" value="' . wb_e($l['id']) . '"><select name="status" aria-label="' . tr('status') . '" onchange="this.form.submit()">';
      foreach ($STATUSES as $k => $_) echo '<option value="' . $k . '"' . (($l['status'] ?? 'new') === $k ? ' selected' : '') . '>' . wb_e($statusLabel($k)) . '</option>';
      echo '</select></form></td>' . $notifyCell . '<td>' . ($isAdmin ? '<form method="post" action="?p=lead_delete" class="inline" data-confirm="Delete?">' . csrf_field() . '<input type="hidden" name="id" value="' . wb_e($l['id']) . '"><button class="danger" style="margin:0">' . tr('delete') . '</button></form>' : '') . '</td></tr>';
    }
    echo '</table>';
    layout_end(); break;

  case 'integrations':
    layout_start(tr('integrations'));
    $i = wb_integrations();
    echo '<form class="card" method="post" action="?p=integrations">' . csrf_field()
      . '<h2>Google</h2><label for="ga">Google Analytics 4 — Measurement ID</label><input id="ga" name="gaId" value="' . wb_e($i['gaId']) . '" placeholder="G-XXXXXXXXXX"><label for="gtm">Google Tag Manager — Container ID</label><input id="gtm" name="gtmId" value="' . wb_e($i['gtmId']) . '" placeholder="GTM-XXXXXXX"><p class="muted">Analytics sets cookies: add a cookie notice and update your privacy policy before enabling it.</p>'
      . '<h2>Telegram</h2><label for="tt">Bot token (from @BotFather)</label><input id="tt" name="telegramToken" value="' . ($i['telegramToken'] ? '••••••' : '') . '" autocomplete="off" placeholder="123456:ABC…"><label for="tc">Chat ID</label><input id="tc" name="telegramChat" value="' . wb_e($i['telegramChat']) . '" placeholder="-1001234567890">'
      . '<h2>Webhook</h2><label for="wh">HTTPS URL — every lead is POSTed as JSON</label><input id="wh" name="webhookUrl" value="' . wb_e($i['webhookUrl']) . '" placeholder="https://hooks.example.com/…">'
      . '<button>' . tr('save') . '</button> <button name="test" value="1" style="background:#0E7490">Save and send a test lead</button></form>';
    layout_end(); break;

  case 'users':
    layout_start(tr('users'));
    echo '<table><tr><th>' . tr('user') . '</th><th>' . tr('role') . '</th><th>Created</th><th></th></tr>';
    foreach (wb_users() as $u) {
      echo '<tr><td>' . wb_e($u['login']) . '</td><td>' . wb_e($u['role']) . '</td><td>' . wb_e(substr($u['created'] ?? '', 0, 10)) . '</td><td><form method="post" action="?p=users" class="inline">' . csrf_field() . '<input type="hidden" name="login" value="' . wb_e($u['login']) . '"><input type="password" name="password" aria-label="New password" placeholder="New password (12+)" minlength="12" style="width:200px" autocomplete="new-password"> <button name="action" value="password" style="margin:0">Set password</button>' . ($u['login'] !== $user['login'] ? ' <button class="danger" name="action" value="delete" style="margin:0" data-confirm="Delete user?">' . tr('delete') . '</button>' : '') . '</form></td></tr>';
    }
    echo '</table><form class="card" style="margin-top:1rem" method="post" action="?p=users">' . csrf_field() . '<input type="hidden" name="action" value="add"><h2>Add user</h2><label for="nl">' . tr('user') . '</label><input id="nl" name="login" required pattern="[A-Za-z0-9._-]{3,40}"><label for="np">' . tr('password') . ' (12+)</label><input id="np" name="password" type="password" minlength="12" required autocomplete="new-password"><label for="nr">' . tr('role') . '</label><select id="nr" name="role"><option value="editor">Editor — texts, content, SEO, leads</option><option value="admin">Admin — everything</option></select><button>' . tr('new') . '</button></form>';
    layout_end(); break;

  case 'backups':
    layout_start(tr('backups'));
    if (wb_store() instanceof WbSqliteStore) {
      $diag = wb_sqlite_diagnostics(wb_sqlite_connection(wb_store()->file(), true));
      echo '<p class="muted">SQLite ' . wb_e($diag['version']) . ' — ' . wb_e($diag['sourceId']) . ' — journal: ' . wb_e($diag['journal']) . '</p>';
      if ($diag['warning'] !== '') echo '<p role="status">' . wb_e($diag['warning']) . '</p>';
    }
    echo '<form method="post" action="?p=backups">' . csrf_field() . '<button name="action" value="create">' . tr('create_backup') . '</button></form><p class="muted">A backup is made automatically before every change; the newest ' . (int)wb_config('backupsKeep', 20) . ' are kept.</p><table><tr><th>File</th><th></th></tr>';
    foreach (wb_backups() as $b) echo '<tr><td>' . wb_e($b) . '</td><td><form method="post" action="?p=backups" class="inline" data-confirm="Restore this backup?">' . csrf_field() . '<input type="hidden" name="name" value="' . wb_e($b) . '"><button name="action" value="restore" style="margin:0">' . tr('restore') . '</button></form></td></tr>';
    echo '</table>';
    layout_end(); break;

  case 'log':
    layout_start(tr('log'));
    echo '<table><tr><th>When (UTC)</th><th>User</th><th>Action</th><th>Details</th></tr>';
    foreach (array_slice(wb_kv_json('sys.log', []), 0, 200) as $e) echo '<tr><td>' . wb_e(substr($e['at'], 0, 19)) . '</td><td>' . wb_e($e['user']) . '</td><td>' . wb_e($e['action']) . '</td><td>' . wb_e($e['detail']) . '</td></tr>';
    echo '</table>';
    layout_end(); break;

  default:
    layout_start(tr('dashboard'));
    $leads = wb_store()->leads();
    $new = count(array_filter($leads, fn($l) => ($l['status'] ?? 'new') === 'new'));
    $failed = count(array_filter($leads, fn($l) => wb_notify_summary($l['notify'] ?? null) === 'failed'));
    if ($failed) echo '<p class="card" role="status" style="border-color:#B91C1C"><a href="?p=leads&notify=failed">' . wb_e(sprintf(tr('notify_banner'), $failed)) . '</a></p>';
    $itemsCount = 0; foreach ($collections as $c) $itemsCount += count(wb_store()->items($c['id']));
    echo '<div class="grid"><div class="card"><div class="muted">' . wb_e($leadsLabel) . ' — ' . wb_e($statusLabel('new')) . '</div><div class="stat">' . $new . '</div><a href="?p=leads">→</a></div><div class="card"><div class="muted">' . tr('collections') . '</div><div class="stat">' . $itemsCount . '</div><a href="?p=collections">→</a></div><div class="card"><div class="muted">' . tr('backups') . '</div><div class="stat">' . count(wb_backups()) . '</div></div><div class="card"><div class="muted">Storage</div><div class="stat" style="font-size:1rem">' . (extension_loaded('pdo_sqlite') ? 'SQLite' : 'JSON') . '</div></div></div>';
    echo '<h2>' . tr('log') . '</h2><table><tr><th>When</th><th>User</th><th>Action</th></tr>';
    foreach (array_slice(wb_kv_json('sys.log', []), 0, 8) as $e) echo '<tr><td>' . wb_e(substr($e['at'], 0, 16)) . '</td><td>' . wb_e($e['user']) . '</td><td>' . wb_e($e['action'] . ' ' . $e['detail']) . '</td></tr>';
    echo '</table>';
    layout_end();
}
