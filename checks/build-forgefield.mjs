import {mkdir,writeFile} from 'node:fs/promises';
import {createForgefieldRenderer} from '../assets/forgefield/render.js';
import {forgefieldPages,forgefieldScript} from '../assets/forgefield/template.js';
import {css} from '../assets/forgefield/styles.js';
import {photo} from '../assets/forgefield/photo.js';

const escape = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const voidTags=new Set(['img','input']);
function h(tag,attrs,...children) {
  const attributes=Object.entries(attrs||{}).filter(([,value])=>value!==undefined&&value!==null&&value!==false)
    .map(([name,value])=>' '+name+(value===true?'':'="'+escape(value)+'"')).join('');
  const markup=children.flat(Infinity).filter(child=>child!==null&&child!==undefined).map(child=>typeof child==='object'?child.html:escape(child)).join('');
  return {html:'<'+tag+attributes+'>'+(voidTags.has(tag)?'':markup+'</'+tag+'>')};
}
await mkdir('forgefield',{recursive:true});
await Promise.all([
  writeFile('forgefield/site.css','html,body{margin:0}\n'+css),
  writeFile('forgefield/site.js',forgefieldScript),
  writeFile('forgefield/cell.webp',Buffer.from(photo.split(',')[1],'base64')),
]);
for(const [slug,title,,description] of forgefieldPages) {
  const prefix=slug?'../':'./';
  const render=createForgefieldRenderer(h,null,'','',prefix+'cell.webp');
  const body=render({props:{forgePage:slug,heading:title,subheading:description}},{
    field:()=>null,text:(_section,_field,value)=>value,
    href:path=>prefix+path.slice(1)+(path==='/'?'':'/'),
  });
  const dir='forgefield'+(slug?'/'+slug:'');
  const robots=['configure','specification','request-quote','confirmation'].includes(slug)?'<meta name="robots" content="noindex,follow">':'';
  const html='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    +'<title>'+escape(title)+' | FORGEFIELD</title><meta name="description" content="'+escape(description)+'">'+robots
    +'<link rel="stylesheet" href="'+prefix+'site.css"><script defer src="'+prefix+'site.js"></script></head><body>'+body.html+'</body></html>\n';
  await mkdir(dir,{recursive:true});
  await writeFile(dir+'/index.html',html);
}
