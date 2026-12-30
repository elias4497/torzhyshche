// ===== КОРОЛІВСЬКИЙ УКАЗ: сувій з печаткою, який гравець розрізає, а всередині — що змінилося в грі =====
// Нове оновлення: зміни id і pages, і кожен гравець раз побачить сувій у меню. Рядок: [картинка, назва, що робить річ, що змінилося]
const NEWS={id:30,pages:[
{h:'Holy and Cursed',p:'Two new merchants. Each appears on your path once per round.',l:[
 ['m10','Old Priest','Only he sells holy items: Censer, Holy Communion, Rosary of Repentance, Knight\'s Prayer, Urn of Ashes, Funeral Bell, Inquisitor\'s Hammer and Phoenix Ash.','His holy water removes curses'],
 ['m11','Cursed Peddler','Only he sells cursed items. They are stronger than usual, but each carries a curse, written on the item\'s card.','Power at a price'],
 ['crown','Crown of Betrayal','Grows faster in a fight, but neighbor items are 10% slower.','Was +14 per action, now +18'],
 ['mask','Screaming Mask','Slows the enemy for 2.6 s, but your items freeze for 1 s at the start of a fight.','Was 1.5 s'],
 ['chalice','Sinner\'s Chalice','Heals 28, but a quarter of it goes to the enemy.','Was 19'],
 ['doll','Voodoo Doll','Gives 7 thorns, but each action costs you 4 health.','Was 4 thorns'],
 ['skull','Whispering Skull','Applies 11 poison, but 2 to you as well.','Was 8'],
 ['iou','Promissory Note and Blood Oath','Promissory Note: weapons are 34% stronger, you start the fight with 85% health. Blood Oath: weapons are 36% stronger, but you lose 2 health every second.','Were 30% each'],
 ['meat','Rotten Meat','Now cursed too. Works as before: 10 poison to the enemy, 1 to you.','Same numbers']]},
{h:'Iron Maiden',p:'A new item at the start of the game.',l:[
 ['hedge','Iron Hedgehog instead of coins','Hits the enemy with your thorns: the more you have, the harder it hits. In round one the Maiden has 4 thorns, and gains one more each round.','Was: Dead Man\'s Coins']]},
{h:'The Censer and holy items',p:'They no longer need recharging.',l:[
 ['censer','Censer','Every 5 s gives some shield and removes a third of your poison, fire and bleeding. More at higher levels.','Was: recharged holy items'],
 ['host','Holy Communion and Scroll of Debt','They fire 3 times per fight, with less shield each time. The Scroll still gives coins.','Was: once per fight'],
 ['urn','Urn of Ashes','Gives shield every time and never goes out. The more limited items have fired, the more shield.','Was: once per fight'],
 ['hand','Hand of Glory','Every 8 s repeats the action of the item to its right and never goes out, but burns you for 3 fire each time.','Was: once per fight'],
 ['phoenix','Phoenix Ash','Saves you once per fight, when you are below 70% health. Healing: 58, fire: 12.','Was 44 and 9']]},
{h:'Hungry Night',p:'A fog that keeps fights from lasting forever.',l:[
 ['moon','It comes later','Night used to begin at second 24 of a fight, now at second 60. A few seconds before, you see the fog and a countdown.','Was 24 s. Now 60 s'],
 ['skull','What it does','Every second it takes health from everyone, more each time. Shields do not help. The exact amount is shown mid-screen.','Works in underground fights too'],
 ['stake','Last Volley','This combo no longer counts healing items: Blood Vial, Herb Bundle and Phoenix Ash.','Fixed']]},
{h:'New combos',p:'Five new secret pairs and five combos for two in the underground fights.',l:[
 ['rat','Secret pairs','Put the two right items side by side, and the pair opens. Look among the new items: the Rat King, Chopping Block, Swamp Gas, Metronome and Promissory Note await their match.','+5 bones for each one you open'],
 ['band','Combos for two','In the underground, one half of a combo lies on your table and the other on your partner\'s. For example, you have a weapon and they have a shield: you both start the fight with a shield.','The “Combos” menu, “For Two” tab']]},
{h:'Underground',p:'A new mode: you and a friend together against monsters. The button is in the main menu.',l:[
 ['f13','How to play','Create a room and give your friend the code. 8 fights lie ahead, the fourth and eighth with bosses. Between fights each of you visits merchants alone.','Two players, two phones'],
 ['h2','Help your friend','Each has their own health and table. The monster hits one of you, then the other. You can throw a soul on your partner\'s item too.','Tap their item'],
 ['pouch','Shared loot','After a fight 3 items drop, and each of you takes one. If one falls and the other wins, the run goes on: the fallen one starts the next fight at half health.','For the boss: a coffin and bones']]},
{h:'Bleeding',p:'A new danger for those left without a shield.',l:[
 ['sword','How to open it','A sharp item that hits an enemy without a shield has a chance to open a wound. Sword, morningstar, pitchfork: 15% per hit. Shooting items: 10%. The knife and small sharp items: 5%.','A shield protects'],
 ['heart','What it does','The enemy loses as much health per second as they have bleeding. They had 5, you add 5, now it is 10. It never fades by itself.','5 at a time, more at higher levels'],
 ['band','How to stop it','When the Bandages act, all your bleeding is gone.','The Bandages heal as before']]},
{h:'18 new items',p:'They are all shared: any hero can collect them. Look for them at the merchants and add them to your deck.',l:[
 ['knuck','A shield that hits','The Forged Fist gives a shield when you have none. The Graveyard Gate punishes whoever breaks your shield. The Knight\'s Prayer makes all shields larger.','Fist, Gate, Prayer'],
 ['rat','A swarm of small items','The Rat King and Needle Pouch hit harder the more small items you have. The Ratcatcher\'s Pipe speeds up small ones.','King, Needles, Pipe'],
 ['block','One large item','The Stone Pedestal strengthens a large item next to it. The Chopping Block speeds up when you are in trouble. The Strike Eater eats the enemy\'s extra hits.','Pedestal, Block, Eater'],
 ['ptorch','Poison and fire','The Plague Torch gives them in turns, the Smoking Censer together. Swamp Gas explodes if the enemy is poisoned.','Torch, Censer, Gas'],
 ['bclock','Time for everyone','The Broken Clock speeds up its neighbor at the start of a fight. The Metronome doubles every seventh action. The Sand Drill slows the enemy\'s fastest item.','Clock, Metronome, Drill'],
 ['bcup','Risk and healing','The Bone Chalice strengthens healing as you lose health. The Promissory Note takes health but gives power. The Jester\'s Mask does something different each time.','Chalice, Note, Mask']]},
{h:'About merchants',p:'Each merchant now sells only what is written under their name, with a wider choice.',l:[
 ['shield','Only their own','The armorer sells weapons, the herbalist poison and healing, the Plague Doctor shields, thorns and healing, the Candlemaker fire and time magic.','More than half from your deck, the rest shared or your hero\'s items'],
 ['candle','Who visits whom','The Candlemaker sells fire and time magic. There are more shared items of this kind now, so he visits everyone.','Look for other heroes\' items at the Wanderer'],
 ['coin','Fewer repeats','Items already on your table or in your bag appear half as often. Two identical items side by side are now rare.','Level IV is harder to build, but possible'],
 ['key','Order on the counter','First comes the item that will merge with yours. Then from cheap to expensive.','New'],
 ['orb','Looking for your deck?','The Horned Fortune Teller and the Black Market sell only items from your deck.','Go there for merges']]},
{h:'About health in duels',p:'No more multipliers. The health you see at the top by the heart is what you bring into a fight with a player.',l:[
 ['heart','Where you start','Clockmaker 515, Blood Count 420, Witch 395, Gravedigger 393, Iron Maiden 338, Arsonist 323.','After each round both players gain +200'],
 ['bblade','Blood price','Prices at the Black Market and in events show the real health you will lose in a fight.','Was: you paid 25 but lost 59 or more in the fight. Now: you pay 63 and lose exactly 63']]},
{h:'About potions',p:'Potions used to work once per fight and then needed the kettle. Now they work several times by themselves. The ×2 mark shows how many uses are left.',l:[
 ['vial','Blood Vial','Heals you for 34. Triggers when you are below 70% health.','Was: once for 40. Now: twice for 34, each level adds one more'],
 ['herbs','Herb Bundle','Heals you for 18 when you are below 70% health. The first time it also removes half of your poison and fire.','Was: once for 30. Now: twice for 18, each level adds one more'],
 ['syringe','Plague Syringe','Poisons the enemy: 3 poison at the start of a fight and 8 more per sting.','Was: 1 sting per fight. Now: 2 stings'],
 ['cocoon','Living Cocoon','Gives the enemy 11 poison and slows all their items for 2.5 seconds.','Was: once per fight. Now: twice']]},
{h:'About the kettle and whetstone',p:'Both lie in the bag and do nothing in a fight. On every 3rd step of the day they give you a trinket. Sell it, and one of your items grows stronger until the end of the game.',l:[
 ['kettle','Potion Kettle','Brews one of three: Healing Salve (+5 healing), Ember Resin (+2 fire) or Drop of Plague (+1 poison).','Was: recharged potions. Now: brews trinkets'],
 ['whet','Whetstone','Gives one of three: Broken Stone (+2 damage), Forged Patch (+6 shield) or Blade Oil (+6% chance to hit twice as hard).','Was: recharged the trap and stake. Now: gives trinkets'],
 ['kettle','What higher levels give','Two identical kettles or whetstones merge. Then a trinket may drop before the 3rd step.','Chance on each step: level II 10%, III 16%, IV 22%'],
 ['pouch','If the bag is full','The trinket is not lost. Free up a place, and it appears on the next step.','You lose nothing']]},
{h:'About weapons and the cloak',p:'The trap and the stake no longer need the whetstone: they hit several times per fight by themselves.',l:[
 ['trap','Jaw Trap','Deals 66 damage and slows one enemy item for 4 seconds.','Was: 1 hit. Now: 2 hits, each level adds one more'],
 ['stake','Aspen Stake','Deals 25 damage. Hits three times harder when the enemy is below a third of their health.','Was: 1 hit for 36. Now: 2 hits for 25, each level adds one more'],
 ['cloak','Night Cloak','Gives 22 shield, but takes 3 health from you per action.','New: while the cloak is on the table, no item of yours takes more than 3 health at a time'],
 ['bblade','An example with the cloak','The Bloody Blade takes 3 health instead of 6, and the Double-Edged Sword 3 instead of 8.','Only in a fight. The Black Market blood price stays the same']]},
{h:'About trinkets',p:'Drag a trinket onto “Sell”. A random matching item on the table gets the bonus. Want to boost a certain item? Hide the others in the bag.',l:[
 ['shard','Broken Stone','Adds 2 damage to a random weapon on the table.','A new item. The whetstone gives it'],
 ['oil','Blade Oil','A random weapon on the table gains +6% chance to hit twice as hard.','A new item. The whetstone gives it'],
 ['powder','Powder Horn','Recharges bombs and cannons. Must stand next to them.','Works as before'],
 ['smith','Armorer and Hourglass','If a potion, trap or stake has gone out, they let it work one more time.','They return 1 use, not all']]}]};
