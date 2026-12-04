import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

const { chromium, webkit } = createRequire(import.meta.url)('playwright');
const engine = process.argv[2] === 'webkit' ? webkit : chromium;
const port = Number(process.env.CLARITY_PORT ?? 4327);
const base = `http://127.0.0.1:${port}/`;
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(port),'--strictPort'], {stdio:'ignore'});
let browser;
try {
  for (let attempt = 0; !await fetch(base).then(r=>r.ok,()=>false); attempt++) {
    if (attempt === 59 || server.exitCode !== null) throw new Error('Vite preview did not start');
    await new Promise(resolve=>setTimeout(resolve,200));
  }
  browser = await engine.launch();
  const page = await browser.newPage({viewport:{width:390,height:844},locale:'en-US',acceptDownloads:true});
  page.setDefaultTimeout(12000);
  page.on('pageerror', error => console.error(error));
  await page.goto(base+'?view=templates&niche=medical&q=clarity');
  // Интерфейс main: каталог шаблонов, кнопка демо подписана названием шаблона.
  await page.getByRole('heading', {name:'Template catalogue'}).waitFor();
  await page.getByRole('button',{name:'View demo: Clarity Clinic',exact:true}).click();
  const demo = page.getByRole('dialog',{name:'Demo: Clarity Clinic'});
  await demo.getByRole('button',{name:'Phone 390'}).click();
  const view = demo.frameLocator('iframe');
  await view.locator('[data-clarity][data-ready]').waitFor();
  assert.equal(await view.locator('html').evaluate(el=>el.scrollWidth),390);
  await view.getByRole('button',{name:'Dermatology',exact:true}).click();
  await view.getByText('Dr. Maya Chen',{exact:true}).waitFor();
  await view.getByRole('button',{name:'Video visit',exact:true}).click();
  await view.getByRole('combobox',{name:'How will you pay?'}).selectOption('self');
  await view.getByText('Demo estimate: $120',{exact:true}).waitFor();
  const dates = view.locator('[data-dates] button');
  assert.equal(await dates.count(),6);
  await dates.nth(2).click();
  await view.locator('[data-slots] button:not(:disabled)').first().click();
  await view.getByRole('button',{name:/^Confirm /}).click();
  await view.getByText('Demo confirmation only. No appointment was booked.').waitFor();
  await view.getByRole('button',{name:'Ask a nurse'}).click();
  await view.getByText(/No nurse is connected/).waitFor();
  const search = view.getByRole('searchbox',{name:'Doctor, symptom or service'});
  await search.fill('does not exist');
  await view.getByText(/No matches/).waitFor();
  await search.fill('rash');
  await view.getByText('Dr. Maya Chen',{exact:true}).waitFor();
  await view.getByRole('button',{name:'In-clinic visit'}).click();
  await view.getByRole('combobox',{name:'Location filter'}).selectOption('north');
  await view.getByText(/No matches/).waitFor();
  await view.getByRole('combobox',{name:'Location filter'}).selectOption('riverside');
  await view.getByText('Dr. Maya Chen',{exact:true}).waitFor();
  await view.getByRole('link',{name:'Find a doctor',exact:true}).click();
  await view.getByRole('heading',{name:'Matching clinicians and services'}).waitFor();
  await view.getByRole('searchbox',{name:'Doctor, symptom or service'}).fill('rash');
  assert.equal(await view.locator('[data-directory-item]:visible').count(),1);
  await view.getByRole('link',{name:'View profile',exact:true}).click();
  await view.getByRole('heading',{name:'Dr. Maya Chen',exact:true,level:1}).waitFor();
  assert.equal(await view.locator('[data-doctor] option').count(),2);
  await view.locator('[data-slots] button:not(:disabled)').first().click();
  await view.getByRole('button',{name:/^Confirm /}).click();
  await view.getByText('Demo confirmation only. No appointment was booked.').waitFor();
  await view.getByRole('link',{name:'Specialties',exact:true}).click();
  await view.getByRole('heading',{name:'Browse by specialty',exact:true}).waitFor();
  await view.getByRole('article').filter({hasText:'Dermatology'}).getByRole('link',{name:'Explore specialty'}).click();
  await view.getByRole('heading',{name:'Meet the care team',exact:true}).waitFor();
  await view.getByRole('link',{name:'Check-ups',exact:true}).click();
  await view.getByRole('heading',{name:'Compare check-up programmes',exact:true}).waitFor();
  await view.getByRole('link',{name:'Locations',exact:true}).click();
  await view.getByRole('heading',{name:'Three example clinics',exact:true}).waitFor();
  await view.getByRole('article').filter({hasText:'Riverside'}).getByRole('link',{name:'View branch details'}).click();
  await view.getByRole('heading',{name:'Care at this branch',exact:true}).waitFor();
  await view.getByRole('link',{name:'Prices',exact:true}).click();
  await view.getByRole('combobox',{name:'Price table coverage'}).selectOption('insurance');
  assert.equal(await view.locator('[data-table-price]').first().innerText(),'$0');
  await view.getByLabel('Clinic navigation').getByRole('link',{name:'Patients & visitors',exact:true}).click();
  await view.getByRole('heading',{name:'Before and after your visit',exact:true}).waitFor();
  await view.getByRole('link',{name:'Pay a bill',exact:true}).click();
  await view.getByRole('heading',{name:'Sample statement',exact:true}).waitFor();
  await view.getByRole('link',{name:'Patient portal',exact:true}).click();
  await view.getByRole('heading',{name:'Patient dashboard preview',exact:true}).waitFor();
  await view.getByRole('link',{name:'Careers',exact:true}).click();
  await view.getByRole('heading',{name:'Example open roles',exact:true}).waitFor();
  await view.getByRole('link',{name:'For referring physicians',exact:true}).click();
  await view.getByRole('heading',{name:'Referral workflow',exact:true}).waitFor();
  if (process.env.CLARITY_SCREENSHOT) await page.screenshot({path:process.env.CLARITY_SCREENSHOT});

  await demo.getByRole('button',{name:'Use template',exact:true}).click();
  // Как в main (learnify/trade-desk): после выбора режима «Download HTML» доступна сразу.
  await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button',{name:'Download HTML',exact:true}).click(),
  ]);
  const html = await readFile(await download.path(),'utf8');
  assert.match(html,/data-clarity/);
  assert.match(html,/Clarity Clinic/);
  console.log('PASS: medical catalogue, mobile demo, filters, visit format, price, slots, nurse preview, and standalone HTML download');
} finally {
  await browser?.close();
  server.kill();
}
