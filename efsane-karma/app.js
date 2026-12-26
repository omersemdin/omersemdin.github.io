{
const KIT=[['#d91e18','#fff','Kırmızı'],['#1f5fd0','#fff','Mavi'],['#ffffff','#111','Beyaz'],['#1b1b1b','#fff','Siyah'],['#ff8a00','#111','Turuncu'],['#7a35b8','#fff','Mor'],['#35c4d8','#111','Turkuaz'],['#ff8fbd','#111','Pembe']];
const SHC=[...KIT,['#c8f031','#111'],['#b9bec4','#111']];
const WEB=!!window.EK_WEB,VER=11,KEY='efsane-karma-1',$=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fresh=()=>({v:'setup',mg:[{n:'Menajer 1',k:0,cpu:0},{n:'Menajer 2',k:1,cpu:0}],legs:2,pt:0,fin:0,cupOn:0,db:null,cat:'w',T:[],turn:0,hist:[],fx:[],res:[],live:null});
const net={db:null,uid:null,write:null,st:'wait',code:null,rev:-1,rooms:null,un:null,unL:null,chain:Promise.resolve(),n:0};
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
const clone=o=>JSON.parse(JSON.stringify(o));
let mt=null,E=null,D=null; // mt: ortak maç kaydı, E: üzerinde çalıştığım taktik, D: oda belgesi
const mine=i=>!net.code||(S.T[i]??S.mg[i])?.u===net.uid, me=()=>(S.T.length?S.T:S.mg).findIndex(t=>t.u===net.uid), host=()=>!!net.code&&D?.host===net.uid;
// WG: aynı anda oynanan hafta {r, ms:[maç kayıtları], ph, el, b, as, go}. mt o an benim için geçerli maçı gösterir.
let WG=null;
const bind=()=>{WG=D?.wk||null;if(!WG){mt=D?.mt||null;return}const j=ui.mi!=null?WG.ms.findIndex(m=>m.i===ui.mi):WG.ms.findIndex(m=>sides(S.fx[m.i]).some(i=>!T(i).cpu&&T(i).u===net.uid));mt=WG.ms[j]||null};
const BH=()=>WG||mt,bid=()=>WG?'w'+WG.r:mt.i,cf=()=>WG&&mt?mt.i:S.res.length;
const preOn=()=>WG?!!WG.ph&&!WG.go:!!(mt&&mt.ph&&mt.seed==null&&mt.i===S.res.length&&S.fx[mt.i]);
const vw=()=>{if(ui.pg&&!net.code)return'pg';const h=S.v==='hub';if(net.code&&ui.mi!=null)return'match';if(h&&ivOn()&&!(net.code&&preOn()))return'iv';if(ui.wh!=null&&h&&S.res[ui.wh]?.bet)return'wheel';if(h&&S.wv)return'wv';if(h&&S.win)return'win';if(!net.code)return S.v;return h&&preOn()?'pre':ui.prep&&h?'prep':S.v};
S0=()=>S;
let S=fresh(),ui={f:{pos:'',nat:'',cl:'',mx:'',so:'o',ok:0,bd:0},fo:0,mv:null,lim:60,tt:'k',g:'A',open:null,slot:null,look:null,q:'',tab:'fx',side:0,sel:null,spd:1,run:true,tac:false,arm:0,mode:'on',mi:null,prep:false,gate:null,nick:'',wh:null,bet:{},w:{},use:null,pe:null,ps:0};
const save=()=>{if(net.code)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let tT;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2200)};
const flag=n=>{const f=FLAG[n];if(f[1]!=='#')return f;const c=f.slice(1).split(','),w=100/c.length;return`linear-gradient(${f[0]==='V'?90:180}deg,${c.map((x,i)=>`${x} ${i*w}% ${(i+1)*w}%`).join(',')})`};
const shirt=k=>`<svg class="shirt" viewBox="0 0 40 38" aria-hidden="true"><path d="M8 3 14 1q2 3 6 3t6-3l6 2 7 8-5 6-3-2v22H9V15l-3 2-5-6z" fill="${SHC[k][0]}" stroke="#0007"/><path d="M27 4 32 3l7 8-5 6-3-2v22h-5z" fill="#0002"/></svg>`;
const T=i=>S.T[i],dot=i=>`<i class="dot" style="background:${KIT[T(i).k][0]}"></i>`,nmT=i=>esc(T(i).n);
const taken=()=>new Set([...S.T.flatMap(t=>[...t.xi.filter(x=>x!=null),...t.bench]),...(S.dev?.rt||[])]);
const ROUNDS=12+BENCH;
const draftN=()=>S.tq?S.tq.length:S.T.length*ROUNDS;
const turnOf=k=>{if(S.tq)return{r:1,i:S.tq[k]??0};const n=S.T.length,r=k/n|0,i=k%n,q=r%2?n-1-i:i;return{r,i:S.ord?.length===n?S.ord[q]:q}};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// Eski kayıtlarda taktik yoksa hocanın planını yükle
const fixT=t=>{if(!t.tk||!t.roles){const m=t.ment|0,p=t.press|0;initTac(t);t.ment=m;t.press=p}return t};

/* ---------- Ortak parçalar ---------- */
// Sakat oyuncu işareti. Maçta darbe alıp oynamaya devam eden de işaretlenir
const hurt=id=>!!pst(S,id).inj||(vw()==='match'&&!!M?.inj?.some(x=>x.id===id)),plus=id=>hurt(id)?'<i class="inj" role="img" aria-label="sakat">+</i>':'';
const fArr=id=>{const v=formOf(S,id);return v?`<i class="fa ${v>0?'g':'r'}" role="img" aria-label="${v>0?'formda':'formsuz'}">${v>0?'▲':'▼'}</i>`:''};
// Oyuncu bu mevkide kaç puanlık oynar: yeşil kendi yeri, sarı idare eder, kırmızı yabancı
const posF=(t,p,pos)=>fit(p,pos,t.coach==null?0:C[t.coach].m.flex),posR=(t,p,pos)=>{const f=posF(t,p,pos);return[Math.round(p.o*f),p.pos.includes(pos)?'fg':LINE[pos]===p.g||p.pos.some(x=>NEAR[x].includes(pos))?'fy':'fr']};
// Yaş, potansiyel ve bu sezonki değişim
const dvT=p=>p.age?`<span class="tg">${p.age} yaş</span>${p.pot>p.o?`<span class="tg ${p.pot-p.o>=5?'g':''}">Pot. ${p.pot}</span>`:''}${p.yeni&&p.age<22?'<span class="tg g">Yeni yetenek</span>':''}${dvS(p.id)}`:'',dvS=id=>{const d=devD(S,id);return d?`<span class="tg ${d>0?'g':'r'}">${d>0?'▲ +':'▼ −'}${Math.abs(d)}</span>`:''};
const posL=p=>p.pos.map(x=>POSN[x]).join('/');
const posT=(t,id,k)=>{const p=P[id],pos=k==null?null:F[t.form][k]?.[0];if(!pos)return'';if((p.g==='K')!==(pos==='GK'))return'';const [v,c]=posR(t,p,pos);return`<span class="ft ${c}">${POSN[pos]} ${v}</span>`};
const posI=p=>{const n=[...new Set(p.pos.flatMap(x=>NEAR[x]))].filter(x=>!p.pos.includes(x));return`<span class="pi"><b>Mevkisi:</b> ${p.pos.map(x=>POSN[x]).join(', ')}${n.length?`. <b>İdare eder:</b> ${n.map(x=>POSN[x]).join(', ')}`:''}</span>`};
function pitch(t,opt={}){
  const c=chem(t.xi,t.form,t.coach,opt.ov||t.ov,t.cx||0),s=F[t.form],X=x=>x,Y=y=>94-y*.95;
  const col=v=>v>=2?'#7dff9b':v>=1?'#ffd21c':v>=0?'#ff6b5e':'#ffffff44';
  return`<div class="pitch"><svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#fff9" stroke-width=".5"><path d="M3 3H97V97H3zM3 50H97M25 3V17H75V3M25 97V83H75V97M38 3V8H62V3M38 97V92H62V97"/><ellipse cx="50" cy="50" rx="13" ry="12"/>${opt.plain?'':c.links.map(([i,j,v])=>`<line x1="${X(s[i][1])}" y1="${Y(s[i][2])}" x2="${X(s[j][1])}" y2="${Y(s[j][2])}" stroke="${col(v)}" stroke-width="${v<0?.5:1.4}"/>`).join('')}</svg>${s.map(([pos,x,y],i)=>{const p=P[t.xi[i]];const on=(opt.sel===i?' on':'')+(p&&opt.st&&!okP(S,p.id)?' out':'');const st=`style="left:${x}%;top:${Y(y)}%"`;
    if(!p)return`<button class="sl${on}" ${st} data-a="slot" data-i="${i}" aria-label="Boş mevki ${POSN[pos]}"><span class="hole">${POSN[pos]}</span>${opt.mv!=null?posT(t,opt.mv,i):''}</button>`;
    const mp=opt.mv!=null&&opt.mv!==p.id?P[opt.mv]:null,v=c.per[i],f=fit(p,pos),co=mp?null:opt.cond?Math.round(opt.cond[p.id]??100):null;
    return`<button class="sl${on}" ${st} data-a="slot" data-i="${i}" aria-label="${esc(p.n)}, ${POSN[pos]}, kimya ${v}"><span class="jw" style="display:block;color:${KIT[t.k][1]}">${shirt(p.g==='K'?8:t.k)}<b style="${p.g==='K'?'color:#111':''}">${p.o}</b>${opt.nk?'':`<i class="kx" style="font-style:normal;background:${v>=7?'#7dff9b':v>=4?'#ffd21c':'#ff8a7e'}">${v}</i>`}</span><span class="nmx">${p.s}</span>${opt.nk?'':plus(p.id)}${opt.rate?`<i class="rt8 ${rCl(clamp(opt.rate[p.id]??6.4,3,10))}">${clamp(opt.rate[p.id]??6.4,3,10).toFixed(1)}</i>`:opt.st?fArr(p.id):''}${co!=null?`<span class="en" title="Enerji %${co}"><i style="width:${co}%;background:${co>75?'#7dff9b':co>60?'#ffd21c':'#ff6b5e'}"></i></span>`:mp?posT(t,mp.id,i):f<1&&!opt.nk?`<span class="nmx" style="font-size:13px;color:#ffe27a">${POSN[pos]}</span>`:''}</button>`}).join('')}</div>`;
}
const chemBar=t=>{const v=chem(t.xi,t.form,t.coach,t.ov,t.cx||0).team;return`<div class="chem"><span>Takım kimyası</span><span class="bar"><i style="width:${v}%"></i></span><b class="cd" style="font-size:24px">${v}</b></div>`};
const str=t=>{const p=power(t);return`<div class="big3">${[['Kale',p.gk],['Savunma',p.def],['Orta saha',p.mid],['Hücum',p.att]].map(([a,b])=>`<div><b>${Math.round(b)}</b><span>${a}</span></div>`).join('')}</div>`};
const attrs=p=>`<div class="ats">${p.at.map((v,i)=>`<div><span>${(p.g==='K'?GKATT:ATT)[i]}</span><span class="bar"><i style="width:${v}%"></i></span><b>${v}</b></div>`).join('')}</div>`;
const seg=(a,opts,val)=>`<div class="seg" role="group">${opts.map(([v,l])=>`<button data-a="${a}" data-v="${v}" aria-pressed="${String(v)===String(val)}">${l}</button>`).join('')}</div>`;
const coachInfo=c=>`<p class="mut"><b style="color:var(--ink)">${c.plan}.</b> ${c.d}</p>`;
const wants=c=>['D','O','F'].map(g=>`${{D:'Defans',O:'Orta saha',F:'Forvet'}[g]}: ${Object.keys(c.w[g]).map(k=>ATT[k]).join(', ')}`).join(' · ');

/* ---------- Kurulum ---------- */
const poster=()=>{const cr=['#d91e18','#15130a','#fffdf3','#1f5fd0','#e0a800'];let s='';for(let r=0;r<5;r++)for(let i=0;i<42;i++){const x=i*20+(r%2)*10-10,y=62+r*15;s+=`<circle cx="${x}" cy="${y}" r="7" fill="${cr[(i*7+r*3)%5]}"/>`}
return`<svg viewBox="0 0 800 340" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Kalabalık bir stat, projektörler ve santrada bekleyen top"><rect width="800" height="340" fill="#ffd21c"/><path d="M0 50 400 22 800 50V150H0z" fill="#b98a00"/>${s}<rect y="132" width="800" height="22" fill="#15130a"/><rect y="132" width="800" height="5" fill="#d91e18"/><path d="M0 154H800V340H0z" fill="#23894a"/><path d="M330 154H470L560 340H240zM60 154H195L-20 340H-220zM605 154H740L1020 340H820z" fill="#2f9d58"/><g fill="none" stroke="#fff" stroke-width="4"><path d="M0 232H800"/><ellipse cx="400" cy="232" rx="180" ry="42"/><path d="M250 154v22h300v-22"/></g><g stroke="#fff" stroke-width="5" fill="none"><path d="M345 154v-44h110v44"/></g><path d="M348 112h104v42H348z" fill="#fff5"/>${[90,710].map(x=>`<g><path d="M${x-4} 154V30h8v124z" fill="#15130a"/><rect x="${x-34}" y="6" width="68" height="34" rx="4" fill="#15130a"/>${[0,1,2,3].map(i=>`<circle cx="${x-24+i*16}" cy="16" r="6" fill="#fffbe0"/><circle cx="${x-24+i*16}" cy="31" r="6" fill="#fffbe0"/>`).join('')}</g>`).join('')}<ellipse cx="412" cy="300" rx="66" ry="12" fill="#0e5a2c"/><circle cx="400" cy="246" r="56" fill="#fffdf3"/><path d="M400 302a56 56 0 0 0 50-81 62 62 0 0 1-93 60 56 56 0 0 0 43 21z" fill="#d8d2b8"/><g fill="#15130a"><path d="m400 224 21 15-8 25h-26l-8-25z"/><path d="m388 191 12 9 12-9a56 56 0 0 0-24 0zM345 236l12-2 3-17-6-3a56 56 0 0 0-9 22zM455 236l-12-2-3-17 6-3a56 56 0 0 1 9 22zM363 288l4-13-13-9-5 5a56 56 0 0 0 14 17zM437 288l-4-13 13-9 5 5a56 56 0 0 1-14 17z"/></g><g stroke="#15130a" stroke-width="3"><path d="M400 224v-24M421 239l22-7M379 239l-22-7M413 264l19 12M387 264l-19 12"/></g></svg>`};
const top0=()=>`<header class="hero"><div><h1>Efsane karma</h1><p>Dokuz kategori, 1500'den fazla futbolcu. Kadronu kur, taktiğini yap, bahsini oyna, çarkı çevir.</p></div>${poster()}</header>`;
const matches=n=>n===2?S.legs:n*(n-1)/2*S.legs+(S.fin?1:0)+(S.cupOn?n-1:0);
// Derbiler: [[a,b],...]. Bir takım en fazla bir derbide olur, 8 menajerde 4 derbiye kadar çıkar
const dbL=()=>S.db?.length?(Array.isArray(S.db[0])?S.db:[S.db]):[],dbOk=()=>dbL().filter(d=>d[0]!=null&&d[1]!=null);
const dropDb=i=>{S.db=dbL().filter(d=>!d.includes(i)).map(d=>d.map(x=>x>i?x-1:x)).slice(0,S.mg.length>2?S.mg.length>>1:0)};
function derbySet(n){const L=dbL(),mx=n>>1,use=new Set(L.flat());
  return`<p>Derbiler (${L.length}/${mx})</p>${L.map((d,r)=>`<div class="row" style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr) 44px">${[0,1].map(q=>`<select id="db${r}${q}" data-a="derbi" data-i="${r}" data-k="${q}" aria-label="${r+1}. derbinin ${q+1}. takımı"><option value="">Takım seç</option>${S.mg.map((m,i)=>d[q]!==i&&use.has(i)?'':`<option value="${i}" ${d[q]===i?'selected':''}>${esc(m.n)}</option>`).join('')}</select>`).join('')}<button class="btn lt sm" style="padding:0" data-a="dbDel" data-i="${r}" aria-label="${r+1}. derbiyi kaldır">−</button></div>`).join('')}${L.length<mx?`<button class="btn lt" data-a="dbAdd">${L.length?'Bir derbi daha ekle':'Derbi ekle'}</button>`:''}<p class="mut">Derbi yapılan iki takımın birbiriyle maçında bahis puanı iki katı sayılır. Bir takım tek derbide olabilir.</p>`}
const cpuN=()=>{let i=1;while(S.mg.some(m=>m.n==='Bilgisayar '+i))i++;return'Bilgisayar '+i};
const dbTxt=()=>dbOk().map(([a,b])=>`${esc(S.mg[a]?.n??'')} - ${esc(S.mg[b]?.n??'')}`).join(', ');
const setts=n=>`<p>Oyuncu havuzu</p><div class="cats">${Object.entries(CATS).map(([k,c])=>`<button data-a="cat" data-v="${k}" aria-pressed="${(S.cat||'w')===k}"><b>${c.n}</b><span>${c.d}</span></button>`).join('')}</div>
<p>Lig türü</p><div class="cats">${[[0,'Klasik lig','Sırayla istediğin oyuncuyu seçersin.'],[1,'Fantezi ligi','250 altın bütçe, her oyuncunun sabit fiyatı var. Aynı takımdan en fazla 5 oyuncu.']].map(([v,a,b])=>`<button data-a="fan" data-v="${v}" aria-pressed="${(S.fan|0)===v}"><b>${a}</b><span>${b}</span></button>`).join('')}</div><p>${n<3?'Kaç maç yapılsın?':'Lig nasıl oynansın?'}</p>${seg('legs',n<3?[[1,'Tek maç'],[2,'Ev ve deplasman'],[3,'3 maç'],[5,'5 maç']]:[[1,'Tek devre'],[2,'Çift devre, ev ve deplasman']],S.legs)}
${n>3&&net.code?`<p>Aynı haftanın maçları</p>${seg('sim',[[2,'Her hafta sor'],[0,'Tek tek'],[1,'Aynı anda']],simMode())}<p class="mut">Aynı anda seçilirse herkes kendi maçını oynar, kimse beklemez. Sorulursa kararı oda kurucusu verir.</p>`:''}${n>2?`<p>Şampiyon nasıl belirlensin?</p>${seg('fin',[[0,'Sadece lig, lider şampiyon'],[1,'Lig ve final']],S.fin)}<p>Türkiye Kupası da oynansın mı?</p>${seg('cupOn',[[0,'Hayır'],[1,'Evet, tek maçlık eleme']],S.cupOn|0)}${derbySet(n)}`:''}${net.code?'':`${isCur(S.cat)?`<p>Oyuncu gelişimi, yaşlanma ve emeklilik</p>${seg('gel',[[1,'Olsun'],[0,'Olmasın']],S.gel??1)}`:''}<p>Maç sonu röportajı</p>${seg('bas',[[1,'Olsun'],[0,'Olmasın']],S.bas??1)}`}<p class="mut">Toplam ${matches(n)} maç. ${n===2&&S.legs===1?'Tek maç tarafsız sahada oynanır.':'Ev sahibi her maçta %2 avantajlı. Final tarafsız sahada.'}</p>`;
function vHome(){
  const no=net.st==='no'||net.write===false;
  const msg={wait:'Bağlanıyor...',no:WEB?'Sunucuya bağlanılamadı. İnternetini kontrol edip sayfayı yenile. Tek telefon modu yine de çalışır.':'Online oda için Claude hesabınla giriş yapman gerekiyor. Tek telefon modu her durumda çalışır.'}[net.st];
  const list=(net.rooms||[]).map(x=>{const d=x.d,L=d.S.T.length?d.S.T:d.S.mg,inn=L.some(m=>m.u===net.uid),full=d.S.mg.length>7;const lob=d.S.v==='lobby';
    return`<div class="room"><div class="grow"><b>${esc(d.hn)} kurdu</b>${d.pw?' <span class="tg">Şifreli</span>':''}<div class="mut">${L.map(m=>esc(m.n)).join(', ')}</div><div class="mut">${lob?`Bekliyor, ${L.length}/8`:d.S.v==='draft'||d.S.v==='vote'?'Kadro seçiliyor':'Turnuva sürüyor'}. ${d.S.fan?'Fantezi ligi, ':''}${CATS[d.S.cat||'w'].n}</div></div><button class="btn sm ${inn||(lob&&!full)?'':'lt'}" data-a="join" data-v="${esc(x.id)}">${inn?'Dön':lob&&!full?'Katıl':'İzle'}</button></div>`}).join('');
  return top0()+`<main class="wrap">${hwBtn()}${seg('mode',[['on','Online oda'],['off','Tek telefon']],'on')}${WEB?`<div class="row"><button class="btn lt grow" data-a="pg" data-v="acc">${net.acc?.name?esc(net.acc.name):'Hesabım'}</button><button class="btn lt grow" data-a="pg" data-v="mus">Şampiyonlar müzesi</button></div>${insBtn()}`:''}<div class="two"><section class="pan"><h2>Oda kur</h2>${msg?`<p>${msg}</p>`:net.write===false?'<p>Şu an yalnızca izleyebilirsin. Oynamak için oyunun sahibi, paylaşım menüsünden sana Editor yetkisi vermeli.</p>':''}<label for="nick">Oyundaki adın</label><input class="in" id="nick" data-nick="1" maxlength="14" placeholder="Adını yaz" value="${esc(ui.nick)}"><label for="rpw">Oda şifresi, istersen</label><input class="in" id="rpw" data-rpw="1" maxlength="20" autocomplete="off" placeholder="Boş bırakırsan herkes katılır" value="${esc(ui.rpw||'')}"><button class="btn red" data-a="create" ${no||net.st!=='ok'?'disabled':''}>Yeni oda kur</button><p class="mut">${WEB?'Odayı kurunca arkadaşlarına davet bağlantısı atabilirsin. Üyelik gerekmez.':'Arkadaşların aynı bağlantıyı kendi telefonunda açınca odayı listede görüp katılır.'}</p></section>
  <section class="pan"><h2>Açık odalar</h2>${net.st!=='ok'?`<p class="mut">${msg}</p>`:net.rooms==null?'<p class="mut">Odalar yükleniyor...</p>':list||'<p>Şu an açık oda yok. İlkini sen kur.</p>'}</section></div></main>`;
}
function vLobby(){
  const h=host(),n=S.mg.length,inn=me()>=0;
  return top0()+`<main class="wrap two"><section class="pan"><h2>Oda: ${esc(D.hn)}</h2>${S.mg.map((m,i)=>{const my=m.u===net.uid;return`<div class="mgr" style="grid-template-columns:38px minmax(0,1fr) auto"><button data-a="kit" data-i="${i}" ${my||(h&&m.cpu)?'':'disabled'} style="opacity:1" aria-label="Forma rengi: ${KIT[m.k][2]}">${shirt(m.k)}</button><div><b>${esc(m.n)}</b><div class="mut">${m.cpu?'Bilgisayar':my?'Sen, renk için formaya dokun':m.u===D.host?'Odayı kurdu':'Hazır'}</div></div>${h&&!my?`<button class="btn lt sm" data-a="del" data-i="${i}">Çıkar</button>`:'<span></span>'}</div>`}).join('')}
  ${h?`<button class="btn lt" data-a="add" data-v="1" ${n>7?'disabled':''}>Bilgisayar ekle</button>`:inn?'':`<label for="nick">Oyundaki adın</label><input class="in" id="nick" data-nick="1" maxlength="14" placeholder="Adını yaz" value="${esc(ui.nick)}"><button class="btn red" data-a="sit" ${n>7||net.write===false?'disabled':''}>Bu odaya katıl</button>`}${WEB?'<button class="btn" data-a="invite">Davet bağlantısını paylaş</button>':''}${D.pw&&myPw(net.code)?`<p>Oda şifresi: <b>${esc(myPw(net.code))}</b></p>`:''}<p class="mut"><span id="peer">${peerTxt()}</span> Arkadaşların katıldıkça burada görünür. En fazla 8 menajer.</p>${ntBtn()}${insBtn()}<button class="btn lt" data-a="how">Nasıl oynanır?</button></section>
  <section class="pan"><h2>Turnuva</h2>${h?`${setts(n)}<button class="btn red" data-a="startN" ${n<2?'disabled':''}>${n<2?'En az 2 menajer gerekli':'Kadro seçimine başla'}</button>`:`<p><b>${S.fan?'Fantezi ligi, ':''}${CATS[S.cat||'w'].n}</b>, ${matches(n)} maç.</p>${S.fan?'<p>Herkes 250 altınla başlar, fiyatlar sabittir. Aynı takımdan en fazla 5 oyuncu alınır.</p>':''}${dbOk().length?`<p>Derbiler: ${dbTxt()}</p>`:''}<p>${esc(D.hn)} oyunu başlatınca kadro seçimi açılır.</p>`}<button class="btn lt" data-a="leave">Odadan çık</button>${h?`<button class="btn lt" data-a="close">Odayı kapat</button>`:''}</section></main>`;
}
function vSetup(){
  const n=S.mg.length;if(ui.mode==='on')return vHome();
  return`<header class="hero"><div><h1>Efsane karma</h1><p>Dokuz kategori, 1500'den fazla futbolcu. Kadronu kur, taktiğini yap, bahsini oyna, çarkı çevir.</p></div>${poster()}</header>
  <main class="wrap">${hwBtn()}${seg('mode',[['on','Online oda'],['off','Tek telefon']],'off')}<div class="two"><section class="pan"><h2>Menajerler</h2>${S.mg.map((m,i)=>`<div class="mgr"><button data-a="kit" data-i="${i}" aria-label="Forma rengi: ${KIT[m.k][2]}, değiştir">${shirt(m.k)}</button><input class="in" id="n${i}" data-n="${i}" maxlength="14" value="${esc(m.n)}" aria-label="${i+1}. menajerin adı"><button class="btn lt sm" data-a="cpu" data-i="${i}">${m.cpu?'Bilgisayar':'İnsan'}</button><button class="btn lt sm" style="padding:0" data-a="del" data-i="${i}" aria-label="Çıkar" ${n<3?'disabled':''}>−</button></div>`).join('')}
  <div class="row"><button class="btn lt sm" data-a="add" data-v="0" ${n>7?'disabled':''}>Arkadaş ekle</button><button class="btn lt sm" data-a="add" data-v="1" ${n>7?'disabled':''}>Bilgisayar ekle</button></div><p class="mut">2 ile 8 menajer arası. Formaya dokununca rengi, yanındaki düğmeye dokununca insan ya da bilgisayar olması değişir.</p></section>
  <section class="pan"><h2>Turnuva</h2>${setts(n)}
  <button class="btn red" data-a="start">Kadro seçimine başla</button><p class="mut">Önce herkes teknik direktörünü seçer, sonra 11 oyuncu ve 9 yedek. İlk sıra kurayla belirlenir, her turda tersine döner. Bir efsane yalnızca bir takımda oynar.</p></section></div></main>`;
}
/* ---------- Diziliş ve orta saha seçimi ---------- */
const fN=f=>f.includes(':')?`${bf(f)} (${midsOf(f).map(i=>POSN[F[f][i][0]]).join(', ')})`:f;
const midUI=(t,dis)=>`<div class="mids"><p>Orta saha</p>${midsOf(t.form).map(i=>[i,F[t.form][i]]).sort((a,b)=>a[1][1]-b[1][1]).map(([i,[pos,x]])=>`<div><span>${t.xi[i]!=null?P[t.xi[i]].s:'Boş'}<small>${x<43?'Sol':x>57?'Sağ':'Orta'}</small></span><div class="seg" role="group">${['DM','CM','AM'].map(v=>`<button data-a="mid" data-i="${i}" data-v="${v}" aria-pressed="${v===pos}" ${dis?'disabled':''}>${POSN[v]}</button>`).join('')}</div></div>`).join('')}<p class="mut">DOS takımı savunmaya, OOS hücuma yaklaştırır. İki DOS, iki MO ya da başka bir karışım seçebilirsin.</p></div>`;
// Diziliş değişince herkes sahada durduğu yere en yakın uygun mevkiye geçer
function reform(t,f){const A=F[t.form],B=F[f],xi=[...t.xi],cost=(id,o,k)=>id==null?0:Math.hypot(A[o][1]-B[k][1],A[o][2]-B[k][2])*.01+(1-fit(P[id],B[k][0]))*4,o=xi.map((_,i)=>i);
  for(let go=1,n=0;go&&n<30;n++){go=0;for(let i=0;i<11;i++)for(let j=i+1;j<11;j++)if(cost(xi[i],o[i],j)+cost(xi[j],o[j],i)<cost(xi[i],o[i],i)+cost(xi[j],o[j],j)-1e-6){[xi[i],xi[j]]=[xi[j],xi[i]];[o[i],o[j]]=[o[j],o[i]];go=1}}
  const R0=t.roles;t.xi=xi;t.form=f;if(R0)t.roles=B.map(([pos],k)=>xi[k]==null?0:RG[A[o[k]][0]]===RG[pos]?R0[o[k]]|0:bestRole(P[xi[k]],pos))}
const midSet=(t,i,pos)=>{const f=setMid(t.form,i,pos);if(f===t.form)return false;t.form=f;if(t.roles&&t.xi[i]!=null)t.roles[i]=bestRole(P[t.xi[i]],pos)};
/* ---------- Kadro seçimi ---------- */
// Seçilen oyuncunun yeri: dokunulan boş mevki, yoksa gerçekten oynadığı boş bir mevki, o da yoksa yedek
function placeOf(t,p,sl){const S0=F[t.form],k0=k=>(S0[k][0]==='GK')===(p.g==='K');if(sl!=null&&t.xi[sl]==null&&S0[sl]&&k0(sl))return sl;let b=-1,bv=0;
  S0.forEach(([pos],k)=>{if(t.xi[k]!=null||!k0(k)||!(LINE[pos]===p.g||p.pos.includes(pos)))return;let v=fit(p,pos);if(v<.95)return;v*=10;for(const [i,j] of LINKS[t.form]){const q=i===k?j:j===k?i:-1;if(q>=0&&t.xi[q]!=null)v+=link(p,P[t.xi[q]])*.1}if(v>bv){bv=v;b=k}});return b}
/* Süzgeç: kadro seçimi ve transfer listesi aynı süzgeci kullanır */
const f0=()=>({pos:'',nat:'',cl:'',mx:'',so:'o',ok:0,bd:0}),fCnt=f=>['pos','nat','cl','mx','ok','bd'].filter(k=>f[k]).length+(f.so!=='o');
const SORT={o:'Reytinge göre',u:'Ucuzdan pahalıya',p:'Pahalıdan ucuza',b:'Takımımla bağına göre',h:'Hocanın planına göre',e:'Dayanıklılığa göre',t:'Potansiyele göre',y:'Gençten yaşlıya',a:'İsme göre'};
function fltBox(f,L,t){const fan=!!S.opt?.fan,U=fn=>[...new Set(L.flatMap(fn))].sort((a,b)=>a.localeCompare(b,'tr')),sel=(k,l,o)=>`<label>${l}<select data-a="flt" data-k="${k}" id="fl${k}">${o.map(([v,x])=>`<option value="${esc(v)}" ${String(f[k])===String(v)?'selected':''}>${x}</option>`).join('')}</select></label>`,all=(x,a)=>[['',a],...x];
  return`<div class="flt">${sel('pos','Mevki',all(Object.keys(POSN).map(k=>[k,POSN[k]]),'Hepsi'))}${sel('so','Sıralama',Object.entries(SORT).filter(([k])=>(fan||!'up'.includes(k))&&(S.dev||!'ty'.includes(k))))}${sel('nat','Ülke',all(U(p=>[p.nat]).map(x=>[x,x]),'Hepsi'))}${sel('cl','Kulüp',all(U(p=>p.cl).map(x=>[x,x]),'Hepsi'))}${fan?sel('mx','En fazla fiyat',all([2,4,6,8,10,12,15,20,25].map(x=>[x,x+' altın']),'Sınır yok')):''}<div class="row">${fan?`<button class="btn lt sm" data-a="fltT" data-v="ok" aria-pressed="${!!f.ok}">Alabileceklerim</button>`:''}<button class="btn lt sm" data-a="fltT" data-v="bd" aria-pressed="${!!f.bd}">Takımımla bağı olan</button><button class="btn lt sm" data-a="fltT" data-v="x" ${fCnt(f)?'':'disabled'}>Temizle</button></div></div>`}
const keyOf=p=>(p.n+' '+p.nat+' '+p.cl.join(' ')).toLocaleLowerCase('tr');
// no: oyuncu neden alınamaz, alınabiliyorsa boş
function fltRun(L,f,t,q,no){const c=t?.coach!=null?C[t.coach]:null;q=(q||'').toLocaleLowerCase('tr').trim();
  L=L.filter(p=>(!q||keyOf(p).includes(q))&&(!f.pos||p.pos.includes(f.pos))&&(!f.nat||p.nat===f.nat)&&(!f.cl||p.cl.includes(f.cl))&&(!f.mx||!S.opt?.fan||price(p)<=+f.mx)&&(!f.bd||bondN(p,t)>0)&&(!f.ok||!no||!no(p)));
  const v={o:p=>p.o,u:p=>-price(p),p:p=>price(p),b:p=>bondN(p,t),h:p=>planFit(c,p),e:p=>dur(p)*10+p.at[p.g==='K'?4:5]/10,a:()=>0,t:p=>p.pot||0,y:p=>-(p.age||0)}[f.so]||(p=>p.o),m=new Map(L.map(p=>[p,v(p)]));
  return L.sort((a,b)=>f.so==='a'?a.n.localeCompare(b.n,'tr'):m.get(b)-m.get(a)||b.o-a.o)}
