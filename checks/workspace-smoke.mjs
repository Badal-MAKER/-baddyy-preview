import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {extname, resolve, sep} from 'node:path';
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
      const [content] = await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);
      const actual = await readFile(await content.path(), "utf8");
      assert.match(actual, /^<!doctype html>/);
      await content.delete();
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
      assert.deepEqual(errors, []);
      await ctx.close();
      process.stdout.write(id + ': mode, editor, standalone HTML offline passed\n');
    }
  } finally {
    await browser.close();
  }
} finally {
  server.close();
}
