/* Fantezi ligi ve oylanan özellikler: şike, şaibe, gizli görev, basın toplantısı. Hepsi oda kaydı S üzerinde çalışır. */
const OPT={
  sure:['90 saniye seçim süresi','Oyuncu seçerken herkesin 90 saniyesi olur. Süre dolarsa oyuncuyu bilgisayar senin yerine seçer. Hayır çıkarsa süre olmaz, herkesin seçmesi beklenir. Oda kurucusu süreyi sonradan açıp kapatabilir.'],
  sike:['Şike','Maça çıkan menajer gizlice şike yapabilir, rakibinin performansı %3 düşer. Yakalanma ihtimali %50. Yakalanırsa sonraki maçta en iyi oyuncusunu kullanamaz.'],
  saibe:['Şaibe','Maçı izleyen menajer bir takıma şaibe karıştırabilir, o takımın performansı %2 düşer. Yakalanma ihtimali %30. Yakalanan, sonraki maçına %2 eksik çıkar.'],
  gorev:['Gizli görev','Herkese yalnızca kendisinin gördüğü bir görev verilir. Yapan ödül, süresinde yapamayan ceza alır.'],
  gel:['Oyuncu gelişimi','Reytingler kalıcı olarak değişir. İyi oynayan bir sezonda en fazla +3, kötü oynayan en fazla −3 alır. Gençler potansiyeline doğru büyür, yaşlananlar düşer, sonunda futbolu bırakır. Ağır sakatlık da futbolu bitirebilir.'],
  basin:['Maç sonu röportajı','Maçtan sonra gazeteciler sana soru sorar, cevap için 15 saniyen olur. Salon beğenirse alkışlar, beğenmezse yuhlar. Takımının morali buna göre değişir.']};
const LIMC=3,GOLD=250; // bir sezonda en fazla şike ve şaibe sayısı, başlangıç altını
const isCur=c=>/c$/.test(c||'');
/* ---- Fantezi fiyatları: en pahalı oyuncu 30 altın, havuzun en iyi 160 oyuncusunun ortalaması 9 altın ---- */
const prC={},PMAX=30,PAVG=9;
// Fiyat ölçeği asıl havuzdan çıkar: oyuncu geliştikçe pahalanır. Genç ve potansiyelliye küçük bir ek vardır
function price(p){const B=CATS[CAT].P;let c=prC[CAT];if(!c||c.p!==B){const o=B.map(x=>x.o).sort((a,b)=>b-a),mn=o[o.length-1],mx=o[0],f=(v,e)=>1+Math.round((PMAX-1)*Math.pow((v-mn)/(mx-mn||1),e));let a=.5,b=12;for(let i=0;i<24;i++){const e=(a+b)/2,m=o.slice(0,160).reduce((s,v)=>s+f(v,e),0)/Math.min(160,o.length);m>PAVG?a=e:b=e}c=prC[CAT]={p:B,f:v=>f(Math.max(v,mn),b)}}return p.pot>p.o&&p.age<=24?Math.min(45,c.f(p.o)+Math.round((c.f(p.pot)-c.f(p.o))*.25)):Math.min(45,c.f(p.o))}
const SQN=11+BENCH,sqN=t=>t.xi.filter(x=>x!=null).length+t.bench.length,slotsLeft=t=>Math.max(0,SQN-sqN(t)),hasK=t=>[...t.xi,...t.bench].some(x=>x!=null&&P[x].g==='K');
// p alınırsa kalan yerleri doldurmaya yetecek en az altın. Tek zorunluluk bir kaleci, gerisi en ucuz saha oyuncularıyla hesaplanır
const rsC=new WeakMap();
function reserve(t,p,free){let n=slotsLeft(t)-1,s=0;if(n<=0)return 0;let c=rsC.get(free);if(!c||c.P!==P){const L=g=>free.filter(q=>(q.g==='K')===g).map(price).sort((a,b)=>a-b);rsC.set(free,c={P,k:L(true),s:L(false)})}
  // p listeden düşülür: kendi fiyatından bir tane eksik sayılır
  const low=(L,own,m,pad)=>{const len=L.length-(own?1:0),d=Math.min(pad,Math.max(0,len-m)),sk=own?L.indexOf(price(p)):1e9;let v=0;for(let i=0;i<m;i++){const j=i+d;v+=L[j>=sk?j+1:j]??1}return v};
  if(p.g!=='K'&&!hasK(t)){s+=low(c.k,false,1,4);n--}return s+low(c.s,p.g!=='K',n,16)}
