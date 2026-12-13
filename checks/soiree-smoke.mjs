import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {execFileSync} from 'node:child_process';

async function photos(view){
 await view.locator('img[src]').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
 assert.ok(await view.locator('.hero-photo-frame img').evaluate(image=>image.naturalWidth>500));
}
async function route(view,name){
 await view.locator('a[href="#/'+name+'"]:visible').first().click();
 await view.locator('#view-'+name+'.active').waitFor();
 assert.equal(await view.locator('.view.active').count(),1);
}
export async function checkSoiree(browser,base,serve){
 const context=await browser.newContext({locale:'en-US',viewport:{width:1280,height:900},acceptDownloads:true});
 const scratch=await mkdtemp(join(tmpdir(),'baddyy-soiree-'));
 let exportedHost;
 try{
  const page=await context.newPage(),errors=[];
  page.setDefaultTimeout(20000);page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base+'/?view=templates&niche=events&q=SOIR%C3%89E');
  const card=page.locator('.baddyy-template-card').filter({has:page.getByRole('heading',{name:'SOIRÉE // ATELIER',exact:true})});
  await card.getByRole('img').evaluate(image=>image.decode());
  await card.getByRole('button',{name:'View demo: SOIRÉE // ATELIER',exact:true}).click();
  const demo=page.getByRole('dialog',{name:'Demo: SOIRÉE // ATELIER',exact:true}),view=demo.frameLocator('iframe');
  await view.locator('#view-home.active').waitFor();await photos(view);console.log('SOIRÉE: demo and photographs loaded');
  for(const [width,label] of [[390,'Phone'],[768,'Tablet'],[1280,'Desktop']]){
   await demo.getByRole('button',{name:label+' '+width,exact:true}).click();
   for(const name of ['calculator','portfolio','services','about','home']){
    await route(view,name);
    const layout=await view.locator('html').evaluate(html=>({width:html.scrollWidth,viewport:html.clientWidth,overflow:[...document.querySelectorAll('body *')].filter(el=>{const box=el.getBoundingClientRect();return box.width&&box.right>html.clientWidth+1}).slice(0,6).map(el=>el.tagName+'.'+el.className)}));
    // A scaled WebKit iframe can round painted glyph bounds by up to 4px.
    // Accept that only when every element remains inside the viewport.
    assert.ok(layout.width<=layout.viewport+1||(layout.width<=layout.viewport+4&&layout.overflow.length===0),'overflow: '+name+' at '+width+' '+JSON.stringify(layout));
   }
  }
  console.log('SOIRÉE: all view widths verified');
  await route(view,'calculator');const initial=await view.locator('#calc-total').innerText();
  await view.locator('#calc-guests').press('ArrowRight');await view.locator('[data-type="gala"]').click();
  assert.notEqual(await view.locator('#calc-total').innerText(),initial);
  await view.getByRole('button',{name:'RU',exact:true}).click();
  await view.getByRole('heading',{name:'Бюджет события и мудборд',exact:true}).waitFor();
  await view.getByRole('button',{name:'EN',exact:true}).click();
  await route(view,'portfolio');await view.locator('[data-filter="brand"]').click();
  await view.locator('[data-case-open="atelier"]').click();await view.locator('#case-modal.open').waitFor();
  await view.locator('#close-modal').click();
  await view.locator('[data-open-drawer]:visible').first().click();await view.locator('#booking-drawer.open').waitFor();
  await view.locator('#booking-form [name="name"]').fill('Template verification');
  await view.locator('#booking-form [name="email"]').fill('template@example.test');
  await view.locator('#booking-form [type="submit"]').click();
  await view.locator('#booking-confirmation').getByText('Demo: no information was sent.',{exact:true}).waitFor();
  await view.locator('[data-close-drawer]').click();
  await demo.getByRole('button',{name:'Use template',exact:true}).click();
  await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  await page.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).waitFor();
  console.log('SOIRÉE: isolated editor opened');
  const editor=page.frameLocator('iframe').first();
  await editor.locator('[data-i18n="heroSubtitle"][data-wb-field]').waitFor();
  await editor.locator('img[data-baddy-image="hero"][data-wb-field]').waitFor();
  const assets=await page.evaluate(async()=>{
   const app=await import('/assets/index-BIh05mbW.js'),site=structuredClone(app.g().site);
   if(site.meta.templateId!=='soiree-atelier')throw Error('Wrong template in editor');
   site.pages[0].sections[0].props.soiree_heroSubtitle={en:'Verified celebration studio',ru:'Проверенная студия праздников'};
   await app.e(site);
   return site.assets.filter(asset=>asset.path.startsWith('/assets/soiree-atelier/')).map(asset=>({path:asset.path,bytes:asset.data.length}));
  });
  assert.equal(assets.length,3);assert.ok(assets.every(asset=>asset.bytes>100000));
  await editor.getByText('Verified celebration studio',{exact:true}).waitFor();
  console.log('SOIRÉE: text and image bindings and saved model edit verified');
  const [download]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);
  const file=join(scratch,'soiree.html');await download.saveAs(file);
  const offline=await context.newPage(),external=[];offline.on('pageerror',error=>errors.push(error.message));
  await offline.route(/^https?:/,route=>{external.push(route.request().url());return route.abort();});
  await offline.goto(pathToFileURL(file).href);
  const standalone=offline.frameLocator('iframe[title="Website"]');
  await standalone.getByText('Verified celebration studio',{exact:true}).waitFor();await photos(standalone);
  await route(standalone,'calculator');assert.match(await standalone.locator('#calc-total').innerText(),/\$/);
  assert.deepEqual(external,[]);
  console.log('SOIRÉE: offline HTML verified');
  await page.getByRole('banner').getByRole('button',{name:'Export',exact:true}).click();
  const archive=page.waitForEvent('download');await page.getByRole('button',{name:'Export ZIP',exact:true}).click();
  const approval=page.locator('.baddyy-action-dialog[open]');
  await Promise.race([archive,approval.waitFor()]);if(await approval.isVisible())await approval.getByRole('button',{name:'Continue'}).click();
  const zip=join(scratch,'soiree.zip');await (await archive).saveAs(zip);execFileSync('unzip',['-tq',zip]);
  const paths=execFileSync('unzip',['-Z1',zip],{encoding:'utf8'}).trim().split('\n');
  const index=paths.find(path=>path.split('/').length===2&&path.endsWith('/index.html'));assert.ok(index);
  const project=paths.find(path=>path.endsWith('/site.json'));assert.ok(project);
  const saved=JSON.parse(execFileSync('unzip',['-p',zip,project],{encoding:'utf8'}));
  assert.equal(saved.pages[0].sections[0].props.soiree_heroSubtitle.ru,'Проверенная студия праздников');
  assert.ok(paths.some(path=>path.endsWith('/ru/index.html')));
  for(const asset of assets)assert.ok(paths.some(path=>path.endsWith(asset.path)),asset.path);
  execFileSync('unzip',['-q',zip,'-d',scratch]);exportedHost=await serve(join(scratch,index.split('/')[0]));
  const exported=await context.newPage();exported.on('pageerror',error=>errors.push(error.message));
  for(const [path,heading] of [['/','Verified celebration studio'],['/ru/','Проверенная студия праздников']]){
   await exported.goto(exportedHost.url+path);await exported.getByText(heading,{exact:true}).waitFor();await photos(exported);
   await route(exported,'calculator');assert.match(await exported.locator('#calc-total').innerText(),/\$/);
   await exported.locator('[data-open-drawer]:visible').first().click();
   await exported.locator('#booking-drawer.open').waitFor();
   assert.equal(await exported.locator('#booking-form').getAttribute('data-lead'),'soiree-request');
   await exported.locator('#booking-form [type="submit"]:disabled').waitFor();
   await exported.locator('[data-lead-off-note]').first().waitFor();
  }
  assert.deepEqual(errors,[]);
  console.log('SOIRÉE: isolated project creation, 390/768/1280 layouts, bilingual interactions, editor text/photo bindings, saved edits, offline HTML, bilingual ZIP and unconnected-form notices verified.');
 }finally{exportedHost?.close();await context.close();await rm(scratch,{recursive:true,force:true});}
}
