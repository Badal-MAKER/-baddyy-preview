export function renderer(h,raw,markup,css,script,en){
 return (section,ctx)=>{
  // Static markup is authored in Russian; other locales get its English text (section lang follows the page).
  const tr=text=>{if(ctx.locale==='ru'||typeof text!=='string'||!en)return text;const key=text.trim();return en[key]?text.replace(key,en[key]):text};
  const attrsOf=attrs=>Object.fromEntries(Object.entries(attrs).map(([k,v])=>[k,['aria-label','placeholder','title','alt'].includes(k)?tr(v):v]));
  const p=section.props,str=v=>ctx.str(v),number=v=>str(v).trim()?Number(str(v)):null;
  const brand=str(p.heading)||'ORBIT PULSE EXPLORER',split=brand.match(/^(.*?)\s+(\S+)$/);
  const heading=h(ctx.h1Used?'h2':'h1',{...ctx.field(section,'heading'),id:'brand-title'},...(split?[split[1]+' ',h('span',null,split[2])]:[h('span',null,brand)]));
  ctx.h1Used=true;
  const config={brand,palette:Object.fromEntries(['bgDeep','surface','emerald','cobalt','amber','textMain'].map(k=>[k,str(p[k])])),
   nodes:Array.isArray(p.nodes)?p.nodes.map(n=>({id:str(n.id),name:str(n.name),lat:number(n.lat),lon:number(n.lon),
    category:str(n.category),description:str(n.description),audioUrl:str(n.audioUrl)})):undefined,
   cta:{label:str(p.ctaLabel),note:str(p.ctaNote)}};
  // Lead contract v1: on an exported site the node request goes to /admin.
  const lead=ctx.lead?ctx.lead('node-request'):null;
  function node(entry){
   if(typeof entry==='string')return tr(entry);
   const [tag,attrs,children]=entry;
   if(tag==='@')return heading;
   if(lead&&attrs.id==='node-request')return h(tag,{...attrsOf(attrs),...lead.attrs},...lead.hidden,...children.map(node));
   return h(tag,attrsOf(attrs),...children.map(node));
  }
  return h('section',{class:'orbit-pulse',lang:ctx.locale,'data-config':JSON.stringify(config),'data-wb-section':ctx.editable?section.id:undefined},
   css?h('style',null,raw(css)):null,...markup.map(node),script?h('script',null,raw(script)):null);
 };
}
