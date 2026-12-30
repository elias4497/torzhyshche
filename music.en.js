// ===== МУЗИКА МЕНЮ І ГОЛОС КОРОЛЯ МОГИЛ =====
// Пісня грає всюди, крім забігу й бою. Файли вантажаться лише тоді, коли потрібні
const MV='d3ddb3',mvN=()=>(G.mus??G.sound)?G.mv??5:0,musOn=()=>mvN()>0,MVOL=()=>1.9*(mvN()/10)**1.5; // десять поділок; п’ята — звичайна гучність
let muA,muG,muT=0,muOk=false;
function muWant(){return musOn()&&!document.hidden&&view!=='run'&&view!=='fight'&&!document.querySelector('#qs')}
function muGo(){if(!muWant()||!ac)return;try{if(!muA){muA=new Audio('music/menu.mp3?m='+MV);muA.loop=true;muA.preload='auto';muG=ac.createGain();muG.gain.value=0;ac.createMediaElementSource(muA).connect(muG).connect(ac.destination)}
  clearTimeout(muT);muT=0;const p=muA.paused;if(p)muA.play().then(()=>{muOk=true}).catch(()=>{});if(p||muG.to!==1){muG.to=1;muFade(MVOL(),1.6)}}catch{}}
function muFade(v,s){const t=ac.currentTime,g=muG.gain;g.cancelScheduledValues(t);g.setValueAtTime(g.value,t);g.linearRampToValueAtTime(v,t+s)}
function muStop(fast){if(!muA||muA.paused||muT)return;muG.to=0;if(fast)return muA.pause();muFade(0,1);muT=setTimeout(()=>{muT=0;if(!muWant())muA.pause()},1100)}
// браузер дозволяє звук лише після дотику
for(const e of['pointerup','click','keydown'])addEventListener(e,()=>setTimeout(()=>{if(ac?.state==='suspended')ac.resume().catch(()=>{});muGo()},0),true);
document.addEventListener('visibilitychange',()=>document.hidden?muStop(1):muGo());

// шкала гучності під ноткою: торкнись поділки або тисни − і +
function mvDraw(){const e=document.querySelector('#mvp');if(!e)return;const n=mvN();e.innerHTML=`<b>Music</b><button data-mv="${Math.max(0,n-1)}" aria-label="Quieter">−</button><span>${[...Array(10).keys()].map(i=>`<i data-mv="${i+1}" class="${i<n?'on':''}" style="height:${9+i*2.2}px"></i>`).join('')}</span><button data-mv="${Math.min(10,n+1)}" aria-label="Louder">+</button>`}
function mvOpen(){const e=document.querySelector('#mvp');if(e)return e.remove();app.insertAdjacentHTML('beforeend','<div id="mvp"></div>');mvDraw()}
function mvSet(n){G.mus=n>0;if(n)G.mv=n;save();if(!n)muStop();else if(muA&&!muA.paused&&!muT)muFade(MVOL(),.15);else muGo();mvDraw();document.querySelector('[data-a="mus"]')?.classList.toggle('off',!n)}
addEventListener('click',e=>{const b=e.target.closest?.('[data-mv]');if(b){e.stopPropagation();return mvSet(+b.dataset.mv)}if(!e.target.closest?.('#mvp,[data-a="mus"]'))document.querySelector('#mvp')?.remove()},true);

// король говорить: файл, напис, скільки секунд напис видно
const SAY={kneel:'Kneel, merchant.',dead:'You cannot kill the dead!',night:'The night is mine.',coffin:'One more coffin.',crown:'The crown… will find you.'},SAYB={};
let sayN=null,sayE=0,saySt={},sayQ=[];
const sayLoad=()=>{if(ac&&G.sound)for(const k in SAY)SAYB[k]??=fetch(`music/${k}.mp3?m=${MV}`).then(r=>r.ok?r.arrayBuffer():null).then(b=>b&&new Promise((y,n)=>ac.decodeAudioData(b,y,n))).catch(()=>{SAYB[k]=undefined;return null})};
function sayGo(k,cut){const now=Date.now();if(now<sayE&&!cut){sayQ=[k];return}if(cut){sayQ=[];try{sayN?.stop()}catch{}}
 sayE=now+3400;document.querySelector('#say')?.remove();app.insertAdjacentHTML('beforeend',`<div id="say" class="${B?.over?'fin':B?.co?'co':''}">${SAY[k]}</div>`);const el=document.querySelector('#say');setTimeout(()=>el.remove(),3400);
 if(G.sound&&ac){sayLoad();const at=now;SAYB[k]?.then(b=>{if(!b||Date.now()-at>1500)return;const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime,d=bus().gain;s.buffer=b;g.gain.value=1;s.connect(g).connect(ac.destination);s.start();sayN=s;
  d.cancelScheduledValues(t);d.setValueAtTime(d.value,t);d.linearRampToValueAtTime(.9,t+.15);d.setValueAtTime(.9,t+b.duration-.2);d.linearRampToValueAtTime(2.4,t+b.duration+.3)})}}
setInterval(()=>{if(muWant())muOk&&muGo();else muStop();
 if(view!=='fight'||!B||B.F?.id!=='f7'){saySt={};sayQ=[];if(view==='run'&&R&&(R.wins>=7||DU?.co&&DU.round>=COF))sayLoad();return}
 const K=B.P[B.P.length-1],s=saySt,once=(k,cut)=>{if(!s[k]){s[k]=1;sayGo(k,cut)}};
 if(B.over){if(!s.end){s.end=1;sayGo(B.over==='win'?'crown':'coffin',1)}return}
 if(!s.on){s.on=1;if(B.tick<60)sayGo('kneel',1);s.kneel=1;return}
 if(K.hp<K.max/2)once('dead');if(B.tick/TPS>=CFG.dark)once('night');
 if(sayQ.length&&Date.now()>=sayE)sayGo(sayQ.shift())},150);
