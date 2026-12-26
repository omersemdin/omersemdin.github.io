/* Sezon kuralları: hakemler, yorgunluk, ceza, sakatlık, bahis, ödül ve ceza, takas. Hepsi oda kaydı S üzerinde çalışır. */
// Hakemler uydurmadır. Sertlik 1 (oynatır) - 5 (çok sert)
const REFS=[['Hoşgör Kaya',1],['Selim Yelken',2],['Cevat Denge',3],['Nihat Terazi',3],['Rasim Düdük',4],['Haşmet Kuralcı',5],['Vedat Ilgın',2],['Şakir Çelikkol',4]];
const REFN=['','Çok yumuşak','Yumuşak','Orta karar','Sert','Çok sert'];
const REFT=['','Kart çıkarmaz, oyunu bırakır. Temkinli oynayan takım ezilir ve kimyası düşer.','Az kart gösterir. Temkinli mücadele kimyayı bozar.','Standart. Taktiğini serbestçe seç.','Kartı bol. Sert mücadele hem kart hem kimya kaybı getirir.','Her temasa kart çıkarır. Sert mücadele çok riskli.'];
const refOf=f=>REFS[f?.ref]||REFS[2];
/* ---- Oyuncu durumu ---- */
// Sezon formu: 1 formda, -1 formsuz, 0 normal
const formOf=(S,id)=>{const v=pst(S,id).fo||0;return v>.35?1:v<-.35?-1:0};
const pst=(S,id)=>S.pl?.[id]||{},okP=(S,id)=>{const q=pst(S,id);return!q.ban&&!q.inj},fresh_=(S,id)=>Math.round(pst(S,id).f??100);
const whyP=(S,id)=>{const q=pst(S,id);return q.inj?(q.inj>90?'sezonu kapattı':`sakat, ${q.inj} maç`):q.ban?'cezalı':''};
const setP=(S,id,k,v)=>{const q=((S.pl??={})[id]??={});if(v)q[k]=v;else delete q[k];if(!Object.keys(q).length)delete S.pl[id]};
const setF=(S,id,v)=>{v=Math.round(clamp(v,60,100)*10)/10;setP(S,id,'f',v>=100?0:v)};
const squad=t=>[...t.xi.filter(x=>x!=null),...t.bench];
const freeP=S=>{const u=new Set(S.T.flatMap(squad));return P.filter(p=>!p.rt&&!u.has(p.id))};
const benchOk=(S,t)=>t.bench.filter(id=>okP(S,id)).slice(0,BENCH);
const slotV=(S,id,pos)=>id==null||!okP(S,id)?0:(P[id].g==='K')!==(pos==='GK')?.5:P[id].o*Math.pow(fit(P[id],pos),1.5)*(1-(100-fresh_(S,id))*.004);
// Oynayamayacak oyuncuları ilk 11'den çıkar. best: en iyi ve en dinç 11'i kur (bilgisayar)
function fixXI(S,t,best){
  if(!squad(t).some(id=>P[id].g==='K'&&okP(S,id))){const k=freeP(S).filter(p=>p.g==='K'&&okP(S,p.id)).sort((a,b)=>a.o-b.o)[0];if(k)t.bench.unshift(k.id)}
  for(let go=1,n=0;go&&n<30;n++){go=0;F[t.form].forEach(([pos],k)=>{const c=slotV(S,t.xi[k],pos);if(!best&&c>1)return;let m=null;for(const b of t.bench){const v=slotV(S,b,pos);if(v>c+(best&&c>1?1.5:0)&&(!m||v>m[0]))m=[v,b]}
    if(m){const o=t.xi[k];t.xi[k]=m[1];t.bench.splice(t.bench.indexOf(m[1]),1,...(o==null?[]:[o]));if(t.roles)t.roles[k]=bestRole(P[m[1]],pos);go=1}})}
}
// Maç bitince kart, sakatlık ve yorgunluğu işle. ln: ödünç gelenler (takımlarına olduğu gibi döner)
function afterMatch(S,f,M,ln=[]){
  const bad=[];
  M.T.forEach((s,k)=>{const t=S.T[k?f.a:f.h];
    for(const id of squad(t)){const q=pst(S,id),mn=s.mn[id]||0;if(q.ban)setP(S,id,'ban',q.ban-1);if(q.inj&&q.inj<90)setP(S,id,'inj',q.inj-1);
      const fo=ln.includes(id)?0:mn>=20?clamp((q.fo||0)*.55+clamp(((s.r[id]??6.4)-6.55)/1.3,-1,1)*.55,-1,1):(q.fo||0)*.8;if(!ln.includes(id))setP(S,id,'fo',Math.round(fo*100)/100||0);
      setF(S,id,mn?(q.f??100)-LOSS[dur(P[id])]*Math.min(120,mn)/90:100);if(ln.includes(id))continue;
      if(M.log.some(o=>o.k==='red'&&o.id===id)){setP(S,id,'ban',1);bad.push([id,k,'r'])}
      else if(s.y[id]){const y=(pst(S,id).y||0)+1;if(y>=3){setP(S,id,'y',0);setP(S,id,'ban',1);bad.push([id,k,'s'])}else setP(S,id,'y',y)}}
    for(const x of M.inj)if(x.s===k&&x.n&&!ln.includes(x.id)&&squad(t).includes(x.id)){if(x.n>900&&S.dev){bad.push([x.id,k,x.n]);continue}setP(S,x.id,'inj',x.n);bad.push([x.id,k,x.n]);if(S.opt?.fan);else if(t.cpu)signBest(S,t,x.id);else t.tok=(t.tok||0)+1}});
  for(const t of S.T)fixXI(S,t,false);
  return bad;
}
function signBest(S,t,out){const g=P[out].g,p=freeP(S).filter(p=>p.g===g&&okP(S,p.id)).sort((a,b)=>b.o-a.o)[0];if(p)t.bench.push(p.id)}
/* ---- Antrenman: maç başına en fazla 3 oyuncu. Form yükselir, enerji 15 düşer ---- */
const TRN=3,TRE=15,trOf=(t,m)=>t.tr?.m===m?t.tr.L:[];
const trNo=(S,t,id,m)=>pst(S,id).inj?'sakat':trOf(t,m).includes(id)?'yaptı':(pst(S,id).fo||0)>=1?'formu en üstte':fresh_(S,id)<75?'çok yorgun':'';
function train(S,t,id,m){if(!squad(t).includes(id)||trNo(S,t,id,m)||trOf(t,m).length>=TRN)return false;t.tr={m,L:[...trOf(t,m),id]};setP(S,id,'fo',Math.round(Math.min(1,Math.max(.6,(pst(S,id).fo||0)+.8))*100)/100);setF(S,id,(pst(S,id).f??100)-TRE);if(S.dev&&devAdd(S,id,.1*devLen(S)))devUp(S);return true}
// Bilgisayar yalnızca formsuz ve dinç oyuncularını çalıştırır
const cpuTrain=(S,t,m)=>squad(t).filter(id=>formOf(S,id)<0&&fresh_(S,id)>=92&&okP(S,id)).slice(0,2).forEach(id=>train(S,t,id,m));
/* ---- Ödüller ve cezalar ---- */
const RW={loan:['Ödünç oyuncu','Rakibin dışındaki bir takımdan bir oyuncu bu maç senin için oynar.'],boost:['Player Boost','Seçtiğin oyuncu +3 güçlenir ve herkese yeşil kimya verir.'],drain:['Kondisyon düşürme','Rakip takım maça %85 enerjiyle başlar.'],stain:['Oyuncu lekeleme','Rakibin en iyi oyuncusu 3 reyting düşer, herkese kırmızı kimya verir, hocasından güç alamaz.'],out5:['Adam eksiltme','Rakibin bir oyuncusu sakatlanır, ilk yarının son 5 dakikasını bir kişi eksik oynarlar.'],ital:['Italiano futbolu','Takımın maça %110 enerjiyle başlar.']};
const PN={yorgun:['Yorgun takım','Takım maça %85 enerjiyle başlar, rakip kondisyon düşürme kullanırsa %75.'],depre:['Depresyon','En iyi oyuncun 3 reyting düşer, herkese kırmızı kimya verir, hocasından güç alamaz.'],kadi:['Kadıköy deplasmanı','Kazanma şansın %3 düşer.'],meler:['Halil Umut Meler','Takımına daha çok faul çalınır, kart riskin %25 artar.'],altin:['Hamit Altıntop','Şutlarının direkte patlama ihtimali %10 artar.'],cikar:['Oyuncu çıkarma','Rakip, kaleci dışında bir oyuncunu yedeğe çeker. O oyuncu ancak ikinci yarıda oyuna girebilir.']};
const topP=t=>t.xi.filter(x=>x!=null).sort((a,b)=>P[b].o-P[a].o)[0];
// Maçta kullanılacak kadro kopyası
const snapT=(S,t)=>JSON.parse(JSON.stringify({form:t.form,xi:t.xi,bench:benchOk(S,t),coach:t.coach,ment:t.ment|0,press:t.press|0,tk:t.tk||{},roles:t.roles||null,sp:t.sp||{},mark:t.mark??null}));
// Oyuncu çıkarma cezası: seçilen oyuncu yedeğe iner, yerine o mevkinin en iyi yedeği çıkar
const topOut=t=>t.xi.slice(1).filter(x=>x!=null&&P[x].g!=='K').sort((a,b)=>P[b].o-P[a].o)[0];
function applyCut(S,t,id){const k=t.xi.indexOf(id);if(k<1||P[id].g==='K')return false;const pos=F[t.form][k][0];let m=null;
  for(const b of t.bench){if(P[b].g==='K')continue;const v=slotV(S,b,pos);if(v>0&&(!m||v>m[0]))m=[v,b]}if(!m)return false;
  t.xi[k]=m[1];t.bench.splice(t.bench.indexOf(m[1]),1,id);if(t.roles)t.roles[k]=bestRole(P[m[1]],pos);for(const q in t.sp||{})if(t.sp[q]===id)t.sp[q]=null;t.late=id;return true}
