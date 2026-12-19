export function runOrbitPulse(){
  for(const root of document.querySelectorAll('.orbit-pulse:not([data-ready])')){
    root.dataset.ready='true';
    'use strict';
    const $=id=>root.querySelector('#'+id);
    // Section lang follows the page locale: Russian or English messages.
    const ru=(root.lang||'ru').startsWith('ru'),T=(r,e)=>ru?r:e;
    const canvas=$('globe'),gesture=$('gesture');
    const ctx=canvas.getContext('2d');
    const radians=Math.PI/180, tau=2*Math.PI;
    const wrap=angle=>((angle+180)%360+360)%360-180;
    const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
    const demoNodes=[
     {id:'JKT',name:'Jakarta Hub',lat:-6.20,lon:106.85,category:'Asia-Pacific'},
     {id:'TYO',name:'Tokyo Relay',lat:35.68,lon:139.69,category:'Asia-Pacific'},
     {id:'SGP',name:'Singapore Loop',lat:1.35,lon:103.82,category:'Asia-Pacific'},
     {id:'MEL',name:'Melbourne Array',lat:-37.81,lon:144.96,category:'Asia-Pacific'},
     {id:'HEL',name:'Helsinki Link',lat:60.17,lon:24.94,category:'Eurasia'},
     {id:'LIS',name:'Lisbon Coast',lat:38.72,lon:-9.14,category:'Eurasia'},
     {id:'NBO',name:'Nairobi Meridian',lat:-1.29,lon:36.82,category:'Africa'},
     {id:'CPT',name:'Cape Town Station',lat:-33.92,lon:18.42,category:'Africa'},
     {id:'MEX',name:'Mexico City Mesh',lat:19.43,lon:-99.13,category:'Americas'},
     {id:'YVR',name:'Vancouver Dock',lat:49.28,lon:-123.12,category:'Americas'},
     {id:'REC',name:'Recife Collective',lat:-8.05,lon:-34.88,category:'Community'},
     {id:'AKL',name:'Auckland Beacon',lat:-36.85,lon:174.76,category:'Community'}
    ];
    const descriptions={
     JKT:'Узел архипелага для подборок городских инициатив и встреч.',
     TYO:'Точка ночной редакции и независимых студийных сессий.',
     SGP:'Региональный узел культурных маршрутов и встреч.',
     MEL:'Лаборатория материалов о дизайне города и архитектуре.',
     HEL:'Северный узел о свете, зимнем городе и звуковом ландшафте.',
     LIS:'Подборки прибрежных маршрутов и местных команд.',
     NBO:'Истории о мобильности и проектах городских сообществ.',
     CPT:'Городская культура и маршруты у воды.',
     MEX:'Независимые проекты, карты районов и полевые заметки.',
     YVR:'Материалы о портах и городской набережной.',
     REC:'Локальные истории о районах, событиях и культурных проектах.',
     AKL:'Точка сообщества с подборкой событий и проектов вокруг гавани.'
    };
    let nodes=demoNodes.map(node=>({...node,description:descriptions[node.id],audioUrl:''}));
    // Generalized coast outlines in longitude–latitude order.
    const land=[
     [[-168,66],[-157,72],[-140,70],[-126,73],[-114,69],[-96,74],[-86,72],[-83,65],[-72,63],[-63,58],[-59,52],[-69,47],[-75,40],[-81,32],[-81,25],[-90,29],[-97,26],[-95,19],[-86,21],[-83,10],[-78,9],[-83,15],[-94,16],[-105,22],[-115,30],[-123,43],[-128,51],[-138,58],[-151,59],[-163,55]],
     [[-79,9],[-72,12],[-61,9],[-49,1],[-35,-6],[-40,-19],[-48,-28],[-54,-35],[-62,-41],[-68,-55],[-74,-50],[-75,-38],[-70,-24],[-77,-13],[-81,-5]],
     [[-74,60],[-62,61],[-49,60],[-39,65],[-24,72],[-18,80],[-35,83],[-59,82],[-71,77]],
     [[-10,36],[-10,44],[-2,49],[8,54],[21,56],[23,61],[15,66],[23,72],[39,71],[54,69],[67,75],[98,77],[125,73],[146,72],[165,69],[180,67],[178,60],[162,58],[153,50],[141,48],[137,43],[131,39],[123,40],[121,31],[109,21],[105,12],[103,2],[99,7],[97,17],[91,22],[83,18],[78,8],[73,17],[69,24],[59,26],[51,28],[49,22],[42,13],[37,19],[34,29],[29,32],[25,39],[17,40],[8,44],[0,43],[-6,36]],
     [[-17,15],[-12,29],[-5,36],[13,36],[24,32],[34,31],[36,22],[44,12],[51,11],[43,0],[39,-10],[36,-22],[27,-34],[18,-35],[12,-25],[9,-12],[12,-5],[8,4],[-2,5],[-10,7]],
     [[112,-22],[115,-34],[124,-35],[135,-34],[146,-39],[153,-29],[153,-18],[146,-13],[142,-10],[137,-16],[130,-13],[121,-17]],
     [[95,5],[102,1],[107,-6],[114,-7],[116,-9],[108,-8],[101,-5]],
     [[108,7],[117,7],[120,0],[115,-4],[109,-2]],
     [[130,-2],[138,0],[149,-6],[152,-9],[143,-9],[137,-7]],
     [[127,31],[132,34],[137,37],[141,43],[145,45],[144,39],[138,34],[131,31]],
     [[-10,51],[-7,55],[-4,59],[0,56],[2,52],[-4,50]],
     [[47,-13],[51,-16],[49,-24],[44,-26],[43,-20]],
     [[166,-46],[173,-41],[178,-36],[177,-41],[170,-46]],
     [[-180,67],[-168,66],[-160,62],[-171,60],[-180,61]],
     [[-180,-74],[-150,-74],[-110,-74],[-75,-70],[-61,-65],[-57,-73],[-35,-78],[0,-71],[40,-69],[85,-68],[130,-67],[180,-73],[180,-90],[-180,-90]]
    ];
    function vector(lat,lon){
     const p=lat*radians,l=lon*radians,c=Math.cos(p);
     return [c*Math.cos(l),Math.sin(p),c*Math.sin(l)];
    }
    function inside(x,y,polygon){
     let hit=false;
     for(let i=0,j=polygon.length-1;i<polygon.length;j=i++){
      const [xi,yi]=polygon[i],[xj,yj]=polygon[j];
      if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)hit=!hit;
     }
     return hit;
    }
    const points=[];
    for(let lat=-87;lat<=84;lat+=1.8){
     const step=1.8/Math.max(.2,Math.cos(lat*radians));
     for(let lon=-180+(Math.round((lat+87)/1.8)%2)*step/2;lon<180;lon+=step){
      if(land.some(p=>inside(lon,lat,p)))points.push(vector(lat,lon));
     }
    }
    const grid=[];
    for(let lat=-60;lat<=60;lat+=30)grid.push(Array.from({length:121},(_,i)=>vector(lat,-180+3*i)));
    for(let lon=-180;lon<180;lon+=30)grid.push(Array.from({length:61},(_,i)=>vector(-90+3*i,lon)));
    const coast=land.map(poly=>poly.flatMap(([lon,lat],i)=>{
     const [endLon,endLat]=poly[(i+1)%poly.length];
     const n=Math.max(1,Math.ceil(Math.max(Math.abs(endLon-lon),Math.abs(endLat-lat))/3));
     if(Math.abs(endLon-lon)>=359)return [vector(lat,lon)];
     return Array.from({length:n},(_,j)=>vector(lat+(endLat-lat)*j/n,lon+(endLon-lon)*j/n));
    }));
    const initial={lat:11,lon:115,zoom:1};
    const camera={...initial};
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const settingsKey='site-orbit-pulse-preferences-v1';
    function readSettings(){
     try{
      const value=JSON.parse(window.localStorage.getItem(settingsKey));
      if(value&&typeof value==='object'&&!Array.isArray(value))return value;
     }catch{}
     return {};
    }
    function saveSettings(){
     try{window.localStorage.setItem(settingsKey,JSON.stringify({motion,volume:Number($('volume').value)}))}catch{}
    }
    function readNodeLink(){
     try{
      const url=new URL(location.href);
      return /^https?:$/.test(url.protocol)?url.searchParams.get('node'):null;
     }catch{return null}
    }
    function saveNodeLink(node){
     try{
      const url=new URL(location.href);
      if(!/^https?:$/.test(url.protocol))return;
      url.searchParams.set('node',node.id);
      if(url.href!==location.href)history.replaceState(history.state,'',url.href);
     }catch{}
    }
    const settings=readSettings();
    let motion=!reduced.matches&&settings.motion!==false,spinning=motion,selected=nodes[0],target=null,drag=null,frame=0,last=0;
    let width=0,height=0,geometry=null,visible=[];
    let background=null,backdropKey='';
    const refs=new Map();
    let filtered=nodes,category='';
    function renderNodes(){
     refs.clear();$('nodes').replaceChildren();
     for(const node of nodes){
     const button=document.createElement('button');button.type='button';button.className='node';
     const label=document.createElement('strong');label.textContent=node.name;
     const code=document.createElement('span');code.textContent=node.id;
     button.append(label,code);button.addEventListener('click',()=>focusNode(node));
     refs.set(node.id,button);$('nodes').append(button);
    }
    $('node-count').textContent=T('Узлов: ','Nodes: ')+nodes.length;
    }
    function coord(number,positive,negative){return Math.abs(number).toFixed(2)+'° '+(number<0?negative:positive)}
    function showSelected(){
     $('inspector').hidden=!selected;$('no-selection').hidden=!!selected;
     for(const [id,button] of refs)button.setAttribute('aria-pressed',String(id===selected?.id));
     if(!selected)return;
     $('selected-name').textContent=selected.name;
     $('selected-category').textContent=selected.category+' · '+selected.id;
     $('selected-coordinates').textContent=coord(selected.lat,'N','S')+' · '+coord(selected.lon,'E','W');
     $('latitude').textContent=selected.lat.toFixed(2);$('longitude').textContent=selected.lon.toFixed(2);
     $('description').textContent=selected.description;
     if(!playing&&!pending)$('audio-status').textContent=selected.audioUrl?T('Внешний источник доступен по кнопке.','An external source is available from the button.'):T('Синтезированный сигнал доступен по кнопке.','A synthesised signal is available from the button.');
    }
    function setSpin(value){spinning=value&&motion;$('spin').setAttribute('aria-pressed',String(spinning));requestDraw()}
    function viewSize(){
     const dpr=Math.min(devicePixelRatio||1,2);
     width=canvas.clientWidth;height=canvas.clientHeight;
     const bw=Math.round(width*dpr),bh=Math.round(height*dpr);
     if(!bw||!bh)return;
     if(canvas.width!==bw||canvas.height!==bh){canvas.width=bw;canvas.height=bh}
     ctx.setTransform(bw/width,0,0,bh/height,0,0);requestDraw();
    }
    function requestDraw(){if(ctx&&!frame&&!document.hidden)frame=requestAnimationFrame(tick)}
    function tick(now){
     frame=0;
     const step=last?Math.min((now-last)/1000,.05):0;last=now;
     if(target){
      const factor=1-Math.exp(-8*step),delta=wrap(target.lon-camera.lon);
      camera.lon=wrap(camera.lon+delta*factor);camera.lat+=(target.lat-camera.lat)*factor;
      if(Math.abs(delta)<.18&&Math.abs(target.lat-camera.lat)<.18){Object.assign(camera,target);target=null}
     }else if(spinning&&!drag)camera.lon=wrap(camera.lon+3.8*step);
     draw();
     if(target||(spinning&&!drag))requestDraw();else last=0;
    }
    function draw(){
     if(!width||!height)return;
     const r=Math.min(width*.40,height*.414)*camera.zoom,cx=width/2,cy=height*.53;
     if(!geometry||geometry.r!==r||geometry.cx!==cx||geometry.cy!==cy){
      Object.assign(gesture.style,{left:(cx-r)+'px',top:(cy-r)+'px',width:(2*r)+'px',height:(2*r)+'px'});
     }
     geometry={r,cx,cy};
     const phi=camera.lat*radians,theta=camera.lon*radians;
     const cp=Math.cos(phi),sp=Math.sin(phi),ct=Math.cos(theta),st=Math.sin(theta);
     function project(v){
      const facing=ct*v[0]+st*v[2],x=ct*v[2]-st*v[0];
      return [cx+r*x,cy-r*(cp*v[1]-sp*facing),cp*facing+sp*v[1]];
     }
     ctx.clearRect(0,0,width,height);
     const key=[cx,cy,r].join(',');
     if(key!==backdropKey){
      background=ctx.createRadialGradient(cx-r*.28,cy-r*.36,0,cx,cy,r*1.04);
      background.addColorStop(0,'#183b65');background.addColorStop(.68,'#0c2039');background.addColorStop(1,'#080e1b');
      backdropKey=key;
     }
     ctx.lineWidth=1;ctx.strokeStyle='#365477';
     ctx.beginPath();ctx.ellipse(cx,cy,r*1.1,r*.45,-.24,0,tau);ctx.stroke();
     ctx.beginPath();ctx.arc(cx,cy,r,0,tau);ctx.fillStyle=background;ctx.fill();
     ctx.save();ctx.clip();
     function trace(lines,color){
      ctx.strokeStyle=color;ctx.beginPath();
      for(const line of lines){
       let started=false;
       for(const v of line){
        const [x,y,z]=project(v);
        if(z<=0){started=false;continue}
        if(started)ctx.lineTo(x,y);else ctx.moveTo(x,y);
        started=true;
       }
      }
      ctx.stroke();
     }
     trace(grid,'#43658688');trace(coast,'#509dff99');
     ctx.fillStyle='#58afe3';const dot=clamp(r/245,.65,1.5);
     for(const v of points){
      const [x,y,z]=project(v);
      if(z>.01){ctx.globalAlpha=.22+z*.55;ctx.fillRect(x,y,dot,dot)}
     }
     ctx.restore();ctx.globalAlpha=1;
     ctx.strokeStyle='#569bff';ctx.shadowColor=config.palette.cobalt;ctx.shadowBlur=12;ctx.lineWidth=1.5;
     ctx.beginPath();ctx.arc(cx,cy,r,0,tau);ctx.stroke();ctx.shadowBlur=0;
     visible=[];
     for(const node of filtered){
      const [x,y,z]=project(vector(node.lat,node.lon));
      if(z<=.07||x<0||x>width||y<0||y>height)continue;
      visible.push({node,x,y,z});
     }
     for(const {node,x,y} of [...visible].sort((a,b)=>Number(a.node===selected)-Number(b.node===selected))){
      const active=node===selected,color=active?config.palette.amber:config.palette.emerald;
      ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=active?2:1;
      ctx.beginPath();ctx.arc(x,y,active?12:7,0,tau);ctx.stroke();
      ctx.shadowBlur=active?17:9;ctx.shadowColor=color;ctx.beginPath();ctx.arc(x,y,active?5:2.7,0,tau);ctx.fill();ctx.shadowBlur=0;
     }
     $('orientation').textContent=coord(camera.lat,'N','S')+' / '+coord(camera.lon,'E','W');
    }
    function focusNode(node,user=true){
     if(node!==selected)stopAudio();
     selected=node;showSelected();setSpin(false);
     if(user){saveNodeLink(node);beep()}
     const next={lat:clamp(node.lat,-85,85),lon:node.lon};
     if(!motion){Object.assign(camera,next);target=null}else target=next;
     requestDraw();
    }
    function zoomBy(change){
     camera.zoom=clamp(Math.round((camera.zoom+change)*100)/100,.7,1.45);syncZoom();requestDraw();
    }
    function syncZoom(){
     $('zoom').value=Math.round(camera.zoom*100)+'%';
     $('zoom-out').disabled=camera.zoom<=.7||!ctx;
     $('zoom-in').disabled=camera.zoom>=1.45||!ctx;
    }
    $('zoom-out').onclick=()=>zoomBy(-.15);
    $('zoom-in').onclick=()=>zoomBy(.15);
    $('spin').onclick=()=>{target=null;setSpin(!spinning)};
    $('reset').onclick=()=>{
     Object.assign(camera,initial);target=null;showSelected();syncZoom();requestDraw();
    };
    function canvasPoint(event){
     const box=canvas.getBoundingClientRect();
     return {x:(event.clientX-box.left)*canvas.clientWidth/(box.width||1),y:(event.clientY-box.top)*canvas.clientHeight/(box.height||1)};
    }
    gesture.addEventListener('pointerdown',event=>{
     if(drag||!event.isPrimary||event.button!==0)return;
     const {x,y}=canvasPoint(event);
     if(!geometry||Math.hypot(x-geometry.cx,y-geometry.cy)>geometry.r+22)return;
     target=null;drag={id:event.pointerId,lastX:x,lastY:y,x,y,moved:false};
     try{gesture.setPointerCapture(event.pointerId)}catch{}
     gesture.classList.add('dragging');requestDraw();
    });
    gesture.addEventListener('pointermove',event=>{
     if(!drag||event.pointerId!==drag.id)return;
     const {x,y}=canvasPoint(event);
     if(!drag.moved&&Math.hypot(x-drag.x,y-drag.y)>5)drag.moved=true;
     if(!drag.moved)return;
     const sensitivity=55/(geometry?.r||160);
     camera.lon=wrap(camera.lon-(x-drag.lastX)*sensitivity);
     camera.lat=clamp(camera.lat+(y-drag.lastY)*sensitivity,-85,85);
     drag.lastX=x;drag.lastY=y;requestDraw();
    });
    function release(event,select){
     if(!drag||drag.id!==event.pointerId)return;
     const moved=drag.moved;drag=null;gesture.classList.remove('dragging');
     if(select&&!moved){
      const {x,y}=canvasPoint(event);
      let hit=null,best=22;
      for(const item of visible){
       const distance=Math.hypot(item.x-x,item.y-y);
       if(distance<=best){hit=item;best=distance}
      }
      if(hit)focusNode(hit.node);
     }
     requestDraw();
    }
    gesture.addEventListener('pointerup',e=>release(e,true));
    gesture.addEventListener('pointercancel',e=>release(e,false));
    gesture.addEventListener('lostpointercapture',e=>release(e,false));
    canvas.addEventListener('keydown',event=>{
     const direction={ArrowLeft:[0,-12],ArrowRight:[0,12],ArrowUp:[10,0],ArrowDown:[-10,0]}[event.key];
     if(direction){
      event.preventDefault();target=null;setSpin(false);
      camera.lat=clamp(camera.lat+direction[0],-85,85);camera.lon=wrap(camera.lon+direction[1]);requestDraw();
     }else if(['+','=','-'].includes(event.key)){event.preventDefault();zoomBy(event.key==='-'?-.15:.15)}
    });
    const reduceChanged=()=>{if(reduced.matches)setMotion(false)};
    if(reduced.addEventListener)reduced.addEventListener('change',reduceChanged);else reduced.addListener(reduceChanged);
    document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){cancelAnimationFrame(frame);frame=0}else requestDraw()});
    const catalogMeta={id:'orbit-pulse-explorer',name:'ORBIT PULSE EXPLORER',category:'media',secondaryCategory:'agency',featured:true};
    const config={brand:'ORBIT PULSE EXPLORER',palette:{bgDeep:'#0B101B',surface:'#111827',emerald:'#00E676',cobalt:'#2979FF',amber:'#FFAB00',textMain:'#F8FAFC'},
     nodes,cta:{label:T('Открыть паспорт узла','Open node passport'),note:T('Координаты можно перенести в карту или каталог.','Coordinates can be copied into a map or catalogue.')}};
    const labels={bgDeep:'bg-deep',surface:'surface',emerald:'emerald',cobalt:'cobalt',amber:'amber',textMain:'text-main'};
    const text=(v,max)=>typeof v==='string'?v.trim().slice(0,max):'';
    const order=['Asia-Pacific','Eurasia','Africa','Americas','Community'];
    const categories=()=>{const available=new Set(nodes.map(n=>n.category));return [...order.filter(k=>available.delete(k)),...available]};
    const normalize=s=>s.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/−/g,'-');
    function renderFilters(){
     const keys=['',...categories()];
     if(!keys.includes(category))category='';
     $('filters').replaceChildren(...keys.map(key=>{
      const button=document.createElement('button');button.type='button';button.className='control';
      button.textContent=key||T('Все','All');button.dataset.category=key;
      button.onclick=()=>{category=key;refresh(false)};
      return button;
     }));
    }
    function matches(node,q){
     const pair=q.match(/^([+-]?\d+(?:\.\d+)?)[,;\s]+([+-]?\d+(?:\.\d+)?)$/);
     if(pair)return Math.abs(node.lat-Number(pair[1]))<=.75&&Math.abs(wrap(node.lon-Number(pair[2])))<=.75;
     const target=normalize([node.name,node.id,node.category,node.lat,node.lon,coord(node.lat,'N','S'),coord(node.lon,'E','W')].join(' '));
     return q.split(/\s+/).every(word=>target.includes(word));
    }
    function refresh(focusFirst){
     const q=normalize($('search').value.trim());
     filtered=nodes.filter(node=>(!category||node.category===category)&&matches(node,q));
     for(const button of $('filters').children)button.setAttribute('aria-pressed',String(button.dataset.category===category));
     const ids=new Set(filtered.map(node=>node.id));
     for(const [id,button] of refs)button.hidden=!ids.has(id);
     $('results').textContent=filtered.length?T('Видимых узлов: ','Visible nodes: ')+filtered.length+T(' из ',' of ')+nodes.length:T('Узлы не найдены.','No nodes found.');
     $('beacon').disabled=!filtered.length;$('clear').disabled=!$('search').value;
     if(filtered.length&&(focusFirst||!filtered.includes(selected)))focusNode(filtered[0],false);
     else if(!filtered.length){stopAudio();selected=null;target=null;showSelected()}
     else showSelected();
     requestDraw();
    }
    $('search').oninput=()=>refresh(Boolean($('search').value.trim()));
    $('clear').onclick=()=>{$('search').value='';refresh(false);$('search').focus()};
    $('beacon').onclick=()=>{
     const others=filtered.filter(node=>node!==selected),pool=others.length?others:filtered;
     if(pool.length)focusNode(pool[Math.floor(Math.random()*pool.length)]);
    };
    const passport=$('passport');
    $('cta').onclick=()=>{
     if(!selected)return;
     $('passport-title').textContent=selected.name+' · '+selected.id;
     $('passport-info').textContent=selected.description+' '+config.cta.note;
     $('passport-coords').value=selected.lat.toFixed(2)+', '+selected.lon.toFixed(2);
     $('copy-result').textContent='';$('request-status').textContent='';passport.showModal();
    };
    $('close').onclick=()=>passport.close();
    const reqForm=$('node-request');
    reqForm.addEventListener('submit',e=>{
     e.preventDefault();
     const status=$('request-status'),name=reqForm.elements.name.value.trim(),email=reqForm.elements.email.value.trim(),message=reqForm.elements.message.value.trim();
     if(!selected)return;
     if(!name||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.textContent=T('Укажите имя и корректный email.','Enter your name and a valid email.');return}
     const fields={node:selected.name+' · '+selected.id,coordinates:$('passport-coords').value,name,email,message};
     if(reqForm.dataset.lead&&typeof window.siteLead==='function'){
      const button=$('request-send');if(button.disabled)return;
      button.disabled=true;status.textContent=T('Отправляем запрос…','Sending your request…');
      window.siteLead(reqForm,fields)
       .then(()=>{status.textContent=T('Запрос отправлен. Ответим на указанный email.','Request sent. We will reply to the email you gave.');reqForm.reset()},()=>{status.textContent=T('Запрос не отправлен. Попробуйте ещё раз.','Request not sent. Please try again.')})
       .then(()=>{button.disabled=false});
      return;
     }
     status.textContent=T('Предпросмотр: на опубликованном сайте запрос придёт владельцу.','Preview: on the published site this request reaches the owner.');
    });
    passport.addEventListener('close',()=>{if(selected)$('cta').focus()});
    $('copy').onclick=async()=>{
     const input=$('passport-coords'),value=input.value;
     input.focus();input.select();
     try{
      if(document.execCommand('copy')){
       $('copy-result').textContent=T('Координаты скопированы.','Coordinates copied.');
       $('copy').focus();
       return;
      }
     }catch{}
     try{
      if(!navigator.clipboard?.writeText)throw Error('Clipboard unavailable');
      await navigator.clipboard.writeText(value);
      if(passport.open&&input.value===value)$('copy-result').textContent=T('Координаты скопированы.','Coordinates copied.');
     }catch{
      if(!passport.open||input.value!==value)return;
      input.focus();input.select();$('copy-result').textContent=T('Координаты выделены. Их можно скопировать вручную.','Coordinates selected. You can copy them manually.');
     }
    };
    const audio=$('audio'),wave=$('wave'),waveCtx=wave.getContext('2d');
    let ac=null,voice=null,playing=false,pending=false,request=0,externalRequest=0,fx=false,waveFrame=0;
    const volume=Number.isFinite(settings.volume)?clamp(settings.volume,0,100):35;
    $('volume').value=String(volume);audio.volume=volume/100;
    function context(){
     const Audio=window.AudioContext||window.webkitAudioContext;
     if(!Audio)throw Error('Web Audio unavailable');
     return ac||(ac=new Audio());
    }
    function syncPlayer(){
     $('play').textContent=pending?T('Отменить загрузку','Cancel loading'):playing?T('Остановить сигнал','Stop signal'):T('Слушать сигнал','Play signal');
     $('play').setAttribute('aria-pressed',String(playing));
    }
    function drawWave(now=0){
     waveFrame=0;
     if(!waveCtx)return;
     const w=wave.width,h=wave.height,buf=voice?.samples;
     if(buf)voice.analyser.getByteTimeDomainData(buf);
     waveCtx.clearRect(0,0,w,h);waveCtx.strokeStyle=config.palette.emerald;waveCtx.lineWidth=2;
     waveCtx.beginPath();
     for(let i=0;i<=70;i++){
      const x=i*w/70;
      const y=!playing?h/2:buf?h/2+(buf[Math.floor(i*(buf.length-1)/70)]-128)*h/110:h/2+Math.sin(i*.42+now*.006)*Math.sin(i*Math.PI/70)*h*.25;
      if(i===0)waveCtx.moveTo(x,y);else waveCtx.lineTo(x,y);
     }
     waveCtx.stroke();
     if(playing&&motion&&!document.hidden)waveFrame=requestAnimationFrame(drawWave);
    }
    function redrawWave(){cancelAnimationFrame(waveFrame);drawWave()}
    function stopAudio(message=''){
     request++;externalRequest=0;playing=false;pending=false;audio.pause();
     if(audio.hasAttribute('src')){audio.removeAttribute('src');audio.load()}
     if(voice){try{voice.osc.stop();voice.osc.disconnect();voice.gain.disconnect();voice.analyser.disconnect()}catch{}voice=null}
     syncPlayer();redrawWave();if(message)$('audio-status').textContent=message;
    }
    async function startAudio(){
     if(!selected)return;
     const node=selected,token=++request;pending=true;syncPlayer();$('audio-status').textContent=T('Подключение…','Connecting…');
     try{
      if(node.audioUrl){externalRequest=token;audio.src=node.audioUrl;await audio.play()}
      else{
       const engine=context();await engine.resume();if(token!==request)return;
       const osc=engine.createOscillator(),gain=engine.createGain(),analyser=engine.createAnalyser();
       osc.type='sine';osc.frequency.value=145+(Math.round(Math.abs(node.lat)*19+Math.abs(node.lon)*7)%110);
       gain.gain.value=Number($('volume').value)*.001;
       analyser.fftSize=256;osc.connect(gain);gain.connect(engine.destination);osc.connect(analyser);
       voice={osc,gain,analyser,samples:new Uint8Array(analyser.fftSize)};osc.start();
      }
      if(token!==request)return;
      playing=true;pending=false;syncPlayer();redrawWave();
      $('audio-status').textContent=node.audioUrl?T('Внешний источник воспроизводится. Волна иллюстративная.','The external source is playing. The waveform is illustrative.'):T('Воспроизводится синтезированный сигнал.','A synthesised signal is playing.');
     }catch{if(token===request)stopAudio(T('Сигнал недоступен. Проверьте источник или разрешения браузера.','The signal is unavailable. Check the source or browser permissions.'))}
    }
    audio.addEventListener('error',()=>{if(externalRequest&&externalRequest===request)stopAudio(T('Не удалось загрузить внешний источник.','Could not load the external source.'))});
    audio.addEventListener('ended',()=>{if(externalRequest===request)stopAudio(T('Воспроизведение завершено.','Playback finished.'))});
    $('play').onclick=()=>{if(pending||playing)stopAudio(T('Воспроизведение остановлено.','Playback stopped.'));else startAudio()};
    $('volume').oninput=()=>{
     const v=Number($('volume').value)/100;audio.volume=v;
     if(voice)voice.gain.gain.setTargetAtTime(v*.1,ac.currentTime,.02);
     saveSettings();
    };
    function beep(){
     if(!fx)return;
     try{
      const engine=context();
      const play=()=>{if(!fx||engine.state!=='running')return;
       const osc=engine.createOscillator(),gain=engine.createGain(),now=engine.currentTime;
       osc.frequency.value=470;gain.gain.setValueAtTime(.023,now);gain.gain.exponentialRampToValueAtTime(.001,now+.10);
       osc.connect(gain);gain.connect(engine.destination);osc.start(now);osc.stop(now+.11);
       osc.onended=()=>{osc.disconnect();gain.disconnect()};
      };
      if(engine.state==='running')play();else engine.resume().then(play).catch(()=>{});
     }catch{}
    }
    $('fx').onclick=()=>{fx=!fx;$('fx').setAttribute('aria-pressed',String(fx));beep()};
    function setMotion(value){
     motion=value;$('motion').setAttribute('aria-pressed',String(value));$('spin').disabled=!value||!ctx;
     if(!motion){if(target)Object.assign(camera,target);target=null;setSpin(false)}
     requestDraw();redrawWave();
    }
    $('motion').onclick=()=>{setMotion(!motion);saveSettings()};
    document.addEventListener('visibilitychange',redrawWave);
    function safeAudio(value){
     try{
      if(typeof value!=='string'||value.length>2000||!/^https:\/\//i.test(value))return '';
      const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:'';
     }catch{return ''}
    }
    function cleanNodes(entries){
     const ids=new Set(),valid=[];
     for(const n of entries.slice(0,500)){
      if(!n||typeof n!=='object')continue;
      const id=text(n.id,32),name=text(n.name,100);
      if(!/^[a-z0-9_-]+$/i.test(id)||ids.has(id)||!name||!Number.isFinite(n.lat)||!Number.isFinite(n.lon)||Math.abs(n.lat)>90||Math.abs(n.lon)>180)continue;
      ids.add(id);valid.push({id,name,lat:n.lat,lon:n.lon,category:text(n.category,40)||'Community',description:text(n.description,1200),audioUrl:safeAudio(n.audioUrl)});
     }
     return valid;
    }
    function updateConfig(patch){
     if(!patch||typeof patch!=='object'||Array.isArray(patch))return false;
     const brand=text(patch.brand,90);
     if(brand){config.brand=brand;document.title=brand;const parts=brand.match(/^(.*)\s+(\S+)$/),accent=document.createElement('span');accent.textContent=parts?parts[2]:brand;$('brand-title').replaceChildren(...(parts?[document.createTextNode(parts[1]+' '),accent]:[accent]));$('brand-label').textContent=brand}
     if(patch.palette&&typeof patch.palette==='object')for(const [key,css] of Object.entries(labels)){
      const value=patch.palette[key];
      if(typeof value==='string'&&/^#[a-f0-9]{6}$/i.test(value)){config.palette[key]=value;root.style.setProperty('--'+css,value)}
     }
     if(patch.cta&&typeof patch.cta==='object'){
      config.cta.label=text(patch.cta.label,80)||config.cta.label;
      if(typeof patch.cta.note==='string')config.cta.note=text(patch.cta.note,300);
     }
     $('cta').textContent=config.cta.label;
     if(patch.catalogMeta&&typeof patch.catalogMeta==='object'){
      for(const key of ['id','name','category','secondaryCategory']){const value=text(patch.catalogMeta[key],100);if(value)catalogMeta[key]=value}
      if(typeof patch.catalogMeta.featured==='boolean')catalogMeta.featured=patch.catalogMeta.featured;
     }
     if(Array.isArray(patch.nodes)){
      if(passport.open)passport.close();
      const old=selected;stopAudio();nodes=cleanNodes(patch.nodes);config.nodes=nodes;
      selected=nodes.find(n=>n.id===old?.id)||null;
      renderNodes();renderFilters();refresh(false);
      if(selected&&old?.id===selected.id&&(selected.lat!==old.lat||selected.lon!==old.lon))focusNode(selected,false);
     }else requestDraw();
     redrawWave();return true;
    }
    const inherited=window.SiteOrbitPulse?.config;
    const initialConfig={...JSON.parse(root.dataset.config),...inherited};
    window.SiteOrbitPulse={
     get config(){return {brand:config.brand,palette:{...config.palette},nodes:nodes.map(n=>({...n})),cta:{...config.cta}}},
     get catalogMeta(){return {...catalogMeta}},updateConfig
    };
    const readPatch=e=>updateConfig(e.detail?.patch??e.detail);
    window.addEventListener('site:orbitPulseUpdated',readPatch);
    document.addEventListener('site:orbitPulseUpdated',e=>{if(!e.bubbles)readPatch(e)});
    renderNodes();renderFilters();refresh(false);syncZoom();setSpin(spinning);setMotion(motion);
    if(initialConfig)updateConfig(initialConfig);
    const linkedNode=nodes.find(node=>node.id===readNodeLink());
    if(linkedNode)focusNode(linkedNode,false);

    if(ctx){
     if(typeof ResizeObserver==='function')new ResizeObserver(viewSize).observe(canvas);
     else addEventListener('resize',viewSize);
     viewSize();
    }else{
     $('spin').disabled=true;$('reset').disabled=true;
     $('orientation').textContent=T('Canvas недоступен. Используйте список узлов.','Canvas is unavailable. Use the node list.');
    }
  }
}
