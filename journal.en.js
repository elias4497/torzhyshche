// ===== ЖУРНАЛ ДУЕЛЕЙ: кожен бій із гравцем записується сам. Запису досить, щоб повторити бій крок у крок =====
// Нічого особистого: лише столи, герої, натиски й випадковий номер пристрою
const won=()=>B.co?B.over==='win':(B.over==='win')===(B.me===0);
const tally=(S,ev)=>{if(S.co)return coTally(S,ev);const D=S.dt||={psn:[{},{}],brn:[{},{}],bld:[{},{}]},seen={};for(const e of ev){const s=e.src,own=s&&!s[2]&&S.sm[s[0]]?.[s[1]]!=null;
 if(e.k==='addp'||e.k==='addb'||e.k==='addx'){const d=D[{addp:'psn',addb:'brn',addx:'bld'}[e.k]][e.p],k=own&&s[0]!==e.p?s[1]:'h';d[k]=(d[k]||0)+e.v}
 else if((e.k==='psn'||e.k==='brn'||e.k==='bld')&&!s){const z=e.k+e.p;if(seen[z])continue;seen[z]=1;const d=D[e.k][e.p],a=Object.values(d).reduce((x,y)=>x+y,0);if(a)for(const k in d)if(k!=='h')S.sm[1-e.p][k]+=e.v*d[k]/a}
 else if(own&&/^(dmg|heal|sh)$/.test(e.k))S.sm[s[0]][s[1]]+=e.v}};
