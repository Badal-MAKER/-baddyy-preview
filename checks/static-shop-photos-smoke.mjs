import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile,stat,mkdir,writeFile} from 'node:fs/promises';
import {resolve,extname,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {chromium} from 'playwright';

const root=resolve('.');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.webp':'image/webp','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.json':'application/json'};
const server=createServer(async(req,res)=>{
 try{
  const path=new URL(req.url,'http://localhost').pathname;
  let file=resolve(root,'.'+decodeURIComponent(path));
  if(!file.startsWith(root+'/')&&file!==root){res.writeHead(403).end();return;}
  if((await stat(file)).isDirectory())file=join(file,'index.html');
  res.writeHead(200,{'content-type':mime[extname(file)]||'application/octet-stream'}).end(await readFile(file));
 }catch{res.writeHead(404).end();}
});
server.listen(0,'127.0.0.1');await once(server,'listening');
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({headless:true});
const results=[];
await mkdir('output',{recursive:true});

async function imageHealth(frame){
 await frame.locator('img').evaluateAll(images=>images.forEach(image=>{image.loading='eager';}));
 try{await frame.waitForFunction(()=>[...document.images].filter(image=>image.getAttribute('src')).every(image=>image.complete&&image.naturalWidth>0),null,{timeout:30000});}catch(error){console.error('Image health diagnostic',await frame.locator('img').evaluateAll(images=>images.filter(image=>image.getAttribute('src')&&!image.naturalWidth).map(image=>({src:image.getAttribute('src').slice(0,160),complete:image.complete,alt:image.alt}))));throw error;}
 return frame.locator('img').evaluateAll(images=>images.filter(image=>image.getAttribute('src')).map(image=>({// Resolved: inlined, or the photo's own file (the demo window links files instead of inlining them).
 embedded:/^data:|\/assets\/photos\/[0-9a-f]+\.webp$/.test(image.currentSrc),width:image.naturalWidth})));
}
async function previewFrame(page){
 await page.locator('iframe').first().waitFor();
 const handle=await page.locator('iframe').first().elementHandle();
 const frame=await handle.contentFrame();
 await frame.locator('h1:visible').first().waitFor();
 return frame;
}
async function fullShopTest(page,frame,id){
 const hostUrl=page.url(), opened=[];
 const onPage=p=>{opened.push(p.url());};page.context().on('page',onPage);
 const catalog=id==='vibe-cart'?'shop':'catalog';
 const views=id==='vibe-cart'?['home','shop','lookbook','journal','account']:['home','catalog','dashboard'];
 async function route(view){
  if(await frame.locator('main[data-view].active').getAttribute('data-view')===view)return;
  const a=frame.locator('a[href="#/'+view+'"]').filter({visible:true}).first();
  await a.click();
  await frame.locator('main[data-view="'+view+'"].active').waitFor();
  assert.equal(await frame.locator('main[data-view].active').count(),1);
  assert.equal(page.url(),hostUrl,'Section navigation escaped the demo');
  assert.equal(page.context().pages().length,1,'Section navigation opened another window');
 }
 for(const width of [390,768,1280]){
  await page.getByRole('button',{name:(width===390?'Phone':width===768?'Tablet':'Desktop')+' '+width,exact:true}).click();
  for(const view of views){await route(view);await imageHealth(frame);}
  await route('home');
  await frame.locator('[data-lang="ru"]').click();
  assert.ok(/[А-Яа-я]/.test(await frame.locator('main[data-view].active').innerText()),'Russian switch did not translate content');
  await frame.locator('[data-lang="en"]').click();
 }
 await route(catalog);
 const grid=id==='vibe-cart'?'#shop-product-grid':'#catalogGrid';
 if(id==='vibe-cart'){
  await frame.locator('#shop-load-more').click();
  assert.equal(await frame.locator(grid+' article').count(),16);
  await frame.locator('#filter-category-chips button').filter({hasText:/^SNEAKERS$/i}).click();
  assert.equal(await frame.locator(grid+' article').count(),4);
  await frame.locator('#reset-filters-btn').click();await frame.locator('#shop-load-more').click();
  await frame.locator('#shop-sort-select').selectOption('price-asc');
 }else{
  assert.equal(await frame.locator(grid+' article').count(),14);
  await frame.locator('[data-cat="Robotics"]').click();
  const filtered=await frame.locator(grid+' article').count();assert.ok(filtered>0&&filtered<14);
  await frame.locator('[data-cat="All"]').click();
  await frame.locator('#noiseFilterSelect').selectOption('silent');
  assert.ok(await frame.locator(grid+' article').count()<14);
  await frame.locator('#noiseFilterSelect').selectOption('all');
  await frame.locator('#sortSelect').selectOption('price-asc');
 }
 const products=await frame.locator(grid+' a[href^="#/product/"]').evaluateAll(es=>[...new Set(es.map(e=>e.getAttribute('href')))]);
 assert.equal(products.length,id==='vibe-cart'?16:14);
 for(const href of products){
  await frame.locator(grid+' a[href="'+href+'"]').first().click();
  await frame.locator('main[data-view="product"].active').waitFor();
  assert.ok((await frame.locator('main[data-view="product"] h1').innerText()).length>3);
  await imageHealth(frame);await route(catalog);
 }
 const firstProduct=id==='vibe-cart'?'vibe-boost-max-neon':'espresso-01';
 await frame.locator(grid+' a[href="#/product/'+firstProduct+'"]').first().click();
 await frame.locator('main[data-view="product"].active').waitFor();
 if(id==='vibe-cart'){
  await frame.locator('#pdp-qty-inc').click();assert.equal(await frame.locator('#pdp-qty-val').innerText(),'2');
  await frame.locator('#pdp-qty-dec').click();
  await frame.locator('#pdp-ar-btn').click();await frame.locator('#ar-modal.active, #ar-modal.open').waitFor();
  await imageHealth(frame);await frame.locator('#ar-close-btn').click();
  await frame.locator('#pdp-add-btn').click();await frame.locator('#cart-backdrop.active, #cart-backdrop.open').waitFor();
  await frame.locator('#cart-checkout-btn').click();await frame.locator('main[data-view="checkout"].active').waitFor();
  assert.ok(!/\b(active|open)\b/.test(await frame.locator('#cart-backdrop').getAttribute('class')));
  await frame.locator('#co-promo').fill('VIBE15');await frame.locator('#co-promo-btn').click();
  assert.ok((await frame.locator('.co-totals').innerText()).includes('VIBE15'));
  await frame.locator('[data-co-inc]').first().click();await frame.locator('[data-co-dec]').first().click();
  await frame.locator('#checkout-form').locator('button[type="submit"]').count();
  await frame.locator('button[form="checkout-form"][type="submit"]').click();
  assert.ok((await frame.locator('#err-name').innerText()).length>0,'Empty checkout was not validated');
  await frame.locator('#co-name').fill('Demo Tester');await frame.locator('#co-email').fill('demo@example.com');await frame.locator('#co-address').fill('123 Demo Street');
  await frame.locator('button[form="checkout-form"][type="submit"]').click();
  await frame.getByRole('heading',{name:'Drop Secured!',exact:true}).waitFor();
  await frame.locator('a[href="#/account"]').filter({visible:true}).first().click();
  assert.ok((await frame.locator('#account-container').innerText()).includes('VC-2027-'));
 }else{
  await frame.locator('#detailQtyPlus').click();assert.equal(await frame.locator('#detailQtyVal').innerText(),'2');await frame.locator('#detailQtyMinus').click();
  await frame.locator('#modeExplodedBtn').click();await imageHealth(frame);await frame.locator('#modeStandardBtn').click();
  await frame.locator('#openArModalBtn').click();await frame.locator('#arModal.open').waitFor();await imageHealth(frame);await frame.locator('#closeArModalBtn').click();
  await frame.locator('#detailAddToCartBtn').click();await frame.locator('#cartDrawer.open').waitFor();
  await frame.locator('#promoInput').fill('NEOLABS10');await frame.locator('#applyPromoBtn').click();
  assert.ok((await frame.locator('#promoFeedback').innerText()).includes('NEOLABS10'));
  await frame.locator('[data-cart-delta="1"]').first().click();await frame.locator('[data-cart-delta="-1"]').first().click();
  await frame.locator('#proceedCheckoutBtn').click();await frame.locator('main[data-view="checkout"].active').waitFor();
  assert.ok(!/\bopen\b/.test(await frame.locator('#cartDrawer').getAttribute('class')),'Cart overlay must close when navigating to checkout');
  assert.ok(!/\bopen\b/.test(await frame.locator('#cartBackdrop').getAttribute('class')));
  const expectedTotal=await frame.locator('#chkTotal').innerText();
  await frame.locator('#chkName').fill('');await frame.locator('#checkoutForm button[type="submit"]').click();
  assert.equal(await frame.locator('#chkName').evaluate(e=>e.validity.valid),false);
  await frame.locator('#chkName').fill('Demo Tester');await frame.locator('#chkEmail').fill('demo@example.com');
  await frame.locator('#checkoutForm button[type="submit"]').click();await frame.locator('main[data-view="dashboard"].active').waitFor();
  assert.ok((await frame.locator('#ordersListContainer').innerText()).includes('NL-'));
  assert.ok((await frame.locator('#ordersListContainer > div').first().innerText()).includes(expectedTotal),'Order history total must match checkout including delivery');
  const toggle=frame.locator('[data-toggle-dev]').first(),before=await toggle.innerText();await toggle.click();assert.notEqual(await toggle.innerText(),before);
 }
 assert.equal(page.url(),hostUrl);assert.deepEqual(opened,[],'A new window was opened');
 page.context().off('page',onPage);
 return {products:products.length,widths:[390,768,1280],languages:['en','ru'],cart:true,promo:true,checkout:true,ar:true,newWindows:0};
}

try{
 for(const [id,name,count,hero] of [
  ['vibe-cart','VIBE CART',28,'#hero-360-img'],
  ['neo-labs','NEO / LABS',19,'#heroEspressoImg']
 ]){
  const context=await browser.newContext({locale:'en-US',acceptDownloads:true,viewport:{width:1440,height:1000}});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/?view=templates&q='+encodeURIComponent(name));
  await page.getByRole('button',{name:'View demo: '+name,exact:true}).click();
  let frame=await previewFrame(page);
  const initial=await imageHealth(frame);
  assert.ok(initial.length>5);
  assert.ok(initial.every(image=>image.embedded&&image.width>0),'Preview photos must be embedded, not unresolved virtual paths');
  const first=await frame.locator(hero).getAttribute('src');
  if(id==='vibe-cart'){
   for(const label of ['Side','Heel','Top','3/4']){
    await frame.getByRole('button',{name:label,exact:true}).first().click();
    await frame.locator(hero).evaluate(image=>image.decode());
    assert.match(await frame.locator(hero).getAttribute('src'),/^data:image\/|\/assets\/photos\/[0-9a-f]+\.webp$/);
   }
   await frame.locator('a[href="#/shop"]').first().click();
  }else{
   await frame.locator('#draggable360Orb').click();
   await frame.locator(hero).evaluate(image=>image.decode());
   await frame.locator('a[href="#/catalog"]').first().click();
  }
  await frame.getByRole('heading',{name:id==='vibe-cart'?'Shop All Drops':'CATALOG // INTERACTIVE SPEC MATRIX',exact:true}).waitFor();
  await imageHealth(frame);
  const interactions=await fullShopTest(page,frame,id);
  await page.getByRole('button',{name:'Use template',exact:true}).click();
  await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  await page.getByRole('button',{name:'Download HTML',exact:true}).waitFor();
  frame=await previewFrame(page);
  const editor=await imageHealth(frame);
  assert.ok(editor.every(image=>image.embedded&&image.width>0),'Editor photos must load');
  const site=await page.evaluate(async id=>{
   const {g:getState}=await import('/assets/compat/store-BrlRHSEv.js');
   const prefix='/assets/img/'+id+'-';
   const assets=getState().site.assets.filter(asset=>asset.path.startsWith(prefix));
   return {assets:await Promise.all(assets.map(async asset=>{
    const image=new Image();image.src='data:image/webp;base64,'+asset.data;await image.decode();
    const key=asset.path.slice(prefix.length,-5);
    const original=new Uint8Array(await (await fetch('/'+id+'/images/'+key+'.webp')).arrayBuffer());
    const bytes=Uint8Array.from(atob(asset.data),character=>character.charCodeAt(0));
    return {path:asset.path,bytes:asset.data.length,placeholder:asset.data==='UklGRgAAAABXRUJQVlA4IA==',width:image.naturalWidth,height:image.naturalHeight,originalMatches:bytes.length===original.length&&bytes.every((value,index)=>value===original[index])};
   }))};
  },id);
  assert.equal(site.assets.length,count);
  assert.ok(site.assets.every(asset=>!asset.placeholder&&asset.bytes>1000&&asset.width>0&&asset.height>0&&asset.originalMatches),'All original photographs must remain byte-for-byte intact and decodable');
  // Every loaded site asset has its original file and a distinct full image payload.
  assert.equal(new Set(site.assets.map(asset=>asset.path)).size,count);
  const downloadPromise=page.waitForEvent('download',{timeout:90000});
  await page.getByRole('button',{name:'Download HTML',exact:true}).click();
  const download=await downloadPromise;
  const saved=resolve('output',id+'-offline.html');await download.saveAs(saved);
  const html=await readFile(saved,'utf8');
  assert.ok(html.includes('data:image/'),'Export must contain image data');
  const offlineContext=await browser.newContext({locale:'en-US'});
  const requests=[];await offlineContext.route(/^https?:/,route=>{requests.push(route.request().url());return route.abort();});
  const offline=await offlineContext.newPage();
  await offline.goto(pathToFileURL(saved).href);
  const offlineFrame=await previewFrame(offline);
  await imageHealth(offlineFrame);
  assert.deepEqual(requests,[],'Offline export requested external resources');
  assert.deepEqual(errors,[],'Template emitted runtime errors');
  results.push({id,status:'passed',originalPhotos:count,previewImages:initial.length,editorImages:editor.length,offlineExport:true,interactions});
  await offlineContext.close();await context.close();
 }
 const context=await browser.newContext({locale:'en-US'}),page=await context.newPage();
 for(const [category,expected]of [
  ['ecommerce',['FORMA Atelier','BOTANICAL ALCHEMY','NEO / LABS','VIBE CART','AETHER PEAK']],
  ['realestate',['AURA SKYLINE','SOLARIS RIVIERA']]
 ]){
  await page.goto(base+'/?view=templates&niche='+category);
  await page.locator('.baddyy-template-card h3').first().waitFor();
  const names=await page.locator('.baddyy-template-card h3').allTextContents();
  assert.deepEqual(names.slice(0,expected.length),expected);
  results.push({category,newestFirst:names.slice(0,expected.length),status:'passed'});
 }
 await writeFile('output/static-shop-photo-results.json',JSON.stringify(results,null,2));
 console.log(JSON.stringify(results,null,2));
 await context.close();
}finally{await browser.close();server.close();}
