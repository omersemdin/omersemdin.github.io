/* Fantezi ligi ve oylanan özellikler: şike, şaibe, gizli görev, basın toplantısı. Hepsi oda kaydı S üzerinde çalışır. */
const OPT={
  sike:['Şike','Maça çıkan menajer gizlice şike yapabilir, rakibinin performansı %3 düşer. Yakalanma ihtimali %50. Yakalanırsa sonraki maçta en iyi oyuncusunu kullanamaz.'],
  saibe:['Şaibe','Maçı izleyen menajer bir takıma şaibe karıştırabilir, o takımın performansı %2 düşer. Yakalanma ihtimali %30. Yakalanan, sonraki maçına %2 eksik çıkar.'],
  gorev:['Gizli görev','Herkese yalnızca kendisinin gördüğü bir görev verilir. Yapan ödül, süresinde yapamayan ceza alır.'],
  basin:['Basın toplantısı','Maçtan sonra gazeteci soru sorar. Cevabın gündeme düşer ve takımının moralini etkiler.']};
const LIMC=3,GOLD=250; // bir sezonda en fazla şike ve şaibe sayısı, başlangıç altını
const isCur=c=>/c$/.test(c||'');
/* ---- Fantezi fiyatları: havuzun en iyi 160 oyuncusunun ortalaması 14 altın olacak şekilde ---- */
const prC={};
function price(p){let c=prC[CAT];if(!c||c.p!==P){const o=P.map(x=>x.o).sort((a,b)=>b-a),mn=o[o.length-1],mx=o[0],f=(v,e)=>1+Math.round(39*Math.pow((v-mn)/(mx-mn||1),e));let a=.5,b=12;for(let i=0;i<24;i++){const e=(a+b)/2,m=o.slice(0,160).reduce((s,v)=>s+f(v,e),0)/Math.min(160,o.length);m>14?a=e:b=e}c=prC[CAT]={p:P,f:v=>f(v,b)}}return c.f(p.o)}
const slotsLeft=t=>t.xi.filter(x=>x==null).length+BENCH-t.bench.length;
// p alınırsa kalan boş yerleri doldurmaya yetecek altın: her mevkinin en ucuzlarına göre, başkaları da alacağı için biraz payla
function reserve(t,p,free){const n={K:0,D:0,O:0,F:0};F[t.form].forEach(s=>n[LINE[s[0]]]++);const xl=t.xi.some(x=>x==null);t.xi.forEach(x=>{if(x!=null)n[P[x].g]--});let b=BENCH-t.bench.length,k=t.bench.some(x=>P[x].g==='K')?0:1;if(xl)n[p.g]--;else{b--;if(p.g==='K')k=0}
  const L={K:[],D:[],O:[],F:[]};for(const q of free)if(q.id!==p.id)L[q.g].push(price(q));let s=0;const all=[];for(const g in L){L[g].sort((a,c)=>a-c);const m=Math.max(0,n[g])+(g==='K'&&b>0?k:0),pad=Math.min(6,Math.max(0,L[g].length-m));for(let i=0;i<m;i++)s+=L[g][i+pad]??L[g][L[g].length-1]??1;if(g!=='K')all.push(...L[g].slice(m))}
  b=Math.max(0,b-k);all.sort((a,c)=>a-c);const pad=Math.min(16,Math.max(0,all.length-b));for(let i=0;i<b;i++)s+=all[i+pad]??1;return s}
const freeNow=()=>{const u=new Set(S0().T.flatMap(squad));return P.filter(p=>!u.has(p.id))};let S0=()=>({T:[]});
// Bütçe hiç aşılmaz. Payla uyan kimse kalmazsa o mevkinin en ucuzu alınır
// Aynı kulüpten en fazla 5 oyuncu. Yalnızca oyuncunun son kulübüne bakılır
const CLUBMAX=5,clubOf=p=>p.cl[p.cl.length-1],clubN=(t,p,no)=>[...t.xi,...t.bench].filter(id=>id!=null&&id!==no&&id!==p.id&&clubOf(P[id])===clubOf(p)).length,full=(t,p,no)=>t.au!=null&&clubN(t,p,no)>=CLUBMAX;
const canBuy=(t,p,free=freeNow())=>t.au==null||(!full(t,p)&&(price(p)<=t.au-reserve(t,p,free)||(price(p)<=t.au&&!free.some(q=>q.g===p.g&&!full(t,q)&&price(q)<price(p)))));
// Oyuncu neden alınamıyor? Alınabiliyorsa boş döner
const fullTx=p=>`Takımında zaten ${CLUBMAX} ${clubOf(p)} oyuncusu var, aynı takımdan daha fazla alamazsın.`;
function whyNot(t,p,free=freeNow()){if(canBuy(t,p,free))return'';if(full(t,p))return fullTx(p);const c=price(p);if(c>t.au)return`Fiyatı ${c} altın, sende ${t.au} altın var.`;
  const r=reserve(t,p,free);return`Fiyatı ${c} altın. Bunu alırsan kalan ${slotsLeft(t)-1} yerini dolduracak altının kalmaz. Şu an bu mevkide en fazla ${Math.max(1,Math.floor(t.au-r))} altınlık oyuncu alabilirsin.`}
