export function makeObjectRenderer(h,raw,css,script) {
  return (section,ctx) => {
    const p=section.props;
    const view=p.fieldView;
    const collection=id=>(ctx.site.collections.find(item=>item.id===id)?.items||[]).filter(item=>!item.draft);
    const brands=collection('object-brands');
    const products=collection('object-products');
    const edits=collection('object-edits');
    const selected=products.find(item=>item.slug===p.fieldItem);
    const selectedBrand=brands.find(item=>item.slug===p.fieldItem);
    const selectedEdit=edits.find(item=>item.slug===p.fieldItem);
    const en=value=>ctx.str(value) || '';
    const brand=item=>en(brands.find(b=>b.slug===item.data.brand)?.data.title) || item.data.brand;
    const el=(type,cls,...children)=>h(type,{class:cls},...children);
    const link=(slug,label,cls,attrs={})=>h('a',{href:ctx.href('/'+slug),class:cls,...attrs},label);
    const button=(action,text,attrs={})=>h('button',{type:'button','data-fs-action':action,...attrs},text);
    const title=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const name=selected?en(selected.data.title):selectedBrand?en(selectedBrand.data.title):selectedEdit?en(selectedEdit.data.title):ctx.text(section,'heading',p.heading);
    const intro=selected?en(selected.data.summary):selectedBrand?en(selectedBrand.data.summary):selectedEdit?en(selectedEdit.data.summary):ctx.text(section,'subheading',p.subheading);
    const money=value=>'$'+(Number(value)||0).toFixed(2);
    const nav=[['phones','Phones'],['cases','Cases'],['charging','Charging'],['audio','Audio'],['new-in','New In']];
    const navLinks=()=>nav.map(([key,label])=>link(key,label,null,{'aria-current':(p.fieldSlug===key||(view==='home'&&key==='new-in'))?'page':undefined}));
    const media=(image,priority=false,attrs={})=>image?.src?h('img',{src:ctx.asset(image.src),alt:en(image.alt),loading:priority?'eager':'lazy',...attrs}):null;
    const parseVariants=value=>String(value||'').split(';').map(row=>row.split('|').map(part=>part.trim())).filter(([color,size,stock])=>color&&size&&/^\d+$/.test(stock)).map(([color,size,stock])=>({color,size,stock:Math.min(999,Number(stock))}));
    const variants=item=>parseVariants(item.data.variants).filter((v,i,list)=>list.findIndex(x=>x.color===v.color&&x.size===v.size)===i);
    const purchasable=item=>!['upcoming','sold-out'].includes(item.data.release);
    const modelSelect=()=>h('label',{class:'om-model'},'Your exact phone model',
      h('select',{'data-om-model':''},h('option',{value:''},'Choose model'),
        ...products.filter(item=>item.data.category==='phones').map(item=>h('option',{value:item.slug},en(item.data.title)))));
    const compatibility=item=>item.data.category==='phones'?null:h('div',{'data-om-fit':item.slug,role:'status'});
    const compare=item=>item.data.category==='phones'?button('compare','Add to compare',{'data-item':item.slug,'aria-pressed':'false',class:'fs-quiet'}):null;
    const card=(item,release=false)=>h('article',{class:'fs-card','data-fs-card':item.slug},
      link((release?'launch-':'product-')+item.slug,media(item.data.image),'fs-card-img',{'aria-label':'View '+en(item.data.title)}),
      el('div','fs-card-copy',h('strong',null,brand(item)),link((release?'launch-':'product-')+item.slug,en(item.data.title)),
        h('span',null,money(item.data.price)),compare(item),compatibility(item),release?h('small',null,item.data.releaseDate||'Demo release · '+item.data.release):null,
        button('save-item','Save',{'data-item':item.slug,'aria-pressed':'false','class':'fs-quiet'})));
    const grid=(items,release=false)=>el('div','fs-grid',...items.map(item=>card(item,release)));
    const choice=(label,values,name)=>h('label',null,label,h('select',{name},h('option',{value:''},'All'),...values.map(value=>h('option',{value},value))));
    const filters=items=>h('form',{'data-fs-filter':'',class:'fs-filters'},
      h('label',null,'Search',h('input',{name:'query',type:'search',placeholder:'Item, brand or reference'})),
      choice('Brand',[...new Set(items.map(brand))],'brand'),
      choice('Memory in stock',[...new Set(items.flatMap(item=>variants(item).map(v=>v.size)).filter(size=>size!=='-'))],'size'),
      choice('Colour',[...new Set(items.flatMap(item=>variants(item).map(v=>v.color)))],'colour'),
      choice('Max price',['75','100','150','200'],'maxPrice'),
      h('label',null,'Sort',h('select',{name:'sort'},...['Featured','Price low to high','Price high to low','Name'].map(value=>h('option',{value},value)))),
      button('reset','Clear filters'));
    const listing=items=>h('div',{'data-fs-listing':''},
      h('details',{class:'fs-filter-drawer'},h('summary',null,'Filter & sort'),filters(items)),
      h('p',{'data-fs-count':'',role:'status'},items.length+' items'),
      h('p',{'data-fs-empty':'',hidden:true},'No matches. Try a shorter search or clear a brand, size or colour.'),
      grid(items));
    const options=(item,look=false)=>h('div',{class:'fs-choices','data-fs-choice':item.slug},
      look?h('label',{class:'fs-check'},h('input',{type:'checkbox','data-fs-include':'',checked:true}),'Include '+en(item.data.title)):null,
      h('p',null,item.data.category==='phones'?'Choose colour and memory':'Choose colour'),
      ...[...new Set(variants(item).map(v=>v.color))].map(color=>el('div','fs-colour',h('span',null,color),
        ...variants(item).filter(v=>v.color===color).map(v=>button('variant',v.size==='-'?'Select colour':v.size,{
          class:'fs-option','data-color':v.color,'data-size':v.size,'aria-pressed':'false',
          'aria-label':v.color+' '+(v.size==='-'?'option':v.size)+(v.stock&&purchasable(item)?' — in stock':' — unavailable'),
          'data-unavailable':v.stock&&purchasable(item)?undefined:'true',
        })))),
      h('p',{'data-fs-choice-status':'',role:'status'}),
      look?null:button('add','Add to bag',{class:'fs-primary','data-item':item.slug,disabled:true}),
      look?null:button('notify','Save availability alert',{class:'fs-quiet','data-item':item.slug,hidden:true}));
    const related=(item)=>grid(products.filter(other=>other.slug!==item.slug && other.data.category===item.data.category).slice(0,3));
    const product=item=>{
      const release=view==='launch' && item.data.release;
      return [
        el('div','fs-product',
          el('div','fs-gallery',media(item.data.image,true,{'data-fs-main-image':''}),item.data.image?h('a',{href:ctx.asset(item.data.image.src),target:'_blank',rel:'noopener'},'View full image'):null,
            item.data.detailImage?.src?button('gallery','Detail view',{'data-image':ctx.asset(item.data.detailImage.src)}):null,
            item.data.image?.src?button('gallery','Product view',{'data-image':ctx.asset(item.data.image.src)}):null),
          el('div','fs-panel',h('p',null,brand(item)),h('p',{class:'fs-price'},money(item.data.price)),
            release?h('p',{class:'fs-release'},({'upcoming':'Upcoming','live':'Available now','sold-out':'Sold out'})[release]+' · '+(item.data.releaseDate||'Demo release')):null,
            h('p',null,en(item.data.details)),h('p',null,en(item.data.fit)),
            item.data.category==='phones'?el('div','fs-links',compare(item),link('compare','Compare phones'),link('shop-the-look','Complete Your Setup','fs-primary',{'data-om-use-device':item.slug})):modelSelect(),
            compatibility(item),item.data.category==='phones'?link('compatibility','Find accessories for this phone',null,{'data-om-use-device':item.slug}):link('compatibility','See compatible alternatives'),
            options(item),button('save-item','Save to favourites',{'data-item':item.slug,'aria-pressed':'false',class:'fs-quiet'}),
            el('div','fs-links',link('delivery','Delivery'),link('returns','Returns')))),
        h('h2',null,'Related products'),related(item),
      ];
    };
    const currentEdit=selectedEdit?products.filter(item=>String(selectedEdit.data.products).split(',').map(code=>code.trim()).includes(item.slug)):[];
    const cartContents=()=>[h('div',{'data-fs-bag':''}),h('p',{'data-fs-total':'','class':'fs-price',role:'status'})];
    const receipt=()=>h('div',{'data-fs-receipt':'',class:'fs-panel'});
    const checkout=()=>el('div','fs-product',h('form',{'data-fs-checkout':'',class:'fs-panel',method:'post'},
      h('p',null,'Use fictional details. This demo never takes card details or sends an order.'),
      ...[['name','Contact name','text'],['email','Email','email'],['address','Delivery address','text'],['postcode','Postal code','text']].map(([key,label,type])=>h('label',null,label,h('input',{type,name:key,required:true,maxlength:140}))),
      h('label',{class:'fs-check'},h('input',{type:'checkbox',name:'failure'}),'Simulate a payment failure'),
      h('p',{'data-fs-payment-error':'',hidden:true,role:'alert'},'Demo payment failed. Your basket and delivery details are still here. Clear the simulation option to retry.'),
      h('button',{type:'submit',class:'fs-primary'},'Pay in demo'),link('confirmation','View confirmation',null,{'data-fs-confirm-link':'',hidden:true})),
      el('aside','fs-panel',h('h2',null,'Order summary'),...cartContents(),link('bag','Edit bag')));
    let content;
    switch(view) {
      case 'home':
        content=[el('div','fs-home',
          h('div',{class:'fs-home-copy',style:'--fs-hero:'+(/^#[0-9a-f]{6}$/i.test(p.fieldColour||'')?p.fieldColour:'#1742f5')},
            h(title,ctx.field(section,'heading'),name),link('seasonal',ctx.text(section,'fieldCTA',p.fieldCTA)||'Shop the collection','fs-home-cta',ctx.field(section,'fieldCTA'))),
          ...[['o1',p.image],['clear-case',p.fieldHeroSecond]].map(([id,image])=>{
            const item=products.find(product=>product.slug===id);
            return el('article','om-hero-item',link('product-'+id,media(image,true),'fs-hero-image',{'aria-label':item?en(item.data.title):'Featured product'}),
              item?el('div','om-hero-caption',link('product-'+id,en(item.data.title)),h('strong',null,money(item.data.price))):null);
          })),
          el('div','fs-heading-row',h('h2',null,'New in mobile'),link('new-in','View all')),
          grid(['o2','silicone-case','charger','buds'].map(id=>products.find(item=>item.slug===id)).filter(Boolean)),
          link('seasonal','Explore the seasonal collection','fs-primary'),link('shop-the-look','Complete Your Setup','fs-quiet')];
        break;
      case 'catalog':
        content=[listing(products.filter(item=>['phones','cases','charging','audio'].includes(p.fieldSlug)?item.data.category===p.fieldSlug:true))];
        break;
      case 'compare': content=[h('label',{class:'fs-check'},h('input',{type:'checkbox','data-om-differences':''}),'Only differences'),h('div',{'data-om-comparison':''}),link('phones','Browse smartphones')];break;
      case 'compatibility': content=[modelSelect(),h('p',null,'Check exact fit and charging limits. Choose a device to see results.'),h('label',{class:'fs-check'},h('input',{type:'checkbox','data-om-fit-only':''}),'Show only compatible products'),grid(products.filter(item=>item.data.category!=='phones'))];break;
      case 'warranty': content=[h('p',null,'Demo warranty information. Replace with your actual coverage and contact details.'),link('returns','Returns')];break;
      case 'search': content=[listing(products)]; break;
      case 'brand': content=[listing(products.filter(item=>item.data.brand===p.fieldItem))]; break;
      case 'brands':
        content=[el('div','fs-grid',...brands.slice().sort((a,b)=>en(a.data.title).localeCompare(en(b.data.title))).map(item=>el('section','fs-panel',h('h2',null,link('brand-'+item.slug,en(item.data.title))),h('p',null,en(item.data.summary)))) )];
        break;
      case 'product':
      case 'launch': content=selected?product(selected):[h('p',null,'This item is no longer in the catalogue.'),link('new-in','Browse new items')]; break;
      case 'releases':
        content=['upcoming','live','sold-out'].flatMap(status=>[h('h2',null,({'upcoming':'Upcoming','live':'Available','sold-out':'Archive'})[status]),grid(products.filter(item=>item.data.release===status),true)]);
        break;
      case 'seasonal': content=[grid(currentEdit),link('shop-the-look','Complete Your Setup','fs-primary')]; break;
      case 'shop-the-look':
        content=[modelSelect(),el('div','fs-look',...currentEdit.map(item=>el('section','fs-panel',media(item.data.image),h('h2',null,link('product-'+item.slug,en(item.data.title))),h('p',null,money(item.data.price)),compatibility(item),options(item,true)))),
          h('p',{'data-fs-look-total':'',class:'fs-price',role:'status'}),button('add-look','Add selected items',{class:'fs-primary'})];
        break;
      case 'wishlist': content=[h('div',{'data-fs-wishlist':''},grid(products)),h('p',{'data-fs-wishlist-empty':'',hidden:true},'No saved items yet.'),link('new-in','Continue shopping')]; break;
      case 'bag': content=[...cartContents(),link('new-in','Continue shopping'),link('checkout','Guest checkout','fs-primary',{'data-fs-to-checkout':''})]; break;
      case 'checkout': content=[checkout()]; break;
      case 'confirmation': content=[receipt(),link('tracking','Track your order','fs-primary'),link('new-in','Continue shopping')]; break;
      case 'tracking': content=[receipt(),h('ol',null,...['Order received','Preparing shipment','In transit','Delivered'].map((label,i)=>h('li',null,label+(i===0?' — current demo status':'')))),link('delivery','Delivery help')]; break;
      case 'account': content=[receipt(),h('p',null,'Demo orders are visible in this browser session.'),link('tracking','Track latest order')]; break;
      case 'delivery': content=[h('p',null,'Example US delivery: $5.00, or free from $100. Demonstration time: 2–4 business days.'),link('tracking','Track order'),link('returns','Returns information')]; break;
      case 'returns': content=[h('p',null,'Example policy: return eligible unworn items within 30 days, in their original packaging. Store owners must provide their own return terms.'),link('account','Find order'),link('delivery','Delivery information')]; break;
      case 'size-guide': content=[h('h2',null,'Footwear'),h('p',null,'Measure both feet heel to toe. Example: 265 mm corresponds to EU 42 in the Mesh Runner. Check the model’s own fit notes.'),h('h2',null,'Clothing'),h('p',null,'Compare chest, waist, sleeve and back length with a garment you own. Use the selected brand’s measurements.'),h('h2',null,'Accessories'),h('p',null,'Compare the product’s dimensions, capacity and strap length.'),link('footwear','Browse footwear')]; break;
      default: content=[link('new-in','Continue shopping')];
    }
    const config={
      view,device:view==='compatibility'?p.fieldItem:null,key:ctx.site.id,
      products:products.map(item=>({id:item.slug,title:en(item.data.title),summary:en(item.data.summary),brand:brand(item),
        category:item.data.category,spec:String(item.data.spec||'').split('|'),compat:String(item.data.compat||'').split(';').map(rule=>rule.split('|')),price:Math.max(0,Number(item.data.price)||0),variants:variants(item),available:purchasable(item),
        href:ctx.href('/product-'+item.slug),image:item.data.image?.src?ctx.asset(item.data.image.src):''})),
    };
    // Keep JSON safe inside both HTML and Next SSR script elements.
    const data=JSON.stringify(config).replace(/</g,'\\u003c').replace(/&/g,'\\u0026');
    return h('section',{class:'object-mobile','data-object-mobile':'','data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      h('header',{class:'fs-header'},
        link('','OBJECT MOBILE','fs-logo'),
        h('nav',{class:'fs-desktop','aria-label':'Store navigation'},...navLinks()),
        h('details',{class:'fs-mobile'},h('summary',null,'Menu'),h('nav',{'aria-label':'Mobile store navigation'},...navLinks())),
        el('div','fs-tools',link('search','Search'),link('account','Account'),link('bag','Bag',null,{'data-fs-bag-link':''}))),
      el('div',view==='home'?'fs-main fs-home-main':'fs-main',
        view==='home'?null:el('div','fs-page-title',link('','Home'),h(title,selected||selectedBrand||selectedEdit?null:ctx.field(section,'heading'),name),h('p',selected||selectedBrand||selectedEdit?null:ctx.field(section,'subheading'),intro)),
        ...content,h('p',{'data-fs-status':'',role:'status',class:'fs-status'})),
      el('footer','fs-footer',h('p',null,'DEMONSTRATION · Prices, stock, specifications and release dates are examples.'),link('wishlist','Saved items'),link('compatibility','My phone'),link('compare','Compare'),link('warranty','Warranty'),link('delivery','Delivery'),link('returns','Returns')),
      h('script',{type:'application/json','data-fs-config':''},raw(data)),
      script?h('script',null,raw(script)):null);
  };
}
