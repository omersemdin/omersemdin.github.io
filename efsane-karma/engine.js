// Maçlar tohumlu rastgelelikle oynanır: aynı tohum her telefonda aynı maçı üretir
let rng = Math.random;
const R = ()=>rng();
const seeded=(o,fn)=>{const old=rng;rng=()=>{let t=o.rs=(o.rs+0x6D2B79F5)|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};try{return fn()}finally{rng=old}};
const MAXSUB = 5, BENCH = 9, GF = {w:.9,wc:1,t:.76,tc:.72,pl:.93,plc:1,cl:.9,clc:1,kult:.73}; // GF: kategori başına gol dengesi
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const pickW = (arr,w)=>{let t=0;const ws=arr.map(x=>{const v=Math.max(0,w(x));t+=v;return v});let r=R()*t;for(let i=0;i<arr.length;i++){r-=ws[i];if(r<=0)return arr[i]}return arr[arr.length-1]};
const one = a=>a[R()*a.length|0];
const NEAR = {LB:['LM','CB','RB'],RB:['RM','CB','LB'],CB:['DM','LB','RB'],DM:['CM','CB'],CM:['DM','AM'],AM:['CM','ST','LW','RW'],LM:['LW','LB','RM'],RM:['RW','RB','LM'],LW:['LM','ST','RW','AM'],RW:['RM','ST','LW','AM'],ST:['LW','RW','AM'],GK:[]};
function fit(p,pos,flex=0){
  if((p.g==='K')!==(pos==='GK'))return .45;
  let v=.78;
  if(p.pos.includes(pos))v=1;
  else if(p.pos.some(x=>NEAR[x].includes(pos)))v=.95;
  else if(LINE[pos]===p.g)v=.9;
  return 1-(1-v)*(1-flex);
}
// Dizilişte birbirine yakın mevkiler arasındaki kimya bağları
const LINKS = {};
for(const k of Object.getOwnPropertyNames(F)){const s=F[k],set=new Set();
  const d=(a,b)=>Math.hypot(a[1]-b[1],(a[2]-b[2])*1.05);
  s.forEach((a,i)=>{const o=s.map((b,j)=>[j,d(a,b)]).filter(x=>x[0]!==i).sort((x,y)=>x[1]-y[1]);const lim=o[1][1]+.6;
    for(const [j,q] of o)if(q<=lim)set.add(Math.min(i,j)+'-'+Math.max(i,j))});
  LINKS[k]=[...set].map(x=>x.split('-').map(Number))}