// Takasta iki takım da bütçesinin içinde kalmalı
const noSwap=(t,out,inn)=>t.au==null?'':full(t,P[inn],out)?fullTx(P[inn]):price(P[inn])>t.au+price(P[out])?`Fiyatı ${price(P[inn])} altın, ${P[out].s} gidince ${t.au+price(P[out])} altının olur.`:'';
const poor=(t,out,inn)=>!!noSwap(t,out,inn);
const pay=(t,out,inn)=>{if(t.au!=null)t.au+=price(P[out])-price(P[inn])};
// Fantezide haftada en fazla 3 oyuncu değişir, serbest değişim ve takas birlikte sayılır
const SWAPS=3,swLeft=(S,i)=>S.opt?.fan?SWAPS-(S.win?.ch?.[i]||0):99,swUse=(S,i)=>{if(S.opt?.fan&&S.win)(S.win.ch??={})[i]=(S.win.ch[i]||0)+1};
const worthOf=t=>squad(t).reduce((s,id)=>s+price(P[id]),0);
function budgetPick(t,taken){const free=P.filter(p=>!taken.has(p.id)); // bilgisayar bütçesini kadroya yayar
  const xl=t.xi.filter(x=>x==null).length,n=slotsLeft(t),cap=xl?(t.au-2*(n-xl))/xl*1.9:t.au/n*1.5,tk=new Set(taken);for(const p of P)if(!tk.has(p.id)&&price(p)>Math.max(2,cap))tk.add(p.id);
  const g=xl?F[t.form].filter((_,i)=>t.xi[i]==null).map(s=>LINE[s[0]]):null,ok=P.filter(p=>!tk.has(p.id)&&(!g||g.includes(p.g))&&canBuy(t,p,free));
  if(ok.length&&(xl||ok.some(p=>p.g!=='K')))try{const id=autoPick(t,tk);if(P[id]&&canBuy(t,P[id],free))return id}catch(e){}
  const fr=P.filter(p=>!taken.has(p.id)&&(!g||g.includes(p.g))&&!full(t,p)).sort((a,b)=>price(a)-price(b));return fr[0].id}
/* ---- Gündem: odadaki son olaylar ---- */
const news=(S,k,t)=>{(S.fd??=[]).unshift([k,t,S.res.length]);S.fd.length=Math.min(S.fd.length,14)};
/* ---- Oylama ---- */
function startVote(S){S.opt=S.fan&&isCur(S.cat)?{fan:1}:{};S.vt={q:['sike',...(S.T.length>2?['saibe']:[]),'gorev','basin'],i:0,st:'v',b:{},log:[]};S.v='vote'}
function voteSet(S,v){const w=S.vt,k=w.q[w.i];S.opt[k]=+v;w.log.push([k,+v]);w.i++;w.b={};w.st='v';return w.i>=w.q.length}
// true: bütün oylar bitti
function voteStep(S,force){const w=S.vt;if(w.st!=='v')return false;const h=S.T.map((t,i)=>t.cpu?-1:i).filter(i=>i>=0);if(!force&&h.some(i=>w.b[i]==null))return false;
  const y=h.filter(i=>w.b[i]===1).length,n=h.filter(i=>w.b[i]===0).length;if(y===n){w.st='h';return false}return voteSet(S,y>n)}
