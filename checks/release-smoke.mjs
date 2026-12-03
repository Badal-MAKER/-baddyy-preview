import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium, webkit } from 'playwright';

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2'
};
async function serve(root) {
  const directory = resolve(root);
  const server = createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      let file = resolve(directory, '.' + pathname);
      if (file !== directory && !file.startsWith(directory + sep)) {
        res.writeHead(404).end();
        return;
      }
      if ((await stat(file)).isDirectory()) file = join(file, 'index.html');
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  return { url: 'http://127.0.0.1:' + server.address().port, close: () => server.close() };
}

async function checkShell(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'All 297', exact: true }).waitFor({ timeout: 30000 });
  assert.equal(await page.getByRole('button', { name: /^Use template:/ }).count(), 297);
  await page.waitForFunction(() => {
    const img = document.querySelector('header .baddyy-logo img');
    return img?.complete && img.naturalWidth > 0;
  });
  assert.equal(await page.locator('header').evaluate(el => getComputedStyle(el).flexWrap), 'nowrap');
  assert.equal(await page.locator('header').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
  assert.equal(await page.locator('.baddyy-ws').isVisible(), false);
  const exportPlans = page.getByRole('list', { name: 'Minimum export plan' });
  assert.deepEqual(await exportPlans.getByRole('listitem').allTextContents(), [
    'HTML + Tailwind · Free', 'PHP/SQLite · Pro', 'Next.js · Studio'
  ]);
  await page.getByRole('banner').getByRole('button', { name: 'Plans', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: /plans/i });
  await dialog.waitFor();
  await dialog.getByRole('button', { name: 'Close' }).click();
}

