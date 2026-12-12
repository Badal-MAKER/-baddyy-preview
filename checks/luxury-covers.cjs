const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  await fs.mkdir('output/luxury-previews',{recursive:true});
  for(const id of ['solaris-riviera','aura-skyline']){
   for(const lang of ['en','ru']){
    const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:0.5});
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
    console.log('BADDY_PREVIEW_JSON='+JSON.stringify({path,data:data.toString('base64')}));
    await page.close();
   }
  }
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exit(1)});