const freeNow=()=>{const u=new Set(S0().T.flatMap(squad));return P.filter(p=>!p.rt&&!u.has(p.id))};let S0=()=>({T:[]});
// Bütçe hiç aşılmaz. Payla uyan kimse kalmazsa o mevkinin en ucuzu alınır
// Aynı kulüpten en fazla 5 oyuncu. Yalnızca oyuncunun son kulübüne bakılır
const CLUBMAX=5,clubOf=p=>p.cl[p.cl.length-1],clubN=(t,p,no)=>[...t.xi,...t.bench].filter(id=>id!=null&&id!==no&&id!==p.id&&clubOf(P[id])===clubOf(p)).length,full=(t,p,no)=>t.au!=null&&clubN(t,p,no)>=CLUBMAX;
// Son yere kadar kalecisi olmayan takım son hakkında kaleci almak zorunda
const needK=(t,p)=>p.g!=='K'&&!hasK(t)&&slotsLeft(t)<=1;
// Yeni sezonda bıraktığın oyuncuyu aynı seçimde geri alamazsın
const relOf=(t,p)=>!!t.rel?.includes(p.id);
const canBuy=(t,p,free=freeNow())=>!relOf(t,p)&&!needK(t,p)&&(t.au==null||(!full(t,p)&&(price(p)<=t.au-reserve(t,p,free)||(price(p)<=t.au&&!free.some(q=>!relOf(t,q)&&!needK(t,q)&&!full(t,q)&&price(q)<price(p))))));
// Oyuncu neden alınamıyor? Alınabiliyorsa boş döner
const fullTx=p=>`Takımında zaten ${CLUBMAX} ${clubOf(p)} oyuncusu var, aynı takımdan daha fazla alamazsın.`;
function whyNot(t,p,free=freeNow()){if(canBuy(t,p,free))return'';if(relOf(t,p))return'Bu oyuncuyu sezon başında sen bıraktın, bu seçimde geri alamazsın.';if(needK(t,p))return'Kadronda kaleci yok, son hakkında bir kaleci almalısın.';if(full(t,p))return fullTx(p);const c=price(p);if(c>t.au)return`Fiyatı ${c} altın, sende ${t.au} altın var.`;
  const r=reserve(t,p,free);return`Fiyatı ${c} altın. Bunu alırsan kalan ${slotsLeft(t)-1} yerini dolduracak altının kalmaz. Şu an en fazla ${Math.max(1,Math.floor(t.au-r))} altınlık oyuncu alabilirsin.`}
// Takasta iki takım da bütçesinin içinde kalmalı
const noSwap=(t,out,inn)=>t.au==null?'':full(t,P[inn],out)?fullTx(P[inn]):price(P[inn])>t.au+price(P[out])?`Fiyatı ${price(P[inn])} altın, ${P[out].s} gidince ${t.au+price(P[out])} altının olur.`:'';
const poor=(t,out,inn)=>!!noSwap(t,out,inn);
const pay=(t,out,inn)=>{if(t.au!=null)t.au+=price(P[out])-price(P[inn])};
// Fantezide haftada en fazla 3 oyuncu değişir, serbest değişim ve takas birlikte sayılır
const SWAPS=3,swLeft=(S,i)=>S.opt?.fan?SWAPS-(S.win?.ch?.[i]||0):99,swUse=(S,i)=>{if(S.opt?.fan&&S.win)(S.win.ch??={})[i]=(S.win.ch[i]||0)+1};
const worthOf=t=>squad(t).reduce((s,id)=>s+price(P[id]),0);
function budgetPick(t,taken){const free=P.filter(p=>!taken.has(p.id)); // bilgisayar bütçesini kadroya yayar
  const xl=Math.min(slotsLeft(t),t.xi.filter(x=>x==null).length),n=slotsLeft(t),cap=xl?(t.au-2*(n-xl))/xl*1.9:t.au/n*1.5,tk=new Set(taken);for(const p of P)if(!tk.has(p.id)&&price(p)>Math.max(2,cap))tk.add(p.id);
  const g=xl?F[t.form].filter((_,i)=>t.xi[i]==null).map(s=>LINE[s[0]]):null,ok=P.filter(p=>!tk.has(p.id)&&(!g||g.includes(p.g))&&canBuy(t,p,free));
  if(ok.length&&(xl||ok.some(p=>p.g!=='K')))try{const id=autoPick(t,tk);if(P[id]&&canBuy(t,P[id],free))return id}catch(e){}
  const by=(a,b)=>price(a)-price(b);return(ok.sort((a,b)=>b.o-a.o)[0]||free.filter(p=>canBuy(t,p,free)).sort(by)[0]||free.filter(p=>!full(t,p)).sort(by)[0]).id}
