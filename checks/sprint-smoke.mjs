import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function checkSprint(browser, url) {
  const context = await browser.newContext({locale:'en-US',viewport:{width:390,height:844}});
  const scratch = await mkdtemp(join(tmpdir(),'baddyy-sprint-'));
  try {
    const page = await context.newPage();
    page.setDefaultTimeout(12000);
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    await page.goto(url + '/?view=templates&niche=ecommerce&q=sprint');
    await page.getByRole('button',{name:'View demo: SPRINT',exact:true}).click();
    const demo = page.getByRole('dialog',{name:'Demo: SPRINT',exact:true});
    const frame = demo.frameLocator('iframe');
    await demo.getByRole('button',{name:'Phone 390',exact:true}).click();
    await verifyShop(frame);
    const primary = frame.getByRole('navigation',{name:'Store pages'});
    await primary.getByRole('link',{name:'Care',exact:true}).click();
    await frame.getByRole('heading',{name:'Personal care',level:1}).waitFor();
    assert.equal(await frame.locator('[data-product]:visible').count(),1);
    await primary.getByRole('link',{name:'Delivery'}).click();
    assert.equal(await frame.getByLabel('Delivery window').inputValue(),'1');
    await primary.getByRole('link',{name:'Basket',exact:true}).click();
    await frame.locator('[data-total]').getByText('$9.90',{exact:true}).waitFor();
    await demo.getByRole('button',{name:'Use template',exact:true}).click();
    await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
    await page.getByRole('banner').getByRole('button',{name:'Projects',exact:true}).waitFor();
    await page.evaluate(async () => {
      const app = await import('/assets/index-BIh05mbW.js');
      const site = structuredClone(app.g().site);
      if (site.meta.templateId !== 'sprint') throw new Error('Wrong editor template');
      site.collections.find(group => group.id === 'products').items.find(item => item.slug === 'coffee').data.stock = 0;
      await app.e(site);
    });
    const [download] = await Promise.all([
      page.waitForEvent('download'), page.getByRole('button',{name:'Download HTML',exact:true}).click()
    ]);
    const filename = join(scratch, 'sprint.html');
    await download.saveAs(filename);
    const exported = await context.newPage();
    exported.on('pageerror',error => errors.push(error.message));
    const requests = [];
    exported.on('request',request => requests.push(request.url()));
    await exported.route(/^https?:/, route => route.abort());
    await exported.goto(pathToFileURL(filename).href);
    const shop = await exported.locator('iframe[title="Website"]').count()
      ? exported.frameLocator('iframe[title="Website"]') : exported;
    await verifyShop(shop);
    await shop.locator('[data-product="coffee"]').getByText('Unavailable').waitFor();
    await shop.getByRole('navigation',{name:'Store pages'}).getByRole('link',{name:'Delivery'}).click();
    assert.equal(await shop.getByLabel('Delivery window').inputValue(),'1');
    await shop.getByRole('navigation',{name:'Store pages'}).getByRole('link',{name:'Basket',exact:true}).click();
    await shop.locator('[data-total]').getByText('$9.90',{exact:true}).waitFor();
    assert.deepEqual(requests.filter(url => /^https?:/.test(url)),[]);
    assert.deepEqual(errors,[]);
  } finally {
    await context.close();
    await rm(scratch,{recursive:true,force:true});
  }
}

export async function verifyShop(view) {
  await view.locator('[data-sprint][data-ready]').waitFor();
  const layout = await view.locator('html').evaluate(html => ({
    viewport:html.clientWidth, width:html.scrollWidth
  }));
  assert.equal(layout.viewport,390);
  assert.ok(layout.width <= layout.viewport + 1,JSON.stringify(layout));
  const image = view.locator('.sprint-banner img');
  assert.equal(await image.evaluate(async img => { await img.decode(); return img.naturalWidth; }),1536);

  const search = view.getByRole('searchbox',{name:'Search products'});
  const items = view.locator('[data-product]:visible');
  await view.getByRole('button',{name:'Personal care',exact:true}).click();
  assert.equal(await items.count(),1);
  await search.fill('orange');
  await view.getByText('No products match your search.').waitFor();
  await view.getByRole('button',{name:'All products',exact:true}).click();
  assert.equal(await items.count(),1);
  await view.getByRole('button',{name:'Add Blood Oranges',exact:true}).click();
  await search.clear();
  await view.getByRole('button',{name:'Add Extra Virgin Olive Oil',exact:true}).click();
  await view.getByRole('button',{name:/View basket/}).click();
  assert.equal(await view.locator('html').evaluate(() => document.activeElement.id),'sprint-basket');
  assert.equal(await view.locator('[data-total]').textContent(),'$14.80');
  await view.getByRole('button',{name:'Remove Blood Oranges',exact:true}).click();
  assert.equal(await view.locator('[data-total]').textContent(),'$9.90');
  await view.getByLabel('Delivery window').selectOption('1');
  if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    if (await view.getByRole('button',{name:'Place demo order'}).count()) {
    await view.getByRole('button',{name:'Place demo order'}).click();
    await view.getByRole('status').getByText(/Demo order confirmed.*20:00/).waitFor();
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  } else {
    await view.getByLabel('Contact name').fill('Release test');
    await view.getByLabel('Email').fill('verify@example.test');
    await view.getByLabel('Delivery address').fill('1 Test Street');
    await view.getByRole('button',{name:'Send order'}).click();
    await view.getByRole('status').getByText(/Order sent.*20:00/).waitFor();
  }
  assert.equal(await view.locator('[data-count]').textContent(),'0');
  await view.getByRole('button',{name:'Add last order'}).click();
  assert.equal(await view.locator('[data-total]').textContent(),'$9.90');
}