const overlap=(a,b)=>Math.min(a.yr[1],b.yr[1])-Math.max(a.yr[0],b.yr[0]);
function link(a,b){
  let v=0;const o=overlap(a,b);
  if(a.nat===b.nat)v++;
  if(a.cl.some(c=>b.cl.includes(c)))v+=o>=4?2:1;
  if(!v&&o>=8)v=.5;
  return Math.min(2,v);
}
function planFit(c,p){
  if(!c)return 0;
  const w=c.w[p.g];let s=0,t=0;for(const k in w){s+=p.at[k]*w[k];t+=w[k]}
  return clamp(Math.round((s/t-(p.g==='K'?88:82)+ADJ)/3),-3,4);
}
// Hocanın kimyaya etkisi yalnızca oyun tarzından gelir, kulübü ve ülkesi sayılmaz
const styleFit=(c,p)=>{const f=planFit(c,p);return f>=4?2:f>=2?1:f<=-2?-1:0};
// xi: 11 oyuncu id'si (boşsa null)
// ov: {g:[herkese yeşil bağ veren], r:[herkese kırmızı bağ veren]}, cx: takım kimyasına ek
function chem(xi,form,ci,ov,cx=0){
  const c=ci==null?null:C[ci],sl=F[form],n=sl.map(()=>[0,0]);
  const links=LINKS[form].map(([i,j])=>{const a=P[xi[i]],b=P[xi[j]];if(!a||!b)return[i,j,-1];const v=ov?.r?.some(x=>x===a.id||x===b.id)?0:ov?.g?.some(x=>x===a.id||x===b.id)?2:link(a,b);n[i][0]+=v;n[i][1]++;n[j][0]+=v;n[j][1]++;return[i,j,v]});
  const per=xi.map((id,i)=>{const p=P[id];if(!p)return null;
    const ft=fit(p,sl[i][0],c?.m.flex);
    let v=2+(n[i][1]?5*Math.min(1,n[i][0]/n[i][1]/1.1):0)+(ov?.r?.includes(id)?0:styleFit(c,p))+(ft===1?1:0)+(c?.m.chem||0)+cx;
    if(c&&c.f.includes(bf(form)))v+=.5;
    return clamp(Math.round(v*(ft<.9?.6:1)),0,10)});
  const ok=per.filter(x=>x!=null);
  return{per,links,team:ok.length?Math.round(ok.reduce((a,b)=>a+b,0)/ok.length*10):0};
}
const KIMYA=.0045; // kimyanın bir puanı oyuncu gücünü yüzde kaç oynatır (önce .007 idi)
function effs(t,cond){
  const {xi,form}=t,ci=t.coach,c=ci==null?null:C[ci],ov=t.ov,ch=chem(xi,form,ci,ov,t.cx||0),sl=F[form],pm=c?(planMatch(t)-60)/40*1.2:0;
  const e=xi.map((id,i)=>{const p=P[id];if(!p)return null;
    let v=p.o*fit(p,sl[i][0],c?.m.flex)*(1+(ch.per[i]-5)*KIMYA)+(ov?.r?.includes(id)?-3:planFit(c,p)*.6+(ov?.g?.includes(id)?3:0))+pm+(t.roles?roleFit(p,sl[i][0],roleOf(t,i))*.5:0);
    v+=(t.fm?.[id]||0)*FORM;
    if(t.fresh?.includes(id))v+=c?.m.bench||0;
    v*=t.pf||1;
    if(cond)v*=1-(100-(cond[id]??100))*.0017;
    return v});
  if(c?.m.star){const top=e.map((v,i)=>[v||0,i]).sort((a,b)=>b[0]-a[0]).slice(0,3);for(const [,i] of top)if(e[i]&&!ov?.r?.includes(xi[i]))e[i]+=c.m.star}
  return{e,ch};
}
const WA={ST:1,LW:.9,RW:.9,AM:.75,LM:.55,RM:.55,CM:.35,DM:.15,LB:.25,RB:.25,CB:.05,GK:0},
WM={CM:1,DM:.9,AM:.8,LM:.7,RM:.7,LW:.3,RW:.3,ST:.15,LB:.4,RB:.4,CB:.2,GK:0},
WD={CB:1,LB:.8,RB:.8,DM:.6,CM:.3,LM:.25,RM:.25,AM:.1,LW:.05,RW:.05,ST:.02,GK:0};
// mark: rakibin özel markaj uyguladığı oyuncu
function power(t,cond,mark){
  const {e,ch}=effs(t,cond),sl=F[t.form];
  if(mark!=null){const k=t.xi.indexOf(mark);if(k>0)e[k]-=5}
  if(t.mark!=null){const k=sl.findIndex(([p],i)=>e[i]&&(p==='DM'||p==='CM'));if(k>0)e[k]-=3}
  const f=(W,base,n)=>{let s=0,q=0;sl.forEach(([p],i)=>{const w=Math.max(0,W[p]+(e[i]&&t.roles?ROLES[RG[p]][roleOf(t,i)][1][n]*.8:0));s+=(e[i]??45)*w;q+=w});return s/q+(q-base)*2.6};
  return{att:f(WA,4.1,0),mid:f(WM,4.75,1),def:f(WD,4.85,2),gk:e[0]??45,e,ch};
}
// Hücum yönünde kendi kanadın ile rakip savunmanın farkı
function flank(A,ea,B,eb,z){
  const avg=(s,e,fn)=>{let a=0,n=0;F[s.form].forEach(([p,x,y],i)=>{const w=fn(p,x,y);if(w&&e[i]){a+=e[i]*w;n+=w}});return n?a/n:70};
  const zone=x=>z===2?(x>30&&x<70):z===1?x<=30:x>=70;
  return avg(A,ea,(p,x,y)=>zone(x)&&y>25?1:0)-avg(B,eb,(p,x,y)=>zone(100-x)&&y>10&&y<60?1:0);
}
// Oyuncuları dizilişe en verimli şekilde yerleştir
function arrange(ids,form,ci){
  const sl=F[form],fx=ci==null?0:C[ci].m.flex,xi=sl.map((_,i)=>ids[i]??null);
  const val=(id,i)=>id==null?0:P[id].o*Math.pow(fit(P[id],sl[i][0],fx),2)*(LINE[sl[i][0]]===P[id].g?1.02:1);
  for(let go=true,n=0;go&&n<30;n++){go=false;
    for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)
      if(val(xi[i],j)+val(xi[j],i)>val(xi[i],i)+val(xi[j],j)+.01){[xi[i],xi[j]]=[xi[j],xi[i]];go=true}}
  return xi;
}
const canUse=(ids,form)=>['K','D','O','F'].every(g=>ids.filter(i=>P[i].g===g).length<=F[form].filter(s=>LINE[s[0]]===g).length);