// Hakem, yorgunluk, ödül ve cezalardan maç bağlamı üret. t: iki kadro, rw: kullanılan ödüller, pn: çekilen cezalar
function makeCtx(S,f,t,rw,pn){
  return{ref:refOf(f)[1],...(S.dev?{car:1}:{}),s:[0,1].map(k=>{const o=1-k,m=rw[k]?.k,e=rw[o]?.k,p=pn[k],tired=p==='yorgun',cap=tired&&e==='drain'?.75:tired||e==='drain'?.85:1,cond={};
    for(const id of [...t[k].xi,...t[k].bench])if(id!=null){const v=Math.round(fresh_(S,id)*cap*(m==='ital'?1.1:1));if(v!==100)cond[id]=v}
    const g=m==='boost'&&rw[k].id!=null?[rw[k].id]:null,r=[];if((e==='stain'||p==='depre')&&topP(t[k])!=null)r.push(topP(t[k]));
    const fx=[];if(e==='out5')fx.push('out5');if(['kadi','meler','altin'].includes(p))fx.push(p);
    const fo={};for(const id of [...t[k].xi,...t[k].bench])if(id!=null&&pst(S,id).fo)fo[id]=pst(S,id).fo;
    return{fo,late:t[k].late??null,cond,ov:g||r.length?{...(g?{g}:{}),...(r.length?{r}:{})}:null,fx}})}}
