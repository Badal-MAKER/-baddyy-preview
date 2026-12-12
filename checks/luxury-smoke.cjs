const {chromium}=require('playwright');
const assert=require('node:assert/strict');
(async()=>{
const browser=await chromium.launch({headless:true,args:['--no-sandbox']});
const results=[];
for(const id of ['solaris-riviera','aura-skyline']){
 const page=await browser.newPage({viewport:{width:1440,height:1000}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://localhost:8080/'+id+'/');await page.waitForFunction(()=>document.querySelector('h1'));
 await page.waitForTimeout(250);
 assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('img').evaluateAll(xs=>xs.every(x=>x.complete&&x.naturalWidth>0)),true);
 await page.screenshot({path:'output/'+id+'-desktop.png',fullPage:false});
 await page.click('[data-action="language"]');assert.match(await page.locator('h1').innerText(),/[А-Яа-я]/);
 await page.click('[data-action="language"]');
 await page.locator('#search-form').evaluate(f=>f.requestSubmit());await page.waitForSelector('[data-card]');assert.equal(await page.locator('[data-card]').count(),6);
 await page.selectOption('[data-filter="location"]',id==='solaris-riviera'?'Monaco':'Garden Quarter');assert.equal(await page.locator('[data-card]').count(),id==='solaris-riviera'?1:2);
 await page.click('[data-action="reset"]');
 for(const x of (await page.locator('[data-compare]').all()).slice(0,3))await x.click();
 assert.equal(await page.locator('[data-action="compare-dialog"]').isEnabled(),true);
 await page.locator('[data-compare]').nth(3).click();assert.match(await page.locator('.notice').innerText(),/3/);
 await page.click('[data-action="compare-dialog"]');assert.equal(await page.locator('dialog[open] th').count()>3,true);await page.click('[data-action="close-dialog"]');
 if(id==='solaris-riviera'){await page.click('[data-pin="eze"]');assert.equal(await page.locator('#card-eze').getAttribute('class'),'card active');}
 await page.locator('[data-open]').first().click();await page.waitForSelector('.main-gallery');await page.click('[data-gallery="1"]');assert.equal(await page.locator('[data-gallery="1"]').getAttribute('aria-pressed'),'true');
 if(id==='aura-skyline'){const before=await page.locator('.room-output').innerText();await page.click('[data-room="1"]');assert.notEqual(await page.locator('.room-output').innerText(),before);}else{await page.click('[data-action="walk"]');assert.match(await page.locator('table').innerText(),/84/);}
 await page.locator('[data-page="invest"]').click();await page.waitForSelector('[data-calc="price"]');const initial=await page.locator('[data-result="primary"]').innerText();
 await page.locator('[data-calc="'+(id==='aura-skyline'?'interest':'occupancy')+'"]').evaluate(e=>{e.value=e.min;e.dispatchEvent(new Event('input',{bubbles:true}));});assert.notEqual(await page.locator('[data-result="primary"]').innerText(),initial);assert.equal(await page.locator('.result-panel').innerText().then(s=>/NaN|Infinity/.test(s)),false);
 await page.locator('[data-page="booking"]').click();await page.fill('[name="name"]','Test Viewer');await page.fill('[name="email"]','viewer@example.com');await page.fill('[name="date"]','2027-06-20');await page.check('[name="consent"]');await page.locator('#booking-form button[type="submit"]').click();assert.equal(await page.locator('#confirmation').isVisible(),true);assert.equal(await page.evaluate(id=>JSON.parse(localStorage.getItem(id+'-viewing-requests')).length,id),1);
 await page.setViewportSize({width:390,height:844});await page.goto('http://localhost:8080/'+id+'/');await page.waitForSelector('h1');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);await page.screenshot({path:'output/'+id+'-mobile.png',fullPage:true});
 assert.deepEqual(errors,[]);results.push({id,status:'passed',checks:['bilingual','filters','comparison limit','gallery','floorplan or distances','calculator','local booking','mobile overflow','image fallback','runtime errors']});await page.close();
}
await browser.close();require('fs').writeFileSync('output/test-results.json',JSON.stringify(results,null,2));console.log(JSON.stringify(results,null,2));
})().catch(e=>{console.error(e);process.exit(1)});
