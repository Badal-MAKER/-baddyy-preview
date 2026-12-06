export function renderer(h,raw,markup,css,script,en){
 return (section,ctx)=>{
  // Static markup is authored in Russian; other locales get its English text (section lang follows the page).
  const tr=text=>{if(ctx.locale==='ru'||typeof text!=='string'||!en)return text;const key=text.trim();return en[key]?text.replace(key,en[key]):text};
  const attrsOf=attrs=>Object.fromEntries(Object.entries(attrs).map(([k,v])=>[k,k==='aria-label'?tr(v):v]));
  const p=section.props;
  const str=x=>ctx.str(x);
  const rows=(key,keys)=>Array.isArray(p[key])?p[key].map(item=>Object.fromEntries(keys.map(field=>[field,str(item[field])]))):undefined;
  const chapters=rows('chapters',['title','first','second']);
  const config={
   tagline:str(p.subheading),
   colors:Object.fromEntries(['yellow','cyan','pink','ink','paper'].map(k=>[k,str(p[k])])),
   chapterTitles:[1,2,3,4].map(i=>str(p['chapterTitle'+i])),
   characters:rows('characters',['id','name','color','bubble','description','stats']),
   chapters:chapters?.map(({title,first,second})=>({title,lines:[first,second]})),
   game:Object.fromEntries(['Seconds','Goal','Count','Speed'].map(k=>[k.toLowerCase(),parseFloat(str(p['game'+k]))])),
   releases:rows('releases',['title','type','summary','details']),
   cta:{title:str(p.ctaTitle),copy:str(p.ctaCopy),button:str(p.ctaButton)},
  };
  const full=str(p.heading)||'POP-ARCADE STUDIO';
  const split=full.match(/^(.*?)\s+(STUDIO)$/i);
  const heading=h(ctx.h1Used?'h2':'h1',ctx.field(section,'heading'),...(split?[split[1]+' ',h('span',null,split[2])]:[full]));
  ctx.h1Used=true;
  // Lead contract v1: on an exported site the brief goes to /admin.
  const lead=ctx.lead?ctx.lead('brief'):null;
  function node(entry){
   if(typeof entry==='string')return tr(entry);
   const [tag,attrs,children]=entry;
   if(tag==='@')return heading;
   if(lead&&attrs.id==='brief')return h(tag,{...attrs,...lead.attrs},...lead.hidden,...children.map(node));
   return h(tag,attrsOf(attrs),...children.map(node));
  }
  return h('section',{class:'pop-arcade',lang:ctx.locale,'data-config':JSON.stringify(config),'data-wb-section':ctx.editable?section.id:undefined},
    css?h('style',null,raw(css)):null,...markup.map(node),script?h('script',null,raw(script)):null);
 };
}
