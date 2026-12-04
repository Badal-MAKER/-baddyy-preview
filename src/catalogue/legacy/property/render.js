export function makePropertyRenderer(h,raw,css,script) {
  return (section,ctx)=>{
    const props=section.props;
    const mode=['varenne','metrica','terrain'].includes(props.propertyMode)?props.propertyMode:'varenne';
    const view=props.propertyView || 'home';
    const t=(en,ru)=>ctx.locale==='ru'?ru:en;
    const top=!['featured','progress','proof'].includes(view) && !ctx.h1Used;
    if(top)ctx.h1Used=true;
    const title=h(top?'h1':'h2',ctx.field(section,'heading'),ctx.text(section,'heading',props.heading));
    const intro=props.subheading?h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',props.subheading)):null;
    const paths=Object.fromEntries(Object.entries(props.propertyRoutes || {}).map(([key,slug])=>[key,ctx.href('/'+slug)]));
    paths.privacy=ctx.href('/privacy');
    const items=Object.fromEntries(ctx.site.pages.filter(page=>page.slug.startsWith('lot-')).map(page=>[page.slug.slice(4),ctx.href('/'+page.slug)]));
    const ids=['listings','offices','documents','milestones','evidence','team'];
    const validImage=src=>typeof src==='string' && /^(?:\/(?![\/\\])|https?:\/\/)/i.test(src);
    const config={mode,view,paths,items,item:props.propertyItem,locale:ctx.locale,saveKey:'bd-property:'+ctx.site.id,groups:{}};
    if(ctx.target!=='php'){
      for(const key of ids)config.groups[key]=(ctx.site.collections.find(group=>group.id==='property-'+key)?.items || [])
        .filter(item=>!item.draft)
        .map(item=>Object.fromEntries([['slug',item.slug],...Object.entries(item.data).map(([field,value])=>{
          if(value && typeof value==='object' && 'src' in value)
            return [field,validImage(value.src)?{src:ctx.asset(value.src),alt:ctx.str(value.alt)}:null];
          return [field,value && typeof value==='object'?ctx.str(value):value];
        })]));
    }
    const art=validImage(props.image?.src)?h('img',{class:'bd-re-image',src:ctx.asset(props.image.src),alt:ctx.str(props.image.alt),
      width:props.image.width,height:props.image.height,fetchpriority:view==='home'?'high':undefined}):null;
    const link=(label,key,className)=>h('a',{href:paths[key],class:className},label);
    const stage=h('div',{class:'bd-re-stage'},
      mode==='metrica'?null:art,
      h('div',{class:'bd-re-copy'},title,intro,
        mode==='varenne'?h('nav',{'aria-label':t('Explore the project','Изучить проект')},
          link(t('Residences','Резиденции'),'catalog'),link(t('Project documents','Документы проекта'),'documents')):null,
        mode==='terrain'?h('div',{'data-re-tool':''}):null));
    const home=view==='home';
    const content=home
      ? h('div',{class:'bd-re-home-inner'},stage,mode==='terrain'?null:h('div',{'data-re-tool':'',class:'bd-re-home-tool'}))
      : h('div',{class:'bd-re-content'},title,intro,art,h('div',{'data-re-tool':''}),
        view==='request'?link(t('Privacy','Конфиденциальность'),'privacy'):null);
    const phpData=ctx.target==='php'?h('script',{type:'application/json','data-re-php':''},raw(
      '<?= json_encode(['+ids.map(key=>"'"+key+"' => wb_items('property-"+key+"')").join(', ')+
      '], JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE) ?>')):null;
    return h('section',{class:'bd-re bd-re-'+mode+' bd-re-view-'+view,'data-re':'',id:section.attrs.id,
      'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,content,
      h('noscript',null,h('p',null,t('Enable JavaScript for filters and calculators.','Включите JavaScript для фильтров и расчётов.'))),
      h('script',{type:'application/json','data-re-config':''},raw(JSON.stringify(config).replace(/</g,'\\u003c'))),phpData,
      script?h('script',null,raw(script)):null);
  };
}
