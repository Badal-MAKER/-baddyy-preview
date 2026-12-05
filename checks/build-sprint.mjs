import {mkdir,writeFile} from 'node:fs/promises';
import {renderSprint} from '../assets/sprint/render.js';
import {sprintArt,sprintDraft,sprintScript} from '../assets/sprint/template.js';
import {sprintCSS} from '../assets/sprint/styles.js';

const escape = value => String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const voidTags=new Set(['img','input']);
function h(tag,attrs,...children) {
  const attributes=Object.entries(attrs||{}).filter(([,value])=>value!==undefined&&value!==null&&value!==false)
    .map(([name,value])=>' '+name+(value===true?'':'="'+escape(value)+'"')).join('');
  const markup=children.flat(Infinity).filter(child=>child!==null&&child!==undefined).map(child=>typeof child==='object'?child.html:escape(child)).join('');
  return {html:'<'+tag+attributes+'>'+(voidTags.has(tag)?'':markup+'</'+tag+'>')};
}
await mkdir('sprint',{recursive:true});
await Promise.all([
  writeFile('sprint/site.css','html,body{margin:0}\n'+sprintCSS),
  writeFile('sprint/site.js',sprintScript),
  writeFile('sprint/sprint-art.webp',Buffer.from(sprintArt,'base64')),
]);
for(const locale of ['en','ru']) {
  const localize=(en,ru)=>locale==='ru'?(ru??en):en;
  const site={...sprintDraft(localize),id:'sprint-public'};
  for(const page of site.pages){
    const prefix=page.slug?'../':'./';
    const assets=(locale==='ru'?'../':'')+prefix;
    const render=renderSprint(h,null,'','');
    const body=render({props:page.sections[0][1].props},{
      site,locale,field:()=>null,text:(_section,_field,value)=>value,str:value=>value,
      asset:()=>assets+'sprint-art.webp',href:path=>prefix+path.slice(1)+(path==='/'?'':'/'),
    });
    const dir='sprint'+(locale==='ru'?'/ru':'')+(page.slug?'/'+page.slug:'');
    const title=localize(...page.title);
    const description=localize(...page.description);
    const robots=['basket','buy-again'].includes(page.slug)?'<meta name="robots" content="noindex,follow">':'';
    const html='<!doctype html>\n<html lang="'+locale+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
      +'<title>'+escape(title)+' | SPRINT</title><meta name="description" content="'+escape(description)+'">'+robots
      +'<link rel="stylesheet" href="'+assets+'site.css"><script defer src="'+assets+'site.js"></script></head><body>'+body.html+'</body></html>\n';
    await mkdir(dir,{recursive:true});
    await writeFile(dir+'/index.html',html);
  }
}