/* ---- Gündem: odadaki son olaylar ---- */
const news=(S,k,t)=>{(S.fd??=[]).unshift([k,t,S.res.length]);S.fd.length=Math.min(S.fd.length,14)};
/* ---- Oylama ---- */
function startVote(S){S.opt=S.fan&&isCur(S.cat)?{fan:1}:{};S.vt={q:['sure','sike',...(S.T.length>2?['saibe']:[]),'gorev',...(isCur(S.cat)?['gel']:[]),'basin'],i:0,st:'v',b:{},log:[]};S.v='vote'}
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
// Maçtan sonra hocalara 15 saniyelik röportaj teklifi. Aynı anda oynanan haftada hepsi tek listede toplanır
function pressAsk(S,f,quiet,wk){if(!S.opt?.basin||quiet)return;const n=S.res.length-1,k=wk?'w'+f.r+(S.iv?.k==='w'+f.r?'':''):'m'+n;if(S.iv?.k!==k){S.T.forEach(t=>delete t.bs);S.iv={k,L:[],a:{}}}for(const i of [f.h,f.a])if(!S.T[i].cpu){S.T[i].bs=n;S.iv.L.push([i,n])}}
const ivWait=S=>S.iv?S.iv.L.map(x=>x[0]).filter(i=>!S.T[i].cpu&&S.iv.a[i]===undefined):[];
const pressSkip=(S,i)=>{if(!S.iv||S.iv.a[i]!==undefined)return false;S.iv.a[i]=0;delete S.T[i].bs;return true};
function pressAns(S,i,a){const t=S.T[i],r=S.res[t.bs];if(!r)return null;const q=BQ[bqOf(r,i)],ok=a===0||Math.random()<(a===1?.6:.5);delete t.bs;t.mo=a===0?.003:a===1?(ok?.01:-.007):ok?.015:-.015;
  const e=a===0?'Soyunma odası sakin.':ok?'Takım bu sözlerle havaya girdi!':'Sözler geri tepti, takım gerildi.';news(S,'b',`${t.n}: “${q[1][a]}” ${e}`);if(S.iv)S.iv.a[i]=[a,+ok];return{ok,e,mo:t.mo}}

