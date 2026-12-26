// ===== КІМНАТА ЗА ПОСИЛАННЯМ: жива дуель поза Claude. Стан кожного гравця йде через кілька відкритих брокерів MQTT одразу =====
// Нічого особистого не передаємо: лише стіл, герой і натиски в бою
const BROKERS=self.TORG_BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
const inClaude=()=>!!self.claude?.use,TE=new TextEncoder,TD=new TextDecoder;
function mqtt(url,topic,onMsg,onState){let ws=null,buf=new Uint8Array,dead=false,up=false,ping=0,wait=800,seen=0;
 const str=s=>{const b=TE.encode(s);return[b.length>>8,b.length&255,...b]},pkt=(h,body)=>{const l=[];let n=body.length;do{let d=n%128;n=n/128|0;if(n)d|=128;l.push(d)}while(n);const o=new Uint8Array(1+l.length+body.length);o[0]=h;o.set(l,1);o.set(body,1+l.length);return o},send=b=>{if(ws?.readyState===1)ws.send(b)},set=v=>{if(up!==v){up=v;onState()}};
 function open(){if(dead)return;clearInterval(ping);buf=new Uint8Array;let w;try{w=ws=new WebSocket(url,'mqtt')}catch{return}w.binaryType='arraybuffer';const late=setTimeout(()=>{if(!up&&w===ws)w.close()},9000);
  w.onopen=()=>send(pkt(0x10,[...str('MQTT'),4,2,0,30,...str('torg'+Math.random().toString(36).slice(2,12))]));
  w.onmessage=e=>{seen=Date.now();const a=new Uint8Array(e.data),c=new Uint8Array(buf.length+a.length);c.set(buf);c.set(a,buf.length);buf=c;for(;;){if(buf.length<2)return;let n=0,m=1,i=1,d;do{if(i>=buf.length)return;d=buf[i++];n+=(d&127)*m;m*=128}while(d&128);if(buf.length<i+n)return;const h=buf[0],b=buf.slice(i,i+n);buf=buf.slice(i+n);
   if(h>>4===2){if(b[1]!==0)return w.close();send(pkt(0x82,[0,1,...str(topic+'/+'),0]));wait=800;clearInterval(ping);ping=setInterval(()=>{if(Date.now()-seen>40000)return w.close();send(new Uint8Array([0xc0,0]))},12000)}
   else if(h>>4===9){clearTimeout(late);set(true)}
   else if(h>>4===3){const t=b[0]<<8|b[1],q=(h>>1)&3;try{onMsg(TD.decode(b.slice(2,2+t)),TD.decode(b.slice(2+t+(q?2:0))))}catch{}}}};
  w.onclose=()=>{clearTimeout(late);if(w!==ws)return;clearInterval(ping);set(false);if(!dead)setTimeout(open,wait),wait=Math.min(8000,wait*1.7)};w.onerror=()=>{try{w.close()}catch{}}}
 open();return{pub:(t,s)=>{if(up)send(pkt(0x31,[...str(t),...TE.encode(s)]))},up:()=>up,kick:()=>{if(!dead&&(!up||Date.now()-seen>15000)){wait=800;const o=ws;ws=null;try{o?.close()}catch{}set(false);open()}},end:()=>{dead=true;clearInterval(ping);try{ws?.close()}catch{}}}}