const nwQ=q=>document.querySelector('#nws '+q);
// сувій сам лягає на стіл у меню, один раз на оновлення. Новачкові він ні до чого
function nwMaybe(){if(G.nw===NEWS.id)return;if(tutNew()){G.nw=NEWS.id;save();return}if(upFree()&&!rules&&!TUT&&!newV)nwOpen()}
const nwKill=()=>document.querySelector('#nws')?.remove();
function nwClose(){G.nw=NEWS.id;save();const e=document.querySelector('#nws');if(!e)return;Z.tap();if(calm)return e.remove();e.style.pointerEvents='none';e.animate([{opacity:1},{opacity:0}],{duration:220,fill:'forwards'}).onfinish=()=>e.remove()}
const nwText=()=>`<h2>Royal Decree</h2><p class="ld">Hear ye, all who trade at the Cursed Market! From now on items work like this.</p>${NEWS.pages.map(g=>`<h3>${g.h}</h3><p class="ld">${g.p}</p><div class="gr">${g.l.map(([i,a,b,c])=>`<div>${img(i)}<p><b>${a}</b>${b}<i>${c.replace(' Now:','<br>Now:')}</i></p></div>`).join('')}</div>`).join('')}<div class="ft">${img('nw-seal')}<button data-nw="end">I have read it</button></div>`;
function nwOpen(){nwKill();$('#fx').insertAdjacentHTML('beforebegin',`<div id="nws" role="dialog" aria-label="Royal Decree"><i class="lt"></i><div class="pp"><div class="in">${nwText()}</div><i class="nwb"></i></div>${img('nw-rod','rl a')}${img('nw-rod','rl b')}${img('nw-roll','rl c')}<div class="rb"></div><div class="sl">${img('nw-seal')}</div>${img('knife','kn')}<p class="hi">Swipe across the seal to cut it</p><p class="nwg">Scroll down</p><button class="btn x" data-nw="end" aria-label="Close">×</button></div>`);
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