const GN={K:'Kaleci',D:'Defans',O:'Orta',F:'Forvet'};
function vDraft(){
  const {r,i}=turnOf(S.turn),t=T(i),k=KIT[t.k],my=mine(i),lk=ui.look??(net.code&&me()>=0?me():i),L=T(lk),ed=mine(lk)&&!L.cpu;
  const head=`<div class="turn" style="background:${k[0]};color:${k[1]}"><div><div class="cd">${net.code&&my?'Sıra sende!':'Sıra: '+esc(t.n)}</div><div style="font-weight:600;font-size:14px">${r===0?'Teknik direktör seç':`Oyuncu seç (${sqN(t)+1}/${SQN})`}${r&&t.au!=null?` · ${t.au} altın`:''}</div></div>${net.code&&S.pt?`<b class="cd" id="ptc">${S.pt}</b>`:''}${net.code?`<button class="btn sm" data-a="leave">Çık</button>`:`<button class="btn sm" data-a="undo" ${S.hist.length?'':'disabled'}>Geri al</button>`}</div>`;
  const dis=my?'':'disabled',foot=net.code?(my?`<div class="row"><button class="btn lt grow" data-a="auto">Benim yerime seç</button><button class="btn lt grow" data-a="autoAll">Kalanımı otomatik tamamla</button></div>`:host()?`<p class="mut">${esc(t.n)} uzaktaysa:</p><div class="row"><button class="btn lt grow" data-a="auto">Onun yerine seç</button><button class="btn lt grow" data-a="tocpu" data-i="${i}">Bilgisayara devret</button></div>`:'')+(host()?`<p class="mut">Kurucu olarak süreyi sen yönetirsin.</p><div class="row"><button class="btn lt grow" data-a="ptS" data-i="${S.pt?0:90}">${S.pt?'Süreyi kapat':'90 saniye süre koy'}</button>${S.pt?'<button class="btn lt grow" data-a="ptR">Süreyi baştan başlat</button>':''}</div>`:''):null;
  const chips=S.T.length>1?`<div class="row">${S.T.map((x,j)=>`<button class="btn lt sm" data-a="look" data-i="${j}" aria-pressed="${j===lk}" style="${j===lk?'box-shadow:inset 0 0 0 2px var(--ink)':''}">${dot(j)}${esc(x.n)}</button>`).join('')}</div>`:'';
  const c=C[L.coach],mv=ed?ui.mv:null,mid_=typeof mv==='number'?L.xi[mv]:mv!=null?+mv.slice(1):null,emp=F[L.form].filter((_,j)=>L.xi[j]==null).map(x=>POSN[x[0]]);
  const left=`<section class="pan">${chips}${c?`<div><h3>${c.n}</h3>${coachInfo(c)}</div>`:`<h3>${esc(L.n)}</h3>`}${pitch(L,{sel:typeof mv==='number'?mv:lk===i?ui.slot:null,mv:mid_})}${mid_!=null&&P[mid_]?`<div class="selp"><b>${P[mid_].o} ${P[mid_].n} seçili</b>${posI(P[mid_])}<span class="pi">Taşımak için sahada başka bir yere${typeof mv==='number'?' ya da bir yedeğe':''} dokun.</span><div class="row"><button class="btn lt sm" data-a="info" data-i="${mid_}">Bilgisi</button>${typeof mv==='number'?'<button class="btn lt sm" data-a="mvB">Yedeğe al</button>':''}<button class="btn lt sm" data-a="mvX">Vazgeç</button></div></div>`:''}${chemBar(L)}
  ${L.bench.length?`<p><b>Yedekler (${L.bench.length})</b></p><div class="row">${L.bench.map(b=>`<button class="btn lt sm" data-a="slotB" data-i="${b}" aria-pressed="${mv==='b'+b}" style="${mv==='b'+b?'box-shadow:inset 0 0 0 3px var(--red)':''}">${P[b].s} <span class="mut">${P[b].o} ${posL(P[b])}</span>${typeof mv==='number'?posT(L,b,mv):''}</button>`).join('')}</div>`:''}
  ${c&&sqN(L)?`<p class="mut">${emp.length?`İlk 11'de boş: ${emp.join(', ')}. Seçim bitince boş kalan yerlere yedeklerin geçer.`:'İlk 11 tamam.'}</p>`:''}${c?`<details class="dz" ${ui.dz?'open':''}><summary data-dz="1">Diziliş: ${fN(L.form)}</summary><label class="mut" for="form">Hocanın favorisi: ${c.f.join(', ')}</label><select id="form" data-a="form" data-i="${lk}" ${ed?"":"disabled"}>${Object.keys(F).map(f=>`<option ${f===bf(L.form)?'selected':''}>${f}</option>`).join('')}</select>${midUI(L,!ed)}</details>`:''}<p class="mut">Çizgiler kimyayı gösterir: yeşil güçlü, sarı orta, kırmızı zayıf. Aynı ülke, aynı kulüp ve aynı dönem bağ kurar.</p></section>`;
  let right;
  if(r===0){const tk=S.T.map(x=>x.coach);right=`<section class="pan"><h2>Teknik direktörler</h2><div class="list">${C.filter(c=>!tk.includes(c.id)).map(c=>`<div class="li"><div><div class="ov" style="height:44px"><span style="font-size:14px;color:#fff;white-space:nowrap">${c.f[0]}</span><i style="background:${flag(c.nat)}"></i></div><div><b style="font-size:18px">${c.n}</b><div class="mut">${c.plan}</div></div><button class="btn sm" data-a="coach" data-i="${c.id}" ${dis}>Seç</button></div><div class="det"><p class="mut">${c.d}</p><p class="mut"><b>Aradığı özellikler.</b> ${wants(c)}</p></div></div>`).join('')}</div>${foot??'<button class="btn lt" data-a="auto">Benim yerime seç</button>'}</section>`}
  else{const t=T(vI(i)),wl=wsOf(t),n=g=>[...t.xi,...t.bench].filter(x=>x!=null&&P[x].g===g).length;if(!'AKDOF'.includes(ui.g))ui.g='A';
    right=`<section class="pan">${t.au!=null?`<div class="gold"><span>Kalan altın</span><b>${t.au}</b><span>${slotsLeft(t)} yer boş${slotsLeft(t)?`, ortalama ${(t.au/slotsLeft(t)).toFixed(1).replace('.',',')}`:''}</span></div>`:''}<p class="mut">İstediğin mevkiden istediğin kadar oyuncu alabilirsin, ilk 11'e sığmayanlar yedeğe geçer. ${hasK(t)?'':'Tek şart en az bir kaleci.'}</p>${seg('wsO',[[0,'Oyuncular'],[1,`★ İstek listem <small class="wn">${wl.length}</small>`]],ui.wo?1:0)}${ui.wo?'':`${seg('grp',[['A','Hepsi'],...'KDOF'.split('').map(g=>[g,`${GN[g]}${n(g)?` <small>${n(g)}</small>`:''}`])],ui.g)}<div class="srch"><input class="in" id="ara" placeholder="Oyuncu, ülke veya kulüp ara" value="${esc(ui.q)}" aria-label="Oyuncu ara"><button class="btn lt sm" data-a="fltO" aria-expanded="${!!ui.fo}">Filtre${fCnt(ui.f)?` (${fCnt(ui.f)})`:''}</button></div>${ui.fo?fltBox(ui.f,P,t):''}`}<div class="list" id="ol">${olHtml()}</div>${foot??'<div class="row"><button class="btn lt grow" data-a="auto">Benim yerime seç</button><button class="btn lt grow" data-a="fill">Tüm kadroları tamamla</button></div>'}</section>`}
  return`<div class="tw">${head}${tick()}</div><main class="wrap two">${r===0?right+left:left+right}</main>`;
}
// Listede hep kendi takımının kimyası, bütçesi ve istekleri görünür, sıra başkasında olsa da
const vI=i=>net.code&&me()>=0&&!T(me()).cpu?me():i,wsOf=t=>{const k=taken();return(t.ws||[]).filter(id=>P[id]&&!k.has(id))};
function pkTick(){if(!net.code||S.v!=='draft'||!S.pt||vw()!=='draft'){ui.pk0=null;return}const k=S.lk+'/'+S.turn+'/'+(S.px|0),{i}=turnOf(S.turn);if(ui.pk0?.k!==k)ui.pk0={k,t:Date.now(),f:0,x:S.turn||S.px?0:8};const u=ui.pk0,left=S.pt+u.x-(Date.now()-u.t)/1000,e=$('#ptc'),v=Math.max(0,Math.min(S.pt,Math.ceil(left)));
  if(e&&e.textContent!==''+v){e.textContent=v;e.style.color=v<=10?'#ffd21c':'';e.classList.toggle('hot',v<=10);if(v&&v<=5&&mine(i))SES.tick()}
  if(left>0||net.write===false||me()<0)return;const own_=mine(i);if(left<-(own_?0:3+(host()?0:2+me()*1.5))-u.f*6){u.f++;const n=S.turn;mut(()=>{if(S.v!=='draft'||S.turn!==n)return false;autoTurn();advance();if(own_){ui.slot=ui.open=ui.look=ui.mv=null;ui.q=''}});if(own_)toast('Süren doldu, senin yerine seçildi')}}
// İstek listemdeki oyuncuyu başkası alınca haber ver
function wsLost(a,b){if(a.S?.v==='draft'&&b.S?.v==='draft'&&a.S.lk===b.S.lk&&(a.S.px|0)!==(b.S.px|0))toast(!b.S.pt?'Kurucu süreyi kapattı, herkes beklenir':!a.S.pt?'Artık her seçim 90 saniye':'Kurucu süreyi baştan başlattı');const m=me();if(m<0||a.S?.v!=='draft'||b.S?.v!=='draft')return;const w=b.S.T[m]?.ws;if(!w?.length)return;const h=(d,i)=>d.S.T[i].xi.includes(w.x)||d.S.T[i].bench.includes(w.x);
  for(const id of w)b.S.T.forEach((t,j)=>{if(j===m)return;const has=d=>d.S.T[j]&&(d.S.T[j].xi.includes(id)||d.S.T[j].bench.includes(id));if(has(b)&&!has(a)){toast(`${P[id].s} kapıldı, ${t.n} aldı`);note('İstediğin oyuncu kapıldı',`${P[id].n}, ${t.n} takımına gitti.`,'ist')}})}
// Üstte kayan yazı: herkesin kalan altını ve son alınanlar. Ekran yenilenince yazı kaldığı yerden akar
const lpN=x=>x[4]?C[x[2]].n:P[x[2]].n;
function tick(){const {i}=turnOf(S.turn),g=S.T.map((t,j)=>t.au==null?'':`<span class="${j===i?'on':''}">${dot(j)}${esc(t.n)} <b>${t.au} altın</b> ${slotsLeft(t)} yer</span>`),p=(S.lp||[]).filter(x=>x[0]<S.turn).slice(-5).reverse().map(x=>`<span>${dot(x[1])}${nmT(x[1])}: ${lpN(x)}${x[3]?` (${x[3]})`:''}</span>`),L=[...g.filter(Boolean),...(p.length?['<span class="ey">Son alınanlar</span>',...p]:[])];if(!L.length)return'';
  const h=L.join(''),d=Math.max(12,Math.round(h.replace(/<[^>]*>/g,'').length*.17));return`<div class="tick" aria-label="Kalan altınlar ve son alınanlar"><div style="animation-duration:${d}s;animation-delay:-${(Date.now()/1000%d).toFixed(2)}s"><p>${h}</p><p aria-hidden="true">${h}</p></div></div>`}
// Altta açıklama: kim kimi aldı. Arka arkaya gelen seçimler sırayla gösterilir
const pkB=document.createElement('div');pkB.id='pkb';pkB.setAttribute('role','status');document.body.append(pkB);let pkQL=[],pkT=0,pkS=null,pkW=0;
function pkSay(){if(S.v!=='draft'){pkQL=[];pkS=null;pkB.className='';return}const L=(S.lp||[]).filter(x=>x[0]<S.turn),m=L.length?L[L.length-1][0]:-1;if(pkS?.k!==S.lk){pkS={k:S.lk,n:m};return}if(m<pkS.n){pkS.n=m;pkQL=[];return}
  const N=L.filter(x=>x[0]>pkS.n);if(!N.length)return;pkS.n=m;pkQL.push(...N);pkQL=pkQL.slice(-8);if(!pkT||pkW){clearTimeout(pkT);pkNext()}}
function pkNext(){const x=pkQL.shift();if(!x||S.v!=='draft'){pkT=0;pkB.className='';return}const k=KIT[T(x[1]).k],p=x[4]?null:P[x[2]];
  pkB.innerHTML=`<i style="background:${k[0]};color:${k[1]}">${p?p.o:'TD'}</i><div><b>${nmT(x[1])}, ${lpN(x)} aldı</b><span>${p?`${p.pos.map(q=>POSN[q]).join('/')}${x[3]?`, ${x[3]} altın verdi, ${x[5]} altını kaldı`:''}`:'Teknik direktör'}</span></div>`;
  pkB.className='';void pkB.offsetWidth;pkB.className='on';pkW=!pkQL.length;pkT=setTimeout(pkNext,pkW?4500:1500)}
// Seçim listesi: arama yazılırken yalnızca burası yenilenir
// İstek listesi bölümü: yalnızca listenin sahibi görür, sıra numarası alınma önceliğidir
function wlHtml(){const {i}=turnOf(S.turn),t=T(vI(i)),my=mine(i),tk=taken(),L=(t.ws||[]).filter(id=>P[id]),A=L.filter(id=>!tk.has(id)),G=L.filter(id=>tk.has(id)),free=P.filter(p=>!tk.has(p.id)),fan=t.au!=null;
  if(!L.length)return'<p><b>Listen boş.</b> Oyuncular bölümünde beğendiğin oyuncunun yıldızına dokun. İstediğin kadar oyuncu ekleyebilirsin, eklemek oyuncuyu almaz.</p>';
  const w=id=>S.T.find(x=>x.xi.includes(id)||x.bench.includes(id)),cost=A.reduce((q,id)=>q+price(P[id]),0),ab=(a,id,l,tx,d)=>`<button class="btn lt sm" data-a="${a}" data-i="${id}" aria-label="${P[id].s}, ${l}" ${d?'disabled':''}>${tx}</button>`;
  return`<p class="mut">Listeye eklemek oyuncuyu almaz, sıran gelince “Seç”e basarsın. Seçim süren dolarsa listenin en üstündeki uygun oyuncu alınır.</p>
  <button class="wa" role="switch" aria-checked="${!!t.wa}" data-a="wsA"><i>${t.wa?'✓':''}</i><span><b>Sıram gelince otomatik al</b><small>Hiç beklemeden en üstteki uygun oyuncu alınır. Kapalıyken seçimi sen yaparsın.</small></span></button>
  ${fan&&A.length?`<p class="mut">Listenin toplamı ${cost} altın, sende ${t.au} altın var.</p>`:''}
  ${A.map((id,n)=>{const p=P[id],no=whyNot(t,p,free);return`<div class="li wl"><div><b class="wi">${n+1}</b><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div><button class="info" data-a="open" data-i="${id}" aria-expanded="${ui.open===id}"><b>${p.n}</b>${fan?`<span class="tg au">${price(p)} altın</span>`:''}<span class="tg">${p.pos.map(x=>POSN[x]).join(' ')}</span>${dvT(p)}${no?`<span class="mut pi">${no}</span>`:''}</button></div><div class="row"><button class="btn sm grow" data-a="pick" data-i="${id}" ${!my||no?'disabled':''}>Seç</button>${ab('wsUp',id,'yukarı al','▲',!n)}${ab('wsDn',id,'aşağı al','▼',n===A.length-1)}${ab('ws',id,'listeden çıkar','Çıkar')}</div>${ui.open===id?`<div class="det">${attrs(p)}</div>`:''}</div>`}).join('')}
  ${G.length?`<h3 class="wh">Alınanlar</h3>${G.map(id=>`<div class="wg"><span><b>${P[id].n}</b> <span class="mut">${w(id)===t?'sen aldın':`${esc(w(id)?.n||'')} aldı`}</span></span>${ab('ws',id,'listeden çıkar','Çıkar')}</div>`).join('')}`:''}`}
