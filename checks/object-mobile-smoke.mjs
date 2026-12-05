import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

export async function checkObjectMobile(browser,base){
 const page=await browser.newPage({locale:'en-US',viewport:{width:390,height:820},ignoreHTTPSErrors:true,acceptDownloads:true});
 page.setDefaultTimeout(15000);
 const url=path=>base+'/object-mobile/'+path;
 try{
 await page.goto(url('phones/'));
 const compare=page.getByRole('button',{name:'Add to compare'});
 for(let i=0;i<3;i++)await compare.first().click();
 await page.getByRole('link',{name:'Compare',exact:true}).click();
 await page.getByRole('table',{name:'Smartphone comparison'}).waitFor();
 assert.equal(await page.getByRole('columnheader').count(),4);
 await page.getByLabel('Only differences').check();
 assert.equal(await page.getByRole('rowheader',{name:'Panel',exact:true}).count(),0);
 await page.getByRole('link',{name:'O1 Smartphone'}).click();
 await page.getByRole('button',{name:'Silver 512 GB — unavailable'}).click();
 await page.getByRole('button',{name:'Save availability alert'}).click();
 await page.getByText(/Alert saved/).waitFor();
 await page.getByRole('button',{name:'Silver 256 GB — in stock'}).click();
 await page.getByRole('button',{name:'Add to bag'}).click();
 await page.getByRole('link',{name:'Complete Your Setup',exact:true}).click();
 const picker=page.getByLabel('Your exact phone model');
 assert.equal(await picker.inputValue(),'o1');
 await page.getByText(/Incompatible · The case dimensions/).waitFor();
 await page.getByText(/Works with limits · O1 charges at up to 27 W/).waitFor();
 await picker.selectOption('o3');
 await page.getByText(/Unverified · Compatibility has not been verified/).first().waitFor();
 await picker.selectOption('o1');
 await page.getByLabel('Include Fast Charger 30W').uncheck();
 await page.getByLabel('Include USB-C Cable').uncheck();
 await page.getByLabel('Include Wireless Earbuds').uncheck();
 await page.getByRole('button',{name:'Clear option — in stock'}).click();
 await page.getByRole('button',{name:'Add selected items'}).click();
 await page.getByRole('link',{name:'Bag (2)'}).click();
 await page.getByRole('button',{name:'Simulate price change'}).first().click();
 await page.getByText(/Price changed from/).waitFor();
 await page.getByRole('button',{name:'Accept updated price'}).click();
 await page.getByRole('link',{name:'Guest checkout'}).click();
 for(const [label,value] of [['Contact name','Demo Customer'],['Email','demo@example.com'],['Delivery address','Demo Address'],['Postal code','12345']]) await page.getByLabel(label).fill(value);
 const fail=page.getByLabel('Simulate a payment failure');
 await fail.check();await page.getByRole('button',{name:'Pay in demo'}).click();
 await page.getByText(/Demo payment failed/).waitFor();
 assert.equal(await page.getByLabel('Delivery address').inputValue(),'Demo Address');
 await fail.uncheck();await page.getByRole('button',{name:'Pay in demo'}).click();
 await page.getByText(/Demo order FS-/).waitFor();
 await page.goto(base+'/?view=templates&niche=ecommerce&q=object%20mobile');
 await page.getByRole('button',{name:'View demo: OBJECT MOBILE'}).click();
 const dialog=page.getByRole('dialog',{name:'Demo: OBJECT MOBILE'});
 await dialog.frameLocator('iframe').getByRole('heading',{name:'Objects in Pockets',exact:true}).waitFor();
 await dialog.getByRole('button',{name:'Use template'}).click();
 await page.getByRole('button',{name:'Choose Simple start'}).click();
 const [file]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML'}).click()]);
 assert.match(await readFile(await file.path(),'utf8'),/data-object-mobile/);
 }finally{await page.close();}
}
