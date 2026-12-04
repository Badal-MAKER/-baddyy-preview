import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium, webkit, devices} from 'playwright';

const root = process.cwd();
const server = createServer(async (request, response) => {
  try {
    const path = new URL(request.url, 'http://localhost').pathname;
    const file = resolve(root, '.' + (path === '/' ? '/index.html' : path));
    if (!file.startsWith(root + sep)) return response.writeHead(404).end();
    const type = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.woff2':'font/woff2','.json':'application/json'}[extname(file)];
    const bytes = await readFile(file);
    response.writeHead(200, {'Content-Type': type || 'application/octet-stream'}).end(bytes);
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const url = 'http://127.0.0.1:' + server.address().port;
try {
  const engine = process.env.BADDYY_WEBKIT ? webkit : chromium;
  const browser = await engine.launch({executablePath:process.env.BADDYY_WEBKIT_EXECUTABLE || undefined});
  try {
    for (const id of ['orbit-pulse-explorer','vesper-lab','pop-arcade-studio','catalogue-five-tool-calibration']) {
      const ctx = await browser.newContext({...devices['iPhone 13'],locale:'en-US',reducedMotion:'reduce',acceptDownloads:true});
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(url + '/?demo=' + id);
      await page.getByRole('button',{name:'Use template',exact:true}).click();
      const chooser = page.getByRole('dialog',{name:'Choose an editing mode'});
      await chooser.waitFor();
      await chooser.getByRole('button',{name:'Choose Simple start',exact:true}).click();
      const tabs = page.getByRole('navigation',{name:'Editor',exact:true});
      await tabs.waitFor();
      await tabs.getByRole('button',{name:'Structure',exact:true}).click();
      assert.equal(await tabs.getByRole('button',{name:'Structure',exact:true}).getAttribute('aria-pressed'),'true');
      await tabs.getByRole('button',{name:'Panels',exact:true}).click();
      await tabs.getByRole('button',{name:'Canvas',exact:true}).click();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= 390), true);
      const exported = await page.evaluate(async () => {
        const {g} = await import('/assets/index-BIh05mbW.js');
        const {buildProjectHTML} = await import('/assets/catalogue-2026/workspace-export.js');
        const state = g();
        return {id:state.site.meta.templateId,mode:state.mode,markup:buildProjectHTML(state.site,state.lang)};
      });
      assert.equal(exported.id,id);
      assert.equal(exported.mode,'beginner');
      assert.match(exported.markup,/^<!doctype html>/);
      // Inspect the Blob produced by the real download control before the OS saves it.
      await page.evaluate(() => {
        const create = URL.createObjectURL;
        URL.createObjectURL = function (blob) {
          if (blob.type.startsWith('text/html')) window.exportedHTML = blob.text();
          return create.call(this, blob);
        };
      });
      await page.getByRole('button',{name:'Download HTML',exact:true}).click();
      await page.waitForFunction(() => Boolean(window.exportedHTML));
      const actual = await page.evaluate(() => window.exportedHTML);
      assert.match(actual, /^<!doctype html>/);
      const copy = await ctx.newPage();
      copy.on('pageerror', error => errors.push(error.message));
      await ctx.setOffline(true);
      await copy.setContent(actual);
      const target = exported.markup.includes('title="Website"') ? copy.frameLocator('iframe') : copy;
      await target.locator('h1').first().waitFor();
      if (id === 'orbit-pulse-explorer') {
        await target.locator('input[type="search"]').fill('Tokyo');
        await target.getByText('Tokyo Relay',{exact:true}).first().waitFor();
      }
      if (id === 'vesper-lab') {
        await target.getByRole('button',{name:'Morning',exact:true}).click();
        await target.getByRole('heading',{name:'Daylight Emulsion'}).waitFor();
        await target.getByRole('button',{name:'Add to bag'}).click();
        assert.match(await target.locator('[data-bag-total]').textContent(),/36/);
        await target.getByRole('button',{name:'Remove one'}).click();
        await target.getByText('Your bag is empty.').waitFor();
      }
      if (id === 'pop-arcade-studio') {
        const character = target.locator('[data-character="1"]');
        await character.click();
        assert.equal(await character.getAttribute('aria-pressed'),'true');
        await target.locator('#start').click();
        await target.locator('#keyboard-hit:not(:disabled)').click();
        assert.match(await target.locator('#score').textContent(),/^1\s*\//);
      }
      assert.deepEqual(errors, []);
      await ctx.close();
      process.stdout.write(id + ': mode, editor, standalone HTML offline passed\n');
    }
    const context = await browser.newContext({...devices['iPhone 13'],locale:'en-US',reducedMotion:'reduce'});
    const source = await context.newPage();
    const errors = [];
    source.on('pageerror',error => errors.push(error.message));
    await source.goto(url);
    await source.evaluate(async () => {
      const {g} = await import('/assets/index-BIh05mbW.js');
      const started = Date.now();
      while (!g().platform && Date.now()-started < 10000) await new Promise(resolve => setTimeout(resolve,50));
    });
    const legacy = await source.evaluate(async () => {
      await import('/assets/catalogue-2026/start.js');
      const {g, b5} = await import('/assets/index-BIh05mbW.js');
      const site = b5.find(item => item.id === 'orbit-pulse-explorer').build({locales:['en','ru'],name:'Legacy Orbit'});
      const id = site.id;
      const storage = g().platform.storage;
      await storage.set('project-'+id, JSON.stringify(site));
      await storage.set('projects-index', JSON.stringify([{id,name:site.meta.name,templateId:site.meta.templateId,updatedAt:site.meta.updatedAt}]));
      localStorage.setItem('baddyy-workspace-mode-v2:'+id,'pro');
      return {id, props:site.pages[0].sections[0].props};
    });
    await source.reload();
    await source.getByText('Legacy Orbit',{exact:true}).first().click();
    await source.getByRole('navigation',{name:'Editor',exact:true}).waitFor();
    assert.equal(await source.evaluate(async () => (await import('/assets/index-BIh05mbW.js')).g().projectState.mode),'pro');
    await source.getByRole('button',{name:'Project data',exact:true}).click();
    const projectData = source.getByRole('dialog',{name:'Project data'});
    const editor = projectData.getByRole('textbox');
    const state = JSON.parse(await editor.inputValue());
    assert.deepEqual(state.contentData.pages[0].sections[0].props,legacy.props);
    state.contentData.pages[0].sections[0].props.nodes[0].description.en = 'Updated legacy node';
    await editor.fill(JSON.stringify(state));
    await projectData.getByRole('button',{name:'Apply',exact:true}).click();
    await projectData.waitFor({state:'hidden'});
    const saved = await source.evaluate(async id => {
      const {g} = await import('/assets/index-BIh05mbW.js');
      const started = Date.now();
      do {
        const record = JSON.parse(await g().platform.storage.get('project-'+id));
        if (record?.projectState?.contentData.pages[0].sections[0].props.nodes[0].description.en === 'Updated legacy node') return true;
        await new Promise(resolve => setTimeout(resolve,100));
      } while (Date.now()-started < 10000);
      return false;
    },legacy.id);
    assert.equal(saved,true);
    await source.reload();
    await source.getByText('Legacy Orbit',{exact:true}).first().click();
    await source.getByRole('navigation',{name:'Editor',exact:true}).waitFor();
    assert.equal(await source.evaluate(async () => {
      const {g} = await import('/assets/index-BIh05mbW.js');
      return g().site.pages[0].sections[0].props.nodes[0].description.en;
    }), 'Updated legacy node');

    const booking = await source.evaluate(async () => {
      const {b5} = await import('/assets/index-BIh05mbW.js');
      const {prepareProjectHTML} = await import('/assets/catalogue-2026/workspace-export.js');
      const site = b5.find(item => item.id === 'horeca-atelier').build({locales:['en','ru']});
      return await prepareProjectHTML(site,'en','simple');
    });
    await context.setOffline(true);
    const destination = await context.newPage();
    destination.on('pageerror',error => errors.push(error.message));
    await destination.setContent(booking);
    const frame = destination.frameLocator('iframe[title="Website"]');
    const controls = frame.locator('.bd-food-booking select');
    const time = await controls.nth(0).locator('option').nth(1).getAttribute('value');
    await controls.nth(0).selectOption(time);
    await controls.nth(1).selectOption('4');
    const set = await controls.nth(2).inputValue();
    await frame.getByRole('link',{name:'Continue booking',exact:true}).click();
    await destination.waitForURL(loc => loc.hash.includes('/reserve?') && loc.hash.includes('guests=4'));
    await frame.getByRole('link',{name:'Continue booking',exact:true}).waitFor({state:'detached'});
    assert.deepEqual(await controls.evaluateAll(list => list.map(select => select.value)),[time,'4',set]);
    await destination.goBack();
    await frame.getByRole('link',{name:'Continue booking',exact:true}).waitFor();
    assert.deepEqual(errors,[]);
    await context.close();
    console.log('Legacy record migration, module edit, reopen and offline booking query passed');

    if (process.env.BADDYY_STANDALONE) {
      const standalone = await browser.newPage({...devices['iPhone 13'],locale:'en-US'});
      await standalone.route(/^https?:/, route => route.abort());
      const startupErrors = [];
      standalone.on('pageerror',error => startupErrors.push(error.message));
      await standalone.goto(pathToFileURL(resolve(process.env.BADDYY_STANDALONE)).href);
      await standalone.locator('#language').click();
      await standalone.getByRole('button',{name:'Open editor',exact:true}).first().click();
      await standalone.getByRole('button',{name:'Choose Simple start',exact:true}).click();
      const preview = standalone.frameLocator('iframe[title="Website preview"]');
      await preview.locator('input[type="search"]').fill('Tokyo');
      await preview.getByText('Tokyo Relay',{exact:true}).first().waitFor();
      assert.equal(await standalone.evaluate(() => document.documentElement.scrollWidth <= innerWidth),true);
      assert.deepEqual(startupErrors,[]);
      await standalone.close();
      console.log('Standalone constructor file opened and Orbit search worked offline');
    }
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
