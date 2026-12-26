// ===== КОМБО: певні речі разом на столі дають бонус =====
// any — скільки речей зі списку потрібно; pair — дві речі поруч (секретні, доки не відкриєш); stat — речі однієї стихії
// f(u,T,A) міняє речі на початку бою: u — учасники, T — сторона, A — усі речі столу
const mulS=(l,k,v)=>l.forEach(x=>{if(x.s[k])x.s[k]=Math.round(x.s[k]*v)}),fastS=(l,v)=>l.forEach(x=>x.s.T=Math.max(16,Math.round(x.s.T*(1-v)))),nbS=(u,A)=>A.filter((x,i)=>!u.includes(x)&&(u.includes(A[i-1])||u.includes(A[i+1]))),pow=(l,v)=>KEYS.forEach(k=>mulS(l,k,v)),is=(u,...id)=>u.filter(x=>id.includes(x.x.id));
const COMBOS=[
{id:'blades',g:'Рій',n:'Рій лез',any:3,of:['knife','nails','stake','femur','dice','jaw'],t:'ці речі б’ють на 35% частіше',f:u=>fastS(u,.35)},
{id:'nest',g:'Рій',n:'Осине гніздо',any:3,of:['fang','snake','shroom','ring','leeches','syringe'],t:'кожна дія однієї дає іншим пів секунди заряду',f:u=>u.forEach(x=>x.s.gang=1)},
{id:'lights',g:'Рій',n:'Сотня вогників',any:3,of:['candle','torch','bomb','hand','idol'],t:'ці речі починають бій на чверть зарядженими',f:u=>u.forEach(x=>x.c=Math.max(x.c,Math.round(x.s.T/4)))},
{id:'hoard',g:'Рій',n:'Скарб мерця',any:3,of:['coin','key','scroll','rosary','ring','dice'],t:'60 щита на початку і +5 монет після бою',gold:5,f:(u,T)=>T.sh+=60},
{id:'guard',g:'Загін',n:'Варта',any:2,of:['shield','mace','hammer','helm','sword','mirror','tower','gaunt'],t:'сусіди цих речей на 25% сильніші',f:(u,T,A)=>pow(nbS(u,A),1.25)},
{id:'ward',g:'Загін',n:'Лазарет',any:2,of:['heart','chalice','bouquet','phoenix','bat'],t:'коли ці речі лікують, вони ще й дають пів стільки щита',f:u=>u.forEach(x=>x.s.sh+=Math.round(x.s.heal/2))},
{id:'dungeon',g:'Загін',n:'Катівня',any:2,of:['chain','fork','xbow','cleaver','skull','spider'],t:'сусіди цих речей на 20% швидші',f:(u,T,A)=>fastS(nbS(u,A),.2)},
{id:'seer',g:'Загін',n:'Кабінет провидиці',any:2,of:['orb','glass','book','scales','lantern','mask'],t:'сусіди цих речей мають +25% шанс подвійної дії',f:(u,T,A)=>nbS(u,A).forEach(x=>x.s.crit+=.25)},
{id:'giants',g:'Велети',n:'Поступ велетів',any:2,of:['axe','scythe','fist','coffin','cannon','trap'],t:'їхні удари проходять крізь щит і приголомшують річ ворога на 1 с',f:u=>u.forEach(x=>{x.s.pierce=1;x.s.slow+=1})},
{id:'siege',g:'Велети',n:'Облога',any:2,of:['barrel','cannon','cauldron','dragon','claw','hydra'],t:'перша дія кожної з цих речей на 60% сильніша',f:u=>u.forEach(x=>x.s.first2=1)},
{id:'keep',g:'Велети',n:'Фортеця',any:2,of:['gargoyle','obelisk','throne','trap','barrel','fist'],t:'на початку бою отримуєш 100 щита',f:(u,T)=>T.sh+=100},
{id:'volley',g:'Залп',n:'Останній залп',any:3,of:Object.keys(ITEMS).filter(k=>ITEMS[k].once),t:'усі твої одноразові речі на 20% сильніші',f:u=>pow(u,1.2)},
{id:'plague',g:'Стихія',n:'Чума',any:3,stat:'psn',t:'уся твоя отрута на 20% сильніша',f:(u,T,A)=>mulS(A,'psn',1.2)},
{id:'blaze',g:'Стихія',n:'Пожежа',any:3,stat:'brn',t:'твій вогонь згасає на чверть повільніше',f:(u,T)=>T.keep=1},
{id:'wall',g:'Стихія',n:'Стіна',any:3,stat:'sh',t:'усі твої щити на 45% міцніші',f:(u,T,A)=>mulS(A,'sh',1.45)},
{id:'blood',g:'Стихія',n:'Жива кров',any:3,stat:'heal',t:'усе твоє лікування на 35% сильніше',f:(u,T,A)=>mulS(A,'heal',1.35)},
{id:'arsenal',g:'Стихія',n:'Арсенал',any:4,stat:'dmg',t:'уся твоя зброя на 15% сильніша',f:(u,T,A)=>mulS(A,'dmg',1.15)},
{id:'boom',n:'Пороховий льох',pair:[['candle','torch'],['barrel']],t:'діжка вибухає на третину раніше',f:u=>fastS(is(u,'barrel'),.34)},
{id:'hunter',n:'Мисливець на вампірів',pair:[['stake'],['coffin','bat']],t:'кілок б’є вдвічі сильніше',f:u=>mulS(is(u,'stake'),'dmg',2)},
{id:'gaze',n:'Нескінченний погляд',pair:[['mirror'],['eyejar','feather','mask']],t:'обидві речі мають +40% шанс подвійної дії',f:u=>u.forEach(x=>x.s.crit+=.4)},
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
{id:'loop',n:'Петля часу',pair:[['glass'],['compass','bell']],t:'обидві речі діють на 40% частіше',f:u=>fastS(u,.4)},
{id:'crow',n:'Голодний ворон',pair:[['cage'],['femur','leeches']],t:'ворон робить на 2 удари більше',f:u=>is(u,'cage').forEach(x=>x.s.multi+=2)},
{id:'cup',n:'Отруєна чаша',pair:[['chalice'],['snake','fang']],t:'чаша ще й накладає 8 отрути',f:u=>is(u,'chalice').forEach(x=>x.s.psn+=8)},
{id:'reflect',n:'Відбиття',pair:[['shield','helm'],['mirror']],t:'ворог отримує 12 шкоди за кожен удар по тобі',f:u=>is(u,'mirror').forEach(x=>x.s.thorns+=12)},
{id:'field',n:'Мінне поле',pair:[['mine'],['trap','bomb']],t:'міна вибухає на 40% сильніше',f:u=>mulS(is(u,'mine'),'dmg',1.4)},
{id:'show',n:'Велике видовище',pair:[['rocket'],['coal','bellows']],t:'Феєрверк вибухає вдвічі сильніше',f:u=>is(u,'rocket').forEach(x=>x.s.qm=2)},
{id:'wed',n:'Жаб’яче весілля',pair:[['frog'],['cauldron','ring']],t:'Жаба розводить отруту вдвічі швидше',f:u=>is(u,'frog').forEach(x=>x.s.qm=2)},
{id:'pact',n:'Кривава угода',pair:[['bblade'],['coffin','crystal']],t:'Клинок більше не бере плати кров’ю',f:u=>is(u,'bblade').forEach(x=>x.s.free=1)},
{id:'works',n:'Механізм',pair:[['gear'],['pend','sundial']],t:'обидві речі на 25% швидші',f:u=>fastS(u,.25)},
{id:'will',n:'Залізна воля',pair:[['thornc','gaunt'],['mirror','gargoyle']],t:'на початку бою два удари ворога не завдають шкоди',f:(u,T)=>T.parry+=2},
{id:'confess',n:'Кривава сповідь',pair:[['rosary'],['knife','sword']],t:'зброя лікує тебе на всю завдану шкоду',f:u=>is(u,'knife','sword').forEach(x=>x.s.leech+=1)}];
// герой: яким комбо потрібно на 1 річ менше
const HCOMBO={h0:['blades','hoard'],h4:['wall','arsenal'],h3:['blaze','lights'],h2:['plague','nest'],h1:['blood'],h5:[]};
const HCT={h0:'«Рій лез» і «Скарб мерця»: на 1 річ менше',h4:'«Стіна» й «Арсенал»: на 1 річ менше',h3:'«Пожежа» й «Сотня вогників»: на 1 річ менше',h2:'«Чума» й «Осине гніздо»: на 1 річ менше',h1:'«Жива кров»: на 1 річ менше',h5:'бонуси першої й останньої речі в півтора раза більші'};
// що активне на столі: idx — номери речей-учасників
function comboState(l,hero){const out=[];for(const c of COMBOS){let idx=[],need=c.any||2;if(c.pair){for(let i=0;i<l.length-1&&!idx.length;i++){const a=l[i].id,b=l[i+1].id,[x,y]=c.pair;if(x.includes(a)&&y.includes(b)||x.includes(b)&&y.includes(a))idx=[i,i+1]}if(idx.length)out.push({c,idx,need,on:true});continue}
 if(hero&&HCOMBO[hero]?.includes(c.id))need--;const seen=new Set;l.forEach((x,i)=>{if(c.stat?(ITEMS[x.id].fx?.[c.stat]||x.en.some(e=>ENCH[e].k===c.stat)):c.of.includes(x.id)&&!seen.has(x.id)){idx.push(i);seen.add(x.id)}});if(idx.length)out.push({c,idx,need,on:idx.length>=need})}return out}
const comboGold=l=>comboState(l,G?.R?.hero).reduce((a,q)=>a+(q.on&&q.c.gold||0),0);
