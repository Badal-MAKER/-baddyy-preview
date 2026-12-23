import {checkSoiree} from './soiree-smoke.mjs';
import { checkPrismBeauty } from "./prism-beauty-smoke.mjs";
import { checkObjectMobile } from './object-mobile-smoke.mjs';
import { checkFieldStandard } from './field-standard-smoke.mjs';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { createServer } from 'node:http';
import { once } from 'node:events';
import { mkdir, mkdtemp, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { execFileSync } from 'node:child_process';
import { chromium, webkit } from 'playwright';
import { checkSprint } from './sprint-smoke.mjs';
import { checkTradeDesk } from './trade-desk-smoke.mjs';
import { checkForgefield } from './forgefield-smoke.mjs';
import { checkLearnify } from './learnify-smoke.mjs';
import { checkClarity } from './clarity-smoke.mjs';

const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript',
  '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2'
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

async function openHomeTools(page) {
  const toggle = page.getByRole('button', {name:'Other ways to start', exact:true});
  await toggle.waitFor();
  if (await toggle.getAttribute('aria-expanded') === 'false') await toggle.click();
}

async function checkShell(page, url) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'All 301 templates', exact: true }).waitFor({ timeout: 30000 });
  assert.equal(await page.locator('.baddyy-home-featured').getByRole('button', { name: /^View demo:/ }).count(), 5);
  await page.waitForFunction(() => {
    const img = document.querySelector('header .baddyy-logo img');
    return img?.complete && img.naturalWidth > 0;
  });
  assert.equal(await page.locator('header').evaluate(el => getComputedStyle(el).flexWrap), 'nowrap');
  assert.equal(await page.locator('header').evaluate(el => el.scrollWidth <= el.clientWidth + 1), true);
  const brand = page.locator('header .baddyy-logo img');
  assert.equal(await brand.getAttribute('alt'), 'Baddy site builder');
  assert.match(await brand.getAttribute('src'), /baddyy-(?:brand\.jpg|logo\.svg)/);
  assert.equal(await brand.evaluate(img => {
    const {width,height} = img.parentElement.getBoundingClientRect();
    return width > height * 4 && width <= innerWidth;
  }), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await page.getByRole('banner').getByRole('button', { name: 'Plans', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: /plans/i });
  await dialog.waitFor();
  await dialog.getByRole('button', { name: 'Close' }).click();
}

async function checkStorageStalls(browser, url) {
  const context = await browser.newContext({
    locale:'en-US',viewport:{width:390,height:844},hasTouch:true,isMobile:true,
  });
  await context.route(/^https:/, route => route.abort());
  try {
    const page = await context.newPage();
    await page.route('**/assets/index-Be38G5pi.js', route => route.abort());
    await page.goto(url, {waitUntil:'domcontentloaded'});
    const startup = page.locator('#baddyy-startup');
    await startup.getByText('Opening Baddy site builder…', {exact:true}).waitFor();
    assert.equal(await page.locator('body').evaluate(body=>getComputedStyle(body).backgroundColor),'rgb(255, 255, 255)');
    await startup.getByRole('link',{name:/Retry/}).waitFor({timeout:10000});
    await page.unroute('**/assets/index-Be38G5pi.js');

    await page.addInitScript(() => {
      const open = IDBFactory.prototype.open;
      IDBFactory.prototype.open = () => ({});
      window.restoreDatabaseOpen = () => { IDBFactory.prototype.open = open; };
    });
    await page.reload({waitUntil:'domcontentloaded'});
    await page.getByText(/Could not read projects on this device/).waitFor({timeout:10000});
    await page.getByRole('heading',{level:2}).first().waitFor();
    await page.evaluate(() => window.restoreDatabaseOpen());
    await page.getByRole('button',{name:'Retry loading projects',exact:true}).tap();
    await page.getByRole('button',{name:'Retry loading projects',exact:true}).waitFor({state:'hidden'});
    await openHomeTools(page);
    await page.getByRole('button',{name:'Starter skeleton',exact:true}).tap();
    await page.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).tap();
    const projectList = page.getByRole('heading',{name:'My projects (1/2)',exact:true});
    await projectList.waitFor();

    await page.evaluate(() => {
      const transaction = IDBDatabase.prototype.transaction;
      IDBDatabase.prototype.transaction = function(store, mode) {
        if (mode !== 'readwrite') return transaction.apply(this,arguments);
        return {
          objectStore: () => ({get: () => ({})}),
          abort() { window.stalledTransactionAborted = true; },
        };
      };
      window.restoreProjectRead = () => { IDBDatabase.prototype.transaction = transaction; };
    });
    const remove = page.getByRole('button',{name:'Delete',exact:true});
    await remove.tap();
    const dialog = page.getByRole('dialog',{name:'Delete project?',exact:true});
    const confirm = dialog.getByRole('button',{name:'Delete',exact:true});
    await confirm.tap();
    await dialog.getByRole('button',{name:'Close',exact:true}).filter({hasText:'Close'}).tap();
    await dialog.waitFor({state:'hidden'});
    await remove.tap();
    await dialog.getByRole('alert').getByText(/Browser storage did not respond/).waitFor({timeout:10000});
    await projectList.waitFor();
    assert.equal(await page.evaluate(() => window.stalledTransactionAborted),true);
    await page.evaluate(() => window.restoreProjectRead());
    await dialog.getByRole('button',{name:'Retry deletion',exact:true}).tap();
    await dialog.waitFor({state:'hidden'});
    await projectList.waitFor({state:'hidden'});
    assert.equal(await page.locator('.baddyy-home-recent').count(),0);
    await page.getByRole('button',{name:/^Choose a template/}).tap();
    await page.getByRole('searchbox',{name:'Search',exact:true}).waitFor();
  } finally {
    await context.close();
  }
}

