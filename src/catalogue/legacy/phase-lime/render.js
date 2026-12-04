export function renderer(h,raw,markup,css,script) {
  return (section,ctx) => {
    const id = section.variant;
    const p = section.props;
    const heading = h(ctx.h1Used ? 'h2' : 'h1',{id:'title',...ctx.field(section,'heading')},ctx.text(section,'heading',p.heading));
    ctx.h1Used = true;
    const insertions = {
      heading,
      eyebrow:h('p',{class:'eyebrow',...ctx.field(section,'eyebrow')},ctx.text(section,'eyebrow',p.eyebrow)),
      copy:h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)),
      art:p.image?.src ? h('img',{src:ctx.asset(p.image.src),alt:ctx.str(p.image.alt),width:p.image.width,height:p.image.height}) : null,
    };
    function node(entry) {
      if (typeof entry === 'string') return entry;
      const [tag,attrs,children] = entry;
      if (tag === '@') return insertions[attrs];
      return h(tag,attrs,...children.map(node));
    }
    const fragment = markup[id].map(node);
    return h('section',{class:'studio-'+id,'data-phase-lime':'',lang:'ru','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,h('div',{class:'wrap'},...fragment),
      script?h('script',null,raw(script)):null);
  };
}
