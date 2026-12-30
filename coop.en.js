// ===== ПІДПІЛЬНІ БОЇ: двоє проти одного монстра =====
// Бій складено з двох звичайних: V[0] — перший гравець проти монстра, V[1] — другий. Монстр (сторона 1) у них той самий,
// тож шкода, отрута й вогонь від обох додаються. Сам він діє щокроку лише проти однієї цілі. Для екрана сторони такі: 0 і 1 — гравці, 2 — монстр
const COF=8,COT=4,COHP=[1300,2000,2850,4250,5100,6500,8300,9400],COK=[2,3,4,5,5,6,6,7],COU=[0,.2,.4,.7,1.1,1.2,1.5,1.7],coBoss=r=>r===COF||r===COF/2;        // боїв у забігу; через скільки секунд монстр міняє ціль; його здоров'я; сила речей; на скільки рівнів речі вищі
function seeded(seed,f){const o=Math.random;let a=seed>>>0;Math.random=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return f()}finally{Math.random=o}}
// монстр бою r (від 1) однаковий в обох гравців: його задає назва кімнати
function coFoe(sd,r){const boss=coBoss(r),k=COK[r-1],was=coIds(sd,r-1);return seeded(sd+r*7919,()=>{const F=r===COF?KING:rnd((boss?BOSSES.slice(1):FOES.filter(f=>k>=f.lv[0]&&k<=f.lv[1])).filter(f=>!was.includes(f.id))),q=mkFoe(k,F,false,boss);q.t.forEach(x=>x.t=Math.min(4,x.t+Math.floor(COU[r-1]+Math.random())));return{...q,boss:boss?1:0,hp:Math.round(COHP[r-1]*(1+(F.tr.hp||0)))}})}
// хто вже був: монстри й боси за забіг не повторюються
const coMem={},coIds=(sd,r)=>r<1?[]:coMem[sd+':'+r]||=[...coIds(sd,r-1),coFoe(sd,r).id];
// здобич: три речі, які підійдуть обом. Особлива річ монстра завжди серед них
function coLoot(F,sd,r){return seeded(sd+r*104729,()=>{const l=[ITEMS[F.t.find(x=>ITEMS[x.id].r===5)?.id]?F.t.find(x=>ITEMS[x.id].r===5).id:F.t[0].id],p=shuf([...new Set(F.t.map(x=>x.id))].filter(i=>!CLS[i]&&ITEMS[i].r>0&&ITEMS[i].r<5&&!ITEMS[i].reload)).concat(shuf(COMMON.filter(i=>ITEMS[i].r>1&&ITEMS[i].r<5&&!ITEMS[i].reload)));for(const i of p)if(l.length<3&&!l.includes(i))l.push(i);return l.map((i,n)=>[i,n?(r>5?3:r>1?2:1):r>4?2:1])})}
// ----- комбо на двох: одна умова на твоєму столі, друга на столі напарника, у будь-якому порядку -----
const tcI=(...l)=>t=>t.some(i=>l.includes(i)),tcS=(k,n)=>t=>t.filter(i=>ITEMS[i].fx?.[k]).length>=n,tcT=tcI('bclock','metro','compass','pend','bell','sundial','glass','gear','bigben','stopt','orb'),tcW=t=>t.filter(i=>ITEMS[i].w===1).length>=5;
const TC=[
{id:'t1',n:'Sword and Shield',i:['sword','shield'],q:[['a weapon: sword, morningstar, axe, pitchfork or cleaver',tcI('sword','mace','dsword','axe','fork','cleaver','bblade')],['a shield: any item that gives shield',tcS('sh',1)]],t:'you both gain shield at the start of a fight',f:C=>C.V.forEach(v=>shP(v,0,60+35*v.P[0].k,[0,0,1]))},
{id:'t2',n:'Poison Flame',i:['fang','torch'],q:[['2 poison items',tcS('psn',2)],['2 fire items',tcS('brn',2)]],t:'poison and fire of both are 20% stronger',f:C=>C.V.forEach(v=>{mulS(v.P[0].it,'psn',1.2);mulS(v.P[0].it,'brn',1.2)})},
{id:'t3',n:'Infirmary for Two',i:['band','bcup'],q:[['2 healing items',tcS('heal',2)],['2 healing items',tcS('heal',2)]],t:'40% of your healing also goes to your partner',f:C=>C.mate=.4},
{id:'t4',n:'Shared Rhythm',i:['bclock','metro'],q:[['a time item',tcT],['a time item',tcT]],t:'all items of both are 10% faster',f:C=>C.V.forEach(v=>fastS(v.P[0].it,.1))},
{id:'t5',n:'One Pack',i:['rat','knife'],q:[['5 small items',tcW],['5 small items',tcW]],t:'small items of both are 20% stronger',f:C=>C.V.forEach(v=>pow(v.P[0].it.filter(u=>ITEMS[u.x.id].w===1),1.2))}];
const tcN=c=>c.q[0][0]===c.q[1][0]?'Each of you: '+c.q[0][0]:`One of you: ${c.q[0][0]}; the other: ${c.q[1][0]}`;
// 2 — діє, 1 — моя половина є, бракує в напарника, 0 — моєї половини нема
const tcState=(a,b)=>TC.map(c=>{const[x,y]=[c.q[0],c.q[1]],m=[x[1](a),y[1](a)],o=[x[1](b),y[1](b)];return m[0]&&o[1]||m[1]&&o[0]?{c,on:2}:m[0]?{c,on:1,w:y[0]}:m[1]?{c,on:1,w:x[0]}:{c,on:0}});
function coBattle(a,b,F,seed){const W=(a.C.curse.wrath||0)+(b.C.curse.wrath||0),M={table:F.t,hp:Math.round(F.hp*(1+.09*W)),C:null,dot:.7,k:F.k,tr:F.tr,psn:(a.fp0||0)+(b.fp0||0),brn:(a.fb0||0)+(b.fb0||0)},V=[a,b].map((q,i)=>battle(q,M,seed+i*7919|0));V[1].P[1]=V[0].P[1];
 [a,b].forEach((q,i)=>{const T=V[i].P[0];if(q.hv)T.hp=Math.round(T.hp/2)});const C={co:1,V,P:[V[0].P[0],V[1].P[0],V[0].P[1]],tick:0,tg:0,over:null,ev:[],seed:seed|0,mate:0};V.forEach(v=>v.ev=[]);C.tc=tcState(a.table.map(x=>x.id),b.table.map(x=>x.id)).filter(q=>q.on===2).map(q=>{q.c.f(C);return q.c.id});V.forEach(v=>v.pre=v.ev);return C}
