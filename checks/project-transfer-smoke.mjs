import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile} from 'node:fs/promises';
import {extname,resolve,sep} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium,webkit,devices} from 'playwright';

const root = process.cwd();
const mime = {'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json'};
const server = createServer(async (request,response) => {
  try {
    const path = new URL(request.url,'http://localhost').pathname;
    const file = resolve(root,'.'+(path==='/'?'/index.html':path));
    if (!file.startsWith(root+sep)) return response.writeHead(404).end();
    const bytes = await readFile(file);
    response.writeHead(200,{'Content-Type':mime[extname(file)] || 'application/octet-stream'}).end(bytes);
  } catch (error) {
    response.writeHead(error.code === 'ENOENT' ? 404 : 500).end();
  }
});
server.listen(0,'127.0.0.1');
await once(server,'listening');
const url = 'http://127.0.0.1:'+server.address().port;
const engine = process.env.BADDYY_WEBKIT ? webkit : chromium;
const browser = await engine.launch();
try {
  const context = await browser.newContext({...devices['iPhone 13'],locale:'en-US'});
  const main = await context.newPage();
  const legacy = await context.newPage();
  const offline = await context.newPage();
  const errors = [];
  for (const page of [main,legacy,offline]) page.on('pageerror',error=>errors.push(error.message));
  await legacy.goto(url+'/editor.html');
  await legacy.locator('#impFile').setInputFiles(json({name:'Portable trip',col:'#224488',language:'en',
    secs:[{k:'hero',t:'Transfer heading',s:'Editable body',bg:'acc',al:'left'},
      {k:'feat',t:'Original features',s:'Feature contents',bg:'acc',al:'left'}]}));
  await legacy.locator('#transferOut').waitFor();
  const legacyTransfer = await capture(legacy,legacy.locator('#transferOut'));
  assert.equal(legacyTransfer.source,'legacy');
  await offline.goto(pathToFileURL(resolve(root,'offline/Baddyy-Constructor.html')).href);
  await offline.locator('#language').click();
  await offline.locator('#transfer-file').setInputFiles(json(legacyTransfer));
  await offline.getByRole('heading',{name:'Portable trip',exact:true}).waitFor();
  const preview = offline.frameLocator('iframe[title="Website preview"]');
  await preview.getByRole('heading',{name:'Transfer heading'}).waitFor();
  const offlineTransfer = await capture(offline,offline.getByRole('button',{name:'Export transfer'}));
  assert.equal(offlineTransfer.source,'offline');
  assert.deepEqual(offlineTransfer.content.blocks,legacyTransfer.content.blocks);
  assert.deepEqual(offlineTransfer.snapshots.legacy,legacyTransfer.snapshots.legacy);
  await offline.evaluate(() => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (key.startsWith('baddyy-offline-project-v1:')) throw new DOMException('Storage is full', 'QuotaExceededError');
      return original.call(this, key, value);
    };
    window.restoreStorage = () => { Storage.prototype.setItem = original; };
  });
  await offline.getByRole('button', { name: 'Pro', exact: true }).click();
  const status = offline.getByRole('status');
  await status.getByText('Saved for this tab. Browser storage is unavailable.').waitFor();
  const exports = [];
  offline.on('download', file => exports.push(file.suggestedFilename()));
  const exportHtml = offline.getByRole('button', { name: 'Export', exact: true });
  await exportHtml.click();
  await status.getByText(/HTML download paused/).waitFor();
  await exportHtml.click();
  await status.getByText(/HTML download paused/).waitFor();
  assert.equal(exports.length, 0);
  const recovery = await capture(offline,offline.getByRole('button',{name:'Export transfer'}));
  assert.equal(recovery.snapshots.offline.data.mode,'pro');
  await offline.evaluate(() => window.restoreStorage());
  const [downloadedHtml] = await Promise.all([offline.waitForEvent('download'), exportHtml.click()]);
  assert.equal(downloadedHtml.suggestedFilename(), 'portable-copy.html');
  await offline.reload();
  await offline.getByRole('button',{name:'Portable trip',exact:true}).click();
  await preview.getByRole('heading',{name:'Transfer heading'}).waitFor();
  await main.goto(url);
  await main.getByRole('button',{name:'Other ways to start',exact:true}).click();
  await main.getByRole('button',{name:'Import project',exact:true}).first().waitFor();
  await main.locator('input[type=file][accept*=".zip"][accept*=".json"]').setInputFiles(json(offlineTransfer));
  await main.getByRole('navigation',{name:'Editor',exact:true}).waitFor();
  const mainTransfer = await capture(main,main.getByRole('button',{name:'Export transfer',exact:true}));
  assert.equal(mainTransfer.source,'main');
  assert.deepEqual(mainTransfer.content.blocks,legacyTransfer.content.blocks);
  assert.deepEqual(mainTransfer.snapshots.offline,offlineTransfer.snapshots.offline);
  await legacy.locator('#impFile').setInputFiles(json(mainTransfer));
  const roundtrip = await capture(legacy,legacy.locator('#transferOut'));
  assert.deepEqual(roundtrip.content.blocks,legacyTransfer.content.blocks);
  assert.deepEqual(roundtrip.snapshots.main,mainTransfer.snapshots.main);
  await offline.locator('#transfer-file').setInputFiles(json({...offlineTransfer,version:999}));
  await offline.getByRole('dialog').getByText('Unsupported Baddyy transfer version: 999').waitFor();
  await offline.locator('#info-close').click();
  await preview.getByRole('heading',{name:'Transfer heading'}).waitFor();
  await main.goto(url+'/?demo=orbit-pulse-explorer');
  await main.getByRole('button',{name:'Use template',exact:true}).click();
  await main.getByRole('dialog',{name:'Choose an editing mode'}).getByRole('button',{name:'Choose Simple start'}).click();
  const rich = await capture(main,main.getByRole('button',{name:'Export transfer',exact:true}));
  assert.equal(rich.snapshots.main.data.meta.templateId,'orbit-pulse-explorer');
  await offline.locator('#transfer-file').setInputFiles(json(rich));
  await offline.getByRole('heading',{name:'ORBIT PULSE EXPLORER',exact:true}).waitFor();
  const returned = await capture(offline,offline.getByRole('button',{name:'Export transfer'}));
  assert.deepEqual(returned.content,rich.content);
  assert.deepEqual(returned.snapshots.main,rich.snapshots.main);
  const fresh = await browser.newPage({...devices['iPhone 13'],locale:'en-US'});
  fresh.on('pageerror',error=>errors.push(error.message));
  await fresh.goto(url);
  await fresh.getByRole('button',{name:'Other ways to start',exact:true}).click();
  await fresh.locator('input[type=file][accept*=".zip"][accept*=".json"]').setInputFiles(json(returned));
  await fresh.getByRole('navigation',{name:'Editor',exact:true}).waitFor();
  const restored = await capture(fresh,fresh.getByRole('button',{name:'Export transfer',exact:true}));
  assert.equal(restored.snapshots.main.data.meta.templateId,'orbit-pulse-explorer');
  assert.deepEqual(restored.snapshots.main.data.pages,rich.snapshots.main.data.pages);
  await fresh.close();
  // A FileReader completion can arrive after the user requests an export.
  await offline.getByRole('button',{name:'← Catalogue',exact:true}).click();
  await offline.getByRole('searchbox').fill('SPRINT');
  await offline.getByRole('button',{name:'Open editor',exact:true}).click();
  await offline.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  await offline.getByRole('button',{name:/^(Settings|Panels)$/}).click();
  await offline.evaluate(() => {
    const original = FileReader.prototype.readAsDataURL;
    FileReader.prototype.readAsDataURL = function(file) {
      window.finishImageRead = () => {
        FileReader.prototype.readAsDataURL = original;
        original.call(this,file);
      };
    };
  });
  const pixel = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jrRkAAAAASUVORK5CYII=';
  // The panel lists fields in pages of 20; the hero photo can sit on a later page.
  const imageInput = offline.locator('#app input[type=file]').first();
  for (let page = 0; page < 10 && !(await imageInput.count()); page++) {
    await offline.getByRole('button',{name:'Next fields',exact:true}).click();
  }
  await imageInput.setInputFiles({
    name:'pixel.png',mimeType:'image/png',buffer:Buffer.from(pixel,'base64')
  });
  await offline.getByRole('button',{name:'Export',exact:true}).click();
  await offline.getByRole('status').getByText(/Wait for the image/).waitFor();
  await offline.getByRole('button',{name:'Export transfer',exact:true}).click();
  await offline.getByRole('status').getByText(/Wait for the image/).waitFor();
  await offline.evaluate(()=>window.finishImageRead());
  await offline.getByRole('status').getByText('Saved on this device',{exact:true}).waitFor();
  const withImage = await capture(offline,offline.getByRole('button',{name:'Export transfer'}));
  assert.ok(JSON.stringify(withImage.snapshots.offline.data).includes(pixel));
  assert.deepEqual(errors,[]);
  console.log(engine.name()+': legacy → offline → main → legacy and native Orbit round trip, reload, version rejection');
} finally {
  await browser.close();
  server.close();
}

function json(value) {
  return {name:'project.baddyy.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(value))};
}

async function capture(page,button) {
  await page.evaluate(() => {
    delete window.transferBlob;
    if (window.transferHook) return;
    window.transferHook = true;
    const original = URL.createObjectURL;
    URL.createObjectURL = function(blob) {
      if (blob.type === 'application/json') window.transferBlob = blob.text();
      return original.call(this,blob);
    };
  });
  await button.click();
  await page.waitForFunction(()=>Boolean(window.transferBlob));
  return JSON.parse(await page.evaluate(()=>window.transferBlob));
}
