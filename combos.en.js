// ===== КОМБО: певні речі разом на столі дають бонус =====
// any — скільки речей зі списку потрібно; pair — дві речі поруч (секретні, доки не відкриєш); stat — речі однієї стихії
// f(u,T,A) міняє речі на початку бою: u — учасники, T — сторона, A — усі речі столу
const mulS=(l,k,v)=>l.forEach(x=>{if(x.s[k])x.s[k]=Math.round(x.s[k]*v)}),fastS=(l,v)=>l.forEach(x=>x.s.T=Math.max(16,Math.round(x.s.T*(1-v)))),nbS=(u,A)=>A.filter((x,i)=>!u.includes(x)&&(u.includes(A[i-1])||u.includes(A[i+1]))),pow=(l,v)=>l.forEach(x=>{amp(x.s,v);KEYS.forEach(k=>x.s[k]=Math.round(x.s[k]))}),is=(u,...id)=>u.filter(x=>id.includes(x.x.id));
const COMBOS=[
{id:'blades',g:'Swarm',n:'Swarm of Blades',any:3,of:['knife','nails','stake','femur','dice','jaw','bones','dart','needles'],t:'these items hit 35% more often',f:u=>fastS(u,.35)},
{id:'nest',g:'Swarm',n:'Wasp Nest',any:3,of:['fang','snake','shroom','ring','leeches','syringe','dart'],t:'each action of one gives the others half a second of charge',f:u=>u.forEach(x=>x.s.gang=1)},
{id:'lights',g:'Swarm',n:'Hundred Lights',any:3,of:['candle','torch','bomb','hand','idol','flint'],t:'these items start the fight a quarter charged',f:u=>u.forEach(x=>x.c=Math.max(x.c,Math.round(x.s.T/4)))},
{id:'hoard',g:'Swarm',n:'Dead Man\'s Treasure',any:3,of:['coin','key','scroll','rosary','ring','dice'],t:'60 shield at the start and +5 coins after the fight',gold:5,f:(u,T)=>T.sh+=60},
{id:'guard',g:'Squad',n:'Guard',any:2,of:['shield','mace','hammer','helm','sword','mirror','tower','gaunt','knight','mail','dsword','knuck'],t:'neighbors of these items are 25% stronger',f:(u,T,A)=>pow(nbS(u,A),1.25)},
{id:'ward',g:'Squad',n:'Infirmary',any:2,of:['heart','chalice','bouquet','phoenix','bat','band','purif'],t:'when these items heal, they also give half as much shield',f:u=>u.forEach(x=>x.s.sh+=Math.round(x.s.heal/2))},
{id:'dungeon',g:'Squad',n:'Dungeon',any:2,of:['chain','fork','xbow','cleaver','skull','spider','pitch','ladder','drill'],t:'neighbors of these items are 20% faster',f:(u,T,A)=>fastS(nbS(u,A),.2)},
{id:'seer',g:'Squad',n:'Seer\'s Cabinet',any:2,of:['orb','glass','book','scales','lantern','mask'],t:'neighbors of these items have +25% chance of a double action',f:(u,T,A)=>nbS(u,A).forEach(x=>x.s.crit+=.25)},
{id:'giants',g:'Giants',n:'March of Giants',any:2,of:['axe','scythe','fist','coffin','cannon','trap','block'],t:'they stun an enemy item for 1 s, and hits of reusable ones go through shields',f:u=>u.forEach(x=>{if(!x.s.once)x.s.pierce=1;x.s.slow+=1})},
{id:'siege',g:'Giants',n:'Siege',any:2,of:['barrel','cannon','cauldron','dragon','claw','hydra','axe','bking','sabbat'],t:'the first action of each of these items is 60% stronger',f:u=>u.forEach(x=>x.s.first2=1)},
{id:'keep',g:'Giants',n:'Fortress',any:2,of:['gargoyle','obelisk','throne','trap','barrel','fist','bigben','forge','scythe','gate'],t:'you gain 100 shield at the start of a fight',f:(u,T)=>T.sh+=100},
{id:'volley',g:'Volley',n:'Last Volley',any:3,of:Object.keys(ITEMS).filter(k=>ITEMS[k].once&&!(ITEMS[k].fx?.heal&&!ITEMS[k].fx.dmg)),t:'your limited items are 20% stronger. Healing ones do not count',f:u=>pow(u,1.2)},
{id:'plague',g:'Element',n:'Plague',any:3,stat:'psn',t:'all your poison is 20% stronger',f:(u,T,A)=>mulS(A,'psn',1.2)},
{id:'blaze',g:'Element',n:'Blaze',any:3,stat:'brn',t:'your fire fades a quarter slower',f:(u,T)=>T.keep=1},
{id:'wall',g:'Element',n:'Wall',any:3,stat:'sh',t:'all your shields are 45% stronger',f:(u,T,A)=>mulS(A,'sh',1.45)},
{id:'blood',g:'Element',n:'Living Blood',any:3,stat:'heal',t:'all your healing is 35% stronger',f:(u,T,A)=>mulS(A,'heal',1.35)},
{id:'arsenal',g:'Element',n:'Arsenal',any:4,stat:'dmg',t:'all your weapons are 15% stronger',f:(u,T,A)=>mulS(A,'dmg',1.15)},
{id:'boom',n:'Powder Cellar',pair:[['candle','torch'],['barrel']],t:'the barrel explodes a third sooner',f:u=>fastS(is(u,'barrel'),.34)},
{id:'hunter',n:'Vampire Hunter',pair:[['stake'],['coffin','bat']],t:'the stake hits twice as hard',f:u=>mulS(is(u,'stake'),'dmg',2)},
{id:'gaze',n:'Endless Gaze',pair:[['mirror'],['eyejar','feather','mask']],t:'these items have +40% chance of a double action',f:u=>u.forEach(x=>x.s.crit+=.4)},
{id:'charge',n:'Double Charge',pair:[['cannon'],['bomb']],t:'the cannon charges 25% faster',f:u=>fastS(is(u,'cannon'),.25)},
{id:'brew',n:'Witch\'s Brew',pair:[['cauldron'],['shroom','herbs']],t:'the cauldron is twice as poisonous',f:u=>mulS(is(u,'cauldron'),'psn',2)},
{id:'voodoo',n:'Voodoo Needles',pair:[['doll'],['nails','syringe','stake']],t:'the doll\'s thorns are three times sharper',f:u=>is(u,'doll').forEach(x=>x.s.thorns*=3)},
{id:'king',n:'Dead King',pair:[['crown'],['skull','jaw']],t:'the crown grows twice as fast in a fight',f:u=>is(u,'crown').forEach(x=>x.s.grow*=2)},
{id:'throne2',n:'Coronation',pair:[['throne'],['bell','crown']],t:'the throne acts at the start of a fight and gives neighbors twice the charge',f:u=>is(u,'throne').forEach(x=>{x.s.start=true;x.s.charge*=2})},
{id:'fullmoon',n:'Full Moon',pair:[['moon'],['bat','cage']],t:'the winged item makes 2 more hits',f:u=>is(u,'bat','cage').forEach(x=>x.s.multi+=2)},
{id:'interest',n:'Interest',pair:[['scroll'],['coin','key']],t:'+6 coins after a fight',gold:6,f:()=>{}},
{id:'rebirth',n:'Rebirth',pair:[['phoenix'],['vial','heart']],t:'once per fight, when you should die, you come back with 15% health',f:(u,T)=>T.revive=1},
{id:'axeman',n:'Hangman and Prisoner',pair:[['axe','cleaver'],['chain']],t:'the hangman\'s item also slows all enemy items for 2 s',f:u=>is(u,'axe','cleaver').forEach(x=>x.s.slowAll+=2)},
{id:'breath',n:'Dragon\'s Breath',pair:[['dragon','claw'],['torch','ember']],t:'the dragon item acts 35% more often',f:u=>fastS(is(u,'dragon','claw'),.35)},
{id:'loop',n:'Time Loop',pair:[['glass'],['compass','bell']],t:'these items act 40% more often',f:u=>fastS(u,.4)},
{id:'crow',n:'Hungry Raven',pair:[['cage'],['femur','leeches']],t:'the raven makes 2 more hits',f:u=>is(u,'cage').forEach(x=>x.s.multi+=2)},
{id:'cup',n:'Poisoned Chalice',pair:[['chalice'],['snake','fang']],t:'the chalice also applies 8 poison',f:u=>is(u,'chalice').forEach(x=>x.s.psn+=8)},
{id:'reflect',n:'Reflection',pair:[['shield','helm'],['mirror']],t:'the enemy takes 12 damage for each hit on you',f:u=>is(u,'mirror').forEach(x=>x.s.thorns+=12)},
{id:'field',n:'Minefield',pair:[['mine'],['trap','bomb']],t:'the mine explodes 40% harder',f:u=>mulS(is(u,'mine'),'dmg',1.4)},
{id:'show',n:'Grand Show',pair:[['rocket'],['coal','bellows']],t:'the Firework explodes twice as hard',f:u=>is(u,'rocket').forEach(x=>x.s.qm=(x.s.qm||1)*2)},
{id:'wed',n:'Frog Wedding',pair:[['frog'],['cauldron','ring']],t:'the Frog brews poison twice as fast',f:u=>is(u,'frog').forEach(x=>x.s.qm=(x.s.qm||1)*2)},
{id:'pact',n:'Blood Pact',pair:[['bblade'],['coffin','crystal']],t:'the Blade no longer takes a blood price',f:u=>is(u,'bblade').forEach(x=>x.s.free=1)},
{id:'works',n:'Mechanism',pair:[['gear'],['pend','sundial']],t:'these items are 25% faster',f:u=>fastS(u,.25)},
{id:'will',n:'Iron Will',pair:[['thornc','gaunt'],['mirror','gargoyle']],t:'at the start of a fight two enemy hits deal no damage',f:(u,T)=>T.parry+=2},
{id:'confess',n:'Bloody Confession',pair:[['rosary'],['knife','sword']],t:'the weapon heals you for all the damage it deals',f:u=>is(u,'knife','sword').forEach(x=>x.s.leech+=1)},
{id:'venomed',n:'Poisoned Blade',pair:[['dart'],['knife','sword','dsword']],t:'the weapon also poisons: +3 poison',f:u=>is(u,'knife','sword','dsword').forEach(x=>x.s.psn+=3)},
{id:'saltw',n:'Salt on the Wound',pair:[['salt'],['dsword','scythe','fork']],t:'the weapon hits 35% harder',f:u=>mulS(is(u,'dsword','scythe','fork'),'dmg',1.35)},
{id:'tarfire',n:'Burning Tar',pair:[['pitch'],['candle','flint','bomb']],t:'the fire of this pair is twice as strong',f:u=>mulS(is(u,'candle','flint','bomb'),'brn',2)},
{id:'sear',n:'Cautery',pair:[['band'],['candle','flint']],t:'the bandages heal twice as much',f:u=>mulS(is(u,'band'),'heal',2)},
{id:'smithy',n:'Smithy',pair:[['forge'],['coal','bellows']],t:'the Forge acts 35% more often',f:u=>fastS(is(u,'forge'),.35)},
{id:'circle',n:'Witches\' Circle',pair:[['sabbat'],['hexl','doll','skull']],t:'the Sabbath acts 30% more often',f:u=>fastS(is(u,'sabbat'),.3)},
{id:'noon',n:'Midnight',pair:[['bigben'],['bell','pend']],t:'the Tower Clock acts 25% more often',f:u=>fastS(is(u,'bigben'),.25)},
{id:'bristle',n:'Steel Bristles',pair:[['hedge'],['rivet','mail']],t:'the Hedgehog hits one and a half times harder',f:u=>is(u,'hedge').forEach(x=>x.s.qm=(x.s.qm||1)*1.5)},
{id:'goodboy',n:'Loyal Hound',pair:[['hound'],['bones','femur']],t:'the Hound leaps after just 2 actions',f:u=>is(u,'hound').forEach(x=>x.s.pk=2)},
{id:'night',n:'Lord of the Night',pair:[['cloak'],['gazeh','bat']],t:'the Cloak gives twice the shield',f:u=>mulS(is(u,'cloak'),'sh',2)},
{id:'ratrun',n:'Rat March',pair:[['rat'],['pipe']],t:'the Rat King counts each small item as one and a half',f:u=>is(u,'rat').forEach(x=>x.s.qm=(x.s.qm||1)*1.5)},
{id:'scaff',n:'Scaffold',pair:[['block'],['axe','cleaver']],t:'the block acts 12% more often, and hits three times harder when the enemy is below a third of their health',f:u=>{const l=is(u,'block');l.forEach(x=>x.s.exec=true);fastS(l,.12)}},
{id:'swamp',n:'Spark in the Swamp',pair:[['gas'],['ptorch','torch']],t:'the gas blast also sets the enemy on fire',f:u=>is(u,'gas').forEach(x=>x.s.gfire=6)},
{id:'offbeat',n:'Broken Rhythm',pair:[['metro'],['bclock']],t:'the doubled action comes 2 actions sooner',f:u=>is(u,'metro').forEach(x=>x.s.bt2=2)},
{id:'debt',n:'Debt of Blood',pair:[['iou'],['bcup']],t:'the Bone Chalice starts the fight already filled once',f:u=>is(u,'bcup').forEach(x=>x.s.full=1)}];
// герой: яким комбо потрібно на 1 річ менше
const HCOMBO={h0:['hoard'],h4:['wall','arsenal'],h3:['blaze','lights'],h2:['plague','nest'],h1:['blood'],h5:[]};
const HCT={h0:'“Dead Man\'s Treasure”: 1 item fewer',h4:'“Wall” and “Arsenal”: 1 item fewer',h3:'“Blaze” and “Hundred Lights”: 1 item fewer',h2:'“Plague” and “Wasp Nest”: 1 item fewer',h1:'“Living Blood”: 1 item fewer',h5:'bonuses of the first and last items are one and a half times larger'};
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