/* ---- Gizli görevler: b(r,i) maçtan sayı çıkarır ---- */
const own=(r,i)=>r.h===i?0:1,wonR=(r,i)=>{const k=own(r,i);return r.g[k]>r.g[1-k]||(r.g[0]===r.g[1]&&r.pen&&r.pen[k]>r.pen[1-k])},gls=(r,i)=>r.goals.filter(g=>g.s===own(r,i));
const GV={
  cs:[n=>`${n} maçta gol yeme`,m=>m>6?3:m>3?2:1,(r,i)=>+(r.g[1-own(r,i)]===0)],
  g4:[()=>'Bir maçta en az 4 gol at',()=>1,(r,i)=>+(r.g[own(r,i)]>=4)],
  seri:[n=>`Üst üste ${n} maç kazan`,m=>m>4?3:2,(r,i)=>+wonR(r,i),1],
  gec:[n=>`85. dakikadan sonra ${n} gol at`,m=>m>4?2:1,(r,i)=>gls(r,i).filter(g=>g.m>85).length],
  dep:[n=>`Deplasmanda ${n} maç kazan`,m=>m>5?2:1,(r,i)=>+(r.a===i&&!r.cup&&!r.fin&&wonR(r,i))],
  def:[n=>`Defans oyuncularınla ${n} gol at`,m=>m>4?2:1,(r,i)=>gls(r,i).filter(g=>P[g.id].g==='D').length],
  fark:[()=>'Bir maçı en az 3 farkla kazan',()=>1,(r,i)=>+(r.g[own(r,i)]-r.g[1-own(r,i)]>=3)],
  hat:[()=>'Bir oyuncun aynı maçta 2 gol atsın',()=>1,(r,i)=>{const c={};for(const g of gls(r,i))c[g.id]=(c[g.id]||0)+1;return+Object.values(c).some(v=>v>1)}],
  surp:[()=>'Favori olmadığın bir maçı kazan',()=>1,(r,i)=>+(!!r.w&&r.w[own(r,i)*2]<r.w[2-own(r,i)*2]&&wonR(r,i))]};
const lastR=S=>Math.max(0,...S.fx.filter(f=>f.r<100).map(f=>f.r)),doneR=S=>{const n=S.res.length,j=S.fx.findIndex((f,i)=>i>=n&&f.r<100);return j<0?lastR(S):S.fx[j].r-1};
function giveTask(S,i,from,to,not){const m=Math.max(1,to-from),k=pick1(Object.keys(GV).filter(x=>x!==not));S.T[i].gv={k,n:GV[k][1](m),a:S.res.length,to,x:0}}
// İki dönem: sezonun ilk yarısı ve ikinci yarısı. Ceza bir sonraki maça yetişsin diye son hafta dışarıda kalır
function startTasks(S){S.T.forEach(t=>delete t.gv);const W=lastR(S);if(!S.opt?.gorev||W<2)return;S.T.forEach((t,i)=>{if(!t.cpu)giveTask(S,i,0,W>5?Math.ceil(W/2):W-1)})}
function taskUp(S){if(!S.opt?.gorev)return;const W=lastR(S),d=doneR(S);
  S.T.forEach((t,i)=>{const q=t.gv;if(!q||q.st||t.cpu)return;const G=GV[q.k],L=S.res.slice(q.a).filter(r=>r.h===i||r.a===i);let x=0,b=0;for(const r of L){const v=G[2](r,i);x=G[3]?(v?x+1:0):x+v;b=Math.max(b,x)}q.x=Math.min(q.n,b);
    const end=q.x>=q.n?1:d>=q.to?2:0;if(!end)return;q.st=end;const tx=G[0](q.n);
    if(end===1){const w=pick1(Object.keys(RW));(t.inv??=[]).push(w);q.p=RW[w][0];news(S,'g',`${t.n} gizli görevini yaptı: ${tx}. Ödülü: ${RW[w][0]}.`)}
    else{const w=pick1(Object.keys(PN));(t.pen??=[]).push(w);q.p=PN[w][0];news(S,'g',`${t.n} gizli görevini yapamadı: ${tx}. Cezası: ${PN[w][0]}.`)}});
  if(W>5&&d>=Math.ceil(W/2)&&d<W-1)S.T.forEach((t,i)=>{if(!t.cpu&&t.gv?.st&&t.gv.to<W-1){const o=t.gv;giveTask(S,i,d,W-1,o.k);S.T[i].gv.o=[GV[o.k][0](o.n),o.st,o.p]}})}