const JT='torzhyshche/log',JMAX=40,jBuild=()=>document.querySelector('script[src*="engine."]')?.src.split('v=')[1]||'';
const jLoad=()=>{try{return JSON.parse(localStorage.getItem('torglog'))||[]}catch{return[]}},jSave=l=>{try{localStorage.setItem('torglog',JSON.stringify(l))}catch{}};
const jTwo=(a,b)=>B.me?[b,a]:[a,b];
// запис: n та i — імена й номери гравців; d — номер дуелі (однаковий в обох), r — раунд, s — столи [перший, другий], sd — випадковість, a — натиски [крок, хто, чия річ (−1 здібність), яка], x — підсумок
// ----- ім'я гравця: питаємо раз перед першою дуеллю, бачать суперник і журнал. Вікно поза сценою: воно не повертається разом із грою, тож зручне з клавіатурою -----
const nick=s=>typeof s==='string'?s.replace(/[^\p{L}\p{N}'’ _.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14).trim():'',isPid=s=>typeof s==='string'&&/^[a-z0-9]{1,12}$/.test(s)?s:null;
const meNet=()=>({n:nick(G.nick)||null,i:G.pid,lk:cosNet()});
// одне вікно для імені й коду. Клавіатура відкривається над ним, поле завжди вгорі екрана
function askBox(o){document.querySelector('#nm')?.remove();document.body.insertAdjacentHTML('beforeend',`<form id="nm"><div><h2>${o.h}</h2><p>${o.p}</p><input id="nmi" maxlength="${o.max}" placeholder="${o.ph}" autocomplete="off" autocorrect="off" spellcheck="false" ${o.at||''} aria-label="${o.ph}"><p id="nme"></p><div><button type="button" class="btn">Cancel</button><button type="submit" class="btn go">${o.go}</button></div></div></form>`);
 const f=document.querySelector('#nm'),i=f.querySelector('input');i.value=o.v||'';for(const e of['click','pointerdown','keydown'])f.addEventListener(e,x=>x.stopPropagation());f.querySelector('[type=button]').onclick=()=>f.remove();
 f.onsubmit=e=>{e.preventDefault();const v=o.ck(i.value);if(!v){f.querySelector('#nme').textContent=o.er;return}i.blur();f.remove();o.ok(v)};i.focus()}
const askName=ok=>askBox({h:'What is your name?',p:'Your opponents and the duel log will see this name. A nickname is fine, better leave out your surname.',ph:'Name',max:14,go:'Done',at:'enterkeyhint="done"',v:nick(G.nick),er:'At least two letters, please',ck:s=>nick(s).length>1&&nick(s),ok:v=>{G.nick=v;save();Z.put();ok()}});
const askCode=()=>askBox({h:'Room code',p:'The five characters your friend sent you.',ph:'Code',max:12,go:'Join',at:'class="cde" autocapitalize="characters" enterkeyhint="go" inputmode="text"',er:'The code has 5 characters. Check that you typed them all',ck:s=>lkClean(s),ok:v=>lkOpen(v,false)});
// хто навпроти: запам'ятовуємо, бо зв'язок може на мить зникнути
const opWho=()=>{if(!DU||DU.local||DU.code)return'';const p=DU.nr.peers().find(p=>p.peer===DU.op)?.presence;if(p){DU.on=nick(p.n)||DU.on||'';DU.oi=isPid(p.i)||DU.oi||null;DU.oc=cosIn(p.lk)||DU.oc||null}return DU.on||(DU.co?'Partner':'')};
function jRec(){return{v:VER,b:jBuild(),d:hstr(DU.name).toString(36),r:DU.round,at:Date.now(),me:B.me,pid:G.pid,n:jTwo(nick(G.nick),opWho()),i:jTwo(G.pid,DU.oi||null),sc:B.me?[DU.his,DU.my]:[DU.my,DU.his],s:B.me?[DU.hs.s,DU.snap]:[DU.snap,DU.hs.s],sd:B.seed,a:B.log||[],x:[B.over==='win'?0:1,B.tick,Math.round(B.P[0].hp),Math.round(B.P[1].hp)]}}
function jAdd(){try{if(!DU||!B.net||DU.local||DU.code||DU.co)return;const q=jRec(),l=jLoad();l.push({k:`${q.d}-${q.r}-${q.me}`,n:0,s:JSON.stringify(q)});jSave(l.slice(-JMAX));jPut(q);setTimeout(jSend,1500)}catch(e){console.error(e)}}
// надсилаємо, доки свій же запис не повернеться від сервера. Раз на добу поновлюємо всі, бо сервери можуть їх забути
let jOn=null;function jSend(){if(jOn||self.claude?.use||!G?.pid)return;let day=0;try{day=+localStorage.getItem('torglogd')||0}catch{}const old=Date.now()-day>864e5,l=jLoad(),out=l.filter(q=>old||!q.n);if(!out.length)return;
 const T=`${JT}/${G.pid}`,seen={},C=BROKERS.map((u,i)=>{let c;const done={};c=mqtt(u,T,(t,s)=>{if(s)(seen[t.split('/').pop()]||=new Set).add(i)},()=>{if(c?.up())for(const q of out)if(!done[q.k]){done[q.k]=1;c.pub(`${T}/${q.k}`,q.s)}});return c});
 jOn=setTimeout(()=>{C.forEach(c=>c.end());jOn=null;const m=jLoad();for(const q of m)if(seen[q.k])q.n=seen[q.k].size;jSave(m);if(old&&m.some(q=>seen[q.k]))try{localStorage.setItem('torglogd',Date.now())}catch{}},12000)}
// ----- архів: усі раунди лишаються в телефоні в окремому великому сховищі. «r» — повні записи, «z» — короткі рядки зі столами. Прогрес гри лежить не тут -----
const JFULL=60000,JZSEND=3000,JZN=50;let jdb=null;
const jDB=()=>jdb||=new Promise((ok,no)=>{const r=indexedDB.open('torgj',1);r.onupgradeneeded=()=>{const d=r.result;d.createObjectStore('r',{keyPath:'k'}).createIndex('at','at');d.createObjectStore('z',{keyPath:'n',autoIncrement:true}).createIndex('k','k',{unique:true})};r.onsuccess=()=>{r.result.onclose=()=>jdb=null;ok(r.result)};r.onerror=()=>{jdb=null;no(r.error)}});
const jReq=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}),jEnd=t=>new Promise((ok,no)=>{t.oncomplete=()=>ok();t.onerror=t.onabort=()=>no(t.error)});
const jKey=q=>`${q.d}-${q.r}`;
function jShort(q){const S=z=>[z.hero,z.hp,(z.rel||[]).join('.'),z.t.map(x=>x.id+'-'+x.t).join('.')].join(',');return[q.d,q.r,Math.round(q.at/1000),q.v,q.i.map(x=>x||'').join(','),q.n.map(x=>x||'').join(','),S(q.s[0]),S(q.s[1]),q.x.join(',')].join('|')}
// рядок може прийти з відкритої мережі, тому перевіряємо кожне поле
function jLong(l){const f=String(l).split('|');if(f.length!==9||!/^[a-z0-9]{1,9}$/.test(f[0]))return null;const n=v=>/^-?\d{1,12}$/.test(v)?+v:NaN,S=z=>{const[h,hp,r,t]=z.split(','),T=(t||'').split('.').map(x=>{const[id,k]=x.split('-');return{id,t:+k}});return HEROES.some(o=>o.id===h)&&T.length<11&&T.every(x=>Object.hasOwn(ITEMS,x.id)&&x.t>0&&x.t<5)?{hero:h,hp:n(hp),rel:r?r.split('.').map(Number):[],t:T}:null},s=[S(f[6]),S(f[7])],x=f[8].split(',').map(n),i=f[4].split(',').map(isPid),q={d:f[0],r:n(f[1]),at:n(f[2])*1000,v:n(f[3]),i,n:f[5].split(',').map(nick),s,x};
 return s[0]&&s[1]&&x.length===4&&(x[0]===0||x[0]===1)&&i.length===2&&q.n.length===2&&[q.r,q.at,q.v,...x].every(Number.isFinite)?q:null}
