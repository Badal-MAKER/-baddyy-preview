'use strict';
const {$,element,button,label,escapeJSON}=(()=>{
 const $=id=>document.getElementById(id);
 function element(tag,text='',attrs={}){
  const el=document.createElement(tag);el.textContent=text;
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));
  return el;
 }
 function button(text,fn,kind=''){
  const el=element('button',text,{type:'button',class:kind});el.addEventListener('click',fn);return el;
 }
 function label(name,control){const el=element('label',name,{class:'field'});el.append(control);return el}
 const escapeJSON=value=>JSON.stringify(value).replace(/</g,'\\u003c');
 return {$,element,button,label,escapeJSON};
})();
const data=id=>JSON.parse($(id)?.textContent||'null');
const legacyBundle = data('catalogue-data');
const chunked = Array.isArray(legacyBundle);
const entries = chunked ? legacyBundle : legacyBundle.entries;
const indexes = new Map(entries.map((entry,index)=>[entry.id,index]));
const readEntry = entry => chunked ? data('catalogue-entry-'+indexes.get(entry.id)) : entry;
const readPart = (key,index) => chunked ? data('catalogue-'+key+'-'+index) : legacyBundle[key][index];
const bundle = {entries};
const table=new Map(bundle.entries.map(template=>[template.id,template]));
const categoryNames={b2b:['B2B','B2B'],saas:['SaaS / IT','SaaS / IT'],ecommerce:['Интернет-магазин','E-commerce'],realestate:['Недвижимость','Real estate'],agency:['Агентство / услуги','Agency / services'],horeca:['HoReCa','HoReCa'],medical:['Медицина','Medical'],landing:['Лендинг','Landing page'],education:['Образование','Education'],media:['Медиа / база знаний','Media / knowledge base'],events:['Мероприятия','Events'],portfolio:['Портфолио','Portfolio'],linkinbio:['Мультиссылка','Link in bio']};
const featured=['orbit-pulse-explorer','pop-arcade-studio','vortex-labs','phase-shift','lime-current'];
const keys={lang:'baddyy-offline-language-v1',project:id=>'baddyy-offline-project-v1:'+id};
const transferRevision=data('catalogue-revision');
const portableCopiesKey='baddyy-offline-portable-copies-v1';
const limits={fields:25000,string:12000};
const app=$('app'),modal=$('info');
let lang=getStored(keys.lang)==='en'?'en':'ru';
let view='home',filter='',query='',pageNo=0,pending=null,projectState=null,active=null;
let workTab='canvas',currentPage=0,currentRoute='',editor=null,renderToken=0,previewTimer=0,saveTimer=0,pendingSave=null;
let memory=new Map();
const saveResults=new WeakMap();
const imageReads=new WeakMap();
const t=(ru,en)=>lang==='ru'?ru:en;
const name=template=>template.name?.[lang]||template.name?.ru||template.id;
const category=id=>categoryNames[id]?.[lang==='ru'?0:1]||id;
const orbitId='orbit-pulse-explorer';
const interactiveIds=/^(flagship-|commerce-|agency-|property-|medical-|currents-|vesper-|orbit-|pop-|phase-|lime-|vortex-|alloy|aether)/;
function getStored(key){try{return JSON.parse(window.localStorage.getItem(key))}catch{return null}}
function putStored(key,value){try{window.localStorage.setItem(key,JSON.stringify(value));return true}catch{return false}}
function clone(x){return JSON.parse(JSON.stringify(x))}
function object(value){return Boolean(value)&&typeof value==='object'&&!Array.isArray(value)}
function clean(value,max=limits.string){return typeof value==='string'?value.slice(0,max):''}
function validColor(value){return /^#[a-f0-9]{6}$/i.test(value||'')}
function queryNormalize(value){return String(value).normalize('NFKC').toLowerCase().replaceAll('ё','е').trim()}
function block(tag,cls,text=''){return element(tag,text,{class:cls})}
function dialog(title,copy){
 $('info-title').textContent=title;$('info-copy').textContent=copy;
 if(!modal.open)modal.showModal();
}
$('info-close').onclick=()=>modal.close();
$('home').onclick=()=>go('home');
$('catalog').onclick=()=>go('catalogue');
$('plans').onclick=()=>dialog(t('Тарифы','Plans'),t('В автономной версии доступны редактирование и локальный экспорт HTML. Управление тарифом находится в основном Baddyy.','This offline edition includes editing and local HTML export. Manage plans in the main Baddyy application.'));
$('language').onclick=()=>{lang=t('en','ru');putStored(keys.lang,lang);render()};
function flush(){
 if(!pendingSave)return true;
 clearTimeout(saveTimer);saveTimer=0;
 const item=pendingSave;pendingSave=null;
 const saved=putStored(keys.project(item.copyId||item.templateId),item);
 saveResults.set(item,saved);
 return saved;
}
function persist(immediate=false){
 if(!projectState)return;
 memory.set(projectState.copyId||projectState.templateId,projectState);
 pendingSave=projectState;clearTimeout(saveTimer);
 if(immediate)return flush();
 saveTimer=setTimeout(()=>note(saveMessage(flush())),230);
}
window.addEventListener('pagehide',flush);
function saveMessage(saved){
 return saved?t('Сохранено на устройстве','Saved on this device'):t('Сохранено до закрытия вкладки. Хранилище недоступно.','Saved for this tab. Browser storage is unavailable.');
}
function note(message){if(editor?.status?.isConnected)editor.status.textContent=message}
function go(next){
 if(view==='editor')persist(true);
 renderToken++;view=next;render();window.scrollTo(0,0);app.focus({preventScroll:true});
}
function picture(template,cls){
 const thumbnail=readEntry(template)?.thumbnail;
 if(!thumbnail)return null;
 return element('img','',{class:cls,src:thumbnail,alt:'',width:640,height:320,loading:'lazy'});
}
function card(template){
 const item=block('article','card'),img=picture(template,'');
 if(img)item.append(img);
 item.append(block('p','chip',category(template.category)),element('h3',name(template)));
 item.append(element('p',template.description?.[lang]||template.description?.ru||''));
 item.append(block('p','fine',template.pages+' '+t('стр.','pages')));
 item.append(button(t('В редактор','Open editor'),()=>choose(template),'primary'));
 return item;
}
function choose(template){pending=template;go('mode')}
function renderHome(){
 const copies=portableCopies();
 if(copies.length){
  const list=block('div','row');
  for(const entry of copies)list.append(button(entry.name,()=>openPortableCopy(entry.id)));
  app.append(element('h2',t('Импортированные проекты','Imported projects')),list);
 }

 const hero=block('section','hero'),copy=element('div');
 copy.append(element('h1',t('Соберите сайт под свою задачу','Build a site for your project')),block('p','lead',t('Выберите шаблон, настройте содержание и скачайте самостоятельный HTML для своего хостинга.','Choose a template, edit the content and download standalone HTML for your own hosting.')),button(t('Выбрать шаблон','Browse templates'),()=>go('catalogue'),'primary'));
 const img=picture(table.get(orbitId),'hero-img');
 hero.append(copy);if(img)hero.append(img);app.append(hero);
 app.append(block('h2','subhead',t('Избранные шаблоны','Featured templates')));
 const grid=block('div','cards');for(const id of featured)if(table.has(id))grid.append(card(table.get(id)));app.append(grid);
}
function renderCatalogue(){
 app.append(block('h1','subhead',t('Каталог шаблонов','Template catalogue')));
 const tools=block('div','tools'),input=element('input','',{type:'search',maxlength:160,placeholder:t('Название, ниша или задача','Name, category or purpose')});
 input.value=query;
 const select=element('select');select.add(new Option(t('Все категории','All categories'),''));
 for(const id of new Set(bundle.entries.map(item=>item.category)))select.add(new Option(category(id),id));
 select.value=filter;
 tools.append(label(t('Поиск','Search'),input),label(t('Категория','Category'),select));
 const output=block('p','status');output.setAttribute('role','status');
 const results=block('div','cards'),pager=block('div','row pagination');
 app.append(tools,output,results,pager);
 function fill(){
  const words=queryNormalize(query).split(/\s+/).filter(Boolean);
  const list=bundle.entries.filter(x=>(!filter||x.category===filter)&&words.every(w=>queryNormalize([x.id,category(x.category),...Object.values(x.name||{}),...Object.values(x.description||{})].join(' ')).includes(w)));
  const size=9,max=Math.max(0,Math.ceil(list.length/size)-1);pageNo=Math.min(pageNo,max);
  results.replaceChildren();pager.replaceChildren();
  output.textContent=list.length?t('Найдено: ','Found: ')+list.length:t('Ничего не найдено. Измените поиск или категорию.','No results. Change your search or category.');
  for(const template of list.slice(pageNo*size,pageNo*size+size))results.append(card(template));
  if(max){
   const previous=button(t('Назад','Back'),()=>{pageNo--;fill();output.scrollIntoView({block:'nearest'})});
   const next=button(t('Дальше','Next'),()=>{pageNo++;fill();output.scrollIntoView({block:'nearest'})});
   previous.disabled=!pageNo;next.disabled=pageNo>=max;pager.append(previous,element('span',String(pageNo+1)+' / '+String(max+1)),next);
  }
 }
 input.oninput=()=>{query=input.value;pageNo=0;fill()};
 select.onchange=()=>{filter=select.value;pageNo=0;fill()};
 fill();
}
function renderMode(){
 app.append(button(t('← В каталог','← Catalogue'),()=>go('catalogue')),block('h1','subhead title',t('Выбор режима работы','Choose an editing mode')),block('p','lead',name(pending)));
 const modes=block('div','modes'),orbit=pending.id===orbitId;
 const ordinary=t('Заголовки, тексты, изображения, карточки, контакты, цвета и кнопки','Headings, text, images, cards, contacts, colors and buttons');
 const specialist=orbit?t('Бренд, палитра, узлы (lat, lon, описание, аудио), кнопка и заметка паспорта','Name, palette, nodes (lat, lon, description, audio), passport label and note')
  :interactiveIds.test(pending.id)?t('Текст и оформление вокруг интерактивной сцены','Content and styling around the interactive scene'):ordinary;
 for(const mode of ['simple','pro']){
  const pro=mode==='pro',box=block('section','mode-card');
  box.append(block('p','chip',pro?t('Структура, стили и блоки','Structure, styles and sections'):t('Только данные и настройки','Content and settings')),
   element('h2',pro?t('Гибкая настройка','Flexible editing'):t('Простой старт','Simple start')));
  const list=element('ul');list.append(element('li',specialist));
  if(pro)list.append(element('li',t('Порядок и видимость секций, скрытие на мобильном, шрифтовые пары и отступы','Section order, visibility, mobile hiding, font pairs and spacing')));
  box.append(list,button(pro?t('Выбрать Гибкую настройку','Choose Flexible editing'):t('Выбрать Простой старт','Choose Simple start'),()=>openEditor(pending,mode),pro?'secondary':'primary'));modes.append(box);
 }
 app.append(modes,block('p','muted',t('Позже режим можно изменить','You can switch modes later')));
}
function render(){
 document.documentElement.lang=lang;$('catalog').textContent=t('В каталог','Catalogue');$('plans').textContent=t('Тарифы','Plans');$('language').textContent=t('EN','RU');$('language').lang=t('en','ru');
 app.replaceChildren();
 if(view==='home')renderHome();
 else if(view==='catalogue')renderCatalogue();
 else if(view==='mode')renderMode();
 else if(view==='editor')renderEditor();
}
async function expand(template){
 if(typeof DecompressionStream!=='function')throw Error(t('Этот браузер не поддерживает распаковку каталога. Откройте файл в актуальной версии Safari, Firefox или Chromium.','This browser cannot unpack the catalogue. Open the file in an up-to-date version of Safari, Firefox or Chromium.'));
 const bytes=Uint8Array.from(atob(readEntry(template).packed),char=>char.charCodeAt(0));
 const pages=JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());
 for(const item of pages)item.html=item.html.replace(/<!--baddyy-block-(\d+)-->/g,(_,index)=>readPart('blocks',Number(index))||'');
 return pages;
}
const parser=new DOMParser();
const fieldTags='h1,h2,h3,h4,p,a,button,li,figcaption,summary,dt,dd,img';
function rootSection(doc){
 const main=doc.querySelector('main');
 return main&&main.children.length?main:doc.body;
}
function readPage(page){
 const doc=parser.parseFromString(page.html,'text/html');
 const root=rootSection(doc);
 const container=root.children.length===1&&root.firstElementChild?.tagName==='DIV'&&root.firstElementChild.querySelector(':scope > section')?root.firstElementChild:root;
 const sections=[...container.children].filter(x=>!/^(SCRIPT|STYLE|TEMPLATE|NOSCRIPT)$/.test(x.tagName));
 const lock=el=>el.matches('.orbit-pulse,.pop-arcade,.vortex-store,[data-ready]')||!!el.querySelector('canvas,.orbit-pulse,.pop-arcade,.vortex-store');
 const fields=[];
 for(const el of doc.querySelectorAll(fieldTags)){
  if(el.closest('script,style,template,.orbit-pulse,.pop-arcade,dialog'))continue;
  if(el.tagName==='IMG'){fields.push({el,kind:'image',value:el.getAttribute('src')||'',alt:el.getAttribute('alt')||'',label:t('Изображение','Image')});continue}
  const nodes=[...el.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());
  for(const node of nodes){
   const value=node.nodeValue;
   fields.push({el,node,kind:'text',value,label:el.tagName+(el.closest('header')?' · '+t('шапка','header'):''),link:el.tagName==='A'?el.getAttribute('href'):null});
  }
 }
 const rank=field=>field.el.matches('h1,h2,h3,h4')?0:field.el.closest('header,footer')?2:1;
 fields.sort((a,b)=>rank(a)-rank(b));
 const modules=[...doc.querySelectorAll('script[type="application/json"]')].flatMap((el,index)=>{
  const attribute=[...el.attributes].find(attr=>attr.name.startsWith('data-'));
  if(!attribute)return [];
  try{
   const value=JSON.parse(el.textContent);
   return value&&typeof value==='object'?[{el,index,name:attribute.name,value}]:[];
  }catch{return []}
 });
 return {doc,container,sections,fields,modules,lock};
}
const defaultsPalette={bgDeep:'#0b101b',surface:'#111827',emerald:'#00e676',cobalt:'#2979ff',amber:'#ffab00',textMain:'#f8fafc'};
const nodeFields=['id','name','lat','lon','category','description','audioUrl'];
function parseOrbit(doc){
 const element=doc.querySelector('.orbit-pulse');
 if(!element)return null;
 try{const parsed=JSON.parse(element.dataset.config);return object(parsed)?parsed:{}}
 catch{return {}}
}
function normalizedNodes(value){
 if(!Array.isArray(value))return [];
 const seen=new Set(),nodes=[];
 for(const entry of value.slice(0,500)){
  if(!object(entry))continue;
  const id=clean(entry.id,32).trim(),name=clean(entry.name,100).trim();
  if(entry.lat===null||entry.lon===null||String(entry.lat??'').trim()===''||String(entry.lon??'').trim()==='')continue;
  const lat=Number(entry.lat),lon=Number(entry.lon);
  if(!/^[a-z0-9_-]+$/i.test(id)||!name||seen.has(id)||!Number.isFinite(lat)||!Number.isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)continue;
  seen.add(id);
  nodes.push({id,name,lat,lon,category:clean(entry.category,40)||'Community',description:clean(entry.description,1200),audioUrl:safeHttps(entry.audioUrl)});
 }
 return nodes;
}
function safeHttps(value){try{const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:''}catch{return ''}}
function newProject(id,mode,restored){
 const raw=object(restored)&&restored.templateId===id?restored:{};
 return {templateId:id,mode:mode==='pro'?'pro':'simple',contentData:object(raw.contentData)?raw.contentData:{},
  layoutOverrides:object(raw.layoutOverrides)?raw.layoutOverrides:{}};
}
function adapter(template,pages){
 const isOrbit=template.id===orbitId;
 const pageInfo=pages.map(page=>({id:page.id,slug:page.slug,title:page.title,model:readPage(page)}));
 const defaults=isOrbit?parseOrbit(pageInfo[0].model.doc):null;
 return {template,pages,pageInfo,defaults,isOrbit,
  prepare(index,state,channel){return preparePage(pages[index],index,state,this,channel)}
 };
}
async function openEditor(template,mode){
 const token=++renderToken;
 app.replaceChildren(block('p','status',t('Открываем шаблон…','Opening template…')));
 try{
  const pages=await expand(template);if(token!==renderToken||view!=='mode')return;
  active=adapter(template,pages);
  projectState=newProject(template.id,mode,memory.get(template.id)||getStored(keys.project(template.id)));
  workTab='canvas';currentPage=0;currentRoute='';persist(true);go('editor');
 }catch(error){if(token===renderToken){renderMode();dialog(t('Шаблон не открыт','Template unavailable'),error.message)}}
}
function portableCopies(){
 const entries=getStored(portableCopiesKey);
 return Array.isArray(entries)?entries.filter(entry=>typeof entry?.id==='string'&&typeof entry.name==='string'):[];
}
function portablePage(content){
 const doc=document.implementation.createHTMLDocument(content.name);
 doc.documentElement.lang=content.language;
 const main=doc.createElement('main');
 for(const block of content.blocks){
  const section=doc.createElement('section');
  section.className='portable-block';
  section.dataset.kind=block.kind;
  section.append(element('h2',block.title),element('p',block.body));
  main.append(section);
 }
 doc.body.append(main);
 return {id:'portable-home',slug:'',title:{en:content.name,ru:content.name},html:'<!doctype html>'+doc.documentElement.outerHTML};
}
async function constructPortableCopy(state){
 if(state.templateId==='portable-copy'){
  const content=globalThis.BaddyyTransfer.parse(state.transfer).content;
  const template={id:'portable-copy', name:{en:content.name,ru:content.name}};
  return adapter(template,[portablePage(content)]);
 }
 const template=table.get(state.templateId);
 if(!template)throw new Error(t('Шаблон отсутствует в каталоге','Template is unavailable in this catalogue'));
 if(state.catalogueRevision&&state.catalogueRevision!==transferRevision){
  throw new Error(t('Версия каталога отличается. Откройте файл исходной версии Baddyy.','Catalogue revision differs. Open this transfer in the original Baddyy build.'));
 }
 return adapter(template,await expand(template));
}
function showPortableCopy(state,source){
 if(view==='editor')persist(true);
 active=source;
 projectState=state;
 currentPage=0;currentRoute='';workTab='canvas';
 view='editor';renderToken++;render();
}
async function openPortableCopy(id){
 try{
  const state=memory.get(id)||getStored(keys.project(id));
  if(!state)throw new Error(t('Копия недоступна','Copy is unavailable'));
  showPortableCopy(state,await constructPortableCopy(state));
 }catch(error){dialog(t('Проект не открыт','Project unavailable'),error.message)}
}
function offlineContent(){
 const doc=parser.parseFromString(active.prepare(0,projectState,null),'text/html');
 const blocks=[...rootSection(doc).querySelectorAll(':scope > section')].slice(0,200).map(section=>({
  title:section.querySelector('h1,h2,h3')?.textContent||'',
  body:section.querySelector('p')?.textContent||'',
  kind:section.dataset.kind||'feat'
 }));
 return {name:name(active.template),color:dataAt(0).colors?.primary||projectState.transfer?.content.color,language:doc.documentElement.lang||lang,blocks};
}
function imageReadPending(){
 if(!imageReads.get(projectState)?.size)return false;
 note(t('Дождитесь загрузки изображения и повторите экспорт.','Wait for the image to finish loading and retry export.'));
 return true;
}
async function exportOfflineTransfer(){
 if(imageReadPending())return;
 try{
  const {copyId,transfer,catalogueRevision,...native}=projectState;
  const api=globalThis.BaddyyTransfer;
  await api.download(api.pack('offline',native,offlineContent(),transfer,catalogueRevision||transferRevision));
 }catch(error){note(error.message)}
}
$('transfer-in').onclick=()=>$('transfer-file').click();
$('transfer-file').onchange=async event=>{
 const file=event.target.files[0];
 event.target.value='';
 if(!file)return;
 try{
  const api=globalThis.BaddyyTransfer;
  const raw=await api.load(file);
  const transfer=raw?.format===api.format ? api.parse(raw) :
   api.pack('offline',raw,{name:raw?.templateId,language:lang,blocks:[]},null,transferRevision);
  const archived=transfer.snapshots.offline;
  const compatible=archived&&api.sameContent(archived.projection,transfer.content);
  const base=compatible ? archived.data : {templateId:'portable-copy',mode:'simple',contentData:{0:{colors:{primary:transfer.content.color}}},layoutOverrides:{}};
  const copyId='copy-'+Array.from(crypto.getRandomValues(new Uint32Array(4)),n=>n.toString(36)).join('-');
  const state={...base,copyId,transfer,catalogueRevision:compatible ? archived.revision : transferRevision};
  const source=await constructPortableCopy(state);
  if(!putStored(keys.project(copyId),state))throw new Error(t('Копия не поместилась в хранилище','Copy did not fit in browser storage'));
  if(!putStored(portableCopiesKey,[{id:copyId,name:transfer.content.name},...portableCopies()])){
   try{localStorage.removeItem(keys.project(copyId))}catch(error){console.warn(error.message)}
   throw new Error(t('Не удалось записать список копий','Could not update the list of copies'));
  }
  showPortableCopy(state,source);
 }catch(error){dialog(t('Ошибка импорта','Import failed'),error.message)}
};
function dataAt(index){const p=projectState.contentData; if(!object(p[index]))p[index]={};return p[index]}
function layoutAt(index){const p=projectState.layoutOverrides;if(!object(p[index]))p[index]={};return p[index]}
function fieldValues(layout,key){return object(layout[key])?layout[key]:{}}
function orbitData(base,content){
 const override=object(content.orbit)?content.orbit:{};
 const palette={...defaultsPalette};
 for(const key of Object.keys(palette)){
  if(validColor(base?.palette?.[key]))palette[key]=base.palette[key];
  if(validColor(override.palette?.[key]))palette[key]=override.palette[key];
 }
 return {brand:clean(override.brand,90)||clean(base?.brand,90)||'ORBIT PULSE EXPLORER',
  palette,nodes:normalizedNodes(Array.isArray(override.nodes)?override.nodes:base?.nodes),
  cta:{label:clean(override.cta?.label,80)||clean(base?.cta?.label,80)||'Открыть паспорт узла',
   note:typeof override.cta?.note==='string'?clean(override.cta.note,300):clean(base?.cta?.note,300)}};
}
const stock=/^data-asset-ref-(\d+)$/;
function imageURL(value){
 const ref=stock.exec(value);
 if(ref)return readPart('assets',Number(ref[1]))||'';
 return /^data:image\/(?:png|jpeg|webp|gif|avif);base64,[a-z0-9+/=]+$/i.test(value||'')?value:'';
}
function editLink(value,old){
 const valueString=clean(value,1000).trim();
 if(!valueString)return '';
 if(/^(?:#|\/(?!\/)|mailto:|tel:)/i.test(valueString))return valueString;
 return safeHttps(valueString)||old||'';
}
function preparePage(page,index,state,source,channel){
 const model=readPage(page),doc=model.doc;
 const content=object(state.contentData[index])?state.contentData[index]:{};
 const layout=object(state.layoutOverrides[index])?state.layoutOverrides[index]:{};
 const pageFields=fieldValues(content,'fields');
 model.fields.forEach((field,i)=>{
  if(i>=limits.fields)return;
  const override=pageFields[i];
  if(field.kind==='image'){
   const src=imageURL(typeof override?.src==='string'?override.src:field.value);
   if(src)field.el.setAttribute('src',src);
   else if(!field.value.startsWith('data:'))field.el.removeAttribute('src');
   if(typeof override?.alt==='string')field.el.setAttribute('alt',clean(override.alt,300));
  }else{
   if(typeof override?.text==='string')field.node.nodeValue=clean(override.text);
   if(field.link!==null&&typeof override?.href==='string'){
    const href=editLink(override.href,field.link);
    if(href)field.el.setAttribute('href',href);else field.el.removeAttribute('href');
   }
  }
 });
 const settings=fieldValues(layout,'sections');
 const order=ordered(model.sections.length,layout.order);
 model.sections.forEach((el,i)=>{
  const values=settings[i],safe=model.lock(el);
  el.dataset.baddyySection=String(i);
  if(values?.hidden&&!safe)el.hidden=true;
  if(values?.mobile&&!safe)el.dataset.baddyyMobile='hide';
 });
 if(order.some((id,index)=>id!==index)){
  const slots=model.sections.map(el=>{
   const marker=doc.createComment('section slot');
   el.replaceWith(marker);
   return marker;
  });
  slots.forEach((marker,index)=>marker.replaceWith(model.sections[order[index]]));
 }
 const headingFonts={system:'system-ui,sans-serif',editorial:'Georgia,serif',technical:'ui-monospace,monospace'};
 const bodyFonts={system:'system-ui,sans-serif',editorial:'system-ui,sans-serif',technical:'ui-monospace,monospace'};
 const colors=fieldValues(content,'colors'),pair=Object.hasOwn(headingFonts,layout.font)?layout.font:'system';
 const spacing=[0,8,16,24,32].includes(layout.spacing)?layout.spacing:null;
 const style=doc.createElement('style');
 const variables=Object.entries({primary:'--wb-primary',background:'--wb-background',text:'--wb-text'}).map(([key,css])=>validColor(colors[key])?css+':'+colors[key]+';':'').join('');
 style.textContent=
  '@media(max-width:600px){[data-baddyy-mobile="hide"]{display:none!important}}'+
  (variables?':root{'+variables+'}':'')+
  (layout.font?'body{font-family:'+bodyFonts[pair]+'}body :is(h1,h2,h3,h4){font-family:'+headingFonts[pair]+'}':'')+
  (spacing===null?'':'[data-baddyy-section]{margin-block-end:'+spacing+'px}');
 doc.head.append(style);
 if(source.isOrbit){
  const root=doc.querySelector('.orbit-pulse');
  if(root)root.dataset.config=JSON.stringify(orbitData(source.defaults,content));
 }
 for(const module of model.modules){
  const override=content.modules?.[module.index];
  if(override&&typeof override==='object'){
   module.el.textContent=escapeJSON(override);
  }
 }
 const pop=doc.querySelector('.pop-arcade[data-config]');
 if(pop&&object(content.pop))pop.dataset.config=JSON.stringify(content.pop);
 for(const tag of doc.querySelectorAll('script[src],link[href],base,meta[http-equiv="refresh" i],iframe,object,embed'))tag.remove();
 for(const node of doc.querySelectorAll('[srcset]')){
  const src=node.getAttribute('src');
  if(src?.startsWith('data:'))node.removeAttribute('srcset');
 }
 const policy=doc.createElement('meta');policy.httpEquiv='Content-Security-Policy';
 policy.content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob: https:; connect-src 'none'; form-action 'none'; object-src 'none'; base-uri 'none'";
 doc.head.prepend(policy);
 if(channel){
  const bridge=doc.createElement('script');bridge.textContent='('+frameBridge.toString()+')('+escapeJSON(channel)+');';doc.head.append(bridge);
 }
 return '<!doctype html>\n'+doc.documentElement.outerHTML.replace(/data-asset-ref-(\d+)/g,(_,number)=>readPart('assets',Number(number))||'');
}
function ordered(count,raw){
 const seen=new Set();
 for(const i of Array.isArray(raw)?raw:[])if(Number.isInteger(i)&&i>=0&&i<count)seen.add(i);
 for(let i=0;i<count;i++)seen.add(i);
 return [...seen];
}
function frameBridge(token){
 document.addEventListener('click',event=>{
  const link=event.target.closest('a[href]');
  if(!link||event.defaultPrevented||event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
  const href=link.getAttribute('href');
  if(!href||href[0]==='#')return;
  if(/^\/(?!\/)/.test(href)){event.preventDefault();parent.postMessage({token,kind:'navigate',href},'*')}
 });
 window.addEventListener('message',event=>{
  if(event.source!==parent||event.data?.token!==token)return;
  if(event.data.kind==='anchor'){
   try{document.getElementById(decodeURIComponent(event.data.anchor))?.scrollIntoView()}catch{}
   return;
  }
  if(event.data.kind!=='orbit')return;
  window.dispatchEvent(new CustomEvent('baddyy:orbitPulseUpdated',{detail:{patch:event.data.patch}}));
 });
}
function routeIndex(href,pages){
 try{
  const raw=new URL(href,'https://template.invalid');
  if(raw.origin!=='https://template.invalid')return -1;
  const path=raw.pathname.replace(/^\/(?:ru|en)(?=\/|$)/,'').replace(/^\/|\/$/g,'');
  return pages.findIndex(page=>String(page.slug||'').replace(/^\/|\/$/g,'')===path);
 }catch{return -1}
}
function token(){return globalThis.crypto?.randomUUID?.()||String(Date.now())+'-'+String(Math.random()).slice(2)}
function frameDocument(html,route){
 const url=new URL(route||'/', 'https://template.invalid');
 return html.replace('data-demo-search=""','data-demo-search="'+encodeURIComponent(url.search)+'"');
}
function buildFrame(channel){
 const frame=element('iframe','',{title:t('Предпросмотр сайта','Website preview'),sandbox:'allow-scripts allow-popups allow-popups-to-escape-sandbox'});
 frame.srcdoc=frameDocument(active.prepare(currentPage,projectState,channel),currentRoute);
 return frame;
}
window.addEventListener('message',event=>{
 if(view!=='editor'||!editor?.frame||event.source!==editor.frame.contentWindow||event.data?.token!==editor.channel||event.data.kind!=='navigate')return;
 const index=routeIndex(event.data.href,active.pages);
 if(index>=0){currentPage=index;currentRoute=event.data.href;renderEditorScreen()}
});
function sendOrbitPatch(){
 if(!editor?.ready||!editor.frame?.isConnected||!editor.preparedOrbit)return;
 const patch=editor.preparedOrbit;editor.preparedOrbit=null;
 editor.frame.contentWindow.postMessage({token:editor.channel,kind:'orbit',patch},'*');
}
function refreshPreview(){
 if(!editor?.frame?.isConnected)return;
 editor.ready=false;editor.preparedOrbit=null;editor.channel=token();
 editor.frame.srcdoc=frameDocument(active.prepare(currentPage,projectState,editor.channel),currentRoute);
}
function changed(orbit=false){
 persist();
 if(orbit&&editor?.frame?.isConnected){
  editor.preparedOrbit=orbitData(active.defaults,dataAt(currentPage));
  sendOrbitPatch();return;
 }
 clearTimeout(previewTimer);previewTimer=setTimeout(refreshPreview,320);
}
function setMode(mode){
 if(projectState.mode===mode)return;
 projectState.mode=mode;persist(true);render();
}
function renderEditor(){
 const heading=block('div','row editor-head'),copy=element('div');
 copy.append(button(t('← В каталог','← Catalogue'),()=>go('catalogue')),element('h1',name(active.template)));
 const tools=block('div','row');
 for(const [mode,title] of [['simple',t('Новичок','Beginner')],['pro',t('Профи','Pro')]]){
  const control=button(title,()=>setMode(mode));
  control.setAttribute('aria-pressed',String(projectState.mode===mode));tools.append(control);
 }
 tools.append(button(t('Экспорт','Export'),exportProject,'primary'),button(t('Перенос проекта','Export transfer'),exportOfflineTransfer));heading.append(copy,tools);
 const host=block('div','workspace'),tabs=block('nav','bottom');tabs.setAttribute('aria-label',t('Рабочие области','Workspace'));
 const status=block('p','status',saveResults.has(projectState)?saveMessage(saveResults.get(projectState)):'');status.setAttribute('role','status');
 app.append(heading,host,tabs,status);
 editor={host,tabs,status,frame:null,channel:'',ready:false,preparedOrbit:null,fieldChunk:0};
 renderEditorScreen();
}
function renderEditorScreen(){
 if(!editor?.host?.isConnected)return;
 clearTimeout(previewTimer);
 const {host,tabs}=editor;
 host.replaceChildren();tabs.replaceChildren();editor.ready=false;editor.frame=null;editor.preparedOrbit=null;
 const controls=block('div','panel'),preview=block('div','preview');
 const pageList=element('select');
 active.pageInfo.forEach((p,i)=>pageList.add(new Option(p.title?.[lang]||p.title?.ru||p.slug||t('Главная','Home'),i)));
 pageList.value=String(currentPage);
 pageList.onchange=()=>{currentPage=Number(pageList.value);currentRoute='';editor.fieldChunk=0;renderEditorScreen()};
 controls.append(label(t('Страница','Page'),pageList));
 if(workTab==='structure')renderStructure(controls);
 if(workTab==='panels')renderFields(controls);
 for(const [id,title] of [['structure',t('Структура','Structure')],['canvas',t('Холст','Canvas')],['panels',t('Панели','Panels')]]){
  const control=button(title,()=>{workTab=id;renderEditorScreen()});
  control.setAttribute('aria-pressed',String(workTab===id));tabs.append(control);
 }
 editor.channel=token();const frame=buildFrame(editor.channel);
 editor.frame=frame;frame.onload=()=>{if(editor.frame===frame){editor.ready=true;sendOrbitPatch()}};
 preview.append(frame);host.append(controls,preview);
 if(workTab==='canvas'){host.className='workspace';controls.hidden=active.pageInfo.length===1}
 else host.className='workspace with-panel';
}
function checkOption(title,value,disabled,handler){
 const input=element('input','',{type:'checkbox'});input.checked=Boolean(value);input.disabled=disabled;
 input.onchange=()=>handler(input.checked);
 const wrapper=block('label','row');wrapper.append(input,element('span',title));return wrapper;
}
function renderStructure(host){
 const info=active.pageInfo[currentPage],model=info.model,layout=layoutAt(currentPage),pro=projectState.mode==='pro';
 const order=ordered(model.sections.length,layout.order);
 host.append(element('h2',t('Структура','Structure')));
 if(!pro)host.append(block('p','fine',t('Переключись в «Профи», чтобы изменить структуру.','Switch to Pro to change the structure.')));
 const settings=fieldValues(layout,'sections');
 order.forEach((id,pos)=>{
  const sec=model.sections[id],locked=model.lock(sec),entry=block('div','entry'),moves=block('div','row');
  const title=(sec.querySelector('h1,h2,h3')?.textContent||sec.tagName).trim().slice(0,90);
  entry.append(element('h3',String(pos+1)+'. '+title));
  if(locked)entry.append(block('p','fine',t('Интерактивная секция. Внутренние элементы защищены.','Interactive section. Internal elements are protected.')));
  for(const [dir,glyph,description] of [[-1,'↑',t('Выше','Move up')],[1,'↓',t('Ниже','Move down')]]){
   const b=button(glyph,()=>{
    const target=pos+dir;[order[pos],order[target]]=[order[target],order[pos]];
    layout.order=order;persist();renderEditorScreen();
   });
   b.setAttribute('aria-label',description+': '+title);
   b.disabled=!pro||pos+dir<0||pos+dir>=order.length;moves.append(b);
  }
  entry.append(moves);
  for(const [key,title] of [['hidden',t('Скрыть секцию','Hide section')],['mobile',t('Скрыть на телефоне','Hide on mobile')]]){
   entry.append(checkOption(title,settings[id]?.[key],!pro||locked,value=>{
    settings[id]={...settings[id],[key]:value};layout.sections=settings;changed();
   }));
  }
  host.append(entry);
 });
 if(pro){
  const font=element('select');
  for(const [id,title] of [['',t('Как в шаблоне','Template default')],['system',t('Системные','System')],['editorial',t('Редакционные','Editorial')],['technical',t('Моноширинные','Monospace')]])font.add(new Option(title,id));
  font.value=layout.font||'';font.onchange=()=>{layout.font=font.value;changed()};
  const spacing=element('select');spacing.add(new Option(t('Как в шаблоне','Template default'),''));
  for(const size of [0,8,16,24,32])spacing.add(new Option(size+' px',size));
  spacing.value=String(layout.spacing??'');spacing.onchange=()=>{layout.spacing=spacing.value===''?null:Number(spacing.value);changed()};
  host.append(label(t('Шрифтовая пара','Font pair'),font),label(t('Отступ между секциями','Section spacing'),spacing));
 }
}
function textControl(value,handler,multiline=false,max=limits.string){
 const input=element(multiline?'textarea':'input','',{maxlength:max});
 input.value=value??'';input.oninput=()=>handler(clean(input.value,max));return input;
}
function colorControl(name,value,handler){
 const control=element('input','',{type:'color'});control.value=validColor(value)?value:'#000000';
 control.oninput=()=>handler(control.value);return label(name,control);
}
function renderOrbitFields(host){
 const content=dataAt(currentPage);
 const saved=object(content.orbit)?content.orbit:{};
 const cfg=orbitData(active.defaults,content);
 if(Array.isArray(saved.nodes)){
  cfg.nodes=saved.nodes.slice(0,500).filter(object).map(node=>Object.fromEntries(nodeFields.map(key=>[key,
   typeof node[key]==='number'&&Number.isFinite(node[key])?node[key]:clean(node[key])])));
 }
 content.orbit=cfg;
 host.append(element('h2',t('Бренд и узлы','Brand and nodes')));
 const palette=block('div','field-grid');
 palette.append(label(t('Название бренда','Brand name'),textControl(cfg.brand,value=>{cfg.brand=value;changed(true)},false,90)));
 for(const [key,caption] of Object.entries({bgDeep:t('Фон','Background'),surface:t('Панель','Surface'),emerald:t('Узлы','Nodes'),cobalt:t('Кобальт','Cobalt'),amber:t('Активный узел','Active node'),textMain:t('Текст','Text')})){
  palette.append(colorControl(caption,cfg.palette[key],value=>{cfg.palette[key]=value;changed(true)}));
 }
 host.append(palette,label(t('Кнопка паспорта','Passport button'),textControl(cfg.cta.label,v=>{cfg.cta.label=v;changed(true)},false,80)),
  label(t('Заметка в паспорте','Passport note'),textControl(cfg.cta.note,v=>{cfg.cta.note=v;changed(true)},true,300)));
 host.append(block('p','fine',t('Узлам нужны уникальный ID и координаты. Пустой HTTPS-адрес включает синтез сигнала.','Nodes need unique IDs and valid coordinates. An empty HTTPS address uses a synthesized signal.')));
 cfg.nodes.forEach((node,i)=>{
  const entry=block('details','entry'),caption=element('summary',node.name||node.id||t('Новый узел','New node'));
  const grid=block('div','field-grid');
  const captions={id:'ID',name:t('Название','Name'),lat:'lat',lon:'lon',category:t('Категория','Category'),description:t('Описание','Description'),audioUrl:t('HTTPS-аудио','HTTPS audio')};
  for(const key of nodeFields){
   const control=textControl(String(node[key]??''),v=>{node[key]=v;if(key==='name')caption.textContent=v||node.id;changed(true)},key==='description',
    {id:32,name:100,lat:16,lon:16,category:40,description:1200,audioUrl:2000}[key]);
   if(key==='lat'||key==='lon')control.setAttribute('inputmode','decimal');
   grid.append(label(captions[key],control));
  }
  grid.append(button(t('Удалить узел','Remove node'),()=>{cfg.nodes.splice(i,1);persist();renderEditorScreen()}));
  entry.append(caption,grid);host.append(entry);
 });
 const add=button(t('Добавить узел','Add node'),()=>{
  const ids=new Set(cfg.nodes.map(n=>n.id));let i=1;while(ids.has('NODE-'+i))i++;
  cfg.nodes.push({id:'NODE-'+i,name:t('Новый узел','New node'),lat:0,lon:0,category:'Community',description:'',audioUrl:''});
  persist();renderEditorScreen();
 },'secondary');
 add.disabled=cfg.nodes.length>=500;host.append(add);
}
function renderPopFields(host,scene){
 const content=dataAt(currentPage);
 if(!object(content.pop)){
  try{content.pop=JSON.parse(scene.dataset.config)}catch{content.pop={}}
 }
 host.append(element('h2',t('Контент интерактивной сцены','Interactive scene content')));
 const captions={tagline:'Подзаголовок',colors:'Палитра',chapterTitles:'Заголовки глав',characters:'Персонажи',chapters:'Реплики',game:'Игра',seconds:'Время в секундах',goal:'Цель',count:'Количество капсул',speed:'Скорость',releases:'Кейсы',cta:'Бриф',label:'Подпись',title:'Заголовок',name:'Название',description:'Описание',bubble:'Реплика',details:'Подробности',summary:'Анонс',copy:'Текст',button:'Кнопка'};
 function walk(values,target){
  for(const [key,value] of Object.entries(values)){
   const title=t(captions[key]||key,key);
   if(value&&typeof value==='object'){
    const details=block('details','entry');details.append(element('summary',title));walk(value,details);target.append(details);
   }else if(typeof value==='number'){
    const input=element('input','',{type:'number',step:'any'});input.value=String(value);
    input.oninput=()=>{if(Number.isFinite(input.valueAsNumber)){values[key]=input.valueAsNumber;changed()}};
    target.append(label(title,input));
   }else if(typeof value==='string'){
    target.append(validColor(value)?colorControl(title,value,v=>{values[key]=v;changed()}):label(title,textControl(value,v=>{values[key]=v;changed()},value.length>70,1200)));
   }
  }
 }
 walk(content.pop,host);
}
function renderModuleFields(host,model,content){
 for(const module of model.modules){
  const details=block('details','entry');
  const title=t('Настройки модуля','Module settings')+' · '+module.name;
  const input=element('textarea');
  input.spellcheck=false;
  input.value=JSON.stringify(content.modules?.[module.index]??module.value,null,2);
  const status=element('p','',{role:'status'});
  const apply=button(t('Применить','Apply'),()=>{
   try{
    const value=JSON.parse(input.value);
    if(!(Array.isArray(module.value)?Array.isArray(value):object(value)))throw Error();
    if(!object(content.modules))content.modules={};
    content.modules[module.index]=value;
    changed();
    status.textContent=t('Настройки применены','Settings applied');
   }catch{
    status.textContent=t('Проверьте JSON модуля','Check the module JSON');
   }
  });
  details.append(element('summary',title),label(title+' JSON',input),apply,status);
  host.append(details);
 }
}
function renderFields(host){
 if(active.isOrbit){renderOrbitFields(host);return}
 const scene=active.pageInfo[currentPage].model.doc.querySelector('.pop-arcade[data-config]');
 if(scene){renderPopFields(host,scene);return}
 const info=active.pageInfo[currentPage],content=dataAt(currentPage);
 if(!object(content.fields))content.fields={};
 if(!object(content.colors))content.colors={};
 host.append(element('h2',t('Контент','Content')));
 renderModuleFields(host,info.model,content);
 const palette=block('div','field-grid');
 const defaults={primary:'#1d5bff',background:'#ffffff',text:'#14213f'};
 for(const [key,caption] of Object.entries({primary:t('Акцент','Accent'),background:t('Фон','Background'),text:t('Текст','Text')})){
  const native=new RegExp('--wb-'+key+':\\s*(#[a-fA-F0-9]{6})').exec(active.pages[currentPage].html)?.[1];
  palette.append(colorControl(caption,content.colors[key]||native||defaults[key],value=>{content.colors[key]=value;changed()}));
 }
 host.append(palette);
 const fields=info.model.fields.slice(0,limits.fields);
 if(!fields.length)host.append(block('p','fine',t('На этой странице нет доступных текстовых или графических полей.','This page has no editable text or image fields.')));
 const size=20,start=editor.fieldChunk*size,end=Math.min(start+size,fields.length);
 for(let i=start;i<end;i++){
  const field=fields[i],entry=block('div','entry'),override=object(content.fields[i])?content.fields[i]:{};
  function save(key,value){override[key]=value;content.fields[i]=override;changed()}
  if(field.kind==='image'){
   const pick=element('input','',{type:'file',accept:'image/png,image/jpeg,image/webp,image/gif,image/avif'});
   pick.onchange=()=>{
    const file=pick.files[0];
    if(!file)return;
    if(file.size>1500000||!/^image\/(?:png|jpeg|webp|gif|avif)$/.test(file.type)){note(t('Выберите PNG, JPEG, WebP, GIF или AVIF до 1,5 МБ.','Use PNG, JPEG, WebP, GIF or AVIF up to 1.5 MB.'));return}
    const owner=projectState, key=currentPage+':'+i;
    const pending=imageReads.get(owner)||new Map();
    imageReads.set(owner,pending);
    const reader=new FileReader();
    pending.set(key,reader);
    const settle=()=>{
     if(pending.get(key)!==reader)return false;
     pending.delete(key);
     return projectState===owner;
    };
    const failed=()=>{if(settle())note(t('Не удалось прочитать изображение.','Could not read image.'))};
    reader.onload=()=>{
     if(!imageURL(reader.result)){failed();return}
     if(settle())save('src',reader.result);
    };
    reader.onerror=reader.onabort=failed;
    try{reader.readAsDataURL(file)}catch{failed()}
   };
   entry.append(label(t('Заменить изображение','Replace image'),pick),label(t('Альтернативный текст','Alternative text'),textControl(override.alt??field.alt,value=>save('alt',value),false,300)));
  }else{
   const title=field.label+' · '+field.value.trim().slice(0,48);
   entry.append(label(title,textControl(override.text??field.value,value=>save('text',value),field.value.length>70)));
   if(field.link!==null)entry.append(label(t('Ссылка','Link'),textControl(override.href??field.link,value=>save('href',value),false,1000)));
  }
  host.append(entry);
 }
 if(fields.length>size){
  const nav=block('div','row'),prev=button(t('Предыдущие поля','Previous fields'),()=>{editor.fieldChunk--;renderEditorScreen()}),next=button(t('Следующие поля','Next fields'),()=>{editor.fieldChunk++;renderEditorScreen()});
  prev.disabled=start===0;next.disabled=end===fields.length;nav.append(prev,element('span',(start+1)+'–'+end+' / '+fields.length),next);host.append(nav);
 }
}
function exportedShell(pages,bridgeToken){
 const runtime='('+exportNavigation.toString()+')('+escapeJSON(pages)+','+escapeJSON(bridgeToken)+','+frameDocument.toString()+');';
 return '<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+safeTitle(name(active.template))+'</title><style>body{margin:0;background:#fff}iframe{width:100%;height:100dvh;min-height:100vh;border:0;display:block}</style></head><body><iframe title="Website" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe><script>'+runtime+'<\/script></body></html>';
}
function safeTitle(value){return value.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function exportNavigation(pages,token,frameDocument){
 let frame=document.querySelector('iframe');
 function pathKey(value){
  try{return new URL(value,'https://template.invalid').pathname.replace(/^\/(?:ru|en)(?=\/|$)/,'').replace(/^\/|\/$/g,'')}catch{return ''}
 }
 function open(){
  const slug=pathKey(location.hash.slice(1)||'/'),page=pages.find(p=>pathKey(p.slug)===slug)||pages[0];
  const replacement=frame.cloneNode(false);
  replacement.srcdoc=frameDocument(page.html,location.hash.startsWith('#/')?location.hash.slice(1):'/'+location.search);
  frame.replaceWith(replacement);
  frame=replacement;
  const anchor=location.hash.slice(1).split('#')[1];
  if(anchor)frame.addEventListener('load',()=>replacement.contentWindow.postMessage({token,kind:'anchor',anchor},'*'),{once:true});
 }
 window.addEventListener('hashchange',open);
 window.addEventListener('message',event=>{
  if(event.source!==frame.contentWindow||event.data?.token!==token||event.data.kind!=='navigate')return;
  if(typeof event.data.href!=='string'||!/^\/(?!\/)/.test(event.data.href))return;
  const path=pathKey(event.data.href);
  const route=new URL(event.data.href,'https://template.invalid');
  if(pages.some(p=>pathKey(p.slug)===path)){const next='#/'+path+route.search+route.hash;if(location.hash!==next)location.hash=next;else open()}
 });
 open();
}
function exportProject(){
 if(imageReadPending())return;
 try{
  if(!persist(true)){
   note(t('HTML не скачан: не удалось сохранить проект. Скачайте файл переноса, чтобы сохранить изменения.','HTML download paused: could not save the project. Download a project transfer to keep your changes.'));
   return;
  }
  const id=projectState.templateId;
  const channel=active.pages.length>1?token():null;
  let bytes=0;
  const pages=active.pages.map((p,i)=>{
   const html=active.prepare(i,projectState,channel);
   bytes+=utf8Size(html);
   if(bytes>maxHTMLBytes)throw Error(t('HTML превышает 24 МиБ.','HTML export exceeds 24 MiB.'));
   return {slug:p.slug,html};
  });
  const html=channel?exportedShell(pages,channel):pages[0].html;
  const url=URL.createObjectURL(checkedHTML([html]));
  const a=element('a','',{href:url,download:id+'.html'});document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
  note(t('HTML готов к скачиванию.','HTML is ready to download.'));
 }catch(error){note(t('Экспорт не завершён: ','Export failed: ')+error.message)}
}
render();
