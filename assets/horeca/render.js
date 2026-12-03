export function makeHorecaRenderer(h,raw,css,script){
  return (section,ctx)=>{
    const p=section.props;
    const mode=['atelier','express','morning'].includes(p.foodMode)?p.foodMode:'atelier';
    const view=p.foodView || 'home';
    const t=(en,ru)=>ctx.locale==='ru'?ru:en;
    const first=!ctx.h1Used && view!=='trust';
    if(first)ctx.h1Used=true;
    const title=h(first?'h1':'h2',ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    const intro=p.subheading?h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)):null;
    const valid=src=>typeof src==='string' && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(src);
    const image=valid(p.image?.src)?h('img',{class:'bd-food-art',src:ctx.asset(p.image.src),alt:ctx.str(p.image.alt),width:p.image.width,height:p.image.height,fetchpriority:'high'}):null;
    const paths=Object.fromEntries(Object.entries(p.foodRoutes || {}).map(([key,value])=>[key,ctx.href('/'+value)]));
    const keys=['menu','locations','zones','team','press','reviews','extras'];
    const config={mode,view,paths,locale:ctx.locale,key:'bd-food:'+ctx.site.id,bonusGoal:p.bonusGoal??1000,groups:{}};
    if(ctx.target!=='php')for(const key of keys){
      config.groups[key]=(ctx.site.collections.find(group=>group.id==='food-'+key)?.items || [])
        .filter(item=>!item.draft)
        .map(item=>Object.fromEntries([['slug',item.slug],...Object.entries(item.data).map(([name,value])=>{
          if(value && typeof value==='object' && 'src' in value)
            return [name,valid(value.src)?{src:ctx.asset(value.src),alt:ctx.str(value.alt)}:null];
          return [name,value && typeof value==='object'?ctx.str(value):value];
        })]));
    }
    const php=ctx.target==='php'?h('script',{type:'application/json','data-food-php':''},raw(
      '<?= json_encode(['+keys.map(key=>"'"+key+"' => wb_items('food-"+key+"')").join(', ')+
      '], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE) ?>')):null;
    const content=view==='home'?h('div',{class:'bd-food-home'},
      h('div',{class:'bd-food-stage'},mode==='express'?null:image,h('div',{class:'bd-food-title'},title,intro),
        mode==='morning'?h('div',{class:'bd-food-ticket','data-food-ticket':''}):null),
      h('div',{class:'bd-food-home-tool','data-food-tool':''}))
      :h('div',{class:'bd-food-inner'},title,intro,h('div',{'data-food-tool':''}));
    return h('section',{class:'bd-food bd-food-'+mode+' bd-food-view-'+view,'data-food':'',
      id:section.attrs.id,'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,content,
      h('noscript',null,h('p',null,t('Enable JavaScript for menu choices and appointment times.','Включите JavaScript для выбора меню и времени.'))),
      h('script',{type:'application/json','data-food-config':''},raw(JSON.stringify(config).replace(/</g,'\\u003c'))),php,
      script?h('script',null,raw(script)):null);
  };
}
