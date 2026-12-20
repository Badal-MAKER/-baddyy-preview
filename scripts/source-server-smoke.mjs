// Run with Node, PHP CLI, unzip, Python 3 and Playwright (local or NODE_PATH).
// Usage: node scripts/source-server-smoke.mjs php [--json | --sprint]
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { execFileSync, spawn, spawnSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer as createViteServer } from 'vite';
import { verifyShop } from './lib/verify-sprint.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const target = process.argv[2];
const sprint = process.argv.includes('--sprint');
const json = process.argv.includes('--json');
const port = Number(process.env.BADDYY_SERVER_PORT || 8176);
assert.ok(['php', 'next'].includes(target));
assert.ok(!json || target === 'php');
const temp = await mkdtemp(join(tmpdir(), 'baddyy-source-export-'));
let browser;
let server;
try {
  const vite = await createViteServer({ server: { middlewareMode: true, ws: false, watch: null }, appType: 'custom' });
  let bytes, update, secrets;
  try {
    await vite.ssrLoadModule('/src/catalogue/index.ts');
    const { blankTemplate, templateById } = await vite.ssrLoadModule('/src/core/index.ts');
    const { exportZip } = await vite.ssrLoadModule('/src/export/index.ts');
    const { verifyProjectExport } = await vite.ssrLoadModule('/src/export/archive-validation.js');
    const site = sprint ? templateById('sprint').build({ locales: ['en', 'ru'] }) : blankTemplate(['en', 'ru']);
    // The SPRINT flagship runs with its live /admin on both servers.
    const options = { badge: false, admin: target === 'php' || sprint };
    ({ zip: bytes, secrets } = exportZip(site, target, options));
    await verifyProjectExport(bytes, { target, update: false });
    const corrupt = bytes.slice();
    corrupt[0] = 0;
    await assert.rejects(verifyProjectExport(corrupt, { target, update: false }));
    if (target === 'php' && !sprint) {
      site.meta.baseUrl = 'https://updated.example.test';
      site.meta.defaultLocale = 'ru';
      site.meta.name = 'Updated site';
      update = exportZip(site, target, options, { language: 'en', qaErrors: 0, update: true }).zip;
      await verifyProjectExport(update, { target, update: true });
    }
  } finally {
    await vite.close();
  }
  browser = await chromium.launch();
  const zip = join(temp, target + '.zip');
  await writeFile(zip, Buffer.from(bytes));
  execFileSync('unzip', ['-tq', zip]);
  execFileSync('unzip', ['-q', zip, '-d', temp]);
  const [directory] = (await readdir(temp, { withFileTypes: true })).filter(entry => entry.isDirectory());
  const cwd = join(temp, directory.name);
  const report = JSON.parse(await readFile(join(cwd, 'export-report.json'), 'utf8'));
  assert.equal(report.target, target);
  const project = JSON.parse(await readFile(join(cwd, report.projectFile), 'utf8'));
  if (sprint) assert.equal(project.meta.templateId,'sprint');
  else assert.ok(project.forms.length);
  console.log(target + ' archive generated with passport');

  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' };
  const phpOptions = json && !process.env.BADDYY_PHP_PRECONFIGURED
    ? ['-n', '-d', 'extension=mbstring', '-d', 'session.save_path='+temp] : [];
  if (target === 'php') execFileSync('php', [...phpOptions,'-r',
    'exit(extension_loaded("pdo_sqlite") === '+(json ? 'false' : 'true')+' && extension_loaded("mbstring") ? 0 : 1);']);
  else {
    execFileSync('npm', ['install', '--include=dev', '--no-audit', '--no-fund'], { cwd, env, stdio: 'inherit' });
    env.NODE_ENV = 'production';
    execFileSync('npm', ['run', 'build'], { cwd, env, stdio: 'inherit' });
    // Loopback-only HTTP test; the generated app still uses secure cookies in production by default.
    env.WB_INSECURE_COOKIES = '1';
  }
  const php = (code, ...args) => execFileSync('php', [...phpOptions,'-r', code, ...args], { cwd, env, encoding: 'utf8' });
  const config = join(cwd, 'data/config.php');
  const buildConfig = join(cwd, 'data/build-config.php');
  let legacyConfig;
  if (target === 'php' && !sprint) {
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
  const address = 'http://127.0.0.1:'+port;
  const command = target === 'php'
    ? ['php', ...phpOptions, '-d', 'opcache.enable_cli=0', '-S', '127.0.0.1:'+port]
    : [process.execPath, './node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', String(port)];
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
  const client = await browser.newPage({locale:'en-US',viewport:{width:390,height:844}});
  if (sprint) {
    const errors = [];
    client.on('pageerror',error=>errors.push(error.message));
    assert.equal((await client.goto(address))?.status(),200);
    await verifyShop(client);
    assert.deepEqual(errors,[]);
    console.log(target+' SPRINT production shop and checkout verified');
    if (target === 'next') {
      // Flagship: a text edited in the live /admin is on the public site at once and after a restart (persistent data).
      const token = secrets.find(secret => secret.label === '/admin setup token')?.value;
      assert.ok(token);
      const admin = await browser.newPage({locale:'en-US'});
      assert.equal((await admin.goto(address + '/admin'))?.status(), 200);
      await admin.locator('input[name="token"]').fill(token);
      await admin.locator('input[name="login"]').fill('flagship-admin');
      await admin.locator('input[name="password"]').fill('flagship-password-1');
      await admin.locator('form button').click();
      await admin.locator('input[name="token"]').waitFor({ state: 'detached' });
      await admin.goto(address + '/admin?p=pages');
      await admin.locator('form:has(input[name^="t|"])').waitFor();
      const home = await (await fetch(address + '/')).text();
      const fields = admin.locator('input[name^="t|"][name$="|en"]');
      let field, before;
      for (let i = 0; i < await fields.count() && !field; i++) {
        const value = await fields.nth(i).inputValue();
        if (/^[^<>&"']{4,80}$/.test(value) && home.includes(value)) [field, before] = [fields.nth(i), value];
      }
      assert.ok(field, 'an English text field of the home page shown on the site');
      const marker = 'Flagship edit ' + Date.now().toString(36);
      assert.ok(!home.includes(marker));
      await field.fill(marker);
      await Promise.all([admin.waitForURL(url => url.searchParams.get('ok') === '1'), admin.locator('form:has(input[name^="t|"]) button').last().click()]);
      const shown = async () => (await (await fetch(address + '/')).text()).includes(marker);
      assert.ok(await shown(), 'the /admin edit is visible on the site');
      assert.ok((await readFile(join(cwd, 'data/content.json'), 'utf8')).includes(marker), 'saved to the persistent data directory');
      assert.ok(!(await readFile(join(cwd, 'content/site.json'), 'utf8')).includes(marker), 'the shipped seed stays as exported');
      await admin.close();
      const restarted = once(server, 'exit');
      server.kill();
      await restarted;
      await startServer();
      assert.ok(await shown(), 'the /admin edit survives a restart');
      // Every place that showed the old text now shows the edit (rendered HTML and the React payload alike).
      const count = (text, part) => text.split(part).length - 1;
      const after = await (await fetch(address + '/')).text();
      assert.equal(count(after, before), count(home, before) - count(after, marker), 'the edit replaced the old text');
      console.log(target + ' SPRINT flagship: /admin edit visible on the site and after a restart');
    }
    await client.close();
  } else {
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
    const saved = json ? JSON.parse(await readFile(join(cwd,'data/store.json'),'utf8')).leads[0].data
      : target === 'php'
      ? JSON.parse(execFileSync('python3', ['-c', 'import sqlite3,sys; print(sqlite3.connect(sys.argv[1]).execute("SELECT data FROM leads").fetchone()[0])', join(cwd, 'data/site.sqlite')], { encoding: 'utf8' }))
      : JSON.parse(await readFile(join(cwd, 'data/leads.json'), 'utf8'))[0].data;
    assert.equal(saved.message, marker);
    console.log(target + ' production files served both languages and stored the submitted lead');
    if (target === 'php') {
      const store = join(cwd, json ? 'data/store.json' : 'data/site.sqlite');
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
      const preflight = join(payload,'inc/preflight.php');
      const check = () => JSON.parse(execFileSync('php',[...phpOptions,preflight,cwd],{encoding:'utf8'}));
      const manifest = join(cwd,'data/deployment.json');
      const prior = JSON.parse(await readFile(manifest,'utf8'));
      const plan = check();
      assert.equal(plan.storage,json ? 'json' : 'sqlite');
      assert.ok(plan.obsoleteGeneratedFiles.includes('ru/contact/index.php'));
      assert.ok(!plan.obsoleteGeneratedFiles.includes('data/config.php'));
      await writeFile(manifest,JSON.stringify({...prior,schema:99}));
      assert.throws(check,/Storage schema migration/);
      await writeFile(manifest,JSON.stringify(prior));
      const siteFile = join(cwd,'data/site.json');
      const oldSite = await readFile(siteFile,'utf8');
      await writeFile(siteFile,JSON.stringify({...JSON.parse(oldSite),id:'wrong-project'}));
      assert.throws(check,/different project/);
      await writeFile(siteFile,oldSite);
      assert.equal(plan.core.compatible,true);
      assert.deepEqual([plan.conflicts,plan.modifiedByOwner],[[],[]]);
      // A server core of another major version is refused before anything is written.
      const updateManifest = join(payload,'data/deployment.json');
      const shipped = await readFile(updateManifest,'utf8');
      await writeFile(updateManifest,JSON.stringify({...JSON.parse(shipped),core:'2.0.0'}));
      assert.throws(check,/Incompatible server core/);
      await writeFile(updateManifest,shipped);
      const applyUpdate = (...flags) => {
        const r = spawnSync('php',[...phpOptions,join(payload,'inc/apply-update.php'),cwd,...flags],{encoding:'utf8'});
        return {code:r.status,report:JSON.parse(r.stdout)};
      };
      // A page changed on the live server is never overwritten: the update stops and lists it.
      const page = join(cwd,'index.php');
      const ownerPage = await readFile(page,'utf8');
      await writeFile(page,ownerPage+'<!-- owner edit -->');
      assert.deepEqual(check().coreConflicts,['index.php']);
      const refused = applyUpdate('--keep-modified');
      assert.equal(refused.code,2);
      assert.match(refused.report.error,/index\.php/);
      assert.match(await readFile(page,'utf8'),/owner edit/);
      assert.equal(await readFile(siteFile,'utf8'),oldSite);
      await writeFile(page,ownerPage);
      const applied = applyUpdate();
      assert.equal(applied.code,0,JSON.stringify(applied.report));
      assert.equal(applied.report.applied,true);
      assert.match(applied.report.database,/before-update/);
      assert.equal(await readFile(join(cwd,applied.report.backup,'files/data/site.json'),'utf8'),oldSite);
      assert.deepEqual(check().replace,[]);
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
      if (json) {
        const workers = Array.from({length:12}, (_, i) => {
          const child = spawn('php',[...phpOptions,'-r',bootstrap + `
            $store = wb_store();
            $store->set('parallel.' . $argv[1], $argv[1]);
            $store->addLead('parallel', ['worker' => $argv[1]]);
          `,String(i)],{cwd,stdio:'inherit'});
          return once(child,'exit');
        });
        for (const state of await Promise.all(workers)) assert.deepEqual(state,[0,null]);
        const data = JSON.parse(await readFile(store,'utf8'));
        assert.equal(data.leads.filter(lead=>lead.form==='parallel').length,workers.length);
        for (let i=0;i<workers.length;i++) assert.equal(data.kv['parallel.'+i],String(i));
      }
      console.log('PHP update verified with '+(json ? 'JSON and concurrent writers' : 'SQLite'));
    }
  }
} finally {
  server?.kill();
  await browser?.close();
  await rm(temp, { recursive: true, force: true });
}
