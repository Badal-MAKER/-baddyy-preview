import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

export async function checkTradeDesk(browser,base,published=false) {
  const page=await browser.newPage({locale:'en-US',viewport:{width:390,height:844},acceptDownloads:true,ignoreHTTPSErrors:true});
  page.setDefaultTimeout(18000);
  try {
    await page.goto(base+'/?view=templates&niche=b2b&q=mendeleev%20trade');
    await page.getByRole('button',{name:published?'View demo: Mendeleev Trade':'View demo',exact:true}).click();
    const demo=page.getByRole('dialog',{name:'Demo: Mendeleev Trade',exact:true});
    await demo.getByRole('button',{name:'Phone 390',exact:true}).click();
    const frame=demo.frameLocator('iframe');
    const nav=frame.getByRole('navigation',{name:'Trade navigation'});
    await frame.locator('[data-trade][data-ready]').waitFor();
    assert.ok(await frame.locator('html').evaluate(el=>el.scrollWidth<=391));
    await frame.getByRole('combobox',{name:'Risk level'}).selectOption('low');
    await frame.locator('[data-mt-detail="black-sea"]').waitFor();
    assert.equal(await frame.locator('[data-mt-feature]:visible').count(),1);
    await nav.getByRole('link',{name:'Corridors',exact:true}).click();
    await frame.getByRole('heading',{name:'Corridors',exact:true,level:1}).waitFor();
    await frame.locator('[data-mt-route="east-asia"]').click();
    await frame.locator('[data-mt-detail="east-asia"]').waitFor();
    assert.match(await frame.getByRole('link',{name:'Use this corridor'}).getAttribute('href'),/corridor=east-asia/);
    await frame.getByRole('link',{name:'Use this corridor'}).click();
    const chosen = frame.getByRole('combobox',{name:'Selected corridor'});
    await chosen.waitFor();
    assert.equal(await chosen.inputValue(),'east-asia');
    await nav.getByRole('link',{name:'Settlements',exact:true}).click();
    await frame.getByText(/Tranche 1 · Inspection/).click();
    await frame.getByText(/Release follows the inspection certificate/).waitFor();
    await nav.getByRole('link',{name:'Inspections',exact:true}).click();
    await frame.getByLabel('Select a demo document').setInputFiles({name:'lot-demo.pdf',mimeType:'application/pdf',buffer:Buffer.from('demo fixture')});
    await frame.getByText('Selected locally: lot-demo.pdf',{exact:true}).waitFor();
    await frame.getByRole('link',{name:'Start Deal',exact:true}).click();
    await frame.getByRole('combobox',{name:'Selected corridor'}).selectOption('east-asia');
    await frame.getByRole('button',{name:'Continue',exact:true}).click();
    await frame.getByRole('spinbutton',{name:'Lot quantity (t)'}).fill('0');
    await frame.getByRole('button',{name:'Continue',exact:true}).click();
    await frame.getByRole('heading',{name:'Lot',exact:true}).waitFor();
    await frame.getByRole('spinbutton',{name:'Lot quantity (t)'}).fill('750');
    await frame.getByRole('button',{name:'Continue',exact:true}).click();
    await frame.getByRole('button',{name:'Continue',exact:true}).click();
    assert.equal(await frame.locator('[data-mt-summary="quantity"]').textContent(),'750');
    assert.equal(await frame.locator('[data-mt-summary="corridor"]').textContent(),'Singapore → Shanghai');
    await frame.getByRole('button',{name:'Create demo draft',exact:true}).click();
    await frame.getByRole('status').filter({hasText:/no funds moved/i}).waitFor();
    await demo.getByRole('button',{name:'Use template',exact:true}).click();
    if(published) await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
    else await page.getByRole('banner').getByRole('button',{name:'Export',exact:true}).click();
    const [file]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()]);
    assert.match(await readFile(await file.path(),'utf8'),/data-trade/);
  }finally{await page.close();}
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const {chromium,webkit}=createRequire(import.meta.url)('playwright');
  const engine=process.argv[2]==='webkit'?webkit:chromium;
  const base='http://127.0.0.1:4373';
  const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port','4373','--strictPort'],{stdio:'ignore'});
  let browser;
  try{
    for(let i=0;!await fetch(base).then(r=>r.ok,()=>false);i++){
      if(i===59||server.exitCode!==null) throw Error('Vite preview did not start');
      await new Promise(resolve=>setTimeout(resolve,200));
    }
    browser=await engine.launch();
    // Источник собран с интерфейсом main: тот же путь, что и на опубликованном сайте.
    await checkTradeDesk(browser,base,true);
    console.log('PASS: Mendeleev Trade mobile demo, map filters, tranche, documents, draft and HTML export');
  }finally{await browser?.close();server.kill();}
}
