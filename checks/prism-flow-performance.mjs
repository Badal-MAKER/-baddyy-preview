import lighthouse from 'lighthouse';
import {launch} from 'chrome-launcher';
import {chromium} from 'playwright';
import desktop from 'lighthouse/core/config/desktop-config.js';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
const origin='https://baddysitebuilder.com';
await mkdir('output/prism-audit',{recursive:true});
const chrome=await launch({chromePath:chromium.executablePath(),chromeFlags:['--headless','--no-sandbox','--disable-dev-shm-usage']});
const results=[];
try{
 for(const target of ['standalone','baddy-demo'])for(const device of ['mobile','desktop'])for(let run=1;run<=(target==='standalone'?3:1);run++){
  const url=target==='standalone'?origin+'/prism-flow/':origin+'/?view=templates&niche=saas&demo=template%3Aprism-flow';
  const {lhr,report}=await lighthouse(url,{port:chrome.port,output:'html',logLevel:'error',onlyCategories:['performance','accessibility','best-practices','seo']},device==='desktop'?desktop:undefined);
  if(lhr.runtimeError)throw Error(JSON.stringify(lhr.runtimeError));
  const keys=['first-contentful-paint','largest-contentful-paint','speed-index','total-blocking-time','cumulative-layout-shift','total-byte-weight','interactive','mainthread-work-breakdown','bootup-time'];
  const metrics=Object.fromEntries(keys.filter(k=>lhr.audits[k]).map(k=>[k,{value:lhr.audits[k].numericValue,display:lhr.audits[k].displayValue,score:lhr.audits[k].score}]));
  const issues=Object.values(lhr.audits).filter(a=>a.score!==null&&a.score<.9&&a.scoreDisplayMode!=='informative'&&a.scoreDisplayMode!=='notApplicable').map(a=>({id:a.id,title:a.title,score:a.score,display:a.displayValue,details:a.details}));
  const resources=(lhr.audits['network-requests']?.details?.items||[]).map(a=>({url:a.url,resourceType:a.resourceType,transferSize:a.transferSize,resourceSize:a.resourceSize,status:a.statusCode}));
  const entry={target,device,run,url,version:lhr.lighthouseVersion,fetchTime:lhr.fetchTime,scores:Object.fromEntries(Object.entries(lhr.categories).map(([k,v])=>[k,Math.round(v.score*100)])),metrics,issues,resources};
  results.push(entry);console.log('PRISM_LIGHTHOUSE '+JSON.stringify({...entry,issues:issues.map(({id,title,score,display})=>({id,title,score,display})),resources:undefined}));
  const stem='output/prism-audit/'+target+'-'+device+'-'+run;
  await writeFile(stem+'.html',typeof report==='string'?report:report[0]);await writeFile(stem+'.json',JSON.stringify(lhr));
 }
 const median=arr=>arr.sort((a,b)=>a-b)[Math.floor(arr.length/2)];
 const summary={date:new Date().toISOString(),kind:'Laboratory Lighthouse navigation audit; not CrUX field INP/p75',sourceCommit:process.env.GITHUB_SHA,results,medians:[]};
 for(const target of ['standalone','baddy-demo'])for(const device of ['mobile','desktop']){const rows=results.filter(x=>x.target===target&&x.device===device);summary.medians.push({target,device,runs:rows.length,performance:median(rows.map(x=>x.scores.performance)),LCP:median(rows.map(x=>x.metrics['largest-contentful-paint'].value)),TBT:median(rows.map(x=>x.metrics['total-blocking-time'].value)),CLS:median(rows.map(x=>x.metrics['cumulative-layout-shift'].value)),bytes:median(rows.map(x=>x.metrics['total-byte-weight'].value))});}
 await writeFile('output/prism-audit/summary.json',JSON.stringify(summary,null,2));console.log('PRISM_PERFORMANCE_SUMMARY '+JSON.stringify(summary.medians));
}catch(e){await writeFile('output/prism-audit/error.txt',e.stack||String(e));throw e;}finally{await chrome.kill();}