// та сама форма, що й кімната Claude: presence, peers, onPeers, leave
function linkRoom(code,id){const me=id||Math.random().toString(36).slice(2,10),topic=`torzhyshche/v${VER}/${code}`,P=new Map,fs=[];let mine={},n=Date.now(),off=false,last=0;
 const fire=()=>{if(!off)fs.forEach(f=>{try{f()}catch(e){console.error(e)}})},put=()=>{if(off)return;last=Date.now();const s=JSON.stringify({p:me,n:++n,s:mine});B3.forEach(b=>b.pub(`${topic}/${me}`,s))},
 got=(t,s)=>{if(!s)return;const m=JSON.parse(s),id=String(m.p);if(id===me||!t.endsWith('/'+id)||!/^[a-z0-9]{4,12}$/.test(id)||typeof m.s!=='object'||!m.s||!Number.isFinite(m.n))return;const o=P.get(id);if(o&&m.n<=o.n)return;P.set(id,{n:m.n,s:m.s,first:o?o.first:Date.now(),at:Date.now(),live:(o?o.live:0)+1});fire()},
 B3=BROKERS.map(u=>mqtt(u,topic,got,()=>{put();fire()})),beat=setInterval(()=>{if(Date.now()-last>1800)put();fire()},1000),wake=()=>{if(!document.hidden){B3.forEach(b=>b.kick());put()}};document.addEventListener('visibilitychange',wake);addEventListener('online',wake);addEventListener('pageshow',wake);
 return{code,me,presence:async p=>{mine={...mine};for(const k in p)p[k]===null?delete mine[k]:mine[k]=p[k];put()},
  // live>1: бачили не лише залишок із минулого разу, а й свіжий пульс
  peers:()=>[{peer:me,presence:mine,kind:'viewer',sameTab:true},...[...P].filter(([,o])=>o.live>1&&Date.now()-o.at<9000).map(([p,o])=>({peer:p,presence:o.s,kind:'viewer',sameTab:false,updatedAt:o.at,first:o.first}))],
  onPeers:f=>{fs.push(f);return()=>fs.splice(fs.indexOf(f),1)},up:()=>B3.filter(b=>b.up()).length,
  leave:async()=>{put();B3.forEach(b=>b.pub(`${topic}/${me}`,''));off=true;clearInterval(beat);document.removeEventListener('visibilitychange',wake);setTimeout(()=>B3.forEach(b=>b.end()),400)}}}
let lkWant='',LK=null;           // кімната, де чекаємо друга: {room,code,host}
const lkCode=()=>{const a='ABCDEFGHJKMNPQRSTUVWXYZ23456789',r=crypto.getRandomValues(new Uint32Array(5));return[...r].map(x=>a[x%a.length]).join('')},lkClean=s=>String(s||'').toUpperCase().match(/[A-HJKMNP-Z2-9]{5}(?![A-Z0-9])/)?.[0]||'';
const lkURL=()=>location.protocol.startsWith('http')?location.href.split('#')[0]+'#'+LK.code:'';
function lkOpen(code,host){lkClose();LK={room:linkRoom(code),code,host};try{sessionStorage.setItem('torgk',(host?'h':'g')+code)}catch{}try{history.replaceState(null,'','#'+code)}catch{}LK.room.presence({v:VER,h:G.hero,c:host?1:0});LK.room.onPeers(lkTick);view='duel';draw()}
function lkClose(keep){if(!LK)return;const r=LK.room;LK=null;try{sessionStorage.removeItem('torgk');history.replaceState(null,'',location.href.split('#')[0])}catch{}if(!keep)r.leave()}
function lkTick(){if(!LK)return;const L=LK.room.peers().filter(p=>!p.sameTab),me=LK.room.me;let op=null;
 if(LK.host){const c=L.filter(p=>!p.presence.c&&p.presence.v===VER).sort((a,b)=>a.first-b.first);if(LK.go&&!c.some(p=>p.peer===LK.go))LK.go=null;if(!LK.go&&c.length){LK.go=c[0].peer;LK.room.presence({go:LK.go})}op=c.find(p=>p.peer===LK.go&&p.presence.ok===me)}
 else{const h=L.find(p=>p.presence.c&&p.presence.v===VER);if(h&&h.presence.go===me){if(!LK.ok){LK.ok=1;LK.room.presence({ok:h.peer})}op=h.presence.st===me?h:null}LK.busy=!!h?.presence.go&&h.presence.go!==me}
 const st=LK.room.up()+'|'+L.length+'|'+LK.busy;if(op)return lkStart(op);if(st!==LK.st){LK.st=st;if(view==='duel')draw()}}