const coEv=(e,i)=>{const m=p=>p===1?2:i;return{...e,p:m(e.p),...(e.src?{src:[m(e.src[0]),...e.src.slice(1)]}:{})}};
function coStep(C){C.tick++;const M=C.P[2],live=[0,1].filter(i=>C.P[i].hp>0);let g=(Math.floor((C.tick-1)/(COT*TPS))+(C.seed&1))%2;if(!live.includes(g))g=live[0];C.tg=g;C.ev=[];
 for(const i of live){const v=C.V[i];for(const e of step(v,i===g?[0,1]:[0]))C.ev.push(coEv(e,i))}
 if(C.mate)for(const e of C.ev.slice())if(e.k==='heal'&&e.p<2){const T=C.P[1-e.p],h=Math.min(Math.round(e.v*C.mate),T.max-T.hp);if(T.hp>0&&h>0){T.hp+=h;C.ev.push({k:'heal',p:1-e.p,v:h,src:e.src})}}
 if(C.tick===1)C.tc.forEach((id,i)=>C.ev.push({k:'team',p:0,id,i}));
 if(M.hp<=0&&M.revive){const v=C.V[g];v.ev=[];revive(v,1);for(const e of v.ev)C.ev.push(coEv(e,g))}
 for(const i of live)if(C.P[i].hp<=0)C.ev.push({k:'fall',p:i});
 C.over=M.hp<=0?'win':C.P[0].hp<=0&&C.P[1].hp<=0||C.tick/TPS>CFG.end?'loss':null;return C.ev}
