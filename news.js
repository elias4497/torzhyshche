// ===== КОРОЛІВСЬКИЙ УКАЗ: сувій з печаткою, який гравець розрізає, а всередині — що змінилося в грі =====
// Нове оновлення: зміни id і pages, і кожен гравець раз побачить сувій у меню. Рядок: [картинка, назва, текст, було → стало]
const NEWS={id:23,pages:[
{h:'Про зілля',p:'Відтепер зілля працює кілька разів за бій і без казанка. На речі видно, скільки разів лишилося.',l:[
 ['vial','Флакон крові','Діє 2, 3, 4 або 5 разів: що вищий рівень, то більше.','лікування 40 → 34'],
 ['herbs','Пучок трав','Так само 2–5 разів. Отруту й вогонь знімає лише першого разу.','лікування 30 → 18'],
 ['syringe','Чумний шприц','Діє двічі за бій.','1 раз → 2 рази'],
 ['cocoon','Живий кокон','Діє двічі за бій.','1 раз → 2 рази']]},
{h:'Про казанок і точило',p:'Тепер вони лежать у торбі, місця на столі не займають і на кожному 3-му новому кроці дають дрібничку.',l:[
 ['kettle','Казанок зілля','Варить Цілющу мазь, Краплю мору або Жарову смолу. Зілля більше не перезаряджає.','нова робота'],
 ['whet','Точило','Дає Поламаний камінь, Ковану латку або Оливу для леза. Пастку й кілок більше не перезаряджає.','нова робота'],
 ['kettle','Вищі рівні','З рівня II дрібничка може з’явитися й раніше: шанс 10, 16 або 22% на крок.','рівні II–IV'],
 ['pouch','Повна торба','Якщо місця немає, дрібничка зачекає, доки ти його звільниш.','нічого не пропаде']]},
{h:'Про зброю і плащ',p:'Пастка й кілок більше не залежать від точила, а плащ справді береже кров.',l:[
 ['trap','Пащека пастки','Б’є 2, 3, 4 або 5 разів за бій, залежно від рівня.','1 раз → 2–5 разів'],
 ['stake','Осиковий кілок','Так само 2–5 разів, але кожен удар слабший.','шкода 36 → 25'],
 ['cloak','Плащ ночі','Поки він на столі, будь-яка плата кров’ю в бою коштує не більше 3 здоров’я.','новий захист'],
 ['bblade','Криваві речі','З плащем Кривавий клинок бере 3 замість 6, Дволезий меч 3 замість 8. На Чорному ринку ціна звичайна.','лише в бою']]},
{h:'Про дрібнички',p:'Продай дрібничку, і вона до кінця гри підсилить випадкову підхожу річ на столі. Зайві речі сховай у торбу, і бонус піде куди треба.',l:[
 ['shard','Поламаний камінь','Нова річ. Підсилює випадкову зброю на столі.','+2 шкоди'],
 ['oil','Олива для леза','Нова річ. Випадкова зброя на столі частіше діє двічі.','+6% шансу'],
 ['powder','Порохівниця й Кадило','Перезаряджають порохові й священні речі, як і раніше.','без змін'],
 ['smith','Зброяр і Годинник','Згаслому зіллю чи пастці повертають одне використання.','+1 раз']]}]};