const scratch = await mkdtemp(join(tmpdir(), 'baddyy-smoke-'));
const servers = [];
const browsers = [];
try {
  const app = await serve('.');
  servers.push(app);
  const engine = process.env.BADDYY_BROWSER === 'webkit' ? webkit : chromium;
  const browser = await engine.launch();
  browsers.push(browser);
  const compact = await browser.newPage({ locale: 'en-US', viewport: { width: 360, height: 780 } });
  await checkShell(compact, app.url);
  await compact.close();
  console.log('Mobile shell, 297 catalogue cards, logo and plans verified');

  let page = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  await page.goto(app.url, { waitUntil: 'domcontentloaded' });
  const picks = page.locator('.baddyy-task-picks');
  await picks.getByRole('heading', { name: 'Start with a task' }).waitFor();
  assert.equal(await picks.locator('a[data-catalogue-demo]').count(), 13);
  const exampleLink = picks.getByRole('link', { name: 'HTML export example', exact: true });
  const proofPage = await page.request.get(new URL(await exampleLink.getAttribute('href'), app.url).href);
  assert.equal(proofPage.status(), 200);
  assert.match(await proofPage.text(), /baddyy-html-example\.zip/);
  const exampleZip = await page.request.get(app.url + '/examples/baddyy-html-example.zip');
  assert.equal(exampleZip.status(), 200);
  assert.equal((await exampleZip.body()).subarray(0, 4).toString('hex'), '504b0304');
  await page.getByRole('button', { name: 'Medical 24', exact: true }).click();
  const reservation = picks.getByRole('link', { name: /Show a menu and reservation enquiry/ });
  const shareUrl = await reservation.getAttribute('href');
  await reservation.click();
  const bookingDemo = page.getByRole('dialog', { name: 'Demo: ATELIER TABLE', exact: true });
  await bookingDemo.waitFor();
  await bookingDemo.getByLabel('Close', { exact: true }).click();
  await page.waitForURL(url => !url.searchParams.has('demo'));
  const shared = await browser.newPage({ locale: 'en-US' });
  await shared.goto(shareUrl, { waitUntil: 'domcontentloaded' });
  const sharedDemo = shared.getByRole('dialog', { name: 'Demo: ATELIER TABLE', exact: true });
  await sharedDemo.waitFor();
  await sharedDemo.getByLabel('Close', { exact: true }).click();
  await shared.waitForURL(url => !url.searchParams.has('demo'));
  await shared.close();
  assert.equal(await page.getByRole('button', { name: /^Use template:/ }).count(), 297);
  console.log('All 13 task routes displayed; niche switch, shareable demo and cleared link on close verified');
  await page.getByRole('button', { name: /^View demo:/ }).first().click();
  const demo = page.getByRole('dialog', { name: /^Demo:/ });
  await demo.locator('iframe').waitFor();
  await demo.getByLabel('Close', { exact: true }).click();
  await page.close();
  const editorContext = await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  page = await editorContext.newPage();
  await page.goto(app.url, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Starter skeleton', exact: true }).click();
  const editorHeader = page.getByRole('banner');
  const theme = page.getByRole('button', { name: 'Theme', exact: true });
  const seo = page.getByRole('button', { name: 'SEO', exact: true });
  const menu = page.getByRole('button', { name: /Site menu/ });
  const font = page.getByRole('combobox', { name: 'font heading', exact: true });
  const description = 'Release check: edited search description.';
  const menuLabel = 'Release check navigation';

  await theme.click();
  await font.selectOption('system-serif');
  await seo.click();
  const descriptionField = page.getByRole('textbox', { name: 'Description', exact: true });
  await page.evaluate(async () => {
    const { g: getState } = await import('/assets/index-BIh05mbW.js');
    const storage = getState().platform.storage;
    const original = storage.set;
    storage.set = async (key, value) => {
      if (key.startsWith('project-') && key !== 'projects-index') throw new Error('Simulated storage failure');
      return original.call(storage, key, value);
    };
    window.reviewRestoreStorage = () => { storage.set = original; };
  });
  await descriptionField.fill(description);
  const retry = editorHeader.getByRole('button', { name: 'Not saved — retry', exact: true });
  await retry.waitFor();
  assert.equal(await descriptionField.inputValue(), description);
  await page.evaluate(() => {
    window.reviewRestoreStorage();
    delete window.reviewRestoreStorage;
  });
  await retry.click();
  await editorHeader.getByRole('status').getByText('saved', { exact: true }).waitFor();
  console.log('Storage failure preserved the edit and retry saved it');
  await menu.click();
  await page.getByRole('textbox', { name: 'Item label', exact: true }).first().fill(menuLabel);
  const duplicates = page.getByRole('button', { name: 'Duplicate page', exact: true });
  const pageButtons = page.locator('ul').filter({ has: page.getByRole('group', { name: 'Page actions', exact: true }) }).locator(':scope > li > button');
  await pageButtons.first().waitFor();
  const initialPages = await pageButtons.count();
  await duplicates.click();
  await pageButtons.nth(initialPages).waitFor();
  await editorHeader.getByRole('status').getByText('saved', { exact: true }).waitFor();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'My projects (1/2)', exact: true }).waitFor();
  await page.getByRole('button', { name: 'Open', exact: true }).click();
  await pageButtons.nth(initialPages).waitFor();
  assert.equal(await pageButtons.count(), initialPages + 1);
  await theme.click();
  assert.equal(await font.inputValue(), 'system-serif');
  await menu.click();
  assert.equal(await page.getByRole('textbox', { name: 'Item label', exact: true }).first().inputValue(), menuLabel);
  await editorHeader.getByRole('button', { name: 'Export', exact: true }).click();
  assert.equal(await page.getByText('Export passport', { exact: true }).count(), 3);
  page.once('dialog', dialog => dialog.accept());
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export ZIP', exact: true }).click();
  const archive = join(scratch, 'site.zip');
  await (await downloading).saveAs(archive);
  execFileSync('unzip', ['-tq', archive]);
  execFileSync('unzip', ['-q', archive, '-d', scratch]);

  const entries = await readdir(scratch, { withFileTypes: true });
  const dirs = entries.filter(entry => entry.isDirectory());
  assert.equal(dirs.length, 1);
  const exported = join(scratch, dirs[0].name);
  const passport = JSON.parse(await readFile(join(exported, 'export-report.json'), 'utf8'));
  const paths = execFileSync('unzip', ['-Z1', archive], { encoding: 'utf8' }).trim().split('\n')
    .filter(path => !path.endsWith('/')).map(path => path.slice(dirs[0].name.length + 1)).sort();
  assert.equal(passport.target, 'html');
  assert.equal(passport.projectFile, 'src/site.json');
  assert.deepEqual(passport.files, paths);
  const project = JSON.parse(await readFile(join(exported, passport.projectFile), 'utf8'));
  assert.equal(project.pages.length, initialPages + 1);
  assert.equal(project.pages.find(page => page.slug === '').description.en, description);
  assert.equal(project.theme.fonts.heading, 'system-serif');
  assert.equal(project.navigation[0].label.en, menuLabel);
  const home = await readFile(join(exported, 'index.html'), 'utf8');
  assert.ok(home.includes(description));
  assert.ok(home.includes(menuLabel));
  console.log('Page, theme, SEO and navigation survived reload and were included in the export');

  const host = await serve(exported);
  servers.push(host);
  for (const path of ['/', '/ru/', '/assets/site.css', '/assets/site.js']) {
    const response = await page.request.get(host.url + path);
    assert.equal(response.status(), 200, path);
    assert.ok((await response.body()).length > 0, path);
  }

  await page.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).click();
  const projectList = page.getByRole('heading', { name: 'My projects (1/2)', exact: true });
  await projectList.waitFor();
  const wrong = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Import ZIP', exact: true }).click();
  await (await wrong).setFiles({ name: 'broken.zip', mimeType: 'application/zip', buffer: Buffer.from('broken') });
  await page.getByText(/Could not read the ZIP/).waitFor();
  assert.equal(await projectList.isVisible(), true);

  const choosing = page.waitForEvent('filechooser');
  await page.getByRole('button', { name: 'Import ZIP', exact: true }).click();
  await (await choosing).setFiles(archive);
  await page.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).waitFor({ timeout: 20000 });
  await page.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).click();
  await page.getByRole('heading', { name: 'My projects (2/2)', exact: true }).waitFor();
  await page.close();
  page = await editorContext.newPage();
  await page.goto(app.url, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'My projects (2/2)', exact: true }).waitFor();
  await page.getByText('2 of 2 project slots used.', { exact: false }).waitFor();
  await page.getByRole('link', { name: 'Go to my projects' }).waitFor();
  await page.getByRole('banner').getByRole('button', { name: 'Key', exact: true }).click();
  const license = page.getByRole('dialog', { name: 'Licence activation', exact: true });
  await license.getByText(/Free does not require a key/).waitFor();
  await license.getByRole('textbox', { name: 'Licence key' }).fill('WSB1.invalid.invalid');
  await license.getByRole('alert').getByText(/Paste the complete key/).waitFor();
  assert.equal(await license.getByRole('button', { name: 'Activate', exact: true }).isEnabled(), false);
  await license.getByRole('button', { name: 'Close' }).click();
  await page.getByRole('banner').getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByText(/Online checkout is currently unavailable/).waitFor();
  console.log('HTML ZIP, static hosting, import round trip, persistence, licence copy and Free limit verified');
  // Produce a real legacy archive in the old editor, before export passports existed.
  const oldApp = await serve('.legacy-baddyy');
  servers.push(oldApp);
  const oldPage = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  await oldPage.goto(oldApp.url, { waitUntil: 'domcontentloaded' });
  await oldPage.getByRole('button', { name: 'Starter skeleton', exact: true }).click();
  await oldPage.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
  oldPage.once('dialog', dialog => dialog.accept());
  const oldDownload = oldPage.waitForEvent('download');
  await oldPage.getByRole('button', { name: 'Export ZIP', exact: true }).click();
  const oldArchive = join(scratch, 'baddyy-legacy.zip');
  await (await oldDownload).saveAs(oldArchive);
  await oldPage.close();
  const oldFiles = execFileSync('unzip', ['-Z1', oldArchive], { encoding: 'utf8' }).trim().split('\n');
  assert.equal(oldFiles.some(path => path.endsWith('/export-report.json')), false);
  const oldProjectPath = oldFiles.find(path => path.endsWith('/src/site.json'));
  assert.ok(oldProjectPath);
  const oldJson = execFileSync('unzip', ['-p', oldArchive, oldProjectPath]);
  const oldProject = JSON.parse(oldJson);

  const migration = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  await migration.goto(app.url, { waitUntil: 'domcontentloaded' });
  async function chooseFile(name, file) {
    const event = migration.waitForEvent('filechooser');
    await migration.getByRole('button', { name, exact: true }).click();
    await (await event).setFiles(file);
  }

  // A valid ZIP container with an invalid editable project must not add a project.
  const broken = join(scratch, 'schema-error.zip');
  const fixture = join(scratch, 'invalid-archive');
  await mkdir(join(fixture, 'src'), { recursive: true });
  await writeFile(join(fixture, 'src/site.json'), 'null');
  execFileSync('zip', ['-q', broken, 'src/site.json'], { cwd: fixture });
  await chooseFile('Import ZIP', broken);
  await migration.getByRole('status').filter({ hasText: /expected|received|object/i }).waitFor();
  assert.equal(await migration.getByRole('heading', { name: /My projects/ }).count(), 0);

  async function checkImportedCopy(original) {
    await migration.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
    const saving = migration.waitForEvent('download');
    await migration.getByRole('button', { name: 'Save site.json', exact: true }).click();
    const file = await (await saving).path();
    const imported = JSON.parse(await readFile(file, 'utf8'));
    assert.notEqual(imported.id, original.id);
    assert.equal(imported.meta.name, original.meta.name);
    assert.deepEqual(imported.pages, original.pages);
    assert.deepEqual(imported.theme, original.theme);
    assert.deepEqual(imported.navigation, original.navigation);
    await migration.getByRole('banner').getByRole('button', { name: 'Projects', exact: true }).click();
    return imported.id;
  }

  await chooseFile('Import ZIP', oldArchive);
  const zipId = await checkImportedCopy(oldProject);
  await migration.getByRole('heading', { name: 'My projects (1/2)', exact: true }).waitFor();
  await chooseFile('Import site.json', { name: 'legacy.site.json', mimeType: 'application/json', buffer: oldJson });
  const jsonId = await checkImportedCopy(oldProject);
  assert.notEqual(zipId, jsonId);
  await migration.getByRole('heading', { name: 'My projects (2/2)', exact: true }).waitFor();
  console.log('Legacy ZIP and JSON imported as distinct editable copies; invalid project archive rejected');
  if (process.env.BADDYY_BROWSER === 'chromium') {
    const example = structuredClone(oldProject);
    example.meta.name = 'Baddyy HTML Example';
    example.seo.organization.name = example.meta.name;
    example.seo.organization.email = '';
    example.seo.organization.phone = '';
    example.forms = [];
    const homePage = example.pages.find(page => page.slug === '');
    homePage.title = { en: 'Baddyy HTML Example', ru: 'Пример HTML из Baddyy' };
    homePage.description = {
      en: 'An editable, bilingual static website exported by webstudio Baddyy.',
      ru: 'Редактируемый двуязычный статический сайт, экспортированный из webstudio Baddyy.'
    };
    example.pages = [homePage];
    example.navigation = example.navigation.filter(link => link.href === '/');
    homePage.sections = homePage.sections.filter(section => ['hero', 'features'].includes(section.type));
    if (example.layout.header) delete example.layout.header.props.cta;
    if (example.layout.footer) {
      example.layout.footer.props.columns = example.layout.footer.props.columns
        .map(column => ({ ...column, links: column.links.filter(link => link.href === '/') }))
        .filter(column => column.links.length);
    }
    const hero = homePage.sections.find(section => section.type === 'hero');
    hero.props.eyebrow = { en: 'webstudio Baddyy', ru: 'webstudio Baddyy' };
    hero.props.heading = homePage.title;
    hero.props.subheading = homePage.description;
    delete hero.props.primaryCta;
    delete hero.props.secondaryCta;
    const features = homePage.sections.find(section => section.type === 'features');
    if (features) {
      features.props.heading = { en: 'What this export contains', ru: 'Что входит в экспорт' };
      features.props.intro = { en: 'This sample runs as static HTML. It has no submission form.', ru: 'Этот пример работает как статический HTML. Формы для заявок нет.' };
      features.props.items = [
        { icon: 'shield', title: { en: 'Site files', ru: 'Файлы сайта' }, text: { en: 'HTML, CSS, JavaScript and the illustrations used on this page.', ru: 'HTML, CSS, JavaScript и иллюстрации с этой страницы.' } },
        { icon: 'bolt', title: { en: 'Two languages', ru: 'Два языка' }, text: { en: 'English and Russian pages are included in the same ZIP.', ru: 'Русская и английская версии входят в один ZIP.' } },
        { icon: 'users', title: { en: 'Editable project', ru: 'Редактируемый проект' }, text: { en: 'Import the ZIP back into Baddyy to edit the site.', ru: 'Импортируйте ZIP обратно в Baddyy, чтобы изменить сайт.' } }
      ];
    }
    if (example.layout.header) example.layout.header.props.logoText = { en: 'Baddyy Example', ru: 'Пример Baddyy' };

    const sample = await browser.newPage({ locale: 'en-US', acceptDownloads: true });
    await sample.goto(app.url, { waitUntil: 'domcontentloaded' });
    const picker = sample.waitForEvent('filechooser');
    await sample.getByRole('button', { name: 'Import site.json', exact: true }).click();
    await (await picker).setFiles({ name: 'example.site.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(example)) });
    await sample.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
    sample.once('dialog', dialog => dialog.accept());
    const download = sample.waitForEvent('download');
    await sample.getByRole('button', { name: 'Export ZIP', exact: true }).click();
    const file = 'baddyy-html-example.zip';
    await (await download).saveAs(file);
    execFileSync('unzip', ['-tq', file]);
    const contents = execFileSync('unzip', ['-Z1', file], { encoding: 'utf8' }).trim().split('\n');
    assert.ok(contents.some(path => path.endsWith('/export-report.json')));
    const index = contents.find(path => path.split('/').length === 2 && path.endsWith('/index.html'));
    assert.ok(index);
    assert.match(execFileSync('unzip', ['-p', file, index], { encoding: 'utf8' }), /Baddyy HTML Example/);
    const verified = join(scratch, 'verified-example');
    await mkdir(verified);
    execFileSync('unzip', ['-q', file, '-d', verified]);
    const exampleDirectory = join(verified, index.split('/')[0]);
    const proofHost = await serve(exampleDirectory);
    servers.push(proofHost);
    const localUrls = new Set(['/', '/ru/']);
    for (const route of ['/', '/ru/']) {
      const response = await sample.request.get(proofHost.url + route);
      assert.equal(response.status(), 200, route);
      for (const [, url] of (await response.text()).matchAll(/(?:href|src)="([^"]*)"/g)) {
        if (url.startsWith('/') && !url.startsWith('//')) localUrls.add(url);
      }
    }
    for (const url of localUrls) {
      const response = await sample.request.get(proofHost.url + url);
      assert.equal(response.status(), 200, url);
    }
    console.log('Public example ZIP verified at the web root: ' + localUrls.size + ' routes and resources');
    await sample.close();
  }

} finally {
  await Promise.all(browsers.map(browser => browser.close()));
  servers.forEach(server => server.close());
  await rm(scratch, { recursive: true, force: true });
}