// душа на річ напарника діє так само, як на власну: на мить він бере мого героя й мої душі
function coFor(C,by,f){const A=C.P[by],v=C.V[1-by],X=v.P[0],K=['hero','k','sp','push','souls','cape'],o=K.map(k=>X[k]),hp=X.hp;K.forEach(k=>X[k]=A[k]);const pre=v.pre;v.pre=(pre||[]).slice();const n=v.pre.length,r=f(v);A.souls=X.souls;K.forEach((k,i)=>X[k]=o[i]);
 // граф платить власним здоров'ям, а не напарниковим
 const pay=v.pre?.slice(n).find(e=>e.k==='pay');if(pay){X.hp=hp;v.pre.splice(v.pre.lastIndexOf(pay),1);const c=Math.min(10,Math.ceil(A.hp)-1);A.hp-=c;(C.V[by].pre||=[]).push({k:'pay',p:0,v:c})}if(!r)v.pre=pre;return r}
const coDead=(C,by,a)=>C.P[by].hp<=0?'You are down, but your partner fights on':a.s===1-by&&C.P[1-by].hp<=0?'Your partner is down':'';
function coNo(C,by,a){const d=coDead(C,by,a);if(d)return d;if(a.s===2)return noTap(C.V[by],0,{s:1,i:a.i});if(a.s===by)return noTap(C.V[by],0,{s:0,i:a.i});return coFor(C,by,v=>noTap(v,0,{s:0,i:a.i})||false)||''}
function coAct(C,by,a){if(C.over||coDead(C,by,a))return false;if(a.h)return act0(C.V[by],0,{h:1});if(a.s===2)return act0(C.V[by],0,{s:1,i:a.i});if(a.s===by)return act0(C.V[by],0,{s:0,i:a.i});return coFor(C,by,v=>act0(v,0,{s:0,i:a.i}))}
// хто скільки зробив: sm[сторона][річ]
function coTally(S,ev){const D=S.dt||={},seen={};for(const e of ev){const s=e.src,own=s&&!s[2]&&S.sm[s[0]]?.[s[1]]!=null,k={addp:'psn',addb:'brn',addx:'bld'}[e.k];if(k){const d=D[k+e.p]||={},q=own&&s[0]!==e.p?s[0]+':'+s[1]:'h';d[q]=(d[q]||0)+e.v}
 else if(/^(psn|brn|bld)$/.test(e.k)&&!s){const z=e.k+e.p;if(seen[z])continue;seen[z]=1;const d=D[z]||{},a=Object.values(d).reduce((x,y)=>x+y,0);if(a)for(const q in d)if(q!=='h'){const[p,i]=q.split(':');S.sm[p][i]+=e.v*d[q]/a}}
 else if(own&&/^(dmg|heal|sh|psn)$/.test(e.k))S.sm[s[0]][s[1]]+=e.v}}