function olHtml(){const {r,i}=turnOf(S.turn);if(!r)return'';if(ui.wo)return wlHtml();const tn=T(i),t=T(vI(i)),ws=t.ws||[],my=mine(i),dis=my?'':'disabled',tk=taken(),tc=C[t.coach],fan=t.au!=null,q=ui.q.trim(),free=P.filter(p=>!tk.has(p.id)),why=p=>whyNot(t,p,free);
  const sp=ui.slot!=null&&t.xi[ui.slot]==null?F[t.form][ui.slot][0]:null;let L=fltRun(q||ui.g==='A'?free:free.filter(p=>p.g===ui.g),ui.f,t,q,why);if(sp&&!q)L=L.map(p=>[p,fit(p,sp)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  const N=ui.lim||60,row=p=>{const k=placeOf(t,p,ui.slot),pf=planFit(tc,p),no=why(p),z=bondN(p,t);let ch=null;if(k>=0){const xi=[...t.xi];xi[k]=p.id;ch=chem(xi,t.form,t.coach).per[k]}
    return`<div class="li"><div><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div><button class="info" data-a="open" data-i="${p.id}" aria-expanded="${ui.open===p.id}"><b>${p.n}</b>${fan?`<span class="tg au">${price(p)} altın</span>`:''}<span class="tg">${p.pos.map(x=>POSN[x]).join(' ')}</span>${dvT(p)}${k>=0?`<span class="tg ${ch>=7?'g':''}">Kimya ${ch}</span>`:'<span class="tg">Yedeğe</span>'}${S.out?.includes(p.id)?'<span class="tg r">Boşa çıktı</span>':''}${pf?`<span class="tg ${pf>0?'g':'r'}">Plan ${pf>0?'+':''}${pf}</span>`:''}${z?`<span class="tg g">Bağ ${z}</span>`:''}<span class="mut pi">${pInfo(p,t)}</span></button><div class="rx"><button class="btn sm ${no&&!dis?'lt':''}" data-a="${no&&!dis?'why':'pick'}" data-i="${p.id}" ${dis}>${no&&!dis?'Neden?':'Seç'}</button><button class="str" data-a="ws" data-i="${p.id}" aria-pressed="${ws.includes(p.id)}" aria-label="${p.s}, istek listesi">${ws.includes(p.id)?'★':'☆'}</button></div></div>${ui.open===p.id?`<div class="det">${dis?`<p class="why">Seçim sırası şu an ${esc(tn.n)} takımında.</p>`:no?`<p class="why">${no}</p>`:''}${attrs(p)}<p class="mut">${DURN[dur(p)]} · ${p.nat} · ${p.yr[0]}-${p.yr[1]>=2026?'...':p.yr[1]} · ${p.cl.join(', ')}</p></div>`:''}</div>`};
  const gone=q?P.filter(p=>tk.has(p.id)&&keyOf(p).includes(q.toLocaleLowerCase('tr'))).slice(0,12).map(p=>{const o=S.T.find(x=>x.xi.includes(p.id)||x.bench.includes(p.id));return`<div class="li"><div style="opacity:.75"><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div><div><b>${p.n}</b><div class="mut">${o?esc(o.n)+' takımında, o yüzden seçilemez.':'Futbolu bıraktı.'}</div></div><span></span></div></div>`}).join(''):'';
  return`<p class="mut">${L.length} oyuncu${sp&&!q?`, ${POSN[sp]} mevkisine uygun olanlar üstte`:''}</p>${L.slice(0,N).map(row).join('')||(gone?'':`<p>Buna uyan oyuncu yok.${fCnt(ui.f)?' Filtreyi temizleyip tekrar bak.':''}</p>`)}${L.length>N?`<button class="btn lt" style="width:100%" data-a="more">Daha fazla göster (${L.length-N})</button>`:''}${gone}`}
// Seçim sırasında oyuncuyu taşı: a ve b sahadaki yer numarası ya da 'b'+yedek
function moveP(lk,a,b){const B=x=>typeof x==='string',t0=T(lk),ex=[a,b].map(x=>B(x)?+x.slice(1):t0.xi[x]);if(B(a)&&B(b))return;
  const go=()=>{const t=T(lk);if(S.v!=='draft'||!t||t.cpu||!mine(lk))return false;if([a,b].some((x,q)=>B(x)?!t.bench.includes(ex[q]):t.xi[x]!==ex[q]))return false;
    const s=B(a)?b:a,o=B(a)?a:b,sl=F[t.form],bad=(id,k)=>id!=null&&(P[id].g==='K')!==(sl[k][0]==='GK');
    if(B(o)){const id=+o.slice(1),old=t.xi[s];if(bad(id,s)){toast('Kaleci yalnızca kalede oynar');return false}t.xi[s]=id;t.bench=t.bench.filter(x=>x!==id);if(old!=null)t.bench.push(old)}
    else{if(bad(t.xi[a],b)||bad(t.xi[b],a)){toast('Kaleci yalnızca kalede oynar');return false}[t.xi[a],t.xi[b]]=[t.xi[b],t.xi[a]]}};
  if(net.code)mut(go);else{go();redo()}}
function snap(){S.hist.push(JSON.stringify({T:S.T,turn:S.turn}));if(S.hist.length>40)S.hist.shift()}
function doPick(id,sl){
  const {r,i}=turnOf(S.turn),t=T(i);{const c=r&&t.au!=null?price(P[id]):0;S.lp=[...(S.lp||[]).filter(x=>x[0]<S.turn),[S.turn,i,id,c,+!r,c?t.au-c:0]].slice(-16)}if(r&&t.au!=null)t.au=Math.max(0,t.au-price(P[id]));
  if(r===0){t.coach=id;t.form=C[id].f[0]}
  else if(t.cpu&&t.xi.includes(null)&&P[id])t.xi=arrange(t.xi.filter(x=>x!=null).concat(id),t.form,t.coach);
  else{const k=placeOf(t,P[id],sl);if(k>=0)t.xi[k]=id;else t.bench.push(id)}
  S.turn++;
}
// İstek listesinin en üstteki alınabilir oyuncusu
function wsPick(t){if(!t.ws?.length)return null;const tk=taken(),free=P.filter(p=>!tk.has(p.id));return t.ws.find(id=>P[id]&&!tk.has(id)&&canBuy(t,P[id],free))??null}
function autoTurn(){const {r,i}=turnOf(S.turn),t=T(i),tk=taken();for(const x of t.rel||[])tk.add(x);if(r===0)return doPick(autoCoach(S.T.map(t=>t.coach)));
  {const w=wsPick(t);if(w!=null)return doPick(w)}
  if(!hasK(t)&&slotsLeft(t)<=1){const free=P.filter(p=>!tk.has(p.id)),k=free.filter(p=>p.g==='K'&&canBuy(t,p,free)).sort((a,b)=>b.o-a.o)[0];if(k)return doPick(k.id)}
  doPick(t.au!=null?budgetPick(t,tk):autoPick(t,tk))}
function advance(){const N=draftN(),z=()=>{const t=T(turnOf(S.turn).i);return t.cpu||t.auto||(t.wa&&turnOf(S.turn).r&&wsPick(t)!=null)};
  while(S.turn<N&&z())autoTurn();
  if(S.turn>=N){S.T.forEach(t=>{delete t.ws;delete t.wa;delete t.rel;if(t.xi.includes(null))fixXI(S,t,false);if(S.tq&&t.tk)t.roles=autoRoles(t);else initTac(t)});S.tq=null;delete S.out;makeFixtures();autoBots();S.v='hub';S.hist=[]}}
function after(){
  ui.slot=ui.open=ui.look=ui.mv=null;ui.q='';ui.lim=60;advance();if(S.v==='hub')toast('Kadrolar hazır!');
  save();draw();scrollTo(0,0);
}
/* ---------- Turnuva ---------- */
function makeFixtures(){
  const n=S.T.length;S.fx=[];S.res=[];S.pl={};if(S.dev){S.dev.s={};S.dev.a={}}S.win=null;S.wv=null;S.wl=null;S.wd=0;S.bk={};S.wkc=null;S.fd=[];S.rt={};S.dt=Date.now();S.tid=Math.random().toString(36).slice(2,10).padEnd(8,'0');S.cup=S.cupOn&&n>2?{c:0,C:Math.ceil(Math.log2(n)),al:S.T.map((_,i)=>i),win:null}:null;S.T.forEach(t=>{delete t.inv;delete t.pen;delete t.tok});setTimeout(()=>{},0);
  S.T.forEach(t=>{for(const k of['lo','mo','bs','gv','skn','sbn','tr'])delete t[k]});S.iv=null;
  const rf=()=>Math.random()*REFS.length|0;
  if(n===2){for(let k=0;k<S.legs;k++)S.fx.push({h:k%2,a:1-k%2,ko:S.legs===1,fin:S.legs===1,ref:rf()});return}
  let a=[...Array(n).keys()];if(n%2)a.push(-1);const m=a.length;
  for(let l=0;l<S.legs;l++){let q=[...a];for(let r=0;r<m-1;r++){for(let i=0;i<m/2;i++){let x=q[i],y=q[m-1-i];if(x<0||y<0)continue;if((r+l)%2)[x,y]=[y,x];S.fx.push({h:x,a:y,r:l*(m-1)+r+1,ref:rf()})}q.splice(1,0,q.pop())}}
  startTasks(S);
}
// Tarafsız saha: final ve kupa maçları
const neut=f=>!!(f.fin||f.cup),isD=f=>!!f&&dbOk().some(d=>d.includes(f.h)&&d.includes(f.a)),winOf=r=>(r.pen?r.pen[0]>r.pen[1]:r.g[0]>r.g[1])?r.h:r.a;
const wkN=r=>r>100?['Kupa finali','Kupa yarı finali','Kupa çeyrek finali'][(S.cup?.C||0)-(r-100)]||'Kupa':r+'. hafta';
// Türkiye Kupası: turlar lig haftalarının arasına yerleşir, eşleşmeler kurayla
function cupUp(){
  const c=S.cup;if(!c||c.win!=null)return;const n=S.res.length;
  if(c.c&&c.dn!==c.c){const L=S.fx.map((f,i)=>[f,S.res[i]]).filter(([f])=>f.r===100+c.c);if(L.some(([,r])=>!r))return;c.dn=c.c;const out=L.map(([f,r])=>winOf(r)===f.h?f.a:f.h);c.al=c.al.filter(i=>!out.includes(i));if(c.al.length===1){c.win=c.al[0];return}}
  const j=S.fx.findIndex((f,i)=>i>=n&&f.r<100);if(j<0)return;const r=S.fx[j].r,W=Math.max(...S.fx.filter(f=>f.r<100).map(f=>f.r));
  if(S.fx.some((f,i)=>i<n&&f.r===r)||r-1<Math.max(c.c+1,Math.floor(W*(c.c+1)/(c.C+1))))return;
  const al=shuf([...c.al]),m=c.c?al.length:2*(al.length-2**(c.C-1));c.c++;const F_=[];for(let i=0;i<m;i+=2)F_.push({h:al[i],a:al[i+1],ko:true,cup:1,r:100+c.c,ref:Math.random()*REFS.length|0});S.fx.splice(n,0,...F_)}
table_=()=>table().map(x=>x.i).reverse();
function table(live=[]){
  const t=S.T.map((_,i)=>({i,o:0,g:0,b:0,m:0,a:0,y:0,p:0}));
  for(const r of [...S.res,...live]){if(r.fin||r.cup)continue;const h=t[r.h],a=t[r.a];h.o++;a.o++;h.a+=r.g[0];h.y+=r.g[1];a.a+=r.g[1];a.y+=r.g[0];if(r.g[0]>r.g[1]){h.g++;a.m++;h.p+=3}else if(r.g[0]<r.g[1]){a.g++;h.m++;a.p+=3}else{h.b++;a.b++;h.p++;a.p++}}
  return t.sort((x,y)=>y.p-x.p||(y.a-y.y)-(x.a-x.y)||y.a-x.a);
}
function champion(){
  if(S.res.length<S.fx.length||!S.fx.length)return null;
  const f=S.res[S.res.length-1];if(f.fin)return (f.pen?f.pen[0]>f.pen[1]:f.g[0]>f.g[1])?f.h:f.a;
  return table()[0].i;
}
function maybeFinal(){
  if(S.res.length<S.fx.length||S.fx.some(f=>f.fin))return;
  const t=table(),[a,b]=t,tie=a.p===b.p&&a.a-a.y===b.a-b.y&&a.a===b.a;
  if((S.T.length>2&&S.fin)||tie){S.fx.push({h:a.i,a:b.i,ko:true,fin:true,ref:2+(Math.random()*4|0)});toast('Final eşleşmesi belli oldu!')}
}
// Bilgisayarların kendi aralarındaki maçlar arka planda oynanır (final hariç)
function botGame(f){const t=sides(f).map(i=>{const t=fixT(T(i));cpuTrain(S,t,S.res.length);fixXI(S,t,true);return snapT(S,t)}),m=newMatch(t[0],f.h,t[1],f.a,!!f.ko,undefined,!neut(f),makeCtx(S,f,t,[],[]));m.T.forEach(s=>s.cpu=1);record(f,runOut(m),true)}
function autoBots(){
  if(!S.fx.length||S.T.every(t=>t.cpu))return 0;let n=0;
  for(;;){maybeFinal();const f=S.fx[S.res.length];if(!f||S.win||S.wv||f.fin||!T(f.h).cpu||!T(f.a).cpu)return n;botGame(f);n++}
}
const statRows=key=>{const m={};for(const r of S.res)for(const g of r.goals){const id=key==='g'?g.id:g.as;if(id==null)continue;const w=g.s?r.a:r.h;(m[id]??={id,w,n:0}).n++}return Object.values(m).sort((a,b)=>b.n-a.n).slice(0,8)};
function resultText(){const c=champion();return`EFSANE KARMA (${CATS[S.cat||'w'].n})\n${c!=null?`Şampiyon: ${T(c).n} (${C[T(c).coach].n})\n`:''}${S.res.map(r=>`${r.fin?'Final: ':r.cup?'Kupa: ':''}${T(r.h).n} ${r.g[0]}-${r.g[1]} ${T(r.a).n}${r.pen?` (pen. ${r.pen[0]}-${r.pen[1]})`:''}`).join('\n')}\nGol kralı: ${statRows('g').slice(0,1).map(x=>`${P[x.id].n} (${x.n})`).join('')||'yok'}${betKing()?'\n'+betKing():''}`}
const sides=f=>[f.h,f.a],isReady=k=>!!(mt&&mt.i===cf()&&mt.ready[k]);
function hubBtn(f){
  const wa=weekAsk();if(wa)return host()?`<p style="text-align:center;font-weight:600;margin:auto;padding-bottom:10px">${wkN(wa.r)}, ${wa.L.length} maç aynı anda oynansın mı? <span id="wcd">15</span><br><span class="nb">Cevap vermezsen maçlar tek tek oynanır.</span></p><div class="row"><button class="btn red grow" data-a="wk1" data-i="${wa.r}">Evet, aynı anda</button><button class="btn lt grow" data-a="wk0" data-i="${wa.r}">Hayır, tek tek</button></div>`:`<p style="text-align:center;margin:auto">Oda kurucusu bu haftanın maçları aynı anda mı oynansın diye karar veriyor. Cevap vermezse tek tek oynanır. <span id="wcd">15</span></p>`;
  const b='<button class="btn red" style="width:100%" data-a="prep">Maça hazırlan</button>';if(!net.code)return humans(f).length?b:'<div class="row"><button class="btn red grow" data-a="kick">Maçı izle</button><button class="btn lt grow" data-a="simNow">Sonucu göster</button></div>';
  const w=sides(f).map((i,k)=>[i,k]).filter(([i,k])=>!T(i).cpu&&!isReady(k)),my=w.find(([i])=>mine(i));
  return(my?b:`<p style="text-align:center;font-weight:600;padding-bottom:8px">${w.length?`Bekleniyor: ${w.map(([i])=>nmT(i)).join(', ')}`:'Maç başlamaya hazır.'}</p>`)+(host()&&!my?`<button class="btn lt" style="width:100%" data-a="force">${w.length?'Beklemeden başlat':'Maçı başlat'}</button>`:'');
}
const betRow=()=>{const n=S.res.map((x,i)=>x.bet?i:-1).filter(i=>i>=0).pop();if(n==null)return'';const b=S.res[n].bet;return`<section class="pan"><div class="row sp"><h3>Son bahis</h3><button class="btn lt sm" data-a="seeWh" data-i="${n}">Sonucu gör</button></div>${b.w!=null?`<p>${nmT(b.w)} ${RW[b.rw][0]} kazandı, ${nmT(b.l)} ${PN[b.pn][0]} cezası aldı.</p>`:'<p>Kazanan ve kaybeden çıkmadı.</p>'}</section>`};
const stat=t=>{const L=squad(t).map(id=>[id,pst(S,id)]).filter(([id,q])=>q.ban||q.inj||q.y||(q.f??100)<98||formOf(S,id)).sort((a,b)=>(okP(S,a[0])?1:0)-(okP(S,b[0])?1:0)||(a[1].f??100)-(b[1].f??100));
  return`${t.inv?.length?`<p><b>Ödül çantası:</b> ${t.inv.map(k=>RW[k][0]).join(', ')}</p>`:''}${t.pen?.length?`<p><b>Sıradaki maç cezası:</b> ${PN[t.pen[0]][0]}</p>`:''}${L.length?`<table><tr><th>Oyuncu</th><th>Durum</th><th>Sarı</th><th>Enerji</th></tr>${L.map(([id,q])=>`<tr><td>${plus(id)}${P[id].s}${fArr(id)} <span class="mut">${DURN[dur(P[id])]}</span></td><td>${okP(S,id)?'':`<span class="tg r">${whyP(S,id)}</span>`}</td><td>${q.y||0}/3</td><td>%${fresh_(S,id)}</td></tr>`).join('')}</table>`:''}`};
function vHub(){
  const nx=S.fx[S.res.length],ch=champion(),tb=table();
  let top;
  if(ch!=null){const t=T(ch);top=`<header class="hero"><div style="display:grid;grid-template-columns:minmax(0,1fr) 130px;gap:12px;align-items:center"><div style="padding:0"><h1>${esc(t.n)} şampiyon!</h1><p>${C[t.coach].n} yönetiminde, ${C[t.coach].plan.toLocaleLowerCase('tr')} ile kupayı kaldırdı.</p>${betKing()?`<p><b>👑 ${esc(betKing())}</b></p>`:''}</div><svg style="height:150px" viewBox="0 0 100 120" role="img" aria-label="Kupa"><path d="M24 14H8q0 34 26 36M76 14h16q0 34-26 36" fill="none" stroke="#a87400" stroke-width="7"/><path d="M22 8h56q0 56-22 62v18h14v12H30V88h14V70Q22 64 22 8z" fill="#fff3b0"/><path d="M58 8h20q0 56-22 62v18h14v12H54z" fill="#e0a800"/><path d="M22 100h56v14H22z" fill="#15130a"/><path d="M20 8h60" stroke="#15130a" stroke-width="4"/></svg></div></header>`}
  else if(WG)top=vWeek();
  else top=`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">${nx.fin?'Büyük final':nx.cup?wkN(nx.r):`${isD(nx)?'DERBİ! ':''}${S.sn>1?S.sn+'. sezon, sıradaki':'Sıradaki'} maç (${S.res.length+1}/${S.fx.length})`}</h2><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:14px;align-items:center;text-align:center;padding:12px 0">${[nx.h,nx.a].map(i=>`<div style="padding:0"><div style="width:76px;margin:auto;padding:0">${shirt(T(i).k)}</div><h3>${nmT(i)}</h3><span style="font-size:14px">${C[T(i).coach].s}${neut(nx)?'':i===nx.h?', ev sahibi':', deplasman'}</span></div>`).join('<span class="cd" style="font-size:34px">-</span>')}</div><p style="text-align:center;padding-bottom:10px;margin:auto">Hakem ${refOf(nx)[0]}, ${REFN[refOf(nx)[1]].toLocaleLowerCase('tr')}</p>${hubBtn(nx)}</div></header>`;
  const tabs=[['fx','Maçlar'],['tb','Puan'],['st','Krallık'],['sq','Kadro'],...(S.cup?[['cp','Kupa']]:[])];let b='';if(ui.tab==='cp')b=S.cup?cupBox():'';
  if(ui.tab==='fx')b=S.fx.map((f,i)=>{const r=S.res[i],wk=f.fin?'Final':f.r?wkN(f.r):'';return`${wk&&(i===0||S.fx[i-1].r!==f.r||f.fin)?`<h3 class="wk">${wk}</h3>`:''}<div class="fx"><span>${nmT(f.h)} ${dot(f.h)}</span><b>${r?`${r.g[0]}-${r.g[1]}`:f.fin?'final':'-'}</b><span>${dot(f.a)}${nmT(f.a)}</span>${r?`<span class="mut" style="grid-column:1/-1;text-align:center">${r.pen?`Penaltılar ${r.pen[0]}-${r.pen[1]}. `:''}Maçın adamı: ${P[r.mm].s}${r.oz?`<details class="oz"><summary>Maçın hikâyesi</summary>${esc(r.oz)}</details>`:''}${r.bad?`. Eksikler: ${r.bad.map(([id,,k])=>`${k>0?'<i class="inj" role="img" aria-label="sakat">+</i>':''}${P[id].s} (${k==='r'?'kırmızı':k==='s'?'3 sarı':k>900?'futbolu bıraktı':k>90?'sezonu kapattı':k+' maç sakat'})`).join(', ')}`:''}</span>`:''}</div>`}).join('');
  if(ui.tab==='tb')b=`<table><tr><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>Av</th><th>P</th></tr>${tb.map(x=>`<tr><td>${dot(x.i)}${nmT(x.i)}</td><td>${x.o}</td><td>${x.g}</td><td>${x.b}</td><td>${x.m}</td><td>${x.a-x.y>0?'+':''}${x.a-x.y}</td><td><b>${x.p}</b></td></tr>`).join('')}</table>${S.fx.some(f=>f.fin)?'<p class="mut">Final maçı puan tablosuna sayılmaz.</p>':''}`;
  if(ui.tab==='st')b=S.res.length?`<div class="two">${[['g','Gol'],['a','Asist']].map(([k,l])=>`<table><tr><th>Oyuncu</th><th>${l}</th></tr>${statRows(k).map(x=>`<tr><td>${dot(x.w)}${P[x.id].s}</td><td><b>${x.n}</b></td></tr>`).join('')||'<tr><td colspan="2">Henüz yok</td></tr>'}</table>`).join('')}</div>`:'<p>İlk maçtan sonra gol ve asist krallığı burada.</p>';
  if(ui.tab==='sq'){const i=ui.side%S.T.length,t=T(i);b=seg('side',S.T.map((x,j)=>[j,esc(x.n)]),i)+`<h3>${C[t.coach].n}, ${fN(t.form)}</h3>`+pitch(t,{cond:freshMap(t),st:1})+chemBar(t)+str(t)+(t.au!=null?`<p><b>Kadro değeri:</b> ${worthOf(t)} altın, bütçede kalan ${t.au}.</p>`:'')+dvBox(t)+`<p><b>Yedekler</b></p><div class="row">${t.bench.map(x=>`<button class="btn lt sm" data-a="info2" data-i="${x}">${plus(x)}${P[x].s}</button>`).join('')}</div><p class="mut">Bilgisi için oyuncuya dokun.</p>`+stat(t)}
  let bi=S.res.length;while(bi>0&&S.res[bi-1].auto)bi--;const bots=S.res.slice(bi);
  const other=bots.length?`<section class="pan"><h3>Diğer sahalarda</h3><p class="mut">Bilgisayarlar kendi aralarında oynadı.</p>${bots.map(r=>`<div class="fx"><span>${nmT(r.h)} ${dot(r.h)}</span><b>${r.g[0]}-${r.g[1]}</b><span>${dot(r.a)}${nmT(r.a)}</span></div>`).join('')}</section>`:'';
  return top+`<main class="wrap">${ch!=null?snBox():''}${taskBox()}${ch!=null?awards():''}${ntBtn()}${other}<section class="pan">${seg('tab',tabs,ui.tab)}${b}</section>${paperBox()}${newsBox()}${betRow()}${ui.tab==='st'?rankBox():''}<div class="row"><button class="btn grow" data-a="copy">Sonuçları kopyala</button>${ch==null&&(!net.code||host())?`<button class="btn lt grow" data-a="again">Turnuvayı baştan başlat</button>`:''}${net.code?`<button class="btn lt grow" data-a="leave">Odadan çık</button>${host()?`<button class="btn lt grow" data-a="close">Odayı kapat</button>`:''}`:`<button class="btn lt grow" data-a="new">Yeni oyun</button>`}<button class="btn lt grow" data-a="how">Nasıl oynanır?</button></div>${S.past?.length?`<section class="pan"><h3>Geçmiş sezonlar</h3>${S.past.map(([n,c])=>`<div class="row sp"><span>${n}. sezon</span><b>${esc(c)}</b></div>`).join('')}</section>`:''}${host()&&S.T.some(t=>!t.cpu&&t.u!==net.uid)?`<section class="pan"><h3>Oyundan ayrılan mı var?</h3><p class="mut">Takımını bilgisayara devredebilirsin.</p><div class="row">${S.T.map((t,i)=>!t.cpu&&t.u!==net.uid?`<button class="btn lt sm" data-a="tocpu" data-i="${i}">${dot(i)}${esc(t.n)}</button>`:'').join('')}</div></section>`:''}</main>`;
}
/* ---------- Nasıl oynanır? ---------- */
const hwBtn=()=>get('ek-rehber')?'<button class="btn lt" data-a="how">Nasıl oynanır?</button>':'<button class="btn red hwb" data-a="how">Nasıl oynanır?<small>İlk kez mi giriyorsun? İki dakikada öğren.</small></button>';
const hwE=(n,v,c)=>`<div style="display:grid;grid-template-columns:96px 1fr 42px;gap:8px;align-items:center"><span>${n}</span><span class="bar" style="background:var(--line)"><i style="width:${v}%;background:${c}"></i></span><b>%${v}</b></div>`;
const HW=[
['Oyunun amacı',()=>`<p>Tarihin en iyi futbolcularından bir takım kurarsın, taktiğini yaparsın, arkadaşlarının takımlarıyla lig oynarsın. Lig bitince lider şampiyon olur. Oda kurucusu isterse final ve kupa da eklenir.</p><div class="fig"><b>Sıra hep aynı</b><ol><li>Odaya gir</li><li>Oylamaya katıl</li><li>Hoca ve 20 oyuncu seç</li><li>Maça hazırlan, bahis yap, maçı izle</li><li>Şampiyonu gör, yeni sezona geç</li></ol></div>`],
['Odaya girmek',()=>`<ul><li>Bir kişi <b>Yeni oda kur</b> der, adını yazar ve oda şifresi koyabilir.</li><li>${WEB?'<b>Davet bağlantısını paylaş</b> düğmesiyle bağlantıyı gruba atar.':'Arkadaşları odayı <b>Açık odalar</b> listesinde görür.'} En fazla 8 kişi olur, boş yerlere bilgisayar eklenir.</li><li>Oyuncu havuzunu, lig türünü ve maç sayısını kurucu seçer.</li><li>Tek telefonla oynayacaksanız yukarıdan <b>Tek telefon</b> bölümünü seçin.</li></ul><div class="fig"><b>İki lig türü var</b><p><b>Klasik:</b> Sıran gelince istediğin oyuncuyu alırsın.</p><p><b>Fantezi:</b> 250 altının olur, her oyuncunun fiyatı vardır. Aynı takımdan en fazla 5 oyuncu alabilirsin.</p></div>`],
['Oylama',()=>`<p>Online oyun başlarken birkaç özellik sırayla oylanır. Çoğunluk ne derse o olur, eşitlikte kurucu karar verir.</p><ul><li><b>90 saniye seçim süresi:</b> Süre dolarsa oyuncuyu bilgisayar seçer. Hayır çıkarsa herkes beklenir.</li><li><b>Şike ve şaibe:</b> Gizlice rakibi zayıflatırsın, yakalanırsan ceza alırsın.</li><li><b>Gizli görev:</b> Yaparsan ödül, yapamazsan ceza gelir.</li><li><b>Oyuncu gelişimi:</b> Reytingler sezon boyunca kalıcı olarak değişir.</li><li><b>Maç sonu röportajı:</b> Verdiğin cevap takımın moralini değiştirir.</li></ul>`],
['Oyuncu seçmek',()=>`<ul><li>Önce teknik direktörünü seçersin. Her hocanın sevdiği bir oyun planı ve oyuncu tipi var.</li><li>Sonra sırayla 20 oyuncu alırsın: 11 asıl, 9 yedek. Her turda sıra tersine döner.</li><li>İstediğin mevkiden istediğin kadar al, yeter ki bir kalecin olsun.</li><li>Sahadaki oyuncuya, sonra gideceği yere dokununca yeri değişir.</li></ul><div class="fig"><b>★ İstek listesi</b><p>Sıra sende değilken beğendiğin oyuncuların yıldızına dokun. Bu oyuncuyu almaz, listene ekler. Sıran gelince listeden seçersin.</p></div>`],
['Kimya',()=>`<p>Aynı ülkeden, aynı kulüpten ya da aynı dönemden oyuncular birbirini tanır. Yan yana oynarlarsa ikisi de güçlenir.</p><div class="fig"><svg viewBox="0 0 300 74" role="img" aria-label="Üç oyuncu, aralarında yeşil ve kırmızı kimya çizgisi"><path d="M50 34H150" stroke="#23894a" stroke-width="7"/><path d="M150 34H250" stroke="#d91e18" stroke-width="7"/>${[[50,'Hagi'],[150,'Popescu'],[250,'Yabancı']].map(([x,n])=>`<circle cx="${x}" cy="34" r="19" fill="#15130a"/><text x="${x}" y="40" text-anchor="middle" font-size="16" font-weight="800" fill="#ffd21c">${n[0]}</text><text x="${x}" y="70" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor">${n}</text>`).join('')}</svg><p><b>Yeşil</b> çizgi güçlü, <b>sarı</b> orta, <b>kırmızı</b> zayıf bağ demek.</p></div><p>Oyuncu kendi mevkisinde oynamazsa puanı düşer. Yanındaki etiket o yerde kaç puanlık oynadığını gösterir: yeşil kendi yeri, sarı idare eder, kırmızı yabancı.</p>`],
['Maça hazırlık',()=>`<p><b>Maça hazırlan</b> düğmesine basınca açılır. Dört bölüm var: Kadro, Plan, Roller, Özel.</p><ul><li><b>Rakip raporu</b> rakibin zayıf yerini söyler ve taktik önerir. Tek dokunuşla uygularsın.</li><li><b>Hakem</b> yumuşaksa temkinli, sertse sert oynama.</li><li><b>Hocanın planı</b> çoğu zaman en iyi seçimdir, takım ona alışıktır.</li></ul><div class="fig"><b>Enerji ve form</b>${hwE('Dinlenmiş',100,'#23894a')}${hwE('3 maç üst üste',84,'#d98f00')}<p>Oynayan yorulur, bir maç dinlenen %100 olur. <i class="fa g">▲</i> formda, <i class="fa r">▼</i> formsuz demek.</p><p><b>Antrenman:</b> Her maç öncesi 3 oyuncu çalıştırabilirsin. Forma girer ama enerjisi %15 düşer.</p></div><p>Bitince <b>Hazırım</b> de.</p>`],
['Bahis ve çark',()=>`<p>Maçı oynamayanlar maç önünde bahis yapar: sonuç, gol, kart, penaltı, kırmızı kart, VAR.</p><ul><li>En çok bilen çarktan <b>ödül</b> kazanır, mesela ödünç oyuncu.</li><li>En az bilene <b>ceza</b> çıkar, mesela yorgun takım.</li><li>Ödülünü maça hazırlıkta çantandan kullanırsın. Ceza sıradaki maçında kendiliğinden işler.</li><li>Boş bıraktığın soruda ihtimali yüksek olan seçilir.</li></ul>`],
['Maç sırasında',()=>`<ul><li>Alttaki çubukta <b>sohbet</b>, tepkiler ve <b>mola</b> var.</li><li><b>Mola:</b> 3 hakkın var, 45 saniye sürer. Oyuncu ve taktik değiştirirsin. Devre arasında da değiştirebilirsin.</li><li>Maç başına en fazla <b>5 oyuncu</b> değiştirirsin.</li><li><b>Penaltıda</b> atan ve kaleci sol, orta, sağ seçer. Aynı yeri seçerlerse kaleci büyük ihtimalle kurtarır.</li></ul><div class="fig"><b>Sakatlık ve kart</b><p><i class="inj">+</i> sakat demek. Kırmızı gören ya da 3 sarısı biriken oyuncu sonraki maçta oynayamaz.</p></div>`],
['Yaş ve gelişim',()=>`<p>Oylamada <b>Oyuncu gelişimi</b> kabul edilirse reytingler kalıcı olarak değişir. Yalnızca güncel oyuncu havuzlarında vardır.</p><ul><li><b>İyi oynayan</b> bir sezonda en fazla +3 alır, <b>kötü oynayan</b> en fazla −3 düşer. Yedekten girmek ve antrenman da tecrübe kazandırır.</li><li><b>Potansiyel</b> oyuncunun çıkabileceği yeri gösterir. Gençler oynadıkça ona yaklaşır. Kesin değildir, oynamayan genç potansiyelini kaybedebilir.</li><li><b>33 yaşından sonra</b> reyting her sezon düşer, kaleciler 3 yıl geç yaşlanır. Sonunda futbolu bırakırlar.</li><li>Çok ağır sakatlık futbolu bitirebilir.</li><li>Bırakan herkesin yerine boşta genç bir yetenek çıkar.</li></ul><div class="fig"><b>Fantezide altın</b><p>Gelişen oyuncunun fiyatı artar. Satarsan güncel fiyatını alırsın. Yeni sezonda herkesin bütçesi yeniden 250 olur, kadrosunun değerini artıran en fazla 30 altın ödül alır.</p></div>`],
['Maçtan sonra',()=>`<ul><li><b>Röportaj</b> varsa 15 saniyede cevap ver. Salon beğenirse takımın biraz güçlenir, beğenmezse zayıflar.</li><li><b>Transfer:</b> Klasik ligde 3 haftada bir, fantezide her hafta sorulur. Çoğunluk isterse açılır. Boştaki oyuncularla değiştirirsin ya da arkadaşına takas teklif edersin.</li><li>Ana ekranda puan durumu, gol krallığı, kadrolar ve gazete var.</li></ul>`],
['Şampiyonluk ve yeni sezon',()=>`<p>Bütün maçlar bitince şampiyon ve sezonun enleri açıklanır.</p><div class="fig"><b>Aynı takımla devam</b><ol><li>Kurucu <b>Yeni sezona geç</b> der.</li><li>Klasik ligde 7 oyuncu, fantezide en az 100 altınlık oyuncu bırakırsın.</li><li>Boşalan yerlere yeniden oyuncu seçersin. Geçen sezonun sonuncusu ilk seçer.</li></ol></div><p>Artık hazırsın. İyi maçlar!</p>`]];
function hwDraw(){const n=ui.hw|0,L=HW.length,h=n?`<div class="row sp"><span class="mut">${n}/${L}</span><button class="btn lt sm" data-a="mx">Kapat</button></div><h2>${HW[n-1][0]}</h2>${HW[n-1][1]()}<div class="row nav"><button class="btn lt grow" data-a="hwG" data-i="${n-1}">${n>1?'Geri':'Konular'}</button>${n<L?`<button class="btn red grow" data-a="hwG" data-i="${n+1}">İleri</button>`:'<button class="btn red grow" data-a="mx">Oynamaya başla</button>'}</div>`
  :`<h2>Nasıl oynanır?</h2><p>Baştan başla ya da merak ettiğin konuya dokun.</p><button class="btn red" data-a="hwG" data-i="1">Baştan anlat</button><div class="hwc">${HW.map((x,i)=>`<button data-a="hwG" data-i="${i+1}"><b>${i+1}</b>${x[0]}</button>`).join('')}</div><button class="btn lt" data-a="mx">Kapat</button>`;
  modal(`<div class="hw">${h}</div>`);const p=md.querySelector('.pan');if(p)p.scrollTop=0;md.scrollTop=0}
/* ---------- Oyuncu gelişimi ---------- */
function dvBox(t){if(!S.dev)return'';const L=squad(t).map(id=>P[id]).sort((a,b)=>devD(S,b.id)-devD(S,a.id)||(b.pot-b.o)-(a.pot-a.o));return`<details class="dz2"><summary>Yaş, potansiyel ve gelişim</summary><table><tr><th>Oyuncu</th><th>Yaş</th><th>Reyting</th><th>Pot.</th><th>Sezon</th></tr>${L.map(p=>`<tr><td>${p.s}</td><td>${p.age}</td><td>${p.o}</td><td>${p.pot>p.o?p.pot:'-'}</td><td>${dvS(p.id)||'-'}</td></tr>`).join('')}</table></details>`}
// Sezon sonu özeti: bırakanlar, yeni yetenekler, en çok değişenler
function sumBox(){const q=S.dev?.sum;if(!q)return'';const g=(L,f)=>L.map(f).join(', '),ch=([id,d])=>`${P[id].s} ${P[id].o-d} → ${P[id].o}`;return`<section class="pan"><h3>Yeni sezonda neler değişti?</h3>${q.q.length?`<p><b>Futbolu bırakanlar:</b> ${g(q.q,([id,i])=>`${P[id].n} (${nmT(i)})`)}</p>`:''}${q.u.length?`<p><b>Gelişenler:</b> ${g(q.u,ch)}</p>`:''}${q.d.length?`<p><b>Düşenler:</b> ${g(q.d,ch)}</p>`:''}${q.n.length?`<p><b>Yeni yetenekler:</b> ${g(q.n,id=>`${P[id].n} (${P[id].age} yaş, ${P[id].o}, potansiyel ${P[id].pot})`)}</p><p class="mut">Hepsi boşta, seçimde alabilirsin.</p>`:''}</section>`}
/* ---------- Yeni sezon: oyuncu bırakma ---------- */
const RLT=180,relTx=()=>S.opt?.fan?`en az ${RELG} altınlık oyuncu`:`${RELN} oyuncu`;
const snBox=()=>`<section class="pan"><h2>${(S.sn||1)+1}. sezon</h2><p>Kadrolar, hocalar ve taktikler sonraki sezona taşınır. Herkes ${relTx()} bırakır, boşalan yerler için yeniden oyuncu seçilir. Puanlar, sakatlıklar ve cezalar sıfırlanır.${S.dev?' Herkes bir yaş alır, bazıları futbolu bırakır, yeni gençler gelir.':''}</p>${!net.code||host()?`${!S.dev&&isCur(S.cat)?`<p><b>Oyuncu gelişimi bu sezondan itibaren olsun mu?</b> Reytingler kalıcı değişir, oyuncular yaşlanır ve emekli olur.</p>${seg('sng',[[1,'Olsun'],[0,'Olmasın']],ui.sng??1)}`:''}<button class="btn red" data-a="snGo">Yeni sezona geç</button>`:`<p class="mut">Yeni sezonu oda kurucusu ${esc(D.hn)} başlatır.</p>`}</section>`;
const snStart=dv=>{const ch=champion();if(S.v!=='hub'||ch==null)return false;if(!S.dev&&isCur(S.cat)&&dv){(S.opt??={}).gel=1;devInit(S);useDev(S)}startRel(S,table().map(x=>x.i).reverse(),ch);mt=WG=null;relGo()};
const relGo=()=>{if(S.v==='rel'&&!relLeft(S).length){relEnd(S);advance()}};
const relMe=()=>{const L=relLeft(S);return net.code?(L.includes(me())?me():-1):L[0]??-1};
function vRel(){ui.tab='fx';const i=relMe(),L=relLeft(S),fan=S.opt?.fan,hd=`<header class="hero" style="background:var(--k);color:#fff"><div class="row sp" style="flex-wrap:nowrap"><div style="padding:0"><h2 style="color:var(--sun)">${S.sn}. sezon: oyuncu bırak</h2><p>${i>=0&&!net.code?nmT(i)+', kadrondan ':'Kadrondan '}${relTx()} seç.</p></div>${net.code&&S.pt?`<b class="cd" id="cd" style="font-size:42px;flex:none;text-align:end">${RLT}</b>`:''}</div></header>`,
  oth=net.code?`<section class="pan"><p>${L.length?'Bekleniyor: '+L.map(nmT).join(', '):'Seçim açılıyor.'}</p>${host()&&L.length?'<button class="btn lt" data-a="relAll">Beklemeden geç</button><p class="mut">Seçmeyenlerin bırakacağı oyuncuları bilgisayar seçer.</p>':''}<button class="btn lt" data-a="leave">Odadan çık</button></section>`:'';
  if(i<0)return hd+`<main class="wrap">${sumBox()}${me()>=0&&net.code?'<section class="pan"><p><b>Seçimin alındı.</b> Herkes bitirince oyuncu seçimi açılır.</p></section>':''}${oth}</main>`;
  const t=T(i),k=S.sn+'/'+i;if(ui.rl?.k!==k)ui.rl={k,L:[]};const R=ui.rl.L,sum=relSum(S,R),n=relNeed(S,t),ok=sum>=n,u=fan?' altın':' oyuncu';
  return hd+`<main class="wrap">${sumBox()}<section class="pan">${t.ret?.length?`<p><b>Futbolu bırakan ${t.ret.map(x=>P[x].s).join(', ')} bıraktıklarına sayıldı.</b></p>`:''}<p class="mut">Bıraktığın oyuncular boşa çıkar, başkaları alabilir. Sen bu seçimde geri alamazsın.${fan?S.dev?` Yeni sezon bütçen ${t.tot} altın${t.tot>GOLD?`, bunun ${t.tot-GOLD} altını oyuncu geliştirdiğin için ödül`:''}. Kalan oyuncuların güncel fiyatı bundan düşer.`:` Fiyatları bütçene döner, şu an ${t.au} altının var.`:''} İstersen daha fazlasını da bırakabilirsin.</p><div class="list">${squad(t).sort((a,b)=>P[b].o-P[a].o).map(id=>{const p=P[id],on=R.includes(id);return`<div class="li rlr${on?' on':''}"><div><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div><button class="info" data-a="info" data-i="${id}"><b>${p.n}</b>${fan?`<span class="tg au">${price(p)} altın</span>`:''}<span class="tg">${posL(p)}</span>${dvT(p)}<span class="tg">${t.xi.includes(id)?'İlk 11':'Yedek'}</span></button><button class="btn sm ${on?'red':'lt'}" data-a="relT" data-i="${id}" aria-pressed="${on}">${on?'Vazgeç':'Bırak'}</button></div></div>`}).join('')}</div></section>${oth}</main><div class="relb"><div><b>${sum}/${n}</b>${u}${fan?`, seçime ${relAu(S,t,R)} altınla girersin`:''}</div><button class="btn red" data-a="relOk" ${ok?'':'disabled'}>${ok?R.length?`${R.length} oyuncuyu bırak`:'Devam et':`${n-sum}${u} daha seç`}</button></div>`}
// Süre oylandıysa seçmeyenin yerine 3 dakika sonra bilgisayar seçer
function relTick(){if(!net.code||S.v!=='rel'||!S.pt){ui.rt=null;return}if(ui.rt?.k!==S.sn)ui.rt={k:S.sn,t:Date.now(),f:0};const s=(Date.now()-ui.rt.t)/1000,e=$('#cd');if(e)e.textContent=Math.max(0,Math.ceil(RLT-s));if(net.write!==false&&me()>=0&&s>RLT+(host()?0:3+me()*2)+ui.rt.f*6){ui.rt.f++;relAll()}}
const relAll=()=>{const n=S.sn;mut(()=>{if(S.v!=='rel'||S.sn!==n)return false;for(const i of relLeft(S))T(i).rl=relBot(S,T(i));relGo()})};
const freshMap=t=>Object.fromEntries(squad(t).map(id=>[id,fresh_(S,id)]));
/* ---------- Gizli görev, basın toplantısı, gündem ---------- */
const taskBox=()=>{const i=net.code?me():-1,q=i>=0&&T(i).gv;if(!q||T(i).cpu)return'';const G=GV[q.k],o=q.o;
  return`<section class="pan gv"><div class="row sp"><h3>Gizli görevin</h3><span class="tg ${q.st===1?'g':q.st===2?'r':''}">${q.st===1?'Yapıldı':q.st===2?'Yapılamadı':q.x+'/'+q.n}</span></div><p><b>${G[0](q.n)}</b></p>${q.st?`<p class="mut">${q.st===1?'Ödülün':'Cezan'}: ${q.p}.</p>`:`<span class="bar"><i style="width:${Math.min(100,q.x/q.n*100)}%"></i></span><p class="mut">Son gün ${q.to}. haftanın sonu. Yaparsan ödül çarkından bir ödül, yapamazsan bir ceza alırsın. Bunu yalnızca sen görüyorsun.</p>`}${o?`<p class="mut">Önceki görev: ${o[0]}, ${o[1]===1?'yapıldı, ödülü '+o[2]:'yapılamadı, cezası '+o[2]}.</p>`:''}</section>`};
/* ---------- Maç sonu röportajı: 15 saniye içinde söz söyleyen kürsüye çıkar ---------- */
const IVS=15,ivId=()=>S.iv?(S.tid||S.lk||'')+'/'+S.iv.k:'',ivOn=()=>{if(!S.iv?.L.length)return false;if(ui.ivd==null)ui.ivd=get('efsane-karma-roportaj')||'';return ui.ivd!==ivId()};
const ivMe=()=>{const w=ivWait(S);return net.code?w.find(i=>i===me()):w[0]};
// Önce kendi maçının, sonra diğer maçların röportajları
const ivQ=()=>{const m=me(),own_=S.iv.L.find(x=>x[0]===m)?.[1];return S.iv.L.filter(([i])=>S.iv.a[i]).sort((a,b)=>(b[1]===own_)-(a[1]===own_))};
const ivKey=()=>{const w=ivWait(S);return ivId()+(w.length?'?'+(net.code?ivMe()??w.join():w[0]):'!'+(ui.iw?.n||0))};
const ivEnd=()=>{ui.ivd=ivId();put('efsane-karma-roportaj',ui.ivd);cancelAnimationFrame(ui.ir);ui.iw=null;draw();scrollTo(0,0)};
function vIv(){const w=ivWait(S),i=ivMe(),hd=(t,p,c)=>`<header class="hero" style="background:var(--k);color:#fff"><div class="row sp" style="flex-wrap:nowrap"><div style="padding:0"><h2 style="color:var(--sun)">${t}</h2><p>${p}</p></div>${c?`<b class="cd" id="ivc" style="font-size:48px">${IVS}</b>`:''}</div></header>`,sc=r=>`${nmT(r.h)} ${r.g[0]}-${r.g[1]} ${nmT(r.a)}`;
  if(w.length){const r=S.res[S.iv.L.find(x=>x[0]===(i??w[0]))[1]],oz=r.oz?`<section class="pan"><h3>Maçın hikâyesi</h3><p>${esc(r.oz)}</p></section>`:'';
    if(i==null)return hd('Maç sonu röportajı',sc(r),1)+`<main class="wrap"><section class="pan"><p>${w.map(nmT).join(', ')} ne söyleyeceğini düşünüyor.</p></section>${oz}</main>`;
    const q=BQ[bqOf(r,i)];return hd(net.code?'Gazeteciler seni bekliyor':`${nmT(i)}, gazeteciler seni bekliyor`,sc(r),1)+`<main class="wrap"><section class="pan"><h3>“${q[0]}”</h3>${q[1].map((t,a)=>`<button class="btn lt ans" data-a="bs" data-i="${a}" data-v="${i}"><b>${t}</b><small>${BM[a][0]}. ${BM[a][1]}</small></button>`).join('')}<button class="btn" data-a="bsNo" data-i="${i}">Röportaja çıkma</button><p class="mut">Süre dolarsa röportaja çıkmazsın, takımın etkilenmez.</p></section>${oz}</main>`}
  const L=ivQ(),x=L[ui.iw?.n||0];if(!x)return hd('Maç sonu röportajı','Kimse röportaja çıkmadı.')+'<main class="wrap"><button class="btn red" data-a="ivE">Devam et</button></main>';
  const r=S.res[x[1]],t=T(x[0]);return`<main class="wrap"><div class="row sp" style="flex-wrap:nowrap"><h2>${nmT(x[0])}, ${C[t.coach].s}</h2>${L.length>1?`<b>${(ui.iw?.n||0)+1}/${L.length}</b>`:''}</div><div class="ivs"><canvas id="ivcv" role="img" aria-label="Basın odasında ${nmT(x[0])} konuşuyor"></canvas><div class="ivb" id="ivb" aria-live="polite" hidden></div></div><div class="say" id="ivr" aria-live="polite">${sc(r)}</div><button class="btn lt" id="ivn" data-a="ivN">Geç</button></main>`}
function ivPlay(){cancelAnimationFrame(ui.ir);if(ivWait(S).length)return;ui.iw??={n:0};const x=ivQ()[ui.iw.n];if(!x)return;const [i,rn]=x,[a,ok]=S.iv.a[i],q=BQ[bqOf(S.res[rn],i)],t=T(i),pr=makePress({kit:KIT[t.k],ok,calm:a===0}),K=ivKey();let last=performance.now(),st=0;
  const mo=a===0?.3:a===1?(ok?1:.7):1.5,b=(h,c)=>{const e=$('#ivb');if(e){e.hidden=!h;e.className='ivb '+(c||'');e.textContent=h||''}};
  const loop=n=>{const cv=$('#ivcv');if(!cv||app.dataset.iv!==K)return;pr.adv(Math.min(120,n-last));last=n;pr.paint(cv);
    if(st<1&&pr.t>IVT.q){st=1;b('Gazeteci: '+q[0])}if(st<2&&pr.t>IVT.a){st=2;b(q[1][a],'an')}
    if(st<3&&pr.t>IVT.r){st=3;b('');const e=$('#ivr');if(e){e.textContent=ok?`${a?'Salon alkışlıyor!':'Kibar bir alkış geldi.'} ${T(i).n} sonraki maçına %${String(mo).replace('.',',')} fazla güçle çıkacak.`:`Salon yuhluyor! ${T(i).n} sonraki maçına %${String(mo).replace('.',',')} eksik güçle çıkacak.`;e.className='say '+(ok?'iy':'ko')}ok?SES.clap(a?28:12):SES.boo();const v=$('#ivn');if(v){v.textContent='Devam et';v.className='btn red'}}
    if(pr.t>IVT.end+2.5)return act.ivN();ui.ir=requestAnimationFrame(loop)};ui.ir=requestAnimationFrame(loop)}
function ivTick(){if(vw()!=='iv'){return}const w=ivWait(S);if(!w.length){if(!ivQ().length&&ui.iwe!==ivId()){ui.iwe=ivId();toast('Kimse röportaja çıkmadı');ivEnd()}else if(app.dataset.iv!==ivKey())draw();return}
  const i=ivMe(),k=ivId()+(net.code?'':'/'+i);if(ui.it?.k!==k)ui.it={k,t:Date.now(),f:0};const u=ui.it,left=IVS-(Date.now()-u.t)/1000,e=$('#ivc');if(e)e.textContent=Math.max(0,Math.ceil(left));if(left>0)return;
  if(!net.code)return act.bsNo(i);if(net.write===false)return;const m=me();if(i!=null){if(!u.o){u.o=1;act.bsNo(i)}return}
  if(m>=0&&left<-(6+(host()?0:2+m*1.5))-u.f*6){u.f++;const id=ivId();mut(()=>{if(ivId()!==id)return false;let c=0;for(const j of ivWait(S))c+=pressSkip(S,j);return c?undefined:false})}}
const newsBox=()=>S.fd?.length?`<section class="pan"><h3>Gündem</h3>${S.fd.slice(0,7).map(([k,t])=>`<p class="nw ${k}">${esc(t)}</p>`).join('')}</section>`:'';
// Yakalananlar maçtan sonra herkese duyurulur
function czShow(){if(ui.cz==null||ui.cz>S.res.length){ui.cz=S.res.length;return}if(!md.hidden)return;const L=S.res.slice(ui.cz).flatMap(r=>(r.cz||[]).map(c=>[r,c]));ui.cz=S.res.length;
  if(L.length)modal(`<h2>${L.some(([,c])=>c[1]==='sike')?'Şike ortaya çıktı!':'Şaibe ortaya çıktı!'}</h2>${L.map(([r,[i,k,b,j]])=>`<div class="note bad"><b>${nmT(i)}</b><span>${k==='sike'?`${nmT(j)} maçında şike yapmış.${b!=null?` ${P[b].n} sonraki maçta oynayamaz.`:''}`:`${nmT(j)} takımına şaibe karıştırmış. Sonraki maçına %2 eksik çıkacak.`}</span></div>`).join('')}<button class="btn red" data-a="mx">Tamam</button>`)}
/* ---------- Haftanın gazetesi ---------- */
function paper(){
  let n=S.res.length;if(!n)return null;if(S.T.length>2)while(n>0&&S.fx[n]&&S.fx[n].r===S.fx[n-1].r&&!S.fx[n].fin)n--;if(!n)return null;const w=S.fx[n-1],L=[];for(let i=n-1;i>=0&&(i===n-1||(w.r&&S.fx[i].r===w.r&&!w.fin));i--)L.unshift([S.res[i],S.fx[i]]);
  let h=0;for(const c of (S.tid||'')+n)h=(h*31+c.charCodeAt(0))>>>0;const pk=a=>{h=(h*1103515245+12345)>>>0;return a[(h>>>8)%a.length]},U=s=>s.toLocaleUpperCase('tr'),O=[];
  const all=[];for(const [r,f] of L){const O=[];all.push(O);const A=T(r.h).n,B=T(r.a).n,sc=`${r.g[0]}-${r.g[1]}`,d=r.g[0]-r.g[1],W=d>0?A:B,K=d>0?B:A,ln=`${A} ${sc} ${B}`,pn=r.pen?` Penaltılar ${r.pen.join('-')}.`:'',tot=r.g[0]+r.g[1];
    for(const c of r.cz||[])O.push([c[1]==='sike'?100:80,c[1]==='sike'?pk([`${U(T(c[0]).n)} ŞİKEDEN YAKALANDI`,'ŞİKE DEPREMİ']):pk(['KULİSLERDE ŞAİBE SKANDALI',`${U(T(c[0]).n)} KARIŞTIRIRKEN YAKALANDI`]),c[1]==='sike'?`${ln} maçının ardından gerçek ortaya çıktı. ${T(c[0]).n} cephesi sessiz.`:`${T(c[0]).n} tribünde rahat durmadı. ${T(c[3]).n} isyan etti: “Biz biliyorduk.”`]);
    if(f.fin)O.push([95,`KUPA ${U(T(winOf(r)).n)} MÜZESİNDE`,`Büyük finalde skor ${ln}.${pn}`]);else if(f.cup&&S.cup?.C===f.r-100)O.push([94,`TÜRKİYE KUPASI ${U(T(winOf(r)).n)} TAKIMININ`,`Finalde skor ${ln}.${pn}`]);
    if(isD(f))O.push([78,d?`DERBİNİN KRALI ${U(W)}`:'DERBİDE KAZANAN YOK',`${ln}. ${d?K+' taraftarı eve erken döndü.':'İki tribün de sesini boşuna kıstı.'}`]);
    const p0=r.w&&d?r.w[d>0?0:2]:50,hat={};for(const g of r.goals)hat[g.id]=(hat[g.id]||0)+1;const ht=Object.entries(hat).sort((a,b)=>b[1]-a[1])[0];
    if(Math.abs(d)>=4)O.push([70+Math.abs(d),pk([`${U(K)} SAHADAN SİLİNDİ`,`${U(W)} ACIMADI`,`${U(K)} HÂLÂ GOLLERİ SAYIYOR`]),`${ln}. ${pk([K+' kalecisi maçtan sonra bel ağrısından şikâyet etti.','Skor tabelası bir ara bozuldu sanıldı.',K+' soyunma odasında telefonlar kapandı.'])}`]);
    else if(d&&p0<=27)O.push([66,pk(['DEV DEVRİLDİ',`${U(W)} HESAPLARI BOZDU`]),`${ln}. ${W} takımına maçtan önce %${p0} şans veriliyordu.`]);
    else if(ht&&ht[1]>=3)O.push([64,`${U(P[ht[0]].s)} TEK BAŞINA YETTİ`,`${ln} biten maçta ${ht[1]} gol attı.`]);
    else if(tot>=6)O.push([56,'GOL YAĞMURU',`${ln}. ${tot} gol izleyenler parasının karşılığını aldı.`]);
    else if(!tot)O.push([30,pk(['UYKU İLACI GİBİ MAÇ','GOL KAYIP, ARANIYOR']),`${ln}. ${pk(['Tribünde üç kişi uyuyakaldı.','Top toplayıcı çocuklar bile sıkıldı.'])}`]);
    else if(d)O.push([40+Math.abs(d)*3,pk([`${U(W)} ÜÇ PUANI KAPTI`,`${U(W)} İŞİNİ BİLİYOR`,`${U(K)} YİNE ÜZGÜN`]),`${ln}.${pn} ${P[r.mm].s} maçın adamı seçildi.`]);
    else O.push([34,pk(['PUANLAR PAYLAŞILDI','KİMSE KİMSEYİ ÜZMEDİ']),`${ln}.${pn} ${pk(['İki hoca da “biz kazanırdık” dedi.','Beraberliğe en çok bahis oynayanlar sevindi.'])}`])}
  // Her maçtan en önemli haber, yakalanan şike ve şaibe ayrıca
  for(const m of all){m.sort((a,b)=>b[0]-a[0]);O.push(...m.filter(x=>x[0]===100||x[0]===80),...m.filter(x=>x[0]!==100&&x[0]!==80).slice(0,1))}
  O.sort((a,b)=>b[0]-a[0]);const q=(S.fd||[]).find(x=>x[0]==='b'&&x[2]>n-L.length&&x[2]<=n+1),tb=S.T.length>2?table():null;
  return{no:n,t:w.fin?'Final':w.r?wkN(w.r):n+'. maç',L:O.slice(0,4),q:q?.[1],ld:tb?`Zirvede ${T(tb[0].i).n} var, ${tb[0].p} puan. Son sırada ${T(tb[tb.length-1].i).n}.`:''}}
const paperBox=()=>{const g=paper();if(!g)return'';const [a,...b]=g.L;return`<section class="gz"><div class="gh"><b>KARMA SPOR</b><span>${g.t} özel sayısı</span></div><h2>${esc(a[1])}</h2><p>${esc(a[2])}</p>${b.length?`<div class="gc">${b.map(x=>`<div><b>${esc(x[1])}</b><span>${esc(x[2])}</span></div>`).join('')}</div>`:''}${g.q?`<p class="gq">${esc(g.q)}</p>`:''}${g.ld?`<p class="gl">${esc(g.ld)}</p>`:''}<button class="btn" data-a="gzt">Gazeteyi gruba at</button></section>`};
async function paperImg(){const p=paper();if(!p)return;try{await document.fonts?.load('800 40px "Barlow Condensed"')}catch(e){}
  const c=document.createElement('canvas'),W=1080;c.width=W;c.height=2400;const g=c.getContext('2d'),f=(s,w=800,x='"Barlow Condensed"')=>g.font=`${w} ${s}px ${x},Arial,sans-serif`;g.fillStyle='#f6f0dc';g.fillRect(0,0,W,2400);g.textBaseline='top';
  const wrap=(t,x,y,mw,lh)=>{let l='';for(const w of t.split(' ')){const n=l?l+' '+w:w;if(g.measureText(n).width>mw&&l){g.fillText(l,x,y);y+=lh;l=w}else l=n}g.fillText(l,x,y);return y+lh};
  g.fillStyle='#d91e18';g.fillRect(0,0,W,150);g.fillStyle='#fff';let hs=112;do f(hs);while(g.measureText('KARMA SPOR').width>620&&(hs-=4)>40);g.fillText('KARMA SPOR',50,26+(112-hs)/2);f(30,600);g.textAlign='right';g.fillText(p.t+' özel sayısı',W-50,40);g.fillText(new Date().toLocaleDateString('tr-TR'),W-50,82);g.textAlign='left';
  let y=190;const [a,...b]=p.L;g.fillStyle='#15130a';let s=132;f(s);while(s>70&&a[1].split(' ').some(w=>g.measureText(w).width>W-100))f(s-=6);y=wrap(a[1],50,y,W-100,s*1.0)+18;f(40,500,'Barlow');y=wrap(a[2],50,y,W-100,52)+26;
  if(b.length){g.fillRect(50,y,W-100,5);y+=26}for(const x of b){g.fillStyle='#d91e18';f(56);y=wrap(x[1],50,y,W-100,60)+4;g.fillStyle='#15130a';f(33,500,'Barlow');y=wrap(x[2],50,y,W-100,43)+24}
  if(p.q){g.fillStyle='#ffd21c';const y0=y;f(36,600,'Barlow');g.fillStyle='#0000';const y1=wrap(p.q,80,y+24,W-160,47)+18;g.fillStyle='#ffd21c';g.fillRect(50,y0,W-100,y1-y0);g.fillStyle='#15130a';wrap(p.q,80,y0+24,W-160,47);y=y1+24}
  if(p.ld){f(36,700,'Barlow');g.fillStyle='#15130a';y=wrap(p.ld,50,y,W-100,47)+20}f(26,600);g.fillStyle='#6b6440';g.fillText(WEB?'omersemdin.github.io/efsane-karma':'Efsane karma',50,y+6);y+=60;
  const o=document.createElement('canvas');o.width=W;o.height=y;o.getContext('2d').drawImage(c,0,0);sendImg(o,'karma-spor.png')}
function sendImg(c,name){c.toBlob(async bl=>{const file=new File([bl],name,{type:'image/png'});try{if(navigator.canShare?.({files:[file]}))return await navigator.share({files:[file],title:'Efsane karma'})}catch(e){if(e?.name==='AbortError')return}
    const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('Görsel indirildi')},'image/png')}
/* ---------- Kupa ---------- */
const cupBox=()=>{const L=S.fx.map((f,i)=>[f,S.res[i]]).filter(([f])=>f.cup);return`${S.cup.win!=null?`<div class="note"><b>Türkiye Kupası ${nmT(S.cup.win)} takımının!</b></div>`:''}${L.map(([f,r],i)=>`${i===0||L[i-1][0].r!==f.r?`<h3 class="wk">${wkN(f.r)}</h3>`:''}<div class="fx"><span>${nmT(f.h)} ${dot(f.h)}</span><b>${r?r.g.join('-'):'-'}</b><span>${dot(f.a)}${nmT(f.a)}</span>${r?.pen?`<span class="mut" style="grid-column:1/-1;text-align:center">Penaltılar ${r.pen.join('-')}</span>`:''}</div>`).join('')||'<p>İlk tur lig başladıktan sonra kurayla belli olur.</p>'}<p class="mut">Tek maçlık eleme, tarafsız sahada. Kura çekilen turda eşi olmayan takımlar bir sonraki tura kalır.</p>`};
/* ---------- Sezonun enleri ---------- */
const avgOf=id=>S.rt[id][0]/S.rt[id][1];
function bests(){
  const E=Object.keys(S.rt||{}).map(Number),mx=Math.max(1,...E.map(id=>S.rt[id][1])),L=E.filter(id=>S.rt[id][1]>=mx*.45).sort((a,b)=>avgOf(b)-avgOf(a)),g=k=>L.filter(id=>P[id].g===k),ids=[...g('K').slice(0,1),...g('D').slice(0,4),...g('O').slice(0,3),...g('F').slice(0,3)];
  const ex=S.T.map(()=>[0,0]);for(const r of S.res)if(r.w){const h=r.g[0]>r.g[1]?3:r.g[0]===r.g[1]?1:0,a=r.g[0]<r.g[1]?3:h===1?1:0;ex[r.h][0]+=h-(3*r.w[0]+r.w[1])/100;ex[r.a][0]+=a-(3*r.w[2]+r.w[1])/100;ex[r.h][1]++;ex[r.a][1]++}
  const m=ex.map((x,i)=>[i,x[0],x[1]]).filter(x=>x[2]).sort((a,b)=>b[1]-a[1])[0];
  return{xi:ids.length===11?arrange(ids,'4-3-3',null):null,mvp:L[0],gk:g('K')[0],g:statRows('g')[0],a:statRows('a')[0],m,bk:betRank(S)[0]}}
const tm=i=>T(i).n;
function enler(){const b=bests(),o=[];if(b.g)o.push(['Gol kralı',`${P[b.g.id].n}, ${b.g.n} gol`,tm(b.g.w)]);if(b.a)o.push(['Asist kralı',`${P[b.a.id].n}, ${b.a.n} asist`,tm(b.a.w)]);
  if(b.mvp!=null)o.push(['Sezonun oyuncusu',`${P[b.mvp].n}, ortalama ${avgOf(b.mvp).toFixed(1)}`,tm(S.rt[b.mvp][2])]);if(b.gk!=null)o.push(['En iyi kaleci',`${P[b.gk].n}, ortalama ${avgOf(b.gk).toFixed(1)}`,tm(S.rt[b.gk][2])]);
  if(b.m)o.push(['En iyi menajer',tm(b.m[0]),`Beklenenden ${Math.abs(b.m[1]).toFixed(1).replace('.',',')} puan ${b.m[1]>=0?'fazla':'az'} topladı`]);if(S.cup?.win!=null)o.push(['Türkiye Kupası',tm(S.cup.win),'']);if(b.bk?.n)o.push(['Bahis kralı',tm(b.bk.i),b.bk.n+' puan']);return{b,o}}
function awards(){const{b,o}=enler();return`<section class="pan"><h2>Sezonun enleri</h2><div class="aw">${o.map(([a,c,d])=>`<div><span>${a}</span><b>${esc(c)}</b><i>${esc(d)}</i></div>`).join('')}</div>${b.xi?`<h3>Sezonun en iyi 11'i</h3>${pitch({xi:b.xi,form:'4-3-3',coach:null,k:T(champion()).k},{plain:1,nk:1,rate:Object.fromEntries(b.xi.map(id=>[id,avgOf(id)]))})}`:''}<button class="btn red" data-a="shot">Görseli gruba at</button></section>`}
// Sezon özeti görseli
async function shareImg(){
  try{await document.fonts?.load('800 40px "Barlow Condensed"')}catch(e){}
  const{b,o}=enler(),c=document.createElement('canvas'),W=1080,H=1480;c.width=W;c.height=H;const g=c.getContext('2d'),f=(s,w=800)=>g.font=`${w} ${s}px "Barlow Condensed",Arial,sans-serif`,fit_=(t,x,y,mw,s,w)=>{do f(s,w);while(g.measureText(t).width>mw&&(s-=2)>16);g.fillText(t,x,y)};
  g.fillStyle='#ffd21c';g.fillRect(0,0,W,H);g.fillStyle='#d91e18';g.fillRect(0,0,W,16);g.fillStyle='#15130a';f(44);g.fillText('EFSANE KARMA',60,90);f(30,600);g.fillText(`${CATS[S.cat||'w'].n} · ${new Date().toLocaleDateString('tr-TR')}`,60,130);
  fit_(tm(champion())+' şampiyon!',60,238,W-120,104);let y=290;g.textBaseline='top';
  o.forEach(([a,n,d],i)=>{const x=60+(i%2)*490,yy=y+(i>>1)*104;g.fillStyle='#fffdf3';g.beginPath();g.roundRect?.(x,yy,470,92,14);g.fill();g.fillStyle='#6b6440';f(23,600);g.fillText(a+(d?' · '+d:''),x+18,yy+13,436);g.fillStyle='#15130a';fit_(n,x+18,yy+42,436,38,700)});
  y+=Math.ceil(o.length/2)*104+16;
  if(b.xi){const h=H-y-60;g.fillStyle='#23894a';g.beginPath();g.roundRect?.(60,y,W-120,h,18);g.fill();g.strokeStyle='#ffffff90';g.lineWidth=3;g.strokeRect(80,y+20,W-160,h-40);g.beginPath();g.moveTo(80,y+h/2);g.lineTo(W-80,y+h/2);g.stroke();g.textAlign='center';
    F['4-3-3'].forEach(([,px,py],i)=>{const x=80+(W-160)*px/100,q=y+h-45-(h-105)*py/100,p=P[b.xi[i]],k=KIT[T(S.rt[p.id][2]).k];g.fillStyle=k[0];g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.arc(x,q-18,27,0,7);g.fill();g.stroke();g.fillStyle=k[1];f(27);g.textBaseline='middle';g.fillText(avgOf(p.id).toFixed(1),x,q-16);g.fillStyle='#0a2b15';f(28,700);const w=g.measureText(p.s).width+18;g.fillRect(x-w/2,q+13,w,34);g.fillStyle='#fff';g.fillText(p.s,x,q+31)});g.textAlign='left'}
  g.textBaseline='alphabetic';g.fillStyle='#15130a';f(26,600);g.fillText(WEB?'omersemdin.github.io/efsane-karma':'Efsane karma',60,H-22);
  sendImg(c,'efsane-karma-sezon.png')}
/* ---------- Lig arşivi: müze ve istatistikler (yalnızca web) ---------- */
const sumOf=()=>{const g=statRows('g')[0];return{cat:S.cat||'w',dt:S.dt||0,T:S.T.map(t=>[t.n,t.cpu?null:t.u]),R:S.res.map(r=>[r.h,r.a,r.g[0],r.g[1],r.cup?1:r.fin?2:0,r.pen?winOf(r):-1]),ch:champion(),cw:S.cup?.win??null,gk:g?[P[g.id].s,g.n,g.w]:null,bk:betRank(S).map(x=>[x.i,x.n])}};
function arcUp(){
  if(!WEB||!net.arc||!net.code||!S.tid||me()<0||!S.res.length)return;const ch=champion(),h=host(),k=S.tid+':'+S.res.length;if(net.arcK===k||(!h&&ch==null))return;
  const u=[...new Set(S.T.filter(t=>!t.cpu&&t.u).map(t=>t.u))];if(u.length<2||!u.includes(net.uid))return;net.arcK=k;const id=S.tid,d=sumOf();
  setTimeout(()=>net.arc.put(id,d,u,ch!=null).catch(e=>{if(h&&!/permission/.test(e?.code))net.arcK=''}),h?300:5000)}
async function loadMine(){if(!net.arc)return;try{net.mine=await net.arc.mine()}catch(e){net.mine=[];ui.err='Kayıtlar yüklenemedi.'}net.pgk=(net.pgk|0)+1;draw()}
// Bilgisayara karşı maçlar istatistiğe girmez. Penaltıyla kazanılan maç galibiyet sayılır
function tally(L){const A={},H={},nm={};const p=u=>A[u]??={u,o:0,g:0,b:0,m:0,a:0,y:0,k:0,c:0,l:0};
  for(const x of [...L].sort((a,b)=>a.dt-b.dt)){const U=x.T.map(t=>t[1]);x.T.forEach(([n,u])=>{if(u){nm[u]=n;p(u).l++}});
    for(const [h,a,q,w,,pn] of x.R){const s=U[h],t=U[a];if(!s||!t||s===t)continue;const A1=p(s),B1=p(t),z=pn>=0?(pn===h?1:-1):Math.sign(q-w);A1.o++;B1.o++;A1.a+=q;A1.y+=w;B1.a+=w;B1.y+=q;const k=s<t?s+'|'+t:t+'|'+s,e=H[k]??=[0,0,0];
      if(!z){A1.b++;B1.b++;e[1]++}else{(z>0?A1:B1).g++;(z>0?B1:A1).m++;e[(z>0)===(s<t)?0:2]++}}
    if(x.ch!=null&&U[x.ch])p(U[x.ch]).k++;if(x.cw!=null&&U[x.cw])p(U[x.cw]).c++}
  return{A,H,nm}}
const pct=(a,b)=>b?Math.round(a/b*100):0;
function vPg(){
  const back='<button class="btn lt sm" data-a="pg" data-v="">Geri</button>',L=net.mine,q=L&&tally(L),head=t=>`<main class="wrap"><div class="row sp"><h2>${t}</h2>${back}</div>`,load=`<section class="pan"><p>${ui.err||(net.arc?'Yükleniyor...':'Sunucuya bağlanılıyor...')}</p></section>`;
  if(ui.pg==='mus'){if(!L)return head('Şampiyonlar müzesi')+load+'</main>';
    const R=Object.values(q.A).sort((a,b)=>b.k-a.k||b.c-a.c||(3*b.g+b.b)/(b.o||1)-(3*a.g+a.b)/(a.o||1)),D=L.filter(x=>x.ch!=null).sort((a,b)=>b.dt-a.dt);
    return head('Şampiyonlar müzesi')+(D.length?`<section class="pan"><h3>Kupa dolabı</h3><table><tr><th>Menajer</th><th>Lig</th><th>Kupa</th><th>Oynadığı</th></tr>${R.map(x=>`<tr><td>${esc(q.nm[x.u])}</td><td><b>${x.k}</b></td><td><b>${x.c}</b></td><td>${x.l}</td></tr>`).join('')}</table></section>
      <section class="pan"><h3>Kim kimi kaç kere yendi?</h3>${Object.entries(q.H).sort((a,b)=>b[1].reduce((x,y)=>x+y)-a[1].reduce((x,y)=>x+y)).slice(0,30).map(([k,e])=>{const [a,b]=k.split('|');return`<div class="fx"><span>${esc(q.nm[a])}</span><b>${e[0]}-${e[2]}</b><span>${esc(q.nm[b])}</span><span class="mut" style="grid-column:1/-1;text-align:center">${e.reduce((x,y)=>x+y)} maç${e[1]?`, ${e[1]} beraberlik`:''}</span></div>`}).join('')}</section>
      <section class="pan"><h3>Geçmiş ligler</h3>${D.slice(0,40).map(x=>`<div class="room"><div class="grow"><b>${esc(x.T[x.ch][0])} şampiyon</b><div class="mut">${new Date(x.dt).toLocaleDateString('tr-TR',{day:'numeric',month:'long',year:'numeric'})}, ${CATS[x.cat]?.n||''}</div><div class="mut">${x.gk?`Gol kralı ${esc(x.gk[0])}, ${x.gk[1]} gol. `:''}${x.cw!=null?`Türkiye Kupası ${esc(x.T[x.cw][0])}.`:''}</div></div></div>`).join('')}</section>`:'<section class="pan"><p>Müze boş. En az iki kişinin oynadığı ilk lig bitince şampiyon buraya yazılır.</p></section>')+'</main>'}
  if(!net.acc)return head('Hesabım')+load+'</main>';const n=net.acc.name,me_=q?.A[net.uid],s=me_||{o:0,g:0,b:0,m:0,a:0,y:0,k:0,c:0,l:0};
  const st=!L?load:`<section class="pan"><h3>${n?'İstatistiklerim':'Bu telefondaki istatistiklerim'}</h3><div class="aw">${[['Galibiyet oranı','%'+pct(s.g,s.o)],['Maç başına puan',s.o?((3*s.g+s.b)/s.o).toFixed(2).replace('.',','):'0'],['Lig şampiyonluğu',s.k],['Türkiye Kupası',s.c],['Galibiyet, beraberlik, yenilgi',`${s.g} - ${s.b} - ${s.m}`],['Attığı, yediği gol',`${s.a} - ${s.y}`]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div><p class="mut">${s.o} maç, ${s.l} lig. Yalnızca gerçek kişilere karşı online maçlar sayılır.</p></section>${Object.keys(q.H).some(k=>k.includes(net.uid))?`<section class="pan"><h3>Rakiplerine karşı</h3><table><tr><th>Rakip</th><th>G</th><th>B</th><th>M</th></tr>${Object.entries(q.H).filter(([k])=>k.split('|').includes(net.uid)).map(([k,e])=>{const [a,b]=k.split('|'),i=a===net.uid;return`<tr><td>${esc(q.nm[i?b:a])}</td><td>${i?e[0]:e[2]}</td><td>${e[1]}</td><td>${i?e[2]:e[0]}</td></tr>`}).join('')}</table></section>`:''}`;
  return head(n?esc(n):'Hesabım')+(n?'':`<section class="pan"><h3>Hesap oluştur ya da giriş yap</h3><p>Hesabınla başka telefondan da takımına dönersin, istatistiklerin kaybolmaz.</p><label for="acN">Kullanıcı adı</label><input class="in" id="acN" maxlength="14" autocomplete="username" autocapitalize="none" value="${esc(ui.nick)}"><label for="acP">Şifre</label><input class="in" id="acP" type="password" maxlength="60" autocomplete="current-password"><p id="acE" role="status" style="color:var(--red);font-weight:600"></p><button class="btn red" data-a="accGo" data-v="up">Hesap oluştur</button><button class="btn lt" data-a="accGo" data-v="in">Giriş yap</button><p class="mut">E-posta istemiyoruz, o yüzden unutulan şifre geri alınamaz. Başka yerde kullandığın bir şifreyi yazma.</p></section>`)+st+(n?'<button class="btn lt" data-a="accOut">Çıkış yap</button>':'')+'</main>'}
/* ---------- Ana ekrana ekleme: adres çubuğu olmadan tam ekran ---------- */
let inst=null;const alone=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true,ios=/iPhone|iPad|iPod/.test(navigator.userAgent);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;if(['on','off'].includes(ui.mode)&&S.v==='setup'||S.v==='lobby')draw()});
const insBtn=()=>WEB&&!alone()&&(inst||ios||/Android/.test(navigator.userAgent))?'<button class="btn lt" data-a="kur">Ana ekrana ekle, tam ekran oyna</button>':'';
/* ---------- Bildirimler: sayfa arka plandayken ---------- */
const ntOk=()=>WEB&&'Notification'in window&&'serviceWorker'in navigator;let swR=null;
const regSw=async()=>swR=await navigator.serviceWorker.register('sw.js');
if(ntOk()&&Notification.permission==='granted')regSw().catch(()=>{});
const ntBtn=()=>ntOk()&&net.code&&Notification.permission==='default'?'<button class="btn lt" data-a="nt">Bildirimleri aç</button>':'';
function note(t,b,tag){if(!document.hidden||!ntOk()||Notification.permission!=='granted'||!swR)return;swR.showNotification(t,{body:b,tag:'ek-'+tag,renotify:true,icon:'icon.png',lang:'tr',vibrate:[120,60,120]}).catch(()=>{})}
const vsT=f=>`${T(f.h).n} - ${T(f.a).n}`;
function notes(a,b){if(document.hidden&&b.S?.v==='vote'&&a.S?.v!=='vote')note('Oylama başladı','Bu ligde hangi özellikler olsun?','oy');if(!document.hidden||b.S?.v!=='hub')return;
  const hd=d=>d.wk||d.mt||{},id=d=>d.wk?'w'+d.wk.r:d.mt?.i,A=hd(a),B=hd(b),same=id(a)===id(b),f=S.fx[mt?.i];
  if(B.ph&&B.ph!=='go'&&!(same&&A.ph))note('Maç önü geldi',f?vsT(f)+(B.el?.includes(me())?'. Bahis için süren başladı.':''):'Haftanın maçları başlıyor.','on');
  const sd=d=>d.wk?!!d.wk.go:d.mt?.seed!=null;if(sd(b)&&!(same&&sd(a)))note('Maç başladı',f?vsT(f):'Haftanın maçları başladı.','bas');
  if(b.S.res.length>a.S.res.length){const r=b.S.res.slice(a.S.res.length).filter(x=>!x.auto);if(r.length)note(r.length>1?'Haftanın maçları bitti':'Maç bitti',r.map(x=>`${T(x.h).n} ${x.g[0]}-${x.g[1]} ${T(x.a).n}`).join(', '),'bit')}
  if(b.S.wv&&!a.S.wv)note('Transfer oylaması','Bu hafta transfer olsun mu? Oyunu ver.','tro');if(b.S.win&&!a.S.win)note('Transfer dönemi açıldı','Kadronu güçlendirme zamanı.','tr')}
// Arka planda ekran durur, bu yüzden maçın gidişi diğer telefonların dakikasından izlenir
let nk='';setInterval(()=>{if(!document.hidden||!net.code||ui.mi==null||!mt||mt.i!==ui.mi||mt.seed==null)return;const x=simTo(mt,Math.max(lead(),M?.n||0));if(!x)return;const sc=`${T(x.T[0].i).n} ${x.T[0].g}-${x.T[1].g} ${T(x.T[1].i).n}`;
  const g=atGate(x),k=x.done?'':g?'g'+x.n:x.p===2?'ik':'';if(!k||nk===mt.seed+k)return;nk=mt.seed+k;if(g)note(x.g===x.n?'Devre arası':'Taktik molası',sc+(mySide()>=0?'. Değişiklik için 45 saniyen var.':''),'ara');else note('İkinci yarı başladı',sc,'yari')},1000);
/* ---------- Taktik ---------- */
const flagSide=k=>k===0?'Ev sahibi':'Deplasman';
const effTxt=a=>['hücum','orta saha','savunma'].map((n,i)=>a[i]>0.03?`${n} +`:a[i]<-0.03?`${n} −`:'').filter(Boolean).join(', ');
// t: üzerinde çalışılan takım, live: maç içi, opp: rakip ilk 11
// Kadroda oynayamayacaklar: sakat ve cezalılar isimleriyle en üstte
function outBox(t,live){const L=live?(M?.inj||[]).filter(x=>x.n&&M.T[x.s].i===t.i).map(x=>[x.id,x.n>900?'futbolu bıraktı':x.n>90?'sezonu kapattı':x.n+' maç yok',1]):squad(t).filter(id=>!okP(S,id)).map(id=>[id,whyP(S,id).replace(/^sakat, /,'')+(pst(S,id).inj&&pst(S,id).inj<90?' yok':''),!!pst(S,id).inj]);
  return L.length?`<div class="outs"><b>${live?'Bu maçta sakatlananlar':'Oynayamayacaklar'}</b>${L.map(([id,w,i])=>`<span>${i?'<i class="inj" role="img" aria-label="sakat">+</i>':'<i class="inj" role="img" aria-label="cezalı">!</i>'}${P[id].s}, ${w}</span>`).join('')}</div>`:''}
// Bir sekme çizilemezse oyun kilitlenmesin, Kadro sekmesine dönülür
function tactics(t,live,opp){try{return tacticsIn(t,live,opp)}catch(e){console.error(e);ui.tt='k';ui.sel=null;return tacticsIn(t,live,opp)}}
function tacticsIn(t,live,opp){
  const c=C[t.coach],tt=ui.tt,sl=F[t.form];
  const tabs=seg('tt',[['k','Kadro'],['p','Plan'],['r','Roller'],['d','Özel']],tt);
  if(tt==='p'){const pm=planMatch(t),now=Object.keys(PRE).find(k=>{const q=preset(k);return PK.every(x=>(x==='ment'?men(t):x==='press'?t.press|0:tk(t,x))===q[x])});
    return tabs+`<div class="chem"><span>Hocanın planına uyum</span><span class="bar"><i style="width:${pm}%"></i></span><b class="cd" style="font-size:24px">%${pm}</b></div><p class="mut">${c.s} takımı ${PRE[c.k][0]} planına alışık. Uyum %60 üstündeyse herkes güçlenir, altındaysa zayıflar.</p>
    <p>Hazır planlar</p><div class="row">${Object.keys(PRE).map(k=>`<button class="btn lt sm" data-a="plan" data-v="${k}" aria-pressed="${k===now}" style="${k===now?'background:var(--k);color:#fff':''}">${PRE[k][0]}${k===c.k?' (hoca)':''}</button>`).join('')}</div>
    <p>Anlayış</p>${seg('ment',MENTS,men(t))}<p class="mut">Yüklendikçe daha çok atar, daha çok yersin.</p>
    ${INS.map(([k,l,o,h])=>`<p>${l}</p>${seg('ins-'+k,o,k==='press'?t.press|0:tk(t,k))}<p class="mut">${h}</p>`).join('')}`}
  if(tt==='r')return tabs+`<p class="mut">Yeşil sayı oyuncunun role uygunluğu. Roller hücum, orta saha ve savunma gücünü kaydırır, kimin şut atıp kimin pas vereceğini değiştirir.</p><button class="btn lt" data-a="roleAuto">En uygun rolleri ata</button>${sl.map(([pos],i)=>{const p=P[t.xi[i]];if(!p)return'';const R0=ROLES[RG[pos]],n=roleOf(t,i),q=roleFit(p,pos,n);return`<div class="rl"><div><b>${p.s}</b> <span class="mut">${POSN[pos]}</span> <span class="tg ${q>0?'g':q<0?'r':''}">${q>0?'+':''}${q}</span></div><select id="rol${i}" data-a="role" data-i="${i}" aria-label="${esc(p.n)} rolü">${R0.map((x,k)=>{const v=roleFit(p,pos,k);return`<option value="${k}" ${k===n?'selected':''}>${x[0]} (${v>0?'+':''}${v})</option>`}).join('')}</select><p class="mut">${R0[n][4]} ${effTxt(R0[n][1])}</p></div>`}).join('')}`;
  if(tt==='d'){const on=t.xi.filter(x=>x!=null&&P[x].g!=='K');
    const pick=(k,l,f)=>`<label for="sp${k}">${l}</label><select id="sp${k}" data-a="sp" data-k="${k}"><option value="">Otomatik (${P[taker({xi:t.xi},k)]?.s||'-'})</option>${on.map(x=>`<option value="${x}" ${t.sp?.[k]===x?'selected':''}>${P[x].s} (${f(P[x])})</option>`).join('')}</select>`;
    return tabs+pick('pk','Penaltıcı',p=>'ŞUT '+p.at[1])+pick('fk','Frikikçi',p=>`ŞUT ${p.at[1]}, PAS ${p.at[2]}`)+pick('ck','Kornerci',p=>'PAS '+p.at[2])+`<label for="mark">Adam markajı</label><select id="mark" data-a="mark"><option value="">Kimseye özel markaj yok</option>${(opp||[]).filter(x=>x!=null&&P[x].g!=='K').sort((a,b)=>P[b].o-P[a].o).map(x=>`<option value="${x}" ${t.mark===x?'selected':''}>${P[x].s} (${P[x].o})</option>`).join('')}</select><p class="mut">Seçtiğin rakip belirgin şekilde etkisizleşir, karşılığında orta sahandan bir oyuncunun gücü biraz düşer.</p>`}
  return tabs+`<div><h3>${c.n}</h3>${coachInfo(c)}</div>${outBox(t,live)}${pitch(t,{sel:typeof ui.sel==='number'?ui.sel:null,mv:typeof ui.sel==='string'?+ui.sel.slice(1):typeof ui.sel==='number'?t.xi[ui.sel]:null,cond:live?t.cond:freshMap(t),st:!live,rate:live?t.r:null})}
  <div class="row">${t.bench.map(id=>`<button class="btn lt sm" ${live||okP(S,id)?'':'disabled'} data-a="bench" data-i="${id}" ${!live&&!okP(S,id)?'data-out="1"':''} aria-pressed="${ui.sel==='b'+id}" style="${ui.sel==='b'+id?'box-shadow:inset 0 0 0 3px var(--red)':''}">${plus(id)}${P[id].s}${fArr(id)} <span class="mut">${P[id].o} ${posL(P[id])}${live&&t.late===id&&M.p<2?', 2. yarıda girebilir':''}${!live&&!okP(S,id)?', '+whyP(S,id):(c=>c<98?`, %${c}`:'')(Math.round(live?t.cond?.[id]??t.c0?.[id]??100:fresh_(S,id)))}</span>${typeof ui.sel==='number'?posT(t,id,ui.sel):''}</button>`).join('')||'<span class="mut">Yedek kalmadı.</span>'}</div>
  ${(id=>id!=null&&P[id]?`<div class="selp"><b>${P[id].o} ${P[id].n}</b>${posI(P[id])}<span class="pi">${pInfo(P[id],t)}</span><span class="pi">Etiketler, oyuncunun o yerde kaç puanlık oynayacağını gösterir.</span></div>`:'')(typeof ui.sel==='number'?t.xi[ui.sel]:typeof ui.sel==='string'?+ui.sel.slice(1):null)}
  ${live&&t.subl?.length?`<div class="pend"><b>Bekleyen değişiklikler</b>${t.subl.map(([o,i],n)=>`<div class="row"><span class="grow">${P[i].s} girecek, ${P[o].s} çıkacak</span><button class="btn sm" data-a="unsub" data-i="${n}">Geri al</button></div>`).join('')}</div>`:''}
  <p class="mut">${live?`Değişiklik için sahadaki oyuncuya, sonra yedeğe dokun. Oyuna devam edene kadar hiçbiri kesinleşmez. Kalan hak: ${MAXSUB-t.subs}. Soldaki sayı oyuncunun bu maçtaki puanı, ismin altındaki çubuk enerjisi.`:'Yer değiştirmek için iki oyuncuya sırayla dokun. Yedekle de değişir. İsmin altındaki çubuk maça kaç enerjiyle başlayacağını, ▲ formda ▼ formsuz oyuncuyu gösterir. Yedek listesindeki ilk 9 sağlam oyuncu maça gider.'}</p>${chemBar(t)}${live?'':str(t)}
  <label for="form2">Diziliş (favori: ${c.f.join(', ')})</label><select id="form2" data-a="form2">${Object.keys(F).map(f=>`<option ${f===bf(t.form)?'selected':''}>${f}</option>`).join('')}</select>${midUI(t)}${live?'':'<button class="btn lt" data-a="arr">İlk 11\'i otomatik diz</button><p class="mut">Bu düğmeye basmadıkça kimsenin yeri kendiliğinden değişmez. Oynayamayan biri varsa yerine yedeği girer.</p>'}`;
}
const humans=f=>[0,1].filter(k=>!T(sides(f)[k]).cpu);
// Rakip kadrosu yalnızca görüntülenir, dokunulamaz
const scout=i=>{const t=T(i),c=C[t.coach];return`<details class="pan"><summary>Rakibi incele: ${c.n}, ${fN(t.form)}</summary><div style="pointer-events:none;display:grid;gap:12px;padding-top:12px" inert>${coachInfo(c)}${pitch(t)}${chemBar(t)}${str(t)}</div></details>`};
const refCard=(f,e)=>{const [n,k]=refOf(f);return`<section class="pan"><div class="row sp"><h3>Hakem: ${n}</h3><span class="tg ${k>3?'r':k<3?'g':''}">${REFN[k]}</span></div><p class="mut">${REFT[k]}</p>${e?`<p>${tcOk(tk(e,'tackle'),k)===tk(e,'tackle')?`<b>Mücadele ayarın (${TCN[tk(e,'tackle')+1].toLocaleLowerCase('tr')}) bu hakeme uygun.</b>`:`<b>Mücadeleyi normale al.</b> Sende şu an ${TCN[tk(e,'tackle')+1].toLocaleLowerCase('tr')}, bu hakemle takımın kimyası bozulur.</p><button class="btn lt" data-a="ins-tackle" data-v="0">Normale al</button><p hidden>`}</p>`:''}</section>`};
// Yumuşak hakemde temkinli, sert hakemde sert oynamak zarar verir. Gerisinde hocanın planı en iyisidir
const tcOk=(v,ref)=>(ref<=2&&v<0)||(ref>=4&&v>0)?0:v;
const TCN=['Temkinli','Normal','Sert'],ZN=['Karışık','Sol','Orta','Sağ'];
const prepI=()=>{if(vw()!=='prep')return -1;const f=S.fx[cf()],k=net.code?(mine(f.h)?0:1):ui.side;return sides(f)[k]};
/* ---------- Antrenman ---------- */
function trBox(i){const t=T(i),m=cf(),L=trOf(t,m),left=TRN-L.length,fv=id=>pst(S,id).fo||0,fn=v=>v>.35?'<span class="tg g">Formda</span>':v<-.35?'<span class="tg r">Formsuz</span>':'<span class="tg">Normal</span>';
  return`<section class="pan"><div class="row sp"><h3>Antrenman</h3><span class="tg">${left} hak kaldı</span></div><p class="mut">Antrenman yapan oyuncu formda olur${S.dev?', biraz da tecrübe kazanır,':''} ama enerjisi %${TRE} düşer. En çok formsuzlarda ve bu maç dinlenecek yedeklerde işe yarar. Geri alınamaz.</p>${L.length?`<p><b>Çalışanlar:</b> ${L.map(x=>P[x]?.s).join(', ')}</p>`:''}<button class="btn lt" data-a="trO" aria-expanded="${!!ui.trO}">${ui.trO?'Listeyi kapat':'Oyuncu seç'}</button>${ui.trO?squad(t).sort((a,b)=>fv(a)-fv(b)).map(id=>{const no=trNo(S,t,id,m);return`<div class="wg"><span><b>${P[id].s}</b> <span class="mut">${posL(P[id])}${t.xi.includes(id)?'':', yedek'}</span><br>${fn(fv(id))}<span class="tg">Enerji %${fresh_(S,id)}</span></span><button class="btn sm lt" data-a="trn" data-i="${id}" ${no||!left?'disabled':''}>${no?no[0].toLocaleUpperCase('tr')+no.slice(1):'Çalıştır'}</button></div>`}).join(''):''}</section>`}
/* ---------- Rakip raporu: taktikler gol beklentisi hesabıyla karşılaştırılır ---------- */
const rpC={k:'',v:null};
function rapor(f,k,i,o,e){try{return raporIn(f,k,i,o,e)}catch(x){console.error(x);return''}}
function raporIn(f,k,i,o,e){
  const B=fixT(clone(T(o)));fixXI(S,B,!!B.cpu);const b=snapT(S,B),A0=snapT(S,e),rf=refOf(f)[1],ha=!neut(f),see=a=>{const t=k?[b,a]:[a,b],x=makeCtx(S,f,t,[],[]);const v=foresee(t,x,ha);return{w:v.w[k?2:0],d:v.w[1],p:v.w[k?2:0]*3+v.w[1],me:v.pw[k],op:v.pw[1-k]}};
  const now=see(A0),key=JSON.stringify([S.res.length,i,o,A0.xi,A0.form,A0.roles,b,S.pl]);
  if(rpC.k!==key){let q=null;const tr=a=>{const v=see(a.t);if(!q||v.p>q.v.p)q={...a,v}};
    for(const p of Object.keys(PRE)){let l=null;for(const z of[0,1,2,3]){const t=clone(A0);setPlan(t,p);const tc=tcOk(tk(t,'tackle'),rf);t.tk.focus=z;t.tk.tackle=tc;t.mark=null;tr({t,k:p,z,tc,mk:null})}}
    const st=b.xi.filter(x=>x!=null&&P[x].g!=='K').sort((x,y)=>P[y].o-P[x].o).slice(0,3);for(const x of st){const t=clone(q.t);t.mark=x;tr({...q,t,mk:x})}rpC.k=key;rpC.v=q}
  const q=rpC.v,gain=q.v.p-now.p,pc=v=>Math.round(v*100);ui.rpr=q;
  const L=[],D_=[['Savunması','hücumun',now.me.att-now.op.def,now.op.def,now.me.att],['Orta sahası','orta sahan',now.me.mid-now.op.mid,now.op.mid,now.me.mid]].sort((x,y)=>y[2]-x[2]);
  for(const[a,c,d,x,y]of D_)if(Math.abs(d)>=1.5)L.push([d>0,`${a} ${Math.round(x)}, senin ${c} ${Math.round(y)}. ${d>0?'Burada üstünsün.':'Burada zorlanırsın.'}`]);
  {const d=now.op.att-now.me.def;if(d>=1.5)L.push([0,`Hücumu ${Math.round(now.op.att)}, senin savunman ${Math.round(now.me.def)}. Arkanı sağlam tut.`])}
  const fl=[1,2,3].map(z=>[z,flank(A0,now.me.e,b,now.op.e,z),flank(b,now.op.e,A0,now.me.e,z)]),bz=fl.slice().sort((x,y)=>y[1]-x[1])[0],wz=fl.slice().sort((x,y)=>y[2]-x[2])[0];
  if(bz[1]>1)L.push([1,`En kolay yol ${['','sol kanadın','orta bölge','sağ kanadın'][bz[0]]}. Orada karşındaki savunmacılardan daha güçlüsün.`]);
  if(wz[2]>1)L.push([0,`Tehlike ${['','sağ kanadından','ortadan','sol kanadından'][wz[0]]} gelir, o bölgede senden güçlüler.`]);
  if(tk(b,'line')>0)L.push([1,'Savunma hattı önde. Arkasına atılan toplar kaleciyle baş başa bırakır.']);if(tk(b,'line')<0)L.push([0,'Savunması derinde bekliyor, arkaya top atmak zor. Uzaktan şut daha çok gelir.']);
  if((b.press|0)>0)L.push([0,'Yüksek pres yapıyor. Kısa pasla çıkmak riskli, ama maç sonuna doğru yorulur.']);
  const out=squad(T(o)).filter(x=>!okP(S,x)),tir=b.xi.filter(x=>x!=null),en=Math.round(tir.reduce((s,x)=>s+fresh_(S,x),0)/(tir.length||1));
  if(out.length)L.push([1,`Oynayamayanlar: ${out.map(x=>P[x].s).join(', ')}.`]);if(en<88)L.push([1,`İlk 11'i yorgun, ortalama enerji %${en}. Hızlı tempo işine yarar.`]);
  const star=b.xi.filter(x=>x!=null&&P[x].g!=='K').sort((x,y)=>P[y].o+formOf(S,y)*2-P[x].o-formOf(S,x)*2)[0];if(star!=null)L.push([0,`En tehlikeli oyuncusu ${P[star].n} (${P[star].o}${formOf(S,star)>0?', formda':formOf(S,star)<0?', formsuz':''}).`]);
  const last=S.res.filter(r=>r.h===o||r.a===o).slice(-3).map(r=>{const g=r.h===o?r.g:[r.g[1],r.g[0]];return g[0]>g[1]?'galibiyet':g[0]<g[1]?'mağlubiyet':'beraberlik'});
  return`<section class="pan rp"><div class="row sp"><h3>Rakip raporu</h3><span class="tg">${C[b.coach].s}, ${fN(b.form)}</span></div>${last.length?`<p class="mut">Son maçları: ${last.join(', ')}.</p>`:''}<ul>${L.slice(0,7).map(([g,t])=>`<li class="${g?'g':'r'}">${esc(t)}</li>`).join('')}</ul>
  <div class="rpo">${gain<.06?`<b>Bu kadroyla en iyi planın zaten bu</b><p>Kazanma ihtimalin yaklaşık %${pc(now.w)}, beraberlik %${pc(now.d)}. Taktiği değiştirmek sana bir şey kazandırmaz.</p>`:`<b>Önerilen taktik: ${PRE[q.k][0]}</b><p>Hücum yönü ${ZN[q.z].toLocaleLowerCase('tr')}, mücadele ${TCN[q.tc+1].toLocaleLowerCase('tr')}${q.mk!=null?`, ${P[q.mk].s} oyuncusuna özel markaj`:''}.</p><p>Kazanma ihtimalin yaklaşık %${pc(now.w)}, öneriyle %${pc(q.v.w)}.</p><button class="btn" data-a="rpU">Öneriyi uygula</button>`}</div><p class="mut">Rapor rakibin son kadrosuna göre hazırlanır. Rakip bu maç için taktiğini değiştirebilir.</p></section>`}
// Ödül çantası, bekleyen ceza ve transfer hakkı
function bag(i,o,e){
  const t=T(i),u=ui.use,inv=[...new Set(t.inv||[])],p=t.pen?.[0];let h='';
  if(p)h+=`<div class="note bad"><b>Bu maçta cezalısın: ${PN[p][0]}</b><span>${PN[p][1]}</span></div>`;
  if(t.tok)h+=`<div class="row sp"><p>Sakatlık yerine ${t.tok} oyuncu alabilirsin.</p><button class="btn sm" data-a="signM" data-i="${i}">Oyuncu seç</button></div>`;
  if(inv.length){h+=`<h3>Ödül çantan</h3><p class="mut">Maç başına bir tane kullanabilirsin. Maç önünde herkese duyurulur.</p><div class="cats">${inv.map(k=>`<button data-a="use" data-v="${k}" aria-pressed="${u?.k===k}"><b>${RW[k][0]}</b><span>${RW[k][1]}</span></button>`).join('')}</div>`;
    if(u?.k==='boost')h+=`<label for="useP">Güçlenecek oyuncu</label><select id="useP" data-a="useP">${e.xi.filter(x=>x!=null).map(x=>`<option value="${x}" ${u.id===x?'selected':''}>${P[x].s} (${P[x].o})</option>`).join('')}</select>`;
    if(u?.k==='loan')h+=`<label for="useP">Ödünç alınacak oyuncu</label><select id="useP" data-a="useP"><option value="">Seç</option>${S.T.map((x,j)=>j===i||j===o?'':`<optgroup label="${esc(x.n)}">${squad(x).filter(q=>okP(S,q)).sort((a,b)=>P[b].o-P[a].o).map(q=>`<option value="${q}" ${u.id===q?'selected':''}>${P[q].s} (${P[q].o}, ${POSN[P[q].pos[0]]})</option>`).join('')}</optgroup>`).join('')}</select><p class="mut">Seçince yedeklerine gelir, ilk 11'e sen koyarsın. Maçtan sonra takımına döner.</p>`}
  return h?`<section class="pan">${h}</section>`:''}
function vPrep(){const f=S.fx[cf()],hs=humans(f),k=net.code?(mine(f.h)?0:1):ui.side,i=sides(f)[k],o=sides(f)[1-k],e=net.code?E:ui.pe[k];
  return`<main class="wrap"><div class="row sp"><h2>${f.fin?'Final hazırlığı':f.cup?wkN(f.r):isD(f)?'Derbi hazırlığı':'Maç hazırlığı'}</h2><button class="btn lt sm" data-a="hub">Geri</button></div>${!net.code&&hs.length>1?seg('side',[[0,nmT(f.h)],[1,nmT(f.a)]],k):''}<p>${neut(f)?'Tarafsız saha':k?'Deplasmandasın':'Kendi sahandasın'}. <b>Rakip: ${nmT(o)}</b>, ${C[T(o).coach].n}</p>${refCard(f,e)}${rapor(f,k,i,o,e)}${trBox(i)}${bag(i,o,e)}${net.code&&S.opt?.sike&&(T(i).skn|0)<LIMC?`<section class="pan"><h3>Şike</h3><p class="mut">Rakibin performansı bu maç %3 düşer. Yarı yarıya yakalanırsın, yakalanırsan sonraki maçta en iyi oyuncun yok. Bu sezon ${LIMC-(T(i).skn|0)} hakkın kaldı.</p><button class="btn ${ui.sk?'red':'lt'}" data-a="skT" aria-pressed="${!!ui.sk}">${ui.sk?'Şike yapılacak, vazgeç':'Bu maçta şike yap'}</button></section>`:''}${!net.code&&hs.length>1?'':scout(o)}<section class="pan" style="max-width:620px;width:100%;margin:auto">${tactics({...e,k:T(i).k},false,T(o).xi)}</section><button class="btn red" data-a="${net.code?'ready':'kick'}" style="position:sticky;bottom:12px">${net.code?'Hazırım':'Maç önüne geç'}</button></main>`}
/* ---------- Maç önü ve bahis ---------- */
const DUR={cut:20,ask:15,bet:45,look:10};
const oddsOf=i=>(WG?WG.ms[WG.as[i]]:mt).odds,joined=()=>BH().el.filter(i=>BH().b[i]),bettor=()=>net.code?(BH().el.includes(me())&&BH().b[me()]===1?me():-1):joined().find(i=>mt.b[i]===1)??-1;
const phKey=()=>bid()+BH().ph+(net.code||mt.ph!=='bet'?'':bettor());
// Oyuncu çıkarma cezası: rakip menajer kimin yedeğe ineceğini seçer
const cutLeft=m=>[0,1].filter(k=>m.pn?.[k]==='cikar'&&m.cut?.[k]==null),preMs=()=>WG?WG.ms:[mt];
const cutFill=()=>preMs().forEach(m=>cutLeft(m).forEach(k=>m.cut[k]=topOut(m.t[k])??-1));
const cutStep=()=>{if(!preMs().some(m=>cutLeft(m).length))WG?setupWeek2():setupPre2()};
function vCut(){
  const h=preMs().flatMap(m=>[0,1].filter(k=>m.pn?.[k]==='cikar').map(k=>{const sd=sides(S.fx[m.i]),o=sd[1-k],v=sd[k],id=m.cut[k];
    if(id!=null)return`<p>${nmT(o)} seçimini yaptı.</p>`;if(net.code&&!mine(o))return`<p>${nmT(o)}, ${nmT(v)} takımından yedeğe inecek oyuncuyu seçiyor.</p>`;
    const t=m.t[k];return`<h3>${net.code?'':nmT(o)+': '}${nmT(v)} cezalı, bir oyuncusunu yedeğe çek</h3><p class="mut">Seçtiğin oyuncu ilk yarı oynayamaz, ikinci yarıda oyuna girebilir. Süre biterse en yüksek puanlısı seçilir.</p><div class="cats">${t.xi.filter((x,q)=>q&&x!=null&&P[x].g!=='K').sort((a,b)=>P[b].o-P[a].o).map(x=>`<button data-a="cutP" data-i="${x}" data-v="${m.i}-${k}" style="min-height:52px"><b>${P[x].s}</b><span>${P[x].o}, ${POSN[F[t.form][t.xi.indexOf(x)][0]]}</span></button>`).join('')}</div>`})).join('');
  return`<header class="hero" style="background:var(--k);color:#fff"><div class="row sp"><h2 style="color:var(--sun)">Oyuncu çıkarma cezası</h2><b class="cd" id="cd">${DUR.cut}</b></div></header><main class="wrap"><section class="pan">${h}</section></main>`}
function vPre(){
  if(BH().ph==='cut')return vCut();
  const H=BH(),my=me(),mt_=WG?WG.ms[WG.as[my]??0]:mt,f=S.fx[mt_.i],o=mt_.odds,ph=H.ph,X=mt_.x;let act_='';
  const say=(k,mt=mt_,f=S.fx[mt.i])=>[mt.rw[k]?`<div class="note"><b>${nmT(sides(f)[k])} ödül kullandı: ${RW[mt.rw[k].k][0]}${mt.rw[k].id!=null?' ('+P[mt.rw[k].id].s+')':''}</b><span>${RW[mt.rw[k].k][1]}</span></div>`:'',mt.pn[k]?`<div class="note bad"><b>${nmT(sides(f)[k])} cezalı: ${PN[mt.pn[k]][0]}</b><span>${mt.cut?.[k]>=0?`${P[mt.cut[k]].s} yedekte başlıyor, ancak ikinci yarıda oyuna girebilir.`:PN[mt.pn[k]][1]}</span></div>`:'',mt.pb?.[k]?.[0]?`<div class="note${mt.pb[k][0]<0?' bad':''}"><b>${nmT(sides(f)[k])} %${Math.abs(mt.pb[k][0]*100).toFixed(1).replace('.0','').replace('.',',')} ${mt.pb[k][0]<0?'eksik':'fazla'} güçle çıkıyor</b><span>${mt.pb[k][0]-(mt.pb[k][1]||0)<-.001?'Şaibe cezası'+(mt.pb[k][1]?' ve basın toplantısının etkisi.':'.'):'Basın toplantısının etkisi.'}</span></div>`:''].join('');
  if(ph==='ask'){const q=net.code?(H.el.includes(my)&&H.b[my]==null?[my]:[]):H.el;
    act_=q.length?`<h3>${net.code?'Bahse katılıyor musun?':'Kimler bahse katılıyor?'}</h3>${q.map(i=>`<div class="row" style="flex-wrap:nowrap;gap:8px">${net.code?'':`<b style="flex:1">${nmT(i)}</b>`}<button class="btn sm red ${net.code?'grow':''}" data-a="join1" data-i="${i}" ${H.b[i]===1?'disabled':''}>${H.b[i]===1?'Katıldı':'Katılıyorum'}</button><button class="btn sm lt ${net.code?'grow':''}" data-a="join0" data-i="${i}" ${H.b[i]===0?'disabled':''}>${H.b[i]===0?'Katılmıyor':'Bu maç yok'}</button></div>`).join('')}<p class="mut">En çok bilen ödül, en az bilen ceza çarkına gider. En az iki kişi gerekir.${WG?' Bu hafta herkes oynamadığı bir maça bahis yapıyor, seninki aşağıda.':''}</p>`:`<p>${H.el.includes(my)?'Cevabın alındı. ':''}Bahse katılacaklar belli oluyor.</p>`}
  if(ph==='bet'){const i=bettor();act_=i>=0?`<h3>${net.code?'Bahsini yap':nmT(i)+' bahsini yapıyor'}</h3>${MK.map(([k,l])=>`<p>${l}</p>${seg('bt-'+k,mkOpt(k,o).map(([v,t])=>[v,`${t}<br><small>%${mkPct(o,k,v)}</small>`]),ui.bet[k]??-1)}`).join('')}<button class="btn red" data-a="lock" data-i="${i}">Bahsi kilitle</button><p class="mut">Boş bıraktıklarında çıkma ihtimali yüksek olan seçilir.</p>`:`<p>Bahisler yapılıyor.</p>`}
  const st=H.el.length?`<p class="mut">${H.el.map(i=>`${nmT(i)}: ${H.b[i]==null?'karar veriyor':H.b[i]===0?'katılmıyor':H.b[i]===1?(ph==='ask'?'katıldı':'bahis yapıyor'):'kilitledi'}`).join(' · ')}</p>`:'';
  const go=!net.code||host()?`<button class="btn lt" data-a="goNow">${ph==='look'?'Hemen başlat':'Beklemeden başlat'}</button>`:'';
  const k=ui.ps,t=mt_.t[k],cond=Object.fromEntries(t.xi.filter(x=>x!=null).map(x=>[x,Math.min(100,X.s[k].cond[x]??100)]));
  return`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">${f.fin?'Final':WG?`Maç önü, ${wkN(WG.r)}. ${H.as[my]!=null?'Bahis maçın':'Kadrolar'}`:f.cup?wkN(f.r):isD(f)?'Derbi zamanı!':'Maç önü'}</h2>${isD(f)?'<p>Bu maçta bahis puanı iki katı.</p>':''}<div class="vs">${sides(f).map(i=>`<div><div style="width:64px;margin:auto">${shirt(T(i).k)}</div><h3>${nmT(i)}</h3></div>`).join(`<b class="cd" id="cd">${DUR[ph]}</b>`)}</div>
  <div class="odds">${[['Ev sahibi',KIT[T(f.h).k][0]],['Beraberlik','#8a8258'],['Deplasman',KIT[T(f.a).k][0]]].map(([l,c],q)=>`<div style="flex:${Math.max(30,o.w[q])}"><i style="background:${c}"></i><b>%${o.w[q]}</b><span>${neut(f)&&q!==1?nmT(sides(f)[q/2]):l}</span></div>`).join('')}</div></div></header>
  <main class="wrap"><section class="pan">${act_}${st}${ph==='look'?`<div class="cdown"><span>${WG?'Maçlar başlıyor':'Maç başlıyor'}</span><b class="cd2">${DUR.look}</b></div>`:''}${go}</section>${net.code&&S.opt?.saibe&&ph!=='look'&&H.el.includes(my)?(mt_.sb?.[my]!=null?`<section class="pan"><p><b>Şaiben hazır:</b> ${nmT(sides(f)[mt_.sb[my]])} bu maçta %2 eksik oynayacak. Bunu yalnızca sen görüyorsun.</p></section>`:(T(my).sbn|0)<LIMC?`<section class="pan"><h3>Şaibe karıştır</h3><p class="mut">Seçtiğin takım bu maç %2 eksik oynar. %30 yakalanırsın, yakalanırsan sonraki maçına %2 eksik çıkarsın. Bu sezon ${LIMC-(T(my).sbn|0)} hakkın kaldı.</p><div class="row">${[0,1].map(k=>`<button class="btn lt grow" data-a="sb" data-i="${k}">${nmT(sides(f)[k])}</button>`).join('')}</div></section>`:''):''}${(WG?WG.ms:[mt_]).map(m=>say(0,m)+say(1,m)).join('')}${WG?`<section class="pan"><h3>Haftanın maçları</h3>${WG.ms.map(m=>{const q=S.fx[m.i];return`<div class="fx"><span>${nmT(q.h)} ${dot(q.h)}</span><b style="font-size:16px;white-space:nowrap">${m.odds.w.join('-')}</b><span>${dot(q.a)}${nmT(q.a)}</span></div>`}).join('')}<p class="mut">Ortadaki sayılar ev sahibi, beraberlik, deplasman ihtimali.</p></section>`:''}<div class="two"><section class="pan">${seg('ps',[0,1].map(q=>[q,nmT(sides(f)[q])]),k)}<h3>${C[t.coach].n}, ${fN(t.form)}</h3><div inert>${pitch({...t,k:T(sides(f)[k]).k},{cond,ov:X.s[k].ov})}</div><p><b>Yedekler:</b> ${t.bench.map(x=>P[x].s).join(', ')}</p></section>${refCard(f)}</div></main>`}
// İki takım da hazır: kadroları dondur, ödül ve cezaları işle, ihtimalleri hesapla
function setupA(mt){
  const f=S.fx[mt.i],sd=sides(f);mt.sq??={};mt.rw??={};mt.cpu=sd.map(i=>+!!T(i).cpu);
  mt.t=sd.map((i,k)=>{if(!mt.sq[k]){const t=fixT(T(i));if(t.cpu)cpuTrain(S,t,mt.i);fixXI(S,t,!!t.cpu);mt.sq[k]=snapT(S,t)}return mt.sq[k]});delete mt.sq;
  mt.rw=[0,1].map(k=>{const u=mt.rw[k],v=T(sd[k]).inv||[],j=u?v.indexOf(u.k):-1;if(j<0)return null;v.splice(j,1);return u});
  mt.pn=sd.map(i=>T(i).pen?.shift()||null);mt.pb=sd.map(i=>baseP(S,T(i)));mt.cut={};for(const k of cutLeft(mt))if(mt.cpu[1-k])mt.cut[k]=topOut(mt.t[k])??-1}
function setupM(mt,N){
  const f=S.fx[mt.i];for(const k in mt.cut)if(!applyCut(S,mt.t[k],mt.cut[k]))mt.cut[k]=-1;
  mt.x=makeCtx(S,f,mt.t,mt.rw,mt.pn);[0,1].forEach(k=>mt.x.s[k].pf=1+(mt.pb?.[k]?.[0]||0));
  mt.odds=makeOdds(mt.t,f.h,f.a,!!f.ko,{...mt.x,home:!neut(f)},mt.cpu,N)}
function setupPre(){setupA(mt);if(cutLeft(mt).length){mt.el=[];mt.b={};mt.ph='cut'}else setupPre2()}
function setupPre2(){setupM(mt);const sd=sides(S.fx[mt.i]);
  mt.el=S.T.map((_,i)=>i).filter(i=>!T(i).cpu&&!sd.includes(i));mt.b={};mt.ph=mt.el.length?'ask':'look'}
// Haftanın bütün maçları hazır: herkese oynamadığı bir maç bahis maçı olur
function setupWeek(){WG.ms.forEach(setupA);if(WG.ms.some(m=>cutLeft(m).length)){WG.as={};WG.el=[];WG.b={};WG.ph='cut'}else setupWeek2()}
function setupWeek2(){for(const m of WG.ms)setupM(m,40);WG.as={};WG.el=[];WG.b={};S.T.forEach((t,i)=>{if(t.cpu)return;const c=WG.ms.map((_,j)=>j).filter(j=>!sides(S.fx[WG.ms[j].i]).includes(i));const hm=c.filter(j=>humans(S.fx[WG.ms[j].i]).length),l=hm.length?hm:c;if(l.length){WG.as[i]=l[(i+WG.r)%l.length];WG.el.push(i)}});WG.ph='ask'}

const goMatch=()=>{const H=BH();for(const i of H.el)if(H.b[i]===1)H.b[i]=favPick(oddsOf(i));H.ph='go';if(WG)WG.go=1;for(const m of WG?WG.ms:[mt])dirtyP(m),m.seed=Math.random()*2**31|0};
// Her maçtan önce kadrolar görünür ve herkes hazırlansın diye 10'dan geri sayılır
const toLook=()=>{const H=BH();for(const i of H.el)if(H.b[i]===1)H.b[i]=favPick(oddsOf(i));H.ph='look'};
function preStep(){const H=BH();if(H.ph==='cut')return cutStep();if(H.ph==='ask'&&H.el.every(i=>H.b[i]!=null))joined().length?H.ph='bet':toLook();else if(H.ph==='bet'&&!H.el.some(i=>H.b[i]===1))toLook()}
// Ortak yazım: odada mut, tek telefonda doğrudan
const both=fn=>{if(net.code)return mut(fn);if(fn()!==false){S.om=mt;if(mt?.seed!=null&&S.v==='pre')return begin();save();draw()}};
const inPre=(i,ph)=>preOn()&&bid()===i&&(!ph||BH().ph===ph);
// Oylama bitti: kadro seçimine geç
const voteEnd=()=>{delete S.vt;if(S.opt.gel&&isCur(S.cat))devInit(S);useDev(S);S.pt=S.opt.sure?90:0;if(S.opt.fan)S.T.forEach(t=>t.au=GOLD);S.v='draft';advance()};
function voteTick(){if(vw()!=='vote'||!S.vt){ui.vo=null;return}const w=S.vt,k=w.i+w.st;if(ui.vo?.k!==k)ui.vo={k,t:Date.now(),f:0};const len=w.st==='v'?60:30,s=(Date.now()-ui.vo.t)/1000,e=$('#cd');if(e)e.textContent=Math.max(0,Math.ceil(len-s));
  if(net.write!==false&&me()>=0&&s>len+(host()?0:3+me()*2)+ui.vo.f*6){ui.vo.f++;mut(()=>{if(S.v!=='vote'||S.vt.i+S.vt.st!==k)return false;if(S.vt.st==='v'?voteStep(S,true):voteSet(S,0))voteEnd()})}}
function vVote(){const w=S.vt,k=w.q[w.i],[n,d]=OPT[k],m=me(),h=S.T.map((t,i)=>t.cpu?-1:i).filter(i=>i>=0),b=(a,c)=>`<button class="btn ${a?'red':'lt'} grow" data-a="oy" data-i="${a}">${c}</button>`;
  return`<header class="hero" style="background:var(--k);color:#fff"><div class="row sp" style="flex-wrap:nowrap"><div style="padding:0"><h2 style="color:var(--sun)">Oylama ${w.i+1}/${w.q.length}</h2><p>Bu ligde hangi özellikler olsun?</p></div><b class="cd" id="cd">${w.st==='v'?60:30}</b></div></header>
  <main class="wrap"><section class="pan"><h2>${n}</h2><p>${d}</p>${w.st==='h'?(host()?`<p><b>Oylar eşit, karar senin.</b></p><div class="row">${b(1,'Olsun')}${b(0,'Olmasın')}</div>`:`<p><b>Oylar eşit çıktı.</b> Kararı oda kurucusu ${esc(D.hn)} veriyor.</p>`):m>=0&&w.b[m]==null?`<div class="row">${b(1,'Olsun')}${b(0,'Olmasın')}</div>`:`<p>${m>=0?'Oyun alındı. ':''}Diğer oylar bekleniyor.</p>`}<p class="mut">${h.map(i=>`${nmT(i)}: ${w.b[i]==null?'düşünüyor':w.b[i]?'olsun':'olmasın'}`).join(' · ')}</p></section>${w.log.length?`<section class="pan"><h3>Sonuçlar</h3>${w.log.map(([q,v])=>`<div class="row sp"><span>${OPT[q][0]}</span><span class="tg ${v?'g':'r'}">${v?'Var':'Yok'}</span></div>`).join('')}</section>`:''}</main>`}
/* ---------- Bu hafta transfer olsun mu? ---------- */
const WVT=40,WVH=20,wvMy=()=>{const w=S.wv,m=me();return!!w&&(w.st==='h'?host():m>=0&&!T(m).cpu&&w.b[m]==null)};
function vWv(){const w=S.wv,h=wvH(S),bt=`<div class="row"><button class="btn red grow" data-a="wv" data-i="1">Olsun</button><button class="btn lt grow" data-a="wv" data-i="0">Olmasın</button></div>`;
  return`<header class="hero" style="background:var(--k);color:#fff"><div class="row sp" style="flex-wrap:nowrap"><div style="padding:0"><h2 style="color:var(--sun)">Bu hafta transfer olsun mu?</h2><p>${w.r}. hafta bitti.</p></div>${net.code?`<b class="cd wvc">${w.st==='v'?WVT:WVH}</b>`:''}</div></header><main class="wrap"><section class="pan">${net.code?(w.st==='h'?(host()?`<p><b>Oylar eşit, karar senin.</b></p>${bt}`:`<p><b>Oylar eşit çıktı.</b> Kararı oda kurucusu ${esc(D.hn)} veriyor.</p>`):wvMy()?bt:`<p>${me()>=0?'Oyun alındı. ':''}Diğer oylar bekleniyor.</p>`)+`<p class="mut">${h.map(i=>`${nmT(i)}: ${w.b[i]==null?'düşünüyor':w.b[i]?'olsun':'olmasın'}`).join(' · ')}</p><p class="mut">Süre bitene kadar oy vermeyen “olmasın” demiş sayılır.</p>`:bt+'<p class="mut">Olmasın dersen lig transfersiz devam eder.</p>'}</section></main>`}
// Oylama, bahis sonucuna ya da biten maça bakan telefonlarda pencere olarak da açılır
function wvTick(){const w=net.code&&S.v==='hub'&&S.wv;if(!w){ui.wv=null;if(md.dataset.wv){delete md.dataset.wv;modal()}return}
  const k=w.r+w.st;if(ui.wv?.k!==k)ui.wv={k,t:Date.now(),f:0};const len=w.st==='v'?WVT:WVH,s=(Date.now()-ui.wv.t)/1000,V=vw(),need=wvMy()&&(V==='wheel'||V==='iv'||(V==='match'&&vis?.end));
  if(need&&md.hidden){modal(`<div class="row sp" style="flex-wrap:nowrap"><h3>Bu hafta transfer olsun mu?</h3><b class="cd wvc" style="font-size:34px"></b></div><p>${w.st==='h'?'Oylar eşit, karar senin.':'Oy vermezsen “olmasın” sayılır.'}</p><div class="row"><button class="btn red grow" data-a="wv" data-i="1">Olsun</button><button class="btn lt grow" data-a="wv" data-i="0">Olmasın</button></div>`);md.dataset.wv=1}
  else if(!need&&md.dataset.wv){delete md.dataset.wv;modal()}
  document.querySelectorAll('.wvc').forEach(e=>e.textContent=Math.max(0,Math.ceil(len-s)));
  if(net.write!==false&&me()>=0&&s>len+(host()?0:3+me()*2)+ui.wv.f*6){ui.wv.f++;mut(()=>{if(!S.wv||S.wv.r+S.wv.st!==k)return false;if(S.wv.st==='v')wvStep(S,true);else wvEnd(S,0);if(!S.wv&&!S.win)autoBots()})}}
// Fantezide transfer her hafta açılır, kimse beklemesin diye süreli
function winTick(){if(vw()!=='win'||!S.win||!S.opt?.fan||!net.code){ui.wn=null;return}const w=S.win,k=w.r+'/'+w.st+(w.st?'/'+w.at+'/'+(w.cnt||0)+'/'+w.ps:'');if(ui.wn?.k!==k)ui.wn={k,t:Date.now(),f:0};const len=w.st?45:120,s=(Date.now()-ui.wn.t)/1000,e=$('#wnc');if(e)e.textContent=`Kalan süre ${Math.max(0,Math.ceil(len-s))}.`;
  if(net.write!==false&&me()>=0&&s>len+(host()?0:3+me()*2)+ui.wn.f*6){ui.wn.f++;const r=w.r,st=w.st,at=w.at,c=w.cnt;mut(()=>{const q=S.win;if(!q||q.r!==r||q.st!==st||(st&&(q.at!==at||q.cnt!==c)))return false;if(!st)S.T.forEach((t,i)=>q.done[i]??=1);else if(q.of)answer(S,false);else passWin(S);stepWin(S);if(!S.win)autoBots()})}}
function preTick(){
  winTick();wvTick();ivTick();pkTick();voteTick();  weekTick();relTick();if(vw()!=='pre'||!preOn()){ui.pt=null;return}
  const key=phKey(),now=Date.now(),mi=bid(),ph=BH().ph,my=me();if(ui.pt?.key!==key){if(ui.pt?.key?.split('bet')[0]!==key.split('bet')[0]||!net.code)ui.bet=ph==='bet'?{}:ui.bet;ui.pt={key,t:now,own:0,f:0}}
  const u=ui.pt,left=DUR[ph]-(now-u.t)/1000,e=$('#cd');if(e)e.textContent=Math.max(0,Math.ceil(left));{const c=$('.cd2'),v=Math.max(0,Math.ceil(left));if(c&&c.textContent!==''+v){c.textContent=v;c.classList.remove('tk');void c.offsetWidth;c.classList.add('tk');if(v<4&&v)SES.tick()}}if(left>0)return;
  if(!net.code){if(ph==='bet')act.lock(bettor());else both(()=>{if(ph==='cut'){cutFill();return void cutStep()}for(const i of BH().el)BH().b[i]??=0;ph==='look'?goMatch():preStep()});return}
  if(net.write===false)return;
  if(!u.own&&BH().el.includes(my)){u.own=1;if(ph==='ask'&&BH().b[my]==null)return act.join0(my);if(ph==='bet'&&BH().b[my]===1)return act.lock(my)}
  const rank=ph==='look'?(!WG&&sides(S.fx[mi]).includes(my)?0:2+Math.max(0,my)):host()?2:4+Math.max(0,my)*1.5;
  if(left<-rank-u.f*6){u.f++;mut(()=>{if(!inPre(mi,ph))return false;if(ph==='look')goMatch();else if(ph==='cut'){cutFill();cutStep()}else{for(const i of BH().el)if(BH().b[i]==null)BH().b[i]=0;else if(ph==='bet'&&BH().b[i]===1)BH().b[i]=favPick(oddsOf(i));preStep()}})}
}
setInterval(()=>{if(!document.hidden)preTick()},250);
/* ---------- Haftanın maçları aynı anda ---------- */
const mtRec=i=>({i,ready:{},stops:[],cmd:{},used:[0,0],spd:1});
// Haftanın kalan maçları: en az iki insanlı maç varsa aynı anda oynanabilir
function weekRem(){if(!net.code||S.v!=='hub'||S.win||S.wv||WG)return null;const n=S.res.length,f=S.fx[n];if(!f||f.fin||!f.r||(mt&&mt.i===n&&(mt.ph||Object.keys(mt.ready).length)))return null;const L=[];for(let i=n;i<S.fx.length&&S.fx[i].r===f.r&&!S.fx[i].fin;i++)L.push(i);return L.filter(i=>humans(S.fx[i]).length).length>1?{r:f.r,L}:null}
const simMode=()=>S.sim??2,weekAsk=()=>{const w=weekRem();return w&&simMode()===2&&S.wkc?.r!==w.r?w:null};
function weekUp(){const w=weekRem();if(!w||!(simMode()===1||(simMode()===2&&S.wkc?.r===w.r&&S.wkc.v)))return;WG={r:w.r,ms:w.L.map(mtRec),ph:null};mt=null}
const setWeek=(r,v)=>mut(()=>{const w=weekAsk();if(!w||w.r!==r)return false;S.wkc={r,v}});
// Oda kurucusu süre içinde cevap vermezse maçlar tek tek oynanır
const WKT=15;
function weekTick(){const w=vw()==='hub'&&weekAsk();if(!w){ui.wt=null;return}if(ui.wt?.r!==w.r)ui.wt={r:w.r,t:Date.now(),f:0};const s=(Date.now()-ui.wt.t)/1000,e=$('#wcd');if(e)e.textContent=Math.max(0,Math.ceil(WKT-s));if(net.write!==false&&me()>=0&&s>(host()?WKT:WKT+3+me()*2)+ui.wt.f*6){ui.wt.f++;setWeek(w.r,0)}}
// Bir maçı kaydından sonuna kadar oynat. force: eksik kararları otomatik geç
function simFull(rec,force){const sv=mt;mt=rec;try{const m=mkM(S.fx[rec.i]);while(!m.done){if(m.pw){const q=pkQ(m),z=pkNeed(m,q);if((z.z||z.k)&&!force)return null;resolvePen(m,q.z,q.k);continue}if(atGate(m)){if(!force&&![0,1].every(s=>T(m.T[s].i).cpu||mt.cmd[m.n]?.[s]))return null;applyGate(m);continue}step(m)}return m}finally{mt=sv}}
// Bütün maçlar bitince sonuçları sırayla kaydet, haftanın bahsini sonuçlandır
function closeWeek(force){if(!WG?.go)return;if(!force&&WG.ms.some(m=>!m.fin&&humans(S.fx[m.i]).length))return;
  const g=WG,Ms=g.ms.map(m=>simFull(m,true));WG=null;g.ms.forEach((m,q)=>{mt=m;record(S.fx[m.i],Ms[q],!humans(S.fx[m.i]).length,true)});mt=null;
  const b=settleWeek(S,g,Ms,isD);if(b)S.res[g.ms[g.ms.length-1].i].bet=b;autoBots()}
function vWeek(){const g=WG,h=host(),my=myPrep();
  const row=(m,j)=>{const f=S.fx[m.i],w=[0,1].filter(k=>!T(sides(f)[k]).cpu&&!m.ready[k]),hu=humans(f).length;let st='',bt='';
    if(!g.go)st=!hu?'Bilgisayar maçı':w.length?'Bekleniyor: '+w.map(k=>nmT(sides(f)[k])).join(', '):'Hazır';else if(m.fin||!hu){const q=simFull(m,true);st=`Bitti ${q.T[0].g}-${q.T[1].g}${q.pen?` (pen. ${q.pen.join('-')})`:''}`}else{st='Oynanıyor';bt=`<button class="btn sm" data-a="watch" data-i="${m.i}">${m===mt?'Maça dön':'İzle'}</button>`}
    return`<div class="wr"><div><b>${dot(f.h)}${nmT(f.h)} - ${dot(f.a)}${nmT(f.a)}</b><span>${st}</span></div>${bt}</div>`};
  return`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">${wkN(g.r)}, maçlar aynı anda</h2><div style="padding:6px 0">${g.ms.map(row).join('')}</div>${!g.go&&my?'<button class="btn red" style="width:100%" data-a="prep">Maça hazırlan</button>':g.go?'<p>Son maç bitince puan durumu ve bahis çarkı gelir.</p>':'<p>Herkes hazır olunca maç önü açılır.</p>'}${h?`<button class="btn lt" style="width:100%;margin-top:10px" data-a="${g.go?'endWeek':'force'}">${g.go?'Bitmeyen maçları sonuçlandır':'Beklemeden başlat'}</button>`:''}</div></header>`}
/* ---------- Bahis sonucu ve çark ---------- */
const WC=['#d91e18','#ffd21c','#1f5fd0','#fffdf3','#23894a','#ff8a00','#7a35b8','#35c4d8'];
function wheel(items,at,delay,res){const n=items.length,a=360/n,to=360*6-(at+.5)*a,pt=(q,R)=>[50+Math.sin(q*Math.PI/180)*R,50-Math.cos(q*Math.PI/180)*R].map(v=>v.toFixed(2));
  return`<div class="wh"><svg viewBox="-3 -8 106 111" role="img" aria-label="Çark: ${esc(res.replace(/&#\d+;/g,''))}"><g class="spin" style="--to:${to}deg;animation-delay:${delay}s">${items.map((t,i)=>{const [x,y]=pt(i*a,49),[u,v]=pt((i+1)*a,49);return`<path d="M50 50L${x} ${y}A49 49 0 ${a>180?1:0} 1 ${u} ${v}z" fill="${WC[i%WC.length]}" stroke="#15130a" stroke-width="1"/><text transform="rotate(${(i+.5)*a} 50 50) translate(50 5) rotate(90)" x="0" y="1.8" font-size="${Math.min(5.6,66/t.replace(/&#\d+;/g,'x').length).toFixed(1)}" font-weight="700" fill="${['#ffd21c','#fffdf3','#35c4d8','#ff8a00'].includes(WC[i%WC.length])?'#111':'#fff'}">${t}</text>`}).join('')}</g><circle cx="50" cy="50" r="6" fill="#15130a"/><path d="M44-7h12L50 7z" fill="#15130a" stroke="#fff"/></svg><b class="late" style="animation-delay:${delay+4}s">${res}</b></div>`}
const rankBox=()=>{const L=betRank(S);return L.length?`<section class="pan"><h3>Bahis krallığı</h3><table><tr><th>Menajer</th><th>Kupon</th><th>Puan</th></tr>${L.map((x,q)=>`<tr><td>${q===0&&L[1]?.n!==x.n?'👑 ':''}${dot(x.i)}${nmT(x.i)}</td><td>${x.k}</td><td><b>${x.n}</b></td></tr>`).join('')}</table></section>`:''};
const betKing=()=>{const L=betRank(S);if(!L.length||!L[0].n)return'';const w=L.filter(x=>x.n===L[0].n&&x.k===L[0].k);return`Bahis kralı: ${w.map(x=>T(x.i).n).join(' ve ')}, ${L[0].n} puan`};
function vWheel(){
  const x=S.res[ui.wh],b=x.bet,ids=Object.keys(b.sc).sort((a,c)=>b.sc[c]-b.sc[a]);let h='',d0=.4;
  if(b.w!=null){
    if(b.tw.length>1||b.tl.length>1){h+=`<section class="pan"><h3>Eşitlik var, isimler için çark dönüyor</h3><div class="whs">${b.tw.length>1?wheel(b.tw.map(nmT),b.tw.indexOf(b.w),d0,'Kazanan: '+nmT(b.w)):''}${b.tl.length>1?wheel(b.tl.map(nmT),b.tl.indexOf(b.l),d0,'Kaybeden: '+nmT(b.l)):''}</div></section>`;d0+=4.6}
    h+=`<section class="pan"><h3>${d0>1?'Ödül ve ceza çarkı':`Kazanan ${nmT(b.w)}, kaybeden ${nmT(b.l)}`}</h3><div class="whs">${wheel(Object.values(RW).map(v=>v[0]),Object.keys(RW).indexOf(b.rw),d0,`${nmT(b.w)}: ${RW[b.rw][0]}`)}${wheel(Object.values(PN).map(v=>v[0]),Object.keys(PN).indexOf(b.pn),d0,`${nmT(b.l)}: ${PN[b.pn][0]}`)}</div><p class="late mut" style="animation-delay:${d0+4.3}s"><b>Ödül.</b> ${RW[b.rw][1]} ${nmT(b.w)} bunu istediği maçta kullanır.<br><b>Ceza.</b> ${PN[b.pn][1]} ${nmT(b.l)} sıradaki maçına bununla çıkar.</p></section>`}
  else h=`<section class="pan"><p>${ids.length<2?'Tek kişi katıldığı için kazanan ve kaybeden yok.':'Herkes aynı sayıda bildi, kazanan ve kaybeden yok.'}</p></section>`;
  return`<main class="wrap"><h2>Bahis sonucu</h2>${b.x2?`<div class="note"><b>Derbi kuponu</b><span>${b.x2.map(nmT).join(', ')} için doğrular bahis krallığına iki katı yazıldı.</span></div>`:''}${h}${b.wk?ids.map(i=>{const q=b.it[i],y=S.fx[q.f],z=S.res[q.f];return`<section class="pan"><div class="row sp"><h3>${nmT(i)}: ${b.sc[i]} doğru</h3><span class="mut">${nmT(y.h)} ${z.g[0]}-${z.g[1]} ${nmT(y.a)}</span></div><p>${MK.map(([k,l])=>{const ok=b.pk[i][k]===q.tr[k];return`<span class="tg ${ok?'g':''}" style="margin-bottom:5px">${ok?'✓':'✗'} ${l.replace(/ (olur|çıkar|gider) m[iı]\?| mu\?/,'')}: ${mkOpt(k,q).find(v=>v[0]===b.pk[i][k])?.[1]}</span>`}).join('')}</p></section>`}).join(''):`<section class="pan" style="overflow-x:auto"><table><tr><th>${nmT(x.h)} ${x.g[0]}-${x.g[1]} ${nmT(x.a)}</th><th>Sonuç</th>${ids.map(i=>`<th>${nmT(i)}</th>`).join('')}</tr>${MK.map(([k,l])=>{const nmO=v=>mkOpt(k,b).find(q=>q[0]===v)?.[1];return`<tr><td>${l}</td><td>${nmO(b.tr[k])}</td>${ids.map(i=>`<td style="${b.pk[i][k]===b.tr[k]?'font-weight:700;color:var(--ok)':'color:var(--mut)'}">${nmO(b.pk[i][k])}</td>`).join('')}</tr>`}).join('')}<tr><td><b>Doğru</b></td><td></td>${ids.map(i=>`<td><b>${b.sc[i]}</b></td>`).join('')}</tr></table></section>`}${rankBox()}<button class="btn red" data-a="whOk">Devam et</button></main>`}
/* ---------- Transfer dönemi ---------- */
// Oyuncu bilgisi: ülke ve takımlar. Takımdaki biriyle ya da hocayla ortak olanlar vurgulanır
const mates=(t,id)=>t?t.xi.filter(x=>x!=null&&x!==id).map(x=>P[x]):[];
function pInfo(p,t){const M_=mates(t,p.id),hn=n=>M_.some(m=>m.nat===n),hc=x=>M_.some(m=>m.cl.includes(x)),w=(s,h)=>h?`<b class="hit">${s}</b>`:s;return`${w(p.nat,hn(p.nat))} · ${p.cl.map(x=>w(x,hc(x))).join(', ')}`}
const bondN=(p,t)=>mates(t,p.id).filter(m=>link(p,m)>=1).length;
function pCard(id,t){const p=P[id],L=mates(t,id).map(m=>[m,link(p,m)]).filter(x=>x[1]>=1).sort((a,b)=>b[1]-a[1]),c=t?.coach!=null?C[t.coach]:null,why=m=>[m.nat===p.nat?p.nat:'',...m.cl.filter(x=>p.cl.includes(x))].filter(Boolean).join(', ');
  modal(`<div class="row sp" style="flex-wrap:nowrap"><h2>${p.n}</h2><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div></div><p>${p.pos.map(q=>POSN[q]).join(', ')}${S.opt?.fan?` · <b>${price(p)} altın</b>`:''}</p><dl class="pc">${p.age?`<dt>Yaşı</dt><dd>${p.age}${p.rt?', futbolu bıraktı':p.age-agK(p)>=33?', düşüş döneminde':p.age-agK(p)<=24?', gelişme çağında':''}</dd><dt>Potansiyeli</dt><dd>${p.pot>p.o?`${p.pot}. Kesin değil, sezon sonunda değişebilir`:'Zirvesinde'}</dd>${devD(S,id)?`<dt>Bu sezon</dt><dd>${dvS(id)}</dd>`:''}`:''}<dt>Milliyet</dt><dd>${p.nat}</dd><dt>Takımları</dt><dd>${p.cl.join(', ')}</dd>${p.yeni?'':`<dt>Dönemi</dt><dd>${p.yr[0]}-${p.yr[1]>=2026?'bugün':p.yr[1]}</dd>`}<dt>Dayanıklılık</dt><dd>${DURN[dur(p)]}${S.fx.length?`, enerji %${fresh_(S,id)}${okP(S,id)?'':', '+whyP(S,id)}`:''}</dd></dl>${attrs(p)}${t?`<h3>Takımındaki bağları</h3>${L.map(([m,v])=>`<p><span class="tg ${v>=2?'g':''}">${v>=2?'Güçlü':'Orta'}</span> <b>${m.s}</b> <span class="mut">${why(m)}</span></p>`).join('')||'<p class="mut">İlk 11’de aynı ülkeden ya da takımdan kimse yok.</p>'}${c&&styleFit(c,p)?`<p><span class="tg ${styleFit(c,p)>0?'g':'r'}">Hoca</span> <b>${c.s}</b> <span class="mut">${styleFit(c,p)>1?'oyun tarzına çok uygun':styleFit(c,p)>0?'oyun tarzına uygun':'oyun tarzına uymuyor'}</span></p>`:''}`:''}<button class="btn red" data-a="mx">Kapat</button>`)}
// Aramalı oyuncu seçici: transfer, takas ve sakat yerine alım
let pkF=null;
function picker(title,ids,t,fn,note,g=null,no=null){const w=new Map(no?ids.map(x=>[x,no(x)]):[]);pkF={title,ids,t,fn,note,g:g||'A',w,q:'',f:f0(),fo:0,lim:60};pkDraw()}
const pkRows=()=>{const k=pkF,L=fltRun(k.ids.map(x=>P[x]).filter(p=>k.q.trim()||k.g==='A'||p.g===k.g),k.f,k.t,k.q,p=>k.w.get(p.id)).map(p=>p.id);if(k.f.so==='o')L.sort((a,b)=>!!k.w.get(a)-!!k.w.get(b));
  return`<p class="mut">${L.length} oyuncu</p>${L.slice(0,k.lim).map(x=>{const p=P[x],b=bondN(p,k.t);return`<div class="li"><div><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div><div><b>${plus(x)}${p.n}</b> <span class="tg">${p.pos.map(q=>POSN[q]).join(' ')}</span>${dvT(p)}${S.opt?.fan?`<span class="tg au">${price(p)} altın</span>`:''}${b?`<span class="tg g">Bağ ${b}</span>`:''}${fArr(x)}<div class="mut pi">${pInfo(p,k.t)}</div>${okP(S,x)?'':`<div class="mut">${whyP(S,x)}</div>`}${k.w.get(x)?`<p class="why">${k.w.get(x)}</p>`:''}</div>${k.w.get(x)?'<span></span>':`<button class="btn sm" data-a="pkS" data-i="${x}">Seç</button>`}</div></div>`}).join('')||'<p>Buna uyan oyuncu yok.</p>'}${L.length>k.lim?`<button class="btn lt" style="width:100%" data-a="more">Daha fazla göster (${L.length-k.lim})</button>`:''}`};
function pkDraw(){const k=pkF,gs=['K','D','O','F'].filter(g=>k.ids.some(x=>P[x].g===g)),big=k.ids.length>25,sc=$('#pkL')?.scrollTop||0;if(k.g!=='A'&&!gs.includes(k.g))k.g='A';
  modal(`<div class="row sp" style="flex-wrap:nowrap"><h3>${k.title}</h3><button class="btn lt sm" data-a="mx">Kapat</button></div>${k.note?`<p>${k.note}</p>`:''}${seg('pkG',[['A','Hepsi'],...gs.map(g=>[g,GN[g]])],k.g)}<div class="srch"><input class="in" id="pkQ" placeholder="Oyuncu, ülke veya kulüp ara" aria-label="Oyuncu ara" value="${esc(k.q)}">${big?`<button class="btn lt sm" data-a="fltO" aria-expanded="${!!k.fo}">Filtre${fCnt(k.f)?` (${fCnt(k.f)})`:''}</button>`:''}</div>${k.fo?fltBox(k.f,k.ids.map(x=>P[x]),k.t):''}<div class="list" id="pkL">${pkRows()}</div>`);if(sc&&$('#pkL'))$('#pkL').scrollTop=sc}
const pkFilt=()=>{const e=$('#pkL');if(e)e.innerHTML=pkRows()};
const selP=(k,l,ids,t)=>{const x=ui.w[k];return`<p>${l}</p><button class="btn lt ans" data-a="pkO" data-v="${k}">${x!=null?`<b>${P[x].o} ${P[x].n}${S.opt?.fan?`, ${price(P[x])} altın`:''}</b><small>${pInfo(P[x],t)}</small>`:'<b>Oyuncu seç</b><small>Listeyi aç</small>'}</button>`};
const winWho=()=>{const w=S.win;return w.st===0?S.T.findIndex((t,i)=>!t.cpu&&!w.done[i]):w.of?w.of.to:w.ord[w.at]};
function vWin(){
  const w=S.win;let who=winWho();if(net.code&&w.st===0&&me()>=0&&!w.done[me()])who=me();const my=!net.code||who===me(),t=T(who);let h='';
  if(w.st===0)h=my?`<h3>${net.code?'Serbest oyuncularla değişim':nmT(who)+': serbest değişim'}</h3><p>Bir oyuncu bırakıp havuzdan bir oyuncu alabilirsin.${t.au!=null?` Bütçende ${t.au} altın var, bıraktığın oyuncunun fiyatı da eklenir. Bu hafta ${swLeft(S,who)} oyuncu değiştirme hakkın kaldı, takaslar da buna dahil.`:''}</p>${selP('g','Bırakacağın oyuncu',0,t)}${selP('w','Alacağın oyuncu',0,t)}<div class="row"><button class="btn red grow" data-a="wFree" data-i="${who}">Değiştir</button><button class="btn lt grow" data-a="wPass" data-i="${who}">${t.au!=null?'Bitirdim':'Değişiklik yok'}</button></div>`:`<h3>Serbest oyuncularla değişim</h3><p>Bekleniyor: ${S.T.map((x,i)=>x.cpu||w.done[i]?'':nmT(i)).filter(Boolean).join(', ')}</p>`;
  else if(w.of){const o=w.of,give=who===o.a?o.g:o.w,get=who===o.a?o.w:o.g,ot=who===o.a?o.b:o.a;const card=x=>`<div class="li"><div><div class="ov"><span>${P[x].o}</span><i style="background:${flag(P[x].nat)}"></i></div><div><b>${plus(x)}${P[x].n}</b><div class="mut">${P[x].pos.map(q=>POSN[q]).join(' ')} · ${DURN[dur(P[x])]} · Enerji %${fresh_(S,x)}${okP(S,x)?'':' · '+whyP(S,x)}${S.opt?.fan?` · ${price(P[x])} altın`:''}</div><div class="mut pi">${pInfo(P[x],t)}</div></div><span></span></div></div>`;
    h=`<h3>${nmT(ot)}, ${my&&net.code?'sana':nmT(who)+' takımına'} teklif yaptı</h3><p>${my?'Gelecek oyuncu':'Verdiği'}</p>${card(get)}<p>${my?'Gidecek oyuncu':'İstediği'}</p>${card(give)}${my?(ui.w.c?`${selP('g','Vereceğin oyuncu',0,t)}${selP('w','İsteyeceğin oyuncu',0,t)}<div class="row"><button class="btn red grow" data-a="wCnt">Karşı teklifi yolla</button><button class="btn lt grow" data-a="wC">Vazgeç</button></div>`:`<div class="row"><button class="btn red grow" data-a="wYes">Kabul et</button><button class="btn lt grow" data-a="wNo">Reddet</button></div><button class="btn lt" data-a="wC">Karşı teklif yap</button>`):`<p class="mut">${nmT(who)} karar veriyor.</p>`}`}
  else{const os=S.T.map((_,i)=>i).filter(i=>i!==who);if(!os.includes(ui.w.b))ui.w.b=os[0];
    h=my?`<h3>${net.code?'Takas sırası sende':'Takas sırası: '+nmT(who)}</h3><p>Hangi takımla?${t.au!=null?` Bütçende ${t.au} altın var, fiyat farkı bütçelerden düşer. Bu hafta ${swLeft(S,who)} değiştirme hakkın kaldı.`:''}</p>${seg('wb',os.map(i=>[i,nmT(i)]),ui.w.b)}${selP('g','Vereceğin oyuncu',0,t)}${selP('w','İstediğin oyuncu',0,t)}<div class="row"><button class="btn red grow" data-a="wOff">Teklif et</button><button class="btn lt grow" data-a="wPass" data-i="${who}">Takas istemiyorum</button></div>`:`<h3>Takas sırası: ${nmT(who)}</h3><p>Teklif hazırlıyor ya da pas geçecek.</p>`}
  const lg=w.log.map(q=>q.length===3?`${nmT(q[0])}: ${P[q[1]].s} gitti, ${P[q[2]].s} geldi.`:q[4]?`${nmT(q[0])} ve ${nmT(q[3])}: ${P[q[1]].s} karşılığı ${P[q[2]].s} teklifi reddedildi.`:`Takas tamam: ${P[q[1]].s} ${nmT(q[3])} takımına, ${P[q[2]].s} ${nmT(q[0])} takımına.`);
  return`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">Transfer dönemi</h2><p>${w.r}. hafta bitti. ${S.opt?.fan?'<span id="wnc"></span> ':''}${w.st?'Kimse takas istemeyene kadar sürer.':'Önce serbest oyuncular, sonra menajerler arası takas.'}</p></div></header><main class="wrap"><div class="two"><section class="pan">${h}${host()&&!my&&!t.cpu?`<button class="btn lt" data-a="wSkip" data-i="${who}">${nmT(who)} yoksa onu atla</button>`:''}</section><section class="pan"><h3>Olanlar</h3>${lg.map(x=>`<p>${x}</p>`).join('')||'<p class="mut">Henüz hareket yok.</p>'}${net.code?'<button class="btn lt" data-a="leave">Odadan çık</button>':''}</section></div></main>`}
const wdo=fn=>{const r0=S.win?.r;ui.w={b:ui.w.b};both(()=>{if(!S.win||S.win.r!==r0)return false;if(fn()===false)return false;stepWin(S);if(!S.win)autoBots()})};
/* ---------- Maç ekranı ---------- */
let M=null,vis=null,raf=0,rv=null;
/* Gol tekrarı: her gol o anki kadrolarla yakın kameradan yeniden oynatılır */
const golList=()=>M?M.log.filter(o=>o.k==='goal'&&o.rp):[];
function playRep(n){const L=golList(),o=L[n];if(!o){rv=null;ui.rn=null;ctl();sayTx('Maç bitti.');return}
  ui.rn=n;const q=o.rp,R={...M,pw:null,T:M.T.map((s,k)=>({...s,xi:q.L[k].xi,form:q.L[k].form,roles:null}))};rv=makeView({M:()=>R,kit:i=>KIT[side(i).k],gk:i=>SHC[i?9:8],show(){},gate:()=>false,minute:()=>[],pen:()=>null});rv.replay(q);
  sayTx(`${o.m}' ${P[q.sh].n}${q.as!=null?', asist '+P[q.as].s:''}${q.kind==='pen'?' (penaltı)':''}`,{k:'goal',s:q.s});ctl()}
const side=i=>S.T[M.T[i].i];
function statBox(){const [a,b]=M.T,tot=a.pos+b.pos||1,p=Math.round(a.pos/tot*100);
  return`<div class="st">${[['Topla oynama',p,100-p,'%'],['Şut',a.sh,b.sh],['İsabetli şut',a.on,b.on],['Gol beklentisi',a.xg.toFixed(1),b.xg.toFixed(1)],['Korner',a.cor,b.cor],['Faul',a.foul,b.foul]].map(([l,x,y,u=''])=>{const s=+x + +y||1;return`<b>${u}${x}</b><span>${l}</span><b>${u}${y}</b><div class="bb"><i style="width:${(+x/s*100)||50}%;background:${KIT[side(0).k][0]}"></i><i style="width:${(+y/s*100)||50}%;background:${KIT[side(1).k][0]}"></i></div>`}).join('')}</div>`}
const rateBox=()=>{const mm=motm(M);return`<p><b>Maçın adamı: ${P[mm.id].n}</b> (${Math.min(10,mm.v).toFixed(1)})</p><div class="two" style="grid-template-columns:repeat(2,minmax(0,1fr))">${M.T.map((s,i)=>`<table><tr><th>${dot(s.i)}${nmT(s.i)}</th><th>Puan</th></tr>${[...s.xi.filter(x=>x!=null),...s.off].map(id=>`<tr><td>${plus(id)}${P[id].s}</td><td><b>${clamp(s.r[id]??6.4,3,10).toFixed(1)}</b></td></tr>`).join('')}</table>`).join('')}</div>`};
// Maç sırasında emoji tepkisi: kaydedilmez, anlık bağlantıdan yayılır
const EMO=[['👏','Alkış'],['😂','Gülme'],['😱','Şok'],['🔥','Ateş'],['😡','Kızgın'],['😭','Ağlama'],['🤌','Efsane']];let emoT=0;
function emoFly(e,w){const c=$('#cv')?.parentElement;if(!c||!EMO[e]||c.querySelectorAll('.fly').length>18)return;const x=document.createElement('div');x.className='fly';x.style.left=8+Math.random()*70+'%';const b=document.createElement('span'),n=document.createElement('small');b.textContent=EMO[e][0];n.textContent=S.T[w]?.n||'İzleyici';x.append(b,n);c.append(x);setTimeout(()=>x.remove(),2600)}
const TX=['Şike var!','Hakem satılık!','Hadi {0}!','Hadi {1}!','GG','VAR nerede?','Kaleci uyuyor!','Otobüsü çektiler','Bu ne şans ya','Bu gol sayılmaz!','Ağlama ağlama','Taktik dehası!','Rövanşta görüşürüz','Kupon yattı','Efsane gol!','Değiştir şunu hoca!',
  'Bastır!','Dayan, bitiyor!','Bu maç döner!','Kupa bizim!','Hücum hocam, hücum!','Savunma nerede?','Kolay maçtı','Nazar değdi','Bu takımla mı?','Stat boşalıyor','Penaltıydı o!','Kart nerede?','Ofsayttı!','Hakemi değiştirin!','Helal olsun','Tebrikler','Yok artık!','Kalp dayanmaz','Direkten döndü ya','Çok iyi maç','Onu ben alacaktım!','Hadi seç artık!','Süper transfer!','Kim bu adam?','Parana yazık','Bu takım şampiyon olur'];
// Yeni mesaj hep listenin sonuna eklenir (telefonlar sıra numarasını yollar, en fazla 53 mesaj)
const TXG=[['Tezahürat',[2,3,16,17,18,19,20,14]],['Laf at',[10,6,7,21,22,24,25,12]],['Hakem',[0,1,5,9,26,27,28,29]],['Tepki',[4,8,11,13,15,23,30,31,32,33,34,35]],['Seçim',[36,37,38,39,40,41]]];
const txOf=i=>M&&vw()==='match'?(TX[i]||'').replace('{0}',side(0).n).replace('{1}',side(1).n):(TX[i]||'');
function fly(txt,w,tx){const c=$('#cv')?.parentElement;if(!c||vw()!=='match'||c.querySelectorAll('.fly').length>10)return;const x=document.createElement('div');x.className='fly tx';x.style.left=4+Math.random()*40+'%';const b=document.createElement('span'),n=document.createElement('small');b.textContent=txt.length>44?txt.slice(0,42)+'...':txt;n.textContent=S.T[w]?.n||'İzleyici';x.append(b,n);c.append(x);setTimeout(()=>x.remove(),2600)}
const chatAdd=(i,w)=>{if(TX[i]&&M)fly(txOf(i),w)};
/* Sohbet: küçük düğmeyle açılır, odada son 80 mesaj saklanır. Kayıt: [kim, yazı, zaman, maçta anlık uçtu mu] */
const chB=document.createElement('div');chB.id='chat';chB.hidden=true;const chF=document.createElement('button');chF.id='chf';chF.dataset.a='chO';chF.hidden=true;chF.type='button';document.body.append(chF,chB);
const chL=()=>D?.ch||[],chK=()=>'ek-okundu-'+net.code,chR=()=>+get(chK())||0,chN=()=>{const r=chR(),m=me();return chL().filter(x=>x[2]>r&&x[0]!==m).length};
const chT=t=>new Date(t).toLocaleTimeString('tr-TR',{hour:'2-digit',minute:'2-digit'});
const chRow=(x,i,a)=>{const p=a[i-1],day=t=>new Date(t).toLocaleDateString('tr-TR',{day:'numeric',month:'long'}),m=x[0]===me();return`${!p||day(p[2])!==day(x[2])?`<p class="gun">${day(x[2])}</p>`:''}<div class="ms${m?' me':''}">${m?'':`<b>${S.T[x[0]]||S.mg[x[0]]?dot0(x[0]):''}${esc((S.T[x[0]]||S.mg[x[0]])?.n||'İzleyici')}</b>`}<span>${esc(x[1])}</span><i>${chT(x[2])}</i></div>`};
const dot0=i=>{const k=(S.T[i]||S.mg[i])?.k;return k==null?'':`<i class="dt" style="background:${KIT[k][0]}"></i>`};
function chFab(){const on=net.code&&net.raw&&vw()!=='match',n=net.code?chN():0;chF.hidden=!on||ui.cho;chF.innerHTML=`<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor"/></svg>${n?`<b>${n>9?'9+':n}</b>`:''}`;chF.setAttribute('aria-label',n?`Sohbet, ${n} yeni mesaj`:'Sohbet');if(!net.code&&ui.cho)chClose();const e=$('#mbn');if(e){e.hidden=!n;e.textContent=n>9?'9+':n}}
const txU=()=>{try{return JSON.parse(get('ek-mesaj'))||{}}catch(e){return{}}};
function chTx(){const m=vw()==='match',g=TXG.map((x,i)=>[i,x[0]]).filter(([i])=>m?i<4:S.v==='draft'?i===4||i===1||i===3:i!==4);if(!g.some(([i])=>i===ui.txg))ui.txg=g[0][0]===0&&S.v==='draft'?4:g[g.length-1][0]===4?4:g[0][0];const u=txU();
  return`${m?`<div class="emo">${EMO.map(([e,l],i)=>`<button data-a="emo" data-i="${i}" aria-label="${l}">${e}</button>`).join('')}</div>`:''}${seg('txG',g,ui.txg)}<div class="txs">${TXG[ui.txg][1].filter(i=>m||!TX[i].includes('{')).sort((a,b)=>(u[b]||0)-(u[a]||0)).map(i=>`<button data-a="tx" data-i="${i}">${esc(txOf(i))}</button>`).join('')}</div>`}
function chDraw(first){if(!ui.cho||!net.code)return;const m=me()>=0&&net.write!==false;if(first||!chB.firstChild){chB.innerHTML=`<div class="chh"><h3>Sohbet</h3><button class="btn lt sm" data-a="chO">Kapat</button></div><div class="chl" id="chl" aria-live="polite"></div>${m?`<div id="chx"></div><div class="chi"><button class="btn lt sm" data-a="chX" id="chxb"></button><input class="in" id="chm" maxlength="120" placeholder="Mesaj yaz" aria-label="Mesaj yaz" autocomplete="off" enterkeyhint="send"><button class="btn red sm" data-a="chS">Gönder</button></div>`:'<p class="mut">Yalnızca menajerler yazabilir.</p>'}`}
  const l=$('#chl'),L=chL();l.innerHTML=L.map(chRow).join('')||'<p class="mut">Henüz mesaj yok. İlk lafı sen at.</p>';l.scrollTop=1e6;const x=$('#chx');if(x){x.innerHTML=ui.chx?chTx():'';$('#chxb').textContent=ui.chx?'Gizle':'Hazır';$('#chxb').setAttribute('aria-expanded',!!ui.chx)}
  if(L.length)put(chK(),''+Math.max(...L.map(x=>x[2])));chFab()}
const chClose=()=>{ui.cho=0;chB.hidden=true;chB.innerHTML='';chFab()};
const chOpen=()=>{$('#toast').classList.remove('on');ui.cho=1;ui.chx=vw()==='match'?1:0;chB.hidden=false;chDraw(1)};
// Kayıt oda belgesine yazılır. lv: maçta anlık kanaldan zaten uçtu
function chSend(txt,lv){const w=me();txt=String(txt).replace(/\s+/g,' ').trim().slice(0,120);if(!txt||w<0)return;mut(()=>{const L=D.ch||[],l=L[L.length-1];D.ch=[...L,[w,txt,Math.max(Date.now(),(l?.[2]||0)+1),...(lv?[1]:[])]].slice(-80);D.co=1})}
// Yalnızca sohbet değiştiyse ekran yeniden çizilmez
function chNew(a){const o=new Set((a?.ch||[]).map(x=>x[2])),N=chL().filter(x=>!o.has(x[2])),m=me();if(!N.length)return;for(const x of N){if(x[0]===m)continue;if(!x[3])fly(x[1],x[0]);if(document.hidden)note((S.T[x[0]]||S.mg[x[0]])?.n||'Sohbet',x[1],'soh');else if(!ui.cho&&vw()!=='match')toast(`${(S.T[x[0]]||S.mg[x[0]])?.n||'İzleyici'}: ${x[1]}`)}ui.cho?chDraw():chFab()}
function vMatch(){
  const f=S.fx[net.code?ui.mi:S.res.length];
  return`<main class="wrap"><div class="score"><div><div style="width:42px;margin:auto">${shirt(side(0).k)}</div><div class="n">${esc(side(0).n)}</div>${neut(f)?'':'<div style="font-size:13px">Ev sahibi</div>'}</div><div><div class="big" id="sc"></div><div id="mn" style="font-weight:700"></div></div><div><div style="width:42px;margin:auto">${shirt(side(1).k)}</div><div class="n">${esc(side(1).n)}</div>${neut(f)?'':'<div style="font-size:13px">Deplasman</div>'}</div></div>
  <div class="two"><div style="display:grid;gap:12px"><div style="position:relative"><canvas id="cv" role="img" aria-label="Maçın iki boyutlu canlı görünümü"></canvas><div id="lov" hidden></div><div id="hto" hidden><b>Devre arası</b><span>İkinci yarı <i class="gcd"></i> saniye sonra</span></div><div id="pick" hidden></div><button class="cam" data-a="cam">${ui.full?"Yakın çekim":"Tüm saha"}</button><button class="cam snd" data-a="snd" aria-pressed="${SES.on}">${SES.on?'Ses açık':'Ses kapalı'}</button></div><div class="say" id="say" aria-live="polite"></div><div id="ctl"></div><div id="lt"></div></div>
  <div style="display:grid;gap:12px" id="rt"></div></div></main><div class="mbar" id="mb"></div>`;
}
// Mola süresi: iki taraf da kaydedince ya da 45 saniye dolunca maç sürer
const GATE=45,gLeft=()=>ui.gt?Math.max(0,Math.ceil(ui.gt.s-(Date.now()-ui.gt.t)/1000)):GATE;
function gateTick(){
  if(vw()!=='match'||!M||!vis||!ui.gt)return;const u=ui.gt,left=u.s-(Date.now()-u.t)/1000;document.querySelectorAll('.gcd').forEach(e=>e.textContent=gLeft());
  if(!net.code){if(ui.tac&&left<=0)act.tac();return}
  const g=ui.gate;if(g==null||left>0||net.write===false)return;const k=mySide();
  if(k>=0&&!mt.cmd[g]?.[k]){if(E&&left<=-u.f*5){u.f++;act.go()}return} // süre doldu: ekranda ne varsa kaydedilir
  if(document.hidden)return;const rank=k>=0?0:host()?2:4+Math.max(0,me()<0?9:me())*1.5;if(left<-5-rank-u.o*6){u.o++;act.goAll()}} // karşı telefon kapalıysa bekleme
setInterval(gateTick,250);
/* ---------- Canlı puan durumu ---------- */
const sims={};
// Aynı haftadaki diğer maçların o anki skoru: maç kaydından bu telefonda hesaplanır
// Kaydı bu telefonda n. ana kadar oynatır. all: eksik kararları otomatik geç
function simTo(m,n,all){const f=S.fx[m.i],key=JSON.stringify([m.seed,m.stops,m.cmd,m.pk]);let c=sims[m.i];const sv=mt;mt=m;
  try{if(!c||c.key!==key){const top=c?.seed===m.seed?c.top:0;c=sims[m.i]={key,seed:m.seed,top,M:mkM(f)}}c.top=Math.max(c.top,n);if(!c.top)return null;const x=c.M;
    while(!x.done){if(x.pw){const q=pkQ(x),z=pkNeed(x,q);if((z.z||z.k)&&!all)break;resolvePen(x,q.z,q.k);continue}if(atGate(x)){if(!all&&![0,1].every(s=>T(x.T[s].i).cpu||mt.cmd[x.n]?.[s]))break;applyGate(x);continue}if(x.n>=c.top)break;step(x)}return x}finally{mt=sv}}
function others(){
  if(!WG||!net.code||!M)return[];const pr=live()?net.ch.peers().map(p=>p.presence).filter(q=>q&&q.c===net.code&&Number.isFinite(q.n)):[];
  return WG.ms.filter(m=>m.i!==ui.mi&&m.seed!=null).map(m=>{const f=S.fx[m.i],n=m.fin?1e9:humans(f).length?Math.max(0,...pr.filter(q=>q.mi===m.i&&q.s===m.seed).map(q=>q.n)):vis?.end?1e9:M.n||0;
    const x=simTo(m,n,m.fin);if(!x)return null;
      return{i:m.i,h:f.h,a:f.a,g:x.T.map(s=>s.g),m:x.done?'Bitti':Math.min(x.m,LIM[x.p])+"'"}}).filter(Boolean)}
function liveRows(){const mi=net.code?ui.mi:S.res.length,f=S.fx[mi];if(!f||neut(f)||!M||!vis)return null;
  const o=others(),L=[...(S.res.length<=mi?[{h:f.h,a:f.a,g:vis.sc}]:[]),...o],b0=table().map(x=>x.i),on=new Set(L.flatMap(x=>[x.h,x.a]));
  return{o,r:table(L).map((x,q)=>({...x,q:q+1,d:S.res.length?b0.indexOf(x.i)-q:0,on:on.has(x.i)}))}}
const liveTbl=(R,k)=>`<table class="lv"><tr><th></th><th>Takım</th><th>O</th><th>Av</th><th>P</th></tr>${R.r.map(x=>`<tr class="${k&&k[x.i]!=null&&k[x.i]!==x.q?'mv':''}"><td>${x.q}</td><td>${dot(x.i)}${x.on?`<b>${nmT(x.i)}</b>`:nmT(x.i)}${x.d?` <span class="tg ${x.d>0?'g':'r'}">${x.d>0?'▲':'▼'}${Math.abs(x.d)}</span>`:''}</td><td>${x.o}</td><td>${x.a-x.y>0?'+':''}${x.a-x.y}</td><td><b>${x.p}</b></td></tr>`).join('')}</table>`;
function liveTb(){const e=$('#lt');if(!e||vw()!=='match')return;const R=ui.gate!=null||ui.tac?null:liveRows();if(!R){e.innerHTML='';e._k='';return}
  for(const x of R.o){const s=x.g.join('-'),p=ui.og?.[x.i];if(p!=null&&p!==s&&x.g[0]+x.g[1]>p.split('-').reduce((a,b)=>a+ +b,0))toast(`GOL! ${T(x.h).n} ${s} ${T(x.a).n}`);(ui.og??={})[x.i]=s}
  const key=JSON.stringify([vis.end,R.r.map(x=>[x.i,x.o,x.a,x.y,x.p]),R.o]);if(e._k===key)return;e._k=key;
  e.innerHTML=`<section class="pan"><h3>${vis.end?'Puan durumu':'Canlı puan durumu'}</h3>${liveTbl(R,ui.lq)}${R.o.map(x=>`<div class="fx"><span>${nmT(x.h)} ${dot(x.h)}</span><b>${x.g.join('-')}</b><span>${dot(x.a)}${nmT(x.a)}</span><span class="mut" style="grid-column:1/-1;text-align:center">${x.m}</span></div>`).join('')}</section>`;
  ui.lq=Object.fromEntries(R.r.map(x=>[x.i,x.q]))}
// Golden sonra birkaç saniye sahanın üstünde de görünür
let lovT=0;function lovShow(){const q=M;clearTimeout(lovT);lovT=setTimeout(()=>{const e=$('#lov'),R=e&&M===q&&vw()==='match'&&!vis.end&&ui.gate==null&&!ui.tac&&$('#pick')?.hidden&&liveRows();if(!R)return;e.innerHTML=liveTbl(R);e.hidden=false;lovT=setTimeout(()=>{e.hidden=true},4500)},2300)}
setInterval(()=>{if(!document.hidden){liveTb();SES.crowd(vw()==='match'&&!!M&&!vis?.end)}},1500);
// Maçta hep parmağın altında duran çubuk
function mbar(){const e=$('#mb');if(!e||!M||!vis)return;const g=`<span class="gcd">${gLeft()}</span>`;let h='';
  const ch=net.code?`<button class="ic" data-a="chO" aria-label="Sohbet"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="currentColor"/></svg><b id="mbn" hidden></b></button>${[0,1,3,4].map(i=>`<button class="em" data-a="emo" data-i="${i}" aria-label="${EMO[i][1]}">${EMO[i][0]}</button>`).join('')}`:'';
  if(vis.end)h=ch+(rv?'':'<button class="btn red grow" data-a="finish">Devam et</button>');
  else if(net.code){const k=mySide(),q=ui.gate;if(k<0)h=ch+(WG?'<button class="btn lt grow" data-a="unwatch">İzlemeyi bırak</button>':'');
    else if(q!=null)h=ch+(!mt.cmd[q]?.[k]?`<button class="btn red grow" data-a="go">Kaydet ${g}</button>`:`<span class="grow mbt">Bekleniyor ${g}</span>`);
    else{const l=3-(mt.used[k]||0),p=mt.stops.some(n=>!M.gp.includes(n));h=ch+`<button class="btn red grow" data-a="stop" ${l>0&&!p?'':'disabled'}>${p?'Top çıkınca':`Mola (${Math.max(0,l)})`}</button>`}}
  else h=`<button class="btn grow" data-a="pause">${ui.run?'Durdur':'Devam'}</button>${M.T.some(t=>!t.cpu)?`<button class="btn red grow" data-a="tac" ${ui.tacQ?'disabled':''}>${ui.tac?'Kaydet '+g:ui.tacQ?'Top çıkınca':'Taktik'}</button>`:''}<button class="btn lt grow" data-a="skip">Sona git</button>`;
  const key=h.replace(/gcd">\d+/g,'gcd">');if(e._k!==key){e._k=key;e.innerHTML=h;if(net.code)chFab()}}
function ctl(){
  mbar();
  if(!$('#ctl'))return;{const h=$('#hto'),on=!!net.code&&ui.gate!=null&&M.g===ui.gate&&!vis.end;if(h){h.hidden=!on;if(on)h.firstChild.textContent=M.p===2?'Devre arası':'Uzatma arası',h.querySelector('i').textContent=gLeft()}sb()}const end=vis.end;if(end){const n=golList().length;$('#ctl').innerHTML=rv?`<div class="row"><button class="btn grow" data-a="repN">${ui.rn+1<n?`Sonraki gol (${ui.rn+1}/${n})`:'Tekrarı bitir'}</button><button class="btn lt grow" data-a="repX">Kapat</button></div>`:`<div class="row">${n?`<button class="btn grow" data-a="rep">Golleri izle (${n})</button>`:''}</div>`;return}
  if(net.code&&!end){const k=mySide(),g=ui.gate,seated=k>=0;let h='';
    if(g!=null){const w=[0,1].filter(s=>!side(s).cpu&&!mt.cmd[g]?.[s]);
      h=`<div class="pan" style="text-align:center"><h3>${M.g===g?(M.p===2?'Devre arası':'Uzatma öncesi'):'Taktik molası'}</h3><b class="cd gcd" style="font-size:44px">${gLeft()}</b>${w.includes(k)?`<p>Değişikliklerini yap ve kaydet. Süre bitince ekranda ne seçiliyse o geçerli olur.</p>`:`<p>${seated?'Kaydettin. ':''}${w.length?`Bekleniyor: ${w.map(s=>esc(side(s).n)).join(', ')}`:'Maç devam ediyor.'}</p>`}</div>`}
    else{const left=seated?3-(mt.used[k]||0):0,pend=mt.stops.some(n=>!M.gp.includes(n));
      h=`<div style="display:grid;gap:10px">${seated||host()?seg('nspd',[[1,'1x'],[2,'2x'],[5,'5x'],[10,'10x']],mt.spd):''}${seated?(pend?'<p class="mut">Top dışarı çıkınca mola başlayacak.</p>':''):'<p class="mut">Bu maçı izliyorsun.</p>'}</div>`}
    $('#ctl').innerHTML=h;return}
  $('#ctl').innerHTML=seg('spd',[[1,'1x'],[2,'2x'],[5,'5x'],[10,'10x']],ui.spd);
}
const betBox=()=>{const g=WG&&mt?WG:null,b=g?g.b:mt?.b,o=mt?.odds,ids=o?Object.keys(b||{}).filter(i=>b[i]&&typeof b[i]==='object'&&(!g||g.ms[g.as[i]]===mt)):[];return ids.length?`<details class="pan"><summary>Bahisler (${ids.length} kişi)</summary>${ids.map(i=>`<p><b>${nmT(i)}:</b> ${MK.map(([k])=>k==='p'?(b[i].p?'Penaltı olur':'Penaltı yok'):k==='r'?(b[i].r?'Kırmızı çıkar':'Kırmızı yok'):k==='v'?(b[i].v?'VAR var':'VAR yok'):mkOpt(k,o).find(q=>q[0]===b[i][k])[1]+(k==='g'?' gol':k==='c'?' kart':'')).join(', ')}</p>`).join('')}</details>`:''};
function rt(){
  const e=$('#rt');if(!e)return;
  if(net.code&&ui.gate!=null&&E&&mySide()>=0&&!mt.cmd[ui.gate]?.[mySide()]){e.innerHTML=`<section class="pan">${tactics({...E,k:side(mySide()).k},true,M.T[1-mySide()].xi)}</section>`;return}
  if(ui.tac){const s=Es[ui.side];e.innerHTML=`<section class="pan">${M.T.every(t=>!t.cpu)?seg('side',[0,1].map(i=>[i,esc(side(i).n)]),ui.side):''}${tactics({...s,k:side(ui.side).k},true,M.T[1-ui.side].xi)}</section>`;return}
  e.innerHTML=`${vis.end?`<section class="pan"><h3>Maçın hikâyesi</h3><p>${esc(storyOf(M,k=>side(k).n))}</p></section><section class="pan">${rateBox()}</section>`:''}<section class="pan"><h3>İstatistik</h3><div id="sx">${statBox()}</div></section>${vis.end?'':`<section class="pan"><h3>Kadrolar ve performans</h3><p class="mut">Yeşil iyi gününde, kırmızı kötü gününde. Çizgi enerjiyi gösterir.</p><div id="lps">${squadBox()}</div></section>`}${betBox()}<section class="pan"><h3>Anlatım</h3><div class="log" id="lg">${vis.shown.slice().reverse().map(logRow).join('')}</div></section>`;
}
// Maç içi puanlar: düşük puanlı oyuncu kötü gününde, değiştirmek işe yarar
const rCl=v=>v>=7.2?'g':v<6?'r':'',rat=(s,id)=>clamp(s.r[id]??6.4,3,10);
function squadBox(){if(!M||!vis)return'';const ev=(s,id)=>[...Array(M.goals.filter(g=>g.id===id&&g.s===s).length).fill('⚽'),...(M.T[s].off.includes(id)&&M.log.some(o=>o.k==='red'&&o.id===id)?['🟥']:M.T[s].y[id]?['🟨']:[])].join('');
  const row=(s,k,id,off)=>`<div class="lp${off?' off':''}"><span class="nm">${plus(id)}${P[id].s} ${ev(k,id)}</span><span class="tg ${rCl(rat(s,id))}">${rat(s,id).toFixed(1)}</span><i class="eb"><i style="width:${Math.round(s.cond[id]??100)}%"></i></i></div>`;
  return`<div class="lps">${M.T.map((s,k)=>`<div><b>${dot(s.i)}${nmT(s.i)}</b>${s.xi.filter(x=>x!=null).map(id=>row(s,k,id)).join('')}${s.off.length?`<span class="mut">Çıkanlar</span>${s.off.map(id=>row(s,k,id,1)).join('')}`:''}</div>`).join('')}</div>`}
const kls=o=>o.k==='goal'||(o.k==='pk'&&o.ok)?'goal':['var','varno','pen','red','inj','out5'].includes(o.k)?'var':'';
const logRow=o=>`<div class="${kls(o)}"><b>${o.m}'</b><span>${o.s>=0?dot(M.T[o.s].i):''}${o.t}</span></div>`;
function sb(){if($('#sc')){$('#sc').textContent=vis.sc.join(' - ');$('#mn').textContent=(vis.end?'Maç bitti':net.code&&ui.gate!=null&&M.g===ui.gate?M.p===2?'Devre arası':'Uzatma arası':vis.m+"'")+(vis.pens?`, pen. ${vis.pens.join('-')}`:'')}}
// Önemli anlarda yazı, ilgili takımın forma renginde görünür
function sayTx(tx,o){const e=$('#say');if(!e)return;const k=o&&o.s>=0&&(kls(o)||o.sh!=null)?KIT[side(o.s).k]:null;e.textContent=tx;e.className='say'+(k?' team':o?' '+kls(o):'');e.style.cssText=k?`background:${k[0]};color:${k[1]}`:''}
// Olay yokken kısa canlı anlatım. Olay yazısı en az 3 saniye ekranda kalır
let sayAt=0,livAt=0;const liveSay=(t,i,now)=>{const n=Date.now(),f=(net.code?mt?.spd||1:ui.spd);if(!now&&(f>2||n-sayAt<3000/f||n-livAt<1300))return;livAt=n;sayTx(t);const e=$('#say');if(e&&i>=0)e.style.boxShadow=`inset 6px 0 0 ${KIT[side(i).k][0]}`};
function show(o){sayAt=Date.now();vis.shown.push(o);vis.sc=o.sc;if(o.pens)vis.pens=o.pens;vis.m=o.m;sayTx(o.t,o);
  if(o.k==='goal'){liveTb();lovShow();SES.goal()}else if(o.k==='pk'&&o.ok)SES.goal();else if(o.k==='end')SES.whistle(3);else if(['info','pen','red','yellow','var','varno'].includes(o.k))SES.whistle(o.k==='info'&&!/başladı/.test(o.t)?2:1);else if(['post','miss','save','pk'].includes(o.k))SES.ooh();
  const l=$('#lg');if(l)l.insertAdjacentHTML('afterbegin',logRow(o));const x=$('#sx');if(x)x.innerHTML=statBox();sb();
  if(o.k==='end'){vis.end=true;ui.tacQ=0;const v=$('#lov');if(v)v.hidden=true;liveTb();ctl();rt();if(net.code)result()}}
// Mola anı geldi: top taca çıkar, sonra taktik ekranı açılır
function ballOut(){vis.outN=M.n;vis.throwOut();sayTx('Top taca çıktı, taktik molası başlıyor.');}
function startVis(){
  vis=makeView({M:()=>M,kit:i=>KIT[side(i).k],gk:i=>SHC[i?9:8],show,live:liveSay,
    gate(){
      if(!net.code){if(!ui.tacQ)return false;vis.gateReset();if(vis.outN!==M.n){ballOut();return true}ui.tacQ=0;act.tac();return true}
      if(!atGate(M))return false;
      if(!resolved(M.n)){vis.gateReset();if(M.g!==M.n&&vis.outN!==M.n&&ui.gate!==M.n){ballOut();return true}if(ui.gate!==M.n)openGate(M.n);return true}
      const a=M.log.length;applyGate(M);ui.gate=null;E=null;ctl();rt();liveTb();vis.subs(M.log.slice(a));if(vis.outN===M.n)vis.throwIn();return false},
    pen:penTurn,
    minute(){const lp=$('#lps');if(lp)lp.innerHTML=squadBox();const ev=step(M);save();if(net.code)myPace();vis.m=M.m>LIM[M.p]?LIM[M.p]+'+'+(M.m-LIM[M.p]):M.m;sb();return ev}});
  Object.assign(vis,{shown:[...M.log],sc:M.T.map(s=>s.g),pens:M.pen,m:M.m,end:M.done,full:ui.full});vis.start();
  sb();ctl();rt();liveTb();if(vis.end)$('#say').textContent='Maç bitti.';
  cancelAnimationFrame(raf);let last=performance.now();
  const loop=n=>{if(vw()!=='match'||!$('#cv')||!M)return;const sp=net.code?(mt?.spd||1)*pace():ui.spd,dt=Math.min(net.code?200:60,n-last);last=n;if(rv){rv.adv(dt);if(rv.over)playRep(ui.rn+1);else rv.paint($('#cv'),dt);raf=requestAnimationFrame(loop);return}if(net.code?!vis.end:ui.run&&!ui.tac&&!vis.end)vis.adv(dt*sp);if(vis)vis.paint($('#cv'),dt*Math.sqrt(sp));raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
}
/* ---------- Penaltı: köşe seçimi ---------- */
const pkNeed=(m,q)=>{const s=m.pw.s;return{z:!mt.cpu[s]&&q.z==null,k:!mt.cpu[1-s]&&q.k==null,q}};
const pkQ=m=>mt.pk?.[m.n]||{};
function pickUI(role,left,who){const e=$('#pick');if(!e)return;const key=role+who;if(e.dataset.k!==key||e.hidden){e.dataset.k=key;e.hidden=false;
    e.innerHTML=role?`<div class="pt"><b>${who}: ${role==='z'?'hangi köşeye vuracaksın?':'hangi köşeye atlayacaksın?'}</b><span id="pl"></span></div>${['Sol','Orta','Sağ'].map((t,i)=>`<button data-a="pz" data-v="${role}" data-i="${i}">${t}</button>`).join('')}`:`<div class="pt"><b>${who}</b><span id="pl"></span></div>`;if(role){if(ui.cho)chClose();navigator.vibrate?.(60)}}
  const l=$('#pl');if(l)l.textContent=Math.max(0,Math.ceil(left))}
const setPk=(n,o)=>{if(!net.code){(mt.pk??={})[n]={...mt.pk[n],...o};S.om=mt;return}const mi=ui.mi;mut(()=>{if(mt?.i!==mi||S.res.length>mi)return false;const q=(mt.pk??={})[n]??={};let c=false;for(const k in o)if(q[k]==null){q[k]=o[k];c=true}return c?undefined:false})};
const r3=()=>Math.random()*3|0;
// Seçimler tamamsa vuruşu sonuçlandırır, değilse ekrana seçim koyar
function penTurn(){
  const n=M.n,w=M.pw,q=pkQ(M),need=pkNeed(M,q);
  if(!need.z&&!need.k){const e=$('#pick');if(e)e.hidden=true;ui.pk=null;const ev=resolvePen(M,q.z,q.k);save();if(net.code)myPace();return ev}
  const role=net.code?(k=>k===w.s&&need.z?'z':k===1-w.s&&need.k?'k':null)(mySide()):need.z?'z':'k',now=performance.now(),key=n+(net.code?'':role);
  if(ui.pk?.key!==key)ui.pk={key,t:now,f:0};const left=10-(now-ui.pk.t)/1000,sn=k=>esc(side(k).n);
  const sent=net.code&&ui.pk.sent;
  pickUI(sent?null:role,left,role&&!sent?sn(role==='z'?w.s:1-w.s):[need.z?sn(w.s):'',need.k?sn(1-w.s):''].filter(Boolean).join(' ve ')+' köşe seçiyor');
  if(left<=0){if(role&&!sent){ui.pk.sent=1;setPk(n,{[role]:r3()})}
    else if(net.code&&net.write!==false&&left<-(3+Math.max(0,me()<0?9:me())*1.5)-ui.pk.f*5){ui.pk.f++;setPk(n,{...(need.z?{z:r3()}:{}),...(need.k?{k:r3()}:{})})}}
  return null}
/* ---------- Online maç: herkes aynı tohumla aynı maçı oynatır, taktikler ortak duraklarda işlenir ---------- */
// Taktik ekranındaki takımın düzenlenebilir kopyası ve maça uygulanması
const mkE=s=>fixT({...clone(M.T[s]),subl:[]}),toCmd=e=>clone({form:e.form,xi:e.xi,ment:e.ment,press:e.press,tk:e.tk,roles:e.roles,sp:e.sp,mark:e.mark??null,subl:e.subl});
let Es=[];
function applyCmd(m,s,c){const t=m.T[s];
  for(const [o,i] of c.subl||[])sub(m,s,o,i);
  const key=a=>a.map(x=>x??-1).sort((x,y)=>x-y).join();
  if(F[c.form]&&key(c.xi)===key(t.xi)){t.form=c.form;t.xi=[...c.xi];if(Array.isArray(c.roles))t.roles=c.roles.slice(0,11).map(x=>x|0)}
  t.ment=clamp(c.ment|0,-2,2);t.press=clamp(c.press|0,-1,1);if(c.tk)t.tk={...c.tk};if(c.sp)t.sp={...c.sp};t.mark=c.mark??null}
const mySide=()=>M?M.T.findIndex(t=>S.T[t.i].u===net.uid&&!S.T[t.i].cpu):-1;
const atGate=m=>!!mt&&m.n>0&&!m.done&&!m.gp.includes(m.n)&&(m.g===m.n||mt.stops.includes(m.n));
const resolved=n=>[0,1].every(s=>side(s).cpu||mt.cmd[n]?.[s]);
function applyGate(m){
  const n=m.n;m.gp.push(n);
  [0,1].forEach(s=>{const c=mt.cmd[n]?.[s];if(c&&!c.skip)applyCmd(m,s,c)});
}
const mkM=f=>{const t=mt.t||[fixT(T(f.h)),fixT(T(f.a))],m=newMatch(t[0],f.h,t[1],f.a,!!f.ko,mt.seed,!neut(f),mt.x);m.T.forEach((s,k)=>s.cpu=mt.cpu[k]);return m};
function buildTo(n){
  const f=S.fx[ui.mi];M=mkM(f);
  while(!M.done){if(M.pw){const q=pkQ(M),z=pkNeed(M,q);if(z.z||z.k)break;resolvePen(M,q.z,q.k);continue}if(atGate(M)){if(!resolved(M.n))break;applyGate(M);continue}if(M.n>=n)break;step(M)}
  ui.gate=null;E=null;
}
const lastGate=()=>Math.max(0,...Object.keys(mt.cmd).map(Number).filter(resolved));
function openGate(n){const gk=ui.mi+':'+n;if(ui.gt?.k!==gk)ui.gt={k:gk,t:Date.now(),s:GATE,f:0,o:0};const lv=$('#lov');if(lv)lv.hidden=true;ui.gate=n;ui.tt='k';ui.sel=null;const k=mySide();E=k>=0&&!mt.cmd[n]?.[k]?mkE(k):null;ctl();rt();liveTb();if(E){if(ui.cho)chClose();navigator.vibrate?.(80);$('#ctl').scrollIntoView({block:'nearest'})}}
function enter(){ui.lq=ui.og=null;useDev(S);ui.fz={t:S.tid,P};ui.mi=mt.i;ui.prep=false;M={T:sides(S.fx[mt.i]).map(i=>({i}))};buildTo(lastGate());E=null;ui.sel=null}
// Maç sonucunu kaydet: kart, sakatlık, yorgunluk, bahis, transfer dönemi
const own0=f=>mt?.i===S.res.length&&!!mt.odds;
function record(f,m,quiet,hold){
  S.rt??={};m.T.forEach((s,k)=>{for(const id in s.mn)if(s.mn[id]>=20){const q=S.rt[id]??=[0,0,0];q[0]=Math.round((q[0]+clamp(s.r[id]??6.4,3,10))*10)/10;q[1]++;q[2]=k?f.a:f.h}});
  const x={h:f.h,a:f.a,fin:!!f.fin,...(f.cup?{cup:1}:{}),...(own0(f)?{w:mt.odds.w}:{}),g:m.T.map(s=>s.g),pen:m.pen,goals:m.goals,mm:motm(m).id},own_=(!quiet||hold)&&mt?.i===S.res.length;
  const ln=own_?(mt.rw||[]).filter(u=>u?.k==='loan').map(u=>u.id):[];if(quiet)x.auto=1;
  if(own_&&mt.odds&&!hold){const b=settleBets(S,m,mt.b||{},mt.odds,isD(f));if(b)x.bet=b}
  const bad=afterMatch(S,f,m,ln);if(S.dev){devMatch(S,f,m,ln);S.T.forEach(t=>fixXI(S,t,false))}if(bad.length)x.bad=bad;S.res.push(x);if(own_)catchUp(S,f,mt,x);cupUp();taskUp(S);if(!quiet||(hold&&humans(f).length))x.oz=storyOf(m,s=>T(s?f.a:f.h).n);pressAsk(S,f,quiet&&!(hold&&humans(f).length),hold);maybeFinal();openWindow(S);if(!quiet&&!hold)autoBots()}
function result(){
  const mi=ui.mi,m=M,f=S.fx[mi];
  setTimeout(()=>{if(!net.code||S.res.length>mi||M!==m)return;
    mut(()=>{if(WG){if(mt?.i!==mi||!WG.go||mt.fin||mt.stops.some(n=>n<m.n&&!m.gp.includes(n)))return false;mt.fin=1;closeWeek();return}
      if(S.res.length!==mi||mt?.i!==mi||mt.stops.some(n=>n<m.n&&!m.gp.includes(n)))return false;record(f,m)})},mySide()>=0?0:5000);
}
const betAt=i=>{if(S.res[i]?.bet)return i;const j=S.res.findIndex((x,q)=>q>i&&x.bet?.wk&&S.fx[q].r===S.fx[i].r);return j<0?null:j};
function finish(){
  if(net.code){if(S.res.length<=ui.mi&&!(WG&&WG.ms.some(m=>m.i===ui.mi&&m.fin))){result();return toast('Sonuç kaydediliyor...')}ui.wh=betAt(ui.mi);rv=null;ui.mi=null;bind();M=null;vis=null;ui.gate=null;ui.tab=champion()!=null?'st':'fx';draw();scrollTo(0,0);return}
  const n=S.res.length;rv=null;record(S.fx[n],M);ui.wh=S.res[n].bet?n:null;S.live=null;M=null;mt=S.om=null;S.v='hub';ui.tab=champion()!=null?'st':'fx';ui.tac=false;save();draw();scrollTo(0,0)}
/* ---------- Çizim ve olaylar ---------- */
let whK='';
// Maç izlenirken reytingler maçın başladığı andaki gibi kalır, yoksa telefonlar farklı maç görür
const poolV=()=>{if(net.code&&ui.mi!=null&&ui.fz?.t===S.tid)P=ui.fz.P;else useDev(S)};
function draw(){
  poolV();if(!net.code)mt=S.om||null;
  const f=document.activeElement?.id;
  if(net.code){if(ui.wh==null&&ui.mi==null&&mt?.seed!=null&&S.fx[mt.i]&&(WG?!mt.fin:mt.i===S.res.length))enter();if(ui.prep&&(S.v!=='hub'||!myPrep()))ui.prep=false}
  if(!net.code&&S.v==='hub'&&autoBots())save();
  const V=vw(),wk=V==='wheel'?net.code+'/'+ui.wh:'';if(wk&&wk===whK)return;whK=wk;
  const ik=V==='iv'?ivKey():'';if(ik&&app.dataset.iv===ik){chFab();return}app.dataset.iv=ik;
  const l0=$('.list')?.scrollTop||0;
  const pk=V==='pg'?ui.pg+(net.pgk|0):'';if(pk&&app.dataset.pg===pk)return;app.dataset.pg=pk;
  app.innerHTML={pg:vPg,vote:vVote,setup:vSetup,lobby:vLobby,draft:vDraft,hub:vHub,prep:vPrep,match:vMatch,pre:vPre,wheel:vWheel,win:vWin,wv:vWv,iv:vIv,rel:vRel}[V]();if(V==='pre')preTick();if(V==='draft')lotShow();if(V==='hub'&&net.code)czShow();if(l0&&$('.list'))$('.list').scrollTop=l0;if(ui.q)filt();
  if(V==='iv')ivPlay();chFab();pkSay();if(V==='draft')pkTick();
  if(vw()==='match')startVis();if(f)document.getElementById(f)?.focus({preventScroll:true});
}
const myPrep=()=>{if(WG?(!mt||WG.ph):weekAsk())return null;const f=S.fx[cf()];if(!f)return null;const k=sides(f).findIndex(i=>mine(i)&&!T(i).cpu);return k<0||isReady(k)?null:{k,i:sides(f)[k]}};
const cur=()=>{if(net.code)return E;return S.v==='match'?Es[ui.side]:ui.pe?.[ui.side]};
const redo=()=>{save();if(vw()==='match'){rt();ctl()}else draw()};
function tap(sel){
  const t=cur(),live=vw()==='match',isB=x=>typeof x==='string';
  if(ui.sel==null||ui.sel===sel){ui.sel=ui.sel===sel?null:sel;return redo()}
  if(!t){ui.sel=null;return}
  const a=ui.sel,b=sel;ui.sel=null;
  if(isB(a)&&isB(b)){if(!live&&t){const x=t.bench.indexOf(+a.slice(1)),y=t.bench.indexOf(+b.slice(1));[t.bench[x],t.bench[y]]=[t.bench[y],t.bench[x]]}else ui.sel=b;return redo()}
  if(!isB(a)&&!isB(b)){[t.xi[a],t.xi[b]]=[t.xi[b],t.xi[a]];for(const k of [a,b])if(t.roles&&t.xi[k]!=null)t.roles[k]=bestRole(P[t.xi[k]],F[t.form][k][0]);return redo()}
  const id=+(isB(a)?a:b).slice(1),k=isB(a)?b:a,out=t.xi[k];
  if(live){if(out==null)toast('Atılan oyuncunun yerine değişiklik olmaz');else{const pv=t.subl.find(x=>x[1]===out);
    if(t.late===id&&M.p<2)toast(P[id].s+' ancak ikinci yarıda girebilir');
    else if(!pv&&t.subs>=MAXSUB)toast('Değişiklik hakkın kalmadı');
    else{t.xi[k]=id;t.bench=t.bench.filter(x=>x!==id);t.cond[id]=t.c0?.[id]??100;if(pv){pv[1]=id;t.bench.push(out)}else{t.subl.push([out,id]);t.subs++}}}}
  else if(!okP(S,id))toast(P[id].s+' '+whyP(S,id));else{t.xi[k]=id;const q=t.bench.indexOf(id);out==null?t.bench.splice(q,1):t.bench[q]=out}
  if(t.roles&&t.xi[k]!=null)t.roles[k]=bestRole(P[t.xi[k]],F[t.form][k][0]);
  redo();
}
/* ---------- Oda bağlantısı ---------- */
const RK='efsane-karma-oda',NK='efsane-karma-ad',tab=Math.random().toString(36).slice(2),wait=t=>new Promise(r=>setTimeout(r,t));
const body=()=>({...D,ver:Math.max(VER,D.ver||0),S:{...S,hist:[],live:null},mt:WG?null:mt,wk:WG});
// Ortak değişiklik: kısa kilit al, son hali oku, uygula, yaz
function mut(fn){
  {const f=fn;fn=()=>{delete D.co;return f()}}
  const code=net.code;net.n++;document.body.classList.add('busy');
  return net.chain=net.chain.then(async()=>{if(!code||net.code!==code)return;
    const ref=net.db.doc('rooms/'+code);let got=false;
    if(ref.mutate){const before=[S,mt,D,WG],keep=()=>{if(ui.mi!=null&&mt?.i!==ui.mi)mt=before[1]};let gone=false; // keep: izlenen maçın kaydı yazma sürerken boş kalmasın

      try{await ref.mutate(cur=>{gone=!cur;if(gone||net.code!==code)return null;D=clone(cur);S=D.S;useDev(S);bind();if(fn()===false){keep();poolV();return null}weekUp();D={...body(),rev:(D.rev||0)+1,t:Date.now()};const n=clone(D);keep();poolV();return n})}catch(e){[S,mt,D,WG]=before;poolV();throw e}
      if(net.code!==code)return;if(gone)return exit('Oda kapatılmış.');ingest(D,true);return}
    for(let i=0;i<14&&!got;i++){const r=await ref.acquire({holder:net.uid+tab,ttlMs:6000});got=r.acquired;if(!got)await wait(350+Math.random()*350)}
    if(!got)throw{code:'busy'};
    const s=await ref.get();if(!s.exists){exit('Oda kapatılmış.');return}
    if(net.code!==code)return;const before=[S,mt,D,WG];
    const raw=clone(s.data());D=clone(raw);S=D.S;useDev(S);bind();let ok;
    try{ok=fn();if(ok!==false)weekUp()}catch(e){[S,mt,D,WG]=before;poolV();throw e}poolV();
    if(ok!==false){D={...body(),rev:(D.rev||0)+1,t:Date.now()};const next=clone(D);if(ui.mi!=null&&mt?.i!==ui.mi)mt=before[1];try{await ref.set(next)}catch(e){net.rev=-1;throw e}tell(raw,next)}
    ref.acquire({holder:net.uid+tab,ttlMs:1000}).catch(()=>{});
    ingest(D,true);
  }).catch(async e=>{console.error(e);toast(/permission|invalid_argument/.test(e?.code)?WEB?'Bu işlem kabul edilmedi, sayfayı yenileyip tekrar dene.':'Yazma yetkin yok. Oyunun sahibi sana Editor yetkisi vermeli.':'Bağlantı sorunu, tekrar dene.');
    try{const s=await net.db.doc('rooms/'+code).get();if(s.exists&&net.code===code)ingest(s.data(),true)}catch(_){}}).finally(()=>{if(!--net.n)document.body.classList.remove('busy')});
}
/* Anlık iletim: yazan telefon değişikliği odadakilere doğrudan yollar, kayıt sistemi yedek yoldur */
const BADK=['__proto__','constructor','prototype'],isO=x=>x&&typeof x==='object';
function diff(a,b,p=[],o=[]){
  if(a===b)return o;
  if(isO(a)&&isO(b)&&Array.isArray(a)===Array.isArray(b)){
    if(Array.isArray(a)){for(let i=0;i<b.length;i++)i<a.length?diff(a[i],b[i],[...p,i],o):o.push([[...p,i],b[i]]);if(a.length>b.length)o.push([p,b.length,1])}
    else{for(const k in b)k in a?diff(a[k],b[k],[...p,k],o):o.push([[...p,k],b[k]]);for(const k in a)if(!(k in b))o.push([[...p,k]])}
  }else o.push([p,b]);return o}
function patch(d,ps){const o=clone(d);for(const [p,v,len] of ps){if(!Array.isArray(p)||p.some(k=>BADK.includes(k)))throw 1;
  if(len){let x=o;for(const k of p)x=x[k];x.length=v;continue}
  let x=o;for(const k of p.slice(0,-1))x=x[k];const k=p[p.length-1];v===undefined?delete x[k]:x[k]=v}return o}
function tell(a,b){
  if(!net.ch||WEB)return;const m={c:net.code,r:b.rev,b:a.rev||0,p:diff(a,b)};
  if(new TextEncoder().encode(JSON.stringify(m)).length>3900)delete m.p;net.ch.emit('s',m).catch(()=>{});
}
function hear(m){const x=m?.data;if(x&&x.e!=null){if(!m.sameTab&&x.c===net.code&&x.mi===ui.mi&&ui.mi!=null&&Number.isInteger(x.e))x.e<EMO.length?emoFly(x.e,x.w):chatAdd(x.e-EMO.length,x.w);return}if(m.sameTab||!x||x.c!==net.code||!(x.r>net.rev))return;
  if(x.p&&x.b===net.rev&&net.raw&&!net.n)try{const d=patch(net.raw,x.p);if(d.rev===x.r&&d.S&&d.S.mg)return ingest(d)}catch(e){}
  pull()}
// Son hali sunucudan iste
let pulling=0;
async function pull(){const c=net.code;if(!c||pulling)return;pulling=1;try{const s=await net.db.doc('rooms/'+c).get();if(s.exists&&net.code===c&&!net.n)ingest(s.data())}catch(e){}pulling=0}
const live=()=>!!(net.ch&&net.room?.connected());
(function beat(){setTimeout(()=>{if(!document.hidden){if(net.code)pull();else if(net.unL&&S.v==='setup'&&ui.mode==='on')net.db.collection('rooms').orderBy('t','desc').limit(10).get().then(q=>{if(!net.code)gotRooms(q)}).catch(()=>{})}beat()},WEB?60000:net.code&&live()?7000:net.code?2500:4000)})();
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&net.code)pull()});
async function joinCh(code){leaveCh();if(!net.room)return;let ch;try{ch=await net.room.join(code)}catch(e){ch=net.room}
  if(net.code!==code){if(ch!==net.room)ch.leave().catch(()=>{});return}
  net.ch=ch;net.offs=[ch.on('s',hear,()=>{net.ch=null}),ch.onPeers(()=>{const e=$('#peer');if(e)e.textContent=peerTxt()},()=>{})];pull()}
function leaveCh(){(net.offs||[]).forEach(f=>f());net.offs=[];if(net.ch&&net.ch!==net.room)net.ch.leave().catch(()=>{});net.ch=null}
const peerTxt=()=>live()?`Anlık bağlantı açık, ${net.ch.peers().length} telefon bağlı.`:WEB?'Bağlantı kuruluyor...':'Anlık bağlantı kurulamadı, ekranlar 2-3 saniyede bir yenileniyor.';
// Aynı maçı izleyen telefonları aynı dakikada tut
const myPace=()=>{if(live()&&M&&ui.mi!=null)net.ch.presence({c:net.code,mi:ui.mi,s:mt?.seed??0,n:M.n}).catch(()=>{})};
const lead=()=>{let n=0;if(live())for(const p of net.ch.peers()){const q=p.presence;if(!p.sameTab&&q&&q.c===net.code&&q.mi===ui.mi&&q.s===mt?.seed&&Number.isFinite(q.n))n=Math.max(n,q.n)}return n};
let jumped=-1;
function pace(){if(ui.gate!=null||M.done)return 1;const d=lead()-M.n;
  if(d>14&&jumped!==M.n){buildTo(Math.min(lead(),M.n+200)-1);jumped=M.n;setTimeout(draw,0);return 1}
  return d>6?2.2:d>2?1.6:d>0?1.2:1}
let wasMine=false;
function ingest(d,force){
  const r0=net.raw;ingest_(d,force);if(!net.code)return;arcUp();if(r0&&net.raw&&net.raw!==r0){notes(r0,net.raw);wsLost(r0,net.raw)}}
function ingest_(d,force){
  if(!net.code||(!force&&(d.rev||0)<=net.rev))return;const r1=net.rev,raw1=net.raw;net.rev=d.rev||0;const old=mt,oldG=net.raw?.wk,n0=net.rl;net.raw=clone(d);D=clone(d);S=D.S;if((d.ver||0)>VER&&!ui.old){ui.old=1;ask('Oyun güncellendi','Odadakiler yeni sürümü kullanıyor. Aynı maçı görmek için sayfayı yenile.','Yenile',()=>location.reload())}poolV();bind();net.rl=S.res.length;
  if(d.co&&raw1&&d.rev===r1+1){if(ui.mi!=null&&mt?.i!==ui.mi)mt=old;chNew(raw1);return}setTimeout(()=>{if(net.raw===D||net.code)chNew(raw1)},0);
  if(oldG&&!WG&&ui.mi!=null&&M&&!vis?.end&&S.res.length>ui.mi&&!(old&&simFull(old,false))){ui.wh=betAt(ui.mi);ui.mi=null;M=vis=null;bind();toast('Oda kurucusu maçı sonuçlandırdı');draw();return}
  if(ui.mi==null&&n0!=null&&oldG&&!WG&&S.res.length>n0)ui.wh=betAt(n0);
  if(ui.mi!=null&&M){
    if(!mt||mt.i!==ui.mi||S.res.length>ui.mi){if(!vis?.end&&(S.res.length<ui.mi||(!mt&&S.res.length<=ui.mi))){ui.mi=null;M=null;draw()}else if(mt?.i!==ui.mi)mt=old;return}
    const miss=mt.stops.filter(n=>n<M.n&&!M.gp.includes(n)),lg=lastGate();
    if(ui.gate==null&&M.pw)return;
    if(miss.length){buildTo(Math.min(...miss));toast('Taktik molası istendi, oyun o ana döndü');draw();return}
    if(lg>M.n+10){buildTo(lg);draw();return}
    if(ui.gate!=null&&!resolved(ui.gate)&&E){if(mt.cmd[ui.gate]?.[mySide()]){E=null;rt()}ctl();return}
    ctl();if(ui.gate!=null)rt();return}
  const now=S.v==='draft'&&mine(turnOf(S.turn).i);if(now&&!wasMine){toast('Sıra sende!');note('Sıra sende!','Kadro seçiminde sıra sana geldi.','tur');ui.look=ui.slot=null}wasMine=now;
  draw();
}
function exit(msg){ui.cho=0;chB.hidden=true;chF.hidden=true;net.raw=null;net.arcK='';WG=rv=null;net.rl=null;leaveCh();net.un?.();net.un=null;net.code=null;net.rev=-1;mt=E=M=vis=D=null;Object.assign(ui,{mi:null,prep:false,gate:null,look:null,slot:null,mode:'on',tab:'fx',wh:null,use:null,w:{}});modal();put(RK,null);S=fresh();if(msg)toast(msg);listRooms();draw();scrollTo(0,0)}
function open(code){
  net.unL?.();net.unL=null;net.un?.();net.code=code;net.rev=-1;ui.cz=null;put(RK,code);let first=true;joinCh(code);
  const t=setTimeout(()=>{if(first&&net.code===code)exit('Odaya ulaşılamadı.')},12000);
  net.un=net.db.doc('rooms/'+code).onSnapshot(s=>{if(net.code!==code)return;if(!s.exists){if(!s.metadata?.fromCache){clearTimeout(t);first=false;exit('Oda kapatılmış.')}return}
    const f=first;first=false;clearTimeout(t);ingest(s.data(),f)},()=>{clearTimeout(t);if(net.code===code){toast('Bağlantı koptu. Sayfayı yenileyip geri dönebilirsin.')}});
}
let roomKey='';
function gotRooms(q){net.rooms=q.docs.map(x=>({id:x.id,d:x.data()})).filter(x=>x.d?.S?.mg&&Date.now()-x.d.t<3*864e5);
  const k=net.rooms.map(x=>x.id+x.d.rev).join()||'-';if(!net.code&&S.v==='setup'&&ui.mode==='on'&&k!==roomKey)draw();roomKey=k}
function listRooms(){roomKey='';if(!net.db||net.unL)return;net.unL=net.db.collection('rooms').orderBy('t','desc').limit(10).onSnapshot(gotRooms,()=>{net.unL=null;net.rooms=[];if(!net.code&&S.v==='setup')draw()})}
async function connect(){
  const use=window.claude?.use;const fin=()=>{if(!net.code&&S.v==='setup'&&ui.mode==='on')draw()};
  if(!use){net.st='no';return fin()}
  try{const [db,user]=await Promise.race([Promise.all([use('db'),use('user')]),wait(20000).then(()=>{throw 1})]);net.db=db;net.uid=user&&await user.id();net.write=user?await user.can('data.write').catch(()=>null):null}catch(e){}
  if(WEB&&net.db)try{net.acc=await use('acc');net.arc=await use('arc');if(net.acc?.name&&!ui.nick)ui.nick=net.acc.name.slice(0,14)}catch(e){}
  net.st=net.db&&net.uid?'ok':'no';use('room').then(x=>{net.room=x;if(net.code)joinCh(net.code)}).catch(()=>{});if(net.st==='ok'){const q=WEB&&new URLSearchParams(location.search).get('oda'),inv=/^[a-z0-9]{4,8}$/.test(q||'')?q:null,c=inv||get(RK),hs=inv&&/^#s=(.+)$/.exec(location.hash);if(hs)try{put(PWK,JSON.stringify({c:inv,p:decodeURIComponent(hs[1])}))}catch(e){}if(inv)history.replaceState(null,'',location.pathname);if(c&&(inv||S.v==='setup')){if(inv){S=fresh();ui.mode='on'}return enterRoom(c,false)}listRooms()}fin();
}
// Oda şifresi: odada yalnızca özeti durur. Davet bağlantısı şifreyi taşır, bağlantıyı alan yeniden yazmaz
const PWK='efsane-karma-sifre',myPw=c=>{try{const o=JSON.parse(get(PWK));return o?.c===c?o.p:''}catch(e){return''}};
const pwHash=async(c,p)=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode('ek:'+c+':'+p)))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,40);
const pwOk=async(c,d)=>!d.pw||(d.S.T.length?d.S.T:d.S.mg).some(m=>m.u===net.uid)||(!!myPw(c)&&await pwHash(c,myPw(c))===d.pw);
const pwAsk=(c,s)=>{const bad=!!myPw(c);ui.pwc=c;ui.pws=s;modal(`<h3>Bu oda şifreli</h3>${bad?'<p style="color:var(--red)"><b>Şifre yanlış, tekrar dene.</b></p>':''}<label for="pwI">Oda şifresi</label><input class="in" id="pwI" maxlength="20" autocomplete="off"><button class="btn red" data-a="pwGo">Odaya gir</button><button class="btn lt" data-a="mx">Vazgeç</button>`);$('#pwI')?.focus()};
async function enterRoom(c,s){let d=null;try{const x=await net.db.doc('rooms/'+c).get();d=x.exists?x.data():null}catch(e){toast('Bağlantı sorunu, tekrar dene.')}
  if(!d||!(await pwOk(c,d))){if(!net.unL)listRooms();draw();if(d)pwAsk(c,s);else{put(RK,null);toast('Oda bulunamadı')}return}open(c);if(s&&d.S.v==='lobby'&&ui.nick.trim()&&!d.S.mg.some(m=>m.u===net.uid))act.sit()}
