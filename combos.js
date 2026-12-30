// ===== КОМБО: певні речі разом на столі дають бонус =====
// any — скільки речей зі списку потрібно; pair — дві речі поруч (секретні, доки не відкриєш); stat — речі однієї стихії
// f(u,T,A) міняє речі на початку бою: u — учасники, T — сторона, A — усі речі столу
const mulS=(l,k,v)=>l.forEach(x=>{if(x.s[k])x.s[k]=Math.round(x.s[k]*v)}),fastS=(l,v)=>l.forEach(x=>x.s.T=Math.max(16,Math.round(x.s.T*(1-v)))),nbS=(u,A)=>A.filter((x,i)=>!u.includes(x)&&(u.includes(A[i-1])||u.includes(A[i+1]))),pow=(l,v)=>l.forEach(x=>{amp(x.s,v);KEYS.forEach(k=>x.s[k]=Math.round(x.s[k]))}),is=(u,...id)=>u.filter(x=>id.includes(x.x.id));
const COMBOS=[
{id:'blades',g:'Рій',n:'Рій лез',any:3,of:['knife','nails','stake','femur','dice','jaw','bones','dart','needles'],t:'ці речі б’ють на 35% частіше',f:u=>fastS(u,.35)},
{id:'nest',g:'Рій',n:'Осине гніздо',any:3,of:['fang','snake','shroom','ring','leeches','syringe','dart'],t:'кожна дія однієї дає іншим пів секунди заряду',f:u=>u.forEach(x=>x.s.gang=1)},
{id:'lights',g:'Рій',n:'Сотня вогників',any:3,of:['candle','torch','bomb','hand','idol','flint'],t:'ці речі починають бій на чверть зарядженими',f:u=>u.forEach(x=>x.c=Math.max(x.c,Math.round(x.s.T/4)))},
{id:'hoard',g:'Рій',n:'Скарб мерця',any:3,of:['coin','key','scroll','rosary','ring','dice'],t:'60 щита на початку і +5 монет після бою',gold:5,f:(u,T)=>T.sh+=60},
{id:'guard',g:'Загін',n:'Варта',any:2,of:['shield','mace','hammer','helm','sword','mirror','tower','gaunt','knight','mail','dsword','knuck'],t:'сусіди цих речей на 25% сильніші',f:(u,T,A)=>pow(nbS(u,A),1.25)},
{id:'ward',g:'Загін',n:'Лазарет',any:2,of:['heart','chalice','bouquet','phoenix','bat','band','purif'],t:'коли ці речі лікують, вони ще й дають пів стільки щита',f:u=>u.forEach(x=>x.s.sh+=Math.round(x.s.heal/2))},
{id:'dungeon',g:'Загін',n:'Катівня',any:2,of:['chain','fork','xbow','cleaver','skull','spider','pitch','ladder','drill'],t:'сусіди цих речей на 20% швидші',f:(u,T,A)=>fastS(nbS(u,A),.2)},
{id:'seer',g:'Загін',n:'Кабінет провидиці',any:2,of:['orb','glass','book','scales','lantern','mask'],t:'сусіди цих речей мають +25% шанс подвійної дії',f:(u,T,A)=>nbS(u,A).forEach(x=>x.s.crit+=.25)},
{id:'giants',g:'Велети',n:'Поступ велетів',any:2,of:['axe','scythe','fist','coffin','cannon','trap','block'],t:'приголомшують річ ворога на 1 с, а удари багаторазових ще й проходять крізь щит',f:u=>u.forEach(x=>{if(!x.s.once)x.s.pierce=1;x.s.slow+=1})},
{id:'siege',g:'Велети',n:'Облога',any:2,of:['barrel','cannon','cauldron','dragon','claw','hydra','axe','bking','sabbat'],t:'перша дія кожної з цих речей на 60% сильніша',f:u=>u.forEach(x=>x.s.first2=1)},
{id:'keep',g:'Велети',n:'Фортеця',any:2,of:['gargoyle','obelisk','throne','trap','barrel','fist','bigben','forge','scythe','gate'],t:'на початку бою отримуєш 100 щита',f:(u,T)=>T.sh+=100},
{id:'volley',g:'Залп',n:'Останній залп',any:3,of:Object.keys(ITEMS).filter(k=>ITEMS[k].once&&!(ITEMS[k].fx?.heal&&!ITEMS[k].fx.dmg)),t:'твої одноразові речі на 20% сильніші. Лікувальні не рахуються',f:u=>pow(u,1.2)},
{id:'plague',g:'Стихія',n:'Чума',any:3,stat:'psn',t:'уся твоя отрута на 20% сильніша',f:(u,T,A)=>mulS(A,'psn',1.2)},
{id:'blaze',g:'Стихія',n:'Пожежа',any:3,stat:'brn',t:'твій вогонь згасає на чверть повільніше',f:(u,T)=>T.keep=1},
{id:'wall',g:'Стихія',n:'Стіна',any:3,stat:'sh',t:'усі твої щити на 45% міцніші',f:(u,T,A)=>mulS(A,'sh',1.45)},
{id:'blood',g:'Стихія',n:'Жива кров',any:3,stat:'heal',t:'усе твоє лікування на 35% сильніше',f:(u,T,A)=>mulS(A,'heal',1.35)},
{id:'arsenal',g:'Стихія',n:'Арсенал',any:4,stat:'dmg',t:'уся твоя зброя на 15% сильніша',f:(u,T,A)=>mulS(A,'dmg',1.15)},
{id:'boom',n:'Пороховий льох',pair:[['candle','torch'],['barrel']],t:'діжка вибухає на третину раніше',f:u=>fastS(is(u,'barrel'),.34)},
{id:'hunter',n:'Мисливець на вампірів',pair:[['stake'],['coffin','bat']],t:'кілок б’є вдвічі сильніше',f:u=>mulS(is(u,'stake'),'dmg',2)},
{id:'gaze',n:'Нескінченний погляд',pair:[['mirror'],['eyejar','feather','mask']],t:'ці речі мають +40% шанс подвійної дії',f:u=>u.forEach(x=>x.s.crit+=.4)},
{id:'charge',n:'Подвійний заряд',pair:[['cannon'],['bomb']],t:'гармата заряджається на 25% швидше',f:u=>fastS(is(u,'cannon'),.25)},
{id:'brew',n:'Відьомське вариво',pair:[['cauldron'],['shroom','herbs']],t:'казан удвічі отруйніший',f:u=>mulS(is(u,'cauldron'),'psn',2)},
{id:'voodoo',n:'Голки вуду',pair:[['doll'],['nails','syringe','stake']],t:'шипи ляльки втричі гостріші',f:u=>is(u,'doll').forEach(x=>x.s.thorns*=3)},
{id:'king',n:'Мертвий король',pair:[['crown'],['skull','jaw']],t:'корона сильнішає в бою вдвічі швидше',f:u=>is(u,'crown').forEach(x=>x.s.grow*=2)},
{id:'throne2',n:'Коронація',pair:[['throne'],['bell','crown']],t:'трон діє на початку бою й дає сусідам удвічі більше заряду',f:u=>is(u,'throne').forEach(x=>{x.s.start=true;x.s.charge*=2})},
{id:'fullmoon',n:'Повня',pair:[['moon'],['bat','cage']],t:'крилата річ робить на 2 удари більше',f:u=>is(u,'bat','cage').forEach(x=>x.s.multi+=2)},
{id:'interest',n:'Відсотки',pair:[['scroll'],['coin','key']],t:'+6 монет після бою',gold:6,f:()=>{}},
{id:'rebirth',n:'Відродження',pair:[['phoenix'],['vial','heart']],t:'раз за бій, коли мав би загинути, оживаєш із 15% здоров’я',f:(u,T)=>T.revive=1},
{id:'axeman',n:'Кат і в’язень',pair:[['axe','cleaver'],['chain']],t:'річ ката ще й уповільнює всі речі ворога на 2 с',f:u=>is(u,'axe','cleaver').forEach(x=>x.s.slowAll+=2)},
{id:'breath',n:'Подих дракона',pair:[['dragon','claw'],['torch','ember']],t:'драконяча річ діє на 35% частіше',f:u=>fastS(is(u,'dragon','claw'),.35)},
{id:'loop',n:'Петля часу',pair:[['glass'],['compass','bell']],t:'ці речі діють на 40% частіше',f:u=>fastS(u,.4)},
{id:'crow',n:'Голодний ворон',pair:[['cage'],['femur','leeches']],t:'ворон робить на 2 удари більше',f:u=>is(u,'cage').forEach(x=>x.s.multi+=2)},
{id:'cup',n:'Отруєна чаша',pair:[['chalice'],['snake','fang']],t:'чаша ще й накладає 8 отрути',f:u=>is(u,'chalice').forEach(x=>x.s.psn+=8)},
{id:'reflect',n:'Відбиття',pair:[['shield','helm'],['mirror']],t:'ворог отримує 12 шкоди за кожен удар по тобі',f:u=>is(u,'mirror').forEach(x=>x.s.thorns+=12)},
{id:'field',n:'Мінне поле',pair:[['mine'],['trap','bomb']],t:'міна вибухає на 40% сильніше',f:u=>mulS(is(u,'mine'),'dmg',1.4)},
{id:'show',n:'Велике видовище',pair:[['rocket'],['coal','bellows']],t:'Феєрверк вибухає вдвічі сильніше',f:u=>is(u,'rocket').forEach(x=>x.s.qm=(x.s.qm||1)*2)},
{id:'wed',n:'Жаб’яче весілля',pair:[['frog'],['cauldron','ring']],t:'Жаба розводить отруту вдвічі швидше',f:u=>is(u,'frog').forEach(x=>x.s.qm=(x.s.qm||1)*2)},
{id:'pact',n:'Кривава угода',pair:[['bblade'],['coffin','crystal']],t:'Клинок більше не бере плати кров’ю',f:u=>is(u,'bblade').forEach(x=>x.s.free=1)},
{id:'works',n:'Механізм',pair:[['gear'],['pend','sundial']],t:'ці речі на 25% швидші',f:u=>fastS(u,.25)},
{id:'will',n:'Залізна воля',pair:[['thornc','gaunt'],['mirror','gargoyle']],t:'на початку бою два удари ворога не завдають шкоди',f:(u,T)=>T.parry+=2},
{id:'confess',n:'Кривава сповідь',pair:[['rosary'],['knife','sword']],t:'зброя лікує тебе на всю завдану шкоду',f:u=>is(u,'knife','sword').forEach(x=>x.s.leech+=1)},
{id:'venomed',n:'Отруєне лезо',pair:[['dart'],['knife','sword','dsword']],t:'зброя ще й отруює: +3 отрути',f:u=>is(u,'knife','sword','dsword').forEach(x=>x.s.psn+=3)},
{id:'saltw',n:'Сіль на рану',pair:[['salt'],['dsword','scythe','fork']],t:'зброя б’є на 35% сильніше',f:u=>mulS(is(u,'dsword','scythe','fork'),'dmg',1.35)},
{id:'tarfire',n:'Палаюча смола',pair:[['pitch'],['candle','flint','bomb']],t:'вогонь цієї пари вдвічі сильніший',f:u=>mulS(is(u,'candle','flint','bomb'),'brn',2)},
{id:'sear',n:'Припікання',pair:[['band'],['candle','flint']],t:'бинти лікують удвічі більше',f:u=>mulS(is(u,'band'),'heal',2)},
{id:'smithy',n:'Ковальня',pair:[['forge'],['coal','bellows']],t:'Горн діє на 35% частіше',f:u=>fastS(is(u,'forge'),.35)},
{id:'circle',n:'Відьмине коло',pair:[['sabbat'],['hexl','doll','skull']],t:'Шабаш діє на 30% частіше',f:u=>fastS(is(u,'sabbat'),.3)},
{id:'noon',n:'Опівніч',pair:[['bigben'],['bell','pend']],t:'Баштовий годинник діє на 25% частіше',f:u=>fastS(is(u,'bigben'),.25)},
{id:'bristle',n:'Сталева щетина',pair:[['hedge'],['rivet','mail']],t:'Їжак б’є в півтора раза сильніше',f:u=>is(u,'hedge').forEach(x=>x.s.qm=(x.s.qm||1)*1.5)},
{id:'goodboy',n:'Вірний пес',pair:[['hound'],['bones','femur']],t:'Пес кидається вже після 2 дій',f:u=>is(u,'hound').forEach(x=>x.s.pk=2)},
{id:'night',n:'Повелитель ночі',pair:[['cloak'],['gazeh','bat']],t:'Плащ дає вдвічі більше щита',f:u=>mulS(is(u,'cloak'),'sh',2)},
{id:'ratrun',n:'Щурячий похід',pair:[['rat'],['pipe']],t:'Щурячий король рахує кожну малу річ за півтори',f:u=>is(u,'rat').forEach(x=>x.s.qm=(x.s.qm||1)*1.5)},
{id:'scaff',n:'Плаха',pair:[['block'],['axe','cleaver']],t:'колода діє на 12% частіше, а коли у ворога менше третини здоров’я, б’є втричі сильніше',f:u=>{const l=is(u,'block');l.forEach(x=>x.s.exec=true);fastS(l,.12)}},
{id:'swamp',n:'Іскра в болоті',pair:[['gas'],['ptorch','torch']],t:'вибух газу ще й підпалює ворога',f:u=>is(u,'gas').forEach(x=>x.s.gfire=6)},
{id:'offbeat',n:'Збитий ритм',pair:[['metro'],['bclock']],t:'подвійна дія настає на 2 дії раніше',f:u=>is(u,'metro').forEach(x=>x.s.bt2=2)},
{id:'debt',n:'Борг крові',pair:[['iou'],['bcup']],t:'Кістяна чаша починає бій уже раз наповненою',f:u=>is(u,'bcup').forEach(x=>x.s.full=1)}];
// герой: яким комбо потрібно на 1 річ менше
const HCOMBO={h0:['hoard'],h4:['wall','arsenal'],h3:['blaze','lights'],h2:['plague','nest'],h1:['blood'],h5:[]};
const HCT={h0:'«Скарб мерця»: на 1 річ менше',h4:'«Стіна» й «Арсенал»: на 1 річ менше',h3:'«Пожежа» й «Сотня вогників»: на 1 річ менше',h2:'«Чума» й «Осине гніздо»: на 1 річ менше',h1:'«Жива кров»: на 1 річ менше',h5:'бонуси першої й останньої речі в півтора раза більші'};
// що активне на столі: idx — номери речей-учасників. Парне комбо діє на всіх підхожих сусідів, кожну річ підсилює один раз
function comboState(l,hero){const out=[];for(const c of COMBOS){let idx=[],need=c.any||2;if(c.pair){for(let i=0;i<l.length-1;i++){const a=l[i].id,b=l[i+1].id,[x,y]=c.pair;if(x.includes(a)&&y.includes(b)||x.includes(b)&&y.includes(a))for(const j of[i,i+1])if(!idx.includes(j))idx.push(j)}if(idx.length)out.push({c,idx,need,on:true});continue}
 if(hero&&HCOMBO[hero]?.includes(c.id))need--;const seen=new Set;l.forEach((x,i)=>{if(c.stat?(ITEMS[x.id].fx?.[c.stat]||x.en.some(e=>ENCH[e].k===c.stat)):c.of.includes(x.id)&&!seen.has(x.id)){idx.push(i);seen.add(x.id)}});if(idx.length)out.push({c,idx,need,on:idx.length>=need})}return out}
