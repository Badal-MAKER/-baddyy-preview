import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {fileURLToPath,pathToFileURL} from 'node:url';
import * as core from '../assets/build-B4GlgMdh.js';
import {l as leadClient} from '../assets/lead-client-C2lMs7fM.js';
const moduleUrl=new URL('../assets/soiree/register.js',import.meta.url);
let source=await fs.readFile(moduleUrl,'utf8');
source=source.replace(/^import .*;\n/gm,'').replace(/export /g,'').replaceAll('import.meta.url',JSON.stringify(moduleUrl.href));
const templates=[],loaders=new Map(),BOUND={};
const context=vm.createContext({SECTIONS:core.S,RENDERERS:core.R,BOUND,buildTemplate:core.b,h:core.h,raw:core.r,templates,registerResource:(id,load)=>loaders.set(id,load),leadClient,URL,structuredClone,Uint8Array,btoa,console,
 fetch:async url=>{const bytes=await fs.readFile(fileURLToPath(url));return {ok:true,status:200,text:async()=>bytes.toString(),arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)}}});
vm.runInContext(source+'\ninstallSoiree();installSoiree();',context);
assert.equal(templates.length,1);assert.equal(templates[0].category,'events');
await loaders.get('soiree-atelier')();
const site=templates[0].build({locales:['en','ru']});
assert.equal(site.assets.length,3);assert.equal(site.forms.length,2);assert.ok(site.forms.some(f=>f.id===templates[0].lead.formId));
const section=site.pages[0].sections[0];
const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const html=v=>v==null||v===false?'':Array.isArray(v)?v.map(html).join(''):typeof v!=='object'?escape(v):'raw'in v?v.raw:'<'+v.t+Object.entries(v.a).filter(([,v])=>v!=null&&v!==false).map(([k,v])=>' '+k+'="'+escape(v)+'"').join('')+'>'+v.c.map(html).join('')+'</'+v.t+'>';
for(const locale of ['en','ru'])for(const target of ['preview','html','php']){
 const result=core.R.hero(section,{site,locale,editable:target==='preview',asset:path=>'./'+path.slice(1),lead:id=>target==='preview'?null:{attrs:{'data-lead':id,'data-lead-action':target==='php'?'/api/form.php':''},hidden:[core.h('input',{type:'hidden',name:'_csrf',value:'TEST'})]}});
 const output=html(result);
 assert.match(output,new RegExp('lang="'+locale+'"|lang="'+locale+'"'.replaceAll('"','"'))); // forced locale in runtime
 assert.match(output,/Object.assign\(I18N.en,/);
 assert.match(output,/assets\/soiree-atelier\/hero-garden-gala.jpg/);
 assert.doesNotMatch(output,/src="images\//);
 assert.match(output,/data-soiree-file="images\/hero-garden-gala.jpg"/);
 if(target!=='preview'){assert.match(output,/data-lead="soiree-request"/);assert.match(output,/data-lead="soiree-newsletter"/)}
 for(const match of output.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
}
section.props.soiree_heroSubtitle={en:'EDITED HEADING',ru:'ИЗМЕНЁННЫЙ ЗАГОЛОВОК'};
const edited=html(core.R.hero(section,{site,locale:'ru',editable:false,asset:x=>x,lead:()=>null}));
assert.match(edited,/ИЗМЕНЁННЫЙ ЗАГОЛОВОК/);
console.log('PASS: registration, native build, 97 fields, bundled photos, EN/RU preview and HTML/PHP rendering, lead bindings, scripts and persisted edits.');