/* ---- Bahis ---- */
const MK=[['w','Maç sonucu',[[0,'Ev sahibi'],[1,'Beraberlik'],[2,'Deplasman']]],['g','Toplam gol'],['c','Toplam kart'],['p','Penaltı olur mu?',[[1,'Olur'],[0,'Olmaz']]],['r','Kırmızı kart çıkar mı?',[[1,'Çıkar'],[0,'Çıkmaz']]],['v','Hakem VAR\'a gider mi?',[[1,'Gider'],[0,'Gitmez']]]];
const mkOpt=(k,o)=>k==='g'||k==='c'?[[1,`${String(o['l'+k]).replace('.',',')} üst`],[0,`${String(o['l'+k]).replace('.',',')} alt`]]:MK.find(m=>m[0]===k)[2];
// Maçı arka planda defalarca oynatıp ihtimalleri çıkar
function makeOdds(t,a,b,ko,x,cpu,N=70){
  const A=[];for(let i=0;i<N;i++){const M=newMatch(t[0],a,t[1],b,false,undefined,!ko||x.home,x);M.T.forEach((s,k)=>s.cpu=cpu[k]);A.push(facts(runOut(M)))}
  const av=fn=>A.reduce((s,q)=>s+fn(q),0)/N,L=[av(q=>q.g[0])+.05,av(q=>q.g[1])+.05],po=(l,n)=>{let p=Math.exp(-l);for(let i=1;i<=n;i++)p*=l/i;return p};let w=[0,0,0];
  for(let i=0;i<10;i++)for(let j=0;j<10;j++)w[i>j?0:i===j?1:2]+=po(L[0],i)*po(L[1],j);
  const e=[av(q=>q.g[0]>q.g[1]),av(q=>q.g[0]===q.g[1]),av(q=>q.g[0]<q.g[1])];w=w.map((v,i)=>Math.round((v+e[i])*50));w[1]=100-w[0]-w[2];
  const ln=(m,z)=>z&&Math.abs(m-2.5)<1?2.5:Math.max(.5,Math.round(m-.5)+.5),tg=L[0]+L[1]-.1,tc=av(q=>q.c),lg=ln(tg,Math.random()<.35),lc=ln(tc,Math.random()<.35),pc=v=>Math.round(clamp(v,.03,.97)*100);
  return{w,lg,lc,g:pc(av(q=>q.g[0]+q.g[1]>lg)),c:pc(av(q=>q.c>lc)),p:pc(av(q=>q.pen)),r:pc(av(q=>q.red)),v:pc(av(q=>q.vr))}}
