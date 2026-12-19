import {blueprint} from './blueprint.js';
import {translations} from './translations.js';

const names = {
  header:['Header','Шапка'],hero:['First screen','Первый экран'],quick:['Quick booking','Быстрая бронь'],
  catch:['Catch board','Доска улова'],menu:['Menu','Меню'],chef:['Chef','Шеф'],interior:['Dining room','Интерьер'],
  events:['Events','События'],reviews:['Reviews','Отзывы'],gift:['Gift card','Сертификат'],contacts:['Contacts','Контакты'],
  faq:['FAQ','Частые вопросы'],footer:['Footer','Футер'],dock:['Mobile dock','Мобильная панель'],booking:['Booking window','Окно брони']
};
const dishes = [
 ['Gillardeau oysters','Shallot mignonette, lemon and sourdough rye bread'],['Scallop crudo','Yuzu, olive oil, dill and salted gooseberries'],
 ['Tuna tartare','Smoked egg yolk, tapioca and nori crisps'],['Smelt ceviche','Neva smelt, lime, sweetcorn and coriander'],
 ['Finnish salmon soup','Salmon, cream, roast potatoes and dill oil'],['Crab pasta','Handmade tagliatelle, bisque and lemon zest'],
 ['Mussels in cider','Garlic, fennel, butter and grilled bread'],['Whole sea bass','Birch charcoal, roasted leek and beurre blanc'],
 ['Kamchatka crab','Grilled crab legs and seaweed butter'],['Octopus','Smoked paprika, roasted pepper and aioli'],
 ['Sea buckthorn and white chocolate','Mousse, sorbet and crisp meringue'],['Salted caramel and rye','Rye crumb ice cream and sea salt']
];
const escJson=value=>JSON.stringify(value).replace(/</g,'\\u003c');
const english=s=>translations[s] || s;
const fieldLabel=(ru)=>({ru:ru.slice(0,65),en:english(ru).slice(0,65)});
function findNode(node, id) {
  if (!node || typeof node !== 'object') return;
  if (node.a?.id === id) return node;
  for (const child of node.c || []) { const found=findNode(child,id); if(found)return found; }
}
// Newsletter: sent to /admin on an exported site, the studio preview keeps its demo answer.
const SUBSCRIBE="\ndocument.querySelector('[data-priboy-subscribe]')?.addEventListener('submit',e=>{e.preventDefault();const form=e.target,button=form.querySelector('button'),en=document.documentElement.lang==='en';"+
 "if(form.dataset.lead&&typeof window.siteLead==='function'){if(button.disabled)return;button.disabled=true;window.siteLead(form,{email:form.querySelector('input[type=email]').value.trim()})"+
 ".then(()=>{button.textContent=en?'Subscribed':'Вы подписаны';form.reset()},()=>{button.textContent=en?'Not sent, try again':'Не отправлено, повторите'}).then(()=>{button.disabled=false});return}"+
 "button.textContent=en?'Demo: email not sent':'Демо: email не отправлен'});";