const nickOk=()=>{const n=ui.nick.trim();if(!n){toast('Önce adını yaz');$('#nick')?.focus()}return n};
const seat=n=>{const u=S.mg.map(m=>m.k);S.mg.push({n,k:KIT.findIndex((_,i)=>!u.includes(i)),cpu:0,u:net.uid});fixLegs()};
const mkT=()=>{S.opt={};delete S.dev;S.fd=[];S.T=S.mg.map((m,i)=>({n:m.n.trim()||'Menajer '+(i+1),k:m.k,cpu:m.cpu,u:m.u??null,coach:null,form:'4-3-3',xi:Array(11).fill(null),bench:[],ment:0,press:0}));S.turn=0;S.lp=[];S.tq=null;delete S.out;S.sn=1;S.past=[];S.hist=[];S.fx=[];S.res=[];S.pl={};S.ord=shuf(S.T.map((_,i)=>i));S.lk=Math.random()*1e9|0;S.v='draft'};
const pickN=id=>{const k=S.turn,sl=ui.slot;mut(()=>{const {r,i}=turnOf(S.turn);if(S.v!=='draft'||S.turn!==k||T(i).u!==net.uid)return false;if(r===0?S.T.some(t=>t.coach===id):taken().has(id)){toast('Az önce kapıldı, başka seç');return false}const no=r&&whyNot(T(i),P[id],P.filter(p=>!taken().has(p.id)));if(no){toast(no);return false}doPick(id,sl);advance();ui.slot=ui.open=ui.look=ui.mv=null;ui.q='';ui.lim=60})};
const setCat=v=>{if(CATS[v]){S.cat=v;if(!isCur(v))S.fan=0}};
// Fantezi yalnızca güncel havuzlarda: başka havuz seçiliyse günceline geçilir
const setFan=v=>{S.fan=+v;if(S.fan&&!isCur(S.cat)){const c=(S.cat||'w')+'c';S.cat=CATS[c]?c:'tc'}};
const lobby=fn=>mut(()=>S.v!=='lobby'?false:fn());
const chkReady=()=>{if(WG){if(!WG.ph&&WG.ms.every(m=>sides(S.fx[m.i]).every((i,k)=>T(i).cpu||m.ready[k])))setupWeek();return}const f=S.fx[S.res.length];if(!mt.ph&&sides(f).every((i,k)=>T(i).cpu||mt.ready[k]))setupPre()};
// Ödül seçimi tamam mı
const useOk=e=>{const u=ui.use;if(!u)return null;if(u.k==='loan'&&u.id==null){toast('Ödünç alınacak oyuncuyu seç');return false}if(u.k==='boost'&&!e.xi.includes(u.id)){toast('Güçlenecek oyuncu ilk 11\'de olmalı');return false}return{...u}};
// Hazırlıktaki kadroyu takıma ve maça işle, ödünç oyuncuyu takım kaydından ayır
function commit(i,k,e,u){const t=T(i);(mt.sq??={})[k]=snapT(S,e);if(u)(mt.rw??={})[k]=u;const q=clone(e);if(u?.k==='loan'){const j=q.xi.indexOf(u.id);if(j>=0)q.xi[j]=null;q.bench=q.bench.filter(x=>x!==u.id);fixXI(S,q,false)}for(const z of['form','xi','bench','ment','press','tk','roles','sp','mark'])t[z]=q[z]}
const mtNew=()=>{if(WG)return;if(!mt||mt.i!==S.res.length)mt={i:S.res.length,ready:{},stops:[],cmd:{},used:[0,0],spd:1}};
const NET={
  kit:i=>lobby(()=>{const m=S.mg[i],u=S.mg.map(x=>x.k);if(!m)return false;do m.k=(m.k+1)%KIT.length;while(u.includes(m.k))}),
  del:i=>{const n=S.mg[i].n;lobby(()=>{if(S.mg[i]?.n!==n)return false;S.mg.splice(i,1);dropDb(i);fixLegs()})},
  add:()=>lobby(()=>{if(S.mg.length>7)return false;const u=S.mg.map(m=>m.k);S.mg.push({n:cpuN(),k:KIT.findIndex((_,i)=>!u.includes(i)),cpu:1,u:null});fixLegs()}),
  legs:(_,v)=>lobby(()=>{S.legs=+v}),fin:(_,v)=>lobby(()=>{S.fin=+v}),cupOn:(_,v)=>lobby(()=>{S.cupOn=+v}),dbAdd:()=>{lobby(()=>{const L=dbL();if(L.length>=S.mg.length>>1)return false;S.db=[...L,[null,null]]})},dbDel:i=>{lobby(()=>{S.db=dbL().filter((_,r)=>r!==i)})},fan:(_,v)=>lobby(()=>setFan(v)),sim:(_,v)=>lobby(()=>{S.sim=+v}),cat:(_,v)=>lobby(()=>setCat(v)),
  coach:pickN,pick:pickN,
  ptS:v=>mut(()=>{if(S.v!=='draft'||!host())return false;S.pt=v?90:0;S.px=(S.px|0)+1}),ptR:()=>mut(()=>{if(S.v!=='draft'||!host())return false;S.px=(S.px|0)+1}),
  auto:()=>{const k=S.turn;mut(()=>{if(S.turn!==k||S.v!=='draft')return false;autoTurn();advance()})},
  again:()=>ask('Yeni turnuva başlasın mı?','Tüm sonuçlar, puan durumu, yorgunluk, ödül ve cezalar silinir. Kadrolar aynı kalır.','Evet, sıfırla',()=>mut(()=>{makeFixtures();mt=WG=null;autoBots()})),
  prep:()=>{const p=myPrep();if(!p)return draw();E=fixT(clone(T(p.i)));fixXI(S,E,false);ui.use=null;ui.sk=0;ui.prep=true;ui.sel=null;draw();scrollTo(0,0)},
  hub:()=>{ui.prep=false;E=null;draw()}
};
// Üstte açılan pencere ve onay
let mdFn=null;const md=$('#md'),modal=h=>{md.hidden=!h;md.innerHTML=h?`<div class="pan" role="dialog" aria-modal="true">${h}</div>`:'';if(h)md.querySelector('button')?.focus({preventScroll:true})};
const ask=(t,p,y,fn)=>{mdFn=fn;modal(`<h3>${t}</h3><p>${p}</p><button class="btn lt" data-a="mx">Vazgeç</button><button class="btn red" data-a="my">${y}</button>`)};
const lotShow=()=>{if(!S.ord||ui.lot===S.lk||S.turn>=S.T.length*2)return;if(md.dataset.l!==''+S.lk||md.hidden){md.dataset.l=S.lk;modal(`<h2>${S.tq?S.sn+'. sezon seçimi':'Kura çekildi'}</h2><p>${S.tq?'Geçen sezonun sonuncusu ilk seçer:':'Kadro seçim sırası:'}</p><ol class="lot">${S.ord.map((i,k)=>`<li style="animation-delay:${.5+k*.55}s">${dot(i)}<b>${nmT(i)}</b></li>`).join('')}</ol><p class="mut">Her turda sıra tersine döner.</p>${net.code?`<p><b>${S.pt?'Her seçim için 90 saniyen var.':'Seçimlerde süre yok, herkes beklenir.'}</b>${S.pt?' Süre dolarsa istek listenin en üstündeki oyuncu alınır, liste boşsa bilgisayar seçer.':''}</p>`:''}<button class="btn red" data-a="lotOk">Seçime geç</button>`)}};
const dropLoan=(e,id)=>{if(!e)return;const j=e.xi.indexOf(id);if(j>=0)e.xi[j]=null;e.bench=e.bench.filter(x=>x!==id);fixXI(S,e,false)};
// Tek telefonda maç önünden maça geç
function begin(){const f=S.fx[S.res.length];M=S.live=mkM(f);S.v='match';S.om=mt;Object.assign(ui,{run:true,tac:false,tacQ:0,gt:null,lq:null,side:humans(f)[0]||0,sel:null,pk:null});save();draw();scrollTo(0,0)}
// Yıldız hemen görünür, kayıt arkadan gider
function wsDo(f){if(S.v!=='draft')return;const i=vI(turnOf(S.turn).i);if(!mine(i))return;T(i).ws=f(T(i).ws||[]);filt();{const e=$('.wn');if(e)e.textContent=wsOf(T(i)).length}if(net.code){const w=T(i).ws;mut(()=>{if(S.v!=='draft'||!mine(i))return false;T(i).ws=w})}else save()}
const wsMv=(id,d)=>wsDo(w=>{const k=taken(),A=w.filter(x=>!k.has(x)),n=A.indexOf(id),m=n+d;if(n<0||m<0||m>=A.length)return w;[A[n],A[m]]=[A[m],A[n]];return[...A,...w.filter(x=>k.has(x))]});
const act={
  how:()=>{ui.hw=0;put('ek-rehber',1);hwDraw()},hwG:n=>{ui.hw=n;hwDraw()},
  snGo:()=>ask(((S.sn||1)+1)+'. sezon başlasın mı?',`Herkes ${relTx()} bırakır, sonra boşalan yerler için oyuncu seçilir.`,'Evet, başlat',()=>{const dv=ui.sng??1;if(net.code)mut(()=>host()?snStart(dv):false);else{snStart(dv);redo();scrollTo(0,0)}}),
  sng:(_,v)=>{ui.sng=+v;draw()},
  relT:id=>{const L=ui.rl.L;ui.rl.L=L.includes(id)?L.filter(x=>x!==id):[...L,id];draw()},
  relOk:()=>{const i=relMe(),L=[...ui.rl.L];if(i<0)return;const go=()=>{if(S.v!=='rel'||!mine(i)||T(i).rl||!relOk(S,T(i),L))return false;T(i).rl=L;relGo()};if(net.code)mut(go);else{go();redo()}scrollTo(0,0)},
  relAll:()=>ask('Beklemeden geçilsin mi?','Seçmeyenlerin bırakacağı oyuncuları bilgisayar seçer.','Evet, geç',relAll),
  trO:()=>{ui.trO=ui.trO?0:1;draw()},
  trn:id=>{const i=prepI();if(i<0)return;const m=cf(),go=()=>{if((net.code&&!myPrep())||cf()!==m||!train(S,T(i),id,m))return false};if(net.code)mut(go);else{go();redo()}},
  rpU:()=>{const r=ui.rpr,t=cur();if(!r||!t)return;setPlan(t,r.k);t.tk.focus=r.z;t.tk.tackle=r.tc;if(r.mk!=null)t.mark=r.mk;ui.tt='p';toast('Öneri taktiğine işlendi');redo()},
  info2:id=>pCard(id,T(ui.side%S.T.length)),
  skT:()=>{ui.sk=ui.sk?0:1;redo()},
  sb:k=>{const m=bid(),my=me();mut(()=>{const H=BH();if(!inPre(m)||!['ask','bet'].includes(H.ph)||!H.el.includes(my)||(T(my).sbn|0)>=LIMC)return false;const r=WG?WG.ms[WG.as[my]]:mt;if(!r||r.sb?.[my]!=null)return false;(r.sb??={})[my]=k;T(my).sbn=(T(my).sbn|0)+1})},
  bs:(a,v)=>{const i=+v,fn=()=>{if(!mine(i)||T(i).bs==null||!ivWait(S).includes(i))return false;pressAns(S,i,a)};if(net.code)mut(fn);else{fn();redo()}},
  bsNo:i=>{const fn=()=>mine(i)&&pressSkip(S,i)?undefined:false;if(net.code)mut(fn);else{fn();redo()}},ivE:()=>ivEnd(),ivN:()=>{const n=(ui.iw?.n||0)+1;if(n>=ivQ().length)return ivEnd();ui.iw={n};draw()},
  gzt:()=>paperImg(),
  txG:(_,v)=>{ui.txg=+v;chDraw()},chO:()=>{ui.cho?chClose():chOpen()},chX:()=>{ui.chx=ui.chx?0:1;chDraw()},
  chS:()=>{const e=$('#chm'),t=e?.value.trim();if(!t)return;const n=Date.now();if(n-emoT<700)return;emoT=n;e.value='';fly(t,me());chSend(t);e.focus()},
  tx:i=>{const n=Date.now();if(n-emoT<900||me()<0)return;emoT=n;const m=vw()==='match'&&live(),t=txOf(i);{const u=txU();u[i]=(u[i]||0)+1;put('ek-mesaj',JSON.stringify(u))}fly(t,me());if(m)net.ch.emit('s',{c:net.code,e:EMO.length+i,mi:ui.mi,w:me()}).catch(()=>{});chSend(t,m)},
  why:id=>{ui.open=id;draw()},wsO:(_,v)=>{ui.wo=+v;ui.open=null;ui.lim=60;draw()},wsDn:id=>wsMv(id,1),wsA:()=>{const i=vI(turnOf(S.turn).i);if(S.v!=='draft'||!mine(i))return;const v=T(i).wa?0:1;T(i).wa=v;filt();if(net.code)mut(()=>{if(S.v!=='draft'||!mine(i))return false;T(i).wa=v});else save()},ws:id=>wsDo(w=>w.includes(id)?w.filter(x=>x!==id):[...w,id].slice(-30)),wsUp:id=>wsMv(id,-1),
  signM:i=>{const t=T(i);picker('Serbest oyuncu al',freeP(S).map(p=>p.id),t,id=>act.signOk(i,id),`Sakatlanan oyuncunun yerine kadrona eklenir.${t.au!=null?` Bütçende ${t.au} altın var.`:''}`,null,t.au!=null?x=>price(P[x])>t.au?`Fiyatı ${price(P[x])} altın, sende ${t.au} altın var.`:full(t,P[x])?fullTx(P[x]):'':null)},
  pkG:(_,v)=>{pkF.g=v;pkF.lim=60;pkDraw()},pkS:id=>{const f=pkF?.fn;modal();f?.(id)},info:id=>pCard(id,T(net.code&&S.v==='draft'&&me()>=0?me():0)),
  pkO:(_,k)=>{const w=S.win;if(!w)return;let who=winWho();if(net.code&&w.st===0&&me()>=0&&!w.done[me()])who=me();const t=T(who),o=w.of,ot=o?T(who===o.a?o.b:o.a):w.st?T(ui.w.b):null,out=k==='g',ids=out?squad(t):ot?squad(ot):freeP(S).map(p=>p.id);
    picker(out?'Vereceğin oyuncu':ot?'İstediğin oyuncu':'Boştaki oyuncular',ids,out?null:t,id=>{ui.w[k]=id;if(k==='g'&&w.st===0&&ui.w.w!=null&&poor(t,id,ui.w.w))ui.w.w=null;draw()},!out&&!ot?(t.au!=null?`Bütçende ${t.au} altın var.${ui.w.g!=null?` ${P[ui.w.g].s} gidince ${t.au+price(P[ui.w.g])} altına kadar alabilirsin.`:''} `:'')+'Yeşil yazanlar takımınla ortak ülke ve kulüpler.':'',!out&&ui.w.g!=null?P[ui.w.g].g:null,!out&&ui.w.g!=null?x=>badSwap(t,ui.w.g,x)||noSwap(t,ui.w.g,x):null)},
  signOk:(i,id)=>{const e=net.code?E:ui.pe?.[ui.side];both(()=>{const t=T(i);if(!t?.tok||!freeP(S).some(p=>p.id===id)){toast('Bu oyuncu artık boşta değil');return false}if(t.au!=null){if(price(P[id])>t.au||full(t,P[id])){toast('Bu oyuncuya bütçen yetmiyor');return false}t.au-=price(P[id])}t.tok--;t.bench.push(id);if(e&&!squad(e).includes(id))e.bench.push(id)})},
  use:(_,v)=>{const e=cur(),o=ui.use;if(o?.k==='loan'&&o.id!=null)dropLoan(e,o.id);ui.use=o?.k===v?null:{k:v,...(v==='boost'?{id:topP(e)}:{})};redo()},
  join1:i=>{const m=bid();ui.bet={};both(()=>{if(!inPre(m,'ask'))return false;BH().b[i]=1;if(net.code||BH().el.every(j=>BH().b[j]!=null))preStep()})},
  join0:i=>{const m=bid();both(()=>{if(!inPre(m,'ask'))return false;BH().b[i]=0;if(net.code||BH().el.every(j=>BH().b[j]!=null))preStep()})},
  lock:i=>{const m=bid(),q=cleanPick(ui.bet,oddsOf(i));if(!net.code)ui.bet={};both(()=>{if(!inPre(m,'bet')||BH().b[i]!==1)return false;BH().b[i]=q;preStep()})},
  goNow:()=>{const m=bid(),go=()=>both(()=>{if(!inPre(m)||BH().ph==='cut')return false;BH().ph==='look'?goMatch():toLook()});BH().ph==='look'?go():ask('Beklemeden başlasın mı?','Bahsini kilitlemeyenler için ihtimali yüksek olanlar seçilir, cevap vermeyenler bahse katılmaz.','Evet, başlat',go)},
  cutP:(i,v)=>{const m=bid(),[q,k]=v.split('-').map(Number);both(()=>{if(!inPre(m,'cut'))return false;const r=preMs().find(x=>x.i===q);if(!r||!cutLeft(r).includes(k)||!mine(sides(S.fx[q])[1-k])||r.t[k].xi.indexOf(i)<1||P[i].g==='K')return false;r.cut[k]=i;cutStep()})},
  ps:(_,v)=>{ui.ps=+v;draw()},whOk:()=>{ui.wh=null;draw();scrollTo(0,0)},seeWh:i=>{ui.wh=i;draw();scrollTo(0,0)},
  pz:(i,v)=>{if(!M?.pw)return;ui.pk&&(ui.pk.sent=1);const e=$('#pick');if(net.code){if(e)e.hidden=true}else ui.pk=null;setPk(M.n,{[v]:i})},
  wb:(_,v)=>{ui.w={b:+v,g:ui.w.g};draw()},wC:()=>{const o=S.win?.of;ui.w=ui.w.c||!o?{}:{c:1,g:o.to===o.a?o.g:o.w,w:o.to===o.a?o.w:o.g};draw()},
  wFree:i=>{const {g,w}=ui.w;if(g==null||w==null)return toast('İki oyuncuyu da seç');const b=badSwap(T(i),g,w)||noSwap(T(i),g,w);if(b)return toast(b);wdo(()=>{if(S.win.st!==0||S.win.done[i])return false;if(!freeSwap(S,i,g,w)){toast('Bu oyuncu az önce alındı');return false}if(!S.opt?.fan)S.win.done[i]=1})},
  wPass:i=>wdo(()=>{const w=S.win;if(w.st===0){if(w.done[i])return false;w.done[i]=1}else{if(w.of||w.ord[w.at]!==i)return false;passWin(S)}}),
  wSkip:i=>wdo(()=>{const w=S.win;if(winWho()!==i&&w.st)return false;if(w.st===0)w.done[i]=1;else if(w.of)answer(S,false);else passWin(S)}),
  wOff:()=>{const {b,g,w}=ui.w,a=winWho();if(g==null||w==null)return toast('İki oyuncuyu da seç');const e=(swLeft(S,b)<1?T(b).n+' bu hafta 3 değişiklik hakkını da kullandı':'')||badSwap(T(a),g,w)||badSwap(T(b),w,g)||(noSwap(T(a),g,w)||(noSwap(T(b),w,g)?`Karşı takım için olmaz: ${noSwap(T(b),w,g)}`:''));if(e)return toast(e);wdo(()=>{if(S.win.of||winWho()!==a||!offer(S,a,b,g,w)){toast('Teklif yapılamadı');return false}})},
  wYes:()=>{const o=JSON.stringify(S.win.of);wdo(()=>JSON.stringify(S.win.of)!==o?false:answer(S,true))},
  wNo:()=>{const o=JSON.stringify(S.win.of);wdo(()=>JSON.stringify(S.win.of)!==o?false:answer(S,false))},
  wCnt:()=>{const {g,w}=ui.w,o=S.win.of,q=o.to;if(g==null||w==null)return toast('İki oyuncuyu da seç');wdo(()=>{if(S.win.of?.to!==q)return false;if(!(q===o.a?counter(S,g,w):counter(S,w,g))){toast(S.opt?.fan?'Bu teklif yapılamaz, bütçe ya da kaleci kuralına uymuyor':'Bu teklif yapılamaz, takımda kaleci kalmalı');return false}})},
  mx:()=>{pkF=null;modal()},my:()=>{const f=mdFn;modal();f?.()},lotOk:()=>{ui.lot=S.lk;modal()},
  pg:(_,v)=>{ui.pg=v||null;ui.err='';draw();scrollTo(0,0);if(v)loadMine()},
  accGo:async(_,v)=>{const n=$('#acN').value.trim(),p=$('#acP').value,say=t=>{const e=$('#acE');if(e)e.textContent=t};if(net.acc.slug(n).length<3)return say('Kullanıcı adı en az 3 harf olsun.');if(p.length<6)return say('Şifre en az 6 karakter olsun.');
    if(ui.wait)return;ui.wait=1;say('Bekle...');try{await net.acc[v](n,p);put(NK,n.slice(0,14));location.reload()}catch(e){const c=e?.code||'';console.warn(c);say(/already-in-use/.test(c)?'Bu kullanıcı adı alınmış. Senin hesabınsa giriş yap.':/invalid|wrong|not-found/.test(c)?'Kullanıcı adı ya da şifre yanlış.':/too-many/.test(c)?'Çok fazla deneme yapıldı, biraz bekle.':/network/.test(c)?'Bağlantı sorunu, tekrar dene.':'Şu an yapılamadı, birazdan tekrar dene.')}ui.wait=0},
  accOut:()=>ask('Çıkış yapılsın mı?','Bu telefonda misafir olarak devam edersin. Süren bir ligin varsa takımına dönmek için yeniden giriş yapman gerekir.','Çıkış yap',async()=>{await net.acc.out();location.reload()}),
  kur:async()=>{if(inst){const e=inst;inst=null;e.prompt();await e.userChoice.catch(()=>{});return draw()}
    modal(`<h3>Ana ekrana ekle</h3>${ios?'<ol><li>Safari’de alttaki Paylaş düğmesine dokun.</li><li>“Ana Ekrana Ekle” seç.</li><li>Oyunu artık yeni ikondan aç.</li></ol><p><b>iPhone’da ikon ayrı bir telefon gibi sayılır.</b> Süren bir ligin varsa önce hesap aç, ikondan girince aynı hesapla giriş yap. Yeni ligde baştan ikonla gir.</p>':'<ol><li>Tarayıcının sağ üstündeki üç noktaya dokun.</li><li>“Ana ekrana ekle” ya da “Uygulamayı yükle” seç.</li><li>Oyunu artık yeni ikondan aç.</li></ol>'}<button class="btn red" data-a="mx">Tamam</button>`)},
  nt:async()=>{try{const p=await Notification.requestPermission();if(p==='granted'){await regSw();toast('Bildirimler açık')}else toast('Bildirim izni verilmedi')}catch(e){toast('Bu telefonda bildirim açılamadı')}draw()},
  shot:()=>shareImg(),
  mode:(_,v)=>{ui.mode=v;draw()},
  create:async()=>{const n=nickOk();if(!n||net.making)return;net.making=1;try{const code=Math.random().toString(36).slice(2,8);S=fresh();S.v='lobby';S.mg=[];seat(n);const pw=(ui.rpw||'').trim(),h=pw?await pwHash(code,pw):'';if(pw)put(PWK,JSON.stringify({c:code,p:pw}));await net.db.doc('rooms/'+code).set({...(h?{pw:h}:{}),ver:VER,host:net.uid,hn:n,rev:1,t:Date.now(),S:clone(S),mt:null});S=fresh();open(code)}catch(e){S=fresh();toast(e?.code==='quota_exceeded'?'Yer kalmadı, eski odaları kapatın.':'Oda kurulamadı. Yazma yetkin olmayabilir.');draw()}net.making=0},
  pwGo:async()=>{const c=ui.pwc,p=$('#pwI')?.value.trim();if(!c||!p)return;put(PWK,JSON.stringify({c,p}));modal();await enterRoom(c,ui.pws)},
  join:async(_,v)=>{const x=net.rooms.find(r=>r.id===v)?.d;if(!x)return;if(x.pw&&!(await pwOk(v,x)))return pwAsk(v,x.S.v==='lobby');const L=x.S.T.length?x.S.T:x.S.mg,inn=L.some(m=>m.u===net.uid);if(!inn&&x.S.v==='lobby'&&x.S.mg.length<8&&net.write!==false){if(!nickOk())return;open(v);act.sit()}else open(v)},
  invite:async()=>{const url=location.origin+location.pathname+'?oda='+net.code+(D.pw&&myPw(net.code)?'#s='+encodeURIComponent(myPw(net.code)):''),d={title:'Efsane karma',text:`${D.hn} seni Efsane karma odasına çağırıyor:`,url};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(url);toast('Bağlantı kopyalandı, gruba yapıştır')}}catch(e){if(e?.name!=='AbortError')ask('Davet bağlantısı',esc(url),'Tamam',()=>{})}},
  sit:()=>{const n=nickOk();if(!n)return;mut(()=>{if(S.v!=='lobby'||S.mg.length>7||S.mg.some(m=>m.u===net.uid))return false;seat(n)})},
  leave:async()=>{if(S.v==='lobby'&&!host()&&me()>=0)await lobby(()=>{const i=me();if(i<0)return false;S.mg.splice(i,1);dropDb(i);fixLegs()});exit(S.v==='lobby'?'':'Odaya listeden geri dönebilirsin')},
  close:()=>ask('Oda kapansın mı?','Oda ve içindeki turnuva herkes için silinir.','Evet, kapat',async()=>{const c=net.code;exit();try{await net.db.doc('rooms/'+c).delete()}catch(e){toast('Oda kapatılamadı')}}),
  startN:()=>lobby(()=>{if(S.mg.length<2)return false;mkT();mt=null;startVote(S)}),
  wv:v=>{const r=S.wv?.r,st=S.wv?.st,m=me();if(r==null)return;if(!net.code){wvEnd(S,v);if(!S.win)autoBots();return redo()}
    mut(()=>{const w=S.wv;if(!w||w.r!==r||w.st!==st)return false;if(st==='h'){if(!host())return false;wvEnd(S,v)}else{if(m<0||T(m).cpu||w.b[m]!=null)return false;w.b[m]=v;wvStep(S)}if(!S.wv&&!S.win)autoBots()})},
  oy:(i)=>{const q=S.vt?.i,m=me();mut(()=>{if(S.v!=='vote'||S.vt.i!==q||m<0)return false;if(S.vt.st==='h'){if(!host())return false;if(voteSet(S,i))voteEnd();return}if(S.vt.b[m]!=null)return false;S.vt.b[m]=i;if(voteStep(S))voteEnd()})},
  autoAll:()=>mut(()=>{const t=S.T.find(t=>t.u===net.uid);if(S.v!=='draft'||!t)return false;t.auto=1;advance()}),
  tocpu:i=>ask('Bilgisayar yönetsin mi?',`${nmT(i)} takımı bilgisayara geçer ve geri alınamaz.`,'Evet, devret',()=>mut(()=>{const t=T(i);if(!t||t.cpu)return false;t.cpu=1;t.u=null;if(!/ \(B\)$/.test(t.n))t.n+=' (B)';
    delete t.gv;delete t.bs;delete t.ws;delete t.wa;pressSkip(S,i);if(S.v==='vote'){if(voteStep(S))voteEnd();return}if(S.v==='rel'){t.rl??=relBot(S,t);return void relGo()}if(S.v==='draft')return void advance();if(S.v!=='hub')return;
    if(S.wv){if(wvStep(S)&&!S.win)autoBots();return}
    if(S.win){if(S.win.st===0)S.win.done[i]=1;stepWin(S);if(!S.win)autoBots();return}
    if(WG){if(WG.go)closeWeek();else if(!WG.ph)chkReady();else if(WG.el.includes(i)){WG.b[i]=0;preStep()}return}
    if(mt&&mt.i===S.res.length){if(mt.seed!=null)return;if(mt.ph){if(mt.ph==='ask'||mt.ph==='bet'){if(mt.el.includes(i)){mt.b[i]=0;preStep()}}return}
      if(Object.keys(mt.ready).length&&!sides(S.fx[mt.i]).every(i=>T(i).cpu))return void chkReady()}
    autoBots()})),
  ready:()=>{const e=clone(E),i=S.res.length,sk=ui.sk,u=useOk(E);if(u===false)return;mut(()=>{const p=S.res.length===i&&!S.wv&&!S.win&&myPrep();if(!p)return false;mtNew();if(BH().ph)return false;
    if(u?.k==='loan'&&mt.rw?.[1-p.k]?.k==='loan'&&mt.rw[1-p.k].id===u.id){toast('Bu oyuncuyu rakibin ödünç aldı, başka seç');return false}
    commit(p.i,p.k,e,u);if(sk&&S.opt?.sike&&(T(p.i).skn|0)<LIMC){(mt.sk??={})[p.k]=1;T(p.i).skn=(T(p.i).skn|0)+1}mt.ready[p.k]=1;chkReady();ui.prep=false})},
  force:()=>{const i=S.res.length;mut(()=>{if(S.res.length!==i||S.win||S.wv||weekAsk())return false;if(WG){if(WG.ph)return false;for(const m of WG.ms)m.ready={0:1,1:1};return void chkReady()}mtNew();if(mt.ph||mt.seed!=null)return false;mt.ready={0:1,1:1};chkReady()})},
  wk1:r=>setWeek(r,1),wk0:r=>setWeek(r,0),
  watch:i=>{ui.mi=i;bind();if(!mt){ui.mi=null;bind();return draw()}enter();draw();scrollTo(0,0)},
  unwatch:()=>{ui.mi=null;M=vis=rv=null;bind();draw();scrollTo(0,0)},
  endWeek:()=>ask('Bitmeyen maçlar sonuçlansın mı?','Süren maçların kalanı kimse karışmadan oynanır ve hafta kapanır.','Evet, sonuçlandır',()=>{const r=WG?.r;mut(()=>{if(!WG?.go||WG.r!==r)return false;closeWeek(true)})}),
  nspd:(_,v)=>mut(()=>{if(mt?.i!==ui.mi)return false;mt.spd=+v}),
  stop:()=>{const k=mySide(),n=M.n+2+mt.spd*2;mut(()=>{if(mt?.i!==ui.mi||S.res.length>ui.mi||(mt.used[k]||0)>=3||M.done)return false;const at=Math.max(n,M.n+2);mt.stops.push(at);mt.used[k]=(mt.used[k]||0)+1})},
  go:()=>{const g=ui.gate,k=mySide(),e=E;if(!e||g==null||k<0)return;mut(()=>{if(mt?.i!==ui.mi)return false;(mt.cmd[g]??={})[k]=toCmd(e)})},
  goAll:()=>{const g=ui.gate;mut(()=>{if(mt?.i!==ui.mi)return false;const c=mt.cmd[g]??={};[0,1].forEach(s=>{if(!side(s).cpu&&!c[s])c[s]={skip:1}})})},
  kit:(i)=>{const u=S.mg.map(m=>m.k);let k=S.mg[i].k;do k=(k+1)%KIT.length;while(u.includes(k));S.mg[i].k=k;redo()},
  cpu:i=>{const m=S.mg[i];m.cpu=m.cpu?0:1;redo()},
  del:i=>{S.mg.splice(i,1);dropDb(i);fixLegs();redo()},
  add:(_,v)=>{const u=S.mg.map(m=>m.k);S.mg.push({n:+v?cpuN():'Menajer '+(S.mg.length+1),k:KIT.findIndex((_,i)=>!u.includes(i)),cpu:+v});fixLegs();redo()},
  legs:(_,v)=>{S.legs=+v;redo()},fin:(_,v)=>{S.fin=+v;redo()},cupOn:(_,v)=>{S.cupOn=+v;redo()},dbAdd:()=>{const L=dbL();if(L.length<S.mg.length>>1)S.db=[...L,[null,null]];redo()},dbDel:i=>{S.db=dbL().filter((_,r)=>r!==i);redo()},cat:(_,v)=>{setCat(v);redo()},
  fan:(_,v)=>{setFan(v);redo()},bas:(_,v)=>{S.bas=+v;redo()},gel:(_,v)=>{S.gel=+v;redo()},
  start:()=>{const f=S.fan&&isCur(S.cat);mkT();if(S.bas??1)S.opt.basin=1;if((S.gel??1)&&isCur(S.cat)){S.opt.gel=1;devInit(S)}useDev(S);if(f){S.opt.fan=1;S.T.forEach(t=>t.au=GOLD)}ui.g='A';ui.f=f0();after()},
  coach:i=>{snap();doPick(i);after()},pick:i=>{const no=whyNot(T(turnOf(S.turn).i),P[i],P.filter(p=>!taken().has(p.id)));if(no)return toast(no);snap();doPick(i,ui.slot);after()},
  auto:()=>{snap();autoTurn();after()},
  fill:()=>{snap();while(S.turn<draftN())autoTurn();after()},
  undo:()=>{Object.assign(S,JSON.parse(S.hist.pop()));ui.slot=ui.look=null;redo()},
  look:i=>{ui.look=i;redo()},open:i=>{ui.open=ui.open===i?null:i;redo()},
  grp:(_,v)=>{ui.g=v;ui.slot=null;ui.lim=60;redo()},
  slot:i=>{if(S.v==='draft'){const {r,i:tn}=turnOf(S.turn),lk=ui.look??(net.code&&me()>=0?me():tn),t=T(lk),ed=mine(lk)&&!t.cpu,id=t.xi[i];
      if(ed&&ui.mv!=null){const a=ui.mv;ui.mv=null;return a===i?redo():moveP(lk,a,i)}
      if(id!=null){if(!ed)return pCard(id,t);ui.mv=i;ui.slot=null;return redo()}
      if(r===0||lk!==tn||!ed)return;ui.slot=ui.slot===i?null:i;ui.lim=60;ui.g=ui.slot==null?'A':LINE[F[t.form][i][0]];redo()}else if(vw()==='prep'||vw()==='match')tap(i);else{const t=T(ui.side%S.T.length);if(t.xi[i]!=null)pCard(t.xi[i],t)}},
  slotB:id=>{const lk=ui.look??(net.code&&me()>=0?me():turnOf(S.turn).i),a=ui.mv,b='b'+id;if(!mine(lk)||T(lk).cpu)return pCard(id,T(lk));if(typeof a==='number'){ui.mv=null;return moveP(lk,a,b)}ui.mv=a===b?null:b;ui.slot=null;redo()},
  mvX:()=>{ui.mv=null;redo()},mvB:()=>{const lk=ui.look??(net.code&&me()>=0?me():turnOf(S.turn).i),i=ui.mv,id=T(lk).xi[i];ui.mv=null;if(typeof i!=='number'||id==null)return redo();const go=()=>{const t=T(lk);if(S.v!=='draft'||t.cpu||!mine(lk)||t.xi[i]!==id)return false;t.xi[i]=null;t.bench.push(id)};if(net.code)mut(go);else{go();redo()}},
  mid:(i,v)=>{if(S.v==='draft'){const lk=ui.look??(net.code&&me()>=0?me():turnOf(S.turn).i),go=()=>{const t=T(lk);if(S.v!=='draft'||!mine(lk)||t.cpu)return false;return midSet(t,i,v)};ui.slot=ui.mv=null;if(net.code)mut(go);else{go();redo()}return}const t=cur();if(!t)return;midSet(t,i,v);redo()},
  arr:()=>{const t=cur();if(!t||vw()==='match')return;t.xi=arrange(t.xi,t.form,t.coach);t.roles=autoRoles(t);ui.sel=null;redo()},
  fltO:()=>{if(!md.hidden&&pkF){pkF.fo=!pkF.fo;return pkDraw()}ui.fo=!ui.fo;draw()},more:()=>{if(!md.hidden&&pkF){pkF.lim+=60;return pkDraw()}ui.lim+=60;draw()},
  fltT:(_,v)=>{const p=!md.hidden&&pkF,f=p?pkF.f:ui.f;if(v==='x')Object.assign(f,f0());else f[v]=f[v]?0:1;p?pkDraw():(ui.lim=60,draw())},
  bench:i=>tap('b'+i),
  simNow:()=>{botGame(S.fx[S.res.length]);redo();scrollTo(0,0)},
  tab:(_,v)=>{ui.tab=v;ui.side=0;redo()},side:(_,v)=>{if(S.v==='prep'&&!net.code){(ui.uses??=[null,null])[ui.side]=ui.use;ui.use=ui.uses[+v]}ui.side=+v;ui.sel=null;redo()},
  ment:(_,v)=>{cur().ment=+v;redo()},tt:(_,v)=>{ui.tt=v;ui.sel=null;redo()},
  ins:(k,v)=>{const t=cur();if(k==='press')t.press=+v;else(t.tk??={})[k]=+v;redo()},
  plan:(_,v)=>{setPlan(cur(),v);redo()},roleAuto:()=>{const t=cur();t.roles=autoRoles(t);redo()},
  unsub:n=>{const t=cur(),[o,i]=t.subl[n]||[],k=t.xi.indexOf(i);if(k<0)return;t.xi[k]=o;t.bench.push(i);t.subl.splice(n,1);t.subs--;if(t.roles)t.roles[k]=bestRole(P[o],F[t.form][k][0]);ui.sel=null;redo()},
  prep:()=>{const f=S.fx[S.res.length],hs=humans(f);if(!hs.length)return act.kick();S.v='prep';mt=S.om=null;ui.use=null;ui.uses=[null,null];ui.pe=sides(f).map(i=>{const e=fixT(clone(T(i)));fixXI(S,e,!!e.cpu);return e});ui.side=hs[0];ui.sel=null;redo();scrollTo(0,0)},hub:()=>{S.v='hub';redo()},
  kick:()=>{const f=S.fx[S.res.length];ui.uses??=[null,null];ui.uses[ui.side]=ui.use;const hs=humans(f),us=[null,null];for(const k of hs){ui.use=ui.uses[k];const u=useOk(ui.pe[k]);if(u===false){ui.side=k;return draw()}us[k]=u}
    if(us[0]?.k==='loan'&&us[1]?.k==='loan'&&us[0].id===us[1].id)return toast('İki takım aynı oyuncuyu ödünç alamaz');
    mt=null;mtNew();for(const k of hs)commit(sides(f)[k],k,ui.pe[k],us[k]);ui.use=null;setupPre();S.v='pre';S.om=mt;ui.ps=0;save();draw();scrollTo(0,0)},
  cam:()=>{ui.full=!ui.full;if(vis)vis.full=ui.full;$('.cam').textContent=ui.full?'Yakın çekim':'Tüm saha'},
  snd:()=>{const v=SES.toggle(),e=$('.snd');if(e){e.textContent=v?'Ses açık':'Ses kapalı';e.setAttribute('aria-pressed',v)}},
  spd:(_,v)=>{ui.spd=+v;ctl()},pause:()=>{ui.run=!ui.run;ctl()},
  tac:()=>{if(!ui.tac&&vis.outN!==M.n){ui.tacQ=1;ui.run=true;return ctl()}ui.tac=!ui.tac;ui.gt=ui.tac?{t:Date.now(),s:GATE*M.T.filter(t=>!t.cpu).length}:null;ui.tt='k';ui.sel=null;if(ui.tac)Es=[mkE(0),mkE(1)];else{const a=M.log.length;[0,1].forEach(s=>{if(!M.T[s].cpu)applyCmd(M,s,toCmd(Es[s]))});Es=[];vis.subs(M.log.slice(a));vis.throwIn();save()}if(ui.tac&&M.T[ui.side].cpu&&!M.T[1-ui.side].cpu)ui.side=1-ui.side;rt();ctl();liveTb();if(ui.tac)$('#rt').scrollIntoView({block:'nearest'})},
  skip:()=>{ui.tacQ=0;if(ui.tac)act.tac();$('#pick').hidden=true;runOut(M);vis.q=[];vis.cur=null;vis.shown=M.log.slice(0,-1);ui.tac=false;show(M.log[M.log.length-1]);save();scrollTo(0,0)},
  emo:i=>{const n=Date.now();if(n-emoT<500)return;emoT=n;if(!live())return toast('Anlık bağlantı yok, tepki gönderilemedi');emoFly(i,me());net.ch.emit('s',{c:net.code,e:i,mi:ui.mi,w:me()}).catch(()=>{})},
  finish,rep:()=>playRep(0),repN:()=>playRep(ui.rn+1),repX:()=>playRep(99),
  copy:()=>{navigator.clipboard?.writeText(resultText()).then(()=>toast('Kopyalandı, gruba yapıştır'),()=>toast('Kopyalanamadı'))},
  again:()=>ask('Yeni turnuva başlasın mı?','Tüm sonuçlar, puan durumu, yorgunluk, ödül ve cezalar silinir. Kadrolar aynı kalır.','Evet, sıfırla',()=>{makeFixtures();mt=S.om=null;ui.tab='fx';redo();scrollTo(0,0)}),
  new:()=>ask('Yeni oyun kurulsun mu?','Bu turnuva ve kadrolar silinir.','Evet, yeni oyun',()=>{const m=S.mg;S=fresh();S.mg=m;mt=null;fixLegs();redo();scrollTo(0,0)})
};
const fixLegs=()=>{if(S.mg.length===2){}else if(S.legs>2)S.legs=2};
const onClick=e=>{const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(a.startsWith('ins-'))return act.ins(a.slice(4),b.dataset.v);if(a.startsWith('bt-')){ui.bet[a.slice(3)]=+b.dataset.v;return draw()}((net.code&&NET[a])||act[a])?.(+b.dataset.i,b.dataset.v)};
app.addEventListener('click',onClick);chF.addEventListener('click',()=>act.chO());chB.addEventListener('click',onClick);chB.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.id==='chm'){e.preventDefault();act.chS()}});app.addEventListener('toggle',e=>{if(e.target.className==='dz')ui.dz=e.target.open},true);md.addEventListener('click',onClick);md.addEventListener('input',e=>{if(e.target.id==='pkQ'&&pkF){pkF.q=e.target.value;pkF.lim=60;pkFilt()}});
const filt=()=>{const e=$('#ol');if(e&&S.v==='draft')e.innerHTML=olHtml()};
app.addEventListener('input',e=>{if(e.target.id==='ara'){ui.q=e.target.value;ui.lim=60;filt();return}if(e.target.dataset.rpw){ui.rpw=e.target.value;return}if(e.target.dataset.nick){ui.nick=e.target.value;put(NK,ui.nick);return}const n=e.target.dataset.n;if(n!=null){S.mg[n].n=e.target.value;save()}});
const onChange=e=>{const a=e.target.dataset.a,v=e.target.value;
  if(a==='flt'){const p=!md.hidden&&pkF;(p?pkF.f:ui.f)[e.target.dataset.k]=v;p?pkDraw():(ui.lim=60,draw());return}
  if(a==='form'){const i=+e.target.dataset.i;if(!F[v])return;ui.slot=ui.mv=null;const go=()=>{const t=T(i);if(S.v!=='draft'||!mine(i))return false;reform(t,v)};if(net.code)mut(go);else{go();redo()}}
  if(a==='form2'){const t=cur();if(!t||!F[v])return;reform(t,v);ui.sel=null;redo()}
  if(a==='role'){const t=cur();(t.roles??=autoRoles(t))[+e.target.dataset.i]=+v;redo()}
  if(a==='sp'){const t=cur();(t.sp??={})[e.target.dataset.k]=v===''?null:+v;redo()}
  if(a==='derbi'){const r=+e.target.dataset.i,q=+e.target.dataset.k,x=v===''?null:+v,go=()=>{const L=dbL().map(d=>[...d]);if(!L[r]||(x!=null&&L.some((d,i)=>d.some((y,k)=>y===x&&(i!==r||k!==q)))))return false;L[r][q]=x;S.db=L};if(net.code)lobby(go);else{go();redo()}return}
  if(a==='wsel'){ui.w[e.target.dataset.k]=v===''?null:+v}
  if(a==='useP'){const t=cur(),o=ui.use;if(!o)return;if(o.k==='loan'){if(o.id!=null)dropLoan(t,o.id);if(v!=='')t.bench.unshift(+v)}o.id=v===''?null:+v;redo()}
  if(a==='mark'){cur().mark=v===''?null:+v;redo()}};
app.addEventListener('change',onChange);md.addEventListener('change',onChange);
const boot=d=>{let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(o?.v){S=o;mt=S.om||null;if(S.v==='match'){if(S.live?.inj&&mt?.cpu)M=S.live;else{S.v='hub';S.live=null}}if(S.v==='prep'||(S.v==='pre'&&!mt?.ph))S.v='hub'}ui.nick=get(NK)||'';if(S.v!=='setup')ui.mode='off';draw();connect()};
window.claude?.hot?.snapshot(()=>net.code?{}:{S});
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
