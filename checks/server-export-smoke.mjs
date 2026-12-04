import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { execFileSync, spawn } from 'node:child_process';
import { cp, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';

const target = process.argv[2];
assert.ok(['php', 'next'].includes(target));
const root = resolve('.');
const temp = await mkdtemp(join(tmpdir(), 'baddyy-export-'));
const entry = 'assets/.server-export-test.mjs';
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml' };
const editor = await readFile('assets/Editor-DXPfCzpz.js', 'utf8');
// The test-only entry point uses the production generator directly and is removed before the job ends.
await writeFile(entry, editor + '\nexport { Gr as archiveForTest, Jr as updateForTest };\n', { flag: 'wx' });
const app = createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    let p = resolve(root, '.' + pathname);
    if (p !== root && !p.startsWith(root + sep)) throw new Error('outside root');
    if ((await stat(p)).isDirectory()) p = join(p, 'index.html');
    const bytes = await readFile(p);
    res.writeHead(200, { 'content-type': (types[extname(p)] ?? 'application/octet-stream') + (extname(p) === '.html' ? '; charset=utf-8' : '') }).end(bytes);
  } catch { res.writeHead(404).end(); }
});
app.listen(0, '127.0.0.1');
await once(app, 'listening');
const browser = await chromium.launch();
let server;
try {
  const page = await browser.newPage({ locale: 'en-US' });
  await page.goto('http://127.0.0.1:' + app.address().port);
  await page.getByRole('button', { name: 'Other ways to start', exact: true }).click();
  await page.getByRole('button', { name: 'Starter skeleton', exact: true }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).waitFor();
  const { bytes, update } = await page.evaluate(async ({ target, entry }) => {
    const { g: state } = await import('/assets/index-BIh05mbW.js');
    const { archiveForTest, updateForTest } = await import('/' + entry);
    const site = structuredClone(state().site);
    const options = { badge: false, admin: target === 'php' };
    const bytes = Array.from(archiveForTest(site, target, options, 0).zip);
    if (target !== 'php') return { bytes };
    site.meta.baseUrl = 'https://updated.example.test';
    site.meta.defaultLocale = 'ru';
    site.meta.name = 'Updated site';
    return { bytes, update: Array.from(updateForTest(site, options, 0).zip) };
  }, { target, entry });
  await page.close();
  const zip = join(temp, target + '.zip');
  await writeFile(zip, Buffer.from(bytes));
  execFileSync('unzip', ['-tq', zip]);
  execFileSync('unzip', ['-q', zip, '-d', temp]);
  const [directory] = (await readdir(temp, { withFileTypes: true })).filter(entry => entry.isDirectory());
  const cwd = join(temp, directory.name);
  const report = JSON.parse(await readFile(join(cwd, 'export-report.json'), 'utf8'));
  assert.equal(report.target, target);
  const project = JSON.parse(await readFile(join(cwd, report.projectFile), 'utf8'));
  assert.ok(project.forms.length);
  console.log(target + ' archive generated with passport');

  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' };
  if (target === 'php') execFileSync('php', ['-r', 'exit(extension_loaded("pdo_sqlite") && extension_loaded("mbstring") ? 0 : 1);']);
  else {
    execFileSync('npm', ['install', '--no-audit', '--no-fund'], { cwd, env, stdio: 'inherit' });
    execFileSync('npm', ['run', 'build'], { cwd, env, stdio: 'inherit' });
    // Loopback-only HTTP test; the generated app still uses secure cookies in production by default.
    env.WB_INSECURE_COOKIES = '1';
  }
  const php = (code, ...args) => execFileSync('php', ['-r', code, ...args], { cwd, env, encoding: 'utf8' });
  const config = join(cwd, 'data/config.php');
  const buildConfig = join(cwd, 'data/build-config.php');
  let legacyConfig;
  if (target === 'php') {
    // Open the legacy fixture in its original layout from the first request.
    // The fresh package contains both files, with credentials kept separately.
    assert.deepEqual(Object.keys(JSON.parse(php("echo json_encode(require 'data/config.php');"))).sort(),
      ['secret', 'setupTokenHash']);
    assert.ok(JSON.parse(php("echo json_encode(require 'data/build-config.php');")).defaultLocale);
    legacyConfig = php(`
      $settings = array_replace(require 'data/build-config.php', require 'data/config.php');
      echo "<?php return " . var_export($settings, true) . ";";
    `);
    await writeFile(config, legacyConfig);
    await rm(buildConfig);
  }
  const address = 'http://127.0.0.1:8176';
  const command = target === 'php'
    ? ['php', '-d', 'opcache.enable_cli=0', '-S', '127.0.0.1:8176']
    : [process.execPath, './node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '8176'];
  async function startServer() {
    server = spawn(command[0], command.slice(1), { cwd, env, stdio: 'inherit' });
    for (let i = 0; i < 80; i++) {
      try {
        if ((await fetch(address, { signal: AbortSignal.timeout(1000) })).ok) return;
      } catch { /* The dedicated test process may still be starting. */ }
      await new Promise(resolve => setTimeout(resolve, 250));
    }
    assert.fail(target + ' server did not start');
  }
  await startServer();
  const client = await browser.newPage();
  for (const path of ['/', '/ru/', '/contact/']) {
    const response = await client.goto(address + path);
    assert.equal(response?.status(), 200, path);
    await client.locator('main').waitFor();
  }
  const form = client.locator('form.wb-form').first();
  await form.locator('[name="name"]').fill('Release test');
  await form.locator('[name="email"]').fill('verify@example.test');
  const marker = 'Baddyy server export verification';
  await form.locator('[name="message"]').fill(marker);
  await form.locator('[name="consent"]').check();
  await new Promise(resolve => setTimeout(resolve, 3200));
  const sending = client.waitForResponse(r => r.url().endsWith(target === 'php' ? '/api/form.php' : '/api/lead') && r.request().method() === 'POST');
  await form.locator('button[type="submit"]').click();
  const response = await sending;
  assert.equal(response.status(), 200, await response.text());
  assert.equal((await response.json()).ok, true);
  const saved = target === 'php'
    ? JSON.parse(execFileSync('python3', ['-c', 'import sqlite3,sys; print(sqlite3.connect(sys.argv[1]).execute("SELECT data FROM leads").fetchone()[0])', join(cwd, 'data/site.sqlite')], { encoding: 'utf8' }))
    : JSON.parse(await readFile(join(cwd, 'data/leads.json'), 'utf8'))[0].data;
  assert.equal(saved.message, marker);
  console.log(target + ' production files served both languages and stored the submitted lead');
  if (target === 'php') {
    const store = join(cwd, 'data/site.sqlite');
    const bootstrap = "require 'inc/bootstrap.php'; ";
    const readRuntime = () => JSON.parse(php(bootstrap + `
      echo json_encode([
        'secret' => wb_config('secret'),
        'setupTokenHash' => wb_config('setupTokenHash'),
        'locale' => wb_config('defaultLocale'),
        'baseUrl' => wb_config('baseUrl'),
        'route' => wb_item_url('articles', 'example', 'en'),
        'users' => wb_users(),
        'integrations' => wb_integrations(),
        'items' => wb_store()->items('articles'),
        'leads' => wb_store()->leads()
      ]);
    `));
    const fresh = readRuntime();
    assert.equal(fresh.locale, 'en');
    assert.ok(fresh.secret && fresh.setupTokenHash);
    const backup = php(bootstrap + `
      wb_save_users([['login' => 'release-admin', 'role' => 'admin', 'hash' => password_hash('local-test-password', PASSWORD_DEFAULT), 'created' => gmdate('c')]]);
      wb_kv_set_json('sys.integrations', ['gaId' => 'G-LOCALTEST']);
      wb_store()->saveItem(['id' => 'live-item', 'collection' => 'articles', 'slug' => 'example', 'data' => ['title' => 'Live article']]);
      echo wb_backup('before-update');
    `);
    const backupPath = join(cwd, 'data/backups', backup);
    const dbBefore = await readFile(store);
    const backupBefore = await readFile(backupPath);
    const legacy = readRuntime();
    assert.equal(legacy.locale, fresh.locale);
    assert.equal(legacy.route, '/articles/example/');
    const oldSitemap = await client.request.get(address + '/sitemap.php');
    assert.equal(oldSitemap.status(), 200);
    assert.match(await oldSitemap.text(), /<loc>[^<]*\/ru\/contact\/<\/loc>/);

    const updateZip = join(temp, 'update.zip');
    const staging = join(temp, 'update');
    await writeFile(updateZip, Buffer.from(update));
    execFileSync('unzip', ['-tq', updateZip]);
    execFileSync('unzip', ['-q', updateZip, '-d', staging]);
    const [updateRoot] = await readdir(staging);
    const payload = join(staging, updateRoot);
    const contents = execFileSync('unzip', ['-Z1', updateZip], { encoding: 'utf8' }).trim().split('\n');
    for (const path of ['config.php', 'site.sqlite', 'store.json', 'backups/']) {
      assert.ok(!contents.some(entry => entry.startsWith(updateRoot + '/data/' + path)), path);
    }
    await cp(payload, cwd, { recursive: true });
    assert.equal(await readFile(config, 'utf8'), legacyConfig);
    assert.deepEqual(await readFile(store), dbBefore);
    assert.deepEqual(await readFile(backupPath), backupBefore);

    // Follow the deployment instructions so cached PHP scripts and settings are reloaded.
    const stopped = once(server, 'exit');
    server.kill();
    await stopped;
    await startServer();
    const updated = readRuntime();
    assert.deepEqual(updated, {
      ...legacy, locale: 'ru', baseUrl: 'https://updated.example.test',
      route: '/en/articles/example/'
    });
    for (const path of ['/', '/en/', '/contact/', '/en/contact/']) {
      assert.equal((await client.goto(address + path))?.status(), 200, path);
      await client.locator('main').waitFor();
    }
    const login = await client.goto(address + '/admin/?p=login');
    assert.equal(login?.status(), 200);
    await client.locator('input[name="login"]').fill('release-admin');
    await client.locator('input[name="password"]').fill('local-test-password');
    await Promise.all([
      client.waitForURL('**/admin/?p=dashboard'),
      client.locator('form[action="?p=login"] button').click()
    ]);
    const sitemap = await client.request.get(address + '/sitemap.php');
    assert.equal(sitemap.status(), 200);
    assert.match(await sitemap.text(), /https:\/\/updated\.example\.test\/en\/contact\//);
    console.log('PHP update applied over a running legacy install: new locale, routes and sitemap; preserved credentials, SQLite leads, items, overrides and backup');
  }
} finally {
  server?.kill();
  await browser.close();
  app.close();
  await rm(entry, { force: true });
  await rm(temp, { recursive: true, force: true });
}