/* ---------- Maç motoru ---------- */
const MENT={'-2':[.58,.6],'-1':[.77,.79],0:[1,1],1:[1.21,1.2],2:[1.4,1.46]},PRESS={'-1':[-.08,1.05,.78],0:[0,1,1],1:[.09,.92,1.38]};
function newSide(t,i,x={}){return{pf:x.pf||1,fo:x.fo||{},fm:{},late:x.late??null,c0:{...x.cond},ov:x.ov||null,fx:x.fx||[],cx:0,mn:{},i,xi:[...t.xi],bench:[...t.bench],form:t.form,coach:t.coach,ment:t.ment,press:t.press,tk:{...t.tk},roles:t.roles?[...t.roles]:null,sp:{...t.sp},mark:t.mark??null,cpu:t.cpu,cond:{...x.cond},y:{},r:{},off:[],fresh:[],subs:0,g:0,sh:0,on:0,xg:0,pos:0,foul:0,cor:0}}
// Günlük form: sezon formu ve biraz şans. -1 kötü gün, +1 harika gün. Kaleciler çok daha az etkilenir
const FORM=4,dayForm=M=>M.T.forEach(s=>{for(const id of [...s.xi,...s.bench])if(id!=null)s.fm[id]=Math.round(clamp((s.fo[id]||0)*.5+(R()+R()+R()-1.5)*.9,-1,1)*(P[id].g==='K'?.35:1)*100)/100});
function newMatch(ta,a,tb,b,ko,seed=Math.random()*2**31|0,ha=false,x=null){const o={rs:seed};return seeded(o,()=>{Object.assign(o,{ha,ref:x?.ref??3,...(x?.car?{car:1}:{}),inj:[],pw:null,so:null,n:0,g:0,gp:[],T:[newSide(ta,a,x?.s?.[0]),newSide(tb,b,x?.s?.[1])],m:0,p:1,add:1+(R()*3|0),ko,poss:0,log:[],goals:[],done:false,pen:null});dayForm(o);return o})}
const LIM={1:45,2:90,3:105,4:120};
const nm=id=>P[id].s;
const bump=(s,id,v)=>{s.r[id]=(s.r[id]??6.4)+v};
function step(M){M.rs??=Math.random()*2**31|0;return seeded(M,()=>stepIn(M))}
function stepIn(M){
  if(M.pw)return[]; // penaltı kararı bekleniyor
  if(!M.done)M.n=(M.n||0)+1;
  const ev=[],push=(k,s,t,x)=>{const o={k,s,t,m:M.m>LIM[M.p]?LIM[M.p]+'+'+(M.m-LIM[M.p]):''+M.m,sc:[M.T[0].g,M.T[1].g],...x};ev.push(o);M.log.push(o);return o};
  if(M.done)return ev;
  if(M.so){kickSetup(M,push);return ev}
  if(M.m>=LIM[M.p]+M.add){
    if(M.p===1)push('info',-1,'Devre arası.');
    else if(M.p===2||M.p===4){
      if(M.ko&&M.T[0].g===M.T[1].g){
        if(M.p===4){push('info',-1,'Uzatmalar da yetmedi. PENALTILAR!');M.so={r:0,i:0,n:[0,0]};M.pen=[0,0];return ev}
        push('info',-1,'Normal süre bitti, eşitlik bozulmadı. Uzatmalara gidiyoruz!');
      }else{M.done=true;push('end',-1,'Hakem son düdüğü çaldı. Maç bitti!');return ev}
    }else push('info',-1,'Uzatmanın ilk yarısı bitti.');
    M.T.forEach((s,i)=>{if(s.tmp!=null){const k=s.xi.indexOf(null);if(k>=0)s.xi[k]=s.tmp;else s.bench.push(s.tmp);push('back',i,`${nm(s.tmp)} tedavisini tamamladı, ikinci yarıda sahada.`);s.tmp=null}});
    M.m=LIM[M.p];M.p++;if(M.p<4)M.g=M.n;M.add=M.p>2?1:2+(R()*4|0);
    for(const s of M.T)for(const id of s.xi)if(id!=null)s.cond[id]=Math.max(s.cond[id]??100,Math.min(100,(s.cond[id]??100)+(M.p===2?7:3)));
    M.poss=M.p%2?0:1;return ev;
  }
  M.m++;
  if(M.m===1)push('info',-1,'Maç başladı!');
  const S=M.T,pw=S.map((s,i)=>power(s,s.cond,S[1-i].mark)),cm=S.map(s=>C[s.coach].m);
  S.forEach((s,i)=>{for(const id of s.xi)if(id!=null)s.cond[id]=Math.max(25,(s.cond[id]??100)-(.20+(100-ADJ-P[id].at[P[id].g==='K'?4:5])*.007)*(P[id].g==='K'?.3:1)*(cm[i].tire||1)*PRESS[s.press][2]*(1+tk(s,'tempo')*.1+tk(s,'trans')*.08+tk(s,'line')*.03))});
  S.forEach((s,i)=>{for(const id of s.xi)if(id!=null){s.mn[id]=(s.mn[id]||0)+1;bump(s,id,(s.fm[id]||0)*.011+(R()-.5)*.05)}
    if(M.p===1&&M.m===40&&s.fx.includes('out5')){const on=s.xi.map((id,k)=>[id,k]).filter(([id,k])=>id!=null&&k);if(on.length){const [id,k]=one(on);s.xi[k]=null;s.tmp=id;push('out5',i,`Adam eksiltme! ${nm(id)} sakatlandı, takımı ilk yarıyı bir kişi eksik bitirecek.`,{id})}}
    if(M.m===25&&M.p===1&&M.ref<=2&&tk(s,'tackle')<0){s.cx-=1;push('chem',i,'Hakem düdük çalmıyor, yumuşak kalan takım ikili mücadelelerde eziliyor. Kimya bozuldu.')}
    if(R()<.0015*(1+Math.max(0,tk(S[1-i],'tackle'))*.35))injury(M,i,push)});
  S.forEach((s,i)=>{if(s.cpu)cpuTactics(M,i,push)});
  const pa=paOf(S,pw,cm);
  const a=R()<pa?0:1,b=1-a,A=S[a],B=S[b];A.pos++;M.poss=a;
  const q=qOf(M,a,pw,cm);
  if(R()<Math.min(q,.6))shot(M,a,pw,cm,push);
  else if(R()<.27*(cm[b].foul||1)*(1+B.press*.2+tk(B,'tackle')*.35)*(1+(M.ref-3)*.12)*(B.fx.includes('meler')?1.25:1))foul(M,b,push);
  return ev;
}
// Topa sahip olma payı ve bir dakikada pozisyon bulma ihtimali
const paOf=(S,pw,cm)=>1/(1+Math.exp(-((pw[0].mid-pw[1].mid)*.055+(cm[0].poss||0)-(cm[1].poss||0)+PRESS[S[0].press][0]-PRESS[S[1].press][0]+keep(S[0])-keep(S[1]))));
function qOf(M,a,pw,cm){const b=1-a,A=M.T[a],B=M.T[b];
  const lead=A.g-B.g;
  let q=.2*GF[CAT]*(M.ha?a?.98:1.02:1)*Math.exp((pw[a].att-pw[b].def)*.035)*MENT[A.ment][0]*MENT[B.ment][1]*PRESS[B.press][1]*(cm[a].att||1)*(cm[b].def||1)*(cm[b].open||1)*insQ(A,B,pw[a],pw[b]);
  if(cm[a].counter)q*=1+cm[a].counter*(1+(B.ment>0?1:0)+(cm[b].open?1:0));
  if(cm[a].late&&M.m>=75&&lead<=0)q*=1+cm[a].late;
  if(cm[b].lead&&lead<0)q*=cm[b].lead;
  const tot=x=>x.att+x.mid+x.def;
  if(cm[a].under&&tot(pw[a])<tot(pw[b]))q*=cm[a].under;
  if(M.m>85)q*=1.12;
  if(A.fx.includes('kadi'))q*=.955;if(B.fx.includes('kadi'))q*=1.045;
  return q}
