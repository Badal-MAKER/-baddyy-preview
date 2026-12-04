import assert from 'node:assert/strict';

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
  await view.getByRole('button',{name:'Place demo order'}).click();
  await view.getByRole('status').getByText(/Demo order confirmed.*20:00/).waitFor();
  assert.equal(await view.locator('[data-count]').textContent(),'0');
  await view.getByRole('button',{name:'Add last order'}).click();
  assert.equal(await view.locator('[data-total]').textContent(),'$9.90');
}
