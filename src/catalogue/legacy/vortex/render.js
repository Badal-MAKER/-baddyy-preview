export function renderer(h,raw,markup,css,script){
  return (section,ctx)=>{
    const props=section.props;
    const contents={
      heading:h(ctx.h1Used?'h2':'h1',ctx.field(section,'heading'),ctx.text(section,'heading',props.heading)),
      copy:h('p',{class:'tag',...ctx.field(section,'subheading')},ctx.text(section,'subheading',props.subheading))
    };
    // Lead contract v1: on an exported site the support form sends a request to /admin.
    // The serial check works against the demo registry, so the live site offers the request only.
    const lead=ctx.lead?ctx.lead('support-request'):null;
    contents['serial-hint']=lead?h('p',null,'Enter the serial number from the device label. We reply to support requests by email.'):
      h('p',null,'Demo serials use ',h('strong',null,'VX-1001'),', ',h('strong',null,'VX-1002'),' and ',h('strong',null,'VX-1003'),' for the first three models.');
    ctx.h1Used=true;
    function node(entry){
      if(typeof entry==='string')return entry;
      const [tag,attrs,children]=entry;
      if(tag==='@')return contents[attrs];
      if(lead&&attrs.id==='support-form')return h(tag,{...attrs,...lead.attrs},...lead.hidden,...children.map(node));
      if(lead&&tag==='button'&&attrs.value==='check')return null;
      if(lead&&tag==='button'&&attrs.value==='request')return h(tag,attrs,'Send request');
      if(lead&&(attrs.id==='help-email'||attrs.id==='message'))return h(tag,{...attrs,required:true},...children.map(node));
      return h(tag,attrs,...children.map(node));
    }
    return h('section',{class:'vortex-store',lang:'en','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,...markup.map(node),script?h('script',null,raw(script)):null);
  };
}
