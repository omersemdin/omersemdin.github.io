/* Oyuncu gelişimi: yaş, potansiyel, kalıcı reyting değişimi, emeklilik ve yeni yetenekler. Her şey oda kaydında S.dev içinde durur.
   d: reyting farkı, q: potansiyel farkı, s: bu sezonki değişim, a: biriken tecrübe, x: sonradan türeyenler, rt: futbolu bırakanlar */
const SMAX=3,DY0=2026,isCurP=c=>/c$/.test(c||'w');
const hs=(a,b)=>{let t=(a^Math.imul(b+1,0x9E3779B1))|0;t=Math.imul(t^t>>>15,1|t);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const agK=p=>p.g==='K'?3:0; // kaleciler üç yıl geç yaşlanır
function devInit(S){usePool(S.cat);S.dev={sd:Math.random()*2**31|0,n0:P.length,y:0,v:1,d:[],q:[],s:{},a:{},x:[],rt:[]}}
const age0=(S,p)=>isCurP(S.cat)?clamp((p.yr[0]<=2018?18:17)+DY0-p.yr[0],17,41):20+(hs(S.dev.sd,p.id*7+1)*14|0);
// Gençlerin tavanı yüksek ama belirsiz
const pot0=(S,p,a,mx)=>{const y=isCurP(S.cat)?1:.45,u=hs(S.dev.sd,p.id*7+2),r=a<=20?4+Math.pow(u,1.3)*12:a<=23?1+Math.pow(u,1.5)*10:a<=26?u*u*5:a<=30?u*u*2:0;return Math.min(mx,Math.round(p.o+r*y))};
let dvK='',dvP=null;
// Oda kaydındaki gelişimi oyuncu listesine uygula. Asıl havuz değişmez, kopyası kullanılır
function useDev(S){const D=S.dev;if(!D){usePool(S.cat);return P}const k=S.cat+'/'+D.sd+'/'+D.v;if(k===dvK&&CAT===S.cat)return P=dvP;usePool(S.cat);
  const B=CATS[CAT].P.slice(0,D.n0),mx=Math.min(99,Math.max(...B.map(p=>p.o))+1),rt=new Set(D.rt),L=B.map(p=>{const a=age0(S,p),d=D.d[p.id]|0,o=clamp(p.o+d,40,99);return{...p,o,at:d?p.at.map(v=>clamp(v+d,15,99)):p.at,age:a+D.y,pot:Math.max(o,Math.min(mx,pot0(S,p,a,mx)+(D.q[p.id]|0)))}});
  for(const[n,s,nat,pos,cl,ty,o0,pt,ag,y0]of D.x){const id=L.length,d=D.d[id]|0,g=LINE[pos[0]],o=clamp(o0+d,40,99);L.push({id,g,n,s,nat,pos,cl,yr:[DY0+y0,DY0+15+y0],o,at:TYPE[g][ty].map((v,i)=>clamp(Math.round(o+v+hs(D.sd,id*11+i)*5-2.5),15,99)),age:ag+D.y-y0,pot:Math.max(o,Math.min(mx,pt+(D.q[id]|0))),yeni:1})}
  for(const id of rt)if(L[id])L[id].rt=1;dvK=k;return P=dvP=L}
const devUp=S=>{S.dev.v++;return useDev(S)};
const devD=(S,id)=>S.dev?.s[id]|0;
/* ---- Maç sonrası: tecrübe ve performans birikir, 1 puan dolunca reyting değişir ---- */
const grow=a=>a<=21?1:a<=24?.75:a<=28?.42:a<=32?.18:0;
const devLen=S=>{const n=S.fx.filter(f=>f.r<100).length*2/S.T.length||S.fx.length||6;return clamp(15/n,1,3.6)}; // kısa ligde her maç daha değerli
function devAdd(S,id,v){const D=S.dev,p=P[id];let a=(D.a[id]||0)+v,st=0;const s=D.s[id]|0;
  if(a>=1&&s<SMAX&&p.o<99){a-=1;st=1;if(p.o+1>p.pot)D.q[id]=(D.q[id]|0)+1}else if(a<=-1&&s>-SMAX){a+=1;st=-1}a=clamp(a,-1.4,1.4);
  if(st){for(let i=D.d.length;i<=id;i++)D.d[i]=0;D.d[id]+=st;D.s[id]=s+st;for(let i=D.q.length;i<=id;i++)D.q[i]??=0}D.a[id]=Math.round(a*100)/100;return st}
function devMatch(S,f,M,ln=[]){const D=S.dev;if(!D)return;const k0=devLen(S),up=[];
  M.T.forEach((s,k)=>{const t=S.T[k?f.a:f.h];for(const id of squad(t)){const mn=s.mn[id]||0,p=P[id];if(!mn||ln.includes(id))continue;const a=p.age-agK(p),e=mn>=60?1:mn>=20?.75:.5,room=clamp((p.pot-p.o)/6,0,1),pf=clamp(((s.r[id]??6.4)-6.62)/1.1,-1,1);
      let v=e*(grow(a)*room*.26+pf*(pf>0?(p.o>=p.pot?.2:.32):.3)*(a>=33&&pf>0?.6:1)-(a>=33?.05:0))*k0;const st=devAdd(S,id,v);if(st)up.push([id,st,k])}});
  // Futbolu bırakmak zorunda kalanlar kadrodan çıkar, fiyatları bütçeye döner
  const end=[];for(const x of M.inj)if(x.n>900){const t=S.T[x.s?f.a:f.h];if(ln.includes(x.id)||!squad(t).includes(x.id))continue;devQuit(S,x.id);end.push(x.id);dropP(t,x.id);t.tok=(t.tok||0)+1;if(t.au!=null)t.au+=price(P[x.id]);
    news(S,'s',`${P[x.id].n} sakatlığı yüzünden futbolu bıraktı. ${t.n} yerine oyuncu alabilir.`);if(t.cpu){t.tok=0;devSign(S,t,x.id)}}
  if(up.length||end.length){devUp(S);const nm=(L,s)=>L.filter(x=>x[1]===s).map(([id])=>`${P[id].s} (${P[id].o})`).join(', ');for(const s of[1,-1]){const q=nm(up,s);if(q)news(S,'d',`${s>0?'Reytingi yükselenler':'Reytingi düşenler'}: ${q}.`)}}
  return{up,end}}
const dropP=(t,id)=>{t.xi=t.xi.map(x=>x===id?null:x);t.bench=t.bench.filter(x=>x!==id);for(const q in t.sp||{})if(t.sp[q]===id)t.sp[q]=null;if(t.mark===id)t.mark=null};
// Bilgisayar boşalan yere bütçesine uyan en iyi oyuncuyu alır
function devSign(S,t,out){const g=P[out].g,L=freeP(S).filter(p=>okP(S,p.id)&&(t.au==null||price(p)<=t.au)&&!full(t,p)).sort((a,b)=>b.o-a.o),p=L.find(p=>p.g===g)||L[0];if(p){if(t.au!=null)t.au-=price(p);t.bench.push(p.id)}}
/* ---- Futbolu bırakan herkesin yerine aynı hatta genç bir oyuncu türer. İsimler uydurmadır ---- */
const YAD=[['Türkiye','Deniz Kaan Emir Poyraz Alp Doruk Çınar Rüzgar Toprak Kuzey Atlas Batu','Yıldıray Demirkol Karasu Akbulut Taşkıran Ergüven Soylu Kocabaş Altınok Sarıçam Güngören Bozkır'],['Brezilya','Caio Luan Davi Ruan Thiaguinho Enzo Nathan Kaique','Moreira Azevedo Pacheco Siqueira Barreto Tavares Queiroz Falcão'],['Fransa','Mathis Ilyes Noa Yanis Loris Sacha','Delcourt Marchais Bonnard Kerviel Lacombe Roussin'],['Nijerya','Tobi Chidi Emeka Femi Uche Sani','Adebisi Okoroji Balewa Nwosu Eziokwu Danladi'],['İspanya','Izan Unai Adrià Hugo Biel Iker','Montalbán Arrieta Quesada Belmonte Zubiri Lledó'],['Arjantin','Thiago Bautista Lautaro Ciro Valentín Joaquín','Ferreyra Bustamante Galarza Iriarte Olivera Quintana'],['Portekiz','Tomás Afonso Duarte Gonçalo Rodrigo Martim','Valadares Teixeira Monteiro Sequeira Bragança Lourenço'],['Almanya','Jonas Lennard Finn Emil Mika Moritz','Reinholt Kastner Brandis Vossler Lindauer Hagedorn'],['Senegal','Cheikh Pape Ousmane Modou Lamine Babacar','Diatta Ndoye Sarrou Badiane Thioune Gomis'],['Hırvatistan','Luka Roko Borna Niko Fran Jakov','Radeljić Matanić Kovačec Barbarić Šimunec Vukas']];
function devNew(S,g,ca){const D=S.dev,R=Math.random,B=CATS[CAT].P.slice(0,D.n0),G=B.filter(p=>p.g===g).map(p=>p.o).sort((a,b)=>a-b),like=P.filter(p=>p.g===g&&!p.yeni&&LINE[p.pos[0]]===g),m=like[R()*like.length|0],ty=Object.keys(TYPE[g]).find(k=>POSTY[k+g]?.includes(m.pos[0]))||Object.keys(TYPE[g])[R()*Object.keys(TYPE[g]).length|0];
  const o=G[Math.floor(G.length*(.08+R()*.42))],top=G[G.length-1]+1,pot=Math.min(top,Math.round(o+4+Math.pow(R(),2.1)*(top-o))),used=new Set([...P.map(p=>p.n)]);let n='',c;for(let i=0;i<60;i++){c=R()<(/^tc?$|kult/.test(S.cat)?.6:.12)?YAD[0]:YAD[1+R()*(YAD.length-1)|0];const a=c[1].split(' '),b=c[2].split(' ');n=a[R()*a.length|0]+' '+b[R()*b.length|0];if(!used.has(n))break}
  const cl=[m.cl[m.cl.length-1]];D.x.push([n,n.split(' ')[0][0]+'. '+n.split(' ')[1],c[0],m.pos.slice(0,2),cl,ty,o,pot,17+(R()*3|0),D.y]);return D.n0+D.x.length-1}
const POSTY={sD:['CB'],hD:['CB'],pD:['CB'],bD:['LB','RB'],dD:['LB','RB'],dO:['DM'],bO:['CM'],pO:['CM','AM'],yO:['AM'],kO:['LM','RM'],hF:['LW','RW'],kF:['LW','RW'],gF:['ST'],pF:['ST'],tF:['ST'],cK:['GK'],aK:['GK']};
function devQuit(S,id){const D=S.dev;if(D.rt.includes(id))return;D.rt.push(id);if(P[id])P[id].rt=1;setP(S,id,'inj',0);setP(S,id,'ban',0);devUp(S);devNew(S,P[id].g);devUp(S)}
/* ---- Sezon sonu: herkes bir yaş alır, gençler büyür, yaşlılar düşer, bazıları bırakır ---- */
const quitP=a=>a<34?0:a===34?.1:a===35?.25:a===36?.45:a===37?.65:.9;
function seasonEnd(S){const D=S.dev;if(!D)return null;useDev(S);const wv=new Map(S.T.map(t=>[t,t.au==null?0:worthOf(t)+t.au]));const R=Math.random,own=new Map(S.T.flatMap((t,i)=>squad(t).map(id=>[id,i]))),was=P.map(p=>[p.o,p.pot]),quit=[],n=P.length,pw=new Map([...own.keys()].map(id=>[id,price(P[id])]));
  for(let i=D.d.length;i<n;i++)D.d[i]=0;for(let i=D.q.length;i<n;i++)D.q[i]=0;
  for(let id=0;id<n;id++){const p=P[id];if(p.rt)continue;const a=p.age+1-agK(p),rt=S.rt?.[id],m=rt?.[1]||0,av=m?rt[0]/m:0,room=p.pot-p.o;let d=0,q=0;
    if(a<=23){if(R()<.11){d=-(R()<.5?1:0);q=-(3+R()*4|0)}else{d=Math.round(R()*Math.min(4,room*.7)*(own.has(id)?(m?1:.6):.95));if(m&&av>=6.9&&R()<.35)q=1+(R()*2|0);else if(own.has(id)&&!m)q=-(R()*3|0)}}
    else if(a<=27){d=room>0?Math.round(R()*Math.min(2.6,room*.7)):0;q=R()<.3?-1:0}
    else if(a<=32)d=R()<.12+(a-28)*.04?-1:0;
    else d=a===33?-(R()<.7?1:0):a===34?-1-(R()*2|0):-1-(R()*3|0);
    D.d[id]+=clamp(d,-4,3);D.q[id]+=q;if(R()<quitP(a))quit.push(id)}
  D.y++;D.s={};D.a={};for(const id of quit){D.rt.push(id);if(P[id])P[id].rt=1}
  devUp(S);const nw=quit.map(id=>devNew(S,P[id].g));devUp(S);
  const ch=[...own.keys()].filter(id=>!P[id].rt).map(id=>[id,P[id].o-was[id][0]]).filter(x=>x[1]);D.sum={q:quit.filter(id=>own.has(id)).map(id=>[id,own.get(id)]),qn:quit.length,n:nw.sort((a,b)=>P[b].pot-P[a].pot).slice(0,6),u:ch.filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,8),d:ch.filter(x=>x[1]<0).sort((a,b)=>a[1]-b[1]).slice(0,8)};
  S.T.forEach(t=>{t.tot=t.au==null?0:GOLD+Math.min(30,Math.max(0,Math.floor((wv.get(t)-GOLD)/2)));t.rv=0;t.ret=squad(t).filter(id=>P[id].rt);t.ret.forEach(id=>{if(t.au!=null)t.rv+=pw.get(id);dropP(t,id)})});return D.sum}
