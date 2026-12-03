import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { execFileSync, spawn } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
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
await writeFile(entry, editor + '\nexport { Gr as archiveForTest };\n', { flag: 'wx' });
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
  const bytes = await page.evaluate(async ({ target, entry }) => {
    const { g: state } = await import('/assets/index-BIh05mbW.js');
    const { archiveForTest } = await import('/' + entry);
    return Array.from(archiveForTest(state().site, target, { badge: false, admin: false }, 0).zip);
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
  const address = 'http://127.0.0.1:8176';
  const command = target === 'php'
    ? ['php', '-S', '127.0.0.1:8176']
    : [process.execPath, './node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '8176'];
  server = spawn(command[0], command.slice(1), { cwd, env, stdio: 'inherit' });
  let ready = false;
  for (let i = 0; i < 80 && !ready; i++) {
    try { ready = (await fetch(address, { signal: AbortSignal.timeout(1000) })).ok; }
    catch { /* The dedicated test process may still be starting. */ }
    if (!ready) await new Promise(resolve => setTimeout(resolve, 250));
  }
  assert.ok(ready, target + ' server did not start');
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
} finally {
  server?.kill();
  await browser.close();
  app.close();
  await rm(entry, { force: true });
  await rm(temp, { recursive: true, force: true });
}
