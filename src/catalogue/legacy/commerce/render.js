// The renderer serves the same editable section on every output target.
export function makeCommerceRenderer(h, raw, css, script) {
  return (section, ctx) => {
    const p = section.props;
    const ru = ctx.locale === 'ru';
    const t = (en, translated) => ru ? translated : en;
    const mode = ['signal','pace','room','dew','hearth','supply','terrain'].includes(p.storeMode) ? p.storeMode : 'signal';
    const view = ['home','catalog','feature','item','cart','checkout','compare','history','reviews','guide'].includes(p.storeView) ? p.storeView : 'guide';
    const titleTag = ctx.h1Used ? 'h2' : 'h1';
    ctx.h1Used = true;
    const image = (img, priority) => {
      if (!img?.src || !/^(?:\/(?![\/\\])|https?:\/\/)/i.test(img.src)) return null;
      return h('img',{src:ctx.asset(img.src),alt:ctx.str(img.alt),width:img.width,height:img.height,
        ...(priority ? {fetchpriority:'high'} : {loading:'lazy'}),decoding:'async'});
    };
    const link = (label, href, cls) => h('a',{class:cls,href:ctx.href(href)},label);
    const field = key => ctx.field(section,key);
    const text = key => ctx.text(section,key,p[key]);
    const heroText = h('div',{class:'sc-hero-copy'},h(titleTag,field('heading'),text('heading')),
      p.subheading ? h('p',field('subheading'),text('subheading')) : null,
      view==='home' && ['pace','supply','terrain'].includes(mode) ? link(t('Shop collection','Смотреть каталог'),'/catalog','sc-link') : null);
    const art = image(p.image,true);
    const showHero = view === 'home' || view === 'feature';
    const visual = art && h('div',{class:'sc-photo'},art,
      mode === 'dew' && h('p',{class:'sc-photo-note'},t('Studio concept photograph','Концептуальная студийная фотография')));
    const collection = ctx.site.collections.find(col => col.id === 'products');
    const localizeItems = source => (source?.items || []).filter(item => !item.draft).map(item => {
      const map = {slug:item.slug};
      for (const [key,value] of Object.entries(item.data)) {
        if (value && typeof value === 'object' && 'src' in value) map[key] = {src:ctx.asset(value.src),alt:ctx.str(value.alt)};
        else map[key] = typeof value === 'object' ? ctx.str(value) : value;
      }
      return map;
    });
    const checkout = ctx.site.pages.flatMap(page=>page.sections)
      .find(block=>block.variant==='commerce'&&block.props.storeView==='checkout')?.props || p;
    const config = {
      mode,view,locale:ctx.locale,target:ctx.target,filter:p.storeFilter || '',item:p.storeItem || '',primary:p.storePrimary || '',
      saveKey:'baddyy-commerce:'+ctx.site.id,
      links:Object.fromEntries(['/','/catalog','/item','/cart','/checkout','/notify','/contact','/delivery','/reviews','/history'].map(path=>[path,ctx.href(path)])),
      itemLinks:Object.fromEntries(ctx.site.pages.filter(pg=>pg.slug.startsWith('shop-')).map(pg=>[pg.slug.slice(5),ctx.href('/'+pg.slug)])),
      categories:(Array.isArray(p.storeCategories)?p.storeCategories:[]).filter(category=>category && typeof category.id==='string' && /^[a-z-]+$/.test(category.id)).map(category=>({id:category.id,label:ctx.str(category.name),href:ctx.href('/catalog-'+category.id)})),
      featurePath:typeof p.storeFeaturePath==='string' && /^[a-z-]+$/.test(p.storeFeaturePath)?ctx.href('/'+p.storeFeaturePath):ctx.href('/catalog'),
      featureLabel:ctx.str(p.storeFeatureLabel),
      shipping:[checkout.storeShipping ?? 12,checkout.storeIntlShipping ?? 28,checkout.storeFreeShipping ?? 150],
      products:ctx.target === 'php' ? [] : localizeItems(collection),
      reviews:ctx.target === 'php' ? [] : localizeItems(ctx.site.collections.find(col=>col.id==='reviews')),
    };
    const json = raw(JSON.stringify(config).replace(/</g,'\\u003c'));
    const phpProducts = ctx.target === 'php' && h('script',{type:'application/json','data-sc-products':''},raw(
      "<?= json_encode(wb_items('products'), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE) ?>"));
    const phpReviews = ctx.target === 'php' && (view==='reviews'||view==='item') && h('script',{type:'application/json','data-sc-reviews':''},raw(
      "<?= json_encode(wb_items('reviews'), JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT | JSON_INVALID_UTF8_SUBSTITUTE) ?>"));
    const categoryNav = h('nav',{class:'sc-rail','aria-label':t('Shop categories','Категории магазина')},
      config.categories.map(category=>link(category.label,'/catalog-'+category.id,'sc-rail-link')),
      link(t('Shop all','Весь каталог'),'/catalog','sc-rail-link'));
    const mount = h('div',{class:'sc-work','data-sc-work':''},
      h('noscript',null,t('Turn on JavaScript to use filters, configure products and build your order.','Включите JavaScript для фильтров, настройки товаров и сборки заказа.')));
    const heading = showHero
      ? ['room','hearth'].includes(mode)
        ? h('div',{class:'sc-rail-layout'},categoryNav,h('div',{class:'sc-stage'},
            h('div',{class:'sc-stage-left'},heroText,visual),mount))
        : ['signal','dew'].includes(mode)
          ? h('div',{class:'sc-stage'},visual,h('div',{class:'sc-stage-right'},heroText,mount))
          : h('div',{class:'sc-campaign'},h('div',{class:'sc-banner'},heroText,visual),mount)
      : h('div',{class:'sc-content'},heroText,view === 'guide' ? null : mount);
    const footer = view === 'home'
      ? h('div',{class:'sc-home-services'},mode==='signal'?link(t('Compare models','Сравнить модели'),'/compare','sc-link'):null,link(t('Browse catalogue','Весь каталог'),'/catalog','sc-link'),
          link(t('Delivery & returns','Доставка и возврат'),'/delivery','sc-link'),
          link(t('Talk to the shop','Связаться с магазином'),'/contact','sc-link'))
      : null;
    return h('section',{class:'sc-store sc-'+mode+' sc-view-'+view,'data-sc-store':'',id:section.attrs.id,
      'data-wb-section':ctx.editable ? section.id : undefined},
      css ? h('style',null,raw(css)) : null,
      heading,footer,h('p',{class:'sc-status','data-sc-status':'',role:'status'}),
      h('script',{type:'application/json','data-sc-config':''},json),phpProducts,phpReviews,
      script ? h('script',null,raw(script)) : null);
  };
}
