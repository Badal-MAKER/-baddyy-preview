import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {resolve,extname,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';
const root=resolve('.'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.css':'text/css','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{try{let path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(path!==root&&!path.startsWith(root+'/'))throw Error('path');if((await stat(path)).isDirectory())path=join(path,'index.html');res.writeHead(200,{'content-type':types[extname(path)]||'application/octet-stream'}).end(await readFile(path));}catch{res.writeHead(404).end();}});
server.listen(0,'127.0.0.1');await once(server,'listening');const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch();await mkdir('output',{recursive:true});const results=[];
async function health(frame){await frame.locator('img[src]').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));await frame.evaluate(()=>document.fonts.ready);assert.ok(await frame.evaluate(()=>document.fonts.check('16px NovaSans')&&document.fonts.check('16px NovaMono')),'Local fonts did not load');}
async function go(frame,view){const link=frame.locator('[data-route="#/'+view+'"]').filter({visible:true}).first();if(!await link.count())await frame.locator('#np-burger-btn').click();await frame.locator('[data-route="#/'+view+'"]').filter({visible:true}).first().click();await frame.locator('.np-view.is-active[data-view="'+view+'"]').waitFor();assert.equal(await frame.locator('.np-view.is-active').count(),1);}
async function interactions(frame){
 await health(frame);
 await go(frame,'home');const initial=await frame.locator('#np-hero-sim-out').innerText();await frame.locator('#np-hero-sim-range').evaluate(e=>{e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}));});assert.notEqual(await frame.locator('#np-hero-sim-out').innerText(),initial);
 await go(frame,'features');
 for(const theme of ['mango','aurora','dopamine']){await frame.locator('[data-set-theme="'+theme+'"]').filter({visible:true}).first().click();assert.equal(await frame.locator('#nova-pulse-landing').getAttribute('data-theme'),theme);}
 const title=await frame.locator('#np-feat-stage-title').innerText();await frame.locator('[data-feat-tab]').nth(1).click();assert.notEqual(await frame.locator('#np-feat-stage-title').innerText(),title);
 await frame.locator('.np-faq-q').nth(1).click();assert.ok((await frame.locator('.np-faq-item').nth(1).getAttribute('class')).includes('is-open'));
 await go(frame,'pricing');const roi=await frame.locator('#np-roi-lift').innerText();await frame.locator('#np-roi-traffic').evaluate(e=>{e.value=e.max;e.dispatchEvent(new Event('input',{bubbles:true}));});assert.notEqual(await frame.locator('#np-roi-lift').innerText(),roi);
 const monthly=await frame.locator('.np-price-val').first().innerText();await frame.locator('#np-bill-annual').click();assert.notEqual(await frame.locator('.np-price-val').first().innerText(),monthly);
 await frame.locator('[data-add-plan]').first().click();await frame.locator('#np-open-cart').click();const amount=Number((await frame.locator('#np-cart-total').innerText()).replace(/\D/g,''));assert.ok(amount>0);
 await frame.locator('#np-promo-input').fill('NOVA20');await frame.locator('#np-apply-promo').click();assert.equal(Number((await frame.locator('#np-cart-total').innerText()).replace(/\D/g,'')),Math.round(amount*.8));
 await frame.locator('#np-checkout-btn').click();assert.match(await frame.locator('#np-checkout-msg').innerText(),/NP-/);assert.equal(await frame.locator('#np-cart-count').innerText(),'0');await frame.locator('#np-close-cart').click();
 await go(frame,'cases');const count=await frame.locator('.np-case-card').count();assert.ok(count>1);await frame.locator('[data-case-cat="saas"]').click();assert.ok((await frame.locator('.np-case-card').count())<count);await frame.locator('[data-case-cat="all"]').click();
 await frame.locator('.np-case-card').first().click();await frame.locator('#np-case-modal.is-open').waitFor();await health(frame);await frame.locator('#np-close-modal').click();
 await go(frame,'contact');await frame.locator('#np-brief-form button[type="submit"]').click();assert.ok((await frame.locator('#np-field-name').getAttribute('class')).includes('has-error'));
 await frame.locator('#np-input-name').fill('Demo Tester');await frame.locator('#np-input-email').fill('demo@example.com');await frame.locator('#np-input-msg').fill('A local demonstration launch brief.');await frame.locator('#np-brief-form button[type="submit"]').click();assert.match(await frame.locator('#np-brief-success').innerText(),/BRF-/);
 await go(frame,'home');
}
try{
 const standalone=await browser.newPage({viewport:{width:1440,height:720},deviceScaleFactor:.5});
 for(const lang of ['en','ru']){
  await standalone.goto(base+'/nova-pulse-landing/?lang='+lang);await health(standalone);assert.equal(await standalone.locator('html').getAttribute('lang'),lang);
  const image=await standalone.screenshot({type:'jpeg',quality:85,animations:'disabled'});await writeFile('output/home-'+lang+'.jpg',image);
  console.log('Captured homepage: '+lang);
 }
 await standalone.close();
 const context=await browser.newContext({viewport:{width:1440,height:1000},locale:'en-US',acceptDownloads:true});const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/?view=templates&niche=landing');await page.locator('.baddyy-template-card h3').first().waitFor();assert.equal(await page.locator('.baddyy-template-card h3').first().innerText(),'NOVA PULSE');
 await page.getByRole('button',{name:'View demo: NOVA PULSE',exact:true}).click();await page.locator('iframe').waitFor();const frame=await (await page.locator('iframe').elementHandle()).contentFrame();await frame.locator('#np-lang-toggle').waitFor();
 await interactions(frame);
 for(const width of [390,768,1280]){
  await page.getByRole('button',{name:(width===390?'Phone':width===768?'Tablet':'Desktop')+' '+width,exact:true}).click();
  for(const view of ['features','pricing','cases','contact','home']){await go(frame,view);await health(frame);assert.equal(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);}
  await frame.locator('#np-lang-toggle').click();assert.equal(await frame.locator('html').getAttribute('lang'),'ru');await frame.locator('#np-lang-toggle').click();assert.equal(await frame.locator('html').getAttribute('lang'),'en');
 }
 assert.equal(context.pages().length,1,'Internal routes opened a window');assert.equal(new URL(page.url()).hash,'');
 await page.getByRole('button',{name:'Use template',exact:true}).click();await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();await page.getByRole('button',{name:'Download HTML',exact:true}).waitFor();
 const editor=await (await page.locator('iframe').first().elementHandle()).contentFrame();await editor.locator('[data-baddy-edit="hero-title"][data-wb-field]').waitFor();await health(editor);
 const assets=await page.evaluate(async()=>{const {g}=await import('/assets/compat/store-BrlRHSEv.js');return g().site.assets.filter(a=>a.path.startsWith('/assets/nova-pulse-landing/')).map(a=>({path:a.path,size:a.data.length}));});assert.equal(assets.length,7);assert.ok(assets.every(a=>a.size>10000));
 // Verify model-backed text editing survives an actual offline export.
 await page.evaluate(async()=>{const {g,e:update}=await import('/assets/compat/store-BrlRHSEv.js');const site=structuredClone(g().site);site.pages[0].sections[0].props.np_text_hero_title={en:'Edited Nova headline',ru:'Изменённый заголовок Nova'};update(site);});
 await editor.waitForFunction(()=>document.querySelector('[data-baddy-edit="hero-title"]')?.textContent==='Edited Nova headline');
 const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Download HTML',exact:true}).click();const download=await downloadPromise;const file=resolve('output/nova-offline.html');await download.saveAs(file);
 const offlineContext=await browser.newContext(),requests=[];await offlineContext.route(/^https?:/,route=>{requests.push(route.request().url());return route.abort();});const offline=await offlineContext.newPage();offline.on('pageerror',e=>errors.push(e.message));await offline.goto(pathToFileURL(file).href);
 const exported=await (await offline.locator('iframe').elementHandle()).contentFrame();await exported.locator('#nova-pulse-landing').waitFor();await health(exported);assert.equal(await exported.locator('[data-baddy-edit="hero-title"]').innerText(),'Edited Nova headline');await go(exported,'cases');await health(exported);await go(exported,'contact');await exported.locator('#np-input-name').fill('Demo Tester');await exported.locator('#np-input-email').fill('demo@example.com');await exported.locator('#np-input-msg').fill('Offline brief verification.');await exported.locator('#np-brief-form button[type="submit"]').click();assert.match(await exported.locator('#np-brief-success').innerText(),/BRF-/);
 assert.deepEqual(requests,[]);assert.deepEqual(errors,[]);
 results.push({template:'nova-pulse-landing',category:'landing',firstInCategory:true,views:5,languages:['en','ru'],widths:[390,768,1280],palettes:3,roi:true,cases:true,cartPromo:true,localBrief:true,editorFields:true,offlineExport:true,offlineEditedText:true,newWindows:0,assets:assets.length,status:'passed'});
 await writeFile('output/nova-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));await context.close();await offlineContext.close();
}finally{await browser.close();server.close();}
