// ===== МУЗИКА МЕНЮ І ГОЛОС КОРОЛЯ МОГИЛ =====
// Пісня грає всюди, крім забігу й бою. Файли вантажаться лише тоді, коли потрібні
// Грає так само, як удари: окремий програвач на телефоні не слухався гучності
const MV='d3ddb3',mvN=()=>(G.mus??G.sound)?G.mvl??50:0,musOn=()=>mvN()>0,MVOL=()=>1.9*(mvN()/100)**2.5;
let muB,muS=null,muG,muAt=0,muPos=0,muT=0;
function muWant(){return musOn()&&!document.hidden&&view!=='run'&&view!=='fight'&&!document.querySelector('#qs')}
// менша частота, щоб пісня займала менше пам'яті
const muLoad=()=>muB??=fetch('music/menu.mp3?m='+MV).then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>{let c=ac;try{c=new(window.OfflineAudioContext||webkitOfflineAudioContext)(2,1,32000)}catch{}return new Promise((y,n)=>c.decodeAudioData(b,y,n))}).then(b=>muB=b).catch(()=>{setTimeout(()=>muB=undefined,15000);return null});
const muFade=(v,s)=>{const t=ac.currentTime,g=muG.gain;g.cancelScheduledValues(t);g.setTargetAtTime(v,t,s/4)};
function muGo(){if(!ac||ac.state!=='running'||!muWant())return;if(muT){clearTimeout(muT);muT=0;muFade(MVOL(),1.6)}if(muS)return;const b=muLoad();if(!b||b.then)return;
 if(!muG){muG=ac.createGain();muG.gain.value=0;muG.connect(ac.destination)}
 const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.connect(muG);s.start(0,muPos);muAt=ac.currentTime-muPos;muS=s;muFade(MVOL(),1.6)}
function muEnd(){clearTimeout(muT);muT=0;if(!muS)return;muPos=(ac.currentTime-muAt)%muS.buffer.duration;try{muS.stop()}catch{}muS.disconnect();muS=null;muG.gain.cancelScheduledValues(0);muG.gain.value=0}
function muStop(fast){if(!muS)return;if(fast)return muEnd();if(muT)return;muFade(0,1);muT=setTimeout(()=>{muT=0;if(!muWant())muEnd()},1100)}
// браузер дозволяє звук лише після дотику
for(const e of['pointerup','click','keydown'])addEventListener(e,()=>setTimeout(()=>{if(ac?.state==='suspended')ac.resume().catch(()=>{});muGo()},0),true);
document.addEventListener('visibilitychange',()=>document.hidden?muStop(1):muGo());

// повзунки гучності: відкриваються ноткою або динаміком, тягнуться пальцем
const mvV=k=>k==='m'?mvN():svN();
function mvDraw(){for(const k of'ms'){const e=document.querySelector(`#mvp [data-mv="${k}"]`),n=mvV(k);if(!e)return;e.style.setProperty('--v',n/100);e.nextElementSibling.textContent=n}}
function mvOpen(){const e=document.querySelector('#mvp');if(e)return e.remove();const row=(k,t)=>`<div><b>${t}</b><span class="sl" data-mv="${k}" role="slider" aria-label="${t}"><i></i><u></u></span><em></em></div>`;app.insertAdjacentHTML('beforeend',`<div id="mvp">${row('m','Music')}${row('s','Hits & voice')}</div>`);mvDraw()}
function mvSet(k,n){if(k==='s'){G.mus??=G.sound;G.sound=n>0;if(n)G.sv=n;if(ac){bus();mst.out.gain.value=.62*svK()}document.querySelectorAll('[data-a="snd"]').forEach(b=>b.innerHTML=IC.s(G.sound))}
 else{G.mus=n>0;if(n)G.mvl=n;if(!n)muStop();else if(muS&&!muT)muFade(MVOL(),.12);else muGo();document.querySelector('[data-a="mus"]')?.classList.toggle('off',!n)}mvDraw()}