// === ЕКРАН ===
let coW=false;                     // у кімнату зайшли з «Підпільних боїв»
const coSd=()=>hstr(DU.name+':co'),coF=()=>{const k=DU.name+DU.round;if(coF.k!==k){coF.k=k;coF.f=coFoe(coSd(),DU.round)}return coF.f};
const coHud=()=>`<img src="img/${coF().id}.webp" alt="" style="width:30px;height:32px"> ${SW>760?coF().n:coBoss(DU.round)?'Boss':'Monster'}`;
function coScene(){const F=coF(),rd=DU.ready===DU.round,h=Math.round(F.hp);return`<div class="npc">${img(F.id)}</div><div class="evt" style="justify-content:center;gap:5px"><h2 style="font-size:20px">${rd?`Waiting for ${opWho()} to arrange their items`:`${F.boss?'Boss: ':''}${F.n}`}</h2><p style="font-size:14px;line-height:1.15"><b style="color:var(--heal)">${h} health.</b> ${trT(F)}. Changes its target every ${COT} s.${R.hv?` <b style="color:#ff9a7a">You went down in the last fight: you start at half health.</b>`:''}</p><div class="cofoe">${F.t.map(x=>`<span title="${ITEMS[x.id].n}">${img(x.id)}</span>`).join('')}<button class="tcb" data-a="tcinfo">Combos for two<b>${(l=>l.length?l.map(q=>q.c.n).join(', '):'none yet')(coTc().filter(q=>q.on===2))}</b></button></div></div>`}
// що зараз на столі напарника, видно з його присутності
const coTb=()=>(opP()?.presence.tb||[]).filter?.(i=>typeof i==='string'&&Object.hasOwn(ITEMS,i)).slice(0,10)||[],coTc=()=>tcState(R.table.map(x=>x.id),coTb());
function tcInfo(){document.querySelector('.askq')?.remove();const n=opWho();app.insertAdjacentHTML('beforeend',`<div class="end askq"><div class="pan tcp"><h2>Combos for two</h2>${coTc().map(({c,on,w})=>`<div class="${on===2?'on':''}">${img(c.i[0])}<i>+</i>${img(c.i[1])}<span><b>${c.n}</b> ${c.t}<small>${on===2?'Active':on?`You have your half. ${n} needs ${w}`:tcN(c)}</small></span></div>`).join('')}<button class="btn go" data-a="stay">Got it</button></div></div>`)}
function coFight(raw,mine,his){const me=DU.host?0:1,q=[{...duelSide(mine,0,0),hv:DU.snap.hv,fp0:mine.fp,fb0:mine.fb},{...duelSide(his,0,0),hv:raw.hv?1:0,fp0:his.fp,fb0:his.fb}],F=coF(),sd=hstr(DU.name+':'+DU.round)|0;if(me)q.reverse();
 DU.hs={r:DU.round,s:raw};DU.in=DU.res||[];if(!DU.res)DU.hz=0;DU.res=null;DU.pt=-1;DU.stall=0;dragOff();$('#toast').className='';const mk0=()=>coBattle(q[0],q[1],F,sd);
 B=mk0();B.mk=mk0;B.net=true;B.me=me;B.F=F;B.sm=B.P.map(T=>T.it.map(()=>0));B.sum=B.sm[me];B.act=[0,0];view='fight';sel=null;
 const pt=1-me,h=HERO(B.P[me].hero),hp=HERO(B.P[pt].hero),x=138,w=SW-x-92,W=p=>B.P[p].it.reduce((a,u)=>a+ITEMS[u.x.id].w,0),un=(p,mx,mn)=>Math.min(mx,w/Math.max(mn,W(p))),oc=(opWho(),DU.oc);
 const row=(p,y,u,H,c='')=>`<div class="lane ${c}" data-l="${p}" style="left:${x}px;width:${w}px;top:${y}px;height:${H}px">${B.P[p].it.map((k,i)=>item(k.x,`data-f="${p}:${i}"`,(p===me?G.foil?.[k.x.id]:p===pt&&oc?.f.includes(k.x.id))?'foil':'',u,`margin-right:4px;--h:${H}px`)).join('')}</div>`,bar=(c,y)=>`<div class="bar ${c}" style="left:${x}px;width:${w}px;top:${y}px"><b></b></div>`,pf=(p,s,i)=>`<button class="pf p${p}" data-s="${p}" style="${s}" aria-label="${i[1]}">${img(i[0],'','width:100%;height:100%')}</button>`;
 app.innerHTML=`<section class="fight" style="position:absolute;inset:0">${pf(2,'left:2px;top:2px;width:128px;height:124px',[F.id,F.n])}${pf(pt,'left:34px;top:140px;width:68px;height:78px',[hi(hp.id),opWho()])}${pf(me,'left:10px;bottom:16px;width:116px;height:112px',[hi(h.id),'My status'])}
 ${bar('c2',10)}${row(2,40,un(2,54,8),80)}${bar('c'+pt,136)}${row(pt,163,un(pt,46,9),62,'pmt')}${bar('c'+me,242)}${row(me,276,un(me,60,7),104)}
 <p class="nmz" style="left:0;width:136px;top:219px">${opWho()}</p><p class="nmz" style="left:0;width:136px;bottom:1px">You · ${h.n}</p><p id="say" style="position:absolute;left:${x}px;width:${w}px;top:226px;text-align:center;font-size:13px;line-height:1;pointer-events:none"></p>
 <div class="rz"><button class="btn" data-a="menu" aria-label="Menu" style="display:grid;place-items:center;width:46px">${IC.m.replace('<svg','<svg width="22" height="22"')}</button><span class="cotg" id="cotg"></span><div class="souls">${'<i></i>'.repeat(B.P[me].maxS)}</div><small id="sn">Souls</small><button class="btn go" id="ha" data-a="shero">${h.a}</button></div></section>`;
 for(const p of[0,1,2]){const T=B.P[p],b=$('.bar.c'+p);T.b=b.lastElementChild;T.hb=hbMake(b);T.pic=$('.p'+p);T.it.forEach((k,i)=>{k.el=$(`[data-f="${p}:${i}"]`);k.cv=k.el.querySelector('.cdv')})}B.se=[...document.querySelectorAll('.souls i')];
 if(!calm)B.P[2].pic.animate([{transform:'scale(1.8)',opacity:0},{transform:'none',opacity:1}],{duration:450,easing:'ease-out'});Z.bell();coPaint.k='';runFight()}
