// ===== НАВЧАННЯ: сім коротких глав. Кожна — список кроків, провідниця показує, куди торкнутися =====
// t — слова, at — що підсвітити (рядок: усі знайдені разом; масив: перше, що є), al — що ще можна чіпати, go — кнопка «Далі»,
// wait — лише дивимось, ok — коли крок зроблено, on — підготовка, hold — бій стоїть, free — гравець діє сам, win — чекаємо перемоги, ck — звідси починаємо після поразки
let TUT=null;
const tHas=(id,t=1)=>all(R).some(x=>x.id===id&&x.t>=t),tOn=id=>R.table.some(x=>x.id===id),tFx=(...k)=>R.table.filter(x=>k.some(q=>ITEMS[x.id].fx?.[q])).length;
const tFoe=(id,hp,l,tr,o={})=>({id,n:[...FOES,...BOSSES].find(f=>f.id===id).n,hp,k:o.k||0,tr:tr||{t:'Без особливостей'},t:l.map(([i,t,en])=>({...mk(i,t||1),foe:1,...(en?{en}:{})})),...o});
const tRun=o=>({...newR('learn'),hero:'h0',hp:157,gold:0,table:[],deck:DEF.h0.slice(),st:'pick',loc:'l0',left:1,nodes:[],tn:[],...o,table:(o.table||[]).map(a=>mk(...a)),stash:(o.stash||[]).map(a=>mk(...a))});
const tMine=()=>B?B.P[0]:null,tLog=q=>(B?.log||[]).some(q),BUY=['[data-a="buy"]','.goods'];
const S_LEAVE={t:'Закупилися. Йдемо далі.',at:'[data-a="next"]',ok:()=>R.st==='pick'},S_DAY={t:'Кроків більше немає, час битися.',at:'[data-a="endday"]',ok:()=>R.st==='foe'},S_FIGHT={t:'Коли стіл готовий, починай бій.',at:'[data-a="fight"]',al:'#b-table,#b-stash,.rp',ok:()=>view==='fight'};
const CHAP=[
{n:'Перший ніж',d:'Купити, поставити, побачити бій',p:'m0v2',rw:{b:20},run:()=>tRun({gold:8,tn:[],nodes:['m0'],tg:{m0:[['knife'],['sword'],['coin']]},tf:tFoe('f0',62,[['femur']])}),s:[
 {t:'Вітаю на торжищі! Я Рогата ворожка. Тут б’ються не люди, а речі: ти купуєш їх, розставляєш на столі, і вони воюють самі.',go:1},
 {t:'Це торговець. Торкнись, щоб зайти.',at:'[data-node="m0"]',ok:()=>R.node==='m0'},
 {t:'Торкнись ножа, щоб дізнатися, що він робить.',at:'[data-it="shop:0"]',ok:()=>sel==='shop:0'},
 {t:'Тут написано все про річ: як часто вона діє і скільки шкоди завдає. Ніж слабкий, зате швидкий.',at:'.rp .tx',go:1},
 {t:'Купуй ніж.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('knife')},
 {t:'Можна й швидше: перетягни меч пальцем просто на стіл.',at:'[data-it="shop:1"],#b-table',al:'.rp,#b-stash',ok:()=>tOn('sword')},
 {t:'Це твій стіл. Меч займає два місця, ніж одне. З кожною перемогою місць більшає.',at:'#b-table',go:1},
 S_LEAVE,S_DAY,
 {t:'Твій перший ворог. Видно його здоров’я, а внизу речі, якими він битиметься.',at:'.fo',go:1},
 S_FIGHT,
 {wait:1,ok:()=>B?.tick>16},
 {hold:1,t:'Темна завіса на речі поволі спадає. Коли спаде зовсім, річ ударить сама. Натискати нічого не треба.',at:'[data-f^="0:"]',go:1},
 {hold:1,t:'Угорі здоров’я ворога, унизу твоє. У кого скінчиться раніше, той програв.',at:'.bar.fo',go:1},
 {free:1,win:1}]},
{n:'Душі й здібність',d:'Як втручатися в бій',p:'r2',rw:{b:20},run:()=>tRun({table:[['knife'],['sword'],['femur']],st:'foe',left:0,foes:[tFoe('f13',150,[['axe'],['knife']])]}),s:[
 {t:'Зброя б’ється сама, але вирішуєш бій ти: душами й здібністю героя. Покажу і те, і те.',go:1},
 S_FIGHT,
 {wait:1,ok:()=>tMine()?.souls>0},
 {hold:1,t:'Синя крапля праворуч означає душу. Нова з’являється кожні 3 секунди, а зберігати можна не більше трьох.',at:'.souls,#sn',go:1},
 {hold:1,t:'Торкнись свого меча. Душа зробить його наступний удар у півтора раза сильнішим.',at:'[data-f="0:1"]',ok:()=>tLog(a=>a[2]===0)},
 {wait:1,ok:()=>tMine()?.souls>0},
 {hold:1,t:'Тепер торкнись ворожої сокири. Її наступний удар буде вдвічі слабшим.',at:'[data-f="1:0"]',ok:()=>tLog(a=>a[2]===1)},
 {wait:1,ok:()=>B?.tick>132},
 {hold:1,t:'А це здібність героя. Вона працює раз за бій. У Гробаря це Лопата: одразу дає речам багато заряду.',at:'#ha',ok:()=>tMine()?.used},
 {hold:1,t:'У кожного героя душі й здібність діють по-своєму. Далі сам!',go:1},
 {free:1,win:1},
 {ck:1,on:()=>{R.st='foe';R.foes=[tFoe('f1',205,[['axe'],['knife'],['knife']])];R.side=false;view='run'},t:'А тепер без підказок. Цей сильніший: сам речами його не здолати. Витрачай душі, щойно з’являються, і не забудь про Лопату.',at:'.fo',go:1},
 S_FIGHT,{free:1,win:1}]},
{n:'Два в один',d:'Злиття, торба, продаж',p:'m3v2',rw:{f:1},run:()=>tRun({wins:1,gold:12,table:[['knife'],['sword'],['candle']],nodes:['m0'],tg:{m0:[['knife'],['coin'],['trap']]},tr:[['fang'],['sword'],['coin']],tf:tFoe('f0',185,[['femur',2],['leeches'],['knife']])}),s:[
 {t:'Тут головне правило торжища: дві однакові речі стають однією, сильнішою. Зайди до зброяра.',at:'[data-node="m0"]',ok:()=>R.node==='m0'},
 {t:'У нього є ніж, такий самий, як у тебе. Купи його.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('knife',2)&&!lock},
 {t:'Ножі злилися! Тепер це рівень II, майже вдвічі сильніший. І ще бонус злиття: уся зброя отримала +3 шкоди. Рівнів чотири.',at:'#b-table .it',go:1},
 {t:'Меча тут немає. Онови товар: перший раз коштує 1 монету, далі дорожче.',at:'[data-a="roll"]',ok:()=>R.rolls>0},
 {t:'Ось і другий меч. Купи й злий його зі своїм.',at:['[data-a="buy"]','[data-it="shop:1"]'],ok:()=>tHas('sword',2)&&!lock},
 {t:'Унизу торба. Там речі чекають, але в бою не допомагають. Перетягни свічки в торбу.',at:'#b-table [aria-label^="Свічки"],#b-stash',al:'#b-table,#b-stash,.rp',ok:()=>R.stash.some(x=>x.id==='candle')},
 {t:'Непотрібне можна продати за пів ціни. Перетягни свічки на «Продаж».',at:'#b-stash,#sell',ok:()=>!tHas('candle')},
 S_LEAVE,S_DAY,{...S_FIGHT,ck:1,t:'Тепер твої два леза варті чотирьох. Покажи їм ворога.'},{free:1,win:1}]},
{n:'Отрута, вогонь і щит',d:'Чотири види сили',p:'m1v2',rw:{b:30},run:()=>tRun({wins:1,gold:8,table:[['sword']],nodes:['m1'],tg:{m1:[['fang'],['candle'],['shield'],['shroom']]},tf:tFoe('f3',165,[['axe'],['sword'],['coin']],{sh:70,t:'Починає бій зі щитом'})}),s:[
 {t:'Попереду Лицар із товстим щитом. Самим мечем його довго рубати. Зайдімо до знахарки.',at:'[data-node="m1"]',ok:()=>R.node==='m1'},
 {t:'Ікло отруює. Отрута б’є раз на секунду повз щит і не минає до кінця бою. Вона накопичується.',at:'[data-it="shop:0"]',go:1},
 {t:'Свічки підпалюють. Вогонь б’є двічі на секунду, теж повз щит, але швидко згасає.',at:'[data-it="shop:1"]',go:1},
 {t:'Щит стримує лише удари зброї. Від отрути й вогню він не рятує.',at:'[data-it="shop:2"]',go:1},
 {ck:1,t:'Щит Лицаря обійдуть отрута й вогонь. Купи дві такі речі: зелене число означає отруту, помаранчеве вогонь.',at:BUY,al:'.goods,.rp,#b-table,#b-stash',ok:()=>tFx('psn','brn')>=2&&!lock},
 {t:'Тепер захист: візьми щит, він прийме удар ворожого меча.',at:['[data-a="buy"]','[data-it="shop:2"]'],al:'.goods,.rp',ok:()=>tHas('shield')||R.gold<4},
 S_LEAVE,S_DAY,{...S_FIGHT,t:'Подивимось, чи врятує його щит.'},
 {wait:1,ok:()=>B?.P[1].psn>0||B?.P[1].brn>0||B?.tick>140},
 {hold:1,t:'Числа на смузі здоров’я: золоте це щит, зелене отрута, помаранчеве вогонь. Здоров’я тане, хоч щит іще стоїть!',at:'.bar.fo',go:1},
 {free:1,win:1}]},
{n:'Комбо',d:'Важить, що з чим стоїть',p:'l4',rw:{f:1},run:()=>tRun({wins:2,gold:4,table:[['knife'],['candle'],['sword']],stash:[['dart']],nodes:['m4'],tg:{m4:[['shield'],['coin']]},tf:tFoe('f13',300,[['chain',2],['femur'],['heart']])}),s:[
 {t:'Місце на столі важить. Перша річ на 15% сильніша, остання на 15% швидша, а середня інколи діє двічі.',at:'#b-table',go:1},
 {t:'Меч твій найсильніший. Перетягни його на перше місце, ліворуч.',at:'#b-table',al:'#b-stash,.rp',ok:()=>R.table[0]?.id==='sword'},
 {t:'Тепер зберімо комбо. Зайди до лікаря.',at:'[data-node="m4"]',ok:()=>R.node==='m4'},
 {t:'Купи щит. Меч і щит разом дають комбо.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('shield')},
 {t:'Комбо «Варта»: сусіди меча й щита стали на 25% сильнішими. Речі комбо світяться одним кольором.',at:'#b-table',go:1},
 {t:'Усі комбо записані в рюкзаку. Відкрий його.',at:'.bagb',ok:()=>bag},
 {t:'Угорі ті, що вже діють. Далі ті, яким бракує найменше. Намальовано, які речі потрібні.',at:['.cmb .pan.act','.cmb .pan'],go:1},
 {t:'Закрий рюкзак.',at:'.bh [data-a="stat"]',ok:()=>!bag},
 {t:'Є ще секретні пари: дві речі, що мають стояти поруч. Перетягни дротик із торби на стіл упритул до ножа або меча.',at:'#b-table,#b-stash',al:'.rp',ok:()=>comboOn().some(q=>q.c.id==='venomed')},
 {t:'Зірка між речами означає, що пара працює! «Отруєне лезо»: зброя тепер ще й отруює. Решту пар знайдеш сам.',at:'#b-table',go:1},
 S_LEAVE,S_DAY,{...S_FIGHT,ck:1,t:'Перед боєм іще можна переставити речі. Готовий? Вперед.'},{free:1,win:1}]},
{n:'Темний бік',d:'Одноразові, чари, реліквії',p:'magev2',rw:{b:40},run:()=>tRun({wins:3,hp:230,gold:12,left:2,table:[['cannon'],['sword',2]],nodes:['m9'],tn:[['mage'],[]],tg:{m9:[['powder'],['censer'],['bomb']]},tf:tFoe('f2',360,[['skull'],['fang'],['snake'],['knife',2]],{t:'Без особливостей'},{elite:true})}),s:[
 {t:'Гармата б’є дуже боляче, але лише раз за бій: на ній мітка 1×. Потім вона гасне.',at:'#b-table .it',go:1},
 {t:'Намальоване на мітці й перезаряджає річ. Ходімо до гармаша по порохівницю.',at:'[data-node="m9"]',ok:()=>R.node==='m9'},
 {t:'Купи порохівницю.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('powder')},
 {t:'Перезаряджає лише сусід. Постав порохівницю впритул до гармати, і мітка стане золотою.',at:'#b-table',al:'#b-stash,.rp',ok:()=>{const i=R.table.findIndex(x=>x.id==='cannon');return[R.table[i-1],R.table[i+1]].some(x=>x?.id==='powder')}},
 {t:'Готово! Порохівниця перезаряджає скільки завгодно разів. А от Пісковий годинник чи Зброяр лише раз за бій.',at:'#b-table',go:1},
 S_LEAVE,
 {t:'А тут живе чарівниця. Вона робить речі особливими, але не задарма.',at:'[data-node="mage"]',ok:()=>R.node==='mage'},
 {on:()=>{const x=all(R).find(x=>x.id==='sword');x.of=[{e:'leech',c:'chains'},{e:'crit',c:'toll'},{e:'swift',c:'wrath'}];x.ofk=R.wins},t:'Обери меч.',at:'.brd [aria-label^="Меч"]',ok:()=>at(sel)?.id==='sword'},
 {t:'Тисни «Зачарувати».',at:['[data-a="ench"]','.brd [aria-label^="Меч"]'],ok:()=>ench},
 {t:'Три закляття, і за кожне три ціни: монети, здоров’я або прокляття. Прокляття дається задарма, але шкодить до кінця гри.',at:'.rp',go:1},
 {t:'Обери закляття й ціну, яка тобі до вподоби.',at:['.rp .off','[data-a="ench"]','.brd [aria-label^="Меч"]'],al:'.rp,.brd [aria-label^="Меч"]',ok:()=>all(R).some(x=>x.en.length)},
 S_LEAVE,
 {on:()=>{R.st='relic';R.rc=[0,13,5];relP=-1},t:'Реліквії діють самі до кінця гри. Їх дають елітні вороги, боси й кожен раунд дуелі. Торкнись тієї, що подобається.',at:'.scene',ok:()=>relP>=0},
 {t:'Візьми її. Або торкнись іншої, щоб порівняти.',at:'.acts [data-rel]',al:'.scene',ok:()=>R.rel.length>0},
 {ck:1,on:()=>{R.st='foe';R.foes=[R.tf]},t:'Елітний ворог: сильніший за звичайного, зате й нагорода краща. Зайві душі тримай для пастки: своя душа теж її перезаряджає.',at:'.fo',go:1},
 S_FIGHT,{free:1,win:1}]},
{n:'Своя колода',d:'Труни, герої і бос',p:'f7',rw:{b:50,e:1},run:()=>tRun({left:0}),s:[
 {on:()=>{view='packs';op=null},t:'У трунах лежать нові карти. Купуєш їх за кістки, а кістки дають за бої. Є й безкоштовні.',at:'.packs>div:first-child',go:1},
 {on:()=>{dh=G.hero;dkF='';bdO=false;mine=false;page=0;view='deck'},t:'Це колода: 12 карт, із них щонайменше 5 класових. Торговці продають переважно речі з неї, тож зайвого не бери.',at:'.side',go:1},
 {t:'Не знаєш, що зібрати? «Готові» складе колоду довкола комбо з карт, які в тебе вже є.',at:['[data-a="bds"]','.side'],go:1},
 {on:()=>{hfor='menu';view='heroes'},t:'Героїв шість, і кожен б’ється по-своєму. Обери, з ким підеш на боса.',br:1,at:'.hs',al:'.hs',go:1,b:'Іду з ним'},
 {on:()=>{const h=HERO(G.hero);G.R={...tRun({wins:2,gold:22,left:3,table:[[h.s,2]]}),hero:h.id,hp:h.hp+130,deck:(deckBad(G.decks[h.id],h.id)?DEF[h.id]:G.decks[h.id]).slice(),tn:null,boss:1};R=G.R;R.tf=tFoe('f7',400,[['scepter'],['knife'],['mace']],null,{boss:1,k:1});R.nodes=offer(R);view='run'},ck:1,t:'Тепер усе сам. Три кроки: торговці, події чи чарівниця. Купуй, зливай, шукай комбо. Потім на тебе чекає Король могил.',go:1,b:'Я готовий'},
 {free:1,win:1}]}];
// ----- хід навчання -----
const tN=()=>CHAP.filter((_,i)=>G.tut?.d?.includes(i)).length,tNext=()=>CHAP.findIndex((_,i)=>!G.tut?.d?.includes(i));
function tutGo(c){if(DU||G.R?.mode==='duel')return toast('Спершу закінчи дуель');tutEnd();G.tut={d:[],...G.tut,ask:1};TUT={c,i:-1,back:G.R,fail:0};G.R=null;G.R=CHAP[c].run();R=G.R;autoMerge(R);B=null;bag=false;foeI=false;sel=null;ench=null;lock=false;speed=1;view='run';pickF=0;Z.bell();save();
 $('#toast').className='';$('#fx').insertAdjacentHTML('afterend','<div id="tut"><i></i><div class="tb"></div></div>');tutStep(0);TUT.h=setInterval(tutTick,90)}
function tutEnd(){if(!TUT)return;clearInterval(TUT.h);$('#tut')?.remove();G.R=TUT.back;R=G.R;TUT=null;B=null;bag=false;sel=null;ench=null;relP=-1;lock=false;save()}
const tutS=()=>TUT&&CHAP[TUT.c].s[TUT.i];
function tutStep(i){const C=CHAP[TUT.c],s=C.s[i];TUT.i=i;TUT.won=false;TUT.pos='';if(!s)return;if(s.on){sel=null;ench=null;s.on();R=G.R}if(s.ck||!i)TUT.ck={i,r:JSON.stringify(G.R)};if(s.on||!i)draw();TUT.hold=!!s.hold;
 const e=$('#tut .tb');e.innerHTML=s.t?`${img('m3v2')}<div><p>${s.t}</p><div class="tf"><u><i style="width:${(i+1)/C.s.length*100}%"></i></u><button data-tut="ask">Вийти</button>${s.go?`<button class="btn go" data-tut="go">${s.b||'Далі'}</button>`:''}</div></div>`:'';tutTick()}
function tutTick(){const s=tutS();if(!s)return;const T=$('#tut');if(!T)return;let k=false;try{k=s.win?TUT.won:s.ok?s.ok():false}catch{}
 if(k&&!lock&&!D)return tutStep(TUT.i+1);const off=!s.t||!!document.querySelector('.end,.stt')||!!D?.g;T.classList.toggle('off',off);if(!off)tutPos(s,T)}
function tutPos(s,T){const l=[s.at||[]].flat(),els=l.map(q=>[...app.querySelectorAll(q)].filter(e=>e.offsetWidth)).find(a=>a.length)||[],b=T.lastElementChild,sp=T.firstElementChild,W=b.offsetWidth,H=b.offsetHeight;let r=null;
 for(const e of els){const q=e.getBoundingClientRect(),a=loc(q.left,q.top),c=loc(q.right,q.bottom),z=[Math.min(a.x,c.x),Math.min(a.y,c.y),Math.max(a.x,c.x),Math.max(a.y,c.y)];r=r?[Math.min(r[0],z[0]),Math.min(r[1],z[1]),Math.max(r[2],z[2]),Math.max(r[3],z[3])]:z}
 const key=[r&&r.map(Math.round),W,H,SW].join();if(TUT.pos===key)return;TUT.pos=key;
 if(!r){sp.style.cssText=`left:${SW/2}px;top:${SH/2}px;width:0;height:0`;sp.className='no';b.style.left=(SW-W)/2+'px';b.style.top=(SH-H)/2+'px';return}
 r=[Math.max(2,r[0]-5),Math.max(2,r[1]-5),Math.min(SW-2,r[2]+5),Math.min(SH-2,r[3]+5)];sp.className='';sp.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]-r[0]}px;height:${r[3]-r[1]}px`;
 const cx=(r[0]+r[2])/2,cy=(r[1]+r[3])/2,cl=(v,m)=>Math.max(6,Math.min(m-6,v)),o=[[cx-W/2,r[1]-H-9],[cx-W/2,r[3]+9],[r[2]+9,cy-H/2],[r[0]-W-9,cy-H/2]].map(([x,y])=>{x=cl(x,SW-W);y=cl(y,SH-H);return[x,y,Math.max(0,Math.min(x+W,r[2])-Math.max(x,r[0]))*Math.max(0,Math.min(y+H,r[3])-Math.max(y,r[1]))]}).sort((a,b)=>a[2]-b[2])[0];if(tutS().br){o[0]=SW-W-6;o[1]=SH-H-6}b.style.left=o[0]+'px';b.style.top=o[1]+'px'}
// чіпати можна лише те, про що йдеться: решта натисків не проходить
function tutBlock(e){if(!TUT||!e.target.closest||e.target.closest('#nm'))return;const s=tutS(),on=e.target;if(!s||s.free||on.closest('#tut .tb,.end,.stt')||on.closest('#mvp,[data-a="snd"],[data-a="speed"],.hud [data-a="menu"]'))return;
 const l=[s.at||[]].flat(),q=l.find(q=>app.querySelector(q)),sel1=[q,s.al].filter(Boolean).join(',');if((!s.go||s.al)&&sel1&&on.closest(sel1))return;e.stopImmediatePropagation();e.preventDefault();if(e.type==='click'){const b=$('#tut .tb');if(b&&!calm)b.animate([{transform:'scale(1.05)'},{transform:'none'}],{duration:200})}}
for(const k of['pointerdown','click'])addEventListener(k,tutBlock,true);
addEventListener('click',e=>{const b=e.target.closest('[data-tut]');if(!b)return;e.stopImmediatePropagation();const k=b.dataset.tut;Z.tap();
 if(k==='go'){if(tutS()?.go)tutStep(TUT.i+1)}else if(k==='ask')tutAsk();else if(k==='stay')$('.end.ta')?.remove();else if(k==='out'){tutEnd();view='tut';draw()}else if(k==='menu'){tutEnd();view='menu';draw()}
 else if(k==='on'){TUT.won=true;B=null;view='run';draw();tutTick()}else if(k==='again'){const c=TUT.ck;G.R=JSON.parse(c.r);R=G.R;B=null;TUT.fail++;if(R.tf)R.tf.hp=Math.round(R.tf.hp*.85**TUT.fail);if(R.foes)R.foes.forEach(f=>f.hp=Math.round(f.hp*.85**TUT.fail));const on=CHAP[TUT.c].s[c.i].on;view='run';CHAP[TUT.c].s[c.i].on=null;try{tutStep(c.i)}finally{CHAP[TUT.c].s[c.i].on=on}draw()}
 else if(k==='claude'){tutEnd();G.tut.ask=1;save();ACT.claude()}else if(k==='no'){G.tut={d:[],...G.tut,ask:1};save();draw()}else if(k==='rules'){rules=true;view='menu';draw()}else if(/^\d$/.test(k))tutGo(+k)});
function tutAsk(){$('.end.ta')?.remove();app.insertAdjacentHTML('beforeend',`<div class="end askq ta"><div class="pan"><h2>Вийти з навчання?</h2><p>Пройдені глави збережено. Цю главу наступного разу почнеш спочатку, вона на кілька хвилин.</p><div class="two"><button class="btn go" data-tut="stay">Лишитися</button><button class="btn" data-tut="out">Вийти</button></div></div></div>`)}
// продавати можна лише тоді, коли про це крок або гравець діє сам: інакше глава застрягла б
const tutKeep=()=>{const s=tutS();return!!s&&!s.free&&!String(s.at).includes('#sell')};
// ----- кінець бою в навчанні -----
function tutPrize(c){const r=CHAP[c].rw,o=[];if(G.tut.d.includes(c))return o;G.tut.d.push(c);if(r.b){G.bones+=r.b;o.push(`<span class="pill">+${r.b} кісток</span>`)}if(r.f){G.free+=r.f;o.push('<span class="pill good">+1 безкоштовна труна</span>')}
 if(r.e){const l=poolOf(G.hero).filter(k=>ITEMS[k].r===3),n=l.filter(k=>!G.own[k]),k=rnd(n.length?n:l);G.own[k]=(G.own[k]||0)+1;o.push(`<span class="tpz" style="--c:${colr(k)}">${img(k)}<b style="color:${RC[3]}">${ITEMS[k].n}</b><small>Епічна карта твоя</small></span>`)}save();return o}
function tutFin(){if(B.end)return;B.end=true;const w=won(),c=TUT.c,last=w&&TUT.i===CHAP[c].s.length-1,d=document.createElement('div');Z[w?'win':'loss']();d.className='end';let h='',bt='';const B1=(k,t,g)=>`<button class="btn ${g?'go':''}" data-tut="${k}">${t}</button>`;
 if(!w){h=`<h2 style="color:#ff5a45">Не вийшло</h2><p>${B.P[0].used?'Витрачай душі одразу, як з’являються: три крапки без діла не допомагають.':'Ти не скористався здібністю героя. Вона раз за бій, але дуже сильна.'} Ворог теж утомився: тепер у нього менше здоров’я.</p>`;bt=B1('again','Ще раз',1)+B1('out','До глав')}
 else if(!last){h='<h2 style="color:var(--gold)">Перемога!</h2><p>Так тримати. Ідемо далі.</p>';bt=B1('on','Далі',1)}
 else{const p=tutPrize(c),n=tNext(),e=c===CHAP.length-1;h=`<h2 style="color:var(--gold)">${e?'Навчання пройдено!':`Глава ${c+1} пройдена!`}</h2>${p.length?`<div class="tpr">${p.join('')}</div>`:''}<p>${e?'Тепер ти знаєш торжище. Найкраще далі: пробна дуель проти бота, а потім із живим другом.':`Далі: «${CHAP[c+1].n}». ${CHAP[c+1].d}.`}</p>`;bt=e?B1('claude','Пробна дуель',1)+B1('menu','У меню'):B1(c+1,'Наступна глава',1)+B1('menu','У меню')}
 d.innerHTML=`<div class="pan tpn">${h}<div class="two">${bt}</div></div>`;$('.fight')?.append(d)}
// ----- список глав і запрошення новачкові -----
function vTut(){const n=tNext();app.innerHTML=`<div class="head"><button class="btn" data-a="menu">Назад</button><h2>Навчання</h2><span style="color:var(--dim);font-size:15px">Пройдено ${tN()} з ${CHAP.length}. Кожна глава на кілька хвилин</span></div><div class="tch">${CHAP.map((c,i)=>{const d=G.tut?.d?.includes(i),r=c.rw;return`<button class="pan ${d?'dn':''} ${i===n?'nx':''}" data-tut="${i}">${img(c.p)}<span><b class="f">${i+1}. ${c.n}</b>${c.d}<em>${d?'✓ пройдено':[r.b?`${r.b} кісток`:'',r.f?'труна':'',r.e?'епічна карта':''].filter(Boolean).join(' і ')}</em></span></button>`}).join('')}<button class="pan" data-tut="rules">${img('book')}<span><b class="f">Правила</b>Усе коротко, сторінками<em>довідник</em></span></button></div>`}
const tutNew=()=>!G.tut&&!G.best&&!G.dw&&!G.log?.length&&!R&&!rules&&!lkBack();
const tutHi=()=>`<div class="end"><div class="pan tpn"><div class="thi">${img('m3v2')}<div><h2 style="color:var(--gold)">Ти тут уперше?</h2><p>Проведу тебе за руку: сім коротких глав, від першого ножа до боса. За кожну є нагорода.</p></div></div><div class="two"><button class="btn go" data-tut="0">Почати навчання</button><button class="btn" data-tut="no">Я розберуся сам</button></div></div></div>`;
