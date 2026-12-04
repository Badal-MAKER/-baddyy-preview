export function renderer(h,raw,markup,css,script){
 return (section,ctx)=>{
  const p=section.props,str=v=>ctx.str(v),number=v=>str(v).trim()?Number(str(v)):null;
  const brand=str(p.heading)||'ORBIT PULSE EXPLORER',split=brand.match(/^(.*?)\s+(\S+)$/);
  const heading=h(ctx.h1Used?'h2':'h1',{...ctx.field(section,'heading'),id:'brand-title'},...(split?[split[1]+' ',h('span',null,split[2])]:[h('span',null,brand)]));
  ctx.h1Used=true;
  const config={brand,palette:Object.fromEntries(['bgDeep','surface','emerald','cobalt','amber','textMain'].map(k=>[k,str(p[k])])),
   nodes:Array.isArray(p.nodes)?p.nodes.map(n=>({id:str(n.id),name:str(n.name),lat:number(n.lat),lon:number(n.lon),
    category:str(n.category),description:str(n.description),audioUrl:str(n.audioUrl)})):undefined,
   cta:{label:str(p.ctaLabel),note:str(p.ctaNote)}};
  function node(entry){
   if(typeof entry==='string')return entry;
   const [tag,attrs,children]=entry;
   return tag==='@'?heading:h(tag,attrs,...children.map(node));
  }
  return h('section',{class:'orbit-pulse',lang:'ru','data-config':JSON.stringify(config),'data-wb-section':ctx.editable?section.id:undefined},
   css?h('style',null,raw(css)):null,...markup.map(node),script?h('script',null,raw(script)):null);
 };
}