// кого б'є монстр і хто впав
function coPaint(){const k=B.tg+'|'+B.P.map(T=>T.hp<=0).join();if(coPaint.k===k)return;coPaint.k=k;const me=B.tg===B.me,e=$('#cotg');if(!e)return;e.className='cotg'+(me?' me':'');e.textContent=me?'Hitting you':'Hitting: '+opWho();[0,1].forEach(p=>{const d=B.P[p].hp<=0;B.P[p].pic.classList.toggle('aim',B.tg===p&&!d);B.P[p].pic.classList.toggle('codead',d);$(`[data-l="${p}"]`)?.classList.toggle('codead',d)});if(B.P[B.me].hp<=0&&$('#ha'))$('#ha').disabled=true}
function coFinish(){B.end=true;const w=won(),F=B.F,r=DU.round,last=r===COF,fell=[0,1].map(p=>B.P[p].hp<=0),me=B.me;logFight(w);let head,text,next='To the loot',bn=0;
 if(w&&!last){const g=Math.max(0,CFG.income(R.wins)+R.table.reduce((a,x)=>a+stat(x).gold,0)+comboGold(R.table)+(has(6)?3:0)-2*cur('debt')+(F.tr.gold||0))+(R.bounty||0),hg=hpGain(R);R.bounty=0;R.gold+=g;R.wins=Math.min(7,R.wins+1);{const h=R.hp;R.hp+=hg;hpFix(R,h)}R.fp=R.fb=0;R.hv=fell[me]?1:0;const bb=coBoss(r)?40:15;R.bones=(R.bones||0)+bb;
  R.side=false;R.foes=null;R.st='loot';R.cl={r,tk:null};R.loot=coLoot(F,coSd(),r).map(a=>mk(...a));R.nr=true;DU.my++;DU.round++;R.dl=Date.now()+DTIME;DU.nr.presence({lw:null,lg:null,lt:null}).catch(()=>{});
  head='Victory!';text=`${F.n}: defeated. +${g} coins, +${hpv(hg)} health, +${bb} bones. `+(fell[me]?'You went down, but your partner held the fight. You start the next one at half health.':fell[1-me]?'Your partner went down, but the fight is yours. They start the next one at half health.':'You both stood firm.')}
 else{bn=(R.bones||0)+(w?50:5);G.bones+=bn;if(w){G.free++;G.cow=(G.cow||0)+1}head=w?'The underground is yours!':'You were both beaten';text=w?`${F.n}: defeated. Reward for each: a free coffin and ${bn} bones.`:`${F.n} was stronger. Fights cleared: ${r-1} of ${COF}. +${bn} bones.`;next='To menu';coEnd()}
 save();Z[w?'win':'loss']();const row=p=>{const s=Math.round(B.sm[p].reduce((a,b)=>a+b,0));return`<b>${p===me?'You':opWho()}</b> ${s}`},mx=Math.max(1,...B.sum),d=document.createElement('div');d.className='end';
 d.innerHTML=`<div class="pan"><div style="display:grid;gap:12px;align-content:center"><h2 style="color:${w?'var(--gold)':'#ff5a45'};line-height:1.15">${head}</h2><p style="font-size:15.5px;line-height:1.4">${text}</p><p style="font-size:15px;color:var(--dim)">Fight share: ${row(me)} · ${row(1-me)}</p><button class="btn go" data-a="after" style="min-height:48px;font-size:18px">${next}</button></div><div class="sum">${B.P[me].it.map((u,i)=>`${img(u.x.id)}<span><i style="width:${B.sum[i]/mx*100}%;background:${HX[KEYS.find(k=>u.s[k]>0)]||HX.time}"></i></span><b>${Math.round(B.sum[i])}</b><em style="font-style:normal">${B.sum[i]===mx&&mx>1?'<span class="pill gold best">the best</span>':''}</em>`).join('')}</div></div>`;$('.fight')?.append(d)}
