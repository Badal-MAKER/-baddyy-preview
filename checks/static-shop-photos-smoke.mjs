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
 return frame.locator('img').evaluateAll(images=>images.filter(image=>image.getAttribute('src')).map(image=>({embedded:image.currentSrc.startsWith('data:'),width:image.naturalWidth})));
}
async function previewFrame(page){
 await page.locator('iframe').first().waitFor();
 const handle=await page.locator('iframe').first().elementHandle();
 const frame=await handle.contentFrame();
 await frame.locator('h1:visible').first().waitFor();
 return frame;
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
    assert.ok((await frame.locator(hero).getAttribute('src')).startsWith('data:image/'));
   }
   await frame.locator('a[href="#/shop"]').first().click();
  }else{
   await frame.locator('#draggable360Orb').click();
   await frame.locator(hero).evaluate(image=>image.decode());
   await frame.locator('a[href="#/catalog"]').first().click();
  }
  await frame.getByRole('heading',{name:id==='vibe-cart'?'Shop All Drops':'CATALOG // INTERACTIVE SPEC MATRIX',exact:true}).waitFor();
  await imageHealth(frame);
  await page.getByRole('button',{name:'Use template',exact:true}).click();
  await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  await page.getByRole('button',{name:'Download HTML',exact:true}).waitFor();
  frame=await previewFrame(page);
  const editor=await imageHealth(frame);
  assert.ok(editor.every(image=>image.embedded&&image.width>0),'Editor photos must load');
  const site=await page.evaluate(async id=>{
   const {g:getState}=await import('/assets/store-BrlRHSEv.js');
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
  results.push({id,status:'passed',originalPhotos:count,previewImages:initial.length,editorImages:editor.length,offlineExport:true});
  await offlineContext.close();await context.close();
 }
 const context=await browser.newContext({locale:'en-US'}),page=await context.newPage();
 for(const [category,expected]of [
  ['ecommerce',['BOTANICAL ALCHEMY','NEO / LABS','VIBE CART','AETHER PEAK']],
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
