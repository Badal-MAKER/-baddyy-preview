import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

export async function checkPrismBeauty(browser,base){
  const page=await browser.newPage({locale:'en-US',viewport:{width:390,height:844},deviceScaleFactor:3,acceptDownloads:true});
  page.setDefaultTimeout(12000);
  const url=slug=>base+'/prism-beauty/'+slug;
  try{
    await page.goto(url(''));
    await page.getByRole('link',{name:'Shop by My Skin Need'}).click();
    const filters=page.locator('[data-pb-form=filters]');
    await filters.getByLabel('Skin need').selectOption('hydration');
    await filters.getByLabel('Ingredient').selectOption('hyaluronic-acid');
    await filters.getByLabel('Max price, USD').fill('5');
    await filters.getByRole('button',{name:'See matches'}).click();
    await page.getByText('No results. Try changing: budget.').waitFor();
    await page.getByRole('button',{name:'Relax suggested filter'}).click();
    await page.getByText('Matches: Hydration · Hyaluronic acid').waitFor();
    await page.getByRole('link',{name:'Choose size'}).click();
    await page.getByLabel('Size').selectOption('50');
    assert.equal(await page.getByRole('button',{name:'Add to bag'}).isDisabled(),true);
    await page.getByText('This size is unavailable. Choose another size.').waitFor();
    await page.getByLabel('Size').selectOption('30');
    await page.getByRole('button',{name:'Add to bag'}).click();
    await page.goBack();
    assert.equal(await filters.getByLabel('Ingredient').inputValue(),'hyaluronic-acid');
    await page.getByRole('link',{name:'RU',exact:true}).click();
    await page.getByRole('heading',{name:'Подбор ухода',exact:true}).waitFor();
    assert.equal(await filters.getByLabel('Ингредиент').inputValue(),'hyaluronic-acid');
    await page.getByRole('link',{name:'Корзина (1)'}).click();
    await page.getByRole('link',{name:'EN',exact:true}).click();
    await page.getByRole('link',{name:'Continue to checkout'}).click();
    await page.getByLabel('Full name').fill('Demo User');
    await page.getByLabel('Email',{exact:true}).fill('demo@example.com');
    await page.getByLabel('Delivery address').fill('Demo address');
    await page.getByLabel('Simulate a payment error').check();
    await page.getByRole('button',{name:'Pay in demo'}).click();
    await page.getByText(/Demo payment failed/).waitFor();
    await page.reload();
    assert.equal(await page.getByLabel('Delivery address').inputValue(),'Demo address');
    await page.getByRole('button',{name:'Pay in demo'}).click();
    await page.getByRole('link',{name:'Open tracking'}).click();
    await page.getByText(/PB-.+Demo order received/).waitFor();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
    await page.goto(base+'/?view=templates&niche=ecommerce&q=prism%20beauty');
    const cover=page.getByRole('img',{name:'Demo homepage: PRISM BEAUTY'});
    await cover.waitFor();
    assert.match(await cover.getAttribute('srcset'),/prism-beauty-1280\.webp.+1280w/);
    const image=await cover.evaluate(async img=>{
      await img.decode();
      return {url:img.currentSrc,ratio:img.naturalWidth/img.naturalHeight};
    });
    assert.ok(Math.abs(image.ratio-2)<0.02);
    assert.match(image.url,/prism-beauty-(1280|2560)\.webp/);
    await page.getByRole('button',{name:'View demo: PRISM BEAUTY'}).click();
    const demo=page.getByRole('dialog',{name:'Demo: PRISM BEAUTY'});
    await demo.frameLocator('iframe').getByRole('heading',{name:'Find what fits your skin'}).waitFor();
    await demo.getByRole('button',{name:'Desktop 1280'}).click();
    assert.equal(await demo.frameLocator('iframe').locator('html').evaluate(()=>innerWidth),1280);
    await demo.getByLabel('Preview page').selectOption('finder');
    await demo.frameLocator('iframe').getByRole('heading',{name:'Skin Finder',exact:true}).waitFor();
    await demo.getByRole('button',{name:'Use template'}).click();
    await page.getByRole('button',{name:'Choose Simple start'}).click();
    const [file]=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML'}).click()]);
    const html=await readFile(await file.path(),'utf8');
    assert.match(html,/data-prism-beauty/);
    assert.match(html,/Подбор ухода/);
  }finally{await page.close();}
}
