import assert from 'node:assert/strict';
import {mkdtemp,readFile,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

export async function checkForgefield(browser, base, published = false) {
  const page=await browser.newPage({locale:'en-US',viewport:{width:390,height:844},acceptDownloads:true});
  page.setDefaultTimeout(15000);
  let scratch;
  try {
    await page.goto(base+'/?view=templates&niche=b2b&q=forgefield');
    await page.getByRole('button',{name:published?'View demo: FORGEFIELD':'View demo',exact:true}).click();
    const dialog=page.getByRole('dialog',{name:'Demo: FORGEFIELD',exact:true});
    await dialog.getByRole('button',{name:'Phone 390',exact:true}).click();
    const frame=dialog.frameLocator('iframe');
    await frame.locator('[data-forgefield][data-ready]').waitFor();
    assert.ok(await frame.locator('html').evaluate(el=>el.scrollWidth<=391));
    await frame.getByRole('link',{name:'Systems',exact:true}).click();
    await frame.getByRole('link',{name:'View system',exact:true}).first().click();
    await frame.getByRole('link',{name:'Configure this system'}).click();
    // A new document exposes its HTML form before deferred hydration restores the selected family.
    const config=frame.locator('[data-forgefield][data-ready] [data-ff-config]');
    await config.waitFor();
    assert.equal(await config.locator('[name=family]').inputValue(),'pallet');
    const values={rate:20,length:450,width:320,height:230,weight:18,palletLength:1200,palletWidth:1000,floorLength:3.2,floorWidth:4};
    for (const [name,value] of Object.entries(values)) await config.locator('[name='+name+']').fill(String(value));
    await config.getByRole('button',{name:'Check configuration'}).click();
    await frame.getByText(/configuration incompatible/i).waitFor();
    await config.locator('[name=floorLength]').fill('5');
    await config.getByRole('button',{name:'Check configuration'}).click();
    await frame.locator('[data-ff-spec]').filter({hasText:'FF-P24'}).waitFor();
    const [spec]=await Promise.all([page.waitForEvent('download'),frame.getByRole('button',{name:'Save specification'}).click()]);
    assert.match(await readFile(await spec.path(),'utf8'),/20 cases\/min/);
    await frame.getByRole('link',{name:'View drawing'}).click();
    const [drawing]=await Promise.all([page.waitForEvent('download'),frame.getByRole('button',{name:'Download demonstration drawing'}).click()]);
    assert.match(await readFile(await drawing.path(),'utf8'),/NOT TO SCALE/);
    await frame.getByRole('link',{name:'Back to specification'}).click();
    await frame.getByRole('link',{name:'Check requirements'}).click();
    await frame.getByLabel('Floor and anchoring').check();
    await frame.getByRole('link',{name:'Back to specification'}).click();
    await frame.locator('.ff-panel').getByRole('link',{name:'Request quote',exact:true}).click();
    await frame.getByLabel('Company',{exact:true}).fill('Demo Factory');
    await frame.getByLabel('Contact name').fill('Test User');
    await frame.getByLabel('Work email').fill('test@example.com');
    const failure=frame.getByLabel('Simulate a failed submission');
    await failure.check();
    await frame.getByRole('button',{name:'Submit demo request'}).click();
    await frame.locator('[data-ff-error]:visible').waitFor();
    assert.equal(await frame.getByLabel('Company',{exact:true}).inputValue(),'Demo Factory');
    await failure.uncheck();
    await frame.getByRole('button',{name:'Submit demo request'}).click();
    await frame.locator('[data-ff-receipt]').filter({hasText:/Reference FF-/}).waitFor();
    await frame.getByRole('link',{name:'Industries',exact:true}).click();
    await frame.getByRole('heading',{name:'Automation for food & beverage plants',exact:true}).waitFor();
    await frame.getByRole('link',{name:'Production tasks'}).click();
    await frame.getByRole('heading',{name:'Palletizing for high-mix lines',exact:true}).waitFor();
    await dialog.getByRole('button',{name:'Use template',exact:true}).click();
    if(published) await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
    else await page.getByRole('banner').getByRole('button',{name:'Export',exact:true}).click();
    const [file]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);
    scratch=await mkdtemp(join(tmpdir(),'forgefield-smoke-'));
    const html=join(scratch,'forgefield.html');
    await file.saveAs(html);
    assert.match(await readFile(html,'utf8'),/data-forgefield/);
    await page.goto(pathToFileURL(html).href);
    const offline=page.frameLocator('iframe');
    await offline.getByRole('link',{name:'Systems',exact:true}).click();
    await offline.getByRole('link',{name:'View system',exact:true}).first().click();
    await offline.getByRole('link',{name:'Configure this system'}).click();
    const offlineConfig=offline.locator('[data-forgefield][data-ready] [data-ff-config]');
    await offlineConfig.waitFor();
    assert.equal(await offlineConfig.locator('[name=family]').inputValue(),'pallet');
    for(const [name,value] of Object.entries({...values,floorLength:5})) {
      await offlineConfig.locator('[name='+name+']').fill(String(value));
    }
    await offlineConfig.getByRole('button',{name:'Check configuration'}).click();
    await offline.locator('[data-ff-spec]').filter({hasText:'FF-P24'}).waitFor();
    await offline.getByRole('link',{name:'Edit inputs'}).click();
    await offlineConfig.waitFor();
    assert.equal(await offlineConfig.locator('[name=rate]').inputValue(),'20');
    await page.setViewportSize({width:1280,height:900});
    await page.goto(base+'/forgefield/food-beverage/');
    await page.getByRole('heading',{name:'Automation for food & beverage plants',level:1}).waitFor();
    assert.ok(await page.locator('html').evaluate(el=>el.scrollWidth<=1280));
  } finally {await page.close();if(scratch) await rm(scratch,{recursive:true,force:true});}
}