/* ---- Şike ve şaibe ---- */
// Maça girerken: önceki cezalar ve moral herkese açık, şike ve şaibe gizli
const baseP=(S,t)=>{const v=-.02*(t.lo||0)+(t.mo||0);t.lo=0;const o=[v,t.mo||0];t.mo=0;return o};
function dirtyP(m){if(!m.x)return;[0,1].forEach(k=>{const sb=Object.values(m.sb||{}).filter(v=>v===k).length;m.x.s[k].pf=Math.round((1+(m.pb?.[k]?.[0]||0)-.02*Math.min(2,sb)-(m.sk?.[1-k]?.03:0))*1000)/1000})}
function catchUp(S,f,m,x){const o=[],sd=[f.h,f.a];
  for(const k of [0,1])if(m.sk?.[k]){const i=sd[k],t=S.T[i];if(Math.random()<.5){const b=squad(t).filter(id=>okP(S,id)&&P[id].g!=='K').sort((a,c)=>P[c].o-P[a].o)[0];if(b!=null)setP(S,b,'ban',1);o.push([i,'sike',b,sd[1-k]]);news(S,'s',`Şike ortaya çıktı! ${t.n}, ${S.T[sd[1-k]].n} maçında şike yapmış. ${b!=null?P[b].n+' sonraki maçta yok.':''}`)}}
  for(const i in m.sb||{})if(Math.random()<.3){const t=S.T[i];t.lo=(t.lo||0)+1;o.push([+i,'saibe',null,sd[m.sb[i]]]);news(S,'s',`Şaibe ortaya çıktı! ${t.n}, ${S.T[sd[m.sb[i]]].n} takımına şaibe karıştırmış. Sonraki maçına %2 eksik çıkacak.`)}
  if(o.length)x.cz=o}
/* ---- Basın toplantısı ---- */
const BQ={
  buyuk:['Rakibi sahadan sildiniz. Sırrınız ne?',['Çalıştık, karşılığını aldık.','Bu ligde rakibimiz yok, kupayı hazırlasınlar.','Rakip gelmiş miydi, ben göremedim.']],
  galip:['Üç puanı aldınız. Neler söylersiniz?',['Önümüzdeki maça bakacağız.','Şampiyon belli, gerisi formalite.','Rakip hocaya taktik dersi verebilirim.']],
  berabere:['Bir puan yeter mi?',['Adil sonuç, iki takım da mücadele etti.','İki puanı biz bıraktık, bir daha olmaz.','Rakip otobüsü çekti, futbol oynamaya gelmemişler.']],
  maglup:['Bu yenilginin sebebi neydi?',['Hata bende, oyuncularım elinden geleni yaptı.','Bu son yenilgimizdi, yazın bir kenara.','Hakem maçı bizden aldı, herkes gördü.']],
  hezimet:['Taraftar istifa diye bağırıyor. Bırakıyor musunuz?',['Utandım, taraftardan özür dilerim.','Bir hafta sonra bu tribün adımı bağıracak.','Bu kadroyu ben kurmadım.']]};
const BM=[['Sakin','Moral biraz artar'],['İddialı','Ya coşar ya baskı altında kalır'],['Laf sokan','Büyük risk, büyük moral']];
const bqOf=(r,i)=>{const k=own(r,i),d=r.g[k]-r.g[1-k],w=wonR(r,i);return w?(d>=3?'buyuk':'galip'):r.g[0]===r.g[1]&&!r.pen?'berabere':d<=-3?'hezimet':'maglup'};
function pressAsk(S,f,quiet){if(!S.opt?.basin||quiet)return;for(const i of [f.h,f.a])if(!S.T[i].cpu)S.T[i].bs=S.res.length-1}
function pressAns(S,i,a){const t=S.T[i],r=S.res[t.bs];if(!r)return null;const q=BQ[bqOf(r,i)],ok=a===0||Math.random()<(a===1?.6:.5);delete t.bs;t.mo=a===0?.003:a===1?(ok?.01:-.007):ok?.015:-.015;
  const e=a===0?'Soyunma odası sakin.':ok?'Takım bu sözlerle havaya girdi!':'Sözler geri tepti, takım gerildi.';news(S,'b',`${t.n}: “${q[1][a]}” ${e}`);return{ok,e,mo:t.mo}}
