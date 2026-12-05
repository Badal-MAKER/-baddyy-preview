import {mkdir,readFile,writeFile} from 'node:fs/promises';
const root='prism-beauty';
const photoKeys=['water-cream','vitamin-serum','barrier-cream','daily-cleanser','rose-mist','body-lotion','hero','hero-dropper','hero-cream','hero-tube','hero-mist','hero-lotion','soft-lip-tint'];
const photos=Object.fromEntries(await Promise.all(photoKeys.map(async key=>[key,(await readFile(root+'/media/'+key+'.webp')).toString('base64')])));
await writeFile('assets/prism-beauty/photos.js','export const photos='+JSON.stringify(photos)+';\n');
const {prismDraft,script}=await import('../assets/prism-beauty/template.js');
const {makeRenderer}=await import('../assets/prism-beauty/render.js');
const {css}=await import('../assets/prism-beauty/styles.js');
const escape=value=>String(value).replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[char]);
const raw=html=>({html});
function h(tag,attrs,...children){
  const attributes=Object.entries(attrs||{}).filter(([,v])=>v!==undefined&&v!==null&&v!==false)
    .map(([k,v])=>' '+k+(v===true?'':'="'+escape(v)+'"')).join('');
  const markup=children.flat(Infinity).filter(x=>x!==null&&x!==undefined&&x!==false).map(x=>typeof x==='object'?x.html:escape(x)).join('');
  return raw('<'+tag+attributes+'>'+(['img','input'].includes(tag)?'':markup+'</'+tag+'>'));
}
const site={...prismDraft((en,ru)=>({en,ru})),id:'prism-public-demo'};
await writeFile(root+'/site.css','html,body{margin:0}\n'+css);
await writeFile(root+'/site.js',script);
const render=makeRenderer(h,raw,'','');
const privatePages=new Set(['search','wishlist','bag','checkout','confirmation','tracking']);
for(const locale of ['en','ru']){
  const index=locale==='ru'?1:0;
  const localizedDir=locale==='ru'?'ru/':'';
  for(const page of site.pages){
    const prefix='../'.repeat(Number(Boolean(page.slug))+index)||'./';
    const localizedPath=(slug,language)=>prefix+(language==='ru'?'ru/':'')+(slug?slug+'/':'');
    const str=value=>typeof value==='object'&&value!==null?value[locale]??value.en:value;
    const context={site,locale,href:path=>localizedPath(path.slice(1),locale),languageLink:(language,slug)=>localizedPath(slug,language),
      asset:path=>prefix+'media/'+path.split('/').at(-1).replace(/^prism-/,''),str,field:()=>null,text:(_section,_key,value)=>str(value)};
    const body=render({props:page.sections[0][1].props},context);
    const alternates=['en','ru','x-default'].map(lang=>'<link rel="alternate" hreflang="'+lang+'" href="'+localizedPath(page.slug,lang)+'">').join('');
    const robots=privatePages.has(page.slug)?'<meta name="robots" content="noindex,follow">':'';
    const description=escape(page.description[index]);
    const html='<!doctype html>\n<html lang="'+locale+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
      +'<title>'+escape(page.title[index])+' | PRISM BEAUTY</title><meta name="description" content="'+description+'">'+robots+alternates
      +'<link rel="stylesheet" href="'+prefix+'site.css"><script defer src="'+prefix+'site.js"></script></head><body>'+body.html+'</body></html>\n';
    const dir=root+'/'+localizedDir+page.slug;
    await mkdir(dir,{recursive:true});
    await writeFile(dir+'/index.html',html);
  }
}
