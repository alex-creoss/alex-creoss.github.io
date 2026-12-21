'use strict';
const $=s=>document.querySelector(s), icon=id=>'<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const photo=k=>'assets/images/'+k+'.jpg',film=k=>'assets/media/'+k+'.mp4';
const tr=(a,b,c,skew=false)=>'<span class="trio">'+[a,b,c].map(k=>(skew?'<b>':'')+'<img alt="" src="'+photo(k)+'">'+(skew?'</b>':'')).join('')+'</span>';
const filters=['Все','Игры','Shorts/Reels/TT','AI и липсинг','2D Animation','Подкасты'];
const notes=[
 'Игровая реклама, короткие видео, анимация и подкасты',
 'Геймплей, анимация интерфейсов и ресайзы для разных площадок',
 'Вертикальный монтаж с ведущими, субтитрами и графикой',
 'Использование ИИ в видео и синхронизация речи и мимики в роликах на разных языках',
 '2D-спрайты в движении. Бег, атака и работа со скелетом',
 'Интервью и разговорные видео с графикой и обработкой звука'
];
const resize=k=>({'16:9':k,'9:16':k+'vt','4:5':k+'mid','1:1':k+'sq'});
const reel={id:'reel',title:'Шоурил 2026',source:'Александр Дацко',text:'Подборка работ по игровой рекламе, монтажу коротких видео, AI-липсингу и 2D-анимации',file:'reel',poster:'reel',duration:'00:32',land:true};
const projects=[
{id:'guess',title:'Guess the Price',source:'Игры',groups:[1],art:tr('skin-raider','skin-nog','skin-crackshot',true),duration:'00:22',land:true,sizes:resize('guess'),
text:'Реклама приложения со скинами для Fortnite в формате викторины о ценах на новогодние образы'},
{id:'protect',title:'Protect Base',source:'Игры',groups:[1],duration:'00:19',land:true,text:'Реклама аддона для Minecraft с ловушками и механизмами для защиты базы'},
{id:'white',title:'Whiteout Survival',source:'Игры',groups:[1],art:tr('white','w2','w3'),duration:'01:00',
text:'Реклама мобильной игры Whiteout Survival для англоязычной аудитории'},
{id:'make',title:'Shorts про ИИ',source:'Короткие видео',groups:[2],duration:'00:27',text:'Обзор трёх модов для Claude Code в формате вертикального видео со сжатой подачей'},
{id:'sl',title:'Slender Man',source:'Игры',groups:[1],duration:'00:27',land:true,sizes:resize('sl'),text:'Реклама приложения со скинами для Fortnite в формате сравнения цен на примере одного скина'},
{id:'cub',title:'Факты о тачках',source:'Короткие видео',groups:[2],duration:'00:36',text:'Короткий выпуск о малоизвестных деталях мультфильма «Тачки»'},
{id:'eng',title:'Время суток на английском',source:'Короткие видео',groups:[2,3],art:tr('eng','eng2','eng3'),duration:'00:11',text:'Мини-урок английского от Anecole с названиями времени суток и их переводом на русский'},
{id:'char3',title:'Character Animation',source:'Персонажная анимация',groups:[4],external:'https://www.behance.net/gallery/165608405/Character-Animation',duration:'Behance',text:'Пример 2D-анимации игрового персонажа в Spine'},
{id:'night',title:'KURS · Ночное видение',source:'Короткие видео',groups:[2],duration:'01:04',text:'Вертикальный ролик KURS о принципе работы приборов ночного видения'},
{id:'deep1',title:'Уличное интервью',source:'AI и липсинг',groups:[3],duration:'00:35',text:'Испанская версия уличного интервью с AI-липсингом'},
{id:'gam',title:'Gambling Spin',source:'Игры',groups:[1],duration:'00:24',text:'Реклама игры с колесом фортуны и бонусами за вращение'},
{id:'tl',title:'Подкаст про трейдинг',source:'Подкасты',groups:[5],duration:'01:40',land:true,text:'Фрагмент подкаста о трейдинге и техническом анализе биржевых графиков'},
{id:'kurs',title:'KURS · Пуля в космосе',source:'Короткие видео',groups:[2],duration:'00:49',text:'Вертикальный ролик KURS о том, возможен ли выстрел в космосе и что произойдёт с пулей'},
{id:'jinn',title:'Character Animation 2',source:'Персонажная анимация',groups:[4],file:'jinn1',art:'<img alt="" src="assets/images/jinn.png">',duration:'2D',text:'Анимация бега и атаки джинна в Spine 2D с отдельными версиями для просмотра движения скелета',modes:{'Атака':'jinn1','Бег':'jinn3','Атака · скелет':'jinn0','Бег · скелет':'jinn2'},links:[['Открыть на Behance','https://www.behance.net/gallery/170675097/Character-Animation-2']]},
{id:'deep',title:'ИИ-Липсинг подкасте',source:'Подкасты',groups:[3,5],duration:'00:27',land:true,text:'Англоязычная версия фрагмента подкаста с синхронизацией мимики и речи с помощью ИИ'},
{id:'cre',title:'Cheetah',source:'Короткие видео',groups:[2],duration:'00:20',text:'Реклама мобильного сервиса для трейдинга'},
{id:'ex',title:'TG-Bot Creative',source:'Короткие видео',groups:[2],art:tr('ex1','ex','ex2'),duration:'00:15',text:'Реклама Telegram-бота для трейдинга'}
].map(item=>({file:item.external?null:item.id,poster:item.id,...item}));
const motion=window.matchMedia('(prefers-reduced-motion: reduce)'),canHover=window.matchMedia('(hover:hover) and (pointer:fine)');
const clip=$('#object'),pause=$('#pauseHero'),modal=$('#modal'),gallery=$('#projects'),viewer=$('#viewer'),seek=$('.seek input');
let running=!motion.matches,intersects=true,previewStop=()=>{},lastCard=null,raf;
function createVideo(){
 const video=document.createElement('video');
 video.setAttribute('controlslist','nodownload');
 video.draggable=false;
 return video;
}
for(const event of ['contextmenu','dragstart']){
 document.addEventListener(event,e=>{
  if(e.target.closest('video,.stage,.monitor,.cover'))e.preventDefault();
 },true);
}
function drawTime(){
 const t=clip.currentTime;
 const tick=Math.floor(t*30+.001);
 const pad=n=>String(n).padStart(2,'0');
 $('.time').textContent='00:00:'+pad(Math.floor(tick/30))+':'+pad(tick%30);
 seek.value=t;
 seek.parentNode.style.setProperty('--pos',(Math.min(t/32,1)*100)+'%');
}
function clock(){
 drawTime();
 if(!clip.paused)raf=requestAnimationFrame(clock);
}
clip.onplay=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(clock)};
clip.onseeked=drawTime;
seek.oninput=()=>{clip.currentTime=+seek.value;drawTime()};
function animateHero(){
 const should=running&&!modal.open&&!document.hidden&&intersects;
 pause.innerHTML=icon(running?'pause':'play');pause.setAttribute('aria-label',running?'Приостановить анимацию':'Включить анимацию');
 if(should){clip.muted=true;clip.play().catch(()=>{if(running&&!modal.open&&intersects&&!document.hidden){running=false;animateHero()}})}
 else clip.pause();
}
pause.onclick=()=>{running=!running;animateHero()};
new IntersectionObserver(([e])=>{intersects=e.isIntersecting;animateHero()}).observe(clip);
document.addEventListener('visibilitychange',animateHero);
motion.onchange=()=>{running=!motion.matches;animateHero()};
const mob=$('#mobile'),menu=$('nav');
function toggleMenu(show){
 mob.querySelector('use').setAttribute('href',show?'#x':'#menu');
 mob.setAttribute('aria-expanded',String(show));
 menu.classList.toggle('show',show);
}
mob.onclick=()=>toggleMenu(!menu.classList.contains('show'));menu.onclick=()=>toggleMenu(false);
document.addEventListener('click',e=>{if(menu.classList.contains('show')&&!e.composedPath().includes(mob.closest('header')))toggleMenu(false)});
function preview(card,item){
 if(!canHover.matches||motion.matches||modal.open)return;
 previewStop();let clear=0,p=null;
 let timer=setTimeout(()=>{
 p=createVideo();p.className='preview';p.setAttribute('aria-hidden','true');
 card.querySelector('.badge').before(p);
 p.loop=p.muted=p.playsInline=true;p.src=film(item.file);p.onplaying=()=>p?.classList.add('on');p.play().catch(()=>{});
 },400);
 previewStop=()=>{clearTimeout(timer);clearInterval(clear);if(p){if(p.tagName==='VIDEO'){p.pause();p.removeAttribute('src');p.load()}p.remove();p=null}previewStop=()=>{}};
}
function chip(txt,selected,cb){
 const el=document.createElement('button');el.className='chip';el.textContent=txt;el.setAttribute('aria-pressed',selected);el.onclick=cb;return el;
}
const prevWork=$('#prevWork'),nextWork=$('#nextWork');
let playlist=[],currentIndex=-1;
const projectOrder={
 'Все':['kurs','cub','protect','white','guess','make','sl','eng','night','char3','jinn','gam','deep1'],
 'Игры':['protect','gam','white','guess','sl']
};
function projectsForTag(key){
 const index=filters.indexOf(key);
 const list=projects.filter(item=>!index||item.groups.includes(index));
 const first=projectOrder[key]||[];
 function rank(item){
  if(key==='Shorts/Reels/TT'&&item.id==='eng')return first.length+1;
  const position=first.indexOf(item.id);
  return position<0?first.length:position;
 }
 return list.sort((a,b)=>rank(a)-rank(b));
}
function filter(key){
 playlist=[];
 previewStop();gallery.replaceChildren();
 [...$('#filters').children].forEach(el=>el.setAttribute('aria-pressed',el.textContent===key));
 const index=filters.indexOf(key),list=projectsForTag(key);
 $('#amount').textContent=String(list.length).padStart(2,'0');
 const line=$('#tagline');line.textContent=notes[index];
 if(!motion.matches)line.animate([{transform:'translateY(-100%)',opacity:0},{transform:'translateY(0)',opacity:1}],{duration:420,easing:'cubic-bezier(.15,.83,.26,1)'});
 for(const item of list){
 const el=document.createElement(item.external?'a':'button');el.className='card '+item.id;
 const tag=icon(item.external?'ext':'play')+item.duration;
 el.innerHTML='<span class="cover"><span class="coverArt">'+(item.art||'<img alt="" src="'+photo(item.poster)+'">')+'</span><span class="badge">'+tag+'</span>'+(item.sizes?'<span class="sizeCount">'+icon('stack')+'4 формата</span>':'')+'</span><span class="cardTitle">'+item.title+icon('ext')+'</span><span class="caption">'+item.groups.map(i=>filters[i]).join(' · ')+'</span>';
 if(item.external){el.href=item.external;el.target='_blank';el.rel='noopener';el.setAttribute('aria-label',item.title+' на Behance')}
 else{
 el.onmouseenter=()=>preview(el,item);el.onmouseleave=()=>previewStop();
 playlist.push({item,el});
 el.onclick=()=>openWork(item,el);
 }
 gallery.append(el);
 }
}
const profileIcons=['grid','games','shorts','spark','layers','mic'];
filters.forEach((name,i)=>{
 const button=chip(name,i===0,()=>filter(name));
 button.insertAdjacentHTML('afterbegin',icon('profile-'+profileIcons[i]));
 button.setAttribute('aria-controls','projects');
 $('#filters').append(button);
});
filter('Все');
function releasePlayer(){
 const video=viewer.querySelector('video');
 if(video){
  video.onloadedmetadata=video.onerror=null;
  video.pause();
  video.removeAttribute('src');
  video.load();
 }
 viewer.replaceChildren();
}
function navigateWork(delta){
 if(!modal.open||currentIndex<0)return;
 const target=playlist[currentIndex+delta];
 if(target)openWork(target.item,target.el);
}
prevWork.onclick=()=>navigateWork(-1);
nextWork.onclick=()=>navigateWork(1);
modal.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.closest('video,input')||document.fullscreenElement)return;
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  e.preventDefault();
  if(!e.repeat)navigateWork(e.key==='ArrowLeft'?-1:1);
 }
});
function resetViewerScroll(){
 modal.scrollTop=0;
 modal.querySelector('.inside').scrollTop=0;
}
window.matchMedia('(orientation: portrait)').addEventListener('change',()=>{
 if(modal.open)resetViewerScroll();
});
function openWork(item,opener){
 previewStop();
 const focused=document.activeElement;
 if(!modal.open)lastCard=opener;
 releasePlayer();
 currentIndex=playlist.findIndex(entry=>entry.item===item);
 prevWork.hidden=currentIndex<=0;
 nextWork.hidden=currentIndex<0||currentIndex>=playlist.length-1;
 modal.classList.toggle('hasArrows',!prevWork.hidden||!nextWork.hidden);
 const number=n=>String(n).padStart(2,'0');
 $('#workPosition').textContent=currentIndex<0?'':number(currentIndex+1)+' / '+number(playlist.length);
 const isReel=item===reel;
 $('#type').textContent=isReel?'':item.source+' / '+item.title;
 modal.querySelector('.details').style.display=isReel?'none':'';
 $('#modalName').textContent=item.title;
 $('#desc').textContent=isReel?'':item.text;
 $('#further').innerHTML=(item.links||[]).map(([title,url])=>'<a class="visLink" target="_blank" rel="noopener" href="'+url+'">'+title+icon('ext')+'</a>').join('');
 viewer.innerHTML='<div class="stage"></div>';
 const stage=viewer.firstChild;
 modal.classList.toggle('portrait',!item.land&&!item.modes&&!['gam','deep1','cre'].includes(item.id));
 modal.classList.toggle('multi',!!item.sizes);
 modal.classList.toggle('compact',['gam','deep1','cre','jinn','deep'].includes(item.id));
 if(!modal.open)modal.showModal();
 else if((focused===prevWork&&prevWork.hidden)||(focused===nextWork&&nextWork.hidden)||!focused.isConnected){
  $('#close').focus({preventScroll:true});
 }
 resetViewerScroll();
 animateHero();
 const v=createVideo();v.controls=true;v.playsInline=true;v.loop=!!item.modes;v.poster=photo(item.poster);v.preload='metadata';
 const fallback=document.createElement('p');fallback.setAttribute('role','status');fallback.textContent='Не удалось воспроизвести видео. Попробуйте обновить страницу';fallback.style.display='none';
 v.onerror=()=>{fallback.style.display='flex'};
 stage.append(v);viewer.append(fallback);stage.classList.toggle('land',!!item.land);
 // Reserve the right frame before metadata arrives, including on format changes.
 const ratios={cre:'4/5',jinn:'8/9',deep:'4/3',gam:'1/1',deep1:'1/1'};
 stage.style.setProperty('--video-ratio',ratios[item.id]||(item.land?'16/9':'9/16'));
 let pending=null,wasPlaying=true;
 function set(src,preserve=false){
  if(preserve && pending===null){pending=v.currentTime;wasPlaying=!v.paused}
  v.onloadedmetadata=()=>{
   if(pending!==null){v.currentTime=Math.min(pending,v.duration-.05);pending=null}
   if(wasPlaying)v.play().catch(()=>{});
  };
  fallback.style.display='none';
  v.src=isReel?clip.src:film(src);
  if(wasPlaying)v.play().catch(()=>{});
 }
 const modes=item.sizes||item.modes;
 if(modes){
  const bar=document.createElement('div');bar.className='toolbar';
  if(item.sizes)bar.innerHTML='<span class="resizeLabel">'+icon('stack')+'Ресайзы</span>';
  const formats=document.createElement('div');formats.className='variants';bar.append(formats);viewer.append(bar);
  Object.entries(modes).forEach(([name,src],i)=>formats.append(chip(name,i===0,()=>{
   if(formats.children[i].getAttribute('aria-pressed')==='true')return;
   Array.from(formats.children).forEach(b=>b.setAttribute('aria-pressed',b.textContent===name));
   if(item.sizes){
    stage.classList.toggle('land',name==='16:9');
    stage.style.setProperty('--video-ratio',name.replace(':','/'));
    v.removeAttribute('poster');
    resetViewerScroll();
   }
   set(src,!!item.sizes)
  })));
 }
 set(item.file);
}
$('#close').onclick=()=>modal.close();
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{releasePlayer();currentIndex=-1;animateHero();lastCard?.focus({preventScroll:true})});
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
for(const el of [$('#reel'),$('#monitor'),$('.enlarge')])el.onclick=e=>openWork(reel,e.currentTarget);