/* ---- Maçın hikâyesi: kaydın kendisinden iki üç cümle ---- */
function storyOf(m,nm){const [a,b]=m.T,g=m.goals,o=[],G=[a.g,b.g],d=G[0]-G[1],pw=m.pen?(m.pen[0]>m.pen[1]?0:1):-1,W=d?(d>0?0:1):pw,K=W<0?-1:1-W,N=s=>nm(s),v1=x=>x.toFixed(1).replace('.',','),pl=id=>P[id].s;
  const red=m.log.filter(x=>x.k==='red'),subs=m.log.filter(x=>x.k==='sub'),L=g.map(x=>({...x})),run=[0,0];let low=0,win=null;for(const x of L){run[x.s]++;x.d=W<0?0:run[W]-run[K];low=Math.min(low,x.d)}
  if(W>=0&&d){let i=L.length-1;while(i>0&&L[i-1].d>0)i--;win=L[i]}
  const joker=L.map(x=>[x,subs.find(q=>q.s===x.s&&q.inn===x.id)]).filter(x=>x[1]).pop();
  if(!g.length&&!m.pen)o.push('İki takım da kaleyi bulamadı, gol sesi çıkmadı.');
  else if(d===0&&pw>=0)o.push(`Oyunda kazanan çıkmadı, penaltılarda ${N(W)} daha soğukkanlıydı.`);
  else if(d===0){const x=L[L.length-1];o.push(x.m>=80?`${N(x.s)} ${x.m}. dakikada ${pl(x.id)} ile puanı kurtardı.`:`Öne geçen skoru koruyamadı, ${pl(x.id)} ${x.m}. dakikada eşitliği getirdi.`)}
  else{const r=red.find(x=>x.s===K&&parseInt(x.m)<=win.m),j=joker&&joker[0].s===W&&joker[0].d<=2?joker:null;
    if(r&&L.filter(x=>x.s===W&&x.m>=parseInt(r.m)).length)o.push(`Maçı ${parseInt(r.m)}. dakikadaki kırmızı kart çevirdi: ${N(K)} eksik kalınca ${N(W)} golü buldu.`);
    else if(low<0)o.push(`${N(W)} geriden gelip kazandı, ${win.m}. dakikada ${pl(win.id)} ile öne geçti.`);
    else if(j)o.push(`Maçı değişiklik çevirdi: ${parseInt(j[1].m)}. dakikada giren ${pl(j[0].id)}, ${j[0].m}. dakikada golünü attı.`);
    else if(Math.abs(d)>=3)o.push(`${N(W)} maçı ${L.filter(x=>x.s===W)[1].m}. dakikadaki ikinci golle kopardı.`);
    else if(win.m>=78)o.push(`Düğümü ${win.m}. dakikada ${pl(win.id)} çözdü.`);
    else o.push(`${N(W)} ${win.m}. dakikada ${pl(win.id)} ile öne geçti ve bir daha bırakmadı.`)}
  const X=[a.xg,b.xg],tot=a.pos+b.pos||1,ps=[a.pos/tot*100,b.pos/tot*100],w=ps[0]>=ps[1]?0:1,pp=[power(a),power(b)],mw=pp[0].mid>=pp[1].mid?0:1,md=Math.abs(pp[0].mid-pp[1].mid),U=X[0]>=X[1]?0:1;
  if(W>=0&&d&&X[K]-X[W]>=.5)o.push(`Aslında ${N(K)} daha çok pozisyona girdi (gol beklentisi ${v1(X[K])}-${v1(X[W])}), ama ${N(W)} daha bitiriciydi.`);
  else if(ps[w]>=57)o.push(w===W?`${N(w)} topun %${Math.round(ps[w])}'ine sahip oldu ve oyunu yönetti.`.replace(/%(\d+)'ine/,'%$1 kadarına'):`Topun %${Math.round(ps[w])} kadarı ${N(w)} takımındaydı, ama ${W<0?'işe yaramadı':X[w]>X[1-w]?'son vuruşlarda isabet yoktu':'pozisyona dönmedi'}.`);
  else if(md>=3)o.push(`Orta sahada ${N(1-mw)} ezildi, ikinci topların çoğu ${N(mw)} takımına gitti.`);
  else if(Math.abs(X[0]-X[1])>=.6)o.push(`Net fırsatlarda ${N(U)} öndeydi, gol beklentisi ${v1(X[U])}-${v1(X[1-U])}.`);
  else o.push('Oyun dengeli geçti, farkı küçük ayrıntılar belirledi.');
  const c=K>=0?K:X[0]<=X[1]?0:1,t=m.T[c],on=t.xi.filter(x=>x!=null),tr=on.filter(x=>(t.cond[x]??100)<62),kp=m.T[1-c].xi[0],sv=m.log.filter(x=>x.k==='save'&&x.s===c).length,bad=on.filter(x=>P[x].g!=='K').sort((x,y)=>(t.r[x]??6.4)-(t.r[y]??6.4))[0];
  if(sv>=5&&kp!=null)o.push(`${N(c)} takımının ${sv} şutu kaleci ${pl(kp)} duvarına çarptı.`);
  else if(tr.length>=3)o.push(`${N(c)} takımında ${tr.length} oyuncu maçı bitkin bitirdi, değişiklikler daha erken gelebilirdi.`);
  else if(bad!=null&&(t.r[bad]??6.4)<5.8)o.push(`${N(c)} takımında ${pl(bad)} kötü günündeydi.`);
  return o.join(' ')}

/* ---- Yeni sezon: kadro taşınır, herkes oyuncu bırakır, boşalan yerler yeniden seçilir ---- */
const RELN=7,RELG=100;
const relSum=(S,ids)=>S.opt?.fan?ids.reduce((s,id)=>s+price(P[id]),0):ids.length;
// Emekli olanlar bırakılmış sayılır. Fantezide kadro değeri artmışsa bütçeye sığmak için daha fazla bırakmak gerekebilir
const relNeed=(S,t)=>{if(!S.opt?.fan)return Math.max(0,Math.min(RELN-(t.ret?.length||0),squad(t).length));const w=worthOf(t);return Math.max(0,Math.min(w,Math.max(RELG-(t.rv||0),S.dev?w-(t.tot-2*SQN):0)))};
const relAu=(S,t,ids)=>S.dev?t.tot-worthOf(t)+relSum(S,ids):t.au+relSum(S,ids);
// Bilgisayar (ya da süresi dolan) en az işine yarayanları bırakır. Fantezide pahalı ve ucuz karışık gider ki bütçe açılsın
function relBot(S,t){const n=relNeed(S,t),o=[],c=C[t.coach],v=id=>P[id].o+(P[id].pot>P[id].o?(P[id].pot-P[id].o)*.35:0)+planFit(c,P[id])*.8+(t.xi.includes(id)?3:0);let L=squad(t).slice().sort((a,b)=>v(a)-v(b));if(S.opt?.fan)L=L.map(id=>[id,(v(id)-price(P[id])*.55)+Math.random()*4]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);for(const id of L){if(relSum(S,o)>=n)break;o.push(id)}return o}
// ord: seçim sırası, geçen sezonun sonuncusu başta
function startRel(S,ord,ch){S.sn=(S.sn||1)+1;(S.past??=[]).push([S.sn-1,ch==null?'':S.T[ch].n]);S.past=S.past.slice(-20);seasonEnd(S);S.pl={};S.win=S.wv=S.iv=null;S.ro=ord;S.v='rel';S.T.forEach(t=>{for(const q of['ws','wa','auto','rel','rl','gv','bs','tr','inv','pen','tok'])delete t[q];t.mark=null;if(t.cpu)t.rl=relBot(S,t)})}
const relLeft=S=>S.T.map((t,i)=>t.rl?-1:i).filter(i=>i>=0);
const relOk=(S,t,ids)=>Array.isArray(ids)&&new Set(ids).size===ids.length&&ids.every(id=>squad(t).includes(id))&&relSum(S,ids)>=relNeed(S,t);
function relEnd(S){S.out=[];for(const t of S.T){const L=t.rl||relBot(S,t);if(t.au!=null)t.au=relAu(S,t,L);t.xi=t.xi.map(x=>L.includes(x)?null:x);t.bench=t.bench.filter(x=>!L.includes(x));
    // İlk 11'de kalan boşluklara yedekler geçmez, yerleri sen doldurursun
    t.rel=L;S.out.push(...L);delete t.rl;delete t.tot;delete t.rv;delete t.ret}
  if(S.dev)S.out.push(...S.dev.x.map((x,i)=>x[9]===S.dev.y?S.dev.n0+i:-1).filter(i=>i>=0))
  const left=S.T.map(slotsLeft),q=[];for(let r=0;left.some(n=>n>0);r++)for(const i of r%2?[...S.ro].reverse():S.ro)if(left[i]>0){left[i]--;q.push(i)}
  S.tq=q;S.ord=S.ro;delete S.ro;S.turn=0;S.lp=[];S.hist=[];S.lk=Math.random()*1e9|0;S.v='draft'}
