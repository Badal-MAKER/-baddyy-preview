import { pages as fieldPages } from './catalogue.js';
import { ru } from './ru.js';
import { keepFrameOutOfHistory } from '../store-frame.js';
import { storePreviewWidth } from '../../../workspace/store-previews.js';

export function FieldStandardDemo({runtime,jsx,lang,initialPage,onClose,onUse,store,tip}) {
  const {jsx:h,jsxs:hs}=jsx;
  // Русская версия: свои статические страницы (field-standard/ru/…) и переведённые названия в списке страниц.
  const ruStore=lang==='ru'&&!store;
  const {pages=ruStore?fieldPages.map(([path,title,description,...rest])=>[path,ru(title),ru(description),...rest]):fieldPages,
    id=ruStore?'field-standard/ru':'field-standard',name='FIELD STANDARD',hashRoutes=false}=store||{};
  const framePath=path=>'./'+id+'/'+(hashRoutes?'#/'+(path||'home'):(path?path+'/':''));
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
  const actions=store?.actions||Object.fromEntries(Object.entries({
    home:['Shop New In','Откройте новинки'],catalog:['Filter by size','Отфильтруйте по размеру'],search:['Search by name or brand','Найдите товар по названию или бренду'],
    brands:['Open a brand','Откройте бренд'],brand:['Open a product','Откройте товар'],product:['Choose a colour and size','Выберите цвет и размер'],
    releases:['Open a release','Откройте релиз'],launch:['Select an available variant or save an alert','Выберите доступный вариант или подпишитесь на поступление'],
    seasonal:['Open Shop the Look','Откройте «Собрать образ»'],'shop-the-look':['Select variants and review the total','Выберите варианты и проверьте сумму'],
    wishlist:['Open a saved product','Откройте сохранённый товар'],bag:['Review sizes and quantity','Проверьте размеры и количество'],
    checkout:['Submit a demonstration payment','Отправьте демо-оплату'],confirmation:['Track your order','Отследите заказ'],
    tracking:['Review delivery status','Проверьте статус доставки'],account:['Review the latest order','Проверьте последний заказ'],
    delivery:['Review shipping costs','Проверьте стоимость доставки'],returns:['Review return eligibility','Проверьте условия возврата'],
    'size-guide':['Compare your measurements','Сравните свои мерки'],
  }).map(([view,[en,ru]])=>[view,lang==='ru'?ru:en]));
  const onFrameLoad=event=>{
    keepFrameOutOfHistory(event.currentTarget, hashRoutes);
    try {
      const win=event.currentTarget.contentWindow;
      if (hashRoutes) {
        const readHash=()=>{
          const route=win.location.hash.match(/^#\/([^/?]+)/)?.[1];
          if (!route || route==='home') setVisible('');
          else if (pages.some(([path])=>path===route)) setVisible(route);
        };
        readHash();
        win.addEventListener('hashchange',readHash);
        return;
      }
      const path=win.location.pathname;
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
    iframe.current.contentWindow.location.replace(new URL(framePath(next),document.baseURI).href);
  };
  return hs('dialog',{ref:dialog,'aria-label':t('Demo: ','Демо: ')+name,className:'baddyy-workspace-dialog baddyy-field-demo',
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
            src:framePath(slug),onLoad:onFrameLoad,
            style:{width,height:Math.ceil(bounds.height/scale),transform:'scale('+scale+')'}})})}),
      hs('footer',{className:'baddyy-field-demo-footer',children:[
        hs('p',{children:[h('strong',{children:screenTitle+' · '}),screenDescription,' ',actions[view]?actions[view]+'.':'',tip?' '+tip:'']}),
        h('button',{type:'button',className:'baddyy-workspace-choice',onClick:onUse,children:t('Use template','Использовать шаблон')}),
      ]}),
    ]});
}