// ----- спільна здобич: господар вирішує, кому дісталася річ, тож двоє однакову не візьмуть -----
// lt — що взяв господар, lw — що просить гість, lg — що господар йому дозволив (−1 — уже зайнято). [бій, номер]
const coLootT=()=>R.cl.ask!=null?'Taking it…':R.cl.tk!=null?'Your partner has already taken theirs. Pick from the rest':'Tap to read. Agree on who needs what';
function coTake(x,l,i){const c=R.cl,k=R.loot.indexOf(x),pr=v=>DU.nr.presence(v).catch(()=>{});if(k<0||c.tk===k){draw();toast('This item is already taken');return false}
 if(DU.host){pr({lt:[c.r,k]});return true}if(c.ok===k)return true;if(c.ask!=null)return false;c.ask=k;c.to=[l,i];pr({lw:[c.r,k]});sel=null;draw();return false}
function coTick(o){const tb=R?.table?.map(x=>x.id)||[],ks=tb.join();if(view==='run'&&DU.tbk!==ks){DU.tbk=ks;DU.nr.presence({tb}).catch(()=>{})}const p=o?.presence;if(!p)return;if(R?.st==='duel'&&view==='run'){const k=coTc().map(q=>q.on).join();if(DU.tck!==k){DU.tck=k;if(!D?.g&&!sel&&!document.querySelector('.askq'))draw()}}const q=(a,r)=>Array.isArray(a)&&a[0]===r&&Number.isInteger(a[1])?a[1]:null;
 // господар відповідає й тоді, коли сам уже пішов далі
 if(DU.host){const r=DU.round-1,w=q(p.lw,r),my=q(opSelf().lt,r);if(w!=null&&q(opSelf().lg,r)==null||w!=null&&DU.lgw!==w+':'+r){DU.lgw=w+':'+r;const ok=w!==my&&w>=0;DU.nr.presence({lg:[r,ok?w:-1]}).catch(()=>{});if(ok&&R?.loot&&R.cl?.r===r&&R.cl.tk!==w){R.cl.tk=w;if(sel==='loot:'+w)sel=null;if(R.st==='loot'&&!D?.g)draw()}}return}
 const c=R?.cl;if(!c||!R.loot)return;const t=q(p.lt,c.r);if(t!=null&&c.tk!==t){c.tk=t;if(sel==='loot:'+t)sel=null;if(!D?.g)draw()}
 if(c.ask!=null){const g=q(p.lg,c.r);if(g===c.ask){c.ok=g;const x=R.loot[g],[l]=c.to;c.ask=null;put(x,l,R[l].length,'loot')}else if(g===-1&&t===c.ask){c.ask=null;DU.nr.presence({lw:null}).catch(()=>{});draw();toast('Your partner took this item first. Pick another')}}}
const opSelf=()=>DU.nr.peers().find(p=>p.sameTab)?.presence||{};
// кінець забігу: мій останній стан ще хвилину видно напарникові, бо він міг не додивитися бій
function coEnd(){const d=DU;d.end=true;DU=null;pzShow('');lkDrop();setTimeout(()=>d.nr.leave().catch(()=>{}),60000);G.R=G.pve||null;G.pve=null;R=G.R}
// напарник зник: сам на два столи не нападеш, забіг закінчено, здобуте лишається
function coGone(why,wn){if(!DU||DU.end)return;cancelAnimationFrame(raf);const b=(R?.bones||0)+5;G.bones+=b;endDuel(wn);B=null;sel=null;view='menu';draw();toast(`${why}. The run is over, +${b} bones`,1)}
