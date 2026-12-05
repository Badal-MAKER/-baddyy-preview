import {mkdir,writeFile} from 'node:fs/promises';
import {objectDraft,objectScript} from '../assets/object-mobile/template.js';
import {makeObjectRenderer} from '../assets/object-mobile/render.js';
import {objectCSS,objectTheme} from '../assets/object-mobile/styles.js';
import {objectPhotos} from '../assets/object-mobile/photos.js';

const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const raw=html=>({html});
const voidTags=new Set(['img','input']);
function h(tag,attrs,...children) {
  const attributes=Object.entries(attrs||{}).filter(([,value])=>value!==undefined&&value!==null&&value!==false)
    .map(([name,value])=>' '+name+(value===true?'':'="'+escape(value)+'"')).join('');
  const markup=children.flat(Infinity).filter(child=>child!==null&&child!==undefined).map(child=>typeof child==='object'?child.html:escape(child)).join('');
  return raw('<'+tag+attributes+'>'+(voidTags.has(tag)?'':markup+'</'+tag+'>'));
}
const site={...objectDraft(en=>en),id:'object-mobile-public'};
const root='object-mobile';
await mkdir(root+'/media',{recursive:true});
await Promise.all(Object.entries(objectPhotos).map(([name,value])=>writeFile(root+'/media/'+name+'.webp',Buffer.from(value,'base64'))));
await writeFile(root+'/site.css','html,body{margin:0}\n'+objectCSS+objectTheme);
await writeFile(root+'/site.js',objectScript);
const render=makeObjectRenderer(h,raw,'','');
const noindex=new Set(['search','wishlist','bag','checkout','confirmation','tracking','account','compare','compatibility','shop-the-look']);
for(const page of site.pages) {
  const prefix=page.slug?'../':'./';
  const context={
    site,href:path=>prefix+path.slice(1)+(path==='/'?'':'/'),
    asset:path=>prefix+'media/'+path.split('/').at(-1).replace(/^object-/,''),str:value=>value,field:()=>null,text:(_section,_field,value)=>value,
  };
  const body=render({props:page.sections[0][1].props},context);
  const robots=noindex.has(page.slug)?'<meta name="robots" content="noindex,follow">':'';
  const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    +'<title>'+escape(page.title[0])+' | OBJECT MOBILE</title><meta name="description" content="'+escape(page.description[0])+'">'+robots
    +'<link rel="stylesheet" href="'+prefix+'site.css"><script defer src="'+prefix+'site.js"></script></head><body>'+body.html+'</body></html>\n';
  const dir=root+(page.slug?'/'+page.slug:'');
  await mkdir(dir,{recursive:true});
  await writeFile(dir+'/index.html',html);
}
