import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import * as core from '../assets/build-DHDGr8E3.js';
const root=new URL('../valmont-palace/',import.meta.url),html=await fs.readFile(new URL('index.html',root),'utf8');
const data=JSON.parse(await fs.readFile(new URL('../assets/valmont/preview-data.json',import.meta.url),'utf8'));
assert.equal(data.html,html);assert.equal(data.manifest.category,'realestate');assert.equal(data.manifest.slug,'valmont-palace');
assert.deepEqual(data.manifest.pages.map(p=>p.hash),['#/home','#/suites','#/suite/junior-suite','#/chalet','#/offer','#/dining','#/spa']);
assert.doesNotMatch(html,/(?:src|href)=["']https?:|data:image|@import|<script[^>]+src=/i);
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
for(const item of [...data.map.sections,...data.map.editableElements]){const m=item.selector.match(/\[([^=]+)=['"]([^'"]+)['"]\]/);assert.ok(html.includes(m[1]+'="'+m[2]+'"'),item.selector);}
const templates=[],loaders=new Map(),requests=[];const moduleURL=new URL('../assets/valmont/register.js',import.meta.url);
const source=(await fs.readFile(moduleURL,'utf8')).replace(/^import .*;\n/gm,'').replace(/export /g,'').replaceAll('import.meta.url',JSON.stringify(moduleURL.href));
const context=vm.createContext({SECTIONS:core.S,RENDERERS:core.R,BOUND:{},buildTemplate:core.b,h:core.h,raw:core.r,templates,leadClient:'',registerResource:(id,load)=>loaders.set(id,load),URL,structuredClone,Uint8Array,btoa,DOMParser:class{parseFromString(){return {}}},fetch:async url=>{requests.push(String(url));const bytes=await fs.readFile(fileURLToPath(url));return {ok:true,status:200,text:async()=>bytes.toString(),arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)}}});
vm.runInContext(source+'\ninstallValmont();installValmont();',context);assert.equal(templates.length,1);assert.equal(templates[0].category,'realestate');
await templates[0].preparePreview();assert.equal(requests.length,1);const preview=templates[0].buildPreview();core.B(preview);assert.equal(preview.assets.length,0);
function collect(n){if(n==null||n===false)return '';if(Array.isArray(n))return n.map(collect).join('');if(typeof n!=='object')return String(n);return 'raw'in n?n.raw:n.c.map(collect).join('');}
const render=(site,locale,editable)=>collect(core.R.hero(site.pages[0].sections[0],{site,locale,editable,asset:path=>'./'+path.slice(1)}));
assert.ok(render(preview,'en',false).length<140000);assert.match(render(preview,'en',false),/srcset=/);assert.doesNotMatch(render(preview,'en',false),/data:image/);
if(!process.env.VALMONT_PREVIEW_ONLY){
 await loaders.get('valmont-palace')();const site=templates[0].build();core.B(site);assert.equal(site.assets.length,9);assert.equal(site.forms.length,2);
 for(const locale of ['en','ru']){const output=render(site,locale,false);assert.match(output,/assets\/valmont-palace\/images\/hero-alpine-palace\.jpg/);assert.doesNotMatch(output,/file:\/\/|https?:\/\//);for(const script of output.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(script[1]);}
 site.pages[0].sections[0].props.valmont_heroTitle={en:'Edited palace',ru:'Изменённая резиденция'};assert.match(render(site,'en',false),/Edited palace/);
 site.pages[0].sections[0].props.valmont_hero_image={src:'/assets/valmont-palace/images/spa-pool.jpg',alt:{en:'Edited image',ru:'Изменённое фото'}};assert.match(render(site,'ru',false),/alt="Изменённое фото"/);
}
const loader=await import('../assets/hooks-api-De9cpMza.js'),calls=[];loader.registerTemplateResource('valmont-palace',async()=>calls.push('valmont-palace'));loader.registerTemplateResource('unrelated',async()=>calls.push('unrelated'));await loader.ensurePhotos('valmont-palace');assert.deepEqual(calls,['valmont-palace']);
console.log('VALMONT: seven routes, native category/schema, edit-map, '+data.fields.length+' editor fields, metadata-only preview, isolated loader, local assets, forms and EN/RU verified.');
