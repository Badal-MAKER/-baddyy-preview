import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { execFileSync, spawn } from 'node:child_process';
import { cp, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { chromium } from 'playwright';
import { verifyShop } from './sprint-smoke.mjs';
const TEMPLATE_COUNT = Number(process.env.BADDYY_TEMPLATE_COUNT || 272); // main: 272; source-сборки: 274

const target = process.argv[2];
const sprint = process.argv.includes('--sprint');
const json = process.argv.includes('--json');
const port = Number(process.env.BADDYY_SERVER_PORT || 8176);
assert.ok(['php', 'next'].includes(target));
const root = resolve('.');
const temp = await mkdtemp(join(tmpdir(), 'baddyy-export-'));
const entry = 'assets/.server-export-test-'+port+'.mjs';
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
  if (sprint) {
    await page.getByRole('button',{name:`All ${TEMPLATE_COUNT} templates`,exact:true}).click();
    await page.getByRole('searchbox',{name:'Search',exact:true}).fill('SPRINT');
    await page.getByRole('button',{name:'View demo: SPRINT',exact:true}).click();
    await page.getByRole('button',{name:'Use template',exact:true}).click();
    await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  } else {
    await page.getByRole('button',{name:'Other ways to start',exact:true}).click();
    await page.getByRole('button',{name:'Starter skeleton',exact:true}).click();
  }
  await page.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).waitFor();
  const { bytes, update } = await page.evaluate(async ({ target, entry, sprint }) => {
    const { g: state } = await import('/assets/index-BIh05mbW.js');
    const { archiveForTest, updateForTest } = await import('/' + entry);
    const site = structuredClone(state().site);
    const options = { badge: false, admin: target === 'php' };
    const {verifyProjectExport} = await import('/assets/catalogue-2026/project-archive.js');
    const archive = archiveForTest(site, target, options, 0).zip;
    await verifyProjectExport(archive,{target,update:false});
    const corrupt = archive.slice();
    corrupt[0] = 0;
    let rejected = false;
    try { await verifyProjectExport(corrupt,{target,update:false}); }
    catch { rejected = true; }
    if (!rejected) throw Error('Corrupted local ZIP header accepted');
    const bytes = Array.from(archive);
    if (target !== 'php' || sprint) return { bytes };
    site.meta.baseUrl = 'https://updated.example.test';
    site.meta.defaultLocale = 'ru';
    site.meta.name = 'Updated site';
    const delta = updateForTest(site, options, 0).zip;
    await verifyProjectExport(delta,{target,update:true});
    return { bytes, update: Array.from(delta) };
  }, { target, entry, sprint });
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
  if (sprint) assert.equal(project.meta.templateId,'sprint');
  else assert.ok(project.forms.length);
  console.log(target + ' archive generated with passport');

  const env = { ...process.env, NEXT_TELEMETRY_DISABLED: '1' };
  const phpOptions = json && !process.env.BADDYY_PHP_PRECONFIGURED
    ? ['-n', '-d', 'extension=mbstring', '-d', 'session.save_path='+temp] : [];
  if (target === 'php') execFileSync('php', [...phpOptions,'-r',
    'exit(extension_loaded("pdo_sqlite") === '+(json ? 'false' : 'true')+' && extension_loaded("mbstring") ? 0 : 1);']);
  else {
    execFileSync('npm', ['install', '--no-audit', '--no-fund'], { cwd, env, stdio: 'inherit' });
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
  await browser.close();
  app.close();
  await rm(entry, { force: true });
  await rm(temp, { recursive: true, force: true });
}
