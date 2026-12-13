import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {once} from 'node:events';
import {readFile,stat,mkdtemp,rm} from 'node:fs/promises';
import {resolve,join,extname} from 'node:path';
import {tmpdir} from 'node:os';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';
import {chromium,webkit} from 'playwright';
async function serve(directory){const root=resolve(directory),types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml'};
 const server=createServer(async(req,res)=>{try{let file=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://local').pathname));if(file!==root&&!file.startsWith(root+'/'))throw Error('path');if((await stat(file)).isDirectory())file=join(file,'index.html');res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream'}).end(await readFile(file));}catch{res.writeHead(404).end();}});
 server.listen(0,'127.0.0.1');await once(server,'listening');return {url:'http://127.0.0.1:'+server.address().port,close:()=>server.close()};
}
async function go(view,route,mobile=false){
 const selector=mobile?'.mobile-bottom-nav [data-route-link="'+route+'"]':'a[href="#/'+route+'"]:visible';
 await view.locator(selector).first().click();await view.locator('#view-'+route+'.active').waitFor();assert.equal(await view.locator('.view.active').count(),1);
}
async function images(view){await view.locator('img[src]').evaluateAll(list=>Promise.all(list.map(image=>{image.loading='eager';return image.decode();})));}
async function features(view){
 await view.locator('[data-lang="en"]').click();await view.locator('#reset-demo').click();await go(view,'schedule');
 await view.locator('#clear-track').click();assert.equal(await view.locator('#custom-count').innerText(),'0');
 await view.locator('#day-pills [data-day="2"]').click();assert.equal(await view.locator('#session-list .session-card').count(),3);
 await view.locator('#track-pills [data-track="tech"]').click();assert.equal(await view.locator('#session-list .session-card').count(),1);
 await view.locator('#session-list [data-add-session="s4"]').click();assert.equal(await view.locator('#custom-count').innerText(),'1');
 await go(view,'speakers');await view.locator('#speaker-search').fill('');await view.locator('#speaker-track-pills [data-speaker-track="code"]').click();assert.equal(await view.locator('#speaker-grid [data-open-speaker]').count(),2);
 await view.locator('#speaker-search').fill('Yuki');assert.equal(await view.locator('#speaker-grid [data-open-speaker]').count(),1);
 await view.locator('[data-open-speaker="yuki"]').click();await view.locator('#speaker-modal.is-open').waitFor();await view.locator('#modal-name').getByText('Yuki Sato',{exact:true}).waitFor();
 await view.locator('#modal-sessions [data-add-session="s8"]').click();await view.locator('#close-modal').click();
 await go(view,'schedule');assert.equal(await view.locator('#custom-count').innerText(),'2');
 await go(view,'venue');await view.locator('[data-zone-card="expo"]').evaluate(el=>el.scrollIntoView({block:'center',behavior:'auto'}));await view.locator('[data-zone-card="expo"]').click();assert.equal(await view.locator('#venue-svg [data-zone="expo"]').getAttribute('class'),'map-zone is-active');
 await view.locator('#venue-svg [data-zone="vip"]').click();await view.locator('#map-info strong').getByText('VIP Lounge',{exact:true}).waitFor();
 await view.locator('#zoom-in').click();assert.match(await view.locator('#venue-svg').getAttribute('style'),/1\.15/);await view.locator('#zoom-out').click();
 await go(view,'tickets');await view.locator('#reg-name').fill('A');await view.locator('#reg-email').fill('not-an-email');await view.locator('#open-checkout').click();
 assert.match(await view.locator('#field-name').getAttribute('class'),/is-invalid/);assert.match(await view.locator('#field-email').getAttribute('class'),/is-invalid/);
 await view.locator('[data-select-ticket="access"]').click();await view.locator('#reg-name').fill('Ada Example');await view.locator('#reg-email').fill('ada@example.test');await view.locator('#qty-plus').click();
 assert.equal(await view.locator('#qty-value').innerText(),'2');assert.equal(await view.locator('#pass-name').innerText(),'ADA EXAMPLE');
 const qr=await view.locator('#pass-qr').getAttribute('data-ticket-id');assert.match(qr,/^CHROMA-[A-F0-9]{8}$/);assert.equal(await view.locator('#pass-qr').getAttribute('viewBox'),'-4 -4 29 29');assert.ok(await view.locator('#pass-qr rect').count()>150);
 await view.locator('#open-checkout').click();await view.locator('#checkout-drawer.is-open').waitFor();assert.equal(await view.locator('#summary-total').innerText(),'$598');assert.equal(await view.locator('#summary-name').innerText(),'Ada Example');
 await view.locator('#complete-registration').click();await view.locator('#checkout-drawer.is-open').waitFor({state:'hidden'});assert.match(await view.locator('#toast').innerText(),/QR pass is ready/);
 await view.locator('[data-lang="ru"]').click();await view.locator('#tickets-title').getByText('Выберите билет и мгновенно получите QR-пропуск',{exact:true}).waitFor();
 assert.equal(await view.locator('html').getAttribute('lang'),'ru');await view.locator('[data-lang="en"]').click();
 await go(view,'home');await images(view);
 console.log('CHROMA: schedule/day/track filters, saved track, speakers/search/modal, map/zones/zoom, checkout validation/total, QR ticket and EN/RU verified');
}
const app=await serve('.'),browser=await (process.env.BADDYY_BROWSER==='webkit'?webkit:chromium).launch(),scratch=await mkdtemp(join(tmpdir(),'chroma-smoke-'));
let archiveHost;
try{
 const context=await browser.newContext({locale:'en-US',viewport:{width:1280,height:1000},acceptDownloads:true,reducedMotion:'reduce'}),page=await context.newPage(),errors=[];
 page.setDefaultTimeout(20000);page.on('pageerror',error=>{errors.push(error.message);console.error('CHROMA browser error:',error.message)});
 await page.goto(app.url+'/chroma-live/');await features(page);await page.reload();await go(page,'schedule');assert.equal(await page.locator('#custom-count').innerText(),'2');
 await page.locator('#reset-demo').click();
 await page.setViewportSize({width:390,height:844});
 for(const route of ['home','schedule','speakers','venue','tickets']){await go(page,route,true);assert.ok(await page.locator('html').evaluate(el=>el.scrollWidth<=innerWidth+1),route+' mobile overflow');}
 console.log('CHROMA: standalone personal track persistence and five mobile navigation buttons verified');
 await page.setViewportSize({width:1280,height:1000});await page.goto(app.url+'/?view=templates&niche=events&q=CHROMA');
 const demoRequests=[];page.on('request',request=>demoRequests.push(request.url()));
 await page.getByRole('button',{name:'View demo: CHROMA // LIVE',exact:true}).click();const demo=page.getByRole('dialog',{name:'Demo: CHROMA // LIVE',exact:true});const view=demo.frameLocator('iframe');
 await view.locator('#view-home.active').waitFor();
 const previewDoc=await demo.locator('iframe').getAttribute('srcdoc');console.log('CHROMA demo diagnostics',JSON.stringify({characters:previewDoc.length,dataImages:(previewDoc.match(/data:image\//g)||[]).length,requests:demoRequests}));assert.ok(previewDoc.length<500000,'preview budget: '+previewDoc.length);assert.doesNotMatch(previewDoc,/data:image\//);assert.equal(demoRequests.filter(url=>/\/chroma-live\/(?:images\/|(?:manifest|edit-map)\.json|index\.html)/.test(url)).length,0,'demo must not hydrate export package');
 await features(view);
 for(const [width,label] of [[390,'Phone'],[768,'Tablet'],[1280,'Desktop']]){await demo.getByRole('button',{name:label+' '+width,exact:true}).click();for(const route of ['home','schedule','speakers','venue','tickets']){await go(view,route,width===390);assert.ok(await view.locator('html').evaluate(el=>el.scrollWidth<=innerWidth+1),'demo '+route+' at '+width);}}
 await demo.getByRole('button',{name:'Use template',exact:true}).click();await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();try{await page.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).waitFor({timeout:40000});}catch(error){console.error('CHROMA editor diagnostics:',(await page.locator('body').innerText()).slice(-14000));console.error('CHROMA runtime errors:',errors);throw error;}
 const editor=page.frameLocator('iframe').first();await editor.locator('[data-baddy-edit="hero-lede"][data-wb-field]').waitFor();await editor.locator('[data-baddy-image="main-stage"][data-wb-field]').waitFor();
 await page.evaluate(async()=>{const app=await import('/assets/index-BIh05mbW.js'),site=structuredClone(app.g().site);if(site.meta.templateId!=='chroma-live')throw Error('Wrong template');site.pages[0].sections[0].props.chroma_home_lede={en:'Verified CHROMA event',ru:'Проверенное событие CHROMA'};await app.e(site);});
 await editor.getByText('Verified CHROMA event',{exact:true}).waitFor();
 const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);const file=join(scratch,'chroma.html');await download.saveAs(file);
 const offline=await context.newPage(),requests=[];offline.on('pageerror',error=>errors.push(error.message));await offline.route(/^https?:/,route=>{requests.push(route.request().url());return route.abort();});await offline.goto(pathToFileURL(file).href);
 const standalone=offline.frameLocator('iframe[title="Website"]');await standalone.getByText('Verified CHROMA event',{exact:true}).waitFor();await features(standalone);assert.deepEqual(requests,[]);
 console.log('CHROMA: native editor field bindings, saved edit and fully interactive offline HTML verified');
 await page.getByRole('banner').getByRole('button',{name:'Export',exact:true}).click();const pending=page.waitForEvent('download');await page.getByRole('button',{name:'Export ZIP',exact:true}).click();const approval=page.locator('.baddyy-action-dialog[open]');await Promise.race([pending,approval.waitFor()]);if(await approval.isVisible())await approval.getByRole('button',{name:'Continue'}).click();
 const zip=join(scratch,'chroma.zip');await (await pending).saveAs(zip);execFileSync('unzip',['-tq',zip]);execFileSync('unzip',['-q',zip,'-d',scratch]);const paths=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n');const index=paths.find(path=>path.split('/').length===2&&path.endsWith('/index.html'));assert.ok(index);
 for(const file of ['index.html','manifest.json','edit-map.json','favicon.svg','previews/home-en.webp','previews/home-ru.webp'])assert.ok(paths.includes(index.split('/')[0]+'/assets/chroma-live/'+file),file);
 const manifest=JSON.parse(await readFile(join(scratch,index.split('/')[0],'assets/chroma-live/manifest.json'),'utf8'));for(const asset of manifest.assets)assert.ok(paths.includes(index.split('/')[0]+'/assets/chroma-live/'+asset),asset);
 archiveHost=await serve(join(scratch,index.split('/')[0]));const exported=await context.newPage();exported.on('pageerror',error=>errors.push(error.message));
 for(const [path,text] of [['/','Verified CHROMA event'],['/ru/','Проверенное событие CHROMA']]){await exported.goto(archiveHost.url+path);await exported.getByText(text,{exact:true}).waitFor();await images(exported);await go(exported,'tickets');assert.match(await exported.locator('#pass-qr').getAttribute('data-ticket-id'),/^CHROMA-/);}
 await exported.goto(archiveHost.url+'/assets/chroma-live/index.html#/schedule');await exported.locator('#view-schedule.active').waitFor();await images(exported);
 assert.deepEqual(errors,[]);console.log('CHROMA: bilingual ZIP, preserved resource paths, local images, QR ticket, zero browser errors verified');await context.close();
}finally{archiveHost?.close();await browser.close();app.close();await rm(scratch,{recursive:true,force:true});}
