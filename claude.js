// ===== ПРОТИ CLAUDE: дуель без мережі. Claude ходить тими самими крамницями, з тими самими монетами й кроками =====
// Колоди складено вручну; бот купує, зливає й розставляє речі, приміряючись до столу, який бачив минулого раунду
const CLD={
h0:{n:'Останній залп',d:[...CLASS.h0.filter(k=>k!=='nails'&&k!=='key'),'powder','bomb','trap','whet'],hi:'Граю за Гробаря. У мене багато речей, які стріляють один раз. Майже один.'},
h4:{n:'Стіна шипів',d:[...CLASS.h4,'shield','host'],hi:'Граю за Залізну діву. Бий скільки хочеш, боляче буде тобі.'},
h3:{n:'Пожежа',d:[...CLASS.h3.filter(k=>k!=='hand'),'candle','bomb','powder'],hi:'Граю за Палія. Сподіваюся, ти не вдягнув нічого святкового.'},
h2:{n:'Чума',d:[...CLASS.h2.filter(k=>k!=='doll'),'fang','shroom','vial'],hi:'Граю за Відьму. Я не поспішаю, отрута теж.'},
h1:{n:'Жива кров',d:[...CLASS.h1.filter(k=>k!=='cage'),'stake','vial','kettle'],hi:'Граю за Кривавого графа. Обіцяю повернути все, що вип’ю. Ні, не обіцяю.'},
h5:{n:'Петля часу',d:[...CLASS.h5.filter(k=>k!=='bell'),'xbow','scales','sword'],hi:'Граю за Годинникаря. Твій час уже пішов.'}};
const CLT={w:['Гарний стіл. Я його запам’ятав.','Твій раунд. Піду думати.','Оце було влучно.','Добре зіграно. Переставлю дещо.'],l:['Цей раунд мій. Спробуй щось проти моєї найбільшої речі.','Пощастило мені з крамницями.','Було близько? Ні? Наступного разу буде.','Перевір місця на столі: перша й остання річ мають бонуси.'],W:'Ти переміг чесно. Реванш?',L:'Дякую за гру! Дам реванш, коли захочеш.'};
const clAs=(bot,f)=>{const r=G.R;G.R=bot;try{return f()}finally{G.R=r}};
const clVal=x=>{const s=stat(x);return((s.dmg*s.multi*(1+s.crit)+s.sh*.8+s.heal*.8+s.psn*9+s.brn*3.2)/(s.once?9:s.cd)+(s.reload?5:0)+(s.reloadAll?6:0)+(s.per?2:0)+(ITEMS[x.id].bv||0)*(1+(x.t-1)*.5)+(s.charge+s.haste+Math.abs(s.copy)*4+s.slow+s.slowAll*3+s.thorns*.5)*1.2)/ITEMS[x.id].w};
const clSide=(b,T)=>({table:T||b.table,hp:b.hp,C:{rel:b.rel,curse:b.curse,hero:b.hero},souls:b.souls,k:b.wins,hero:b.hero,psn:0,brn:0});
const clAct=botAct;
const clSim=(a,b,seed)=>{const S=battle(a,b,seed);while(!S.over){clAct(S,0);if(S.P[1].hero)clAct(S,1);step(S)}return S.P[0].hp/S.P[0].max-S.P[1].hp/S.P[1].max};
function clGoods(b){for(const x of b.goods.filter(Boolean)){const p=buyP(x);if(b.gold<p+3)continue;if(ITEMS[x.id].sale){b.gold-=p;if(!doSale(x,b))b.gold+=p}else if(b.wins<4&&wid(b.stash)<CFG.stash-2&&x.id==='pouch'){b.gold-=p;b.stash.push(x)}}}
function clBuy(b){if(b.node==='s0')return clGoods(b);const s=SPOT(b.node),price=x=>shopP(x,s);for(let r=0;r<6;r++){const l=b.goods.filter(x=>x&&(!ITEMS[x.id].reload||all(b).some(y=>fits(x.id,y.id)))).sort((x,y)=>clVal(y)-clVal(x));for(const x of l){const p=price(x);if(s.blood?b.hp<220+p:b.gold<p)continue;const tw=all(b).some(y=>y.id===x.id&&y.t===x.t&&x.t<4),fit=wid(b.table)+ITEMS[x.id].w<=pack(b),st=wid(b.stash)+ITEMS[x.id].w<=CFG.stash-2,mn=Math.min(...b.table.map(clVal));if(!tw&&!fit&&!(st&&clVal(x)>mn&&b.gold>p+3))continue;if(tw||fit){if(!gain(b,x))continue}else b.stash.push(x);if(s.blood)b.hp-=p;else{b.gold-=p;x.paid=p}delete x.pr;delete x.hid;b.goods[b.goods.indexOf(x)]=null;autoMerge(b);if(s.kind==='free')return}
  const q=rollP(b);if(s.kind||b.gold<q+4)break;b.gold-=q;b.rolls++;b.goods=stock(s,b)}}