// Talimatların topa sahip olmaya etkisi
function keep(s){const ps=s.xi.filter(x=>x!=null&&P[x].g!=='K'),pas=ps.reduce((a,x)=>a+P[x].at[2],0)/(ps.length||1)-(77-ADJ);
  return -tk(s,'tempo')*.05+(tk(s,'pass')<0?.03+pas*.01:tk(s,'pass')>0?-.06:0)+tk(s,'line')*.05+tk(s,'trans')*.04-tk(s,'width')*.02}
function insQ(A,B,pa,pb){
  let q=(1+tk(A,'tempo')*.07)*(1-tk(B,'line')*.04)*(tk(B,'trans')<0?.95:1)*(1-tk(B,'tackle')*.04);
  if(tk(A,'pass')>0)q*=tk(B,'line')>0?1.14:1.02;           // uzun top öne çıkan hattın arkasına düşer
  if(tk(A,'pass')<0&&B.press>0)q*=.95;                      // yüksek pres kısa pası bozar
  if(tk(B,'trans')>0&&(tk(A,'pass')>0||tk(A,'tempo')>0))q*=1.08; // karşı presi geçen hızlı takım
  if(tk(A,'width')>0&&tk(B,'width')<0)q*=1.06;
  if(tk(A,'width')<0&&tk(B,'width')>0)q*=1.03;
  const z=tk(A,'focus');if(z)q*=clamp(.98*Math.exp(flank(A,pa.e,B,pb.e,z)*.016),.8,1.25);
  return q;
}
const KND=['in','out','head','one','fk','pen'],KBS={in:.125,out:.042,head:.1,one:.33,fk:.075,pen:.77};
const kindW=(M,A,B,ca)=>({in:44*(1-tk(A,'width')*.12),out:25*(1+(tk(B,'line')<0?.35:0)),head:15*(ca.set||1)*(1+tk(A,'width')*.4)*(tk(A,'pass')>0?1.15:1),one:11*(1+(ca.counter||0)*2)*(tk(B,'line')>0?1.55:tk(B,'line')<0?.6:1)*(tk(A,'pass')>0?1.25:1)*(B.roles&&roleOf(B,0)===1?.85:1),fk:4*(ca.set||1),pen:1.5*(1+(M.ref-3)*.18)*(B.fx.includes('meler')?1.25:1)});
function shot(M,a,pw,cm,push){
  const b=1-a,A=M.T[a],B=M.T[b],sl=F[A.form];
  const on=A.xi.map((id,i)=>({id,i,pos:sl[i][0]})).filter(x=>x.id!=null&&x.pos!=='GK');
  if(!on.length)return;
  const at=(x,k)=>P[x.id].g==='K'?30:P[x.id].at[k];
  const kind=pickW(KND,k=>kindW(M,A,B,cm[a])[k]);
  const SW={ST:5,LW:4,RW:4,AM:3,LM:2,RM:2,CM:1.5,DM:.7,LB:.5,RB:.5,CB:.25};
  const rl=x=>A.roles?ROLES[RG[x.pos]][roleOf(A,x.i)][3]:[1,1],tid=k=>on.find(x=>x.id===taker(A,k));
  let sh;
  if(kind==='pen'||kind==='fk')sh=tid(kind==='pen'?'pk':'fk')||on[0];
  else if(kind==='head')sh=pickW(on,x=>({ST:5,CB:2.5}[x.pos]||1)*Math.pow(at(x,5)/80,3)*Math.sqrt(rl(x)[0]));
  else sh=pickW(on,x=>SW[x.pos]*Math.pow(at(x,1)/85,3)*(kind==='out'&&x.pos!=='ST'?1.6:1)*Math.pow(pw[a].e[x.i]/90,2)*rl(x)[0]);
  if(kind==='pen'){ // atış, köşe seçimleri gelince resolvePen ile sonuçlanır
    const vic=pickW(on,x=>SW[x.pos]).id,df=B.xi.map((id,i)=>({id,p:F[B.form][i][0]})).filter(x=>x.id!=null&&x.p!=='GK'),f=df.length?pickW(df,x=>({CB:4,LB:2,RB:2,DM:2}[x.p]||.5)).id:null;
    if(R()<.4)push('var',a,one([`${nm(vic)} ceza sahasında yerde! VAR uyardı, hakem monitöre gidiyor...`,'VAR incelemesi: ceza sahasında elle oynama var mı? Hakem pozisyonu izliyor...']),{vic,f});
    M.pw={s:a,sh:sh.id};push('pen',a,`PENALTI! ${f!=null?nm(f)+', '+nm(vic)+' oyuncusunu düşürdü.':''} Topun başında ${nm(sh.id)}.`,{sh:sh.id,vic,f});B.foul++;
    if(f!=null&&R()<.3*(1+(M.ref-3)*.2)&&!B.y[f]){B.y[f]=1;push('yellow',b,`Penaltıya sebep olan ${nm(f)} sarı kart gördü.`,{id:f})}
    return}
  let as=kind==='fk'?null:R()<.84?pickW(on.filter(x=>x!==sh).concat(on.length<2?[sh]:[]),x=>Math.pow(at(x,2)/80,5)*(WM[x.pos]+WA[x.pos])*rl(x)[1]):null;
  const corner=kind==='head'&&R()<.45;if(corner){const c=tid('ck');if(c&&c!==sh)as=c;A.cor++}
  const base=KBS[kind]*(kind==='pen'?1:.75+R()*.5);
  const skill=kind==='head'?(at(sh,5)*.6+at(sh,1)*.4):at(sh,1);
  const e=pw[a].e[sh.i];
  const q=clamp(base*(kind==='pen'?1:Math.exp((skill-88+ADJ)*.02+(e-91+ADJ)*.018+(corner&&as?(at(as,2)-85+ADJ)*.012:0)))*Math.exp(-(pw[b].gk-93+ADJ)*.022),.01,.92);
  A.sh++;A.xg+=q;
  const s=nm(sh.id),k=B.xi[0]!=null?nm(B.xi[0]):'Kaleci',p=as&&nm(as.id);
  const intro=kind==='pen'?`PENALTI! Topun başında ${s}.`:kind==='fk'?`Tehlikeli yerden serbest vuruş. ${s} geliyor...`:
    kind==='one'?one(p?[`${p} savunmanın arkasına bıraktı, ${s} kaleciyle karşı karşıya!`,`Harika ara pas ${p} imzalı, ${s} bir anda boşta!`]:[`${s} iki kişiyi geçti, kaleciyle baş başa!`,`${s} topu kaptı, önünde sadece kaleci var!`]):
    kind==='head'?one(p?[corner?`Korner, topun başında ${p}. ${s} kafayı vuruyor!`:`${p} ortaladı, ${s} yükseliyor!`]:[`Karambolde ${s} kafayı vuruyor!`]):
    kind==='out'?one([`${s} uzaktan denedi!`,`${s} ceza sahası dışından vuruyor!`,`Savunma açılmıyor, ${s} şansını uzaktan deniyor!`]):
    one(p?[`${p} çevirdi, ${s} vuruyor!`,`${p} ve ${s} verkaça girdi, şut geliyor!`,`${p} ceza sahasında ${s} ile buluşturdu!`]:[`${s} çalımla ceza sahasına girdi, vuruyor!`,`Seken top ${s} önünde, vurdu!`]);
  const x={sh:sh.id,as:as?.id??null,kind,lat:18+R()*64,xg:q};
  const r=R();
  if(A.fx.includes('altin')&&R()<.1){bump(A,sh.id,.05);push('post',a,intro+' Hamit Altıntop laneti: top yine direkte!',x);return}
  if(r<q&&kind!=='pen'&&R()<.13){
    const why=one(['ofsayt şüphesi','gol öncesi faul şüphesi','elle oynama şüphesi','top çizgiyi geçti mi']);
    push('var',a,`${intro} Top ağlarda! Ama VAR devrede: ${why}...`,{...x,inn:1});
    if(R()<.5){A.vr=(A.vr||0)+1;A.sh--;A.xg-=q;push('varno',a,why==='ofsayt şüphesi'?'Çizgi çekildi: OFSAYT! Gol iptal.':why==='top çizgiyi geçti mi'?'Top çizgiyi tam geçmemiş. Gol yok!':'Hakem monitörden döndü: GOL İPTAL!',{});return}
    A.g++;A.on++;goalDone();push('goal',a,`VAR onayladı, GOL! ${s} skoru yazdırdı.`,{rp:rpOf(M,{...x,s:a,t:intro})});return;
  }
  function goalDone(){bump(A,sh.id,1.15);if(as)bump(A,as.id,.7);A.xi.forEach(id=>id!=null&&bump(A,id,.08));B.xi.forEach(id=>id!=null&&bump(B,id,P[id].g==='K'||P[id].g==='D'?-.2:-.06));M.goals.push({id:sh.id,as:as?.id??null,s:a,m:M.m,pen:kind==='pen'})}
  if(r<q){A.g++;A.on++;goalDone();
    push('goal',a,intro+' '+one(['GOOOL!','Ağlarda! GOL!','Top filelerle buluştu, GOL!',`GOL! ${k} çaresiz kaldı.`]),{...x,rp:rpOf(M,{...x,s:a,t:intro})});
  }else{
    const z=R();
    if(kind==='pen'){if(z<.7){A.on++;bump(B,B.xi[0]??sh.id,.9);push('save',a,`${intro} ${k} kurtardı!`,x)}else push('miss',a,`${intro} Dışarı! Kaçırdı!`,x);bump(A,sh.id,-.6)}
    else if(z<.36){A.on++;if(B.xi[0]!=null)bump(B,B.xi[0],.22);bump(A,sh.id,.06);if(R()<.45)A.cor++;push('save',a,intro+' '+one([`${k} çeldi!`,`${k} uçtu ve kurtardı!`,`${k} gole izin vermedi.`,`${k} iki hamlede kontrol etti.`]),x)}
    else if(z<.42){bump(A,sh.id,.05);push('post',a,intro+' '+one(['Direk! İnanılmaz!','Top direkten döndü!']),x)}
    else if(z<.68){A.cor+=R()<.5?1:0;const ds=B.xi.filter((id,i)=>id!=null&&LINE[F[B.form][i][0]]==='D');if(ds.length){const d=one(ds);bump(B,d,.14);push('block',a,`${intro} ${nm(d)} araya girdi!`,x)}else push('miss',a,intro+' Dışarı.',x)}
    else{bump(A,sh.id,-.07);push('miss',a,intro+' '+one(['Az farkla auta.','Üstten dışarı.','Çerçeveyi bulamadı.','Yandan auta gitti.']),x)}
  }
}
function foul(M,b,push){
  const B=M.T[b];B.foul++;
  const on=B.xi.map((id,i)=>({id,pos:F[B.form][i][0]})).filter(x=>x.id!=null&&x.pos!=='GK');if(!on.length)return;
  const f=pickW(on,x=>({CB:2,DM:3,CM:2,LB:1.6,RB:1.6}[x.pos]||.8)*(B.y[x.id]?.1:1)).id,r=R();
  // Kırmızı kart nadirdir. Takım bir kişi eksildikten sonra çok daha seyrek çıkar, bir takım en fazla iki kırmızı görür
  const rd=B.rd|0,rk=rd>1?0:rd?.12:1,vb=1-.003*rk,yl=(.17+tk(B,'tackle')*.035)*(1+(M.ref-3)*.15),y2=rk?yl*rk*.65:-1,dr=.0025*(1+(M.ref-3)*.25)*rk;
  if(r>=vb){push('var',b,`VAR hakemi çağırdı: ${nm(f)} için kırmızı kart ihtimali...`,{});if(R()<.5){push('varno',b,B.y[f]?`Hakem monitörden döndü, kırmızı kart yok. ${nm(f)} oyunda kalıyor.`:`Hakem monitörden döndü, ${nm(f)} için karar sarı kart.`,{yc:B.y[f]?0:1});if(!B.y[f]){B.y[f]=1;bump(B,f,-.25)}return}}
  if(r>=vb||r<dr||(r<y2&&B.y[f])){const two=r<vb&&r>=dr;B.rd=rd+1;B.xi[B.xi.indexOf(f)]=null;B.off.push(f);bump(B,f,-1.5);push('red',b,two?`İkinci sarıdan KIRMIZI! ${nm(f)} oyun dışı!`:`Direkt KIRMIZI KART! ${nm(f)} takımını eksik bıraktı!`,{id:f})}
  else if(r<yl&&!B.y[f]){B.y[f]=1;bump(B,f,-.25);push('yellow',b,`Sert müdahale, ${nm(f)} sarı kart gördü.`,{id:f});if(M.ref>=4&&tk(B,'tackle')>0&&B.cx>-2){B.cx-=.5;if(B.cx===-.5)push('chem',b,'Hakem sert oyuna göz yummuyor, takımın sinirleri gerildi. Kimya düşüyor.')}}
}
function sub(M,i,out,inn,push){
  const s=M.T[i],k=s.xi.indexOf(out);if(s.subs>=MAXSUB||k<0||!s.bench.includes(inn)||M.done||(inn===s.late&&M.p<2))return false;
  s.xi[k]=inn;s.bench=s.bench.filter(x=>x!==inn);s.off.push(out);s.fresh.push(inn);if(s.roles)s.roles[k]=bestRole(P[inn],F[s.form][k][0]);s.subs++;s.cond[inn]=s.c0[inn]??100;s.r[inn]=6.4;
  const o={k:'sub',s:i,inn,out,t:`Değişiklik: ${nm(inn)} girdi, ${nm(out)} çıktı.`,m:''+Math.min(M.m,LIM[M.p]),sc:[M.T[0].g,M.T[1].g]};
  if(push)push('sub',i,o.t,{inn,out});else M.log.push(o);return o;
}
function cpuTactics(M,i,push){
  const s=M.T[i],d=s.g-M.T[1-i].g;
  if(M.m===66||M.m===80)s.ment=d<0?(M.m===80?2:1):d>0&&M.m===80?-1:s.ment;
  if([57,64,70,77,83].includes(M.m)&&s.bench.length){
    let best=null;s.xi.forEach((id,k)=>{if(id==null||k===0)return;const pos=F[s.form][k][0];const cur=P[id].o*fit(P[id],pos)*(1-(100-s.cond[id])*.0032)-(s.y[id]?1.5:0)+((s.r[id]??6.4)-6.4)*1.5;
      for(const n of s.bench){const g=P[n].o*fit(P[n],pos)-cur;if(!best||g>best[0])best=[g,id,n]}});
    if(best&&best[0]>1)sub(M,i,best[1],best[2],push)}
}
// Dayanıklılık: 0 kırılgan, 1 normal, 2 dirençli
const DURN=['Kırılgan','Normal','Dirençli'],LOSS=[6,4.5,3];
const dur=p=>{let h=3;for(const c of p.n)h=(h*33+c.charCodeAt(0))>>>0;const z=(p.g==='K'?1.4:(p.at[5]+ADJ-82)/7)+(h%9-4)/3;return z>.75?2:z<-.75?0:1};
function injury(M,i,push){
  const s=M.T[i],on=s.xi.map((id,k)=>({id,k})).filter(x=>x.id!=null);if(on.length<8)return;
  const {id,k}=pickW(on,x=>[2.2,1.1,.5][dur(P[x.id])]*(1+(100-(s.cond[x.id]??100))/45)*(x.k?1:.35)),r=R();
  const n=r<.4?0:r<.72?1:r<.88?2+(R()*2|0):r<.96?4+(R()*3|0):r<.985||!M.car?99:999;M.inj.push({id,s:i,n});
  if(!n){s.cond[id]=Math.max(25,(s.cond[id]??100)-12);push('inj',i,`${nm(id)} darbe aldı ama oyuna devam ediyor. Enerjisi düştü.`,{id,n});return}
  const w=n>900?'Futbolu bırakmak zorunda kaldı!':n>90?'Sezonu kapattı!':`${n} maç yok.`;let best=null;
  if(s.subs<MAXSUB)for(const b of s.bench){if(b===s.late&&M.p<2)continue;const v=P[b].o*fit(P[b],F[s.form][k][0]);if(!best||v>best[0])best=[v,b]}
  push('inj',i,`${nm(id)} sakatlandı ve devam edemiyor. ${w}`,{id,n});
  if(best)sub(M,i,id,best[1],push);else{s.xi[k]=null;s.off.push(id);push('note',i,'Yedek ya da değişiklik hakkı kalmadı, takım eksik devam ediyor.')}
}
/* ---------- Penaltı: atan ve tutan köşe seçer (0 sol, 1 orta, 2 sağ), seçilmeyen rastgele ---------- */
function penChance(M,s,sh,z,k){const g=M.T[1-s].xi[0],sk=(P[sh].at[1]-88+ADJ)*.004,gk=((g!=null&&P[g].g==='K'?P[g].at[0]:55)-93+ADJ)*.007;return z===k?clamp((z===1?.2:.36)+sk-gk,.08,.6):clamp(.94+sk*.6,.85,.98)}
function resolvePen(M,z,k){return seeded(M,()=>{
  const w=M.pw;if(!w)return[];M.pw=null;const ev=[],push=(k,s,t,x)=>{const o={k,s,t,m:M.m>LIM[M.p]?LIM[M.p]+'+'+(M.m-LIM[M.p]):''+M.m,sc:[M.T[0].g,M.T[1].g],...x};ev.push(o);M.log.push(o);return o};
  z=[0,1,2].includes(z)?z:pickW([0,1,2],x=>[2,1,2][x]);k=[0,1,2].includes(k)?k:pickW([0,1,2],x=>[2,1,2][x]);
  const a=w.s,A=M.T[a],B=M.T[1-a],s=nm(w.sh),g=B.xi[0]!=null?nm(B.xi[0]):'Kaleci',Z=['sol','orta','sağ'],post=A.fx.includes('altin')&&R()<.1,ok=!post&&R()<penChance(M,a,w.sh,z,k),how=ok?'goal':post?'post':z===k?'save':'miss';
  const tx=ok?(z===k?`${g} doğru köşedeydi ama yetişemedi!`:`${g} ters köşede kaldı!`):how==='save'?`${g} köşeyi bildi ve kurtardı!`:how==='post'?'Direkten döndü!':'Dışarı attı!',x={sh:w.sh,z,zk:k,kind:'pen',how};
  if(w.so){const sc=M.pen,S=M.so;S.n[a]++;if(ok)sc[a]++;push('pk',a,`${s} ${Z[z]} tarafa vurdu. ${ok?'GOL! ':''}${tx}`,{...x,ok,pens:[...sc]});
    const left=q=>Math.max(0,5-S.n[q]);if(S.r<5?(sc[0]>sc[1]+left(1)||sc[1]>sc[0]+left(0)):(a===1&&sc[0]!==sc[1])){M.done=true;push('end',-1,`Penaltılar sonunda ${sc[0]}-${sc[1]}! Maç bitti.`,{pens:[...sc]})}
    else if(a===1){S.r++;S.i=0;if(S.r>25){sc[0]++;M.done=true;push('end',-1,'Penaltılar bitti.',{pens:[...sc]})}}else S.i=1;
    return ev}
  A.sh++;A.xg+=.77;
  if(ok){A.g++;A.on++;bump(A,w.sh,1);A.xi.forEach(id=>id!=null&&bump(A,id,.08));B.xi.forEach(id=>id!=null&&bump(B,id,-.08));M.goals.push({id:w.sh,as:null,s:a,m:M.m,pen:true})}
  else{bump(A,w.sh,-.6);if(how==='save'){A.on++;if(B.xi[0]!=null)bump(B,B.xi[0],.9)}}
  push(ok?'goal':how,a,`${s} ${Z[z]} tarafa vurdu. ${ok?'GOL! ':''}${tx}`,ok?{...x,rp:rpOf(M,{...x,s:a,t:''})}:x);return ev})}