const comboGold=l=>comboState(l,G?.R?.hero).reduce((a,q)=>a+(q.on&&q.c.gold||0),0);
// ===== ГОТОВІ КОЛОДИ: набори довкола одного комбо з карт, які вже є. Нові карти й комбо потрапляють сюди самі =====
const bPairs=(k,D)=>COMBOS.filter(c=>c.pair&&c.pair.some((l,i)=>l.includes(k)&&c.pair[1-i].some(z=>z!==k&&D.includes(z)))),
 bIn=(c,k)=>c.pair?false:c.stat?!!ITEMS[k].fx?.[c.stat]:c.of.includes(k);
// на скільки відсотків частіше виграють столи з цією картою: зміряно тисячами дуелей на випадкових колодах. Нова карта без числа вважається середньою
const PW={femur:-1,sack:-1,scales:-1,bomb:2,coin:-2,host:-1,gaunt:1,censer:-2,boghand:-5,thornc:-7,rivet:1,hound:4,dart:3,mask:-1,bones:8,nails:7,candle:5,xbow:2,flint:3,barrel:6,torch:-2,band:-2,jaw:-3,hand:2,mine:4,urn:-7,frog:7,powder:6,bking:-2,phoenix:7,artery:2,cauldron:-2,purif:3,idol:-5,shroom:1,fork:1,sword:4,stake:1,whet:-2,herbs:5,kettle:-1,meat:-5,knife:4,dsword:-3,bblade:5,trap:-8,orb:1,compass:-1,hedge:-4,mirror:6,shield:-1,throne:-4,pitch:-1,syringe:-4,stopt:-1,helm:-4,pouch:-8,mail:-5,dice:4,rocket:7,ashcl:-2,coal:-4,book:5,glass:4,gear:3,wick:6,feather:-1,tentacle:-10,doll:-3,ember:-2,snake:2,ring:2,tongue:-9,salt:-6,bigben:-1,eyejar:4,thirst:7,crystal:1,cocoon:-5,cloak:-3,bat:13,sickle:-7,bouquet:-5,scythe:-8,cage:5,forge:2,sala:-3,smith:-8,skull:-4,spade:-4,axe:-5,chain:-1,hydra:-5,sundial:-5,bell:-1,gazeh:-3,heart:6,oath:5,chalice:10,coffin:7,puppet:-5,tower:9,obelisk:-5,cleaver:-2,scepter:-3,knight:-3,mace:3,hammer:3,spider:-3,pend:-6,cannon:-7,dragon:-2,horn:7,sabbat:-6,crown:2,claw:4,moon:10,fist:-5};
// наскільки карта k пасує до вже обраних D у колоді на тему c
function bGain(k,D,c,h){const I=ITEMS[k],n=D.filter(z=>bIn(c,z)).length,w=D.map(z=>ITEMS[z].w),once=D.filter(z=>ITEMS[z].once).length;let s=(PW[k]||0)*.28+(CLS[k]?.7:0);
 if(bIn(c,k))s+=n<5?3.2:n<7?1.5:.3;
 s+=Math.min(3,bPairs(k,D).length*1.8);
 s+=Math.min(1.5,COMBOS.filter(q=>q!==c&&!q.pair&&q.id!=='arsenal'&&bIn(q,k)&&D.some(z=>bIn(q,z))).length*.4);
 if(I.reload||I.reloadAll){const f=D.filter(z=>fits(k,z)).length;s+=f>1&&!D.some(z=>ITEMS[z].reload===I.reload&&I.reload)?1.6:-4}
 if(I.once){s+=D.some(z=>(ITEMS[z].reload||ITEMS[z].reloadAll)&&fits(z,k))?.9:0;if(c.id!=='volley'&&once>2)s-=2.5}
 if(I.w===3&&w.filter(z=>z===3).length>3)s-=1.8;if(I.w===1&&w.filter(z=>z===1).length<4)s+=.7;
 if(!I.fx?.dmg&&!I.fx?.psn&&!I.fx?.brn&&D.length>5&&D.filter(z=>['dmg','psn','brn'].some(q=>ITEMS[z].fx?.[q])).length<6)s-=2;
 return s}
