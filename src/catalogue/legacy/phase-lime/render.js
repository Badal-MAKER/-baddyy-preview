export function renderer(h,raw,markup,css,script,en) {
  return (section,ctx) => {
    const id = section.variant;
    // The markup is authored in Russian; other locales get the English text of the same string (section lang follows).
    const tr = text => {
      if (ctx.locale === 'ru' || typeof text !== 'string' || !en) return text;
      const key = text.trim();
      return en[key] ? text.replace(key,en[key]) : text;
    };
    const TEXT_ATTRS = ['aria-label','data-book','placeholder','alt','title'];
    const attrsOf = attrs => Object.fromEntries(Object.entries(attrs).map(([k,v]) => [k,TEXT_ATTRS.includes(k) ? tr(v) : v]));
    const p = section.props;
    const heading = h(ctx.h1Used ? 'h2' : 'h1',{id:'title',...ctx.field(section,'heading')},ctx.text(section,'heading',p.heading));
    ctx.h1Used = true;
    const insertions = {
      heading,
      eyebrow:h('p',{class:'eyebrow',...ctx.field(section,'eyebrow')},ctx.text(section,'eyebrow',p.eyebrow)),
      copy:h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)),
      art:p.image?.src ? h('img',{src:ctx.asset(p.image.src),alt:ctx.str(p.image.alt),width:p.image.width,height:p.image.height}) : null,
    };
    // Lead contract v1: on an exported site the bag sends the order to /admin (no online payment).
    const formId = {'lime-current':'order-request','phase-shift':'registration'}[id];
    const lead = formId && ctx.lead ? ctx.lead(formId) : null;
    if (id === 'lime-current') {
      insertions['bag-note'] = tr(lead ? 'Оплата на сайте не принимается. Наличие, доставку и оплату подтвердим по электронной почте.' :
        'Демонстрационная витрина. Оплата и доставка не оформляются.');
      insertions.order = lead ? h('form',{id:'order',class:'order',...lead.attrs},...lead.hidden,
        ...[['name','Контактное лицо','text',140,true,'name'],['email','Эл. почта','email',160,true,'email'],['phone','Телефон','tel',40,false,'tel'],
          ['address','Адрес доставки','text',240,true,'street-address'],['postcode','Почтовый индекс','text',40,false,'postal-code']]
          .map(([name,label,type,maxlength,required,autocomplete]) => h('label',{class:'field'},tr(label),h('input',{type,name,maxlength,required,autocomplete}))),
        h('button',{class:'action',type:'submit',disabled:true,'data-send':''},tr('Отправить заказ')),
        h('p',{id:'order-status',class:'status',role:'status',tabindex:'-1'})) : null;
    }
    function node(entry) {
      if (typeof entry === 'string') return tr(entry);
      const [tag,attrs,children] = entry;
      if (tag === '@') return insertions[attrs];
      if (lead && id === 'phase-shift' && attrs.id === 'register') return h(tag,{...attrs,...lead.attrs},...lead.hidden,...children.map(node));
      // Live site: a real registration, not the sample one.
      if (lead && id === 'phase-shift' && children[0] === 'Подтвердить демо-регистрацию') return h(tag,attrsOf(attrs),tr('Зарегистрироваться'));
      if (lead && id === 'phase-shift' && typeof children[0] === 'string' && children[0].startsWith('Пробная регистрация')) return h(tag,attrsOf(attrs),tr('Выберите сессию и укажите почту — подтверждение придёт письмом.'));
      return h(tag,attrsOf(attrs),...children.map(node));
    }
    const fragment = markup[id].map(node);
    return h('section',{class:'studio-'+id,'data-phase-lime':'',lang:ctx.locale,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,h('div',{class:'wrap'},...fragment),
      script?h('script',null,raw(script)):null);
  };
}