function kickSetup(M,push){const S=M.so,i=S.i,t=M.T[i],L=t.xi.filter(id=>id!=null&&P[id].g!=='K').sort((x,y)=>P[y].at[1]-P[x].at[1]),tq=taker(t,'pk'),ord=[tq,...L.filter(x=>x!==tq)].filter(x=>x!=null),id=ord[S.r%ord.length];M.pw={s:i,sh:id,so:1};push('pkw',i,`${S.r+1}. penaltı, topun başında ${nm(id)}.`,{sh:id,pens:[...M.pen]})}
// Maçı görüntüsüz sonuna kadar oynat
function runOut(M){while(!M.done)M.pw?resolvePen(M):step(M);return M}
const facts=M=>{const n=k=>M.log.filter(o=>o.k===k).length;return{g:M.T.map(s=>s.g),c:n('yellow')+n('red')+M.log.filter(o=>o.yc).length,pen:n('pen')>0?1:0,red:n('red')>0?1:0,vr:n('var')>0?1:0}};
function motm(M){let b=null;M.T.forEach((s,i)=>{for(const id in s.r){const v=s.r[id]+(s.g>M.T[1-i].g?.3:0);if(!b||v>b.v)b={v,id:+id,s:i}}});return b}
// Golün tekrarı için o anki dizilişler
const rpOf=(M,o)=>({...o,k:'goal',L:M.T.map(s=>({xi:[...s.xi],form:s.form}))});
/* ---------- Bilgisayar seçimi ---------- */
// Kadro tamamlanınca hocanın planını ve en uygun rolleri yükle
function initTac(t){setPlan(t,C[t.coach].k);t.roles=autoRoles(t);t.sp={};t.mark=null}
function autoCoach(taken){return pickW(C.filter(c=>!taken.includes(c.id)),()=>1).id}
function autoPick(t,taken,noise=2.5){
  const free=P.filter(p=>!taken.has(p.id)),c=C[t.coach];let best=null;
  if(t.xi.includes(null)){
    const now=t.xi;
    for(const p of free){let bv=0;
      F[t.form].forEach(([pos],i)=>{if(now[i]==null&&LINE[pos]===p.g){
        let l=0,n=0;for(const [a,b] of LINKS[t.form]){const o=a===i?b:b===i?a:-1;if(o>=0&&now[o]!=null){l+=link(p,P[now[o]]);n++}}
        const v=p.o*fit(p,pos,c.m.flex)+planFit(c,p)*.8+(n?l/n*3:1)+styleFit(c,p)*.5;if(v>bv)bv=v}});
      if(!bv)continue;bv+=R()*noise-(p.g==='K'?2.5:0);if(!best||bv>best[0])best=[bv,p.id]}
  }else for(const p of free){if((p.g==='K')!==(!t.bench.some(b=>P[b].g==='K')&&free.some(q=>q.g==='K')&&t.bench.length>1))continue;const same=t.bench.filter(b=>P[b].g===p.g).length;const v=p.o+planFit(c,p)-same*6+R()*noise;if(!best||v>best[0])best=[v,p.id]}
  return best[1];
}

