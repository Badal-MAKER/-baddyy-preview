export function makeLandingRenderer(h,raw,css,script){
  return (section,ctx)=>{
    const p=section.props;
    const type=section.variant.replace('landing-','');
    const ru=ctx.locale==='ru';
    const t=(en,ruText)=>ru?ruText:en;
    const top=!ctx.h1Used;
    ctx.h1Used=true;
    const title=h(top?'h1':'h2',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    const copy=h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading));
    const intro=h('div',{class:'bd-land-intro'},
      h('p',{class:'bd-land-kicker'},ctx.text(section,'eyebrow',p.eyebrow)),title,copy);
    const image=p.image?.src&&/^(?:\/(?![\/\\])|https?:\/\/)/i.test(p.image.src)
      ?h('img',{class:'bd-land-photo',src:ctx.asset(p.image.src),alt:ctx.str(p.image.alt),width:p.image.width,height:p.image.height})
      :null;
    const caption=ctx.str(p.primaryCta?.label)||t('Request details','Оставить заявку');
    const tool=h('div',{'data-landing-tool':'','data-cta':caption});
    let content;
    if(type==='archive'){
      content=h('article',null,h('div',{class:'bd-land-hero'},intro,image),
        h('div',{class:'bd-land-reading'},
          h('div',null,h('h2',null,t('Start with one box','Начните с одной коробки')),
            h('p',null,t('Keep the order of photographs, handwritten captions and envelopes. Together they help your family recognise who is in each scene and roughly when it happened.','Сохраните порядок снимков, рукописные подписи и конверты. Вместе они помогут семье вспомнить, кто в кадре и когда он был сделан.')),
            h('blockquote',null,t('“The frame matters. So does the note written beside it.”','«Важен кадр. И подпись, которая осталась рядом.»')),
            h('h2',null,t('What the family keeps','Что останется у семьи')),
            h('p',null,t('You get master copies, lighter files for sharing and an inventory you can edit. The original photographs are returned in their agreed packaging.','Вы получите мастер-копии, лёгкие файлы для пересылки и опись, которую можно дополнять. Бумажные снимки вернутся в согласованной упаковке.'))),
          h('aside',null,h('h2',null,t('In the margins','На полях')),
            h('p',null,t('Captions. Keep inscriptions close to the matching pictures.','Подписи. Держите пометки рядом с соответствующими фотографиями.')),
            h('p',null,t('Condition. Mention any photographs that are damp, stuck together or brittle.','Состояние. Укажите, если снимки отсырели, слиплись или крошатся.')))),
        h('div',{class:'bd-land-readiness'},h('h2',null,t('Is the box ready?','Готова ли первая коробка?')),tool));
    }else if(type==='matrix'){
      content=h('div',null,h('div',{class:'bd-land-flat'},intro),tool,
        h('div',{class:'bd-land-footnote'},image,h('p',null,t('An example estimate. Equipment delivery is agreed separately.','Демонстрационная смета. Доставку оборудования согласовывают отдельно.'))));
    }else if(type==='contrast'){
      content=h('div',null,intro,tool);
    }else{
      content=h('div',{class:'bd-land-hero'},h('div',{class:'bd-land-cover'},intro,image),tool);
    }
    return h('section',{class:'bd-land bd-land-'+type,'data-landing':type,lang:ru?'ru':'en',
      id:section.attrs.id||undefined,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,content,
      h('noscript',null,t('Enable JavaScript to use this interactive demo.','Включите JavaScript для работы интерактивного демо.')),
      script?h('script',null,raw(script)):null);
  };
}
