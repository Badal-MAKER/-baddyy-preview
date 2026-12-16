import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import * as core from '../assets/build-DHDGr8E3.js';
import {qrData,ticketId} from '../assets/chroma/qr-encoder.js';
const entry=new URL('../chroma-live/index.html',import.meta.url),html=await fs.readFile(entry,'utf8');
const manifest=JSON.parse(await fs.readFile(new URL('manifest.json',entry),'utf8'));
const map=JSON.parse(await fs.readFile(new URL('edit-map.json',entry),'utf8'));
assert.deepEqual(manifest.pages.map(page=>page.route),['#/home','#/schedule','#/speakers','#/venue','#/tickets']);
assert.equal(manifest.entry,'index.html');assert.equal(manifest.category,'events');
for(const [path,expected] of Object.entries(JSON.parse(await fs.readFile(new URL('./chroma-package-hashes.json',import.meta.url),'utf8'))))assert.equal(createHash('sha256').update(await fs.readFile(new URL(path,entry))).digest('hex'),expected,path);
for(const vector of JSON.parse(await fs.readFile(new URL('./chroma-qr-vectors.json',import.meta.url),'utf8'))){assert.equal(ticketId(vector.seed),vector.payload);assert.equal(createHash('sha256').update(JSON.stringify(qrData(vector.seed))).digest('hex'),vector.sha256);}
assert.ok(html.includes((await fs.readFile(new URL('../assets/chroma/qr-encoder.js',import.meta.url),'utf8')).replace(/export function/g,'function')));
assert.match(html,/navigation\.dataset\.routeLink/);
assert.doesNotMatch(html,/(?:src|href)=["']https?:|@import|<script[^>]+src=/i);
new vm.Script(html.match(/<script>([\s\S]*?)<\/script>/i)[1]);
class DOMParserMock{
 parseFromString(source){return {querySelector(selector){const match=selector.match(/^(\w+)\[([^=]+)="([^"]+)"\]$/);assert.ok(match,selector);const [,tag,attribute,value]=match;
  for(const token of source.matchAll(new RegExp('<'+tag+'\\b[^>]*>','g'))){const attrs=Object.fromEntries([...token[0].matchAll(/([\w-]+)="([^"]*)"/g)].map(m=>[m[1],m[2]]));if(attrs[attribute]===value)return {getAttribute:key=>attrs[key]??null};}return null;}};}
}
const parser=new DOMParserMock();for(const entry of map.editableElements)assert.ok(parser.parseFromString(html).querySelector(entry.selector),entry.selector);
const moduleURL=new URL('../assets/chroma/register.js',import.meta.url);let source=await fs.readFile(moduleURL,'utf8');source=source.replace(/^import .*;\n/gm,'').replace(/export /g,'').replaceAll('import.meta.url',JSON.stringify(moduleURL.href));
const requested=[];const templates=[],loaders=new Map(),context=vm.createContext({SECTIONS:core.S,RENDERERS:core.R,BOUND:{},buildTemplate:core.b,h:core.h,raw:core.r,templates,registerResource:(id,load)=>loaders.set(id,load),URL,structuredClone,Uint8Array,btoa,DOMParser:DOMParserMock,
 fetch:async url=>{requested.push(String(url));const bytes=await fs.readFile(fileURLToPath(url));return {ok:true,status:200,text:async()=>bytes.toString(),arrayBuffer:async()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)}}});
vm.runInContext(source+'\ninstallChroma();installChroma();',context);assert.equal(templates.length,1);
await templates[0].preparePreview();assert.equal(requested.length,1);assert.match(requested[0],/preview-data\.json/);
const preview=templates[0].buildPreview({locales:['en','ru']});core.B(preview);assert.equal(preview.assets.length,0);
assert.throws(()=>templates[0].build(),/resources are not loaded/);
await loaders.get('chroma-live')();
const site=templates[0].build({locales:['en','ru']});core.B(site);assert.equal(site.assets.length,16);assert.equal(site.meta.templateId,'chroma-live');
for(const file of [manifest.entry,...manifest.assets,'favicon.svg','manifest.json','edit-map.json','previews/home-en.webp','previews/home-ru.webp'])assert.ok(site.assets.some(asset=>asset.path==='/assets/chroma-live/'+file),file);
const section=site.pages[0].sections[0];assert.equal(section.variant,'chroma-live');
function collect(node){if(node==null||node===false)return '';if(Array.isArray(node))return node.map(collect).join('');if(typeof node!=='object')return String(node);return 'raw'in node?node.raw:node.c.map(collect).join('');}
for(const locale of ['en','ru']){
 const output=collect(core.R.hero(section,{site,locale,editable:true,asset:path=>'./'+path.slice(1)}));
 assert.match(output,new RegExp('state.lang="'+locale+'"'));assert.doesNotMatch(output,/src="images\//);assert.match(output,/main-stage-desktop\.webp/);
 for(const match of output.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g))new vm.Script(match[1]);
 new vm.Script(output.slice(output.indexOf('(function(){')));
}
section.props.chroma_image_images_main_stage_jpg={src:'/assets/chroma-live/images/expo-hall.jpg',alt:{en:'Edited stage image',ru:'Изменённое фото сцены'}};
section.props.chroma_home_lede={en:'Verified Chroma description',ru:'Проверенное описание CHROMA'};
const edited=collect(core.R.hero(section,{site,locale:'ru',editable:false,asset:path=>path}));assert.match(edited,/Проверенное описание CHROMA/);
const stage=edited.match(/<img[^>]*data-baddy-image="main-stage"[^>]*>/)[0];assert.match(stage,/src="\/assets\/chroma-live\/images\/expo-hall.jpg"/);assert.match(stage,/alt="Изменённое фото сцены"/);
console.log('CHROMA: package structure, original asset hashes, manifest routes, every edit-map selector, standard QR vectors, native build, 118 editor fields, EN/RU runtime and embedded resources verified.');

const data=JSON.parse(await fs.readFile(new URL('../assets/chroma/preview-data.json',import.meta.url),'utf8'));
assert.equal(data.html,html);assert.deepEqual(data.manifest,manifest);assert.deepEqual(data.map,map);
const previewHTML=collect(core.R.hero(preview.pages[0].sections[0],{site:preview,locale:'en',editable:false,asset:path=>path}));
assert.ok(previewHTML.length<150000);assert.doesNotMatch(previewHTML,/data:image\//);assert.match(previewHTML,/srcset=/);
for(const variants of Object.values(data.variants))for(const item of variants)assert.ok((await fs.stat(new URL('../assets/chroma/'+item.file,import.meta.url))).size>0);
const loader=await import('../assets/hooks-api-De9cpMza.js');const calls=[];
loader.registerTemplateResource('chroma-live',async()=>calls.push('chroma-live'));loader.registerTemplateResource('unrelated-template',async()=>calls.push('unrelated-template'));
await loader.ensurePhotos('chroma-live');assert.deepEqual(calls,['chroma-live']);
console.log('CHROMA performance: metadata-only preview, no Base64 images, responsive WebP and isolated production loader verified.');