function clMage(b){const x=b.table.filter(x=>x.en.length<cap(x)).sort((p,q)=>clVal(q)*ITEMS[q.id].w-clVal(p)*ITEMS[p.id].w)[0],o=x&&offers(x)[0];if(o){const p=enPrice(o.e,x);if(b.gold>=p.g){b.gold-=p.g;x.paid=baseV(x)+p.g;x.en.push(o.e)}else if(b.hp>240){b.hp-=p.hp;x.en.push(o.e)}}}
// один день Claude: місце, чотири кроки, бій на шляху
function clDay(b){return clAs(b,()=>{const log=[],id=b.wins<3&&b.locs.includes('l0')?'l0':rnd(b.locs);goLoc(b,id);let g=0;
 while(b.left>0&&g++<8){moved(b);const n=b.nodes.filter(k=>!b.visit[k]);if(!n.length)break;const gd=n.find(k=>/^g\d$/.test(k)),sh=n.filter(k=>/^[ms]\d$/.test(k)&&k!=='m6'),t=(b.gold<5&&gd)||n.find(k=>k==='s9')||n.find(k=>k==='mage')||(b.table.length>1&&n.find(k=>k==='fight'))||(b.gold>=4&&rnd(sh))||gd||n.find(k=>k!=='fight')||n[0];enter(b,t);
  if(t==='fight'){const F=b.foes[0],w=b.table.length&&clSim(clSide(b),foeSide(F,b),Math.random()*1e9|0)>0;b.side=false;if(w){log.push(`переміг: ${F.n}`);b.gold+=F.boss?12:F.elite?9:7;const l=lootOf(F).sort((x,y)=>clVal(y)-clVal(x))[0];if(l){gain(b,l);autoMerge(b)}if(F.boss||F.elite&&Math.random()<.5)relic(b,freeRel(b)[0])}else{log.push(`втік: ${F.n}`);b.hp=Math.max(40,b.hp-15)}b.st='pick';continue}
  if(t==='mage')clMage(b);else if(/^[ms]\d$/.test(t))clBuy(b);else{const o=rnd((b.opts||[]).filter(o=>OPT[o][2]<=b.gold&&!['pawn','melt','change','allin'].includes(o)));if(o&&b.hp>90){b.gold-=OPT[o][2];EV[o](b);autoMerge(b)}}}
 clSet(b);return LOCS.find(x=>x.id===id).n+(log.length?', '+log.join(', '):'')})}
// розставляє речі: пробує переставити й замінити, лишає те, що краще б’ється
function clSet(b){const F=[...(DU?.saw?[DU.saw]:[]),...choices(Math.min(6,b.wins),[]).slice(0,2).map(f=>({table:f.t,hp:f.hp,C:null,k:f.k,tr:f.tr}))],ev=T=>F.reduce((a,f,i)=>a+clSim(f.hero?{...clSide(b,T),hp:b.hp*DHP(b.wins)}:clSide(b,T),f,77+i)*(f.hero?1.6:1),0);let T=b.table,S=b.stash,v=T.length?ev(T):-9;const end=Date.now()+700;
 for(let n=0;n<70&&Date.now()<end;n++){let t=T.slice(),s=S.slice();if(s.length&&Math.random()<.5){const x=rnd(s);s.splice(s.indexOf(x),1);t.splice(Math.random()*(t.length+1)|0,0,x);while(wid(t)>pack(b)){const y=rnd(t.filter(q=>q!==x));if(!y)break;t.splice(t.indexOf(y),1);s.push(y)}}else{if(t.length<2)continue;const x=t.splice(Math.random()*t.length|0,1)[0];t.splice(Math.random()*(t.length+1)|0,0,x)}if(!t.length||wid(t)>pack(b)||wid(s)>CFG.stash)continue;const q=ev(t);if(q>v){v=q;T=t;S=s}}
 b.table=T;b.stash=S;for(const x of b.stash.filter(x=>x.id==='pouch'&&b.wins>=4)){b.gold+=sellP(x);b.stash.splice(b.stash.indexOf(x),1)}while(wid(b.stash)>CFG.stash-3)b.gold+=sellP(b.stash.shift())}
function startClaude(hero){const me=[G.hero,G.deck],h=hero||rnd(HEROES.filter(x=>x.id!==G.hero&&x.id!==G.clh)).id;G.clh=h;if(LB)unseek();G.pve=G.R;G.hero=h;G.deck=CLD[h].d;let b;try{G.R=null;b=newR('duel')}finally{[G.hero,G.deck]=me}b.wins=1;b.gold+=6;
 DU={local:true,bot:b,nr:{presence:async()=>{},leave:async()=>{},peers:()=>[]},op:'claude',round:1,my:0,his:0,ready:0,day:0};G.R=newR('duel');R=G.R;R.wins=1;R.gold+=6;R.dl=0;view='run';Z.bell();sel=null;draw();toast(`Claude: «${CLD[h].hi}»`,1)}
const clReady=()=>{if(DU.day!==DU.round){DU.log=clDay(DU.bot);DU.day=DU.round}return DU.log};
function clFight(){clReady();const b=DU.bot,mine=unsnap(JSON.parse(JSON.stringify(snap(R,R.wins)))),his=clAs(b,()=>unsnap(JSON.parse(JSON.stringify(snap(b,b.wins)))));his.t.forEach(x=>x.m=1);DU.saw={...duelSide(mine),psn:0,brn:0};
 openFight(duelSide(mine,his.fp,his.fb),duelSide(his,mine.fp,mine.fb),Math.random()*2e9|0,0,{id:b.hero,n:'Claude',g:1,tr:{t:`Колода «${CLD[b.hero].n}»`}});B.duel=true}
// після раунду Claude отримує те саме, що й ти: дохід, здоров’я, реліквію
function clNext(won){const b=DU.bot;clAs(b,()=>{b.gold+=Math.max(0,CFG.income(b.wins)+b.table.reduce((a,x)=>a+stat(x).gold,0)+comboGoldOf(b)+(has(6)?3:0)-2*cur('debt')+(won?3:0));if(!won&&b.bounty)b.gold+=b.bounty;b.bounty=0;b.fp=b.fb=0;b.wins=Math.min(7,b.wins+1);b.hp+=CFG.hpWin+rootHp(b);relic(b,freeRel(b)[0]);newDay(b)})}
const comboGoldOf=b=>comboState(b.table,b.hero).reduce((a,q)=>a+(q.on&&q.c.gold||0),0);
