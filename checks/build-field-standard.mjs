import {mkdir,writeFile} from 'node:fs/promises';
import {fieldDraft,fieldScript} from '../assets/field-standard/template.js';
import {makeFieldRenderer} from '../assets/field-standard/render.js';
import {fieldCSS} from '../assets/field-standard/styles.js';
import {fieldPhotos} from '../assets/field-standard/photos.js';

const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const raw=html=>({html});
const voidTags=new Set(['img','input']);
function h(tag,attrs,...children) {
  const attributes=Object.entries(attrs||{}).filter(([,value])=>value!==undefined&&value!==null&&value!==false)
    .map(([name,value])=>' '+name+(value===true?'':'="'+escape(value)+'"')).join('');
  const markup=children.flat(Infinity).filter(child=>child!==null&&child!==undefined).map(child=>typeof child==='object'?child.html:escape(child)).join('');
  return raw('<'+tag+attributes+'>'+(voidTags.has(tag)?'':markup+'</'+tag+'>'));
}
const site={...fieldDraft(en=>en),id:'field-standard-public'};
const root='field-standard';
await mkdir(root+'/media',{recursive:true});
await Promise.all(Object.entries(fieldPhotos).map(([name,value])=>writeFile(root+'/media/'+name+'.webp',Buffer.from(value,'base64'))));
await writeFile(root+'/site.css','html,body{margin:0}\n'+fieldCSS);
await writeFile(root+'/site.js',fieldScript);
const render=makeFieldRenderer(h,raw,'','');
const noindex=new Set(['search','wishlist','bag','checkout','confirmation','tracking','account']);
for(const page of site.pages) {
  const prefix=page.slug?'../':'./';
  const context={
    site,href:path=>prefix+path.slice(1)+(path==='/'?'':'/'),
    asset:path=>prefix+'media/'+path.split('/').at(-1).replace(/^field-/,''),str:value=>value,field:()=>null,text:(_section,_field,value)=>value,
  };
  const body=render({props:page.sections[0][1].props},context);
  const robots=noindex.has(page.slug)?'<meta name="robots" content="noindex,follow">':'';
  const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    +'<title>'+escape(page.title[0])+' | FIELD STANDARD</title><meta name="description" content="'+escape(page.description[0])+'">'+robots
    +'<link rel="stylesheet" href="'+prefix+'site.css"><script defer src="'+prefix+'site.js"></script></head><body>'+body.html+'</body></html>\n';
  const dir=root+(page.slug?'/'+page.slug:'');
  await mkdir(dir,{recursive:true});
  await writeFile(dir+'/index.html',html);
}
