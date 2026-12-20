const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./photos-DLEkHeYP.js","./catalogue-series-CUKWgaXR.js","./vendor-zod-BacIF-hl.js"])))=>i.map(i=>d[i]);
import{d as ve,_ as fe,f as be,b as ye,S as F}from"./catalogue-series-CUKWgaXR.js";import{r as we,h as ke}from"./provenance-Cig6XG5-.js";import{R as G}from"./library-Dcd635Aa.js";import{B as _}from"./catalogue-variants-JeYX3Tb9.js";import{l as xe}from"./lead-client-C2lMs7fM.js";import"./vendor-zod-BacIF-hl.js";function J(e,o,p,g){return(r,a)=>{const s=(t,n)=>a.locale==="ru"?n:t,f=a.page.slug,A=r.props,i=t=>(a.site.collections.find(n=>n.id==="volume-"+t)?.items||[]).filter(n=>!n.draft).map(n=>({...n.data,slug:n.slug,title:a.str(n.data.title),summary:a.str(n.data.summary)})),l=i("studios"),c=i("gear"),m=i("services"),u=i("rules")[0]||{},k=l.map(t=>({...t,dimensions:a.str(t.dimensions),access:a.str(t.access),included:a.str(t.included)})),d=(t,n,...v)=>e(t,{class:n},...v),h=(t,n,v)=>e("a",{href:a.href(t),class:v},n),E=(t,n={})=>e("button",{type:"button",class:"vs-button",...n},t),q=t=>new Intl.NumberFormat(a.locale,{style:"currency",currency:"USD",maximumFractionDigits:2}).format(Number(t)||0),V=(t,n={})=>t?.src?e("img",{src:a.asset(t.src),alt:a.str(t.alt),width:t.width,height:t.height,...n}):null,N=a.h1Used?"h2":"h1";a.h1Used=!0;const O=()=>e(N,a.field(r,"heading"),a.text(r,"heading",A.heading)),ne=()=>d("div","vs-intro",O(),e("p",a.field(r,"subheading"),a.text(r,"subheading",A.subheading))),y=(t,n,v)=>h(t,s(n,v),"vs-button"),R=(...t)=>d("div","vs-grid",...t),b=(...t)=>d("div","vs-panel",...t),C=(t,n,v,B,M)=>T(n,e("input",{type:"number",name:t,min:v,max:B,value:M,step:t==="setup"||t==="shoot"||t==="strike"?.5:1,required:!0})),T=(t,n)=>e("label",null,t,n),Q=(t,n,v)=>T(n,e("select",{name:t},...v.map(([B,M])=>e("option",{value:B},M)))),H=t=>e("dl",{class:"vs-specs"},...t.map(([n,v])=>d("div","",e("dt",null,n),e("dd",null,v)))),w={area:s("Area","Площадь"),height:s("Ceiling","Высота"),crew:s("Crew capacity","Вместимость"),access:s("Load-in","Разгрузка"),rate:s("Hourly rate","Тариф в час"),plan:s("Floor plan","План павильона"),included:s("Included equipment","Включённая техника")},Y=t=>[[w.area,t.area+" ft²"],[w.height,t.height+" m"],[w.crew,t.crew],[w.access,t.access],[w.rate,q(t.rate)],[w.included,t.included]],W=t=>e("article",{class:"vs-stage","data-vs-stage":t.slug},V(t.image,{loading:f?"lazy":"eager"}),d("div","vs-stage-body",e("h3",null,h("/stage-"+t.slug,t.title)),e("p",null,t.area+" ft²"),e("p",{"data-vs-availability":t.slug},s("Check availability","Проверить доступность")),f==="studios"?E(s("Compare","Сравнить"),{"data-vs-compare":t.slug,"aria-pressed":"false"}):h("/stage-"+t.slug,s("View studio","Открыть павильон")+" →"))),Z=i("presets"),ie=()=>d("section","vs-presets",e("h2",null,s("Plan by production type","Готовые сценарии съёмки")),R(...Z.map(t=>h("/booking?"+new URLSearchParams({studio:t.studio,preset:t.slug,gear:t.gear}).toString(),e("strong",null,t.title," →"),"vs-preset")))),re=()=>[d("div","vs-hero",V(A.image,{"data-wb-field":a.editable?r.id+"|image":void 0}),d("div","vs-hero-copy",O(),e("p",a.field(r,"subheading"),a.text(r,"subheading",A.subheading)),h("/booking",e("span",a.field(r,"volumeAction"),a.text(r,"volumeAction",A.volumeAction)," →"),"vs-button"))),d("div","vs-wrap vs-mobile-booking",X()),d("section","vs-availability",d("div","vs-availability-copy",e("h2",null,s("Studio availability","Доступность павильонов")),h("/studios",s("View all stages","Все павильоны")+" →")),...l.map(W)),d("div","vs-wrap",ie())],oe=()=>[d("div","vs-toolbar",Q("filter-kind",s("Stage type","Тип павильона"),[["",s("All stages","Все павильоны")],["cyc",s("Cyclorama","Циклорама")],["daylight",s("Daylight","Естественный свет")],["blackout",s("Blackout","Затемнение")]]),C("filter-crew",s("Crew size","Съёмочная команда"),1,500,1),y("/compare","Open comparison","Открыть сравнение"),E(s("Reset filters","Сбросить фильтры"),{"data-vs-reset":""})),e("p",{hidden:!0,role:"status","data-vs-empty":""},s("No stages match. Reset the filters or choose a smaller crew.","Подходящих павильонов нет. Сбросьте фильтры или уменьшите команду.")),R(...l.map(W))],le=t=>t?d("div","vs-columns",b(V(t.image),e("h2",null,w.plan),e("figure",{class:"vs-plan"},e("svg",{viewBox:"0 0 300 170","aria-hidden":"true"},e("rect",{x:12,y:12,width:276,height:146,fill:"none",stroke:"currentColor","stroke-width":2}),e("path",{d:"M25 36H270V88 M12 121H60V158 M231 158V128H288",stroke:"currentColor",fill:"none","stroke-width":2,"stroke-dasharray":"5 4"})),e("figcaption",null,s("Illustrative floor plan","Схематичный план")," · ",t.dimensions))),b(H(Y(t)),y("/calendar?studio="+t.slug,"Open calendar","Открыть календарь"),y("/booking?studio="+t.slug,"Plan this stage","Запланировать смену"))):null,ue=()=>d("div","vs-scroll",e("p",{"data-vs-compare-empty":"",hidden:!0},s("Choose stages in the catalogue.","Выберите павильоны в каталоге.")),e("table",null,e("thead",null,e("tr",null,...[s("Stage","Павильон"),w.area,w.height,w.crew,w.access,w.rate].map(t=>e("th",{scope:"col"},t)))),e("tbody",null,...k.map(t=>e("tr",{"data-vs-comparison":t.slug},e("th",{scope:"row"},h("/stage-"+t.slug,t.title)),...Y(t).slice(0,5).map(([,n])=>e("td",null,n))))))),L=(t,n)=>R(...t.map(v=>b(e("h2",null,h("/"+n+"-"+v.slug,v.title)),e("p",null,v.summary),e("p",null,q(v.price)+" / "+s("shift","смена")),y("/booking?"+n+"="+v.slug,"Add to shift","Добавить к смене")))),j=()=>T(s("Date","Дата"),e("input",{type:"date",name:"date",required:!0})),P=()=>Q("studio",s("Studio","Павильон"),k.map(t=>[t.slug,t.title])),U=()=>e("div",{"data-vs-message":"",role:"status",class:"vs-message"});function X(){return d("section","vs-planner",e("h2",null,s("Production booking","Конструктор смены")),e("form",{"data-vs-plan":""},d("div","vs-columns",b(d("div","vs-inputs",P(),j(),T(s("Start time","Начало"),e("input",{name:"start",type:"time",required:!0,step:1800})),C("crew",s("Crew size","Участники"),1,500,8)),e("fieldset",null,e("legend",null,s("Hours by phase","Часы по этапам")),d("div","vs-inputs",C("setup",s("Setup","Монтаж"),0,12,2),C("shoot",s("Shoot","Съёмка"),.5,16,8),C("strike",s("Strike","Демонтаж"),0,12,2))),e("fieldset",null,e("legend",null,s("Equipment","Оборудование")),...c.map(t=>C("gear-"+t.slug,t.title+" · "+q(t.price),0,50,0))),e("fieldset",null,e("legend",null,s("Services","Услуги")),...m.map(t=>e("label",{class:"vs-check"},e("input",{type:"checkbox",name:"service-"+t.slug}),t.title+" · "+q(t.price))))),b(e("h3",null,s("Booking timeline","Шкала смены")),e("ol",{class:"vs-timeline","data-vs-timeline":""}),e("p",{"data-vs-total":"",class:"vs-total"}),U(),e("div",{"data-vs-suggestions":""}),e("button",{class:"vs-button",type:"submit"},s("Check availability & budget","Проверить доступность и смету"))))))}const de=()=>b(e("div",{"data-vs-estimate":""}),U(),e("div",{"data-vs-suggestions":""}),y("/booking","Edit shift","Изменить смену")," ",y("/request","Continue as a guest","Продолжить без регистрации")),x=a.target!=="preview"?(a.site.forms||[]).find(t=>t.id==="volume-request"):null,ce=x?{"data-lead":x.id,"data-lead-action":a.target==="php"?"/api/form.php":a.target==="next"?"/api/lead":x.endpoint||"","data-lead-csrf":a.target==="php"?"php":a.target==="next"?"fetch":void 0}:{},me={studios:oe,compare:ue,equipment:()=>L(c,"gear"),services:()=>L(m,"service"),calendar:()=>b(d("div","vs-inputs",P(),j()),e("div",{"data-vs-calendar":"",class:"vs-slots"}),U(),y("/booking","Open shift planner","Открыть конструктор")),booking:X,estimate:de,request:()=>b(e("div",{"data-vs-estimate":""}),e("form",{"data-vs-request":"",...ce},a.target==="php"&&x?o('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"><input type="hidden" name="_ts" value="<?= time() ?>">'):null,x?e("input",{type:"text",name:"website",tabindex:"-1",autocomplete:"off",hidden:!0,"aria-hidden":"true"}):null,d("div","vs-inputs",...[["name","Name","Имя","text"],["company","Company","Компания","text"],["email","Work email","Рабочая почта","email"]].map(([t,n,v,B])=>T(s(n,v),e("input",{name:t,type:B,maxlength:120,required:!0,autocomplete:t==="company"?"organization":t}))),T(s("Production notes","Комментарий"),e("textarea",{name:"notes",maxlength:500}))),x?null:e("label",{class:"vs-check"},e("input",{type:"checkbox",name:"fail"}),s("Simulate a submission error","Сымитировать ошибку отправки")),U(),e("div",{"data-vs-suggestions":""}),e("button",{class:"vs-button",type:"submit"},a.text(r,"volumeAction",A.volumeAction)))),confirmation:()=>b(e("div",{"data-vs-confirmation":""}),y("/history","Open request history","Открыть историю заявок")),account:()=>b(e("div",{"data-vs-history":"recent"}),y("/history","View all requests","Все заявки")),history:()=>b(e("div",{"data-vs-history":""})),rules:()=>b(e("h2",null,u.title),e("p",null,u.summary),H([[s("Minimum shift","Минимальная смена"),u.minimum+" h"],[s("Opening hours","Часы работы"),u.opening+":00–"+u.closing+":00"],[s("Temporary hold","Временный резерв"),u.holdHours+" h"]]),y("/help","Get help","Открыть помощь")),help:()=>b(e("details",null,e("summary",null,s("Is this a real reservation?","Это реальный резерв?")),e("p",null,x?s("No. A request is not a booking: we confirm availability by email.","Нет. Заявка — не бронирование: доступность мы подтвердим по электронной почте."):s("This demo uses simulated availability and email previews.","В демо используются примерная доступность и предпросмотр писем."))),e("details",null,e("summary",null,s("How can I change a shift?","Как изменить смену?")),e("p",null,s("Open History and copy the request into the planner.","Откройте историю и скопируйте заявку в конструктор."))),y("/rules","Booking rules","Правила бронирования"))},z=[...c,...m].find(t=>f==="gear-"+t.slug||f==="service-"+t.slug),pe=()=>me[f]?.()??(f.startsWith("stage-")?le(k.find(t=>f==="stage-"+t.slug)):z?b(e("p",null,q(z.price)+" / "+s("shift","смена")),y("/booking?"+(f.startsWith("gear-")?"gear":"service")+"="+z.slug,"Add to shift","Добавить к смене")):null),I=a.locale==="ru"?"en":"ru",ge=(I===a.site.meta.defaultLocale?"":"/"+I)+(f?"/"+f:"")+(a.target==="next"&&f?"":"/"),he={live:!!x,view:f,locale:a.locale,key:a.site.meta.name,presets:Z,studios:k.map(({image:t,...n})=>n),gear:c,services:m,rule:{...u,requested:a.str(u.requested),held:a.str(u.held),confirmed:a.str(u.confirmed)},blocks:i("blocks"),urls:Object.fromEntries(["booking","estimate","request","confirmation","history"].map(t=>[t,a.href("/"+t)]))},K=()=>a.site.navigation.filter(t=>t.href!=="/booking").map(t=>h(t.href,a.str(t.label)));return e("section",{class:"volume-studio",lang:a.locale,"data-volume-studio":"","data-volume-config":JSON.stringify(he),"data-wb-section":a.editable?r.id:void 0},p?e("style",null,o(p)):null,d("header","vs-header",h("/","VOLUME STUDIO","vs-brand"),d("nav","vs-nav",...K()),e("details",{class:"vs-menu"},e("summary",null,s("Menu","Меню")),e("nav",null,...K(),h("/booking",s("Book a studio","Забронировать")))),e("a",{class:"vs-language",href:ge,hreflang:I,lang:I},I.toUpperCase()),h("/booking",a.str(a.site.navigation.find(t=>t.href==="/booking")?.label)||s("Book a studio","Забронировать"),"vs-book")),f?d("div","vs-wrap",ne(),pe()):re(),d("footer","vs-footer",e("strong",null,"VOLUME STUDIO"),h("/account",s("Account","Кабинет")),h("/rules",s("Rules","Правила")),h("/help",s("Help","Помощь")),e("small",null,x?s("Sample availability and prices.","Примерные цены и доступность."):s("Demo availability, prices and requests.","Демонстрационные цены, доступность и заявки."))),g?e("script",null,o(g)):null)}}Object.defineProperty(J,"toString",{value:()=>`function createVolumeRenderer(h, raw, css, script) {
  return (section,ctx) => {
    const T=(en,ru)=>ctx.locale==='ru'?ru:en;
    const view=ctx.page.slug;
    const p=section.props;
    const collection=key=>(ctx.site.collections.find(c=>c.id==='volume-'+key)?.items||[]).filter(x=>!x.draft).map(x=>({
      ...x.data,slug:x.slug,title:ctx.str(x.data.title),summary:ctx.str(x.data.summary),
    }));
    const studios=collection('studios'),gear=collection('gear'),services=collection('services');
    const rule=collection('rules')[0]||{};
    const stages=studios.map(x=>({...x,dimensions:ctx.str(x.dimensions),access:ctx.str(x.access),included:ctx.str(x.included)}));
    const e=(tag,c,...kids)=>h(tag,{class:c},...kids);
    const a=(url,label,c)=>h('a',{href:ctx.href(url),class:c},label);
    const btn=(label,attrs={})=>h('button',{type:'button',class:'vs-button',...attrs},label);
    const money=n=>new Intl.NumberFormat(ctx.locale,{style:'currency',currency:'USD',maximumFractionDigits:2}).format(Number(n)||0);
    const img=(value,attrs={})=>value?.src?h('img',{src:ctx.asset(value.src),alt:ctx.str(value.alt),width:value.width,height:value.height,...attrs}):null;
    const titleTag=ctx.h1Used?'h2':'h1';
    ctx.h1Used=true;
    const headline=()=>h(titleTag,ctx.field(section,'heading'),ctx.text(section,'heading',p.heading));
    const intro=()=>e('div','vs-intro',headline(),h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)));
    const action=(url,en,ru)=>a(url,T(en,ru),'vs-button');
    const grid=(...items)=>e('div','vs-grid',...items);
    const panel=(...items)=>e('div','vs-panel',...items);
    const numeric=(key,label,min,max,value)=>labelled(label,h('input',{type:'number',name:key,min,max,value,step:key==='setup'||key==='shoot'||key==='strike'?0.5:1,required:true}));
    const labelled=(label,child)=>h('label',null,label,child);
    const select=(key,label,values)=>labelled(label,h('select',{name:key},...values.map(([value,text])=>h('option',{value},text))));
    const rows=(values)=>h('dl',{class:'vs-specs'},...values.map(([name,value])=>e('div','',h('dt',null,name),h('dd',null,value))));
    const descriptions={
      area:T('Area','Площадь'),height:T('Ceiling','Высота'),crew:T('Crew capacity','Вместимость'),
      access:T('Load-in','Разгрузка'),rate:T('Hourly rate','Тариф в час'),plan:T('Floor plan','План павильона'),included:T('Included equipment','Включённая техника'),
    };
    const stageFacts=x=>[[descriptions.area,x.area+' ft²'],[descriptions.height,x.height+' m'],[descriptions.crew,x.crew],[descriptions.access,x.access],[descriptions.rate,money(x.rate)],[descriptions.included,x.included]];
    const stageCard=x=>h('article',{class:'vs-stage','data-vs-stage':x.slug},
      img(x.image,{loading:view?'lazy':'eager'}),
      e('div','vs-stage-body',h('h3',null,a('/stage-'+x.slug,x.title)),h('p',null,x.area+' ft²'),
        h('p',{'data-vs-availability':x.slug},T('Check availability','Проверить доступность')),
        view==='studios'?btn(T('Compare','Сравнить'),{'data-vs-compare':x.slug,'aria-pressed':'false'}):a('/stage-'+x.slug,T('View studio','Открыть павильон')+' →')));
    const launch=collection('presets');
    const presets=()=>e('section','vs-presets',h('h2',null,T('Plan by production type','Готовые сценарии съёмки')),
      grid(...launch.map(x=>a('/booking?'+new URLSearchParams({studio:x.studio,preset:x.slug,gear:x.gear}).toString(),h('strong',null,x.title,' →'),'vs-preset'))));
    const home=()=>[
      e('div','vs-hero',img(p.image,{'data-wb-field':ctx.editable?section.id+'|image':undefined}),e('div','vs-hero-copy',headline(),h('p',ctx.field(section,'subheading'),ctx.text(section,'subheading',p.subheading)),
        a('/booking',h('span',ctx.field(section,'volumeAction'),ctx.text(section,'volumeAction',p.volumeAction),' →'),'vs-button'))),
      e('div','vs-wrap vs-mobile-booking',planner()),
      e('section','vs-availability',e('div','vs-availability-copy',h('h2',null,T('Studio availability','Доступность павильонов')),a('/studios',T('View all stages','Все павильоны')+' →')),
        ...studios.map(stageCard)),
      e('div','vs-wrap',presets()),
    ];
    const catalog=()=>[
      e('div','vs-toolbar',select('filter-kind',T('Stage type','Тип павильона'),[['',T('All stages','Все павильоны')],['cyc',T('Cyclorama','Циклорама')],['daylight',T('Daylight','Естественный свет')],['blackout',T('Blackout','Затемнение')]]),
        numeric('filter-crew',T('Crew size','Съёмочная команда'),1,500,1),action('/compare','Open comparison','Открыть сравнение'),btn(T('Reset filters','Сбросить фильтры'),{'data-vs-reset':''})),
      h('p',{hidden:true,role:'status','data-vs-empty':''},T('No stages match. Reset the filters or choose a smaller crew.','Подходящих павильонов нет. Сбросьте фильтры или уменьшите команду.')),
      grid(...studios.map(stageCard)),
    ];
    const stage=x=>x?e('div','vs-columns',panel(img(x.image),h('h2',null,descriptions.plan),
      h('figure',{class:'vs-plan'},
        h('svg',{viewBox:'0 0 300 170','aria-hidden':'true'},h('rect',{x:12,y:12,width:276,height:146,fill:'none',stroke:'currentColor','stroke-width':2}),
          h('path',{d:'M25 36H270V88 M12 121H60V158 M231 158V128H288',stroke:'currentColor',fill:'none','stroke-width':2,'stroke-dasharray':'5 4'})),
        h('figcaption',null,T('Illustrative floor plan','Схематичный план'),' · ',x.dimensions))),
      panel(rows(stageFacts(x)),action('/calendar?studio='+x.slug,'Open calendar','Открыть календарь'),action('/booking?studio='+x.slug,'Plan this stage','Запланировать смену'))):null;
    const compare=()=>e('div','vs-scroll',h('p',{'data-vs-compare-empty':'',hidden:true},T('Choose stages in the catalogue.','Выберите павильоны в каталоге.')),
      h('table',null,h('thead',null,h('tr',null,...[T('Stage','Павильон'),descriptions.area,descriptions.height,descriptions.crew,descriptions.access,descriptions.rate].map(label=>h('th',{scope:'col'},label)))),
        h('tbody',null,...stages.map(x=>h('tr',{'data-vs-comparison':x.slug},h('th',{scope:'row'},a('/stage-'+x.slug,x.title)),...stageFacts(x).slice(0,5).map(([,v])=>h('td',null,v)))))));
    const library=(items,route)=>grid(...items.map(x=>panel(h('h2',null,a('/'+route+'-'+x.slug,x.title)),h('p',null,x.summary),h('p',null,money(x.price)+' / '+T('shift','смена')),
      action('/booking?'+route+'='+x.slug,'Add to shift','Добавить к смене'))));
    const date=()=>labelled(T('Date','Дата'),h('input',{type:'date',name:'date',required:true}));
    const chooseStage=()=>select('studio',T('Studio','Павильон'),stages.map(x=>[x.slug,x.title]));
    const note=()=>h('div',{'data-vs-message':'',role:'status',class:'vs-message'});
    function planner() {
      return e('section','vs-planner',h('h2',null,T('Production booking','Конструктор смены')),
        h('form',{'data-vs-plan':''},e('div','vs-columns',
          panel(e('div','vs-inputs',chooseStage(),date(),labelled(T('Start time','Начало'),h('input',{name:'start',type:'time',required:true,step:1800})),numeric('crew',T('Crew size','Участники'),1,500,8)),
            h('fieldset',null,h('legend',null,T('Hours by phase','Часы по этапам')),e('div','vs-inputs',
              numeric('setup',T('Setup','Монтаж'),0,12,2),numeric('shoot',T('Shoot','Съёмка'),0.5,16,8),numeric('strike',T('Strike','Демонтаж'),0,12,2))),
            h('fieldset',null,h('legend',null,T('Equipment','Оборудование')),...gear.map(x=>numeric('gear-'+x.slug,x.title+' · '+money(x.price),0,50,0))),
            h('fieldset',null,h('legend',null,T('Services','Услуги')),...services.map(x=>h('label',{class:'vs-check'},h('input',{type:'checkbox',name:'service-'+x.slug}),x.title+' · '+money(x.price))))),
          panel(h('h3',null,T('Booking timeline','Шкала смены')),h('ol',{class:'vs-timeline','data-vs-timeline':''}),h('p',{'data-vs-total':'',class:'vs-total'}),
            note(),h('div',{'data-vs-suggestions':''}),h('button',{class:'vs-button',type:'submit'},T('Check availability & budget','Проверить доступность и смету'))))));
    }
    const estimate=()=>panel(h('div',{'data-vs-estimate':''}),note(),h('div',{'data-vs-suggestions':''}),action('/booking','Edit shift','Изменить смену'),' ',action('/request','Continue as a guest','Продолжить без регистрации'));
    // Exports send the request to the site's lead pipeline; the studio preview keeps the demo flow.
    const lead=ctx.target!=='preview'?(ctx.site.forms||[]).find(f=>f.id==='volume-request'):null;
    const leadAttrs=lead?{'data-lead':lead.id,'data-lead-action':ctx.target==='php'?'/api/form.php':ctx.target==='next'?'/api/lead':lead.endpoint||'',
      'data-lead-csrf':ctx.target==='php'?'php':ctx.target==='next'?'fetch':undefined}:{};
    const request=()=>panel(h('div',{'data-vs-estimate':''}),h('form',{'data-vs-request':'',...leadAttrs},
      ctx.target==='php'&&lead?raw('<input type="hidden" name="_csrf" value="<?= wb_e(wb_csrf_token()) ?>"><input type="hidden" name="_ts" value="<?= time() ?>">'):null,
      lead?h('input',{type:'text',name:'website',tabindex:'-1',autocomplete:'off',hidden:true,'aria-hidden':'true'}):null,
      e('div','vs-inputs',
      ...[['name','Name','Имя','text'],['company','Company','Компания','text'],['email','Work email','Рабочая почта','email']].map(([key,en,ru,type])=>labelled(T(en,ru),h('input',{name:key,type,maxlength:120,required:true,autocomplete:key==='company'?'organization':key}))),
      labelled(T('Production notes','Комментарий'),h('textarea',{name:'notes',maxlength:500}))),
      lead?null:h('label',{class:'vs-check'},h('input',{type:'checkbox',name:'fail'}),T('Simulate a submission error','Сымитировать ошибку отправки')),
      note(),h('div',{'data-vs-suggestions':''}),
      h('button',{class:'vs-button',type:'submit'},ctx.text(section,'volumeAction',p.volumeAction))));
    const calendar=()=>panel(e('div','vs-inputs',chooseStage(),date()),h('div',{'data-vs-calendar':'',class:'vs-slots'}),note(),
      action('/booking','Open shift planner','Открыть конструктор'));
    const confirmation=()=>panel(h('div',{'data-vs-confirmation':''}),action('/history','Open request history','Открыть историю заявок'));
    const help=()=>panel(h('details',null,h('summary',null,T('Is this a real reservation?','Это реальный резерв?')),h('p',null,lead?T('No. A request is not a booking: we confirm availability by email.','Нет. Заявка — не бронирование: доступность мы подтвердим по электронной почте.'):T('This demo uses simulated availability and email previews.','В демо используются примерная доступность и предпросмотр писем.'))),
      h('details',null,h('summary',null,T('How can I change a shift?','Как изменить смену?')),h('p',null,T('Open History and copy the request into the planner.','Откройте историю и скопируйте заявку в конструктор.'))),
      action('/rules','Booking rules','Правила бронирования'));
    const content={
      studios:catalog,compare,equipment:()=>library(gear,'gear'),services:()=>library(services,'service'),calendar,booking:planner,estimate,request,confirmation,
      account:()=>panel(h('div',{'data-vs-history':'recent'}),action('/history','View all requests','Все заявки')),
      history:()=>panel(h('div',{'data-vs-history':''})),
      rules:()=>panel(h('h2',null,rule.title),h('p',null,rule.summary),rows([[T('Minimum shift','Минимальная смена'),rule.minimum+' h'],[T('Opening hours','Часы работы'),rule.opening+':00–'+rule.closing+':00'],[T('Temporary hold','Временный резерв'),rule.holdHours+' h']]),action('/help','Get help','Открыть помощь')),
      help,
    };
    const item=[...gear,...services].find(x=>view==='gear-'+x.slug||view==='service-'+x.slug);
    const viewContent=()=>content[view]?.()??(view.startsWith('stage-')?stage(stages.find(x=>view==='stage-'+x.slug)):item?panel(h('p',null,money(item.price)+' / '+T('shift','смена')),action('/booking?'+(view.startsWith('gear-')?'gear':'service')+'='+item.slug,'Add to shift','Добавить к смене')):null);
    const other=ctx.locale==='ru'?'en':'ru';
    const path=(other===ctx.site.meta.defaultLocale?'':'/'+other)+(view?'/'+view:'')+(ctx.target==='next'&&view?'':'/');
    const runtime={live:!!lead,
      view, locale:ctx.locale, key:ctx.site.meta.name, presets:launch, studios:stages.map(({image:_image,...x})=>x), gear, services,
      rule:{...rule,requested:ctx.str(rule.requested),held:ctx.str(rule.held),confirmed:ctx.str(rule.confirmed)},blocks:collection('blocks'),
      urls:Object.fromEntries(['booking','estimate','request','confirmation','history'].map(x=>[x,ctx.href('/'+x)])),
    };
    const nav=()=>ctx.site.navigation.filter(x=>x.href!=='/booking').map(x=>a(x.href,ctx.str(x.label)));
    return h('section',{class:'volume-studio',lang:ctx.locale,'data-volume-studio':'','data-volume-config':JSON.stringify(runtime),
      'data-wb-section':ctx.editable?section.id:undefined},
      css?h('style',null,raw(css)):null,
      e('header','vs-header',a('/','VOLUME STUDIO','vs-brand'),e('nav','vs-nav',...nav()),
        h('details',{class:'vs-menu'},h('summary',null,T('Menu','Меню')),h('nav',null,...nav(),a('/booking',T('Book a studio','Забронировать')))),
        h('a',{class:'vs-language',href:path,hreflang:other,lang:other},other.toUpperCase()),
        a('/booking',ctx.str(ctx.site.navigation.find(x=>x.href==='/booking')?.label)||T('Book a studio','Забронировать'),'vs-book')),
      view?e('div','vs-wrap',intro(),viewContent()):home(),
      e('footer','vs-footer',h('strong',null,'VOLUME STUDIO'),a('/account',T('Account','Кабинет')),a('/rules',T('Rules','Правила')),a('/help',T('Help','Помощь')),
        h('small',null,lead?T('Sample availability and prices.','Примерные цены и доступность.'):T('Demo availability, prices and requests.','Демонстрационные цены, доступность и заявки.'))),
      script?h('script',null,raw(script)):null);
  };
}`,configurable:!0});let D={"studio-a":"UklGRgAAAABXRUJQVlA4IA==","studio-b":"UklGRgAAAABXRUJQVlA4IA==","studio-c":"UklGRgAAAABXRUJQVlA4IA==","studio-d":"UklGRgAAAABXRUJQVlA4IA=="};ve("src/catalogue/volume/photos.js",()=>fe(()=>import("./photos-DLEkHeYP.js"),__vite__mapDeps([0,1,2]),import.meta.url).then(e=>{D=be(D,e.photos)}));const Ae=`function mount(root) {
  if (root.dataset.volumeMounted) return;
  root.dataset.volumeMounted = '1';
  const cfg = JSON.parse(root.dataset.volumeConfig);
  const tr = (en, ru) => cfg.locale === 'ru' ? ru : en;
  const $ = (selector) => root.querySelector(selector);
  const $$ = (selector) => [...root.querySelectorAll(selector)];
  const create = (tag, text, attrs={}) => {
    const element = document.createElement(tag);
    if (text != null) element.textContent = text;
    for (const [name,value] of Object.entries(attrs)) element.setAttribute(name,value);
    return element;
  };
  const money = (n) => new Intl.NumberFormat(cfg.locale,{style:'currency',currency:'USD'}).format(n);
  const storageKey = 'volume-studio:'+cfg.key;
  const dateKey = (date) => [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
  const dayIn = (days) => { const d=new Date(); d.setDate(d.getDate()+days); return dateKey(d); };
  const tomorrow = dayIn(1);
  const defaults = {studio:cfg.studios[0]?.slug||'',date:dayIn(2), start:'08:00', crew:8, setup:2, shoot:8, strike:2, gear:{}, services:{}, contacts:{}, compare:[], filter:{}, requests:[]};
  let saved;
  try { saved=JSON.parse(root.dataset.exportState || sessionStorage.getItem(storageKey) || '{}'); }
  catch { saved=JSON.parse(root.dataset.exportState || '{}'); }
  let state={...defaults,...saved};
  const persist=()=>{
    const data=JSON.stringify(state);
    try { sessionStorage.setItem(storageKey,data); } catch { /* The host preserves state in sandboxed previews. */ }
    root.dispatchEvent(new CustomEvent('wb-demo-state',{detail:data,bubbles:true}));
  };
  const frameQuery=document.querySelector('[data-demo-search]')?.dataset.demoSearch;
  const params=new URLSearchParams(frameQuery?decodeURIComponent(frameQuery):location.search);
  const preset=cfg.presets.find(x=>x.slug===params.get('preset'));
  if(preset&&state.preset!==preset.slug){
    state={...state,preset:preset.slug,setup:preset.setup,shoot:preset.shoot,strike:preset.strike};
  }
  const findStudio=()=>cfg.studios.find(x=>x.slug===state.studio);
  if(cfg.studios.some(x=>x.slug===params.get('studio'))) state.studio=params.get('studio');
  if(cfg.gear.some(x=>x.slug===params.get('gear'))) state.gear[params.get('gear')]=Math.max(1,state.gear[params.get('gear')]||0);
  if(cfg.services.some(x=>x.slug===params.get('service'))) state.services[params.get('service')]=true;
  const stageName=()=>findStudio()?.title||'';
  const num=(x)=>Number(x)||0;
  const clock=(minutes)=>String(Math.floor(minutes/60)).padStart(2,'0')+':'+String(minutes%60).padStart(2,'0');
  const minutes=(clockValue)=>{const [hours, mins]=String(clockValue).split(':').map(Number);return hours*60+mins;};
  const compatible=(item)=>!item.kinds||item.kinds.split(',').map(x=>x.trim()).includes(findStudio()?.kind);
  const hours=()=>num(state.setup)+num(state.shoot)+num(state.strike);
  const occupied=(start,h,d=state.date,studio=state.studio)=>{
    const end=start+h*60;
    const day=new Date(d+'T12:00:00').getDay();
    return cfg.blocks.some(b=>b.studio===studio&&(b.date?b.date===d:b.weekday===-1||b.weekday===day)&&start<b.end*60&&end>b.start*60);
  };
  const opening=num(cfg.rule.opening??7)*60,closing=num(cfg.rule.closing??23)*60;
  const starts=(duration)=>Array.from({length:Math.max(0,Math.floor((closing-opening)/30)+1)},(_,i)=>opening+i*30).filter(x=>x+duration*60<=closing);
  const available=(start,duration)=>Number.isFinite(start)&&start>=opening&&start+duration*60<=closing&&!occupied(start,duration);
  const totalLines=()=>{
    const h=hours();
    const min=num(cfg.rule.minimum??4);
    const bill=Math.max(min,h);
    const hourly=num(findStudio()?.rate);
    const after=num(cfg.rule.premiumAfter??20)*60;
    const start=minutes(state.start);
    const premiumHours=Number.isFinite(start)?Math.max(0,(start+h*60-Math.max(start,after))/60):0;
    const lines=[
      [stageName()+' · '+h+' '+tr('h','ч'),h*hourly],
      ...cfg.gear.filter(x=>num(state.gear[x.slug])>0).map(x=>[x.title+' × '+state.gear[x.slug],num(state.gear[x.slug])*num(x.price)]),
      ...cfg.services.filter(x=>state.services[x.slug]).map(x=>[x.title,num(x.price)]),
    ];
    if(bill>h) lines.push([tr('Minimum shift adjustment','Доплата до минимальной смены')+' · '+(bill-h)+' '+tr('h','ч'),(bill-h)*hourly]);
    if(premiumHours) lines.push([tr('Evening surcharge','Вечерняя доплата')+' · '+premiumHours+' '+tr('h','ч'),premiumHours*num(cfg.rule.premium)]);
    return lines;
  };
  const total=()=>totalLines().reduce((s,[,n])=>s+n,0);
  const text=(selector,value)=>{const node=$(selector); if(node)node.textContent=value;};
  const msg=(value)=>text('[data-vs-message]',value);
  const choose=(buttonName,onClick)=>{
    const button=create('button',buttonName,{type:'button',class:'vs-button'});
    button.addEventListener('click',onClick); return button;
  };
  const go=(page,query='')=>{
    const link=create('a','',{href:cfg.urls[page]+query});
    root.append(link);link.click();link.remove();
  };
  function updateInputs(){
    $$('input,select,textarea').forEach(input=>{
      const key=input.name;
      if(key==='date') input.min=tomorrow;
      if(key.startsWith('gear-')) input.value=state.gear[key.slice(5)]||0;
      else if(key.startsWith('service-')) input.checked=!!state.services[key.slice(8)];
      else if(Object.hasOwn(state.contacts,key)) input.value=state.contacts[key];
      else if(Object.hasOwn(state,key)&&typeof state[key]!=='object') input.value=state[key];
      if(key.startsWith('filter-')) input.value=state.filter[key]??(key==='filter-crew'?1:'');
    });
  }
  function validate(suggest=true){
    const suggestions=$('[data-vs-suggestions]');
    if(suggestions) suggestions.replaceChildren();
    const issues=[];
    if(!findStudio()) issues.push(tr('Choose an available studio.','Выберите доступный павильон.'));
    if(!state.date||state.date<tomorrow) issues.push(tr('Choose a future date.','Выберите будущую дату.'));
    if(!Number.isInteger(num(state.crew))||num(state.crew)<1||num(state.crew)>num(findStudio()?.crew)) issues.push(tr('Choose a suitable studio for your crew size.','Выберите павильон по размеру команды.'));
    if(num(state.setup)<0||num(state.shoot)<0.5||num(state.strike)<0||hours()>24) issues.push(tr('Check the duration of each phase.','Проверьте длительность каждого этапа.'));
    if(!available(minutes(state.start),hours())){
      issues.push(tr('That shift overlaps a booking or falls outside opening hours.','Смена пересекается с занятым интервалом или выходит за часы работы.'));
      const alternate=starts(hours()).find(m=>available(m,hours()));
      if(suggest&&suggestions&&alternate!=null) suggestions.append(choose(tr('Use available start','Выбрать свободное начало')+' · '+clock(alternate),()=>{state.start=clock(alternate); refresh(true);}));
      else if(suggest&&suggestions) suggestions.append(choose(tr('Change the shift','Изменить смену'),()=>go('booking')));
    }
    for(const [slug,value] of Object.entries(state.gear)){
      if(!num(value)) continue;
      const item=cfg.gear.find(x=>x.slug===slug);
      const stock=item?num(item.stock):0;
      if(item && num(value)<=stock && compatible(item)) continue;
      issues.push((item?.title||slug)+' · '+tr('unavailable for this selection','недоступно для выбранной смены'));
      const replacement=cfg.gear.find(x=>x.slug===item?.replacement&&compatible(x)&&num(x.stock)>=num(value)+num(state.gear[x.slug]));
      if(suggest&&suggestions&&replacement) suggestions.append(choose(tr('Use','Заменить на')+' '+replacement.title,()=>{
        state.gear[replacement.slug]=num(state.gear[replacement.slug])+num(state.gear[slug]);delete state.gear[slug];refresh(true);
      }));
      if(suggest&&suggestions) suggestions.append(choose(tr('Remove','Убрать')+' '+(item?.title||slug),()=>{delete state.gear[slug];refresh(true);}));
    }
    return issues;
  }
  function renderEstimate(){
    const estimate=$('[data-vs-estimate]');
    if(!estimate) return;
    const dl=create('dl',null,{class:'vs-specs'});
    for(const [label,amount] of totalLines()){
      const row=create('div');row.append(create('dt',label),create('dd',money(amount)));dl.append(row);
    }
    estimate.replaceChildren(create('p',stageName()+' · '+state.date+' · '+state.start),dl,
      create('p',tr('Demo total','Демо-итог')+' '+money(total()),{class:'vs-total'}));
  }
  function timeline(){
    const list=$('[data-vs-timeline]');
    if(!list) return;
    list.replaceChildren();
    let start=minutes(state.start);
    for(const [key,label] of [['setup',tr('Setup','Монтаж')],['shoot',tr('Shoot','Съёмка')],['strike',tr('Strike','Демонтаж')]]){
      const duration=num(state[key]);
      const end=start+duration*60;
      const row=create('li',null,{'data-phase':key});
      row.append(create('span',Number.isFinite(start)?clock(start)+'–'+clock(end):'—'),create('strong',label),create('span',duration+' '+tr('h','ч')));
      list.append(row);start=end;
    }
    text('[data-vs-total]',tr('Demo total','Демо-итог')+' · '+money(total()));
  }
  function renderCalendar(){
    const calendar=$('[data-vs-calendar]');
    if(!calendar) return;
    calendar.replaceChildren();
    for(const start of starts(hours()).filter(m=>m%60===0)){
      const b=choose(clock(start),()=>{state.start=clock(start);persist();go('booking');});
      b.disabled=!available(start,hours())||state.date<tomorrow;
      b.setAttribute('aria-label',clock(start)+' · '+(b.disabled?tr('Unavailable','Недоступно'):tr('Available','Доступно')));
      calendar.append(b);
    }
    if(!calendar.querySelector('button:not([disabled])')){
      calendar.append(create('p',tr('No available starts for this shift. Try another date or shorten it in the planner.','Свободных интервалов нет. Выберите другой день или сократите смену в конструкторе.')));
    }
  }
  function filters(){
    const cards=$$('[data-vs-stage]');
    let shown=0;
    for(const card of cards){
      const item=cfg.studios.find(x=>x.slug===card.dataset.vsStage);
      const kind=state.filter['filter-kind'];
      const crew=num(state.filter['filter-crew']);
      card.hidden=!!(kind&&kind!==item.kind)||crew>item.crew;
      shown+=Number(!card.hidden);
    }
    const empty=$('[data-vs-empty]');
    if(empty) empty.hidden=shown>0;
    for(const b of $$('[data-vs-compare]')) b.setAttribute('aria-pressed',String(state.compare.includes(b.dataset.vsCompare)));
    const compared=$$('[data-vs-comparison]');
    for(const row of compared) row.hidden=!state.compare.includes(row.dataset.vsComparison);
    const compareEmpty=$('[data-vs-compare-empty]');
    if(compareEmpty) compareEmpty.hidden=compared.some(row=>!row.hidden);
  }
  function statusLabel(status){return status==='expired'?tr('Hold expired','Срок резерва истёк'):cfg.rule[status]||status;}
  function syncExpiry(request){
    if(request.status==='held'&&request.expires<=Date.now()) request.status='expired';
  }
  state.requests.forEach(syncExpiry);
  function confirmation(){
    const out=$('[data-vs-confirmation]');
    if(!out) return;
    const request=state.requests.find(x=>x.id===params.get('id'))||state.requests[0];
    if(!request){ out.replaceChildren(create('p',cfg.live?tr('No requests yet.','Заявок пока нет.'):tr('No demo requests yet.','Демо-заявок пока нет.')));return; }
    if(request.sent){out.replaceChildren(create('h2',request.id+' · '+tr('Request sent','Заявка отправлена')),create('p',request.studioName+' · '+request.shift.date+' · '+request.shift.start),create('p',tr('We will reply by email.','Мы ответим по электронной почте.')));return;}
    const demoEmail=create('details');
    demoEmail.append(create('summary',tr('Demo email preview','Предпросмотр демо-письма')),
      create('p',tr('Subject: Volume Studio request','Тема: заявка Volume Studio')+' '+request.id),
      create('p',tr('Hello','Здравствуйте')+', '+request.contacts.name+'. '+tr('Your request status','Статус вашей заявки')+' — '+statusLabel(request.status)+'.'),
      create('p',tr('This message is a preview.','Это предпросмотр письма.')));
    out.replaceChildren(create('h2',request.id+' · '+statusLabel(request.status)),create('p',request.studioName+' · '+request.shift.date+' · '+request.shift.start),demoEmail);
    if(request.status==='held') out.append(create('p',tr('Hold expires','Резерв действует до')+' '+new Intl.DateTimeFormat(cfg.locale,{dateStyle:'medium',timeStyle:'short'}).format(request.expires)));
    if(['requested','held'].includes(request.status)) out.append(choose(request.status==='requested'?tr('Simulate a temporary hold','Сымитировать временный резерв'):tr('Simulate confirmation','Сымитировать подтверждение'),()=>{
      syncExpiry(request);
      if(request.status==='requested'){request.status='held';request.expires=Date.now()+num(cfg.rule.holdHours??24)*3600000;}
      else if(request.status==='held') request.status='confirmed';
      persist();confirmation();out.querySelector('h2').tabIndex=-1;out.querySelector('h2').focus();
    }));
  }
  function history(){
    const out=$('[data-vs-history]');
    if(!out) return;
    const requests=out.dataset.vsHistory==='recent'?state.requests.slice(0,3):state.requests;
    if(!requests.length){out.append(create('p',cfg.live?tr('No requests on this device yet.','На этом устройстве пока нет заявок.'):tr('No demo requests on this device.','На этом устройстве пока нет демо-заявок.')));return;}
    for(const r of requests){
      const card=create('article',null,{class:'vs-card'});
      card.append(create('h2',r.id+' · '+statusLabel(r.status)),create('p',r.studioName+' · '+r.shift.date+' · '+money(r.total)),
        create('a',tr('Open status','Открыть статус'),{href:cfg.urls.confirmation+'?id='+encodeURIComponent(r.id)}),' ',
        choose(tr('Copy shift','Повторить смену'),()=>{Object.assign(state,r.shift);if(state.date<tomorrow)state.date=tomorrow;persist();go('booking');}));
      out.append(card);
    }
  }
  function refresh(showErrors=false){
    updateInputs();timeline();renderEstimate();renderCalendar();filters();persist();
    if(showErrors) msg(validate().join(' '));
  }
  root.addEventListener('input',(e)=>{
    const input=e.target,key=input.name;
    if(!key) return;
    if(key.startsWith('gear-')) state.gear[key.slice(5)]=num(input.value);
    else if(key.startsWith('service-')) state.services[key.slice(8)]=input.checked;
    else if(key.startsWith('filter-')) state.filter[key]=input.value;
    else if(['name','email','company','notes'].includes(key)) state.contacts[key]=input.value;
    else if(Object.hasOwn(defaults,key)) state[key]=input.value;
    timeline();renderEstimate();renderCalendar();filters();persist();
  });
  root.addEventListener('click',e=>{
    const selected=e.target.closest('[data-vs-compare]');
    if(selected){
      const slug=selected.dataset.vsCompare;
      state.compare=state.compare.includes(slug)?state.compare.filter(x=>x!==slug):[...state.compare,slug];
      filters();persist();
    }
    if(e.target.closest('[data-vs-reset]')){state.filter={};refresh();}
  });
  root.addEventListener('submit',e=>{
    const form=e.target;
    if(!form.matches('[data-vs-plan],[data-vs-request]')) return;
    e.preventDefault();
    const errors=validate();
    if(errors.length){msg(errors.join(' '));return;}
    if(form.matches('[data-vs-plan]')){persist();go('estimate');return;}
    if(form.elements.fail?.checked){msg(tr('Demo submission failed. Your details are saved; submit again to retry.','Сымитирована ошибка отправки. Данные сохранены. Повторите отправку.'));form.elements.fail.checked=false;return;}
    // Exported site: the request goes to the server first; the confirmation opens only after it answers.
    // Lead contract v1: flat, labelled fields the owner reads in /admin.
    const sending=window.siteLead?.(form,{name:state.contacts.name||'',company:state.contacts.company||'',email:state.contacts.email||'',notes:state.contacts.notes||'',
      studio:stageName(),date:state.date||'',start:state.start||'',estimate:money(total())});
    if(sending){
      const button=form.querySelector('[type=submit]');
      if(button?.disabled)return;
      if(button)button.disabled=true;
      msg(tr('Sending…','Отправка…'));
      sending.then(()=>{if(button)button.disabled=false;finishRequest(true);}).catch(error=>{
        if(button)button.disabled=false;
        msg(error.message==='off'
          ?tr('This form is not connected yet. Please contact us by email or phone.','Форма пока не подключена. Свяжитесь с нами по почте или телефону.')
          :tr('Could not send the request. Your details are saved. Please try again.','Не удалось отправить заявку. Данные сохранены. Попробуйте ещё раз.'));
      });
      return;
    }
    finishRequest();
  });
  function finishRequest(sent){
    const id='VS-'+(globalThis.crypto?.randomUUID?.().slice(0,8)||Date.now().toString(36)).toUpperCase();
    const shift=JSON.parse(JSON.stringify(Object.fromEntries(['studio','date','start','crew','setup','shoot','strike','gear','services'].map(key=>[key,state[key]]))));
    state.requests=[{id,studioName:stageName(),shift,contacts:{...state.contacts},total:total(),status:'requested',...(sent?{sent:true}:{})},...state.requests].slice(0,8);
    state.contacts={};persist();go('confirmation','?id='+encodeURIComponent(id));
  }
  $$('[data-vs-availability]').forEach(node=>{
    const booked=occupied(9*60,1,state.date,node.dataset.vsAvailability);
    node.dataset.booked=String(booked);
    node.textContent=(booked?tr('Time slots limited','Есть занятые часы'):tr('Available times','Есть свободные часы'))+' · '+tr('demo','демо');
  });
  refresh();
  if(cfg.view==='estimate'||cfg.view==='request') msg(validate().join(' '));
  confirmation();history();
}
const startVolume = () => document.querySelectorAll('[data-volume-studio]').forEach(mount);
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',startVolume,{once:true});
else startVolume();
`,se=`/* Oswald · SIL Open Font License 1.1, see OFL.txt. */
@font-face{font-family:'Volume Oswald';font-weight:700 900;font-style:normal;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116}
@font-face{font-family:'Volume Oswald';font-weight:700 900;font-style:normal;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0000-00FF,U+2000-206F,U+2191,U+2193,U+2212}
.volume-studio{--vs-ink:var(--wb-text,#13182f);--vs-blue:var(--wb-primary,#243fea);--vs-red:var(--wb-accent,#f54055);--vs-paper:var(--wb-background,#edf0ff);--vs-white:var(--wb-surface,#fff);background:var(--vs-paper);color:var(--vs-ink);font:16px/1.55 system-ui,sans-serif;min-width:0;container-type:inline-size}
.volume-studio *{box-sizing:border-box}
.volume-studio [hidden]{display:none!important}
.volume-studio :focus-visible{outline:3px solid currentColor;outline-offset:4px}
.volume-studio img{display:block;width:100%;height:auto;object-fit:cover}
.volume-studio a{color:inherit;text-decoration:underline;text-underline-offset:3px}
.volume-studio h1,.volume-studio h2,.volume-studio h3,.vs-brand{font-family:'Volume Oswald',Impact,'Arial Narrow','DejaVu Sans Condensed',sans-serif;font-weight:900;text-transform:uppercase;letter-spacing:-.045em;line-height:1.03;margin:0;overflow-wrap:anywhere}
.volume-studio h1{font-size:clamp(2.2rem,5.7cqw,5.8rem)}
.volume-studio h2{font-size:clamp(1.35rem,3cqw,2.8rem)}
.volume-studio h3{font-size:clamp(1.125rem,1.65cqw,1.65rem)}
.volume-studio p{margin:.65rem 0}
.vs-header{background:var(--vs-ink);color:white;display:flex;align-items:center;gap:clamp(.7rem,3cqw,2.5rem);padding:.85rem clamp(1rem,4cqw,3rem);min-height:72px}
.vs-header a,.vs-footer a{text-decoration:none}.vs-header a:hover,.vs-footer a:hover{text-decoration:underline}
.vs-brand{font-size:clamp(1.15rem,2.9cqw,2rem);white-space:nowrap}
.vs-nav{border-left:1px solid #b2b8cf;padding-left:clamp(.7rem,3cqw,2.5rem);display:flex;gap:clamp(.7rem,2.1cqw,2rem);font-weight:650}
.vs-language{margin-left:auto;padding:.55rem}
.vs-book{border:1px solid currentColor;padding:.55rem 1rem;min-height:44px}
.vs-menu{display:none}
.vs-hero{isolation:isolate;position:relative;min-height:clamp(350px,32cqw,530px);display:flex;align-items:center;overflow:hidden;background:var(--vs-ink)}
.vs-hero>img{position:absolute;inset:0 0 0 auto;width:70%;height:100%;z-index:-2}
.vs-hero::before,.vs-hero::after{content:'';position:absolute;inset:0;z-index:-1;pointer-events:none}
.vs-hero::before{background:var(--vs-blue);clip-path:polygon(0 0,44% 0,33% 100%,0 100%)}
.vs-hero::after{background:var(--vs-red);clip-path:polygon(100% 0,100% 100%,91% 100%)}
.vs-hero-copy{width:42%;padding:clamp(1.25rem,5cqw,4.25rem);color:white}.vs-hero-copy h1{font-size:clamp(2.5rem,6.4cqw,6.2rem);max-width:8em}.vs-hero-copy p{max-width:24ch;font-size:clamp(1rem,1.5cqw,1.25rem)}
.volume-studio .vs-button{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:.7rem 1rem;font:inherit;font-weight:750;cursor:pointer;text-decoration:none;border:1px solid transparent;border-radius:0;background:var(--vs-blue);color:white;text-align:center}
.vs-hero .vs-button,.vs-planner button[type=submit],.volume-studio [data-vs-request] button[type=submit]{background:var(--vs-red);color:#13182f}
.vs-button:hover{filter:brightness(.92)}.vs-button:disabled{background:#d4d9eb;color:#414b69;cursor:default}
.vs-availability{display:grid;grid-template-columns:.9fr repeat(4,minmax(0,1fr));gap:clamp(.65rem,1.6cqw,1.55rem);padding:clamp(1rem,2.4cqw,3.4rem);align-items:start}
.vs-availability-copy h2{margin-bottom:1.1rem}.vs-availability-copy h2::after{content:'';display:block;width:3rem;height:3px;background:var(--vs-red);margin-top:1rem}
.vs-stage{background:var(--vs-blue);color:white;min-width:0}.vs-stage>a{display:block}.vs-stage img{aspect-ratio:1.6}
.vs-stage-body{padding:.8rem}.vs-stage-body h3{color:white}.vs-stage-body h3 a{text-decoration:none}.vs-stage-body p{margin:.3rem 0}
.vs-stage [data-vs-availability]::before{content:'';display:inline-block;width:.55em;height:.55em;border-radius:50%;background:#adfac4;margin-right:.4em}
.vs-stage [data-vs-availability][data-booked=true]::before{background:#ffb3be}
.vs-stage .vs-button{background:var(--vs-ink);border-color:#bfc7f7}.vs-stage .vs-button[aria-pressed=true]{background:var(--vs-white);color:var(--vs-ink)}
.vs-wrap{max-width:1450px;margin:auto;padding:clamp(1rem,4cqw,3rem)}.vs-intro{margin-bottom:1.7rem}.vs-intro p{max-width:66ch}
.vs-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:1rem}
.vs-columns{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);gap:1rem;align-items:start}
.vs-panel,.vs-card,.vs-preset{background:var(--vs-white);border:1px solid #c7ceec;padding:clamp(.9rem,2cqw,1.45rem)}
.vs-panel img{aspect-ratio:1.75;margin-bottom:1rem}
.vs-presets,.vs-planner{margin-bottom:1.7rem}.vs-presets>h2,.vs-planner>h2{margin-bottom:1rem}
.vs-toolbar,.vs-slots,.vs-footer,.vs-inputs{display:flex;gap:.75rem;flex-wrap:wrap;align-items:end}.vs-toolbar,.vs-slots{margin:0 0 1rem}.vs-inputs>label{flex:1 1 130px}
.vs-footer{background:var(--vs-ink);color:white;padding:1.5rem clamp(1rem,4cqw,3rem);align-items:center}.vs-footer small{margin-left:auto}
.volume-studio label{display:grid;gap:.3rem;font-weight:650}.volume-studio label.vs-check{display:flex;align-items:center;gap:.65rem}
.volume-studio input:not([type=checkbox]),.volume-studio select,.volume-studio textarea{background:var(--vs-white);color:var(--vs-ink);border:1px solid #7f8ab1;border-radius:0;padding:.5rem;font:inherit;width:100%;min-height:44px}
.volume-studio fieldset{border:1px solid #c7ceec;margin:1rem 0 0;padding:.8rem;display:grid;gap:.65rem;min-width:0}
.volume-studio legend{font-weight:800}.volume-studio [data-vs-suggestions]{display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:.7rem}
.vs-timeline{list-style:none;padding:.25rem 0 .25rem .8rem;margin:.8rem 0;border-left:3px solid #8b9ffa;display:grid;gap:.35rem}
.vs-timeline li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) auto;gap:.4rem;background:var(--vs-paper);padding:.55rem}
.vs-timeline [data-phase=shoot]{background:var(--vs-blue);color:white}.vs-timeline span{font-size:.9em}
.vs-total{font-weight:800;font-size:1.22rem}.vs-message:not(:empty){padding:.75rem;background:#fff0f2;color:#8d172e;margin:.6rem 0;border-left:3px solid var(--vs-red)}
.vs-specs div{display:flex;gap:.8rem;justify-content:space-between;border-bottom:1px solid #d6dcf0;padding:.45rem 0}.vs-specs dd{font-weight:750;margin:0;text-align:right}
.vs-scroll{overflow:auto}.vs-scroll table{border-collapse:collapse;width:100%;background:var(--vs-white)}.vs-scroll :is(th,td){padding:.65rem;border:1px solid #d6dcf0;text-align:left}
.vs-plan{margin:1rem 0}.vs-plan svg{width:min(100%,300px);display:block}.vs-mobile-booking{display:none}
@container(max-width:930px){.vs-nav{display:none}.vs-menu{display:block;order:3}.vs-menu nav{position:absolute;right:1rem;z-index:2;padding:.75rem;background:var(--vs-ink);display:grid;gap:.8rem}.vs-menu summary{cursor:pointer}.vs-book{display:none}.vs-availability{grid-template-columns:repeat(4,minmax(0,1fr))}.vs-availability-copy{grid-column:1/-1}}
@container(max-width:600px){.vs-hero{min-height:330px;align-items:end}.vs-hero>img{width:100%}.vs-hero::before{clip-path:none;background:linear-gradient(0deg,#13182f 3%,#13182f9c 55%,transparent)}.vs-hero::after{display:none}.vs-hero-copy{width:100%;padding:1.15rem}.vs-hero-copy h1{font-size:clamp(2.35rem,11cqw,3.5rem)}.vs-hero-copy .vs-button,.vs-planner button[type=submit],[data-vs-request] button[type=submit]{width:100%}.vs-availability{grid-template-columns:repeat(2,minmax(0,1fr))}.vs-columns{grid-template-columns:1fr}.vs-mobile-booking{display:block}.vs-footer small{margin-left:0}}
`,S="volume-studio",qe=[["","Book the whole set","Забронируйте съёмочную смену","Rentable photo and filming spaces for brands and production teams.","Павильоны для фото- и видеосъёмок брендов и продакшен-команд."],["studios","Studio availability","Доступность павильонов","From the menu, filter stages by production type and crew size.","Откройте каталог из меню и подберите павильон по типу съёмки и размеру команды."],["compare","Compare stages","Сравнение павильонов","From the studio catalogue, compare capacity, access and rates.","Сравните вместимость, разгрузку и тарифы павильонов из каталога."],["equipment","Equipment","Оборудование","From the menu, explore lighting, cameras and grip packages.","Откройте меню и подберите свет, камеры и съёмочную оснастку."],["services","Production services","Услуги для съёмки","From the menu, add crew, art or production support.","Выберите команду, декорации и поддержку продакшена из меню."],["calendar","Production calendar","Календарь съёмок","From a studio page, choose a demo date and start time.","Со страницы павильона выберите демонстрационную дату и время начала."],["booking","Production booking","Конструктор смены","From a studio or preset, plan setup, shoot and strike in one timeline.","Из карточки или сценария запланируйте монтаж, съёмку и демонтаж на одной шкале."],["estimate","Production estimate","Смета съёмки","From the planner, review itemised fees and check availability.","Из конструктора проверьте расшифровку стоимости и доступность."],["request","Guest request","Гостевая заявка","From the estimate, submit a demo hold request as a guest.","Из сметы отправьте демонстрационную заявку без регистрации."],["confirmation","Request status","Статус заявки","After submission, follow the request or simulate the next status.","После отправки отслеживайте заявку или проверьте следующий статус в демо."],["account","Production account","Кабинет продюсера","From the footer, open recent requests saved in this browser.","Из нижнего меню откройте недавние заявки, сохранённые в браузере."],["history","Request history","История заявок","From the account, open a previous request or copy its shift.","Из кабинета откройте заявку или повторите её параметры."],["rules","Booking rules","Правила бронирования","From the footer, review timetable, rates and hold rules.","Из нижнего меню проверьте правила времени, тарифа и резерва."],["help","Help","Помощь","From the footer, find answers about requests, access and changes.","Из нижнего меню найдите ответы о заявке, доступе и переносе."]],$=[["studio-a","Studio A","Павильон A","White cyclorama and overhead lighting grid.","Белая циклорама и подвесная световая ферма.","cyc",4300,7,35,145,"24 × 17 m","24 × 17 м",!0],["studio-b","Studio B","Павильон B","Daylight loft with tall industrial windows.","Светлый лофт с высокими промышленными окнами.","daylight",3200,5,24,110,"21 × 14 m","21 × 14 м",!1],["studio-c","Studio C","Павильон C","Black-box stage with blackout curtains and acoustic treatment.","Тёмный павильон с затемнением и акустической отделкой.","blackout",2800,6,28,125,"20 × 13 m","20 × 13 м",!0],["studio-d","Studio D","Павильон D","Large daylight warehouse with drive-in access.","Большой зал с верхним светом и въездом для транспорта.","daylight",5e3,9,55,180,"29 × 16 m","29 × 16 м",!0]],ee=[["light","LED lighting kit","Комплект LED-света","Two fixtures, softboxes and stands.","Два источника, софтбоксы и стойки.",85,2,"light-pro",""],["light-pro","High-output lighting kit","Комплект мощного света","High-output fixtures and diffusion.","Мощные источники и рассеиватели.",135,3,"",""],["camera","Cinema camera kit","Комплект кинокамеры","Cinema body, basic lenses and monitors.","Камера, базовая оптика и мониторы.",245,2,"","cyc,blackout"],["grip","Grip package","Комплект оснастки","C-stands, clamps and sandbags.","С-стойки, зажимы и мешки с песком.",55,5,"",""]],te=[["crew","Lighting technician","Гафер","On-set support to set and adjust studio lighting.","Монтаж и настройка света на площадке.",220],["set","Set preparation","Подготовка декораций","Studio preparation to match your production brief.","Подготовка павильона по вашему брифу.",165],["support","Production assistant","Ассистент продакшена","Help with arrivals, equipment hand-off and wrap.","Помощь с заездом, выдачей техники и завершением смены.",140]],ae=xe+`
;(() => {`+Ae+`
})();`;function Se(e){const o=(i,l,c,m="text",u=!1)=>({key:i,label:e(l,c),type:m,localized:u,required:!1}),p=o("title","Name","Название","text",!0),g=o("summary","Description","Описание","richtext",!0),r=(i,l,c)=>o(i,l,c,"number"),a=(i,l,c,m,u)=>({id:"volume-"+i,kind:"generic",label:e(l,c),fields:m,items:u}),s=(i,l)=>({id:i,slug:i,draft:!1,data:l}),f=(i,l,c)=>({src:"/assets/img/volume-"+i+".webp",alt:e(l,c),width:836,height:470}),A=[...$.map(([i,l,c,m,u])=>["stage-"+i,l,c,m,u]),...ee.map(([i,l,c,m,u])=>["gear-"+i,l,c,m,u]),...te.map(([i,l,c,m,u])=>["service-"+i,l,c,m,u])];return{id:S,name:"VOLUME STUDIO",preset:"paper",noHeader:!0,org:{email:"",phone:""},forms:[{id:"volume-request",endpoint:"",notifyEmail:"",submitLabel:{},successMessage:e("Request received.","Заявка получена."),fields:[{name:"name",type:"text",label:e("Name","Имя"),required:!0,maxLength:120},{name:"company",type:"text",label:e("Company","Компания"),required:!1,maxLength:120},{name:"email",type:"email",label:e("Email","Электронная почта"),required:!0,maxLength:160},{name:"notes",type:"textarea",label:e("Comment","Комментарий"),required:!1,maxLength:600},{name:"studio",type:"text",label:e("Studio","Павильон"),required:!1,maxLength:160},{name:"date",type:"text",label:e("Date","Дата"),required:!1,maxLength:40},{name:"start",type:"text",label:e("Start time","Начало"),required:!1,maxLength:20},{name:"estimate",type:"text",label:e("Estimate","Расчёт"),required:!1,maxLength:60}]}],themePatch:{colors:{background:"#EDF0FF",surface:"#FFFFFF",text:"#13182F",primary:"#243FEA",accent:"#F54055",secondary:"#DCE2FF",muted:"#505B76"}},nav:[["/studios","Studios","Павильоны"],["/equipment","Equipment","Оборудование"],["/services","Production services","Услуги для съёмки"],["/booking","Book a studio","Забронировать"]],pages:[...qe,...A].map(([i,l,c,m,u])=>({slug:i,title:[l,c],description:[m,u],sections:[["hero",{variant:S,props:{volumeView:i,heading:e(l,c),subheading:e(m,u),...i===""?{image:f("studio-a","White cyclorama stage","Павильон с белой циклорамой"),volumeAction:e("Build a production booking","Собрать съёмочную смену")}:{},...i==="request"?{volumeAction:e("Request a hold","Запросить резерв")}:{}}}]]})),collections:[a("studios","Studios","Павильоны",[p,g,o("image","Photo","Фото","image"),o("kind","Stage type (cyc, daylight, blackout)","Тип (cyc, daylight, blackout)"),r("area","Area, sq ft","Площадь, кв. фт"),r("height","Height, m","Высота, м"),r("crew","Crew capacity","Лимит команды"),r("rate","Hourly rate, USD","Часовой тариф, USD"),o("dimensions","Floor plan dimensions","Размеры плана","text",!0),o("access","Load-in","Разгрузка","text",!0),o("included","Included equipment","Включённая техника","text",!0)],$.map(([i,l,c,m,u,k,d,h,E,q,V,N,O])=>s(i,{title:e(l,c),summary:e(m,u),image:f(i,l,c),kind:k,area:d,height:h,crew:E,rate:q,dimensions:e(V,N),access:O?e("Drive-in / ground floor","Въезд с уровня земли"):e("Freight lift / book access","Грузовой лифт по записи"),included:e("Basic stands, power and Wi-Fi","Базовые стойки, питание и Wi-Fi")}))),a("gear","Equipment","Оборудование",[p,g,r("price","Price per unit per shift","Цена за единицу на смену"),r("stock","Demo stock","Демо-остаток"),o("replacement","Replacement slug","Ключ аналога"),o("kinds","Compatible stage types","Совместимые типы павильонов")],ee.map(([i,l,c,m,u,k,d,h,E])=>s(i,{title:e(l,c),summary:e(m,u),price:k,stock:d,replacement:h,kinds:E}))),a("services","Services","Услуги",[p,g,r("price","Per shift, USD","За смену, USD")],te.map(([i,l,c,m,u,k])=>s(i,{title:e(l,c),summary:e(m,u),price:k}))),a("presets","Production presets","Сценарии съёмки",[p,o("studio","Studio slug","Ключ павильона"),o("gear","Equipment slug","Ключ оборудования"),r("setup","Setup hours","Монтаж, ч"),r("shoot","Shoot hours","Съёмка, ч"),r("strike","Strike hours","Демонтаж, ч")],[s("product",{title:e("Product photography","Предметная съёмка"),studio:"studio-a",gear:"light",setup:1,shoot:4,strike:1}),s("commercial",{title:e("Commercial shoot","Рекламный ролик"),studio:"studio-c",gear:"camera",setup:2,shoot:6,strike:1}),s("fashion",{title:e("Fashion catalogue","Каталог одежды"),studio:"studio-b",gear:"grip",setup:1,shoot:6,strike:1})]),a("rules","Booking & statuses","Бронирование и статусы",[p,g,r("minimum","Minimum shift, hours","Минимальная смена, ч"),r("opening","Opening hour","Час открытия"),r("closing","Closing hour","Час закрытия"),r("premiumAfter","Surcharge starts at hour","Час начала доплаты"),r("premium","Surcharge per hour, USD","Часовая доплата, USD"),r("holdHours","Hold validity, hours","Срок резерва, ч"),o("requested","Request label","Статус заявки","text",!0),o("held","Hold label","Статус резерва","text",!0),o("confirmed","Confirmed label","Статус подтверждения","text",!0)],[s("standard",{title:e("Standard booking","Стандартное бронирование"),summary:e("A shift covers setup, shooting and strike. Parking and load-in should be coordinated before arrival.","Смена включает монтаж, съёмку и демонтаж. Парковку и разгрузку согласуйте до приезда."),minimum:4,opening:7,closing:23,premiumAfter:20,premium:55,holdHours:24,requested:e("Request received","Заявка получена"),held:e("Temporary hold","Временный резерв"),confirmed:e("Confirmed","Подтверждено")})]),a("blocks","Calendar blocks","Занятые интервалы",[p,o("studio","Studio slug","Ключ павильона"),r("weekday","Weekday (0–6, Sunday = 0)","День недели (0–6, вс = 0)"),o("date","Specific date (YYYY-MM-DD, optional)","Дата (ГГГГ-ММ-ДД, необязательно)"),r("start","Start hour","Час начала"),r("end","End hour","Час окончания")],[s("stage-a-saturday",{title:e("Recurring Saturday block","Занято по субботам"),studio:"studio-a",weekday:6,start:12,end:16}),s("stage-c-daily",{title:e("Recurring studio block","Ежедневный интервал"),studio:"studio-c",weekday:-1,start:9,end:12})])]}}function ze(e){const o=e?.locales?.[0]==="ru"?"ru":"en",p=ye(Se,{...e,locales:[o,o==="ru"?"en":"ru"]});p.layout.footer=null;for(const[g,r]of Object.entries(D))p.assets.push({path:"/assets/img/volume-"+g+".webp",mime:"image/webp",data:r});for(const g of p.pages)["calendar","booking","estimate","request","confirmation","account","history"].includes(g.slug)&&(g.noindex=!0);return p}function Me(){if(F.hero.variants.includes(S))return;const e=G.hero,o=J(ke,we,se,ae);G.hero=(p,g)=>p.variant===S?o(p,g):e(p,g),F.hero.variants.splice(1,0,S),F.hero.fields.push({key:"volumeAction",label:{en:"Primary action",ru:"Главное действие"},kind:"text",variants:[S]}),_.hero=new Set([..._.hero??[],S])}function Fe(e){const o="lib/core/sections/library.ts",p=e.get(o),g="  if (s.hidden) return null;";if(typeof p!="string"||!p.includes(g))throw new Error("Next.js renderer is incompatible with VOLUME STUDIO");e.set(o,`import { renderVolume } from './volume.mjs';
`+p.replace(g,g+`
  if (s.type === 'hero' && s.variant === 'volume-studio') return renderVolume(s, ctx);`)),e.set("lib/core/sections/volume.mjs",`import { h, raw } from '../render/vnode';
export const renderVolume = (`+J.toString()+`)(h, raw, '', '');
`),e.set("lib/core/sections/volume.d.mts",`import type { Section } from '../schema';
import type { RenderCtx } from '../render/context';
import type { VNode } from '../render/vnode';
export function renderVolume(section: Section, context: RenderCtx): VNode;
`),e.set("app/globals.css",String(e.get("app/globals.css"))+`
`+se),e.set("public/site.js",String(e.get("public/site.js"))+`
;`+ae)}export{Fe as addVolumeToNext,ze as buildVolume,Me as registerVolume};
