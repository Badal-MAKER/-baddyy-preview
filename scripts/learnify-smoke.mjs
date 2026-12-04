import { strict as assert } from 'node:assert';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';

export async function checkLearnify(browser, base, published = false) {
  const page = await browser.newPage({locale:'en-US',viewport:{width:390,height:844},acceptDownloads:true,ignoreHTTPSErrors:true});
  page.setDefaultTimeout(15000);
  try {
    await page.goto(base+'/?view=templates&niche=education&q=learnify');
    const card = page.getByRole('button',{name:published?'View demo: Learnify':'View demo',exact:true});
    await card.click();
    const demo = page.getByRole('dialog',{name:'Demo: Learnify',exact:true});
    await demo.getByRole('button',{name:'Phone 390',exact:true}).click();
    const view = demo.frameLocator('iframe');
    const nav = view.getByRole('navigation',{name:'Main navigation'});
    await view.locator('[data-learnify][data-ready]').waitFor();
    await view.getByRole('searchbox',{name:'Search Learnify'}).fill('Natural Language');
    await view.getByRole('link',{name:'Applied Natural Language Processing',exact:true}).click();
    await view.getByRole('heading',{name:'Syllabus',exact:true}).waitFor();
    await view.getByRole('button',{name:'Advanced',exact:true}).click();
    await view.getByText('Capstone and assessment',{exact:true}).waitFor();
    await view.getByRole('button',{name:'Enroll in this track',exact:true}).click();
    await view.getByText('Demo only. No request or payment was sent.',{exact:true}).waitFor();
    await nav.getByRole('link',{name:'Mentors',exact:true}).click();
    await view.getByRole('combobox',{name:'Expertise',exact:true}).selectOption('data');
    assert.equal(await view.locator('[data-lf-mentor]:visible').count(),1);
    await nav.getByRole('link',{name:'Enterprise',exact:true}).click();
    await view.getByRole('spinbutton',{name:'Number of seats'}).fill('30');
    await view.getByText('$570',{exact:true}).waitFor();
    await view.getByText('$870',{exact:true}).waitFor();
    await view.getByRole('button',{name:'Request team access',exact:true}).click();
    await view.getByText('Demo only. No request or payment was sent.',{exact:true}).waitFor();
    await view.getByRole('link',{name:'Log In',exact:true}).click();
    await view.getByRole('link',{name:'Open demo dashboard',exact:true}).click();
    await view.getByText('67% · 2/3',{exact:true}).waitFor();
    assert.equal(await view.getByRole('link',{name:'Download sample certificate',exact:true}).count(),0);
    await view.getByText('Continue learning',{exact:true}).click();
    await view.getByRole('button',{name:'Mark demo module complete',exact:true}).click();
    await view.getByText('100% · 3/3',{exact:true}).waitFor();
    await view.getByRole('link',{name:'Download sample certificate',exact:true}).waitFor();
    assert.ok(await view.locator('html').evaluate(el=>el.scrollWidth<=391));
    await demo.getByRole('button',{name:'Use template',exact:true}).click();
    if (published) await page.getByRole('button',{name:'Choose Simple start',exact:true}).click();
    else await page.getByRole('banner').getByRole('button',{name:'Export',exact:true}).click();
    const [download]=await Promise.all([
      page.waitForEvent('download'),page.getByRole('button',{name:'Download HTML',exact:true}).click(),
    ]);
    assert.match(await readFile(await download.path(),'utf8'),/data-learnify/);
  } finally {
    await page.close();
  }
}

if (process.argv[1] && import.meta.url === new URL(process.argv[1],'file:').href) {
  const {chromium,webkit}=createRequire(import.meta.url)('playwright');
  const engine=process.argv[2]==='webkit'?webkit:chromium;
  const port=4362;
  const base='http://127.0.0.1:'+port;
  const server=spawn(process.execPath,['node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',String(port),'--strictPort'],{stdio:'ignore'});
  let browser;
  try {
    for(let i=0; !await fetch(base).then(r=>r.ok,()=>false); i++) {
      if(i===59 || server.exitCode!==null) throw Error('Vite preview did not start');
      await new Promise(resolve=>setTimeout(resolve,200));
    }
    browser=await engine.launch();
    // Источник собран с интерфейсом main: тот же путь, что и на опубликованном сайте.
    await checkLearnify(browser,base,true);
    console.log('PASS: Learnify mobile navigation, track, mentor filters, team calculator, student progress and HTML export');
  } finally {
    await browser?.close();
    server.kill();
  }
}
