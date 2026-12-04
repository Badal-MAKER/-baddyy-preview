// Снимок эталона: для каждого шаблона опубликованной сборки (ветка main) строит site.json
// (ru+en), нормализует id и даты и записывает sha256. Запуск: node scripts/golden-live.mjs <папка main> tests/golden/live-catalogue.json
import { createServer } from 'node:http';import { readFile, stat, writeFile } from 'node:fs/promises';import { extname, join, resolve } from 'node:path';import { once } from 'node:events';import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';
// Playwright — из проекта или глобальной установки (NODE_PATH): require учитывает NODE_PATH, import — нет.
const { chromium } = createRequire(import.meta.url)('playwright');
const root=resolve(process.argv[2]);const out=process.argv[3];const T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json'};
const s=createServer(async(q,r)=>{try{let f=resolve(root,'.'+decodeURIComponent(new URL(q.url,'http://x').pathname));if((await stat(f)).isDirectory())f=join(f,'index.html');r.writeHead(200,{'Content-Type':T[extname(f)]||'application/octet-stream'}).end(await readFile(f))}catch{r.writeHead(404).end()}});
s.listen(0,'127.0.0.1');await once(s,'listening');const b=await chromium.launch();const p=await b.newPage();
await p.goto('http://127.0.0.1:'+s.address().port+'/',{waitUntil:'load'});await p.waitForTimeout(4000);
const raw=await p.evaluate(async()=>{const m=await import('./assets/index-BIh05mbW.js');
  const norm=(site)=>{const ids=new Map();const walk=v=>{if(Array.isArray(v))return v.map(walk);if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v)){let x=v[k];if((k==='id'||k.endsWith('Id'))&&typeof x==='string'){if(!ids.has(x))ids.set(x,'#'+ids.size);x=ids.get(x)}else if(typeof x==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(x))x='<date>';o[k]=walk(x)}return o}return v};return walk(site)};
  return m.b5.map(t=>{try{const site=t.build({locales:['ru','en']});const n=norm(site);
    return {id:t.id,category:t.category,name:t.name,pages:site.pages.length,sections:site.pages.reduce((a,pg)=>a+(pg.sections?.length||0),0),
      sectionTypes:[...new Set(site.pages.flatMap(pg=>(pg.sections||[]).map(x=>x.type+(x.variant?':'+x.variant:''))))].sort(),
      collections:Object.keys(site.collections||{}).length,forms:(site.forms||[]).length,json:JSON.stringify(n)}}catch(e){return {id:t.id,error:String(e)}}})});
const H=x=>createHash('sha256').update(x).digest('hex');
const rows=raw.map(r=>r.error?r:{...r,sha256:H(r.json),bytes:r.json.length,json:undefined});
await writeFile(out,JSON.stringify({source:'main 7b96e1e (index-BIh05mbW.js + assets/* packs)',generated:new Date().toISOString(),count:rows.length,templates:rows},null,1));
console.log(rows.length,'errors',rows.filter(r=>r.error).length,'totalMB',(raw.reduce((a,r)=>a+(r.json?.length||0),0)/1048576).toFixed(1));
await b.close();s.close();
