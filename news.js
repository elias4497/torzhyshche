// ===== КОРОЛІВСЬКИЙ УКАЗ: сувій з печаткою, який гравець розрізає, а всередині — що змінилося в грі =====
// Нове оновлення: зміни id і pages, і кожен гравець раз побачить сувій у меню. Рядок: [картинка, назва, що робить річ, що змінилося]
const NEWS={id:26,pages:[
{h:'Про торговців',p:'Кожен торговець тепер продає лише те, що написано під його ім’ям, і вибір у нього більший.',l:[
 ['shield','Лише своє','Зброяр продає зброю, знахарка отруту й лікування, Чумний лікар щити, шипи й лікування, Свічкар вогонь і чари часу.','Більше половини речей із твоєї колоди, решта спільні та речі твого героя'],
 ['candle','Хто до кого приходить','Свічкар приходить лише до Палія й Годинникаря, бо вогонь і чари часу потрібні саме їм.','Речі чужих героїв шукай у Мандрівника'],
 ['coin','Менше повторів','Те, що вже лежить у тебе на столі чи в торбі, трапляється вдвічі рідше. Дві однакові речі поруч тепер рідкість.','IV рівень зібрати важче, але можна'],
 ['key','Порядок на прилавку','Першою лежить річ, яка зіллється з твоєю. Далі від дешевих до дорогих.','Нове'],
 ['orb','Шукаєш свою колоду?','Рогата ворожка й Чорний ринок продають лише речі з твоєї колоди.','Туди варто йти по злиття']]},
{h:'Про здоров’я в дуелі',p:'Більше ніяких множників. Скільки здоров’я бачиш угорі біля серця, з таким і вийдеш у бій проти гравця.',l:[
 ['heart','З чого починаєш','Годинникар 515, Кривавий граф 420, Відьма 395, Гробар 393, Залізна діва 338, Палій 323.','Після кожного раунду обидва гравці отримують +200'],
 ['bblade','Плата кров’ю','Ціна на Чорному ринку та в подіях показує справжнє здоров’я, яке ти втратиш у бою.','Було: віддавав 25, а в бою бракувало 59 і більше. Стало: віддаєш 63, і бракує рівно 63']]},
{h:'Про зілля',p:'Раніше зілля спрацьовувало один раз за бій, а далі його перезаряджав казанок. Тепер воно саме діє кілька разів. Мітка ×2 на речі показує, скільки разів лишилося.',l:[
 ['vial','Флакон крові','Лікує тебе на 34. Вмикається, коли в тебе менше 70% здоров’я.','Було: 1 раз по 40. Стало: 2 рази по 34, кожен рівень додає ще раз'],
 ['herbs','Пучок трав','Лікує тебе на 18, коли в тебе менше 70% здоров’я. Першого разу ще й знімає половину отрути й вогню.','Було: 1 раз по 30. Стало: 2 рази по 18, кожен рівень додає ще раз'],
 ['syringe','Чумний шприц','Отруює ворога: 3 отрути на початку бою і ще 8 за кожен укол.','Було: 1 укол за бій. Стало: 2 уколи'],
 ['cocoon','Живий кокон','Дає ворогу 11 отрути й сповільнює всі його речі на 2,5 секунди.','Було: 1 раз за бій. Стало: 2 рази']]},
{h:'Про казанок і точило',p:'Обидві речі лежать у торбі й у бою не діють. На кожному 3-му кроці дня вони дають тобі дрібничку. Продай її, і одна з твоїх речей стане сильнішою до кінця гри.',l:[
 ['kettle','Казанок зілля','Варить одну з трьох: Цілющу мазь (+5 лікування), Жарову смолу (+2 вогню) або Краплю мору (+1 отрути).','Було: перезаряджав зілля. Стало: варить дрібнички'],
 ['whet','Точило','Дає одну з трьох: Поламаний камінь (+2 шкоди), Ковану латку (+6 щита) або Оливу для леза (+6% шансу вдарити вдвічі сильніше).','Було: перезаряджало пастку й кілок. Стало: дає дрібнички'],
 ['kettle','Що дають вищі рівні','Два однакові казанки чи точила зливаються. Тоді дрібничка може випасти ще до 3-го кроку.','Шанс на кожному кроці: рівень II 10%, III 16%, IV 22%'],
 ['pouch','Якщо торба повна','Дрібничка не пропаде. Звільни місце, і вона з’явиться на наступному кроці.','Нічого не втратиш']]},
{h:'Про зброю і плащ',p:'Пастці й кілку більше не потрібне точило: вони самі б’ють кілька разів за бій.',l:[
 ['trap','Пащека пастки','Завдає 66 шкоди й сповільнює одну річ ворога на 4 секунди.','Було: 1 удар. Стало: 2 удари, кожен рівень додає ще один'],
 ['stake','Осиковий кілок','Завдає 25 шкоди. Коли у ворога менше третини здоров’я, б’є втричі сильніше.','Було: 1 удар по 36. Стало: 2 удари по 25, кожен рівень додає ще один'],
 ['cloak','Плащ ночі','Дає 22 щита, але за кожну дію забирає в тебе 3 здоров’я.','Нове: поки плащ на столі, жодна твоя річ не забере в тебе більше 3 здоров’я за раз'],
 ['bblade','Приклад із плащем','Кривавий клинок забирає в тебе 3 здоров’я замість 6, а Дволезий меч 3 замість 8.','Діє лише в бою. На Чорному ринку ціна кров’ю така сама']]},
{h:'Про дрібнички',p:'Перетягни дрібничку на «Продаж». Бонус отримає випадкова річ на столі, якій він підходить. Хочеш підсилити певну річ? Решту сховай у торбу.',l:[
 ['shard','Поламаний камінь','Додає 2 шкоди випадковій зброї на столі.','Нова річ. Її дає точило'],
 ['oil','Олива для леза','Випадкова зброя на столі отримує +6% шансу вдарити вдвічі сильніше.','Нова річ. Її дає точило'],
 ['powder','Порохівниця й Кадило','Порохівниця перезаряджає бомби й гармати, Кадило перезаряджає священні речі. Мають стояти поруч із ними.','Працюють, як раніше'],
 ['smith','Зброяр і Пісковий годинник','Якщо зілля, пастка чи кілок уже згасли, дають їм спрацювати ще один раз.','Повертають 1 раз, а не всі']]}]};
const nwQ=q=>document.querySelector('#nws '+q);
// сувій сам лягає на стіл у меню, один раз на оновлення. Новачкові він ні до чого
function nwMaybe(){if(G.nw===NEWS.id)return;if(tutNew()){G.nw=NEWS.id;save();return}if(upFree()&&!rules&&!TUT&&!newV)nwOpen()}
const nwKill=()=>document.querySelector('#nws')?.remove();
function nwClose(){G.nw=NEWS.id;save();const e=document.querySelector('#nws');if(!e)return;Z.tap();if(calm)return e.remove();e.style.pointerEvents='none';e.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>e.remove()}
const nwText=()=>`<h2>Королівський указ</h2><p class="ld">Слухайте всі, хто торгує на Проклятому торжищі! Відтепер речі працюють так.</p>${NEWS.pages.map(g=>`<h3>${g.h}</h3><p class="ld">${g.p}</p><div class="gr">${g.l.map(([i,a,b,c])=>`<div>${img(i)}<p><b>${a}</b>${b}<i>${c.replace(' Стало:','<br>Стало:')}</i></p></div>`).join('')}</div>`).join('')}<div class="ft">${img('nw-seal')}<button data-nw="end">Прочитано</button></div>`;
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
