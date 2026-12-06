export function renderer(h,raw,markup,css,script,ru){
  return (section,ctx)=>{
    const props=section.props;
    // The markup is authored in English; a Russian page gets the Russian text of the same string (section lang follows).
    const tr=text=>{if(ctx.locale!=='ru'||typeof text!=='string'||!ru)return text;const key=text.trim();return ru[key]?text.replace(key,ru[key]):text};
    const attrsOf=attrs=>Object.fromEntries(Object.entries(attrs).map(([k,v])=>[k,['aria-label','placeholder','title','alt'].includes(k)?tr(v):v]));
    const contents={
      heading:h(ctx.h1Used?'h2':'h1',ctx.field(section,'heading'),ctx.text(section,'heading',props.heading)),
      copy:h('p',{class:'tag',...ctx.field(section,'subheading')},ctx.text(section,'subheading',props.subheading))
    };
    // Lead contract v1: on an exported site the support form sends a request to /admin.
    // The serial check works against the demo registry, so the live site offers the request only.
    const lead=ctx.lead?ctx.lead('support-request'):null;
    contents['serial-hint']=lead?h('p',null,tr('Enter the serial number from the device label. We reply to support requests by email.')):
      h('p',null,tr('Demo serials use')+' ',h('strong',null,'VX-1001'),', ',h('strong',null,'VX-1002'),' '+tr('and')+' ',h('strong',null,'VX-1003'),' '+tr('for the first three models.'));
    // The cart drawer sends the basket as an order on the exported site (no online payment).
    const order=ctx.lead?ctx.lead('order-request'):null;
    const field=(name,label,type,max,required)=>h('label',null,tr(label),h('input',{name,type,maxlength:String(max),required,autocomplete:{name:'name',email:'email',phone:'tel',address:'street-address',postcode:'postal-code'}[name]}));
    const checkout=attrs=>h('form',{...attrs,...order.attrs},...order.hidden,h('h3',null,tr('Send order')),
      h('p',{class:'muted'},tr('No online payment. We confirm availability, delivery and payment by email.')),
      field('name','Contact name','text',140,true),field('email','Email','email',160,true),field('phone','Phone','tel',40,false),
      field('address','Delivery address','text',240,true),field('postcode','Postal code','text',40,false),
      h('label',null,tr('Comment'),h('textarea',{name:'notes',maxlength:'600',rows:'2'})),
      h('button',{class:'cta',type:'submit'},tr('Send order')));
    ctx.h1Used=true;
    function node(entry){
      if(typeof entry==='string')return tr(entry);
      const [tag,attrs,children]=entry;
      if(tag==='@')return contents[attrs];
      if(order&&attrs.id==='checkout')return checkout(attrs);
      if(lead&&attrs.id==='support-form')return h(tag,{...attrs,...lead.attrs},...lead.hidden,...children.map(node));
      if(lead&&tag==='button'&&attrs.value==='check')return null;
      if(lead&&tag==='button'&&attrs.value==='request')return h(tag,attrsOf(attrs),tr('Send request'));
      if(lead&&(attrs.id==='help-email'||attrs.id==='message'))return h(tag,{...attrsOf(attrs),required:true},...children.map(node));
      return h(tag,attrsOf(attrs),...children.map(node));
    }
    return h('section',{class:'vortex-store',lang:ctx.locale,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,...markup.map(node),script?h('script',null,raw(script)):null);
  };
}
