import { pages } from './catalogue.js';

export function FieldStandardDemo({runtime,jsx,lang,initialPage,onClose,onUse}) {
  const {jsx:h,jsxs:hs}=jsx;
  const widthOptions=[390,768,1280];
  const [width,setWidth]=runtime.useState(1280);
  const dialog=runtime.useRef(null);
  const t=(en,ru)=>lang==='ru'?ru:en;
  const [slug,setSlug]=runtime.useState(pages.some(([path])=>path===initialPage)?initialPage:'');
  const [visible,setVisible]=runtime.useState(slug);
  const [,screenTitle,screenDescription,view]=pages.find(([path])=>path===visible)||pages[0];
  const actions={
    home:'Shop New In',catalog:'Filter by size',search:'Search by name or brand',brands:'Open a brand',brand:'Open a product',
    product:'Choose a colour and size',releases:'Open a release',launch:'Select an available variant or save an alert',
    seasonal:'Open Shop the Look','shop-the-look':'Select variants and review the total',wishlist:'Open a saved product',
    bag:'Review sizes and quantity',checkout:'Submit a demonstration payment',confirmation:'Track your order',
    tracking:'Review delivery status',account:'Review the latest order',delivery:'Review shipping costs',
    returns:'Review return eligibility','size-guide':'Compare your measurements',
  };
  const onFrameLoad=event=>{
    const path=event.currentTarget.contentWindow.location.pathname;
    const part=path.split('/field-standard/')[1]||'';
    setVisible(part.replace(/(?:index\.html)?\/$|index\.html$/,''));
  };
  runtime.useEffect(()=>{
    const element=dialog.current;
    element.showModal();
    return ()=>element.close();
  },[]);
  return hs('dialog',{ref:dialog,'aria-label':'Demo: FIELD STANDARD',className:'baddyy-workspace-dialog',
    onCancel:event=>{event.preventDefault();onClose();},style:{width:'min(95vw, 1370px)',maxWidth:'none'},
    children:[
      h('h2',{children:'FIELD STANDARD'}),
      h('p',{children:t('Interactive shop demo. Orders and alerts stay in this browser session.','Демо магазина. Заказы и уведомления остаются в текущей сессии браузера.')}),
      hs('div',{'aria-label':t('Width','Ширина'),role:'group',className:'flex flex-wrap gap-2 my-3',
        children:widthOptions.map((value,index)=>h('button',{type:'button',className:'rounded border px-3 py-2','aria-pressed':width===value,
          onClick:()=>setWidth(value),children:t(['Phone','Tablet','Desktop'][index],['Телефон','Планшет','Компьютер'][index])+' '+value},value))}),
      hs('label',{children:[t('Preview page','Страница демо'),
        h('select',{value:visible,onChange:event=>setSlug(event.currentTarget.value),className:'rounded border text-slate-950 px-2 py-1 my-2',
          children:pages.map(([path,title])=>h('option',{value:path,children:path?title:t('Home','Главная')},path))})]}),
      h('div',{style:{overflow:'auto',background:'#101e61'},children:h('iframe',{title:t('Template demo','Демо шаблона'),
        src:'./field-standard/'+(slug?slug+'/':''),onLoad:onFrameLoad,style:{display:'block',width,height:'65vh',border:0,margin:'auto'}})}),
      hs('p',{className:'mt-3 text-sm',children:[h('strong',{children:screenTitle+' · '}),screenDescription,' ',actions[view]+'.']}),
      hs('div',{className:'flex flex-wrap justify-end gap-2 mt-3',children:[
        h('button',{type:'button',className:'rounded border px-3 py-2',onClick:onClose,children:t('Close','Закрыть')}),
        h('button',{type:'button',className:'rounded bg-blue-700 text-white px-3 py-2',onClick:onUse,children:t('Use template','Использовать шаблон')}),
      ]}),
    ]});
}