function lkStart(op){const r=LK.room,code=LK.code,me=r.me;if(LK.host)r.presence({st:op.peer});lkClose(true);DU={nr:r,me,op:op.peer,host:me<op.peer,name:'k'+code+[me,op.peer].sort().join(''),round:1,my:0,his:0,seen:Date.now(),last:null,ready:0,far:60000,link:code};r.onPeers(()=>duTick());r.presence({r:0,h:G.hero});
 G.pve=G.R?.mode==='duel'?null:G.R;G.R=newR('duel');R=G.R;R.wins=1;R.gold+=6;R.dl=Date.now()+DTIME;view='run';Z.bell();sel=null;draw();const h=HERO(op.presence.h);toast(`Друг у грі${h?': '+h.n:''}! До трьох перемог`,1)}
async function lkShare(){const u=lkURL(),t=`Граймо в «Прокляте торжище»! Код кімнати: ${LK.code}`;if(navigator.share){try{return await navigator.share(u?{text:t,url:u}:{text:t})}catch(e){if(e?.name==='AbortError')return}}copyT(u?t+'\n'+u:t,r=>toast(r?'Скопійовано. Надішли другові':'Продиктуй другові код '+LK.code,1))}
// дуель живе й після перезапуску сторінки: айфон закриває фонові вкладки сам
const DKEEP=['me','op','host','name','round','my','his','ready','snap','hs','in','hz','lb','link','far'];
function lkKeep(){if(!DU?.link||DU.end||R?.mode!=='duel')return;const d={};for(const k of DKEEP)d[k]=DU[k];try{sessionStorage.setItem('torgd',JSON.stringify({at:Date.now(),v:VER,d,R}))}catch{}}
function lkDrop(){try{sessionStorage.removeItem('torgd')}catch{}}
function lkResume(){let q;try{q=JSON.parse(sessionStorage.getItem('torgd'))}catch{}lkDrop();if(!q||q.v!==VER||Date.now()-q.at>55000)return false;const r=linkRoom(q.d.link,q.d.me),d=q.d;DU={...d,nr:r,seen:Date.now(),last:null};if(d.ready===d.round&&d.hs?.r===d.round)DU.res=d.in||[];
 G.pve=G.R?.mode==='duel'?null:G.R;G.R=R=q.R;R.wins=nm(R.wins,1,7);r.onPeers(()=>duTick());r.presence(d.ready===d.round?{r:d.round,s:d.snap,h:R.hero,b:d.lb?.r===d.round?d.lb:null,pb:d.lb||null}:{r:d.ready,s:d.snap||null,h:R.hero,b:d.lb||null,pb:d.lb||null});view='run';sel=null;draw();toast('Дуель продовжується',1);return true}
function lkBoot(){if(inClaude())return;if(lkResume())return;let s='';try{s=sessionStorage.getItem('torgk')||''}catch{}const c=lkClean(location.hash.slice(1));if(!c)return;if(s.slice(1)===c)return lkOpen(c,s[0]==='h');lkWant=c;hfor='link';view='heroes';draw()}
addEventListener('hashchange',()=>{if(!inClaude()&&!DU&&!LK)lkBoot()});
function vLink(){if(LK){const L=LK.room.peers().filter(p=>!p.sameTab),up=LK.room.up(),old=L.some(p=>p.presence.v!==VER);return`<p class="lkc">${LK.code}</p><p style="font-size:17px">${!up?'З’єднуюся…':LK.busy?'У цій кімнаті вже грають двоє. Попроси створити нову.':L.length?'Друг тут, починаємо…':LK.host?'Чекаю на друга. Можеш піти в месенджер і повернутися.':'Чекаю на господаря кімнати. Він має тримати гру відкритою.'}${old?' У когось стара версія: оновіть сторінку.':''}</p>${LK.host?'<button class="btn go" data-a="lkshare">Надіслати другові</button>':''}<button class="btn" data-a="lkout">Вийти з кімнати</button>`}
 return`<p style="font-size:17px">Жива дуель до трьох перемог. Створи кімнату й надішли другові посилання або код.</p><button class="btn go" data-a="lknew">Створити кімнату</button><div class="row lkj"><input id="lkin" maxlength="5" placeholder="Код" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="Код кімнати"><button class="btn" data-a="lkjoin">Увійти за кодом</button></div><p style="color:var(--dim)">Перемог: ${G.dw}</p>`}
