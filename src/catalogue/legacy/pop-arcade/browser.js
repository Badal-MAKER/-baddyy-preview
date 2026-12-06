export function runPopArcade(){
  for(const root of document.querySelectorAll('.pop-arcade:not([data-ready])')){
    root.dataset.ready='true';
    'use strict';
    const $=id=>root.querySelector('#'+id);
    const embedded=JSON.parse(root.dataset.config);
    // Section lang follows the page locale: Russian or English messages.
    const ru=(root.lang||'ru').startsWith('ru'),T=(r,e)=>ru?r:e;
    const defaults={
     colors:{yellow:'#FFE600',cyan:'#00E5FF',pink:'#FF2E93',ink:'#111115',paper:'#FFFDF5'},
     tagline:'Выбери направление. Собери идею. Запусти свой проект.',
     chapterTitles:['STUDIO BRAND SHOWCASE','STORY CHAPTERS','MINI-CAPSULE GAME','RELEASES & ARCADE FOOTER'],
     characters:[
     {id:'A-1',name:'Блик',color:'#FFE600',bubble:'Дай мне идею, которую узнают с первого взгляда!',description:'Айдентика: знак, палитра и правила для команды.',stats:'ХАРАКТЕР 90 / ГИБКОСТЬ 80'},
     {id:'B-2',name:'Бит',color:'#00E5FF',bubble:'Сначала движение. Потом эффект.',description:'Моушен: заставки, переходы и анимированные кампании.',stats:'РИТМ 95 / ТОЧНОСТЬ 85'},
     {id:'C-3',name:'Штрих',color:'#FF2E93',bubble:'У каждой кнопки есть работа.',description:'Веб: интерактивные витрины и продуктовые страницы.',stats:'UX 92 / СКОРОСТЬ 88'},
     {id:'D-4',name:'Импульс',color:'#C8FF62',bubble:'Сделаем из запуска событие!',description:'Кампании: игровой промосайт, тизеры и материалы запуска.',stats:'ТЕМП 96 / ОХВАТ 81'}],
     chapters:[
     {title:'Сигнал',lines:['У брифа слишком много голосов. Оставим одну главную мысль.','Мы поняли, для кого проект и какое действие ждём. Теперь — к форме.']},
     {title:'Прототип',lines:['Блик собирает первый кадр. Бит проверяет, как он двигается.','Штрих проверяет путь на телефоне. Лишний шаг вычеркнут.']},
     {title:'Выпуск',lines:['Импульс запускает тестовый релиз. Первые гости уже здесь.','Ход за тобой: зарядить капсулу или открыть работы студии.']}],
     game:{seconds:20,goal:8,count:5,speed:1},
     releases:[
     {title:'Neon Hour',type:'Айдентика',summary:'Графическая система ночной серии концертов.',details:'Три световых мотива, крупный набор и шаблоны афиш. Организаторы меняют состав участников, сохраняя единый ритм серии.'},
     {title:'Soft Reset',type:'Моушен',summary:'Анимированные титры для выставки цифрового искусства.',details:'Титры собираются из коротких циклов разной длины. Для каждого носителя предусмотрен статичный кадр.'},
     {title:'Signal Market',type:'Веб',summary:'Интерактивный каталог дизайнерских объектов.',details:'Каталог ведёт от быстрой подборки к подробностям изделия. Поиск работает по материалу и типу объекта.'}],
     cta:{title:'Есть идея для следующего релиза?',copy:'Расскажи, что запускаешь и каким должен быть результат. Ответим на email или по телефону.',button:'Отправить бриф'}
    };
    const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
    const color=(value,fallback)=>typeof value==='string'&&/^#[0-9a-f]{6}$/i.test(value)?value:fallback;
    const txt=(value,fallback)=>typeof value==='string'&&value.trim()?value.slice(0,1800):fallback;
    const num=(x,fallback,min,max,whole=true)=>typeof x==='number'&&Number.isFinite(x)?Math.min(max,Math.max(min,whole?Math.round(x):x)):fallback;
    const model=(x,d,keys)=>Object.fromEntries(keys.map(k=>[k,txt(x?.[k],d[k])]));
    let cfg,chosen=0,current=0,scene=0,reply=0,seen=new Set(),read=false,played=false,selected=false;
    let sound=false,audio,motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sections=[...root.querySelectorAll('main>section')],stars=[...root.querySelectorAll('.stars a')];
    let game=null,frame=0,portraitFrame=0,celebration=0,dialogTrigger=null;
    function mascot(c,i){
     return '<svg viewBox="0 0 100 84" aria-hidden="true"><g stroke="var(--pop-ink)" stroke-width="4" stroke-linejoin="round"><path fill="'+c+'" d="M20 64 13 52l7-16 9-5 '+(i%2?'4-15 12 8 17-8 5 17':'5-14 17 7 12-10 9 17')+' 13 9 4 19-15 15H35Z"/><path fill="var(--pop-paper)" d="M33 72v7h10v-7m18 0v7h10v-9"/><circle fill="var(--pop-paper)" cx="43" cy="48" r="8"/><circle fill="var(--pop-paper)" cx="65" cy="48" r="8"/><path d="M43 48h3m19 0h3m-20 12q8 9 16-1" fill="none"/></g></svg>';
    }
    function updateTracker(){
     const value=Math.round((seen.size+Number(selected)+Number(read)+Number(played))/7*100);
     $('story-progress').value=value;$('percent').value=value+'%';
     $('stage').textContent='STAGE 0'+(current+1);
     stars.forEach((a,i)=>{a.dataset.seen=seen.has(i);if(i===current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});
    }
    function locate(){
     const threshold=root.querySelector('.bar').getBoundingClientRect().bottom+Math.min(220,innerHeight*.27);
     const candidates=sections.map((s,i)=>({i,box:s.getBoundingClientRect()})).filter(x=>x.box.top<=threshold&&x.box.bottom>threshold);
     if(candidates.length){if(!candidates.some(x=>x.i===current))current=candidates[0].i}
     else{const passed=sections.map(s=>s.getBoundingClientRect().top<=threshold).lastIndexOf(true);if(passed>=0)current=passed}
     if(sections[current].getBoundingClientRect().top<innerHeight)seen.add(current);
     updateTracker();
    }
    let scrollFrame=0;
    addEventListener('scroll',()=>{if(!scrollFrame)scrollFrame=requestAnimationFrame(()=>{scrollFrame=0;locate()})},{passive:true});
    addEventListener('resize',locate);

    function tone(freq=450){
     if(!sound)return;
     try{
      const Context=window.AudioContext||window.webkitAudioContext;if(!Context)return;
      audio ||= new Context();
      const play=()=>{if(!sound||audio.state!=='running')return;const osc=audio.createOscillator(),gain=audio.createGain(),now=audio.currentTime;osc.type='triangle';osc.frequency.value=freq;gain.gain.setValueAtTime(.06,now);gain.gain.exponentialRampToValueAtTime(.001,now+.12);osc.connect(gain).connect(audio.destination);osc.start(now);osc.stop(now+.13)};
      if(audio.state==='suspended')audio.resume().then(play).catch(()=>{});else play();
     }catch{}
    }
    $('sound').onclick=()=>{sound=!sound;$('sound').setAttribute('aria-pressed',sound);tone()};
    function paintPortrait(time=0){
     const c=$('portrait').getContext('2d');if(!c)return;
     c.clearRect(0,0,300,180);c.fillStyle='#242947';c.fillRect(0,0,300,180);
     c.strokeStyle='#4b5576';for(let i=0;i<300;i+=18){c.beginPath();c.moveTo(i,0);c.lineTo(i,180);c.stroke()}
     const bob=motion?Math.sin(time/240)*6:0;
     c.fillStyle=cfg.characters[chosen].color;c.strokeStyle='#111115';c.lineWidth=5;
     c.beginPath();c.moveTo(88,136+bob);c.lineTo(76,72+bob);c.lineTo(106,48+bob);c.lineTo(130,25+bob);c.lineTo(146,45+bob);c.lineTo(174,29+bob);c.lineTo(192,52+bob);c.lineTo(223,76+bob);c.lineTo(210,136+bob);c.closePath();c.fill();c.stroke();
     for(const x of [125,174]){c.fillStyle='#fffdf5';c.beginPath();c.arc(x,86+bob,15,0,7);c.fill();c.stroke();c.fillStyle='#111115';c.fillRect(x+1,82+bob,6,8)}
     c.beginPath();c.arc(149,105+bob,15,.15,Math.PI-.15);c.stroke();
     if(motion)portraitFrame=requestAnimationFrame(paintPortrait);
    }
    function setMotion(){root.classList.toggle('moving',motion);$('motion').setAttribute('aria-pressed',motion);cancelAnimationFrame(portraitFrame);paintPortrait();if(!motion)stopConfetti()}
    $('motion').onclick=()=>{motion=!motion;setMotion()};
    function pick(i,fromUser=false){
     chosen=(i+4)%4;const c=cfg.characters[chosen];$('bubble').textContent=c.bubble;$('details').textContent=c.description;$('stats').textContent=c.stats;
     [...$('characters').children].forEach((b,j)=>{b.setAttribute('aria-pressed',j===chosen);b.tabIndex=j===chosen?0:-1});
     if(!motion)paintPortrait();
     if(fromUser){selected=true;tone(300+chosen*120);updateTracker()}
    }
    $('characters').addEventListener('click',e=>{const b=e.target.closest('button[data-character]');if(b)pick(Number(b.dataset.character),true)});
    $('characters').addEventListener('keydown',e=>{
     const k=e.key.toLowerCase(),dir=['arrowleft','a','ф'].includes(k)?-1:['arrowright','d','в'].includes(k)?1:0;
     if(dir){e.preventDefault();pick(chosen+dir,true);$('characters').children[chosen].focus()}
    });
    function renderScenes(){
     $('scenes').innerHTML=cfg.chapters.map((ch,i)=>'<button type="button" data-scene="'+i+'" '+(i>scene?'disabled':'')+'>'+mascot(cfg.characters[i].color,i)+'<strong>'+esc(ch.title)+'</strong><span>'+esc(i<scene||read?ch.lines.at(-1):i===scene?ch.lines[reply]:T('Откроется после предыдущей сцены.','Opens after the previous scene.'))+'</span><small>'+(i<scene||read?T('Прочитано','Read'):i===scene?T('Дальше','Next'):T('Закрыто','Locked'))+'</small></button>').join('');
    }
    $('scenes').onclick=e=>{
     const b=e.target.closest('[data-scene]');if(!b||Number(b.dataset.scene)!==scene||read)return;
     if(reply+1<cfg.chapters[scene].lines.length)reply++;
     else if(scene+1<cfg.chapters.length){scene++;reply=0}else read=true;
     renderScenes();$('scenes').children[scene].focus();$('scene-status').textContent=read?T('История прочитана.','Story complete.'):T('Сцена ','Scene ')+(scene+1)+T(' из ',' of ')+cfg.chapters.length;
     tone(620);updateTracker();
    };
    const canvas=$('game'),ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    function displayGame(score,seconds){$('score').value=score+' / '+cfg.game.goal;$('timer').value=seconds+T(' с',' s');$('game-meter').max=cfg.game.goal;$('game-meter').value=score}
    function paintGame(){
     if(!ctx)return;
     ctx.fillStyle='#15162b';ctx.fillRect(0,0,w,h);ctx.fillStyle='#424767';
     for(let y=12;y<h;y+=24)for(let x=12;x<w;x+=24)ctx.fillRect(x,y,2,2);
     if(!game){ctx.fillStyle=cfg.colors.yellow;ctx.font='900 30px monospace';ctx.textAlign='center';ctx.fillText('ENERGY CAPSULE',w/2,h/2);return}
     for(const [i,p] of game.targets.entries()){
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(-.48);ctx.lineWidth=4;ctx.strokeStyle='#080912';
      ctx.beginPath();ctx.moveTo(-12,-15);ctx.lineTo(12,-15);ctx.arc(12,0,15,-Math.PI/2,Math.PI/2);ctx.lineTo(-12,15);ctx.arc(-12,0,15,Math.PI/2,3*Math.PI/2);ctx.closePath();ctx.fillStyle=i%2?cfg.colors.pink:cfg.colors.cyan;ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(0,-14);ctx.lineTo(0,14);ctx.stroke();ctx.restore();
     }
    }
    function halt(){cancelAnimationFrame(frame);game=null;$('keyboard-hit').disabled=true}
    function finishGame(won){
     const points=game.score;halt();$('start').textContent=T('Попробовать ещё раз','Try again');
     $('game-status').textContent=won?T('Капсула заряжена! Цель достигнута.','Capsule charged! Goal reached.'):T('Время вышло. Очки: ','Time is up. Score: ')+points+'.';
     played=true;updateTracker();paintGame();tone(won?900:220);
    }
    function tick(now){
     if(!game)return;
     const seconds=Math.max(0,Math.ceil((game.end-now)/1000));displayGame(game.score,seconds);
     if(now>=game.end){finishGame(false);return}
     const elapsed=Math.min(.04,(now-game.last)/1000);game.last=now;
     for(const t of game.targets){if(!motion)continue;t.x+=t.vx*elapsed;t.y+=t.vy*elapsed;if(t.x<30||t.x>w-30){t.x=Math.max(30,Math.min(w-30,t.x));t.vx*=-1}if(t.y<30||t.y>h-30){t.y=Math.max(30,Math.min(h-30,t.y));t.vy*=-1}}
     paintGame();frame=requestAnimationFrame(tick);
    }
    function newTarget(index,total){
     const cols=Math.min(total,4),rows=Math.ceil(total/cols),speed=cfg.game.speed*95;
     return {x:(index%cols+.5)*w/cols,y:(Math.floor(index/cols)+.5)*h/rows,vx:(index%2?1:-1)*speed,vy:(index%3?1:-1)*speed*.7};
    }
    $('start').onclick=()=>{
     if(!ctx){$('game-status').textContent=T('Canvas недоступен в этом браузере.','Canvas is not available in this browser.');return}
     halt();const now=performance.now();game={score:0,end:now+cfg.game.seconds*1000,last:now,targets:Array.from({length:cfg.game.count},(_,i)=>newTarget(i,cfg.game.count))};
     $('keyboard-hit').disabled=false;$('start').textContent=T('Перезапустить','Restart');$('game-status').textContent=T('Раунд идёт.','Round in progress.');tone(500);tick(now);
    };
    function hit(i){
     if(!game||i<0||i>=game.targets.length)return;
     if(performance.now()>=game.end){finishGame(false);return}
     game.score++;displayGame(game.score,Math.max(0,Math.ceil((game.end-performance.now())/1000)));
     if(game.score>=cfg.game.goal){finishGame(true);return}
     const t=game.targets[i];t.x=35+Math.random()*(w-70);t.y=35+Math.random()*(h-70);tone(560+game.score*30);paintGame();
    }
    canvas.addEventListener('pointerdown',e=>{
     if(!game)return;
     const rect=canvas.getBoundingClientRect(),x=(e.clientX-rect.left)*w/rect.width,y=(e.clientY-rect.top)*h/rect.height;
     const index=game.targets.findIndex(t=>Math.hypot(t.x-x,t.y-y)<36);hit(index);
    });
    $('keyboard-hit').onclick=()=>hit(0);
    $('releases').onclick=e=>{
     const b=e.target.closest('[data-release]');if(!b)return;const item=cfg.releases[Number(b.dataset.release)];
     dialogTrigger=b;$('release-title').textContent=item.title;$('release-info').textContent=item.details;$('release-dialog').showModal();tone(680);
    };
    $('release-dialog').querySelector('button').addEventListener('click',e=>{e.preventDefault();$('release-dialog').close()});
    $('release-dialog').addEventListener('close',()=>{if(dialogTrigger?.isConnected)dialogTrigger.focus()});
    function stopConfetti(){cancelAnimationFrame(celebration);$('confetti').hidden=true}
    $('celebrate').onclick=()=>{
     stopConfetti();tone(850);$('celebration').textContent=T('Релиз запущен!','Release launched!');
     if(!motion)return;
     const c=$('confetti'),g=c.getContext('2d');if(!g)return;c.width=innerWidth;c.height=innerHeight;c.hidden=false;
     const colors=[cfg.colors.yellow,cfg.colors.cyan,cfg.colors.pink],start=performance.now();
     const dots=Array.from({length:85},(_,i)=>({vx:(Math.random()-.5)*650,vy:-100-Math.random()*340,color:colors[i%3]}));
     function draw(now){const t=(now-start)/1000;if(t>1.5){stopConfetti();return}g.clearRect(0,0,c.width,c.height);for(const d of dots){g.fillStyle=d.color;g.fillRect(c.width/2+d.vx*t,c.height*.58+d.vy*t+280*t*t,9,13)}celebration=requestAnimationFrame(draw)}
     celebration=requestAnimationFrame(draw);
    };
    $('cta-button').addEventListener('click',e=>{
     e.preventDefault();if(!$('brief').reportValidity())return;const name=$('name').value.trim(),contact=$('contact').value.trim(),note=$('note').value.trim();
     const valid=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact)||(/^[+\d ()-]+$/.test(contact)&&contact.replace(/\D/g,'').length>=7);
     if(!name||!note||!valid){$('brief-status').textContent=T('Укажи имя, описание и корректный email или телефон.','Enter your name, a description and a valid email or phone.');return}
     if($('brief').dataset.lead&&typeof window.siteLead==='function'){
      const button=$('cta-button');if(button.disabled)return;
      button.disabled=true;$('brief-status').textContent=T('Отправляем бриф…','Sending your brief…');
      window.siteLead($('brief'),{name,contact,note})
       .then(()=>{$('brief-status').textContent=T('Бриф отправлен. Ответим на указанный контакт.','Brief sent. We will reply to the contact you gave.');$('brief').reset();tone(740)},()=>{$('brief-status').textContent=T('Бриф не отправлен. Текст остался в форме — попробуйте ещё раз.','Brief not sent. Your text is still in the form — please try again.')})
       .then(()=>{button.disabled=false});
      return;
     }
     try{localStorage.setItem('site-pop-arcade-brief',JSON.stringify({name,contact,note,date:new Date().toISOString()}));$('brief-status').textContent=T('Пробный бриф сохранён в этом браузере.','Sample brief saved in this browser.');$('brief').reset();tone(740)}
     catch{$('brief-status').textContent=T('Браузер заблокировал сохранение. Текст остался в форме.','The browser blocked saving. Your text is still in the form.')}
    });
    function applyConfig(){
     const input={...embedded,...window.SitePopArcade?.config},gameInput=input.game??{};
     const next={
      colors:Object.fromEntries(Object.entries(defaults.colors).map(([k,v])=>[k,color(input.colors?.[k],v)])),
      tagline:txt(input.tagline,defaults.tagline),
      chapterTitles:defaults.chapterTitles.map((v,i)=>txt(input.chapterTitles?.[i],v)),
      characters:defaults.characters.map((d,i)=>{const x=input.characters?.[i];return {...model(x,d,['id','name','bubble','description','stats']),color:color(x?.color,d.color)}}),
      chapters:Array.isArray(input.chapters)&&input.chapters.length?input.chapters.slice(0,8).map((x,i)=>{const d=defaults.chapters[i%defaults.chapters.length];return {title:txt(x?.title,d.title),lines:Array.isArray(x?.lines)&&x.lines.length?x.lines.slice(0,10).map((v,j)=>txt(v,d.lines[j%d.lines.length])):d.lines}}):defaults.chapters,
      game:{seconds:num(gameInput.seconds,20,5,90),goal:num(gameInput.goal,8,1,50),count:num(gameInput.count,5,1,12),speed:num(gameInput.speed,1,.15,3,false)},
      releases:Array.isArray(input.releases)&&input.releases.length?input.releases.slice(0,12).map((x,i)=>model(x,defaults.releases[i%3],['title','type','summary','details'])):defaults.releases,
      cta:model(input.cta,defaults.cta,['title','copy','button'])
     };
     const sceneChanged=!cfg||JSON.stringify(cfg.chapters)!==JSON.stringify(next.chapters);
     const gameChanged=!cfg||JSON.stringify(cfg.game)!==JSON.stringify(next.game);
     cfg=next;for(const [k,v] of Object.entries(cfg.colors))root.style.setProperty('--pop-'+k,v);
     if(sceneChanged){scene=reply=0;read=false;$('scene-status').textContent=''}
     if(gameChanged){halt();played=false;displayGame(0,cfg.game.seconds);$('start').textContent=T('Начать раунд','Start round');$('game-status').textContent=''}
     $('tagline').textContent=cfg.tagline;cfg.chapterTitles.forEach((t,i)=>$('title-'+(i+1)).textContent=t);
     for(const k of ['title','copy','button'])$('cta-'+k).textContent=cfg.cta[k];
     $('characters').innerHTML=cfg.characters.map((item,i)=>'<button type="button" data-character="'+i+'" aria-label="'+esc(item.id+' '+item.name)+'">'+mascot(item.color,i)+esc(item.id)+'</button>').join('');
     $('releases').innerHTML=cfg.releases.map((r,i)=>'<article class="release"><svg viewBox="0 0 230 105" aria-hidden="true"><path fill="var(--pop-ink)" d="M0 89 61 8l26 72L140 9l10 53 80-48v91H0z"/><circle cx="160" cy="47" r="26" fill="var(--pop-paper)" stroke="var(--pop-ink)" stroke-width="5"/><path d="m139 47 15 5 12-22 1 19 18 8-21 3-7 15-2-16z" fill="var(--pop-pink)"/></svg><p>'+esc(r.type)+'</p><h3>'+esc(r.title)+'</h3><p>'+esc(r.summary)+'</p><button data-release="'+i+'" aria-label="'+T('Подробнее: ','Details: ')+esc(r.title)+'">'+T('Подробнее','Details')+'</button></article>').join('');
     pick(chosen);renderScenes();paintGame();locate();
    }
    document.addEventListener('click',e=>{
     const a=e.target.closest('a[href^="#"]');if(!a||!root.contains(a))return;
     e.stopImmediatePropagation();e.preventDefault();
     const i=stars.indexOf(a);
     if(i>=0){current=i;seen.add(i);updateTracker();sections[i].scrollIntoView({behavior:motion?'smooth':'instant'})}
     else $('top').scrollIntoView({behavior:motion?'smooth':'instant'});
    },true);
    window.SitePopArcade ||= {};
    window.addEventListener('site:popArcadeUpdated',applyConfig);
    document.addEventListener('site:popArcadeUpdated',e=>{if(!e.bubbles)applyConfig()});
    applyConfig();setMotion();
  }
}