const mkPct=(o,k,v)=>k==='w'?o.w[v]:v?o[k]:100-o[k];
// Boş bırakılan bahiste çıkma ihtimali en yüksek seçenek geçerli olur
const favPick=o=>Object.fromEntries(MK.map(([k])=>[k,mkOpt(k,o).map(q=>q[0]).reduce((a,b)=>mkPct(o,k,b)>mkPct(o,k,a)?b:a)]));
const cleanPick=(q,o)=>{const r=favPick(o);for(const k in r)if(Number.isInteger(q?.[k])&&q[k]>=0&&q[k]<=(k==='w'?2:1))r[k]=q[k];return r};
const truth=(M,o)=>{const q=facts(M),g=q.g;return{w:g[0]>g[1]?0:g[0]===g[1]?1:2,g:+(g[0]+g[1]>o.lg),c:+(q.c>o.lc),p:q.pen,r:q.red,v:q.vr}};
// Bahis krallığı: sezon boyunca doğru bilinen toplam
const betRank=S=>Object.entries(S.bk||{}).map(([i,q])=>({i:+i,n:q[0],k:q[1]})).filter(x=>S.T[x.i]).sort((a,b)=>b.n-a.n||a.k-b.k);
const pick1=a=>a[Math.random()*a.length|0];
// Bahis sonucu: herkesin doğru sayısı, kazanan, kaybeden ve çarkın durduğu yerler
// x2: derbi kuponları, bahis krallığına iki kat yazılır
function settleBets(S,M,b,o,x2){
  const tr=truth(M,o),sc={},pk={};for(const i in b)if(b[i]&&typeof b[i]==='object'){pk[i]=b[i];sc[i]=['w','g','c','p','r','v'].filter(k=>b[i][k]===tr[k]).length}
  return drawBets(S,{sc,pk,tr,lg:o.lg,lc:o.lc,...(x2?{x2:Object.keys(sc).map(Number)}:{})})}
// Aynı anda oynanan hafta: herkesin kuponu kendi bahis maçına göre sayılır
function settleWeek(S,g,Ms,isD){const x2=[],sc={},pk={},it={};for(const i in g.b||{}){const q=g.b[i],m=g.ms[g.as[i]];if(!q||typeof q!=='object'||!m)continue;const tr=truth(Ms[g.as[i]],m.odds);pk[i]=q;if(isD?.(S.fx[m.i]))x2.push(+i);it[i]={f:m.i,tr,lg:m.odds.lg,lc:m.odds.lc};sc[i]=['w','g','c','p','r','v'].filter(k=>q[k]===tr[k]).length}
  return drawBets(S,{sc,pk,it,wk:1,...(x2.length?{x2}:{})})}
