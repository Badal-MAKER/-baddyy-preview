import { forgefieldPages } from './template.js';
import { keepFrameOutOfHistory } from '../store-frame.js';

export function ForgefieldDemo({runtime,jsx,lang,initialPage,onClose,onUse}) {
  const {jsx:h,jsxs:hs}=jsx;
  const widthOptions=[390,768,1280];
  const [width,setWidth]=runtime.useState(1280);
  const dialog=runtime.useRef(null);
  const t=(en,ru)=>lang==='ru'?ru:en;
  const slug=forgefieldPages.some(([path])=>path===initialPage)?initialPage:'';
  runtime.useEffect(()=>{
    const element=dialog.current;
    element.showModal();
    return ()=>element.close();
  },[]);
  return hs('dialog',{ref:dialog,'aria-label':'Demo: FORGEFIELD',className:'baddyy-workspace-dialog',
    onCancel:event=>{event.preventDefault();onClose();},style:{width:'min(95vw, 1370px)',maxWidth:'none'},
    children:[
      h('h2',{children:'FORGEFIELD'}),
      h('p',{children:t('Interactive demo. Request results are kept in this browser session.','Интерактивное демо. Заявки остаются в текущей сессии браузера.')}),
      hs('div',{'aria-label':t('Width','Ширина'),role:'group',className:'flex flex-wrap gap-2 my-3',
        children:widthOptions.map((value,index)=>h('button',{type:'button',className:'rounded border px-3 py-2','aria-pressed':width===value,
          onClick:()=>setWidth(value),children:t(['Phone','Tablet','Desktop'][index],['Телефон','Планшет','Компьютер'][index])+' '+value},value))}),
      h('div',{style:{overflow:'auto',background:'#101e61'},children:h('iframe',{title:t('Template demo','Демо шаблона'),
        src:'./forgefield/'+(lang==='ru'?'ru/':'')+(slug?slug+'/':''),onLoad:event=>keepFrameOutOfHistory(event.currentTarget),style:{display:'block',width,height:'65vh',border:0,margin:'auto'}})}),
      hs('div',{className:'flex flex-wrap justify-end gap-2 mt-3',children:[
        h('button',{type:'button',className:'rounded border px-3 py-2',onClick:onClose,children:t('Close','Закрыть')}),
        h('button',{type:'button',className:'rounded bg-blue-700 text-white px-3 py-2',onClick:onUse,children:t('Use template','Использовать шаблон')}),
      ]}),
    ]});
}
