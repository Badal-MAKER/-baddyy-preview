import { storePreviewWidth } from '../catalogue-2026/store-previews.js';
import { pages as fieldPages } from './catalogue.js';

export function FieldStandardDemo({runtime,jsx,lang,initialPage,onClose,onUse,store}) {
  const {jsx:h,jsxs:hs}=jsx;
  const {pages=fieldPages,id='field-standard',name='FIELD STANDARD'}=store||{};
  const widthOptions=[390,768,storePreviewWidth];
  const [width,setWidth]=runtime.useState(()=>matchMedia('(max-width: 767px)').matches?390:storePreviewWidth);
  const dialog=runtime.useRef(null);
  const stage=runtime.useRef(null);
  const iframe=runtime.useRef(null);
  const [bounds,setBounds]=runtime.useState({width:0,height:0});
  const t=(en,ru)=>lang==='ru'?ru:en;
  const slug=pages.some(([path])=>path===initialPage)?initialPage:'';
  const [visible,setVisible]=runtime.useState(slug);
  const [,screenTitle,screenDescription,view]=pages.find(([path])=>path===visible)||pages[0];
  const actions=store?.actions||{
    home:'Shop New In',catalog:'Filter by size',search:'Search by name or brand',brands:'Open a brand',brand:'Open a product',
    product:'Choose a colour and size',releases:'Open a release',launch:'Select an available variant or save an alert',
    seasonal:'Open Shop the Look','shop-the-look':'Select variants and review the total',wishlist:'Open a saved product',
    bag:'Review sizes and quantity',checkout:'Submit a demonstration payment',confirmation:'Track your order',
    tracking:'Review delivery status',account:'Review the latest order',delivery:'Review shipping costs',
    returns:'Review return eligibility','size-guide':'Compare your measurements',
  };
  const onFrameLoad=event=>{
    try {
      const path=event.currentTarget.contentWindow.location.pathname;
      const part=path.split('/'+id+'/')[1]||'';
      setVisible((id==='prism-beauty'?part.replace(/^ru(?:\/|$)/,''):part).replace(/(?:index\.html)?\/$|index\.html$/,''));
    } catch {}
  };
  runtime.useEffect(()=>{
    const element=dialog.current;
    element.showModal();
    const surface=stage.current;
    const measure=()=>setBounds({width:surface.clientWidth,height:surface.clientHeight});
    measure();
    const observer=new ResizeObserver(measure);
    observer.observe(surface);
    return ()=>{
      observer.disconnect();
      element.close();
    };
  },[]);
  const scale=Math.min(1,bounds.width/width)||1;
  const changePage=event=>{
    const next=event.currentTarget.value;
    setVisible(next);
    iframe.current.contentWindow.location.replace(new URL('./'+id+'/'+(next?next+'/':''),document.baseURI).href);
  };
  return hs('dialog',{ref:dialog,'aria-label':'Demo: '+name,className:'baddyy-workspace-dialog baddyy-field-demo',
    onCancel:event=>{event.preventDefault();onClose();},
    children:[
      hs('header',{className:'baddyy-field-demo-title',children:[
        h('h2',{children:name}),
        h('button',{type:'button',className:'baddyy-workspace-close',onClick:onClose,
          'aria-label':t('Close','Закрыть'),title:t('Close demo','Закрыть демо'),children:'×'}),
      ]}),
      hs('div',{'aria-label':t('Width','Ширина'),role:'group',className:'baddyy-field-demo-widths',
        children:widthOptions.map((value,index)=>h('button',{type:'button','aria-pressed':width===value,
          'aria-label':t(['Phone','Tablet','Desktop'][index],['Телефон','Планшет','Компьютер'][index])+' '+value,
          onClick:()=>setWidth(value),children:t(['Phone','Tablet','Desktop'][index],['Телефон','Планшет','Компьютер'][index])},value))}),
      hs('label',{className:'baddyy-field-demo-page',children:[t('Preview page','Страница демо'),
        h('select',{value:visible,onChange:changePage,
          children:pages.map(([path,title])=>h('option',{value:path,children:path?title:t('Home','Главная')},path))})]}),
      h('div',{ref:stage,className:'baddyy-field-demo-stage',children:
        h('div',{className:'baddyy-field-demo-viewport',style:{width:Math.min(bounds.width,width),height:bounds.height},
          children:h('iframe',{ref:iframe,title:t('Template demo','Демо шаблона'),
            src:'./'+id+'/'+(slug?slug+'/':''),onLoad:onFrameLoad,
            style:{width,height:Math.ceil(bounds.height/scale),transform:'scale('+scale+')'}})})}),
      hs('footer',{className:'baddyy-field-demo-footer',children:[
        hs('p',{children:[h('strong',{children:screenTitle+' · '}),screenDescription,' ',actions[view]?actions[view]+'.':'']}),
        h('button',{type:'button',className:'baddyy-workspace-choice',onClick:onUse,children:t('Use template','Использовать шаблон')}),
      ]}),
    ]});
}