const nwQ=q=>document.querySelector('#nws '+q);
// сувій сам лягає на стіл у меню, один раз на оновлення. Новачкові він ні до чого
function nwMaybe(){if(G.nw===NEWS.id)return;if(tutNew()){G.nw=NEWS.id;save();return}if(upFree()&&!rules&&!TUT&&!newV)nwOpen()}
const nwKill=()=>document.querySelector('#nws')?.remove();
function nwClose(){G.nw=NEWS.id;save();const e=document.querySelector('#nws');if(!e)return;Z.tap();if(calm)return e.remove();e.style.pointerEvents='none';e.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>e.remove()}
const nwText=()=>`<h2>Королівський указ</h2><p class="ld">Слухайте всі, хто торгує на Проклятому торжищі! Відтепер речі працюють так.</p>${NEWS.pages.map(g=>`<h3>${g.h}</h3><p class="ld">${g.p}</p><div class="gr">${g.l.map(([i,a,b,c])=>`<div>${img(i)}<p><b>${a}</b><i>${c}</i>${b}</p></div>`).join('')}</div>`).join('')}<div class="ft">${img('nw-seal')}<button data-nw="end">Прочитано</button></div>`;
function nwOpen(){nwKill();$('#fx').insertAdjacentHTML('beforebegin',`<div id="nws" role="dialog" aria-label="Королівський указ"><i class="lt"></i><div class="pp"><div class="in">${nwText()}</div><i class="nwb"></i></div>${img('nw-rod','rl a')}${img('nw-rod','rl b')}${img('nw-roll','rl c')}<div class="rb"></div><div class="sl">${img('nw-seal')}</div>${img('knife','kn')}<p class="hi">Проведи пальцем по печатці, щоб розрізати</p><p class="nwg">Гортай униз</p><button class="btn x" data-nw="end" aria-label="Закрити">×</button></div>`);
 const e=document.querySelector('#nws'),kn=nwQ('.kn'),C=()=>mid(nwQ('.sl')),put=(x,y)=>{kn.style.left=x+'px';kn.style.top=y+'px'};let d=null,cut=false,open=false,Y=0,V=0,raf0=0;
 // гортання: палець тягне папір, далі він котиться сам. Валики намотують: верхній товщає, нижній тоншає
 const max=()=>Math.max(1,nwQ('.in').offsetHeight-nwQ('.pp').clientHeight),mv=y=>{const M=max();Y=Math.max(0,Math.min(M,y));const k=Y/M;nwQ('.in').style.transform=`translateY(${-Y}px)`;nwQ('.rl.a').style.setProperty('--k',.82+k*.36);nwQ('.rl.b').style.setProperty('--k',1.18-k*.36);const h=nwQ('.pp').clientHeight-70;nwQ('.nwb').style.transform=`translateY(${k*(h-44)}px)`;if(Y>30)e.classList.add('nws1')},
 roll=()=>{cancelAnimationFrame(raf0);let t=performance.now();const f=n=>{if(!e.isConnected||d)return;const q=Math.min(40,n-t);t=n;mv(Y+V*q);V*=Math.pow(.9955,q);if(Math.abs(V)>.02&&Y>0&&Y<max())raf0=requestAnimationFrame(f)};raf0=requestAnimationFrame(f)};
 e.addEventListener('wheel',ev=>{ev.preventDefault();ev.stopPropagation();if(open){V=0;mv(Y+ev.deltaY)}},{passive:false});
 if(!calm){e.animate([{opacity:0},{opacity:1}],{duration:320});for(const q of['.rl.c','.rb','.sl'])nwQ(q).animate([{translate:'0 -260px',scale:1.25},{translate:'0 0',scale:1}],{duration:430,easing:'cubic-bezier(.5,0,.9,.6)'});setTimeout(()=>{if(!cut&&e.isConnected){noise(.12,500,.4,160);tone(90,.16,'sine',.35,45)}},420)}
 for(const k of['pointerdown','pointermove','pointerup','pointercancel','click'])e.addEventListener(k,ev=>{ev.stopPropagation();const b=ev.target.closest('[data-nw]');if(k==='click'){if(b)nwClose();return}
  const p=loc(ev.clientX,ev.clientY);
  if(open){if(k==='pointerdown'){if(b)return;V=0;d={y:p.y,t:performance.now()};try{e.setPointerCapture(ev.pointerId)}catch{}}else if(k==='pointermove'&&d){const n=performance.now(),D0=d.y-p.y,q=Math.max(1,n-d.t);if(!D0)return;mv(Y+D0);V=V*.6+D0/q*.4;d.y=p.y;d.t=n}else if(d){if(performance.now()-d.t>90)V=0;d=null;roll()}return}
  if(cut||b)return;
  if(k==='pointerdown'){d={s:p,l:p};try{e.setPointerCapture(ev.pointerId)}catch{}e.classList.add('nwd');put(p.x,p.y)}
  else if(k==='pointermove'&&d){const c=C(),v={x:p.x-d.l.x,y:p.y-d.l.y},L=Math.hypot(v.x,v.y);if(L<3)return;const t=Math.max(0,Math.min(1,((c.x-d.l.x)*v.x+(c.y-d.l.y)*v.y)/(L*L)));if(Math.hypot(d.l.x+v.x*t-c.x,d.l.y+v.y*t-c.y)<34)d.hit=true;put(p.x,p.y);burst(p.x,p.y,'#ffe2a0',1,60,3);d.l=p;const w={x:p.x-d.s.x,y:p.y-d.s.y};if(d.hit&&Math.hypot(w.x,w.y)>64&&Math.hypot(p.x-c.x,p.y-c.y)>30)go(Math.atan2(w.y,w.x))}
  else if(k==='pointerup'&&d){const tap=Math.hypot(p.x-d.s.x,p.y-d.s.y)<10,c=C();if(tap&&Math.hypot(p.x-c.x,p.y-c.y)<70)self();d=null;e.classList.remove('nwd')}else if(k==='pointercancel'){d=null;e.classList.remove('nwd')}});
 // хто не проводить, а тицяє в печатку: ніж ріже сам
 const self=()=>{if(calm)return go(-.35);const c=C();kn.style.opacity=1;put(c.x,c.y);kn.animate([{translate:'-120px 44px'},{translate:'120px -44px'}],{duration:260,easing:'ease-in'});setTimeout(()=>go(-.35),150)};
 function go(a){if(cut||!e.isConnected)return;cut=true;d=null;e.classList.add('nwc');const c=C(),s=nwQ('.sl'),im=s.innerHTML,A=a*180/Math.PI,h=u=>{const P=[[-200,0],[200,0],[200,200*u],[-200,200*u]].map(([x,y])=>`${(50+x*Math.cos(a)-y*Math.sin(a)).toFixed(1)}% ${(50+x*Math.sin(a)+y*Math.cos(a)).toFixed(1)}%`);return`polygon(${P.join()})`};
  s.innerHTML=`<span style="clip-path:${h(-1)}">${im}</span><span style="clip-path:${h(1)}">${im}</span>`;e.insertAdjacentHTML('beforeend',`<b class="sh" style="left:${c.x}px;top:${c.y}px;rotate:${A}deg"></b>`);
  noise(.09,5200,.35,1500);metal(1900,.25,.07);noise(.18,900,.4,250,.07);burst(c.x,c.y,'#ff5a45',22,260,8);burst(c.x,c.y,'#ffd9a0',12,320,5);
  if(calm){s.remove();nwQ('.rb').remove();return done()}const[u,w]=s.children,n=[Math.sin(a),-Math.cos(a)];nwQ('.sh').animate([{scale:'0 1',opacity:1},{scale:'1 1',opacity:1,offset:.35},{scale:'1 0',opacity:0}],{duration:420,fill:'forwards'});
  for(const[q,k]of[[u,1],[w,-1]])q.animate([{translate:'0 0',rotate:'0deg',opacity:1},{translate:`${n[0]*k*12}px ${n[1]*k*12}px`,rotate:k*5+'deg',opacity:1,offset:.3},{translate:`${n[0]*k*70+k*60}px ${n[1]*k*40+230}px`,rotate:k*120+'deg',opacity:0}],{duration:900,easing:'ease-in',fill:'forwards'});
  nwQ('.rb').animate([{opacity:1,scale:'1 1'},{opacity:0,scale:'.5 1.25'}],{duration:380,delay:120,fill:'forwards'});setTimeout(()=>{if(e.isConnected){done();noise(.75,2600,.2,900);Z.put('scroll')}},460)}
 function done(){open=true;e.classList.remove('nwd');e.classList.add('nwo');mv(0);if(!calm){const H=nwQ('.pp').offsetHeight/2-20,z={duration:1100,easing:'cubic-bezier(.45,.05,.2,1)'};nwQ('.rl.c').animate([{opacity:1,scale:'1 1'},{opacity:1,scale:'1 .8',offset:.45},{opacity:0,scale:'1 .7'}],{duration:300,easing:'ease-out'});nwQ('.pp').animate([{clipPath:'inset(43% 0)'},{clipPath:'inset(0 0)'}],z);for(const[q,k]of[['.rl.a',1],['.rl.b',-1]])nwQ(q).animate([{translate:`0 ${k*H}px`},{translate:'0 0'}],z);setTimeout(()=>e.isConnected&&Z.combo(),1000)}}}