function drawBets(S,r){
  const sc=r.sc,ids=Object.keys(sc);if(!ids.length)return null;for(const i of ids){const q=((S.bk??={})[i]??=[0,0]);q[0]+=sc[i]*(r.x2?.includes(+i)?2:1);q[1]++}
  const v=Object.values(sc),mx=Math.max(...v),mn=Math.min(...v);
  if(ids.length<2||mx===mn)return r;
  r.tw=ids.filter(i=>sc[i]===mx).map(Number);r.tl=ids.filter(i=>sc[i]===mn).map(Number);r.w=pick1(r.tw);r.l=pick1(r.tl);r.rw=pick1(Object.keys(RW));r.pn=pick1(Object.keys(PN));
  (S.T[r.w].inv??=[]).push(r.rw);(S.T[r.l].pen??=[]).push(r.pn);return r}
/* ---- Transfer dönemi: 3 maç haftasında bir ---- */
const WINDOW=3,winGap=S=>S.opt?.fan?1:WINDOW; // fantezide her hafta
const playedRounds=S=>{const n=S.res.length;if(!S.fx[n]||S.fx[n].fin)return 0;if(S.T.length===2)return n;const j=S.fx.findIndex((f,i)=>i>=n&&f.r<100);if(j<0)return 0;const r=S.fx[j].r;return S.fx.some((f,i)=>i<n&&f.r===r)?0:r-1};
// st: 0 serbest oyuncu, 1 takas. ord: sıra, at: sıradaki, ps: üst üste pas, of: açık teklif {a,b,g,w,to}
// Önce menajerlere sorulur. Oy vermeyen "olmasın" sayılır, eşitlikte oda kurucusu karar verir
function openWindow(S){const r=playedRounds(S);if(!r||r%winGap(S)||S.wd===r||S.T.every(t=>t.cpu))return false;S.wd=r;S.wv={r,st:'v',b:{}};return true}
const wvH=S=>S.T.map((t,i)=>t.cpu?-1:i).filter(i=>i>=0);
function wvEnd(S,ok){const r=S.wv?.r;S.wv=null;S.wl=[r,+!!ok];if(ok&&r)openWin(S,r)}
// force: süre doldu. true dönerse oylama bitti
function wvStep(S,force){const w=S.wv;if(!w||w.st!=='v')return false;const h=wvH(S);if(!force&&h.some(i=>w.b[i]==null))return false;const y=h.filter(i=>w.b[i]===1).length,n=h.length-y;if(y===n&&y){w.st='h';return false}wvEnd(S,y>n);return true}
function openWin(S,r){S.win={r,st:0,done:{},ord:table_(S),at:0,ps:0,of:null,log:[]};S.T.forEach((t,i)=>{if(t.cpu)cpuFree(S,i)});stepWin(S);return true}
let table_=S=>S.T.map((_,i)=>i);
const wlog=(S,t)=>{S.win.log.unshift(t);S.win.log.length=Math.min(S.win.log.length,12)};
// Oyuncuları kadrolar arasında değiştir
function swapIn(t,out,inn){const k=t.xi.indexOf(out);if(k>=0){t.xi[k]=inn;if(t.roles)t.roles[k]=bestRole(P[inn],F[t.form][k][0])}else t.bench[t.bench.indexOf(out)]=inn;for(const q in t.sp||{})if(t.sp[q]===out)t.sp[q]=null}
const keepers=t=>squad(t).filter(x=>P[x].g==='K').length;
const badSwap=(t,out,inn)=>P[out].g==='K'&&P[inn].g!=='K'&&keepers(t)<2?'Takımda en az bir kaleci kalmalı':'';
// Gerçek kişilerin dizilişine dokunulmaz: gelen oyuncu gidenin yerine geçer
function tidy(S,t){const x=t.xi.filter(v=>v!=null);if(t.cpu&&x.length===11){t.xi=arrange(x,t.form,t.coach);t.roles=autoRoles(t)}fixXI(S,t,!!t.cpu)}
function freeSwap(S,i,out,inn){const t=S.T[i];if(swLeft(S,i)<1||!squad(t).includes(out)||!freeP(S).some(p=>p.id===inn)||badSwap(t,out,inn)||poor(t,out,inn))return false;pay(t,out,inn);swapIn(t,out,inn);tidy(S,t);swUse(S,i);if(swLeft(S,i)<1)S.win.done[i]=1;wlog(S,[i,out,inn]);return true}
const worth=(S,t,id)=>P[id].o+planFit(C[t.coach],P[id])*.6-(pst(S,id).inj?Math.min(8,pst(S,id).inj*2):0)-(100-fresh_(S,id))*.06;
function cpuFree(S,i){const t=S.T[i];let b=null;const fr=freeP(S);for(const o of squad(t))for(const p of fr){if(p.g!==P[o].g||poor(t,o,p.id))continue;const v=worth(S,t,p.id)-worth(S,t,o);if(v>1&&(!b||v>b[0]))b=[v,o,p.id]}if(b)freeSwap(S,i,b[1],b[2]);S.win.done[i]=1}
const nextAt=S=>{S.win.at=(S.win.at+1)%S.win.ord.length};
// Kural gereği kendiliğinden ilerleyen her şeyi yürüt
function stepWin(S){const w=S.win;if(!w)return;
  if(w.st===0){if(!S.T.every((t,i)=>w.done[i]))return;w.st=1;if(S.T.filter(t=>!t.cpu).length+S.T.filter(t=>t.cpu).length<2)return endWin(S)}
  for(let n=0;n<60&&S.win;n++){
    if(w.of){const o=w.of,t=S.T[o.to===o.a?o.a:o.b];if(!t.cpu)return;const give=o.to===o.b?o.w:o.g,get=o.to===o.b?o.g:o.w,ok=worth(S,t,get)-worth(S,t,give)>=.5&&!badSwap(t,give,get);answer(S,ok);continue}
    if(w.ps>=w.ord.length||w.cnt>=40)return endWin(S);
    if(!S.T[w.ord[w.at]].cpu&&swLeft(S,w.ord[w.at])>0)return;w.ps++;nextAt(S)}}