/* ---------- Rapor: maçı oynatmadan iki takımın gol beklentisini hesapla ---------- */
const SWT={ST:5,LW:4,RW:4,AM:3,LM:2,RM:2,CM:1.5,DM:.7,LB:.5,RB:.5,CB:.25};
// t: iki kadro, x: maç bağlamı. Dönen: [gol beklentisi ev, dep], [kazanma, beraberlik, kaybetme], güçler
function foresee(t,x,ha){
  const M={T:[newSide(t[0],0,x.s[0]),newSide(t[1],1,x.s[1])],ref:x.ref,ha,m:45},S=M.T;
  S.forEach((s,i)=>{const m=C[s.coach].m;for(const id of s.xi)if(id!=null){s.fm[id]=(s.fo[id]||0)*.5*(P[id].g==='K'?.35:1);s.cond[id]=Math.max(25,(s.cond[id]??100)-45*(.20+(100-ADJ-P[id].at[P[id].g==='K'?4:5])*.007)*(P[id].g==='K'?.3:1)*(m.tire||1)*PRESS[s.press][2]*(1+tk(s,'tempo')*.1+tk(s,'trans')*.08+tk(s,'line')*.03))}
    if(M.ref<=2&&tk(s,'tackle')<0)s.cx=-.75;if(M.ref>=4&&tk(s,'tackle')>0)s.cx=-.9});
  const pw=S.map((s,i)=>power(s,s.cond,S[1-i].mark)),cm=S.map(s=>C[s.coach].m),pa=paOf(S,pw,cm);
  const L=[0,1].map(a=>{const A=S[a],B=S[1-a],W=kindW(M,A,B,cm[a]),sl=F[A.form],on=A.xi.map((id,i)=>[id,i,sl[i][0]]).filter(q=>q[0]!=null&&q[2]!=='GK');let n=0,v=0,wt=0,c=0;
    for(const[id,i,p]of on){const w=SWT[p]*Math.pow((P[id].g==='K'?30:P[id].at[1])/85,3)*Math.pow(pw[a].e[i]/90,2);n+=w;v+=w*Math.exp((P[id].at[1]-88+ADJ)*.02+(pw[a].e[i]-91+ADJ)*.018)}
    const sk=v/(n||1),gk=Math.exp(-(pw[1-a].gk-93+ADJ)*.022);for(const k of KND){wt+=W[k];c+=W[k]*KBS[k]*(k==='pen'?1:sk*gk)}
    return 93*(a?1-pa:pa)*Math.min(.6,qOf(M,a,pw,cm)*1.03)*c/wt*.935});
  const po=(l,n)=>{let p=Math.exp(-l);for(let i=1;i<=n;i++)p*=l/i;return p},w=[0,0,0];for(let i=0;i<11;i++)for(let j=0;j<11;j++)w[i>j?0:i===j?1:2]+=po(L[0],i)*po(L[1],j);
  return{L,w,pw}}