async function jTrim(d,max){const t=d.transaction('r','readwrite'),c=await jReq(t.objectStore('r').count());if(c<=max)return;let n=c-max+500;await new Promise(ok=>{t.objectStore('r').index('at').openCursor().onsuccess=e=>{const k=e.target.result;if(!k||!n--)return ok();k.delete();k.continue()}})}
async function jPut(q){try{const d=await jDB(),k=jKey(q),b=TE.encode(JSON.stringify(q)),go=async()=>{const t=d.transaction(['r','z'],'readwrite'),e=jEnd(t);t.objectStore('r').put({k,at:q.at,b});const z=t.objectStore('z');z.index('k').getKey(k).onsuccess=ev=>{if(ev.target.result===undefined)z.add({k,z:jShort(q)})};await e};
 try{await go()}catch(e){if(e?.name!=='QuotaExceededError')throw e;const c=await jReq(d.transaction('r').objectStore('r').count());await jTrim(d,Math.max(0,c*.8|0));await go()}}catch(e){console.warn('log',e)}}
const jFull=async(n=300)=>{const d=await jDB(),o=[];await new Promise(ok=>{d.transaction('r').objectStore('r').index('at').openCursor(null,'prev').onsuccess=e=>{const c=e.target.result;if(!c||o.length>=n)return ok();o.push(TD.decode(c.value.b));c.continue()}});return o};
const jLines=async()=>jReq((await jDB()).transaction('z').objectStore('z').getAll());
// під час запуску: старі 40 записів — в архів, зайве — геть, короткі рядки — на сервери, але тільки ті, яких там бракує
async function jBoot(){try{for(const l of jLoad()){try{await jPut(JSON.parse(l.s))}catch{}}await jTrim(await jDB(),JFULL);if(!/firefox/i.test(navigator.userAgent))navigator.storage?.persist?.().catch(()=>{});await jSendZ()}catch(e){console.warn('log',e)}}
async function jSendZ(){if(self.claude?.use||!G?.pid)return;const L=await jLines(),last=L.at(-1)?.n;if(!last)return;let st=[0,0];try{st=JSON.parse(localStorage.getItem('torgz'))||st}catch{}if(st[0]===last&&Date.now()-st[1]<864e5)return;
 const C={};for(const l of L)if(l.n>last-JZSEND)(C['z'+((l.n-1)/JZN|0)]||=[]).push(l.z);const T=`${JT}/${G.pid}`,ok=new Set;await new Promise(done=>{const cs=BROKERS.map(u=>{const has={};let c,on=0;c=mqtt(u,T,(t,s)=>{const k=t.split('/').pop();has[k]=s;if(C[k]&&'!'+C[k].join('\n')===s)ok.add(k)},()=>{if(!c?.up()||on)return;on=1;setTimeout(()=>{for(const k in C){const m='!'+C[k].join('\n');if(has[k]!==m)c.pub(`${T}/${k}`,m)}},5000)});return c});setTimeout(()=>{cs.forEach(c=>c.end());done()},14000)});
 if(Object.keys(C).every(k=>ok.has(k)))try{localStorage.setItem('torgz',JSON.stringify([last,Date.now()]))}catch{}}
// ----- повтор: той самий бій із запису. mods — зміни правил, напр. «cage.fx.dmg=5; h1.hp=150» -----
function jMods(t){const o=[];for(const p of String(t||'').split(/[;\n]/).map(x=>x.trim()).filter(Boolean)){const m=p.match(/^(\w+)\.([\w.]+)\s*=\s*(-?[\d.]+)$/);if(!m)throw Error('Cannot parse “'+p+'»');const h=HERO(m[1]);if(h&&m[2]!=='hp'||!h&&!Object.hasOwn(ITEMS,m[1]))throw Error('Not found “'+m[1]+'.'+m[2]+'»');o.push({h,id:m[1],p:m[2].split('.'),v:+m[3]})}return o}
function jPlay(q,mods=[]){const back=[],hp={};try{for(const m of mods){if(m.h){hp[m.id]=m.v-m.h.hp;continue}let x=ITEMS[m.id];for(const k of m.p.slice(0,-1))x=x[k];const k=m.p.at(-1);if(typeof x?.[k]!=='number')throw Error('Not found “'+m.id+'.'+m.p.join('.')+'»');back.push([x,k,x[k]]);x[k]=m.v}
 const[a,b]=q.s.map(z=>unsnap(JSON.parse(JSON.stringify(z))));if(!a||!b)return null;for(const z of[a,b])z.hp+=hp[z.hero]||0;
 const S=battle(duelSide(a,b.fp,b.fb),duelSide(b,a.fp,a.fb),q.sd);S.sm=S.P.map(T=>T.it.map(()=>0));let i=0,g=0;while(!S.over&&g++<6000){for(;i<q.a.length&&q.a[i][0]<=S.tick;i++){const[,by,s,n]=q.a[i];act(S,by?1:0,s===-1?{h:1}:{s:s?1:0,i:nm(n,0,9)|0})}step(S);tally(S,S.ev)}
 return S}finally{for(const[x,k,v]of back)x[k]=v}}
const jSame=(q,S)=>!!S&&(S.over==='win'?0:1)===q.x[0]&&S.tick===q.x[1]&&Math.round(S.P[0].hp)===q.x[2]&&Math.round(S.P[1].hp)===q.x[3];