function endWin(S){S.win=null}
function offer(S,a,b,g,want){const w=S.win,A=S.T[a],B=S.T[b];if(!w||w.st!==1||a===b||swLeft(S,a)<1||swLeft(S,b)<1||!squad(A).includes(g)||!squad(B).includes(want)||badSwap(A,g,want)||badSwap(B,want,g)||poor(A,g,want)||poor(B,want,g))return false;w.of={a,b,g,w:want,to:b};w.cnt=(w.cnt||0)+1;return true}
function counter(S,g,want){const o=S.win?.of;if(!o)return false;const to=o.to,A=S.T[o.a],B=S.T[o.b];if(!squad(A).includes(g)||!squad(B).includes(want)||badSwap(A,g,want)||badSwap(B,want,g)||poor(A,g,want)||poor(B,want,g))return false;S.win.cnt=(S.win.cnt||0)+1;if(S.win.cnt>=40)return answer(S,false);Object.assign(o,{g,w:want,to:to===o.b?o.a:o.b});return true}
function answer(S,ok){const w=S.win,o=w.of;if(!o)return false;const A=S.T[o.a],B=S.T[o.b];if(ok&&(badSwap(A,o.g,o.w)||badSwap(B,o.w,o.g)||poor(A,o.g,o.w)||poor(B,o.w,o.g)))ok=false;
  if(ok){swUse(S,o.a);swUse(S,o.b);pay(A,o.g,o.w);pay(B,o.w,o.g);swapIn(A,o.g,o.w);swapIn(B,o.w,o.g);tidy(S,A);tidy(S,B);wlog(S,[o.a,o.g,o.w,o.b]);w.ps=0}else{wlog(S,[o.a,o.g,o.w,o.b,1]);w.ps++}
  w.of=null;while(w.ord[w.at]!==o.a)nextAt(S);nextAt(S);return true}
function passWin(S){const w=S.win;w.ps++;nextAt(S)}
