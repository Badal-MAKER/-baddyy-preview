import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

export async function checkClarity(browser, base) {
  const page = await browser.newPage({locale:'en-US',viewport:{width:390,height:844},acceptDownloads:true});
  try {
    await page.goto(base + '/?view=templates&niche=medical&q=clarity');
    const card = page.getByRole('button',{name:'View demo: Clarity Clinic',exact:true});
    await card.click();
    const dialog = page.getByRole('dialog',{name:'Demo: Clarity Clinic',exact:true});
    await dialog.getByRole('button',{name:'Phone 390',exact:true}).click();
    const shop = dialog.frameLocator('iframe');
    await shop.locator('[data-clarity][data-ready]').waitFor();
    assert.ok(await shop.locator('html').evaluate(el => el.scrollWidth <= 391));
    await shop.getByRole('button',{name:'Dermatology',exact:true}).click();
    await shop.getByText('Dr. Maya Chen',{exact:true}).waitFor();
    await shop.getByRole('button',{name:'Video visit',exact:true}).click();
    await shop.getByRole('combobox',{name:'How will you pay?'}).selectOption('self');
    await shop.getByText('Demo estimate: $120',{exact:true}).waitFor();
    await shop.locator('[data-dates] button').nth(2).click();
    await shop.locator('[data-slots] button:not(:disabled)').first().click();
    await shop.getByRole('button',{name:/^Confirm /}).click();
    await shop.getByText('Demo confirmation only. No appointment was booked.').waitFor();
    await shop.getByRole('button',{name:'Ask a nurse'}).click();
    await shop.getByText(/No nurse is connected/).waitFor();
    await shop.getByRole('link',{name:'Find a doctor',exact:true}).click();
    await shop.getByRole('heading',{name:'Matching clinicians and services'}).waitFor();
    await shop.getByRole('searchbox',{name:'Doctor, symptom or service'}).fill('rash');
    assert.equal(await shop.locator('[data-directory-item]:visible').count(),1);
    await shop.getByRole('link',{name:'View profile',exact:true}).click();
    await shop.getByRole('heading',{name:'Dr. Maya Chen',exact:true,level:1}).waitFor();
    assert.equal(await shop.locator('[data-doctor] option').count(),2);
    await shop.locator('[data-slots] button:not(:disabled)').first().click();
    await shop.getByRole('button',{name:/^Confirm /}).click();
    await shop.getByText('Demo confirmation only. No appointment was booked.').waitFor();
    await shop.getByRole('link',{name:'Specialties',exact:true}).click();
    await shop.getByRole('heading',{name:'Browse by specialty',exact:true}).waitFor();
    await shop.getByRole('article').filter({hasText:'Dermatology'}).getByRole('link',{name:'Explore specialty'}).click();
    await shop.getByRole('heading',{name:'Meet the care team',exact:true}).waitFor();
    await shop.getByRole('link',{name:'Check-ups',exact:true}).click();
    await shop.getByRole('heading',{name:'Compare check-up programmes',exact:true}).waitFor();
    await shop.getByRole('link',{name:'Locations',exact:true}).click();
    await shop.getByRole('heading',{name:'Three example clinics',exact:true}).waitFor();
    await shop.getByRole('article').filter({hasText:'Riverside'}).getByRole('link',{name:'View branch details'}).click();
    await shop.getByRole('heading',{name:'Care at this branch',exact:true}).waitFor();
    await shop.getByRole('link',{name:'Prices',exact:true}).click();
    await shop.getByRole('combobox',{name:'Price table coverage'}).selectOption('insurance');
    assert.equal(await shop.locator('[data-table-price]').first().innerText(),'$0');
    await shop.getByLabel('Clinic navigation').getByRole('link',{name:'Patients & visitors',exact:true}).click();
    await shop.getByRole('heading',{name:'Before and after your visit',exact:true}).waitFor();
    await shop.getByRole('link',{name:'Pay a bill',exact:true}).click();
    await shop.getByRole('heading',{name:'Sample statement',exact:true}).waitFor();
    await shop.getByRole('link',{name:'Patient portal',exact:true}).click();
    await shop.getByRole('heading',{name:'Patient dashboard preview',exact:true}).waitFor();
    await shop.getByRole('link',{name:'Careers',exact:true}).click();
    await shop.getByRole('heading',{name:'Example open roles',exact:true}).waitFor();
    await shop.getByRole('link',{name:'For referring physicians',exact:true}).click();
    await shop.getByRole('heading',{name:'Referral workflow',exact:true}).waitFor();
    await dialog.getByRole('button',{name:'Use template',exact:true}).click();
    await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
    const [file] = await Promise.all([
      page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click()
    ]);
    assert.match(await readFile(await file.path(),'utf8'),/data-clarity/);
  } finally {
    await page.close();
  }
}
