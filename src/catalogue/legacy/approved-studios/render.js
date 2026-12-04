export function makeApprovedRenderer(h,raw,css,script) {
  return (section,ctx) => {
    const p = section.props;
    const ru = ctx.locale === 'ru';
    const t = (en,russian) => ru ? russian : en;
    const isConference = section.variant === 'currents-conference';
    const heading = h(ctx.h1Used ? 'h2' : 'h1',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    ctx.h1Used = true;
    const copy = h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading));
    const url = p.image?.src;
    const image = url && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(url)
      ? h('img',{class:'bd-approved-art',src:ctx.asset(url),alt:ctx.str(p.image.alt),
        width:p.image.width,height:p.image.height})
      : null;
    const button = (label,attrs={}) => h('button',{type:'button',...attrs},label);
    const cta = h('a',{class:'bd-approved-action',href:typeof p.primaryCta?.href === 'string' && /^#[a-z0-9_-]+$/i.test(p.primaryCta.href) ? p.primaryCta.href : '#request'},
      ctx.str(p.primaryCta?.label) || t('Continue','Продолжить'));
    const announcement = attrs => h('p',{role:'status','aria-live':'polite',...attrs},'');
    const conference = () => h('div',null,
      h('div',{class:'bd-current-hero'},
        h('div',{class:'bd-current-art','aria-hidden':'true'},image,h('i',null),h('b',null)),
        h('div',{class:'bd-current-venue'},
          h('strong',null,t('18–19 JUN 2027','18–19 ИЮНЯ 2027')),h('br',null),
          t('Lisbon · Convento do Beato','Лиссабон · Convento do Beato')),
        h('div',{class:'bd-current-title'},heading,copy)),
      h('section',{id:'agenda',class:'bd-current-agenda'},
        h('div',{class:'bd-approved-tools'},h('h2',null,t('Agenda','Программа')),
          h('div',{class:'bd-approved-switch',role:'group','aria-label':t('Conference day','День конференции')},
            button(t('18 JUN','18 ИЮНЯ'),{'data-agenda':'18','aria-pressed':'true'}),
            button(t('19 JUN','19 ИЮНЯ'),{'data-agenda':'19','aria-pressed':'false'}))),
        h('div',{'data-agenda-panel':'18'},h('p',null,'10:00 — '+t('Opening keynote','Открытие конференции')),
          h('p',null,'14:00 — '+t('Cross-border payments in practice','Международные платежи на практике'))),
        h('div',{'data-agenda-panel':'19',hidden:true},h('p',null,'10:30 — '+t('Real-time payment networks','Платёжные системы реального времени')),
          h('p',null,'15:00 — '+t('Designing trust at checkout','Как добиться доверия при оплате'))),cta),
      h('section',{id:'speakers',class:'bd-current-speakers'},h('h2',null,t('Speakers','Спикеры')),
        h('p',null,t('Mara Silva · Design and trust in digital payments','Мара Силва · Дизайн и доверие в цифровых платежах')),
        h('p',null,t('Alex Tan · Real-time payment infrastructure','Алекс Тан · Инфраструктура платежей в реальном времени'))));
    const shop = () => h('div',null,
      h('div',{class:'bd-vesper-hero',id:'routine'},
        h('div',{class:'bd-vesper-art'},image),
        h('div',{class:'bd-vesper-panel'},heading,copy,
          h('div',{class:'bd-approved-switch',role:'group','aria-label':t('Routine','Режим ухода')},
            button(t('Evening','Вечер'),{'data-routine':'evening','aria-pressed':'true'}),
            button(t('Morning','Утро'),{'data-routine':'morning','aria-pressed':'false'})),
          h('section',{id:'shop'},
            h('div',{'data-product':'evening'},h('h2',null,t('Night Concentrate','Ночной концентрат')),
              h('p',null,t('30 ml · €42','30 мл · 42 €'))),
            h('div',{'data-product':'morning',hidden:true},h('h2',null,t('Daylight Emulsion','Дневная эмульсия')),
              h('p',null,t('50 ml · €36','50 мл · 36 €'))),
            button(t('Add to bag','В корзину'),{class:'bd-approved-action','data-add-item':''}),announcement({'data-bag-message':''})))),
      h('section',{id:'bag',class:'bd-vesper-bag'},h('h2',null,t('Your bag','Ваша корзина')),
        h('p',{'data-bag-empty':''},t('Your bag is empty.','Корзина пока пуста.')),
        h('ul',{'data-bag-items':'',hidden:true},
          ...[['evening',t('Night Concentrate','Ночной концентрат')],['morning',t('Daylight Emulsion','Дневная эмульсия')]].map(([id,name]) =>
            h('li',{'data-bag-item':id,hidden:true},h('span',null,name+' × ',h('output',null,'0')),
              button(t('Remove one','Убрать одну'),{'data-remove-item':id})))),
        h('p',null,t('Subtotal','Сумма')+' ',h('output',{'data-bag-total':''},'€0')),
        h('p',null,t('Demo shop. No payments are collected.','Демонстрационный магазин. Оплата не принимается.')),cta));
    return h('section',{class:'bd-approved '+(isConference?'bd-current':'bd-vesper'),
      'data-approved':isConference?'currents':'vesper',lang:ru?'ru':'en',id:section.attrs.id||undefined,
      'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,isConference?conference():shop(),
      script?h('script',null,raw(script)):null);
  };
}