// коли гра повернута боком, повзунок на екрані стоїть вертикально
let mvK=null;const mvAt=e=>{const r=mvK.getBoundingClientRect(),v=r.height>r.width?(e.clientY-r.top-14)/(r.height-28):(e.clientX-r.left-14)/(r.width-28);mvSet(mvK.dataset.mv,Math.round(Math.max(0,Math.min(1,v))*100))};
addEventListener('pointerdown',e=>{const b=e.target.closest?.('[data-mv]');if(b){e.stopPropagation();e.preventDefault();mvK=b;try{b.setPointerCapture(e.pointerId)}catch{}mvAt(e)}else if(!e.target.closest?.('#mvp,[data-a="mus"],[data-a="snd"]'))document.querySelector('#mvp')?.remove()},true);
addEventListener('pointermove',e=>{if(mvK){e.stopPropagation();mvAt(e)}},true);
for(const t of['pointerup','pointercancel'])addEventListener(t,e=>{if(!mvK)return;e.stopPropagation();const k=mvK.dataset.mv;mvK=null;save();if(k==='s')Z.hit('sword',0)},true);

// король говорить: файл, напис, скільки секунд напис видно
const SAY={kneel:'Kneel, merchant.',dead:'You cannot kill the dead!',night:'The night is mine.',coffin:'One more coffin.',crown:'The crown… will find you.'},SAYB={};
let sayN=null,sayE=0,saySt={},sayQ=[];
const sayLoad=()=>{if(ac&&G.sound)for(const k in SAY)SAYB[k]??=fetch(`music/${k}.mp3?m=${MV}`).then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&new Promise((y,n)=>ac.decodeAudioData(b,y,n))).catch(()=>{SAYB[k]=undefined;return null})};
function sayGo(k,cut){const now=Date.now();if(now<sayE&&!cut){sayQ=[k];return}if(cut){sayQ=[];try{sayN?.stop()}catch{}}
 sayE=now+3400;document.querySelector('#say')?.remove();app.insertAdjacentHTML('beforeend',`<div id="say" class="${B?.over?'fin':B?.co?'co':''}">${SAY[k]}</div>`);const el=document.querySelector('#say');setTimeout(()=>el.remove(),3400);
 if(G.sound&&ac){sayLoad();const at=now;SAYB[k]?.then(b=>{if(!b||Date.now()-at>1500)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,d=bus().gain;s.buffer=b;const lm=ac.createDynamicsCompressor();lm.threshold.value=-3;lm.ratio.value=20;lm.attack.value=.002;lm.knee.value=0;g.gain.value=svK();s.connect(g).connect(lm).connect(ac.destination);s.start();sayN=s;
  d.cancelScheduledValues(t);d.setValueAtTime(d.value,t);d.linearRampToValueAtTime(.9,t+.15);d.setValueAtTime(.9,t+b.duration-.2);d.linearRampToValueAtTime(2.4,t+b.duration+.3)})}}
setInterval(()=>{if(muWant())muGo();else muStop();
 if(view!=='fight'||!B||B.F?.id!=='f7'){saySt={};sayQ=[];if(view==='run'&&R&&(R.wins>=7||DU?.co&&DU.round>=COF))sayLoad();return}
 const K=B.P[B.P.length-1],s=saySt,once=(k,cut)=>{if(!s[k]){s[k]=1;sayGo(k,cut)}};
 if(B.over){if(!s.end){s.end=1;sayGo(B.over==='win'?'crown':'coffin',1)}return}
 if(!s.on){s.on=1;if(B.tick<60)sayGo('kneel',1);s.kneel=1;return}
 if(K.hp<K.max/2)once('dead');if(B.tick/TPS>=CFG.dark)once('night');
 if(sayQ.length&&Date.now()>=sayE)sayGo(sayQ.shift())},150);
