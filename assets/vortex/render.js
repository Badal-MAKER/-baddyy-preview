export function renderer(h,raw,markup,css,script){
  return (section,ctx)=>{
    const props=section.props;
    const contents={
      heading:h(ctx.h1Used?'h2':'h1',ctx.field(section,'heading'),ctx.text(section,'heading',props.heading)),
      copy:h('p',{class:'tag',...ctx.field(section,'subheading')},ctx.text(section,'subheading',props.subheading))
    };
    ctx.h1Used=true;
    function node(entry){
      if(typeof entry==='string')return entry;
      const [tag,attrs,children]=entry;
      if(tag==='@')return contents[attrs];
      return h(tag,attrs,...children.map(node));
    }
    return h('section',{class:'vortex-store',lang:'en','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,...markup.map(node),script?h('script',null,raw(script)):null);
  };
}
