// ===== ОНЛАЙН. Усе через «присутність»: кожен показує свій повний стан, тому загублені повідомлення не страшні =====
let netE='',room=null,ddb=null,netS='wait',LB=null,DU=null,ghosts=null;           // LB — пошук суперника, DU — дуель
const DLY=10,BEST=3,DTIME=190000,hstr=s=>{let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const meP=()=>room?.peers().find(p=>p.sameTab)?.peer||null,people=()=>room?room.peers().filter(p=>p.kind==='viewer'):[];
async function netInit(){const c=self.claude;if(!c?.use){netS='off';return netDraw()}
 c.use('db').then(d=>{ddb=d;loadGhosts()}).catch(()=>{});
 try{room=await c.use('room')}catch{}if(!room){netS='off';return netDraw()}netS='on';room.presence({v:VER,q:0}).catch(()=>{});room.onPeers(()=>{if(LB)match();netDraw()},e=>{netE=e?.code||'';netS='off';room=null;LB=null;netDraw()});netDraw()}
let ndT=0;function netDraw(){if(view!=='duel'||ndT)return;ndT=setTimeout(()=>{ndT=0;if(view==='duel')draw()},120)}
// VER міняємо з кожною зміною правил бою: різні версії не грають одна з одною
const VER=20,LIVE=13000,skip={};
const alive=p=>p.sameTab||p.updatedAt==null||Date.now()-p.updatedAt<LIVE,seekers=()=>people().filter(p=>p.presence.q===1&&p.presence.v===VER&&alive(p)&&!(skip[p.peer]>Date.now()));
function seek(){if(!room)return;LB={pair:null,ok:null,t:Date.now(),pt:0};room.presence({q:1,v:VER,pair:null,go:null,h:G.hero,b:Date.now()}).catch(()=>{});match();draw()}
function unseek(){LB=null;room?.presence({q:0,pair:null,go:null}).catch(()=>{})}
// пари: живі шукачі за списком, перший із другим, третій із четвертим. Дуель лише після згоди обох: go — «граю саме з тобою».
// Поки go стоїть, вибір не змінюється, тож двоє не можуть забрати одного й того самого суперника. Хто мовчить 7 секунд, того пропускаємо
function match(){const me=meP();if(!me||!LB||LB.go)return;const now=Date.now(),L=people().filter(p=>p.presence.v===VER&&!p.sameTab),by=id=>L.find(p=>p.peer===id),set=x=>room.presence(x).catch(()=>{});
 const called=L.find(p=>p.presence.go===me&&(p.presence.q===2||p.peer===LB.ok));if(called){if(LB.ok!==called.peer)set({pair:called.peer,go:called.peer});return startDuel(me,called.peer)}
 if(LB.ok){const o=by(LB.ok);if(o&&o.presence.q===1&&(!o.presence.go||o.presence.go===me)&&now-LB.pt<7000)return;if(now-LB.pt>=7000)skip[LB.ok]=now+15000;LB.ok=LB.pair=null;LB.pt=now;set({pair:null,go:null})}
 if(LB.pair){const o=by(LB.pair);if(o&&o.presence.q===1&&o.presence.pair===me&&!o.presence.go||o?.presence.go===me){LB.ok=LB.pair;LB.pt=now;set({go:LB.pair});return}if(now-LB.pt>7000){skip[LB.pair]=now+15000;LB.pair=null}}
 const free=seekers().filter(p=>p.sameTab||!p.presence.go||p.presence.go===me),s=free.map(p=>p.peer).sort(),k=s.indexOf(me),w=free.find(p=>!p.sameTab&&p.presence.go===me),o=w?w.peer:k<0?null:s[k^1]||null;if(o!==LB.pair){LB.pair=o;LB.pt=now;set({pair:o})}}
// пульс: поки шукаємо, нагадуємо про себе, щоб закриті вкладки не займали чуже місце
setInterval(()=>{if(!room)return;if(LB&&!LB.go){if(Date.now()-(LB.hb||0)>3000){LB.hb=Date.now();room.presence({b:LB.hb}).catch(()=>{})}match()}},700);setInterval(()=>room&&netDraw(),3000);
async function startDuel(me,op){LB.go=true;room.presence({q:2,go:op,b:Date.now()}).catch(()=>{});const nameR='d'+hstr([me,op].sort().join('|')).toString(36);setTimeout(()=>room?.presence({q:DU?3:0,pair:null,go:null}).catch(()=>{}),6000);
 try{const nr=await room.join(nameR);LB=null;DU={nr,me,op,host:me<op,name:nameR,round:1,my:0,his:0,seen:Date.now(),last:null,ready:0};nr.onPeers(()=>duTick(),()=>{if(DU?.nr===nr)forfeit('Зв’язок обірвався')});nr.presence({r:0,h:G.hero}).catch(()=>{});
  G.pve=G.R;G.R=newR('duel');R=G.R;R.wins=1;R.gold+=6;R.dl=Date.now()+DTIME;view='run';Z.bell();sel=null;draw();const oh=HERO(people().find(p=>p.peer===op)?.presence.h);toast(`Суперника знайдено${oh?': '+oh.n:''}! До трьох перемог`,1)}catch{LB=null;netS='on';toast('Не вдалося зайти в дуель. Спробуй ще раз');draw()}}
// у реванші g — номер гри: стан із минулої гри не має потрапити в нову
const opP=()=>{const p=DU?.nr.peers().find(p=>p.peer===DU.op)||null;return p&&(p.presence.g||1)!==(DU.g||1)?{...p,presence:{gone:p.presence.gone,h:p.presence.h}}:p};
// ----- реванш: зв'язок лишається, обидва обирають героя й колоду, тиснуть «Готовий», і гра починається знову -----
let RM=null;
function rmOpen(d){if(d.local)RM={kind:'cl',hero:G.clh};else if(d.code)RM={kind:'code'};else RM={kind:'net',nr:d.nr,me:d.me,op:d.op,g:(d.g||1)+1,base:d.base||d.name,link:d.link,seen:Date.now(),on:false};RM.sc=d.sc||[0,0];RM.sc[d.my>=BEST?0:1]++}
function rmClose(){const q=RM;RM=null;if(q?.kind!=='net')return;q.nr.presence({gone:1,rq:null}).catch(()=>{});room?.presence({q:0,pair:null,go:null}).catch(()=>{});setTimeout(()=>q.nr.leave().catch(()=>{}),4000)}
const rmPeer=()=>RM?.kind==='net'?RM.nr.peers().find(p=>p.peer===RM.op)||null:null;
const rmText=()=>{if(RM?.kind!=='net')return'';const o=rmPeer();return RM.gone?'Суперник вийшов із гри.':!o?'Суперник відійшов, чекаю…':o.presence.rq===RM.g?`Суперник уже готовий: ${HERO(o.presence.h)?.n||''}!`:RM.on?'Чекаю, поки суперник теж натисне «Готовий»…':'Суперник ще не готовий.'};
function rmTick(){if(RM?.kind!=='net')return;const o=rmPeer();if(o){RM.seen=Date.now();if(o.presence.gone)RM.gone=true;if(!RM.gone&&RM.on&&(o.presence.rq===RM.g||o.presence.g===RM.g))return rmStart(o)}const t=rmText();if(t!==RM.t){RM.t=t;const e=$('#rmt'),b=$('#rmb');if(e)e.textContent=t;if(b){b.disabled=!!RM.gone;b.textContent=RM.gone?'Суперник вийшов':o?.presence.rq===RM.g?'Реванш! Він готовий':'Реванш'}if(o?.presence.rq===RM.g&&!RM.on)Z.bell()}}
setInterval(rmTick,400);
function rmReady(){if(needDeck(G.hero))return;if(RM.kind==='cl'){const h=RM.hero,sc=RM.sc;RM=null;startClaude(h);DU.sc=sc;return}if(RM.kind==='code'){const sc=RM.sc;RM=null;cdStart();DU.sc=sc;return}if(RM.gone)return toast('Суперник вийшов із гри');RM.on=!RM.on;RM.nr.presence({rq:RM.on?RM.g:null,h:G.hero}).catch(()=>{});Z.put();draw();rmTick()}
function rmStart(o){const q=RM;RM=null;DU={nr:q.nr,me:q.me,op:q.op,host:q.me<q.op,name:q.base+'#'+q.g,base:q.base,g:q.g,sc:q.sc,round:1,my:0,his:0,seen:Date.now(),last:null,ready:0,...(q.link?{far:60000,link:q.link}:{})};room?.presence({q:3}).catch(()=>{});q.nr.presence({g:q.g,rq:null,r:0,s:null,b:null,pb:null,h:G.hero}).catch(()=>{});
 G.pve=G.R?.mode==='duel'?null:G.R;G.R=newR('duel');R=G.R;R.wins=1;R.gold+=6;R.dl=Date.now()+DTIME;view='run';Z.bell();sel=null;draw();toast(`Реванш${HERO(o.presence.h)?`! Суперник: ${HERO(o.presence.h).n}`:'!'} Матчі ${q.sc[0]} : ${q.sc[1]}`,1)}
// раз на пів секунди: таймер, зв'язок, готовність
function duGap(){const n=Date.now();if(n-(DU.lt||n)>3000){DU.seen=n;DU.stall=0}DU.lt=n}
function duTick(){if(!DU||DU.end||DU.local||DU.code)return;duGap();lkKeep();const o=opP(),now=Date.now();if(o){DU.seen=now;if(o.presence.gone&&!(B&&!B.fin&&opB()?.t===99999))return forfeit('Суперник здався')}else if(now-DU.seen>(DU.far||14000))return forfeit('Суперник зник');
 if(R?.mode==='duel'&&view==='run'){if(R.dl&&now>R.dl&&DU.ready!==DU.round&&!lock){if(R.st!=='duel'){R.rc=R.loot=R.foes=null;R.goods=[];bag=foeI=false;R.side=false;R.fresh=false;R.node=null;R.st='duel';sel=null;draw()}if(R.table.length||R.stash.length){if(!R.table.length)R.table.push(R.stash.shift());ready()}}
  const e=$('#dl');if(e&&R.dl)e.textContent=(DU.ready===DU.round?'готово':Math.max(0,Math.ceil((R.dl-now)/1000))+' с')+(DU.ready!==DU.round&&o?.presence.r===DU.round?' · друг готовий':'')+(!o&&now-DU.seen>3000?', друг відійшов':'');
  if(DU.ready===DU.round&&!B){const s=DU.hs?.r===DU.round?DU.hs.s:o&&o.presence.r===DU.round&&o.presence.s;if(s)duelFight(s)}}}
setInterval(duTick,500);
function ready(){if(DU?.local)return clFight();if(DU?.code)return cdReady();if(!DU||DU.ready===DU.round)return;DU.ready=DU.round;DU.snap=snap(R,R.wins);DU.nr.presence({r:DU.round,s:DU.snap,b:null,pb:DU.lb||null}).catch(()=>{});sel=null;draw();duTick()}
function duelFight(raw){const mine=unsnap(JSON.parse(JSON.stringify(DU.snap))),his=unsnap(raw);if(!his)return forfeit('Стіл суперника пошкоджено');const a=duelSide(mine,his.fp,his.fb),b=duelSide(his,mine.fp,mine.fb);
 DU.hs={r:DU.round,s:raw};DU.in=DU.res||[];if(!DU.res)DU.hz=0;DU.res=null;DU.pt=-1;DU.stall=0;openFight(DU.host?a:b,DU.host?b:a,hstr(DU.name+':'+DU.round)|0,DU.host?0:1,{id:his.hero,n:opWho()||HERO(his.hero).n,tr:{t:HERO(his.hero).p}},true)}
const opB=()=>{const q=opP()?.presence;return q?.b?.r===DU.round?q.b:q?.pb?.r===DU.round?q.pb:null};
// Бій іде вперед, не чекаючи суперника: вважаємо, що він нічого не натиснув. Якщо його дія прийшла пізно,
// миттєво перераховуємо бій від початку вже з нею. Чекаємо лише тоді, коли його не чути довше за AHEAD кроків
const AHEAD=120,opT=()=>{const o=opB();return o?nm(o.t,0,1e5):0},opI=()=>{const i=opB()?.i;return Array.isArray(i)?i.filter(q=>Array.isArray(q)&&Number.isInteger(q[0])):[]};
function duInputs(S,h){const L=[];for(const[t,s,i]of DU.in)if(t===S.tick)L.push([B.me,s,i]);for(const q of h)if(q[0]===S.tick)L.push([1-B.me,q[1],q[2]]);L.sort((x,y)=>x[0]-y[0]);for(const[by,s,i]of L)act(S,by,s===-1?{h:1}:{s:s?1:0,i:nm(i,0,9)|0})}
function duRewind(h,from){const N=B.mk(),goal=B.tick,ev=[],o=1-B.me;N.sm=N.P.map(T=>T.it.map(()=>0));N.dt=null;N.log=[];while(N.tick<goal&&!N.over){const t=N.tick;duInputs(N,h);const e=step(N);tally(N,e);if(t>=from)for(const x of e)if(x.k==='hero'&&x.p===o||x.k==='tap'&&h.some(q=>q[0]===t))ev.push(x)}
 N.P.forEach((T,p)=>{const O=B.P[p];T.b=O.b;T.pic=O.pic;T.it.forEach((v,i)=>{v.el=O.it[i].el;v.cv=O.it[i].cv})});Object.assign(B,N);B.sum=B.sm[B.me];show(ev,1)}
// нові дії суперника: чи є серед них такі, що мали статися раніше, ніж показано
function duSync(){const h=opI(),t=opT();if(t!==B.ot){B.ot=t;B.oa=performance.now()}if(h.length>(B.on||0)){const l=h.slice(B.on||0).filter(q=>q[0]<B.tick);B.on=h.length;if(l.length)duRewind(h,Math.min(...l.map(q=>q[0])))}return h}
function duWait(){duGap();const n=Date.now();if(!DU.stall)DU.stall=n;const e=$('#say');if(e&&n-DU.stall>500){B.wt=1;e.innerHTML='<b style="color:#ffd766">Чекаю на друга…</b>'}if(n-DU.stall>(DU.far||14000))forfeit('Суперник не відповідає')}
const duGo=()=>{DU.stall=0;if(B.wt){B.wt=0;const e=$('#say');if(e)e.textContent=''}};
// кінець бою остаточний, коли суперник уже не може нічого додати до нього
const duSure=()=>opT()+DLY>=B.tick;
// на скільки кроків я попереду суперника; за темпом обидва тихо підлаштовуються
const duLead=()=>B.ot&&B.ot<99999?B.tick-B.ot-Math.min(AHEAD,(performance.now()-B.oa)/1000*TPS):B.ot?-99:0;
const duPace=()=>{const d=duLead();return d>50?.7:d>24?.9:d<-20?6:d<-8?1.5:1};
function duelStep(quiet){duGap();const h=opI();if(B.tick>=opT()+DLY+AHEAD){duWait();return false}duGo();duInputs(B,h);const e=step(B);quiet?tally(B,e):show(e);if(B.tick%4===0||B.over)pubB();return true}
// hz — крок, до якого суперник уже знає мої дії: дію ставимо лише після нього
const pubB=()=>{if(!DU)return;DU.hz=B.fin?99999:Math.max(DU.hz||0,B.tick);DU.lb={r:DU.round,t:DU.hz,i:DU.in};lkKeep();DU.nr.presence({b:DU.lb}).catch(()=>{})};
function duelAct(s,i){const h=Math.max(B.tick,DU.hz||0);if(h-B.tick>20)return false;const T=B.P[B.me],pend=DU.in.filter(q=>q[0]>=B.tick&&(s===-1?q[1]===-1:q[1]!==-1)).length;if(s===-1?(T.used||pend):T.souls-pend<1)return false;DU.in.push([h+DLY,s,i]);pubB();return true}
function endDuel(){const d=DU;DU=null;lkDrop();if(!d?.local)room?.presence({q:0,pair:null,go:null}).catch(()=>{});if(d){d.end=true;d.nr.presence({gone:1}).catch(()=>{});setTimeout(()=>d.nr.leave().catch(()=>{}),1500)}G.R=G.pve||null;G.pve=null;R=G.R;save()}
function forfeit(why){if(!DU||DU.end)return;cancelAnimationFrame(raf);const n=10;G.bones+=DU.my>0||DU.round>1?25:n;endDuel();B=null;sel=null;view='menu';draw();toast(why+'. Перемога твоя!',1);Z.win()}
// ----- привиди -----
async function loadGhosts(){try{const q=await ddb.collection('ghosts').limit(300).get();ghosts=q.docs.map(d=>({pid:String(d.id).split('-')[1],q:d.data()})).filter(x=>x.pid!==G.pid)}catch{ghosts=ghosts||[]}}
function keepGhost(k){const s=snap(R,k);G.gh=G.gh||{};G.gh[k]=s;if(ddb)ddb.doc(`ghosts/k${k}-${G.pid}`).set(s).catch(()=>{})}
function ghostFoes(k){if(k===7)return choices(7);const o=[],add=(q,own)=>{const g=unsnap(q);if(g&&g.k===k)o.push({id:g.hero,n:own?'Твій привид':'Привид: '+HERO(g.hero).n,g,k,hp:g.hp,t:g.t,tr:{t:HERO(g.hero).p}})};shuf((ghosts||[]).filter(x=>x.q?.k===k)).slice(0,3).forEach(x=>add(x.q));if(o.length<3&&R.gh0?.[k])add(R.gh0[k],1);return o.concat(choices(k,R.met)).slice(0,3)}

// ===== ДУЕЛЬ КОДОМ: без мережі. Стіл стає текстом, друзі обмінюються ним у месенджері, бій в обох однаковий =====
// Душами й здібностями з обох боків керує та сама програма, інакше результат розійшовся б
const CDP='TORG'+VER+'.',b64=s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),ub64=s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))));
const cdStub=()=>({presence:async()=>{},leave:async()=>{},peers:()=>[]});
function cdKeep(){if(DU?.code)G.cd={R:G.R,round:DU.round,my:DU.my,his:DU.his,ready:DU.ready,mine:DU.mine||''}}
function cdStart(){if(LB)unseek();G.pve=G.R?.mode==='duel'?null:G.R;DU={code:true,nr:cdStub(),op:'code',round:1,my:0,his:0,ready:0,mine:''};G.R=newR('duel');R=G.R;R.wins=1;R.gold+=6;R.dl=0;view='run';Z.bell();sel=null;done();toast('Обери місце й збери стіл. У кінці дня отримаєш код для друга',1)}
function cdResume(){const c=G.cd;if(!c)return;G.pve=G.R?.mode==='duel'?null:G.R;DU={code:true,nr:cdStub(),op:'code',round:c.round,my:c.my,his:c.his,ready:c.ready,mine:c.mine};G.R=R=c.R;view='run';sel=null;draw();if(DU.ready===DU.round&&DU.mine)cdOpen()}
function cdReady(){if(DU.ready!==DU.round){DU.ready=DU.round;DU.mine=CDP+DU.round+'.'+b64(JSON.stringify({...snap(R,R.wins),z:Math.random().toString(36).slice(2,8)}));save();draw()}cdOpen()}
function cdParse(t){const m=String(t).match(/TORG(\d+)\.(\d+)\.([A-Za-z0-9_-]+)/);if(!m)return{e:'Це не схоже на код гри. Скопіюй повідомлення друга цілком'};if(+m[1]!==VER)return{e:+m[1]<VER?'У друга стара версія гри: хай закриє й відкриє її знову':'У тебе стара версія гри: закрий і відкрий її знову'};if(+m[2]!==DU.round)return{e:`Це код раунду ${m[2]}, а в тебе раунд ${DU.round}`};if(m[0]===DU.mine)return{e:'Це твій власний код. Потрібен код друга'};
 try{const q=unsnap(JSON.parse(ub64(m[3])));return q?{q,c:m[0]}:{e:'Код пошкоджено. Попроси надіслати ще раз'}}catch{return{e:'Код обрізано або пошкоджено. Попроси надіслати ще раз'}}}
function cdFight(t){const r=cdParse(t);if(r.e)return cdSay(r.e);const mine=unsnap(JSON.parse(ub64(DU.mine.split('.')[2]))),his=r.q,first=DU.mine<r.c,a=duelSide(mine,his.fp,his.fb),b=duelSide(his,mine.fp,mine.fb);document.querySelector('.cdw')?.remove();
 openFight(first?a:b,first?b:a,hstr([DU.mine,r.c].sort().join('|'))|0,first?0:1,{id:his.hero,n:HERO(his.hero).n,tr:{t:HERO(his.hero).p}});B.duel=true;B.auto=true;const s=$('#say'),k=$('#ha');if(s)s.textContent='Дуель кодом: душі й здібності обох героїв спрацьовують самі';if(k)k.disabled=true}