async function checkRemoval(browser, url) {
  const context = await browser.newContext({
    locale:'en-US',viewport:{width:390,height:844},hasTouch:true,isMobile:true,
  });
  try {
    const page = await context.newPage();
    await page.goto(url,{waitUntil:'domcontentloaded'});
    await openHomeTools(page);
    await page.getByRole('button',{name:'Starter skeleton',exact:true}).tap();
    await page.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).tap();
    const heading=page.getByRole('heading',{name:'My projects (1/2)',exact:true});
    await heading.waitFor();
    await page.getByRole('button',{name:'Copy',exact:true}).tap();
    await page.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).tap();
    const two = page.getByRole('heading',{name:'My projects (2/2)',exact:true});
    await two.waitFor();
    const copy = page.getByRole('listitem').filter({has:page.getByRole('button',{name:/\(copy\)/})});
    const remove = copy.getByRole('button',{name:'Delete',exact:true});
    const dialog = page.getByRole('dialog',{name:'Delete project?',exact:true});
    const confirm = dialog.getByRole('button',{name:'Delete',exact:true});
    const data = await page.evaluate(async () => {
      const {g:getState}=await import('/assets/index-BIh05mbW.js');
      const {projects,platform}=getState();
      const {id}=projects.find(project=>project.name.endsWith(' (copy)'));
      await platform.storage.set('snapshots-'+id,'[]');
      const body=await platform.storage.get('project-'+id);
      return {id,body};
    });
    await remove.tap();
    await dialog.getByRole('button',{name:'Cancel',exact:true}).tap();
    await dialog.waitFor({state:'hidden'});
    await two.waitFor();

    await page.evaluate(() => {
      const original = IDBObjectStore.prototype.delete;
      IDBObjectStore.prototype.delete = function(key) {
        if (String(key).startsWith('snapshots-')) throw new Error('Simulated transaction failure');
        return original.call(this,key);
      };
      window.restoreDelete = () => { IDBObjectStore.prototype.delete = original; };
    });
    await remove.tap();
    await confirm.tap();
    await dialog.getByRole('alert').getByText('Could not delete the project. Try again.').waitFor();
    assert.deepEqual(await page.evaluate(async ({id,body}) => {
      const {g:getState}=await import('/assets/index-BIh05mbW.js');
      const {storage}=getState().platform;
      return [
        (await storage.get('project-'+id))===body,
        await storage.get('snapshots-'+id),
        (await storage.listProjects()).some(project=>project.id===id)
      ];
    },data),[true,'[]',true]);
    await page.evaluate(() => window.restoreDelete());

    const other=await context.newPage();
    await other.goto(url,{waitUntil:'domcontentloaded'});
    const otherHeading=other.getByRole('heading',{name:'My projects (2/2)',exact:true});
    await otherHeading.waitFor();
    await confirm.tap();
    await dialog.waitFor({state:'hidden'});
    await heading.waitFor();
    await otherHeading.waitFor({state:'hidden'});
    await other.getByRole('heading',{name:'My projects (1/2)',exact:true}).waitFor();
    assert.deepEqual(await page.evaluate(async ({id,body}) => {
      const {g:getState}=await import('/assets/index-BIh05mbW.js');
      const {storage}=getState().platform;
      const stale=await storage.saveProject(id,{body,record:{name:'Stale edit'}});
      return [stale.status,await storage.get('project-'+id),await storage.get('snapshots-'+id)];
    },data),['missing',null,null]);
    await page.reload({waitUntil:'domcontentloaded'});
    await heading.waitFor();
    assert.equal(await copy.count(),0);
  } finally {
    await context.close();
  }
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
  await checkSoiree(browser, app.url, serve);
  await checkSprint(browser, app.url);
  await checkClarity(browser, app.url);
  await checkLearnify(browser, app.url, true);
  await checkTradeDesk(browser, app.url, true);
  await checkFieldStandard(browser, app.url);
  await checkObjectMobile(browser, app.url);
  await checkPrismBeauty(browser, app.url);
  await checkForgefield(browser, app.url, true);
  console.log('SPRINT catalogue, editor, cart, delivery and offline HTML at 390 px verified');
  for (const width of [320, 360, 390, 430, 768, 1280]) {
    const compact = await browser.newPage({ locale: 'en-US', viewport: { width, height: 780 } });
    await checkShell(compact, app.url);
    await compact.close();
  }
  console.log('Mobile and desktop shell, five featured templates, logo and plans verified');
  await checkStorageStalls(browser, app.url);
  console.log('Startup fallback and recovery from stalled database open and project deletion verified');
  await checkRemoval(browser, app.url);
  console.log('Project deletion, cancellation, transaction rollback, retry and stale-tab protection verified');

  let page = await browser.newPage({ locale: 'en-US', viewport: { width: 390, height: 780 }, acceptDownloads: true });
  const previews = new Set();
  page.on('request', request => {
    if (request.url().includes('/thumbnails/')) previews.add(request.url());
  });
  await page.goto(app.url, { waitUntil: 'domcontentloaded' });
  const exampleLink = page.getByRole('link', { name: 'See an example ZIP', exact: true });
  const proofPage = await page.request.get(new URL(await exampleLink.getAttribute('href'), app.url).href);
  assert.equal(proofPage.status(), 200);
  assert.match(await proofPage.text(), /baddyy-prism-beauty\.zip/);
  const prismZip = await page.request.get(app.url + '/examples/baddyy-prism-beauty.zip');
  assert.equal(prismZip.status(), 200);
  assert.equal((await prismZip.body()).subarray(0, 4).toString('hex'), '504b0304');
  const prismFinder = await page.request.get(app.url + '/examples/prism-beauty-html/ru/finder/');
  assert.equal(prismFinder.status(), 200);
  assert.match(await prismFinder.text(), /<h1>Подбор ухода/);
  const exampleZip = await page.request.get(app.url + '/examples/baddyy-html-example.zip');
  assert.equal(exampleZip.status(), 200);
  assert.equal((await exampleZip.body()).subarray(0, 4).toString('hex'), '504b0304');
  // The featured deck renders once the catalogue has loaded (after the hero cover).
  await page.locator('#templates img').nth(4).waitFor();
  assert.equal(await page.locator('#templates img').count(), 5);
  assert.equal(await page.locator('iframe').count(), 0);
  assert.ok(previews.size <= 6);
  const heroDemo = page.locator('#home-template-demo');
  assert.match(await heroDemo.locator('img').getAttribute('src'), /\/thumbnails\/prism-beauty\.webp\?v=/);
  assert.match(await heroDemo.innerText(), /PRISM BEAUTY · Store[\s\S]*Find your routine/);
  await heroDemo.click();
  const heroDialog = page.getByRole('dialog', {name:'Demo: PRISM BEAUTY', exact:true});
  await heroDialog.frameLocator('iframe').getByRole('heading', {name:'Skin Finder', exact:true}).waitFor();
  await heroDialog.getByLabel('Close', {exact:true}).click();
  await heroDialog.waitFor({state:'hidden'});
  await page.waitForFunction(() => document.activeElement?.id === 'home-template-demo');

  const categories = page.getByRole('navigation', {name:'Template categories'});
  const categoryLinks = categories.getByRole('link');
  assert.equal(await categoryLinks.count(), 13);
  const memberships = await page.evaluate(async () => {
    const { b5: templates } = await import('/assets/index-BIh05mbW.js');
    return templates.map(({category, secondaryCategory}) => ({category, secondaryCategory}));
  });
  const counts = await categoryLinks.evaluateAll(links => links.map(link => ({
    niche: new URL(link.href).searchParams.get('niche'),
    count: Number(link.querySelector('.baddyy-niche-count').textContent)
  })));
  for (const {niche, count} of counts) {
    assert.ok(niche);
    assert.equal(count, memberships.filter(template =>
      template.category === niche || template.secondaryCategory === niche).length, niche);
  }
  const inventory = await page.evaluate(async () => {
    const { b5: templates } = await import('/assets/index-BIh05mbW.js');
    return templates.map(template => template.id).sort();
  });
  assert.equal(new Set(inventory).size, 301);
  assert.ok(inventory.includes('clarity-clinic'));
  assert.ok(inventory.includes('learnify'));
  assert.ok(inventory.includes('mendeleev-trade'));
  const fingerprint = createHash('sha256').update(inventory.filter(id => !['solis-med','lumin-dental','medcore-tech','prism-flow','forma-atelier','nova-pulse-landing','solaris-riviera','aura-skyline','clarity-clinic','learnify','mendeleev-trade','forgefield','field-standard','object-mobile','prism-beauty','crumb-field','volume-studio','fieldstand-exhibits','gridform-energy','common-hours','dockline','priboy-restaurant','vector-b2b','shop-street-pulse','vibe-cart','neo-labs','botanical-alchemy','archive-objects','urbankey','forma-homes','sola-quarter','solstice-pulse','vela-nila','mono-volt','azulejo-mar','koji','arcline','aurelia-medical','aura-skyline','chroma-live','forma-atelier','lumin-dental','medcore-tech','nova-pulse-landing','prism-flow','soiree-atelier','solaris-riviera','solis-med','valmont-palace'].includes(id)).join('\n')).digest('hex');
  assert.equal(fingerprint, '895642a7624367d263de340cc05618e0b1634240f0c676fda5835be03ae0a2b8');
  assert.equal((await page.request.get(app.url + '/assets/catalogue-2026/thumbnails/clinic.webp')).status(), 404);
  const retiredDemo = await browser.newPage({locale:'en-US'});
  await retiredDemo.goto(app.url + '/?demo=template%3Aclinic', {waitUntil:'domcontentloaded'});
  await retiredDemo.getByRole('button', {name:'All 301 templates', exact:true}).waitFor();
  assert.equal(await retiredDemo.getByRole('dialog').count(), 0);
  await retiredDemo.close();

  const approved = await browser.newPage({locale:'en-US', viewport:{width:390,height:844}});
  for (const [name,niche] of [['CURRENTS / 27','events'],['VESPER LAB','ecommerce']]) {
    await approved.goto(app.url + '/?view=templates&niche=' + niche + '&q=' + encodeURIComponent(name));
    await approved.getByRole('button',{name:'View demo: '+name,exact:true}).click();
    const demo = approved.getByRole('dialog');
    await demo.getByRole('button',{name:'Phone 390',exact:true}).click();
    const frame = demo.frameLocator('iframe');
    const art = frame.locator('.bd-approved-art');
    await art.waitFor({state:'attached'});
    assert.ok(await art.evaluate(async image => { await image.decode(); return image.naturalWidth > 0; }));
    assert.equal(await frame.locator('html').evaluate(html => html.scrollWidth <= html.clientWidth),true);
    if (niche === 'events') {
      await frame.getByRole('button',{name:'19 JUN',exact:true}).click();
      await frame.getByText(/Real-time payment networks/).waitFor();
      await frame.locator('.bd-current-agenda').getByRole('link',{name:'Get a pass'}).click();
      assert.equal(await frame.locator('html').evaluate(() => location.hash),'#request');
    } else {
      await frame.getByRole('button',{name:'Morning',exact:true}).click();
      await frame.getByRole('heading',{name:'Daylight Emulsion'}).waitFor();
      await frame.getByRole('button',{name:'Add to bag'}).click();
      assert.match(await frame.locator('[data-bag-total]').textContent(),/36/);
      await frame.getByRole('button',{name:'Remove one'}).click();
      await frame.getByText('Your bag is empty.').waitFor();
    }
    await demo.getByRole('button',{name:'Use template',exact:true}).click();
    await approved.getByRole('button',{name:'Choose Simple start',exact:true}).click();
    await approved.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).waitFor();
    const id = await approved.evaluate(async () => (await import('/assets/index-BIh05mbW.js')).g().site.meta.templateId);
    assert.equal(id, niche === 'events' ? 'currents-27' : 'vesper-lab');
  }
  await approved.close();



  await categories.locator('a[href*="niche=landing"]').click();
  for (const name of ['MOVEFORM','МЕДЛЕННЫЙ АРХИВ','BATCH','CLEAR DESK','TONE ROOM']) {
    await page.getByRole('button', {name:'View demo: ' + name, exact:true}).waitFor();
  }
  await page.goBack();
  await categories.locator('a[href*="niche=education"]').click();
  for (const name of ['KILN SCHOOL','PARLO STUDIO','PROOF CLUB','SHIFT CAMPUS','NORTHBRIDGE ONLINE']) {
    await page.getByRole('button', {name:'View demo: ' + name, exact:true}).waitFor();
  }
  await page.goBack();
  await categories.locator('a[href*="niche=linkinbio"]').click();
  for (const name of ['SESSION ROOM','FRAME BOOK','FIELD NOTES','OBJECT DROP','GET IN TOUCH']) {
    await page.getByRole('button', {name:'View demo: ' + name, exact:true}).waitFor();
  }
  await page.goBack();
  const agencyLink = categories.getByRole('link', {name:'Agency / services 25', exact:true});
  await agencyLink.click();
  await page.getByText('1–6 of 25', {exact:true}).waitFor();
  for (const name of ['AURA STUDIO','MONO // VOLT','POP-ARCADE STUDIO','Imprint Office','Flow Frame','Signal Metric']) {
    await page.getByRole('button', {name:'View demo: ' + name, exact:true}).waitFor();
  }
  await page.goBack();
  await categories.locator('a[href*="niche=realestate"]').click();
  for (const name of ['AURA SKYLINE','SOLARIS RIVIERA','VALMONT // PALACE','UrbanKey','FORMA PROPERTY','SOLA']) {
    await page.getByRole('button', {name:'View demo: ' + name, exact:true}).waitFor();
  }
  await page.goBack();
  await categories.getByRole('link', {name:'B2B 26', exact:true}).click();
  await page.waitForURL(url => url.searchParams.get('niche') === 'b2b');
  await page.getByText('1–6 of 26', {exact:true}).waitFor();
  await page.goBack();
  await categories.waitFor();

  const logoHome = page.getByRole('banner').getByRole('link', { name:/^(?:webstudio Baddyy|Baddy site builder)$/ });
  await page.goto(app.url + '/?view=templates&niche=b2b&page=2');
  await logoHome.focus();
  await page.keyboard.press('Enter');
  await page.waitForURL(url => !url.searchParams.has('view') && !url.searchParams.has('niche'));
  await page.locator('#start-title').waitFor();
  await page.waitForFunction(() => scrollY === 0);
  await page.waitForFunction(() => document.activeElement?.id === 'start-title');
  assert.equal(await page.locator('#start-title').evaluate(heading => getComputedStyle(heading).outlineStyle), 'none');




  await page.getByRole('button', { name: /^Choose a template/ }).click();
  const search = page.getByRole('searchbox', { name: 'Search', exact: true });
  const niches = page.getByRole('combobox', { name: 'Niches', exact: true });
  await search.waitFor();
  assert.equal(await niches.locator('option').count(), 14);
  assert.equal(await page.locator('#templates li').count(), 6);
  await page.getByText('1–6 of 301', {exact:true}).waitFor();
  await niches.selectOption('b2b');
  await page.getByText('1–6 of 26', {exact:true}).waitFor();
  await page.getByRole('button', {name:'Next', exact:true}).click();
  await page.getByText('7–12 of 26', {exact:true}).waitFor();
  await page.reload({waitUntil:'domcontentloaded'});
  await page.getByText('7–12 of 26', {exact:true}).waitFor();
  await search.fill('ALLOY DESK');
  const alloy = page.getByRole('button', {name:'View demo: ALLOY DESK', exact:true});
  await alloy.waitFor();
  await alloy.click();
  const demo = page.getByRole('dialog', { name: 'Demo: ALLOY DESK', exact:true });
  await demo.locator('iframe').waitFor();
  await demo.getByRole('button', {name:/^Phone/}).click();
  assert.equal(await demo.getByRole('button', {name:/^Phone/}).getAttribute('aria-pressed'), 'true');
  await demo.getByLabel('Close', {exact:true}).click();
  await demo.waitFor({state:'hidden'});
  assert.equal(await search.inputValue(), 'ALLOY DESK');
  assert.equal(await niches.inputValue(), 'b2b');
  await alloy.click();
  await demo.waitFor();
  await page.goBack();
  await page.waitForURL(url => !url.searchParams.has('demo') && url.searchParams.get('q') === 'ALLOY DESK');
  await demo.waitFor({state:'hidden'});
  await page.waitForFunction(() => document.querySelector('input[type="search"]')?.value === 'ALLOY DESK');
  await search.fill('definitely-no-such-template');
  await page.getByText('No templates found', {exact:true}).waitFor();
  await page.getByRole('button', {name:'Clear search and niche'}).click();
  const language = page.getByRole('button', {name:'Language', exact:true});
  await language.click();
  const ruSearch = page.getByRole('searchbox', {name:'Поиск', exact:true});
  for (const query of ['калькулятор','запись','логистика']) {
    await ruSearch.fill(query);
    await page.locator('#templates li').first().waitFor();
  }
  const shared = await browser.newPage({ locale: 'en-US' });
  await shared.goto(app.url + '/?demo=agency#templates', { waitUntil: 'domcontentloaded' });
  await shared.getByRole('dialog', { name: 'Demo: WAYWORD', exact:true }).waitFor();
  await shared.goto(app.url + '/?demo=horeca#templates', { waitUntil: 'domcontentloaded' });
  const sharedDemo = shared.getByRole('dialog', { name: 'Demo: ATELIER TABLE', exact: true });
  await sharedDemo.waitFor();
  await sharedDemo.getByLabel('Close', { exact: true }).click();
  await shared.waitForURL(url => !url.searchParams.has('demo') && url.searchParams.get('niche') === 'horeca');
  await shared.getByRole('button', {name:/^View demo:/}).first().click();
  const selectedDemo = shared.getByRole('dialog', {name:/^Demo:/});
  await selectedDemo.getByRole('button', {name:'Use template', exact:true}).click();
  await shared.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  const projectsButton = shared.getByRole('banner').getByRole('button', {name:'Projects', exact:true});
  await projectsButton.click();
  await shared.getByRole('button', {name:/^Continue editing ·/}).waitFor();
  await shared.close();
  console.log('Search, niche selection, pagination, old demo links and return from demo verified');
  await page.close();
  const editorContext = await browser.newContext({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  page = await editorContext.newPage();
  await page.goto(app.url, { waitUntil: 'domcontentloaded' });
  await openHomeTools(page);
  await page.getByRole('button', { name: 'Starter skeleton', exact: true }).click();
  const editorHeader = page.getByRole('banner');
  const theme = page.getByRole('button', { name: 'Theme', exact: true });
  const seo = page.getByRole('button', { name: 'SEO', exact: true });
  const menu = page.getByRole('button', { name: /Site menu/ });
  const font = page.getByRole('combobox', { name: 'Heading font', exact: true });
  const description = 'Release check: edited search description.';
  const menuLabel = 'Release check navigation';

  await theme.click();
  await font.selectOption('system-serif');
  await seo.click();
  const descriptionField = page.getByRole('textbox', { name: 'Description', exact: true });
  await page.evaluate(async () => {
    const { g: getState } = await import('/assets/index-BIh05mbW.js');
    const storage = getState().platform.storage;
    const original = storage.saveProject;
    storage.saveProject = async () => { throw new Error('Simulated storage failure'); };
    window.reviewRestoreStorage = () => { storage.saveProject = original; };
  });
  await descriptionField.fill(description);
  const retry = editorHeader.getByRole('button', { name: 'Not saved — retry', exact: true });
  await retry.waitFor();
  assert.equal(await descriptionField.inputValue(), description);
  const unexpected = [];
  const watch = download => unexpected.push(download);
  page.on('download', watch);
  await page.getByRole('button',{name:'Download HTML',exact:true}).click();
  await page.getByText(/Export failed: Export stopped/).waitFor();
  await page.getByRole('button',{name:'Export transfer',exact:true}).click();
  await page.getByText(/Transfer error: Export stopped/).waitFor();
  await editorHeader.getByRole('button',{name:'Export',exact:true}).click();
  await page.getByRole('button',{name:'Export ZIP',exact:true}).click();
  await page.getByText('Export stopped. Save the current project and try again.',{exact:true}).waitFor();
  await page.getByRole('button',{name:'Save site.json',exact:true}).click();
  await page.getByText('Export stopped. Save the current project and try again.',{exact:true}).waitFor();
  assert.equal(unexpected.length,0);
  page.off('download',watch);

  await page.evaluate(() => {
    window.reviewRestoreStorage();
    delete window.reviewRestoreStorage;
  });
  await retry.click();
  await editorHeader.getByRole('status').getByText('saved', { exact: true }).waitFor();
  console.log('Storage failure preserved the edit and retry saved it');
  const revisionCheck = await page.evaluate(async () => {
    const app = await import('/assets/index-BIh05mbW.js');
    const storage = app.g().platform.storage;
    const original = storage.saveProject;
    const initial = structuredClone(app.g().site);
    let started, release;
    const entered = new Promise(resolve => { started = resolve; });
    const gate = new Promise(resolve => { release = resolve; });
    storage.saveProject = async (...args) => {
      started();
      await gate;
      return original(...args);
    };
    const attempted = app.captureSavedExport().then(()=>false,()=>true);
    await entered;
    const edited = structuredClone(initial);
    edited.meta.name += ' changed during save';
    await app.e(edited);
    storage.saveProject = original;
    release();
    const rejected = await attempted;
    const afterOldWrite = app.g().saving;
    await app.e(initial);
    const saved = await app.captureSavedExport();
    await saved.verify();
    const disk = app.g().platform.storage;
    const raw = await disk.get('project-'+initial.id);
    const conflict = await disk.saveProject(initial.id,{expectedBody:'older revision',body:'stale overwrite'});
    return {rejected,afterOldWrite,conflict:conflict.status,unchanged:raw===await disk.get('project-'+initial.id)};
  });
  assert.deepEqual(revisionCheck,{rejected:true,afterOldWrite:'saving',conflict:'conflict',unchanged:true});

  await menu.click();
  await page.getByRole('textbox', { name: 'Item label', exact: true }).first().fill(menuLabel);
  // Simple start: page actions stay out of the way; «+ Page» is shown and switches on Flexible editing (free on every plan). Hiding a section must survive a reload.
  const pageButtons = page.locator('ul').filter({ has: page.getByRole('group', { name: 'Page actions', exact: true }) }).locator(':scope > li > button');
  await pageButtons.first().waitFor();
  const initialPages = await pageButtons.count();
  assert.equal(await page.getByRole('button', { name: 'Duplicate page', exact: true }).count(), 0);
  assert.equal(await page.getByRole('button', { name: '+ Page', exact: true }).count(), 1);
  const heroRow = page.getByRole('button', { name: /^Hero/ }).first();
  const hideSection = page.getByRole('checkbox', { name: 'Hide section', exact: true });
  await heroRow.click();
  assert.equal(await page.getByRole('button', { name: 'Duplicate', exact: true }).count(), 0);
  await hideSection.check();
  await editorHeader.getByRole('status').getByText('saved', { exact: true }).waitFor();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'My projects (1/2)', exact: true }).waitFor();
  await page.getByRole('button', { name: /^Continue editing ·/ }).click();
  await pageButtons.first().waitFor();
  assert.equal(await pageButtons.count(), initialPages);
  await heroRow.click();
  assert.equal(await hideSection.isChecked(), true);
  await hideSection.uncheck();
  await editorHeader.getByRole('status').getByText('saved', { exact: true }).waitFor();
  await theme.click();
  assert.equal(await font.inputValue(), 'system-serif');
  await menu.click();
  assert.equal(await page.getByRole('textbox', { name: 'Item label', exact: true }).first().inputValue(), menuLabel);
  await editorHeader.getByRole('button', { name: 'Export', exact: true }).click();
  assert.equal(await page.getByText('Export passport', { exact: true }).count(), 3);
  const downloading = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export ZIP', exact: true }).click();
  const approval = page.locator('.baddyy-action-dialog[open]');
  await Promise.race([downloading, approval.waitFor()]);
  if (await approval.isVisible()) await approval.getByRole('button', {name:'Continue'}).click();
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
  assert.equal(project.pages.length, initialPages);
  assert.ok(project.pages.every(page => page.sections.every(section => !section.hidden)));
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
  await openHomeTools(page);
  await page.getByRole('button', { name: 'Import project', exact: true }).click();
  await (await wrong).setFiles({ name: 'broken.zip', mimeType: 'application/zip', buffer: Buffer.from('broken') });
  await page.getByText(/Could not read the ZIP/).waitFor();
  assert.equal(await projectList.isVisible(), true);

  const choosing = page.waitForEvent('filechooser');
  await openHomeTools(page);
  await page.getByRole('button', { name: 'Import project', exact: true }).click();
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
  await page.getByRole('banner').getByRole('button', { name: 'Plans', exact: true }).click();
  await page.getByRole('button', { name: 'Enter a licence key', exact: true }).click();
  const license = page.getByRole('dialog', { name: 'Licence activation', exact: true });
  await license.getByText(/Free does not require a key/).waitFor();
  await license.getByRole('textbox', { name: 'Licence key' }).fill('WSB1.invalid.invalid');
  await license.getByRole('alert').getByText(/Paste the complete key/).waitFor();
  assert.equal(await license.getByRole('button', { name: 'Activate', exact: true }).isEnabled(), false);
  await license.getByRole('button', { name: 'Close' }).click();
  await page.getByText(/Online checkout is currently unavailable/).waitFor();
  console.log('HTML ZIP, static hosting, import round trip, persistence, licence copy and Free limit verified');
  // Produce a real legacy archive in the old editor, before export passports existed.
  const oldApp = await serve('.legacy-baddyy');
  servers.push(oldApp);
  const oldPage = await browser.newPage({ locale: 'en-US', viewport: { width: 1280, height: 900 }, acceptDownloads: true });
  await oldPage.goto(oldApp.url, { waitUntil: 'domcontentloaded' });
  const retiredProject = await oldPage.evaluate(async () => {
    const { b5: oldCatalogue } = await import('/assets/index-BIh05mbW.js');
    const clinic = oldCatalogue.find(template => template.id === 'clinic');
    return { ...clinic.build({locales:['en','ru']}), id:'prj_retired_clinic_regression' };
  });
  assert.equal(retiredProject.meta.templateId, 'clinic');
  const restored = await browser.newPage({locale:'en-US'});
  await restored.goto(app.url, {waitUntil:'domcontentloaded'});
  await restored.getByRole('button', {name:'All 301 templates', exact:true}).waitFor();
  await restored.evaluate(async project => {
    const { g: getState } = await import('/assets/index-BIh05mbW.js');
    const storage = getState().platform.storage;
    const {id, meta} = project;
    await storage.set('project-' + id, JSON.stringify(project));
    await storage.set('projects-index', JSON.stringify([{id, name:meta.name, templateId:meta.templateId, updatedAt:meta.updatedAt}]));
  }, retiredProject);
  await restored.reload({waitUntil:'domcontentloaded'});
  await restored.getByRole('button', {name:/^Continue editing ·/}).click();
  await restored.getByRole('banner').getByRole('button', {name:'Projects',exact:true}).waitFor();
  assert.equal(await restored.evaluate(async () => {
    const { g: getState } = await import('/assets/index-BIh05mbW.js');
    return getState().site.meta.templateId;
  }), 'clinic');
  await restored.close();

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
  async function chooseFile(file) {
    await openHomeTools(migration);
    const event = migration.waitForEvent('filechooser');
    await migration.getByRole('button', { name:'Import project', exact: true }).click();
    await (await event).setFiles(file);
  }

  // A valid ZIP container with an invalid editable project must not add a project.
  const broken = join(scratch, 'schema-error.zip');
  const fixture = join(scratch, 'invalid-archive');
  await mkdir(join(fixture, 'src'), { recursive: true });
  await writeFile(join(fixture, 'src/site.json'), 'null');
  execFileSync('zip', ['-q', broken, 'src/site.json'], { cwd: fixture });
  await chooseFile(broken);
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

  await chooseFile(oldArchive);
  const zipId = await checkImportedCopy(oldProject);
  await migration.getByRole('heading', { name: 'My projects (1/2)', exact: true }).waitFor();
  await chooseFile({ name: 'legacy.site.json', mimeType: 'application/json', buffer: oldJson });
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
    await openHomeTools(sample);
    await sample.getByRole('button', { name: 'Import project', exact: true }).click();
    await (await picker).setFiles({ name: 'example.site.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(example)) });
    await sample.getByRole('banner').getByRole('button', { name: 'Export', exact: true }).click();
    const download = sample.waitForEvent('download');
    await sample.getByRole('button', { name: 'Export ZIP', exact: true }).click();
    const approval = sample.locator('.baddyy-action-dialog[open]');
    await Promise.race([download, approval.waitFor()]);
    if (await approval.isVisible()) await approval.getByRole('button', {name:'Continue'}).click();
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