const validLink=s=>typeof s==='string' && /^(?:#|\/(?!\/)|https?:\/\/|tel:|mailto:)/i.test(s) ? s : undefined;
export function installFull(core, photos, fonts = () => ''){
  const id='priboy-restaurant', registry=core.S.features;
  const withClient=script=>core.lead?core.lead.withClient(script):script;
  const buildSection={}, renderBlock={};
  for(const [block,tree] of Object.entries(blueprint.blocks)){
    const variant='priboy-'+block, fields=[], initial={};
    function field(kind,ru,initialise){
      const key=block+'_'+fields.length;
      fields.push({key,kind,label:fieldLabel(ru),variants:[variant]});
      initial[key]=initialise;return key;
    }
    function compile(node){
      if(typeof node==='string'){
        const ru=node.trim(),key=field(ru.length>70?'textarea':'text',ru,L=>L(english(ru),ru));
        const text=(s,ctx)=>node.replace(ru,()=>ctx.str(s.props[key]));
        text.fieldKey=key;
        return text;
      }
      const a=node.attrs, kids=node.children.map(compile);
      const img=node.tag==='img' && field('image',a.alt,L=>({src:'/assets/img/priboy-'+a.src.split('/').pop(),alt:L(english(a.alt),a.alt)}));
      const link=node.tag==='a' && field('link',(node.children.find(v=>typeof v==='string')||'URL').trim()+' · URL',L=>({href:a.href,label:L('Link','Ссылка')}));
      const leadId=node.tag==='form'?(a.id==='bookForm'?'booking':a.class==='subscribe'?'subscribe':null):null;
      return (s,ctx)=>{
        const attrs={...a};
        if(img){const media=s.props[img];attrs.src=media?.src?ctx.asset(media.src):undefined;attrs.alt=ctx.str(media?.alt);Object.assign(attrs,ctx.field(s,img));}
        if(link)attrs.href=validLink(s.props[link]?.href);
        if(node.tag==='form' && a.class==='subscribe')attrs['data-priboy-subscribe']='';
        // Lead contract v1: booking and newsletter forms reach /admin on an exported site (ctx.lead is null in the preview).
        const lead=leadId&&ctx.lead?ctx.lead(leadId):null;
        if(lead)Object.assign(attrs,lead.attrs);
        if(kids.length===1 && kids[0].fieldKey) Object.assign(attrs,ctx.field(s,kids[0].fieldKey));
        return core.bX(node.tag,attrs,...(lead?lead.hidden:[]),...kids.map(fn=>kids.length>1 && fn.fieldKey && ctx.editable ? core.bX('span',ctx.field(s,fn.fieldKey),fn(s,ctx)) : fn(s,ctx)));
      };
    }
    const draw=compile(tree);
    if(block==='menu'){
      let idx=0;
      for(const [group,items] of Object.entries(blueprint.menu)){
        fields.push({key:group,kind:'list',label:fieldLabel(({raw:'Сырое',hot:'Горячее',grill:'Угли',sweet:'Десерты'})[group]),variants:[variant],maxItems:60,item:[
          {key:'name',kind:'text',label:fieldLabel('Название')},{key:'description',kind:'textarea',label:fieldLabel('Описание')},{key:'price',kind:'text',label:fieldLabel('Цена')},
          ...[['gf','Без глютена'],['nd','Без лактозы'],['light','До 400 ккал'],['signature','Хит шефа']].map(([key,label])=>({key,kind:'boolean',label:fieldLabel(label)}))
        ]});
        const pairs=items.map(()=>dishes[idx++]);
        initial[group]=L=>items.map((d,i)=>({name:L(pairs[i][0],d.n),description:L(pairs[i][1],d.d),price:L(english(d.p),d.p),gf:d.t.includes('gf'),nd:d.t.includes('nd'),light:d.t.includes('light'),signature:!!d.s}));
      }
    }
    if(!registry.variants.includes(variant)){registry.variants.push(variant);registry.fields.push(...fields);}
    buildSection[block]=L=>['features',{variant,props:{heading:L(...names[block]),...Object.fromEntries(Object.entries(initial).map(([key,fn])=>[key,fn(L)]))}}];
    renderBlock[variant]=(s,ctx)=>{
      const out=draw(s,ctx);if(ctx.editable)out.a['data-wb-section']=s.id;
      if(block==='menu'){
        const menu=Object.fromEntries(Object.keys(blueprint.menu).map(g=>[g,(s.props[g]||[]).map(d=>({n:ctx.str(d.name),d:ctx.str(d.description),p:ctx.str(d.price),t:['gf','nd','light'].filter(k=>d[k]),s:d.signature}))]));
        const previewList=findNode(out,'menuList');
        if(previewList)previewList.c=menu.raw.map(d=>core.bX('article',{class:'dish'},core.bX('h3',null,d.n),core.bX('span',{class:'dish-price'},d.p),core.bX('p',null,d.d)));
        out.c.push(core.bX('script',{type:'application/json','data-priboy-menu':''},{raw:escJson(menu)}));
      }
      if(block==='header')return [core.bX('style',null,{raw:fonts()+'\n'+blueprint.css+'\n.reveal{opacity:1;transform:none}#main{display:block}'}),out];
      if(block==='booking')return [out,core.bX('script',null,{raw:withClient(blueprint.script+SUBSCRIBE)} )];
      return out;
    };
  }
  const fallback=core.bn.features;
  core.bn.features=(s,ctx)=>(renderBlock[s.variant] || fallback)(s,ctx);
  const name={ru:'Прибой — ресторан',en:'Priboy — Restaurant'},description={ru:'Ресторан на Мойке: улов дня, кухня на углях, события и бронь стола.',en:'A seafood restaurant on the Moika with a daily catch board, charcoal grill, events and table booking.'};
  const template={id,category:'horeca',lead:{formId:'booking'},name,description,build(settings){
    const site=core.bL(L=>({id,name:'Прибой · Priboy',preset:'paper',orgType:'Restaurant',org:{email:'',phone:'+78120000000'},noHeader:true,nav:[],
      // Lead contract v1: table booking (booking window) and the events newsletter (footer).
      forms:[
        {id:'booking',submitLabel:L('Confirm booking','Подтвердить бронь'),successMessage:L('Booking request received. We will call you to confirm your table.','Заявка на бронь принята. Мы перезвоним, чтобы подтвердить стол.'),fields:[
          {name:'name',type:'text',label:L('Name','Имя'),required:true,maxLength:100},{name:'phone',type:'tel',label:L('Phone','Телефон'),required:true,maxLength:40},
          {name:'date',type:'date',label:L('Date','Дата'),required:true},{name:'time',type:'text',label:L('Time','Время'),required:true,maxLength:5},
          {name:'guests',type:'text',label:L('Guests','Гостей'),required:true,maxLength:2},{name:'note',type:'textarea',label:L('Requests','Пожелания'),maxLength:1000}]},
        {id:'subscribe',submitLabel:L('Subscribe','Подписаться'),successMessage:L('Subscribed.','Вы подписаны.'),fields:[{name:'email',type:'email',label:L('Email','Email'),required:true,maxLength:160}]},
      ],pages:[{slug:'',title:[name.en,name.ru],description:[description.en,description.ru],sections:Object.values(buildSection).map(fn=>fn(L))}]}),settings);
    site.layout.footer=null;
    for(const [file,data] of Object.entries(photos))site.assets.push({path:'/assets/img/priboy-'+file+'.webp',mime:'image/webp',data:data.split(',').pop()});
    return core.bJ(site);
  }};
  for(const list of new Set([core.b5,core.bx].filter(Boolean))){const i=list.findIndex(t=>t.id===id); if(i<0)list.unshift(template);else list.splice(i,1,template);}
}
