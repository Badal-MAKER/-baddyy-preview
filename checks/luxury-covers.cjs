const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  await fs.mkdir('output/luxury-previews',{recursive:true});
  for(const id of ['solaris-riviera','aura-skyline']){
   for(const lang of ['en','ru']){
    const page=await browser.newPage({viewport:{width:1440,height:720},deviceScaleFactor:0.5});
    await page.goto('http://localhost:8080/'+id+'/?lang='+lang,{waitUntil:'networkidle'});
    await page.locator('h1').waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.locator('img').evaluateAll(images=>Promise.all(images.map(image=>image.decode())));
    assert.ok(await page.locator('header').isVisible());
    assert.ok(await page.locator('#search-form').isVisible());
    assert.equal(await page.locator('dialog[open]').count(),0);
    const data=await page.screenshot({type:'jpeg',quality:85,fullPage:false,animations:'disabled'});
    const path='assets/luxury/previews/'+id+'-'+lang+'.jpg';
    await fs.writeFile('output/luxury-previews/'+id+'-'+lang+'.jpg',data);
    console.log('Captured homepage: '+path);
    await page.close();
   }
  }

  const catalogue=await browser.newPage({viewport:{width:1440,height:1000},locale:'en-US'});
  await catalogue.goto('http://localhost:8080/?view=templates&niche=realestate');
  await catalogue.locator('.baddyy-template-card h3').first().waitFor();
  for(const width of [390,1440]){
   await catalogue.setViewportSize({width,height:1000});
   for(const lang of ['en','ru']){
    if(await catalogue.locator('html').getAttribute('lang')!==lang){
     await catalogue.getByRole('button',{name:'Language',exact:true}).click();
     await catalogue.waitForFunction(lang=>document.documentElement.lang===lang,lang);
    }
    for(const id of ['aura-skyline','solaris-riviera']){
     const image=catalogue.locator('img[data-baddy-home-preview="'+id+'"]');
     await image.waitFor();
     await catalogue.waitForFunction(({id,lang})=>document.querySelector('img[data-baddy-home-preview="'+id+'"]')?.getAttribute('src')?.includes(id+'-'+lang+'.jpg'),{id,lang});
     await image.evaluate(image=>image.decode());
     assert.equal(await image.evaluate(image=>image.naturalWidth/image.naturalHeight),2);
     assert.ok(!(await image.getAttribute('src')).includes('-hero.jpg'));
    }
    const names=await catalogue.locator('.baddyy-template-card h3').allTextContents();
    assert.deepEqual(names.slice(0,2),['AURA SKYLINE','SOLARIS RIVIERA']);
    await catalogue.screenshot({path:'output/catalogue-'+lang+'-'+width+'.jpg',type:'jpeg',quality:80,animations:'disabled'});
    console.log('Verified homepage previews: '+lang+' / '+width+'px');
   }
  }
  await catalogue.close();
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