function bMake(h,c,own){const P=poolOf(h).filter(own);if(P.length<DECK)return null;let D=[];const add=()=>{let b=null,v=-1e9;const com=D.filter(z=>!CLS[z]).length;for(const k of P){if(D.includes(k)||!CLS[k]&&com>=DECK-OWNMIN)continue;const g=bGain(k,D,c,h);if(g>v){v=g;b=k}}if(b)D.push(b);return!!b};
 while(D.length<DECK&&add());if(D.length<DECK)return null;
 // друге коло: кожну карту ще раз звіряємо з рештою колоди
 for(let i=0;i<DECK*2;i++){D.shift();if(!add())return null}
 return deckBad(D,h)?null:{c,d:D,n:D.filter(k=>bIn(c,k)).length,s:D.reduce((a,k)=>a+bGain(k,D.filter(z=>z!==k),c,h),0),p:COMBOS.filter(q=>q.pair&&q.pair[0].some(a=>D.includes(a)&&q.pair[1].some(b=>b!==a&&D.includes(b))))}}
// теми, заради яких героя й беруть: вони йдуть першими
const BSIG={h0:['volley','hoard'],h4:['wall','arsenal','giants'],h3:['blaze','lights','siege'],h2:['plague','nest'],h1:['blood','ward','blades'],h5:['seer','arsenal']};
function builds(h,own=k=>!!G.own[k]){const o=[],L=COMBOS.filter(c=>!c.pair&&(c.stat||c.of)).map(c=>bMake(h,c,own)).filter(b=>b&&b.n>=(b.c.any||2)-(HCOMBO[h].includes(b.c.id)?1:0)+(b.c.stat?1:0)).map(b=>({...b,o:b.s+(BSIG[h].includes(b.c.id)?24-BSIG[h].indexOf(b.c.id)*8:0)+(b.n<3?-10:0)})).sort((a,b)=>b.o-a.o);
 for(const lim of[8,9,10])for(const b of L)if(o.length<4&&!o.includes(b)&&o.every(q=>q.d.filter(k=>b.d.includes(k)).length<=lim))o.push(b);
 // чого бракує для найсильнішого вигляду цієї ж колоди
 return o.map(b=>{const f=bMake(h,b.c,()=>true);return{...b,fut:f?f.d.filter(k=>!own(k)).sort((x,y)=>bIn(b.c,y)-bIn(b.c,x)||ITEMS[y].r-ITEMS[x].r).slice(0,3):[]}})}
