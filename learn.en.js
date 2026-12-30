// ===== НАВЧАННЯ: сім коротких глав. Кожна — список кроків, провідниця показує, куди торкнутися =====
// t — слова, at — що підсвітити (рядок: усі знайдені разом; масив: перше, що є), al — що ще можна чіпати, go — кнопка «Далі»,
// wait — лише дивимось, ok — коли крок зроблено, on — підготовка, hold — бій стоїть, free — гравець діє сам, win — чекаємо перемоги, ck — звідси починаємо після поразки
let TUT=null;
const tHas=(id,t=1)=>all(R).some(x=>x.id===id&&x.t>=t),tOn=id=>R.table.some(x=>x.id===id),tFx=(...k)=>R.table.filter(x=>k.some(q=>ITEMS[x.id].fx?.[q])).length;
const tFoe=(id,hp,l,tr,o={})=>({id,n:[...FOES,...BOSSES].find(f=>f.id===id).n,hp,k:o.k||0,tr:tr||{t:'Nothing special'},t:l.map(([i,t,en])=>({...mk(i,t||1),foe:1,...(en?{en}:{})})),...o});
const tRun=o=>({...newR('learn'),hero:'h0',hp:157,gold:0,table:[],deck:DEF.h0.slice(),st:'pick',loc:'l0',left:1,nodes:[],tn:[],...o,table:(o.table||[]).map(a=>mk(...a)),stash:(o.stash||[]).map(a=>mk(...a))});
const tMine=()=>B?B.P[0]:null,tLog=q=>(B?.log||[]).some(q),BUY=['[data-a="buy"]','.goods'];
const S_LEAVE={t:'Shopping done. Let\'s move on.',at:'[data-a="next"]',ok:()=>R.st==='pick'},S_DAY={t:'No steps left, time to fight.',at:'[data-a="endday"]',ok:()=>R.st==='foe'},S_FIGHT={t:'When your table is ready, start the fight.',at:'[data-a="fight"]',al:'#b-table,#b-stash,.rp',ok:()=>view==='fight'};
const CHAP=[
{n:'First Knife',d:'Buy, place, watch the fight',p:'m0v2',rw:{b:20},run:()=>tRun({gold:8,tn:[],nodes:['m0'],tg:{m0:[['knife'],['sword'],['coin']]},tf:tFoe('f0',62,[['femur']])}),s:[
 {t:'Welcome to the market! I am the Horned Fortune Teller. Here items fight, not people: you buy them, arrange them on the table, and they battle by themselves.',go:1},
 {t:'This is a merchant. Tap to enter.',at:'[data-node="m0"]',ok:()=>R.node==='m0'},
 {t:'Tap the knife to learn what it does.',at:'[data-it="shop:0"]',ok:()=>sel==='shop:0'},
 {t:'Here is everything about the item: how often it acts and how much damage it deals. The knife is weak but fast.',at:'.rp .tx',go:1},
 {t:'Buy the knife.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('knife')},
 {t:'There is a faster way: drag the sword straight onto the table.',at:'[data-it="shop:1"],#b-table',al:'.rp,#b-stash',ok:()=>tOn('sword')},
 {t:'This is your table. The sword takes two places, the knife one. Each win opens more places.',at:'#b-table',go:1},
 S_LEAVE,S_DAY,
 {t:'Your first foe. You can see its health, and below, the items it will fight with.',at:'.fo',go:1},
 S_FIGHT,
 {wait:1,ok:()=>B?.tick>16},
 {hold:1,t:'A dark veil slowly slides off each item. When it is gone, the item strikes by itself. You don\'t have to press anything.',at:'[data-f^="0:"]',go:1},
 {hold:1,t:'Enemy health is above, yours is below. Whoever runs out first loses.',at:'.bar.fo',go:1},
 {free:1,win:1}]},
{n:'Souls and Ability',d:'How to step into a fight',p:'r2',rw:{b:20},run:()=>tRun({table:[['knife'],['sword'],['femur']],st:'foe',left:0,foes:[tFoe('f13',150,[['axe'],['knife']])]}),s:[
 {t:'Weapons fight by themselves, but you decide the fight: with souls and your hero\'s ability. I\'ll show you both.',go:1},
 S_FIGHT,
 {wait:1,ok:()=>tMine()?.souls>0},
 {hold:1,t:'The blue drop on the right is a soul. A new one appears every 3 seconds, and you can hold three at most.',at:'.souls,#sn',go:1},
 {hold:1,t:'Tap your sword. The soul makes its next hit one and a half times stronger.',at:'[data-f="0:1"]',ok:()=>tLog(a=>a[2]===0)},
 {wait:1,ok:()=>tMine()?.souls>0},
 {hold:1,t:'Now tap the enemy axe. Its next hit will be half as strong.',at:'[data-f="1:0"]',ok:()=>tLog(a=>a[2]===1)},
 {wait:1,ok:()=>B?.tick>132},
 {hold:1,t:'And this is the hero\'s ability. It works once per fight. The Gravedigger has the Spade: it gives your items a lot of charge at once.',at:'#ha',ok:()=>tMine()?.used},
 {hold:1,t:'Souls and abilities work differently for each hero. Now you are on your own!',go:1},
 {free:1,win:1},
 {ck:1,on:()=>{R.st='foe';R.foes=[tFoe('f1',205,[['axe'],['knife'],['knife']])];R.side=false;view='run'},t:'Now without hints. This one is stronger: your items alone will not beat it. Spend souls as they appear, and don\'t forget the Spade.',at:'.fo',go:1},
 S_FIGHT,{free:1,win:1}]},
{n:'Two in One',d:'Merging, bag, selling',p:'m3v2',rw:{f:1},run:()=>tRun({wins:1,gold:12,table:[['knife'],['sword'],['candle']],nodes:['m0'],tg:{m0:[['knife'],['coin'],['trap']]},tr:[['fang'],['sword'],['coin']],tf:tFoe('f0',185,[['femur',2],['leeches'],['knife']])}),s:[
 {t:'Here is the main rule of the market: two identical items become one stronger item. Visit the armorer.',at:'[data-node="m0"]',ok:()=>R.node==='m0'},
 {t:'He has a knife just like yours. Buy it.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('knife',2)&&!lock},
 {t:'The knives merged! It is level II now, almost twice as strong. And a merge bonus: all weapons got +3 damage. There are four levels.',at:'#b-table .it',go:1},
 {t:'No sword here. Restock the goods: the first time costs 1 coin, then more.',at:'[data-a="roll"]',ok:()=>R.rolls>0},
 {t:'Here is the second sword. Buy it and merge it with yours.',at:['[data-a="buy"]','[data-it="shop:1"]'],ok:()=>tHas('sword',2)&&!lock},
 {t:'Below is your bag. Items wait there but do not help in a fight. Drag the candles into the bag.',at:'#b-table [aria-label^="Tallow"],#b-stash',al:'#b-table,#b-stash,.rp',ok:()=>R.stash.some(x=>x.id==='candle')},
 {t:'You can sell what you don\'t need for half the price. Drag the candles onto “Sell”.',at:'#b-stash,#sell',ok:()=>!tHas('candle')},
 S_LEAVE,S_DAY,{...S_FIGHT,ck:1,t:'Now your two blades are worth four. Show them to the enemy.'},{free:1,win:1}]},
{n:'Poison, Fire and Shield',d:'Four kinds of power',p:'m1v2',rw:{b:30},run:()=>tRun({wins:1,gold:8,table:[['sword']],nodes:['m1'],tg:{m1:[['fang'],['candle'],['shield'],['shroom']]},tf:tFoe('f3',165,[['axe'],['sword'],['coin']],{sh:70,t:'Starts the fight with a shield'})}),s:[
 {t:'Ahead is a Knight with a thick shield. A sword alone would take ages. Let\'s visit the herbalist.',at:'[data-node="m1"]',ok:()=>R.node==='m1'},
 {t:'The fang poisons. Poison hits once a second past the shield and stays until the fight ends. It adds up.',at:'[data-it="shop:0"]',go:1},
 {t:'The candles burn. Fire hits twice a second, also past the shield, but fades quickly.',at:'[data-it="shop:1"]',go:1},
 {t:'A shield stops only weapon hits. It does not help against poison and fire.',at:'[data-it="shop:2"]',go:1},
 {ck:1,t:'Poison and fire get around the Knight\'s shield. Buy two such items: a green number means poison, orange means fire.',at:BUY,al:'.goods,.rp,#b-table,#b-stash',ok:()=>tFx('psn','brn')>=2&&!lock},
 {t:'Now defense: take the shield, it will absorb the enemy sword\'s hit.',at:['[data-a="buy"]','[data-it="shop:2"]'],al:'.goods,.rp',ok:()=>tHas('shield')||R.gold<4},
 S_LEAVE,S_DAY,{...S_FIGHT,t:'Let\'s see if his shield saves him.'},
 {wait:1,ok:()=>B?.P[1].psn>0||B?.P[1].brn>0||B?.tick>140},
 {hold:1,t:'Numbers on the health bar: gold is shield, green is poison, orange is fire. The health melts even while the shield still stands!',at:'.bar.fo',go:1},
 {free:1,win:1}]},
{n:'Combos',d:'It matters what stands next to what',p:'l4',rw:{f:1},run:()=>tRun({wins:2,gold:4,table:[['knife'],['candle'],['sword']],stash:[['dart']],nodes:['m4'],tg:{m4:[['shield'],['coin']]},tf:tFoe('f13',300,[['chain',2],['femur'],['heart']])}),s:[
 {t:'Places on the table matter. The first item is 15% stronger, the last is 15% faster, and the middle one sometimes acts twice.',at:'#b-table',go:1},
 {t:'The sword is your strongest. Drag it to the first place on the left.',at:'#b-table',al:'#b-stash,.rp',ok:()=>R.table[0]?.id==='sword'},
 {t:'Now let\'s build a combo. Visit the doctor.',at:'[data-node="m4"]',ok:()=>R.node==='m4'},
 {t:'Buy the shield. Sword and shield together make a combo.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('shield')},
 {t:'The “Guard” combo: neighbors of the sword and shield are now 25% stronger. Combo items glow in the same color.',at:'#b-table',go:1},
 {t:'All combos are listed in your backpack. Open it.',at:'.bagb',ok:()=>bag},
 {t:'At the top are the active ones. Then those that need the least. The pictures show which items you need.',at:['.cmb .pan.act','.cmb .pan'],go:1},
 {t:'Close the backpack.',at:'.bh [data-a="stat"]',ok:()=>!bag},
 {t:'There are also secret pairs: two items that must stand side by side. Drag the dart from the bag onto the table right next to the knife or sword.',at:'#b-table,#b-stash',al:'.rp',ok:()=>comboOn().some(q=>q.c.id==='venomed')},
 {t:'A star between items means the pair works! “Poisoned Blade”: the weapon now poisons too. You will find the other pairs yourself.',at:'#b-table',go:1},
 S_LEAVE,S_DAY,{...S_FIGHT,ck:1,t:'You can still rearrange items before a fight. Ready? Go.'},{free:1,win:1}]},
{n:'The Dark Side',d:'Limited items, magic, relics',p:'magev2',rw:{b:40},run:()=>tRun({wins:3,hp:230,gold:12,left:2,table:[['cannon'],['sword',2]],nodes:['m9'],tn:[['mage'],[]],tg:{m9:[['powder'],['censer'],['bomb']]},tf:tFoe('f2',360,[['skull'],['fang'],['snake'],['knife',2]],{t:'Nothing special'},{elite:true})}),s:[
 {t:'The cannon hurts a lot, but only once per fight: it has the 1× mark. Then it goes out.',at:'#b-table .it',go:1},
 {t:'What is drawn on the mark recharges the item. Let\'s go to the gunner for a powder horn.',at:'[data-node="m9"]',ok:()=>R.node==='m9'},
 {t:'Buy the powder horn.',at:['[data-a="buy"]','[data-it="shop:0"]'],ok:()=>tHas('powder')},
 {t:'Only a neighbor recharges. Put the powder horn right next to the cannon, and the mark turns gold.',at:'#b-table',al:'#b-stash,.rp',ok:()=>{const i=R.table.findIndex(x=>x.id==='cannon');return[R.table[i-1],R.table[i+1]].some(x=>x?.id==='powder')}},
 {t:'Done! The powder horn recharges as many times as you like. The Hourglass and the Armorer only once per fight.',at:'#b-table',go:1},
 S_LEAVE,
 {t:'And here lives the enchantress. She makes items special, but not for free.',at:'[data-node="mage"]',ok:()=>R.node==='mage'},
 {on:()=>{const x=all(R).find(x=>x.id==='sword');x.of=[{e:'leech',c:'chains'},{e:'crit',c:'toll'},{e:'swift',c:'wrath'}];x.ofk=R.wins},t:'Choose the sword.',at:'.brd [aria-label^="Executioner"]',ok:()=>at(sel)?.id==='sword'},
 {t:'Press “Enchant”.',at:['[data-a="ench"]','.brd [aria-label^="Executioner"]'],ok:()=>ench},
 {t:'Three enchantments, each with three prices: coins, health or a curse. A curse costs nothing now but harms you until the end of the game.',at:'.rp',go:1},
 {t:'Choose the enchantment and the price you like.',at:['.rp .off','[data-a="ench"]','.brd [aria-label^="Executioner"]'],al:'.rp,.brd [aria-label^="Executioner"]',ok:()=>all(R).some(x=>x.en.length)},
 S_LEAVE,
 {on:()=>{R.st='relic';R.rc=[0,13,5];relP=-1},t:'Relics work by themselves until the end of the game. You get them from elite foes, bosses and every duel round. Tap the one you like.',at:'.scene',ok:()=>relP>=0},
 {t:'Take it. Or tap another one to compare.',at:'.acts [data-rel]',al:'.scene',ok:()=>R.rel.length>0},
 {ck:1,on:()=>{R.st='foe';R.foes=[R.tf]},t:'An elite foe is stronger than a regular one, but the reward is better. Keep spare souls for the cannon: your own soul recharges it too.',at:'.fo',go:1},
 S_FIGHT,{free:1,win:1}]},
{n:'Your Own Deck',d:'Coffins, heroes and a boss',p:'f7',rw:{b:50,e:1},run:()=>tRun({left:0}),s:[
 {on:()=>{view='packs';op=null},t:'Coffins hold new cards. You buy them with bones, and bones come from fights. Some are free.',at:'.packs>div:first-child',go:1},
 {on:()=>{dh=G.hero;dkF='';bdO=false;mine=false;page=0;view='deck'},t:'This is your deck: 12 cards, at least 5 of your class. Merchants mostly sell items from it, so leave out what you don\'t need.',at:'.side',go:1},
 {t:'Not sure what to build? “Ready-made” puts together a deck around a combo from cards you already have.',at:['[data-a="bds"]','.side'],go:1},
 {on:()=>{hfor='menu';view='heroes'},t:'There are six heroes, and each fights in their own way. Choose who will face the boss.',br:1,at:'.hs',al:'.hs',go:1,b:'I choose this one'},
 {on:()=>{const h=HERO(G.hero);G.R={...tRun({wins:2,gold:22,left:3,table:[[h.s,2]]}),hero:h.id,hp:h.hp+130,deck:(deckBad(G.decks[h.id],h.id)?DEF[h.id]:G.decks[h.id]).slice(),tn:null,boss:1};R=G.R;R.tf=tFoe('f7',400,[['scepter'],['knife'],['mace']],null,{boss:1,k:1});R.nodes=offer(R);view='run'},ck:1,t:'Now you are on your own. Three steps: merchants, events or the enchantress. Buy, merge, look for combos. Then the King of Graves awaits.',go:1,b:'I am ready'},
 {free:1,win:1}]}];
// ----- хід навчання -----
const tN=()=>CHAP.filter((_,i)=>G.tut?.d?.includes(i)).length,tNext=()=>CHAP.findIndex((_,i)=>!G.tut?.d?.includes(i));
function tutGo(c){if(DU||G.R?.mode==='duel')return toast('Finish the duel first');tutEnd();G.tut={d:[],...G.tut,ask:1};TUT={c,i:-1,back:G.R,fail:0};G.R=null;G.R=CHAP[c].run();R=G.R;autoMerge(R);B=null;bag=false;foeI=false;sel=null;ench=null;lock=false;speed=1;view='run';pickF=0;Z.bell();save();
 $('#toast').className='';$('#fx').insertAdjacentHTML('afterend','<div id="tut"><i></i><div class="tb"></div></div>');tutStep(0);TUT.h=setInterval(tutTick,90)}
function tutEnd(){if(!TUT)return;clearInterval(TUT.h);$('#tut')?.remove();G.R=TUT.back;R=G.R;TUT=null;B=null;bag=false;sel=null;ench=null;relP=-1;lock=false;save()}
const tutS=()=>TUT&&CHAP[TUT.c].s[TUT.i];
function tutStep(i){const C=CHAP[TUT.c],s=C.s[i];TUT.i=i;TUT.won=false;TUT.pos='';if(!s)return;if(s.on){sel=null;ench=null;s.on();R=G.R}if(s.ck||!i)TUT.ck={i,r:JSON.stringify(G.R)};if(s.on||!i)draw();TUT.hold=!!s.hold;
 const e=$('#tut .tb');e.innerHTML=s.t?`${img('m3v2')}<div><p>${s.t}</p><div class="tf"><u><i style="width:${(i+1)/C.s.length*100}%"></i></u><button data-tut="ask">Leave</button>${s.go?`<button class="btn go" data-tut="go">${s.b||'Next'}</button>`:''}</div></div>`:'';tutTick()}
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
function tutAsk(){$('.end.ta')?.remove();app.insertAdjacentHTML('beforeend',`<div class="end askq ta"><div class="pan"><h2>Leave the tutorial?</h2><p>Finished chapters are saved. Next time you start this chapter from the beginning, it takes a few minutes.</p><div class="two"><button class="btn go" data-tut="stay">Stay</button><button class="btn" data-tut="out">Leave</button></div></div></div>`)}
// продавати можна лише тоді, коли про це крок або гравець діє сам: інакше глава застрягла б
const tutKeep=()=>{const s=tutS();return!!s&&!s.free&&!String(s.at).includes('#sell')};
// ----- кінець бою в навчанні -----
function tutPrize(c){const r=CHAP[c].rw,o=[];if(G.tut.d.includes(c))return o;G.tut.d.push(c);if(r.b){G.bones+=r.b;o.push(`<span class="pill">+${r.b} bones</span>`)}if(r.f){G.free+=r.f;o.push('<span class="pill good">+1 free coffin</span>')}
 if(r.e){const l=poolOf(G.hero).filter(k=>ITEMS[k].r===3),n=l.filter(k=>!G.own[k]),k=rnd(n.length?n:l);G.own[k]=(G.own[k]||0)+1;o.push(`<span class="tpz" style="--c:${colr(k)}">${img(k)}<b style="color:${RC[3]}">${ITEMS[k].n}</b><small>The epic card is yours</small></span>`)}save();return o}
function tutFin(){if(B.end)return;B.end=true;const w=won(),c=TUT.c,last=w&&TUT.i===CHAP[c].s.length-1,d=document.createElement('div');Z[w?'win':'loss']();d.className='end';let h='',bt='';const B1=(k,t,g)=>`<button class="btn ${g?'go':''}" data-tut="${k}">${t}</button>`;
 if(!w){h=`<h2 style="color:#ff5a45">Not this time</h2><p>${B.P[0].used?'Spend souls as soon as they appear: three idle drops don\'t help.':'You did not use the hero\'s ability. It works once per fight, but it is very strong.'} The foe is tired too: it has less health now.</p>`;bt=B1('again','Try again',1)+B1('out','To chapters')}
 else if(!last){h='<h2 style="color:var(--gold)">Victory!</h2><p>Keep it up. On we go.</p>';bt=B1('on','Next',1)}
 else{const p=tutPrize(c),n=tNext(),e=c===CHAP.length-1;h=`<h2 style="color:var(--gold)">${e?'Tutorial complete!':`Chapter ${c+1} complete!`}</h2>${p.length?`<div class="tpr">${p.join('')}</div>`:''}<p>${e?'Now you know the market. Best next step: a practice duel against the bot, and then one with a live friend.':`Next: “${CHAP[c+1].n}”. ${CHAP[c+1].d}.`}</p>`;bt=e?B1('claude','Practice duel',1)+B1('menu','To menu'):B1(c+1,'Next chapter',1)+B1('menu','To menu')}
 d.innerHTML=`<div class="pan tpn">${h}<div class="two">${bt}</div></div>`;$('.fight')?.append(d)}
// ----- список глав і запрошення новачкові -----
function vTut(){const n=tNext();app.innerHTML=`<div class="head"><button class="btn" data-a="menu">Back</button><h2>Tutorial</h2><span style="color:var(--dim);font-size:15px">${tN()} of ${CHAP.length} done. Each chapter takes a few minutes</span></div><div class="tch">${CHAP.map((c,i)=>{const d=G.tut?.d?.includes(i),r=c.rw;return`<button class="pan ${d?'dn':''} ${i===n?'nx':''}" data-tut="${i}">${img(c.p)}<span><b class="f">${i+1}. ${c.n}</b>${c.d}<em>${d?'✓ done':[r.b?`${r.b} bones`:'',r.f?'a coffin':'',r.e?'an epic card':''].filter(Boolean).join(' and ')}</em></span></button>`}).join('')}<button class="pan" data-tut="rules">${img('book')}<span><b class="f">Rules</b>Everything in short, page by page<em>handbook</em></span></button></div>`}
const tutNew=()=>!G.tut&&!G.best&&!G.dw&&!G.log?.length&&!R&&!rules&&!lkBack();
const tutHi=()=>`<div class="end"><div class="pan tpn"><div class="thi">${img('m3v2')}<div><h2 style="color:var(--gold)">First time here?</h2><p>I'll guide you: seven short chapters, from the first knife to the boss. Each has a reward.</p></div></div><div class="two"><button class="btn go" data-tut="0">Start the tutorial</button><button class="btn" data-tut="no">I'll figure it out</button></div></div></div>`;
