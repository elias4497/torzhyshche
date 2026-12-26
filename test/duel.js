// Симулятор дуелей «Прокляте торжище». Без браузера, без npm.
//   node test/duel.js                       усі герої проти всіх, 60 секунд
//   node test/duel.js --sec 120             довше = точніше
//   node test/duel.js --a h0 --b h1         лише ця пара
//   node test/duel.js --a h0:trap,whet,...  своя колода героя A, рівно 12 карт (щонайменше 5 класових)
//   node test/duel.js --smart               гравці прораховують бій перед кожною здібністю й душею (повільніше)
//   node test/duel.js --cards               id усіх карт і героїв
// Обидва боти ходять крамницями за правилами гри, потім б'ються до трьох перемог.
const fs=require('fs'),path=require('path'),arg=n=>{const i=process.argv.indexOf('--'+n);return i<0?null:process.argv[i+1]||true};
const src=f=>fs.readFileSync(path.join(__dirname,'..',f+'.js'),'utf8');
new Function('arg',src('cards')+'\n'+src('engine')+'\n'+src('combos')+`
let DU=null,LB=null;const BEST=3;`+src('claude')+`
;(()=>{
if(arg('cards')){for(const h of HEROES)console.log(h.id,h.n+':',CLASS[h.id].map(k=>k+' '+ITEMS[k].n).join(', '));console.log('спільні:',COMMON.map(k=>k+' '+ITEMS[k].n).join(', '));return}
const side=s=>{if(!s||s===true)return null;const[h,d]=s.split(':'),l=d?d.split(',').map(x=>x.trim()):null;if(!HEROES.some(x=>x.id===h))throw Error('Немає героя '+h);if(l){const bad=l.filter(k=>!poolOf(h).includes(k));if(bad.length)throw Error('Не для цього героя: '+bad);if(new Set(l).size!==12||l.filter(k=>CLS[k]).length<5)throw Error('Потрібно 12 різних карт, із них 5+ класових')}return{h,d:l||CLD[h].d}};
const A=side(arg('a')),B=side(arg('b')),sec=+arg('sec')||60,end=Date.now()+sec*1000,all=HEROES.map(h=>({h:h.id,d:CLD[h.id].d})),pairs=[];
for(const a of A?[A]:all)for(const b of B?[B]:all)if(A||B||a.h<b.h)if(a.h!==b.h||A&&B)pairs.push([a,b]);
const mkb=q=>{G={own:{},hero:q.h,deck:q.d,R:null};const b=newR('duel');b.wins=1;b.gold+=6;return b},fr=q=>{const S=clAs(q,()=>unsnap(JSON.parse(JSON.stringify(snap(q,q.wins)))));S.t.forEach(z=>z.m=1);return S};
const M={},F={n:0,t:0,fast:0,burst:0},rd={},it={},cb={},add=(o,k,w)=>{const x=o[k]=o[k]||[0,0];x[0]+=w;x[1]++},top={};
// сильний гравець: пробує кожну можливу дію на копії бою й лишає ту, після якої становище найкраще
const val=(S,p)=>{const m=S.P[p],o=S.P[1-p];return S.over?((S.over==='win')===(p===0)?5:-5):m.hp/m.max-o.hp/o.max+(m.sh-o.sh)/(m.max+o.max)*.6-(m.psn*5/m.max-o.psn*5/o.max)};
const look=(S,p,a)=>{const C=structuredClone(S);if(a&&!act(C,p,a))return-99;for(let i=0;i<80&&!C.over;i++)step(C);return val(C,p)};
const smart=(S,p)=>{const T=S.P[p],h=!T.used&&S.tick%20===p*3+7,s=T.souls>=1&&S.tick%20===p*3+12;if(!h&&!s)return;const b=look(S,p,null);if(h){if(look(S,p,{h:1})>b+(S.tick<240?.06:.01))act(S,p,{h:1});return}
 let m=T.souls>=T.maxS?0:.01,q=null;for(const o of[0,1])S.P[o].it.forEach((u,i)=>{const a={s:o,i};if(noTap(S,p,a))return;const v=look(S,p,a)-b;if(v>m){m=v;q=a}});if(q)act(S,p,q)};
const play=arg('smart')?smart:botAct;
const fight=(a,b,k)=>{const S=battle(a,b,Math.random()*1e9|0),dm=[{},{}],mx=[0,0];while(!S.over){play(S,0);play(S,1);step(S);for(const e of S.ev)if(e.src&&!e.src[2]&&(e.k==='dmg'||e.k==='addp'||e.k==='addb')){const p=e.src[0],id=S.P[p].it[e.src[1]]?.x.id,v=e.k==='dmg'?e.v:e.v*(e.k==='addp'?6:3);dm[p][id]=(dm[p][id]||0)+v;if(e.k==='dmg')mx[p]=Math.max(mx[p],e.v/S.P[1-p].max)}}
 const w=S.over==='win'?0:1,t=S.tick/20;F.n++;F.t+=t;F.fast+=t<6;F.burst+=mx[w]>.5;const r=rd[k]=rd[k]||[0,0,0];r[0]+=t;r[1]++;r[2]+=mx[w]>.5;const best=Object.entries(dm[w]).sort((x,y)=>y[1]-x[1])[0];if(best)top[best[0]]=(top[best[0]]||0)+1;
 for(const p of[0,1]){for(const id of new Set(S.P[p].it.map(u=>u.x.id)))add(it,id,p===w);for(const c of S.P[p].cb)add(cb,c,p===w)}return w===0};
const match=(p,q)=>{const a=mkb(p),b=mkb(q);let x=0,y=0,sa=null,sb=null,k=0;while(x<3&&y<3){k++;DU={bot:a,saw:sb,local:1};clDay(a);DU={bot:b,saw:sa,local:1};clDay(b);const P=fr(a),Q=fr(b);sa=duelSide(P);sb=duelSide(Q);const w=fight(duelSide(P,Q.fp,Q.fb),duelSide(Q,P.fp,P.fb),k);w?x++:y++;DU={bot:a};clNext(w);DU={bot:b};clNext(!w)}return x>y};
let n=0;while(Date.now()<end||n<pairs.length){const[a,b]=pairs[n%pairs.length];const w=n/pairs.length%2<1?match(a,b):!match(b,a);const ka=A?'A '+a.h:a.h,kb=A&&B?'B '+b.h:b.h;add(M[ka]=M[ka]||{},kb,w);if(!A)add(M[kb]=M[kb]||{},ka,!w);n++}
const pc=x=>x[1]?Math.round(x[0]/x[1]*100)+'%':'-',nm=k=>k.replace(/h\\d/,h=>HERO(h).n);
console.log('матчів',n,'боїв',F.n);console.log('\\nПЕРЕМОГИ (рядок проти стовпця)');
for(const k of Object.keys(M).sort()){const v=Object.values(M[k]),s=[v.reduce((a,x)=>a+x[0],0),v.reduce((a,x)=>a+x[1],0)];console.log(nm(k).padEnd(16),pc(s).padStart(4),'±'+Math.round(98/Math.sqrt(s[1])),'|',Object.keys(M[k]).sort().map(o=>nm(o).slice(0,9)+' '+pc(M[k][o])).join(', '))}
console.log('\\nБОЇ: середній',(F.t/F.n).toFixed(1)+' с, коротших за 6 с',Math.round(F.fast/F.n*100)+'%, з ударом на понад половину здоров’я',Math.round(F.burst/F.n*100)+'%');
console.log('за раундами:',Object.entries(rd).map(([k,r])=>'р'+k+' '+(r[0]/r[1]).toFixed(1)+'с/'+Math.round(r[2]/r[1]*100)+'%').join(', '));
const lim=Math.max(12,F.n*.01),rows=(o,name)=>Object.entries(o).filter(x=>x[1][1]>=lim).sort((a,b)=>b[1][0]/b[1][1]-a[1][0]/a[1][1]).map(([k,x])=>name(k)+' '+pc(x)+' ('+x[1]+')'),I=rows(it,k=>ITEMS[k].n+' ['+k+']'),C=rows(cb,k=>COMBOS.find(c=>c.id===k).n);
console.log('\\nРЕЧІ, з якими найчастіше виграють:\\n',I.slice(0,10).join('\\n '));console.log('найрідше:\\n',I.slice(-8).join('\\n '));console.log('\\nКОМБО:\\n',C.slice(0,6).join('\\n '),'\\n ...\\n',C.slice(-3).join('\\n '));
console.log('\\nГОЛОВНА ШКОДА ПЕРЕМОЖЦЯ:',Object.entries(top).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([k,v])=>ITEMS[k].n+' '+Math.round(v/F.n*100)+'%').join(', '));
})()`)(arg);
