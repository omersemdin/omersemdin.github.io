{
const KIT=[['#d91e18','#fff','Kırmızı'],['#1f5fd0','#fff','Mavi'],['#ffffff','#111','Beyaz'],['#1b1b1b','#fff','Siyah'],['#ff8a00','#111','Turuncu'],['#7a35b8','#fff','Mor'],['#35c4d8','#111','Turkuaz'],['#ff8fbd','#111','Pembe']];
const SHC=[...KIT,['#c8f031','#111'],['#b9bec4','#111']];
const VER=3,KEY='efsane-karma-1',$=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fresh=()=>({v:'setup',mg:[{n:'Menajer 1',k:0,cpu:0},{n:'Menajer 2',k:1,cpu:0}],legs:2,fin:0,cat:'w',T:[],turn:0,hist:[],fx:[],res:[],live:null});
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
const vw=()=>{const h=S.v==='hub';if(net.code&&ui.mi!=null)return'match';if(ui.wh!=null&&h&&S.res[ui.wh]?.bet)return'wheel';if(h&&S.win)return'win';if(!net.code)return S.v;return h&&preOn()?'pre':ui.prep&&h?'prep':S.v};
let S=fresh(),ui={tt:'k',g:'K',open:null,slot:null,look:null,q:'',tab:'fx',side:0,sel:null,spd:1,run:true,tac:false,arm:0,mode:'on',mi:null,prep:false,gate:null,nick:'',wh:null,bet:{},w:{},use:null,pe:null,ps:0};
const save=()=>{if(net.code)return;try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
let tT;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2200)};
const flag=n=>{const f=FLAG[n];if(f[1]!=='#')return f;const c=f.slice(1).split(','),w=100/c.length;return`linear-gradient(${f[0]==='V'?90:180}deg,${c.map((x,i)=>`${x} ${i*w}% ${(i+1)*w}%`).join(',')})`};
const shirt=k=>`<svg class="shirt" viewBox="0 0 40 38" aria-hidden="true"><path d="M8 3 14 1q2 3 6 3t6-3l6 2 7 8-5 6-3-2v22H9V15l-3 2-5-6z" fill="${SHC[k][0]}" stroke="#0007"/><path d="M27 4 32 3l7 8-5 6-3-2v22h-5z" fill="#0002"/></svg>`;
const T=i=>S.T[i],dot=i=>`<i class="dot" style="background:${KIT[T(i).k][0]}"></i>`,nmT=i=>esc(T(i).n);
const taken=()=>new Set(S.T.flatMap(t=>[...t.xi.filter(x=>x!=null),...t.bench]));
const ROUNDS=12+BENCH;
const turnOf=k=>{const n=S.T.length,r=k/n|0,i=k%n,q=r%2?n-1-i:i;return{r,i:S.ord?.length===n?S.ord[q]:q}};
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
// Eski kayıtlarda taktik yoksa hocanın planını yükle
const fixT=t=>{if(!t.tk||!t.roles){const m=t.ment|0,p=t.press|0;initTac(t);t.ment=m;t.press=p}return t};

/* ---------- Ortak parçalar ---------- */
// Sakat oyuncu işareti. Maçta darbe alıp oynamaya devam eden de işaretlenir
const hurt=id=>!!pst(S,id).inj||(vw()==='match'&&!!M?.inj?.some(x=>x.id===id)),plus=id=>hurt(id)?'<i class="inj" role="img" aria-label="sakat">+</i>':'';
function pitch(t,opt={}){
  const c=chem(t.xi,t.form,t.coach,opt.ov||t.ov,t.cx||0),s=F[t.form],X=x=>x,Y=y=>94-y*.95;
  const col=v=>v>=2?'#7dff9b':v>=1?'#ffd21c':v>=0?'#ff6b5e':'#ffffff44';
  return`<div class="pitch"><svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" stroke="#fff9" stroke-width=".5"><path d="M3 3H97V97H3zM3 50H97M25 3V17H75V3M25 97V83H75V97M38 3V8H62V3M38 97V92H62V97"/><ellipse cx="50" cy="50" rx="13" ry="12"/>${opt.plain?'':c.links.map(([i,j,v])=>`<line x1="${X(s[i][1])}" y1="${Y(s[i][2])}" x2="${X(s[j][1])}" y2="${Y(s[j][2])}" stroke="${col(v)}" stroke-width="${v<0?.5:1.4}"/>`).join('')}</svg>${s.map(([pos,x,y],i)=>{const p=P[t.xi[i]];const on=(opt.sel===i?' on':'')+(p&&opt.st&&!okP(S,p.id)?' out':'');const st=`style="left:${x}%;top:${Y(y)}%"`;
    if(!p)return`<button class="sl${on}" ${st} data-a="slot" data-i="${i}" aria-label="Boş mevki ${POSN[pos]}"><span class="hole">${POSN[pos]}</span></button>`;
    const v=c.per[i],f=fit(p,pos),co=opt.cond?Math.round(opt.cond[p.id]??100):null;
    return`<button class="sl${on}" ${st} data-a="slot" data-i="${i}" aria-label="${esc(p.n)}, ${POSN[pos]}, kimya ${v}"><span class="jw" style="display:block;color:${KIT[t.k][1]}">${shirt(p.g==='K'?8:t.k)}<b style="${p.g==='K'?'color:#111':''}">${p.o}</b><i class="kx" style="font-style:normal;background:${v>=7?'#7dff9b':v>=4?'#ffd21c':'#ff8a7e'}">${v}</i></span><span class="nmx">${p.s}</span>${plus(p.id)}${co!=null?`<span class="en" title="Enerji %${co}"><i style="width:${co}%;background:${co>75?'#7dff9b':co>60?'#ffd21c':'#ff6b5e'}"></i></span>`:f<1?`<span class="nmx" style="font-size:13px;color:#ffe27a">${POSN[pos]}</span>`:''}</button>`}).join('')}</div>`;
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
const top0=()=>`<header class="hero"><div><h1>Efsane karma</h1><p>Dokuz kategoride 255'er futbolcu. Kadronu kur, taktiğini yap, bahsini oyna, çarkı çevir.</p></div>${poster()}</header>`;
const matches=n=>n===2?S.legs:n*(n-1)/2*S.legs+(S.fin?1:0);
const setts=n=>`<p>Oyuncu havuzu</p><div class="cats">${Object.entries(CATS).map(([k,c])=>`<button data-a="cat" data-v="${k}" aria-pressed="${(S.cat||'w')===k}"><b>${c.n}</b><span>${c.d}</span></button>`).join('')}</div>
<p>${n<3?'Kaç maç yapılsın?':'Lig nasıl oynansın?'}</p>${seg('legs',n<3?[[1,'Tek maç'],[2,'Ev ve deplasman'],[3,'3 maç'],[5,'5 maç']]:[[1,'Tek devre'],[2,'Çift devre, ev ve deplasman']],S.legs)}
${n>3&&net.code?`<p>Aynı haftanın maçları</p>${seg('sim',[[2,'Her hafta sor'],[0,'Tek tek'],[1,'Aynı anda']],simMode())}<p class="mut">Aynı anda seçilirse herkes kendi maçını oynar, kimse beklemez. Sorulursa kararı oda kurucusu verir.</p>`:''}${n>2?`<p>Şampiyon nasıl belirlensin?</p>${seg('fin',[[0,'Sadece lig, lider şampiyon'],[1,'Lig ve final']],S.fin)}`:''}<p class="mut">Toplam ${matches(n)} maç. ${n===2&&S.legs===1?'Tek maç tarafsız sahada oynanır.':'Ev sahibi her maçta %2 avantajlı. Final tarafsız sahada.'}</p>`;
function vHome(){
  const no=net.st==='no'||net.write===false;
  const msg={wait:'Bağlanıyor...',no:WEB?'Sunucuya bağlanılamadı. İnternetini kontrol edip sayfayı yenile. Tek telefon modu yine de çalışır.':'Online oda için Claude hesabınla giriş yapman gerekiyor. Tek telefon modu her durumda çalışır.'}[net.st];
  const list=(net.rooms||[]).map(x=>{const d=x.d,L=d.S.T.length?d.S.T:d.S.mg,inn=L.some(m=>m.u===net.uid),full=d.S.mg.length>7;const lob=d.S.v==='lobby';
    return`<div class="room"><div class="grow"><b>${esc(d.hn)} kurdu</b><div class="mut">${L.map(m=>esc(m.n)).join(', ')}</div><div class="mut">${lob?`Bekliyor, ${L.length}/8`:d.S.v==='draft'?'Kadro seçiliyor':'Turnuva sürüyor'}. ${CATS[d.S.cat||'w'].n}</div></div><button class="btn sm ${inn||(lob&&!full)?'':'lt'}" data-a="join" data-v="${esc(x.id)}">${inn?'Dön':lob&&!full?'Katıl':'İzle'}</button></div>`}).join('');
  return top0()+`<main class="wrap">${seg('mode',[['on','Online oda'],['off','Tek telefon']],'on')}<div class="two"><section class="pan"><h2>Oda kur</h2>${msg?`<p>${msg}</p>`:net.write===false?'<p>Şu an yalnızca izleyebilirsin. Oynamak için oyunun sahibi, paylaşım menüsünden sana Editor yetkisi vermeli.</p>':''}<label for="nick">Oyundaki adın</label><input class="in" id="nick" data-nick="1" maxlength="14" placeholder="Adını yaz" value="${esc(ui.nick)}"><button class="btn red" data-a="create" ${no||net.st!=='ok'?'disabled':''}>Yeni oda kur</button><p class="mut">${WEB?'Odayı kurunca arkadaşlarına davet bağlantısı atabilirsin. Üyelik gerekmez.':'Arkadaşların aynı bağlantıyı kendi telefonunda açınca odayı listede görüp katılır.'}</p></section>
  <section class="pan"><h2>Açık odalar</h2>${net.st!=='ok'?`<p class="mut">${msg}</p>`:net.rooms==null?'<p class="mut">Odalar yükleniyor...</p>':list||'<p>Şu an açık oda yok. İlkini sen kur.</p>'}</section></div></main>`;
}
function vLobby(){
  const h=host(),n=S.mg.length,inn=me()>=0;
  return top0()+`<main class="wrap two"><section class="pan"><h2>Oda: ${esc(D.hn)}</h2>${S.mg.map((m,i)=>{const my=m.u===net.uid;return`<div class="mgr" style="grid-template-columns:38px minmax(0,1fr) auto"><button data-a="kit" data-i="${i}" ${my||(h&&m.cpu)?'':'disabled'} style="opacity:1" aria-label="Forma rengi: ${KIT[m.k][2]}">${shirt(m.k)}</button><div><b>${esc(m.n)}</b><div class="mut">${m.cpu?'Bilgisayar':my?'Sen, renk için formaya dokun':m.u===D.host?'Odayı kurdu':'Hazır'}</div></div>${h&&!my?`<button class="btn lt sm" data-a="del" data-i="${i}">Çıkar</button>`:'<span></span>'}</div>`}).join('')}
  ${h?`<button class="btn lt" data-a="add" data-v="1" ${n>7?'disabled':''}>Bilgisayar ekle</button>`:inn?'':`<label for="nick">Oyundaki adın</label><input class="in" id="nick" data-nick="1" maxlength="14" placeholder="Adını yaz" value="${esc(ui.nick)}"><button class="btn red" data-a="sit" ${n>7||net.write===false?'disabled':''}>Bu odaya katıl</button>`}${WEB?'<button class="btn" data-a="invite">Davet bağlantısını paylaş</button>':''}<p class="mut"><span id="peer">${peerTxt()}</span> Arkadaşların katıldıkça burada görünür. En fazla 8 menajer.</p></section>
  <section class="pan"><h2>Turnuva</h2>${h?`${setts(n)}<button class="btn red" data-a="startN" ${n<2?'disabled':''}>${n<2?'En az 2 menajer gerekli':'Kadro seçimine başla'}</button>`:`<p><b>${CATS[S.cat||'w'].n}</b>, ${matches(n)} maç.</p><p>${esc(D.hn)} oyunu başlatınca kadro seçimi açılır.</p>`}<button class="btn lt" data-a="leave">Odadan çık</button>${h?`<button class="btn lt" data-a="close">Odayı kapat</button>`:''}</section></main>`;
}
function vSetup(){
  const n=S.mg.length;if(ui.mode==='on')return vHome();
  return`<header class="hero"><div><h1>Efsane karma</h1><p>Dokuz kategoride 255'er futbolcu. Kadronu kur, taktiğini yap, bahsini oyna, çarkı çevir.</p></div>${poster()}</header>
  <main class="wrap">${seg('mode',[['on','Online oda'],['off','Tek telefon']],'off')}<div class="two"><section class="pan"><h2>Menajerler</h2>${S.mg.map((m,i)=>`<div class="mgr"><button data-a="kit" data-i="${i}" aria-label="Forma rengi: ${KIT[m.k][2]}, değiştir">${shirt(m.k)}</button><input class="in" id="n${i}" data-n="${i}" maxlength="14" value="${esc(m.n)}" aria-label="${i+1}. menajerin adı"><button class="btn lt sm" data-a="cpu" data-i="${i}">${m.cpu?'Bilgisayar':'İnsan'}</button><button class="btn lt sm" style="padding:0" data-a="del" data-i="${i}" aria-label="Çıkar" ${n<3?'disabled':''}>−</button></div>`).join('')}
  <div class="row"><button class="btn lt sm" data-a="add" data-v="0" ${n>7?'disabled':''}>Arkadaş ekle</button><button class="btn lt sm" data-a="add" data-v="1" ${n>7?'disabled':''}>Bilgisayar ekle</button></div><p class="mut">2 ile 8 menajer arası. Formaya dokununca rengi, yanındaki düğmeye dokununca insan ya da bilgisayar olması değişir.</p></section>
  <section class="pan"><h2>Turnuva</h2>${setts(n)}
  <button class="btn red" data-a="start">Kadro seçimine başla</button><p class="mut">Önce herkes teknik direktörünü seçer, sonra 11 oyuncu ve 9 yedek. İlk sıra kurayla belirlenir, her turda tersine döner. Bir efsane yalnızca bir takımda oynar.</p></section></div></main>`;
}
/* ---------- Kadro seçimi ---------- */
function vDraft(){
  const {r,i}=turnOf(S.turn),t=T(i),k=KIT[t.k],my=mine(i),lk=ui.look??(net.code&&me()>=0?me():i),L=T(lk),bench=r>11;
  const head=`<div class="turn" style="background:${k[0]};color:${k[1]}"><div><div class="cd">${net.code&&my?'Sıra sende!':'Sıra: '+esc(t.n)}</div><div style="font-weight:600;font-size:14px">${r===0?'Teknik direktör seç':bench?`Yedek seç (${r-11}/${BENCH})`:`Oyuncu seç (${r}/11)`}</div></div>${net.code?`<button class="btn sm" data-a="leave">Çık</button>`:`<button class="btn sm" data-a="undo" ${S.hist.length?'':'disabled'}>Geri al</button>`}</div>`;
  const dis=my?'':'disabled',foot=net.code?(my?`<div class="row"><button class="btn lt grow" data-a="auto">Benim yerime seç</button><button class="btn lt grow" data-a="autoAll">Kalanımı otomatik tamamla</button></div>`:host()?`<p class="mut">${esc(t.n)} uzaktaysa:</p><div class="row"><button class="btn lt grow" data-a="auto">Onun yerine seç</button><button class="btn lt grow" data-a="tocpu" data-i="${i}">Bilgisayara devret</button></div>`:''):null;
  const chips=S.T.length>1?`<div class="row">${S.T.map((x,j)=>`<button class="btn lt sm" data-a="look" data-i="${j}" aria-pressed="${j===lk}" style="${j===lk?'box-shadow:inset 0 0 0 2px var(--ink)':''}">${dot(j)}${esc(x.n)}</button>`).join('')}</div>`:'';
  const c=C[L.coach];
  const left=`<section class="pan">${chips}${c?`<div><h3>${c.n}</h3>${coachInfo(c)}</div><label class="mut" for="form">Diziliş (hocanın favorisi: ${c.f.join(', ')})</label><select id="form" data-a="form" data-i="${lk}" ${mine(lk)&&!L.cpu?"":"disabled"}>${Object.keys(F).map(f=>`<option ${f===L.form?'selected':''} ${canUse(L.xi.filter(x=>x!=null),f)?'':'disabled'}>${f}</option>`).join('')}</select>`:`<h3>${esc(L.n)}</h3>`}${pitch(L,{sel:lk===i?ui.slot:null})}${chemBar(L)}${L.bench.length?`<p><b>Yedekler:</b> ${L.bench.map(b=>P[b].s).join(', ')}</p>`:''}<p class="mut">Çizgiler kimyayı gösterir: yeşil güçlü, sarı orta, kırmızı zayıf. Aynı ülke, aynı kulüp ve aynı dönem bağ kurar.</p></section>`;
  let right;
  if(r===0){const tk=S.T.map(x=>x.coach);right=`<section class="pan"><h2>Teknik direktörler</h2><div class="list">${C.filter(c=>!tk.includes(c.id)).map(c=>`<div class="li"><div><div class="ov" style="height:44px"><span style="font-size:14px;color:#fff;white-space:nowrap">${c.f[0]}</span><i style="background:${flag(c.nat)}"></i></div><div><b style="font-size:18px">${c.n}</b><div class="mut">${c.plan}</div></div><button class="btn sm" data-a="coach" data-i="${c.id}" ${dis}>Seç</button></div><div class="det"><p class="mut">${c.d}</p><p class="mut"><b>Aradığı özellikler.</b> ${wants(c)}</p></div></div>`).join('')}</div>${foot??'<button class="btn lt" data-a="auto">Benim yerime seç</button>'}</section>`}
  else{const tk=taken(),tc=C[t.coach],need=g=>F[t.form].some((s,j)=>LINE[s[0]]===g&&t.xi[j]==null);
    const gs=bench?['K','D','O','F'].filter(g=>P.some(p=>p.g===g&&!tk.has(p.id))):['K','D','O','F'].filter(need);if(!gs.includes(ui.g))ui.g=gs[0];
    const sp=ui.slot!=null&&!bench?F[t.form][ui.slot][0]:null;
    const cand=P.filter(p=>!tk.has(p.id)&&p.g===ui.g).map(p=>{let d=0;if(!bench){const ids=t.xi.filter(x=>x!=null).concat(p.id),xi=arrange(ids,t.form,t.coach);const c2=chem(xi,t.form,t.coach);d=c2.per[xi.indexOf(p.id)]}return{p,k:d,pf:planFit(tc,p),f:sp?fit(p,sp):1}}).sort((a,b)=>b.f-a.f||b.p.o-a.p.o);
    right=`<section class="pan">${seg('grp',gs.map(g=>[g,{K:'Kaleci',D:'Defans',O:'Orta',F:'Forvet'}[g]]),ui.g)}${sp?`<p class="mut">${POSN[sp]} mevkisine uygun olanlar üstte.</p>`:''}<input class="in" id="ara" placeholder="Oyuncu, ülke veya kulüp ara" value="${esc(ui.q)}" aria-label="Oyuncu ara"><div class="list" id="ol">${cand.map(({p,k,pf})=>`<div class="li" data-s="${esc((p.n+' '+p.nat+' '+p.cl.join(' ')).toLocaleLowerCase('tr'))}"><div><div class="ov"><span>${p.o}</span><i style="background:${flag(p.nat)}"></i></div><button class="info" data-a="open" data-i="${p.id}" aria-expanded="${ui.open===p.id}"><b>${p.n}</b><span class="tg">${p.pos.map(x=>POSN[x]).join(' ')}</span>${bench?'':`<span class="tg ${k>=7?'g':''}">Kimya ${k}</span>`}${pf?`<span class="tg ${pf>0?'g':'r'}">Plan ${pf>0?'+':''}${pf}</span>`:''}</button><button class="btn sm" data-a="pick" data-i="${p.id}" ${dis}>Seç</button></div>${ui.open===p.id?`<div class="det">${attrs(p)}<p class="mut">${DURN[dur(p)]} · ${p.nat} · ${p.yr[0]}-${p.yr[1]>=2026?'...':p.yr[1]} · ${p.cl.join(', ')}</p></div>`:''}</div>`).join('')}</div>${foot??'<div class="row"><button class="btn lt grow" data-a="auto">Benim yerime seç</button><button class="btn lt grow" data-a="fill">Tüm kadroları tamamla</button></div>'}</section>`}
  return head+`<main class="wrap two">${r===0?right+left:left+right}</main>`;
}
function snap(){S.hist.push(JSON.stringify({T:S.T,turn:S.turn}));if(S.hist.length>40)S.hist.shift()}
function doPick(id){
  const {r,i}=turnOf(S.turn),t=T(i);
  if(r===0){t.coach=id;t.form=C[id].f[0]}
  else if(t.xi.includes(null))t.xi=arrange(t.xi.filter(x=>x!=null).concat(id),t.form,t.coach);
  else t.bench.push(id);
  S.turn++;
}
function autoTurn(){const {r,i}=turnOf(S.turn);doPick(r===0?autoCoach(S.T.map(t=>t.coach)):autoPick(T(i),taken()))}
function advance(){const N=S.T.length*ROUNDS,z=()=>{const t=T(turnOf(S.turn).i);return t.cpu||t.auto};
  while(S.turn<N&&z())autoTurn();
  if(S.turn>=N){S.T.forEach(initTac);makeFixtures();autoBots();S.v='hub';S.hist=[]}}
function after(){
  ui.slot=ui.open=ui.look=null;ui.q='';advance();if(S.v==='hub')toast('Kadrolar hazır!');
  save();draw();scrollTo(0,0);
}
/* ---------- Turnuva ---------- */
function makeFixtures(){
  const n=S.T.length;S.fx=[];S.res=[];S.pl={};S.win=null;S.wd=0;S.bk={};S.wkc=null;S.T.forEach(t=>{delete t.inv;delete t.pen;delete t.tok});setTimeout(()=>{},0);
  const rf=()=>Math.random()*REFS.length|0;
  if(n===2){for(let k=0;k<S.legs;k++)S.fx.push({h:k%2,a:1-k%2,ko:S.legs===1,fin:S.legs===1,ref:rf()});return}
  let a=[...Array(n).keys()];if(n%2)a.push(-1);const m=a.length;
  for(let l=0;l<S.legs;l++){let q=[...a];for(let r=0;r<m-1;r++){for(let i=0;i<m/2;i++){let x=q[i],y=q[m-1-i];if(x<0||y<0)continue;if((r+l)%2)[x,y]=[y,x];S.fx.push({h:x,a:y,r:l*(m-1)+r+1,ref:rf()})}q.splice(1,0,q.pop())}}
}
table_=()=>table().map(x=>x.i).reverse();
function table(live=[]){
  const t=S.T.map((_,i)=>({i,o:0,g:0,b:0,m:0,a:0,y:0,p:0}));
  for(const r of [...S.res,...live]){if(r.fin)continue;const h=t[r.h],a=t[r.a];h.o++;a.o++;h.a+=r.g[0];h.y+=r.g[1];a.a+=r.g[1];a.y+=r.g[0];if(r.g[0]>r.g[1]){h.g++;a.m++;h.p+=3}else if(r.g[0]<r.g[1]){a.g++;h.m++;a.p+=3}else{h.b++;a.b++;h.p++;a.p++}}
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
function botGame(f){const t=sides(f).map(i=>{const t=fixT(T(i));fixXI(S,t,true);return snapT(S,t)}),m=newMatch(t[0],f.h,t[1],f.a,!!f.ko,undefined,!f.fin,makeCtx(S,f,t,[],[]));m.T.forEach(s=>s.cpu=1);record(f,runOut(m),true)}
function autoBots(){
  if(!S.fx.length||S.T.every(t=>t.cpu))return 0;let n=0;
  for(;;){maybeFinal();const f=S.fx[S.res.length];if(!f||S.win||f.fin||!T(f.h).cpu||!T(f.a).cpu)return n;botGame(f);n++}
}
const statRows=key=>{const m={};for(const r of S.res)for(const g of r.goals){const id=key==='g'?g.id:g.as;if(id==null)continue;const w=g.s?r.a:r.h;(m[id]??={id,w,n:0}).n++}return Object.values(m).sort((a,b)=>b.n-a.n).slice(0,8)};
function resultText(){const c=champion();return`EFSANE KARMA (${CATS[S.cat||'w'].n})\n${c!=null?`Şampiyon: ${T(c).n} (${C[T(c).coach].n})\n`:''}${S.res.map(r=>`${r.fin?'Final: ':''}${T(r.h).n} ${r.g[0]}-${r.g[1]} ${T(r.a).n}${r.pen?` (pen. ${r.pen[0]}-${r.pen[1]})`:''}`).join('\n')}\nGol kralı: ${statRows('g').slice(0,1).map(x=>`${P[x.id].n} (${x.n})`).join('')||'yok'}${betKing()?'\n'+betKing():''}`}
const sides=f=>[f.h,f.a],isReady=k=>!!(mt&&mt.i===cf()&&mt.ready[k]);
function hubBtn(f){
  const wa=weekAsk();if(wa)return host()?`<p style="text-align:center;font-weight:600;margin:auto;padding-bottom:10px">${wa.r}. haftanın ${wa.L.length} maçı aynı anda oynansın mı? <span id="wcd">15</span><br><span class="nb">Cevap vermezsen maçlar tek tek oynanır.</span></p><div class="row"><button class="btn red grow" data-a="wk1" data-i="${wa.r}">Evet, aynı anda</button><button class="btn lt grow" data-a="wk0" data-i="${wa.r}">Hayır, tek tek</button></div>`:`<p style="text-align:center;margin:auto">Oda kurucusu bu haftanın maçları aynı anda mı oynansın diye karar veriyor. Cevap vermezse tek tek oynanır. <span id="wcd">15</span></p>`;
  const b='<button class="btn red" style="width:100%" data-a="prep">Maça hazırlan</button>';if(!net.code)return humans(f).length?b:'<div class="row"><button class="btn red grow" data-a="kick">Maçı izle</button><button class="btn lt grow" data-a="simNow">Sonucu göster</button></div>';
  const w=sides(f).map((i,k)=>[i,k]).filter(([i,k])=>!T(i).cpu&&!isReady(k)),my=w.find(([i])=>mine(i));
  return(my?b:`<p style="text-align:center;font-weight:600;padding-bottom:8px">${w.length?`Bekleniyor: ${w.map(([i])=>nmT(i)).join(', ')}`:'Maç başlamaya hazır.'}</p>`)+(host()&&!my?`<button class="btn lt" style="width:100%" data-a="force">${w.length?'Beklemeden başlat':'Maçı başlat'}</button>`:'');
}
const betRow=()=>{const n=S.res.map((x,i)=>x.bet?i:-1).filter(i=>i>=0).pop();if(n==null)return'';const b=S.res[n].bet;return`<section class="pan"><div class="row sp"><h3>Son bahis</h3><button class="btn lt sm" data-a="seeWh" data-i="${n}">Sonucu gör</button></div>${b.w!=null?`<p>${nmT(b.w)} ${RW[b.rw][0]} kazandı, ${nmT(b.l)} ${PN[b.pn][0]} cezası aldı.</p>`:'<p>Kazanan ve kaybeden çıkmadı.</p>'}</section>`};
const stat=t=>{const L=squad(t).map(id=>[id,pst(S,id)]).filter(([id,q])=>q.ban||q.inj||q.y||(q.f??100)<98).sort((a,b)=>(okP(S,a[0])?1:0)-(okP(S,b[0])?1:0)||(a[1].f??100)-(b[1].f??100));
  return`${t.inv?.length?`<p><b>Ödül çantası:</b> ${t.inv.map(k=>RW[k][0]).join(', ')}</p>`:''}${t.pen?.length?`<p><b>Sıradaki maç cezası:</b> ${PN[t.pen[0]][0]}</p>`:''}${L.length?`<table><tr><th>Oyuncu</th><th>Durum</th><th>Sarı</th><th>Enerji</th></tr>${L.map(([id,q])=>`<tr><td>${plus(id)}${P[id].s} <span class="mut">${DURN[dur(P[id])]}</span></td><td>${okP(S,id)?'':`<span class="tg r">${whyP(S,id)}</span>`}</td><td>${q.y||0}/3</td><td>%${fresh_(S,id)}</td></tr>`).join('')}</table>`:''}`};
function vHub(){
  const nx=S.fx[S.res.length],ch=champion(),tb=table();
  let top;
  if(ch!=null){const t=T(ch);top=`<header class="hero"><div style="display:grid;grid-template-columns:minmax(0,1fr) 130px;gap:12px;align-items:center"><div style="padding:0"><h1>${esc(t.n)} şampiyon!</h1><p>${C[t.coach].n} yönetiminde, ${C[t.coach].plan.toLocaleLowerCase('tr')} ile kupayı kaldırdı.</p>${betKing()?`<p><b>👑 ${esc(betKing())}</b></p>`:''}</div><svg style="height:150px" viewBox="0 0 100 120" role="img" aria-label="Kupa"><path d="M24 14H8q0 34 26 36M76 14h16q0 34-26 36" fill="none" stroke="#a87400" stroke-width="7"/><path d="M22 8h56q0 56-22 62v18h14v12H30V88h14V70Q22 64 22 8z" fill="#fff3b0"/><path d="M58 8h20q0 56-22 62v18h14v12H54z" fill="#e0a800"/><path d="M22 100h56v14H22z" fill="#15130a"/><path d="M20 8h60" stroke="#15130a" stroke-width="4"/></svg></div></header>`}
  else if(WG)top=vWeek();
  else top=`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">${nx.fin?'Büyük final':`Sıradaki maç (${S.res.length+1}/${S.fx.length})`}</h2><div style="display:grid;grid-template-columns:1fr auto 1fr;gap:14px;align-items:center;text-align:center;padding:12px 0">${[nx.h,nx.a].map(i=>`<div style="padding:0"><div style="width:76px;margin:auto;padding:0">${shirt(T(i).k)}</div><h3>${nmT(i)}</h3><span style="font-size:14px">${C[T(i).coach].s}${nx.fin?'':i===nx.h?', ev sahibi':', deplasman'}</span></div>`).join('<span class="cd" style="font-size:34px">-</span>')}</div><p style="text-align:center;padding-bottom:10px;margin:auto">Hakem ${refOf(nx)[0]}, ${REFN[refOf(nx)[1]].toLocaleLowerCase('tr')}</p>${hubBtn(nx)}</div></header>`;
  const tabs=[['fx','Maçlar'],['tb','Puan'],['st','Krallık'],['sq','Kadrolar']];let b='';
  if(ui.tab==='fx')b=S.fx.map((f,i)=>{const r=S.res[i],wk=f.fin?'Final':f.r?f.r+'. hafta':'';return`${wk&&(i===0||S.fx[i-1].r!==f.r||f.fin)?`<h3 class="wk">${wk}</h3>`:''}<div class="fx"><span>${nmT(f.h)} ${dot(f.h)}</span><b>${r?`${r.g[0]}-${r.g[1]}`:f.fin?'final':'-'}</b><span>${dot(f.a)}${nmT(f.a)}</span>${r?`<span class="mut" style="grid-column:1/-1;text-align:center">${r.pen?`Penaltılar ${r.pen[0]}-${r.pen[1]}. `:''}Maçın adamı: ${P[r.mm].s}${r.bad?`. Eksikler: ${r.bad.map(([id,,k])=>`${k>0?'<i class="inj" role="img" aria-label="sakat">+</i>':''}${P[id].s} (${k==='r'?'kırmızı':k==='s'?'3 sarı':k>90?'sezonu kapattı':k+' maç sakat'})`).join(', ')}`:''}</span>`:''}</div>`}).join('');
  if(ui.tab==='tb')b=`<table><tr><th>Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>Av</th><th>P</th></tr>${tb.map(x=>`<tr><td>${dot(x.i)}${nmT(x.i)}</td><td>${x.o}</td><td>${x.g}</td><td>${x.b}</td><td>${x.m}</td><td>${x.a-x.y>0?'+':''}${x.a-x.y}</td><td><b>${x.p}</b></td></tr>`).join('')}</table>${S.fx.some(f=>f.fin)?'<p class="mut">Final maçı puan tablosuna sayılmaz.</p>':''}`;
  if(ui.tab==='st')b=S.res.length?`<div class="two">${[['g','Gol'],['a','Asist']].map(([k,l])=>`<table><tr><th>Oyuncu</th><th>${l}</th></tr>${statRows(k).map(x=>`<tr><td>${dot(x.w)}${P[x.id].s}</td><td><b>${x.n}</b></td></tr>`).join('')||'<tr><td colspan="2">Henüz yok</td></tr>'}</table>`).join('')}</div>`:'<p>İlk maçtan sonra gol ve asist krallığı burada.</p>';
  if(ui.tab==='sq'){const i=ui.side%S.T.length,t=T(i);b=seg('side',S.T.map((x,j)=>[j,esc(x.n)]),i)+`<h3>${C[t.coach].n}, ${t.form}</h3>`+pitch(t,{cond:freshMap(t),st:1})+chemBar(t)+str(t)+`<p><b>Yedekler:</b> ${t.bench.map(x=>plus(x)+P[x].s).join(', ')}</p>`+stat(t)}
  let bi=S.res.length;while(bi>0&&S.res[bi-1].auto)bi--;const bots=S.res.slice(bi);
  const other=bots.length?`<section class="pan"><h3>Diğer sahalarda</h3><p class="mut">Bilgisayarlar kendi aralarında oynadı.</p>${bots.map(r=>`<div class="fx"><span>${nmT(r.h)} ${dot(r.h)}</span><b>${r.g[0]}-${r.g[1]}</b><span>${dot(r.a)}${nmT(r.a)}</span></div>`).join('')}</section>`:'';
  return top+`<main class="wrap">${other}<section class="pan">${seg('tab',tabs,ui.tab)}${b}</section>${betRow()}${ui.tab==='st'?rankBox():''}<div class="row"><button class="btn grow" data-a="copy">Sonuçları kopyala</button>${!net.code||host()?`<button class="btn lt grow" data-a="again">Aynı kadrolarla yeni turnuva</button>`:''}${net.code?`<button class="btn lt grow" data-a="leave">Odadan çık</button>${host()?`<button class="btn lt grow" data-a="close">Odayı kapat</button>`:''}`:`<button class="btn lt grow" data-a="new">Yeni oyun</button>`}</div>${host()&&S.T.some(t=>!t.cpu&&t.u!==net.uid)?`<section class="pan"><h3>Oyundan ayrılan mı var?</h3><p class="mut">Takımını bilgisayara devredebilirsin.</p><div class="row">${S.T.map((t,i)=>!t.cpu&&t.u!==net.uid?`<button class="btn lt sm" data-a="tocpu" data-i="${i}">${dot(i)}${esc(t.n)}</button>`:'').join('')}</div></section>`:''}</main>`;
}
const freshMap=t=>Object.fromEntries(squad(t).map(id=>[id,fresh_(S,id)]));
/* ---------- Taktik ---------- */
const flagSide=k=>k===0?'Ev sahibi':'Deplasman';
const effTxt=a=>['hücum','orta saha','savunma'].map((n,i)=>a[i]>0.03?`${n} +`:a[i]<-0.03?`${n} −`:'').filter(Boolean).join(', ');
// t: üzerinde çalışılan takım, live: maç içi, opp: rakip ilk 11
function tactics(t,live,opp){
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
  return tabs+`<div><h3>${c.n}</h3>${coachInfo(c)}</div>${pitch(t,{sel:typeof ui.sel==='number'?ui.sel:null,cond:live?t.cond:freshMap(t),st:!live})}
  <div class="row">${t.bench.map(id=>`<button class="btn lt sm" ${live||okP(S,id)?'':'disabled'} data-a="bench" data-i="${id}" aria-pressed="${ui.sel==='b'+id}" style="${ui.sel==='b'+id?'box-shadow:inset 0 0 0 3px var(--red)':''}">${plus(id)}${P[id].s} <span class="mut">${P[id].o} ${POSN[P[id].pos[0]]}${live&&t.late===id&&M.p<2?', 2. yarıda girebilir':''}${!live&&!okP(S,id)?', '+whyP(S,id):(c=>c<98?`, %${c}`:'')(Math.round(live?t.cond?.[id]??t.c0?.[id]??100:fresh_(S,id)))}</span></button>`).join('')||'<span class="mut">Yedek kalmadı.</span>'}</div>
  ${live&&t.subl?.length?`<div class="pend"><b>Bekleyen değişiklikler</b>${t.subl.map(([o,i],n)=>`<div class="row"><span class="grow">${P[i].s} girecek, ${P[o].s} çıkacak</span><button class="btn sm" data-a="unsub" data-i="${n}">Geri al</button></div>`).join('')}</div>`:''}
  <p class="mut">${live?`Değişiklik için sahadaki oyuncuya, sonra yedeğe dokun. Oyuna devam edene kadar hiçbiri kesinleşmez. Kalan hak: ${MAXSUB-t.subs}. İsmin altındaki çubuk enerjiyi gösterir.`:'Yer değiştirmek için iki oyuncuya sırayla dokun. Yedekle de değişir. İsmin altındaki çubuk maça kaç enerjiyle başlayacağını gösterir. Yedek listesindeki ilk 9 sağlam oyuncu maça gider.'}</p>${chemBar(t)}${live?'':str(t)}
  <label for="form2">Diziliş (favori: ${c.f.join(', ')})</label><select id="form2" data-a="form2">${Object.keys(F).map(f=>`<option ${f===t.form?'selected':''}>${f}</option>`).join('')}</select>`;
}
const humans=f=>[0,1].filter(k=>!T(sides(f)[k]).cpu);
// Rakip kadrosu yalnızca görüntülenir, dokunulamaz
const scout=i=>{const t=T(i),c=C[t.coach];return`<details class="pan"><summary>Rakibi incele: ${c.n}, ${t.form}</summary><div style="pointer-events:none;display:grid;gap:12px;padding-top:12px" inert>${coachInfo(c)}${pitch(t)}${chemBar(t)}${str(t)}</div></details>`};
const refCard=f=>{const [n,k]=refOf(f);return`<section class="pan"><div class="row sp"><h3>Hakem: ${n}</h3><span class="tg ${k>3?'r':k<3?'g':''}">${REFN[k]}</span></div><p class="mut">${REFT[k]}</p></section>`};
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
  return`<main class="wrap"><div class="row sp"><h2>${f.fin?'Final hazırlığı':'Maç hazırlığı'}</h2><button class="btn lt sm" data-a="hub">Geri</button></div>${!net.code&&hs.length>1?seg('side',[[0,nmT(f.h)],[1,nmT(f.a)]],k):''}<p>${f.fin?'Tarafsız saha':k?'Deplasmandasın':'Kendi sahandasın'}. <b>Rakip: ${nmT(o)}</b>, ${C[T(o).coach].n}</p>${refCard(f)}${bag(i,o,e)}${!net.code&&hs.length>1?'':scout(o)}<section class="pan" style="max-width:620px;width:100%;margin:auto">${tactics({...e,k:T(i).k},false,T(o).xi)}</section><button class="btn red" data-a="${net.code?'ready':'kick'}" style="position:sticky;bottom:12px">${net.code?'Hazırım':'Maç önüne geç'}</button></main>`}
/* ---------- Maç önü ve bahis ---------- */
const DUR={cut:20,ask:15,bet:45,look:12};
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
  const say=(k,mt=mt_,f=S.fx[mt.i])=>[mt.rw[k]?`<div class="note"><b>${nmT(sides(f)[k])} ödül kullandı: ${RW[mt.rw[k].k][0]}${mt.rw[k].id!=null?' ('+P[mt.rw[k].id].s+')':''}</b><span>${RW[mt.rw[k].k][1]}</span></div>`:'',mt.pn[k]?`<div class="note bad"><b>${nmT(sides(f)[k])} cezalı: ${PN[mt.pn[k]][0]}</b><span>${mt.cut?.[k]>=0?`${P[mt.cut[k]].s} yedekte başlıyor, ancak ikinci yarıda oyuna girebilir.`:PN[mt.pn[k]][1]}</span></div>`:''].join('');
  if(ph==='ask'){const q=net.code?(H.el.includes(my)&&H.b[my]==null?[my]:[]):H.el;
    act_=q.length?`<h3>${net.code?'Bahse katılıyor musun?':'Kimler bahse katılıyor?'}</h3>${q.map(i=>`<div class="row" style="flex-wrap:nowrap;gap:8px">${net.code?'':`<b style="flex:1">${nmT(i)}</b>`}<button class="btn sm red ${net.code?'grow':''}" data-a="join1" data-i="${i}" ${H.b[i]===1?'disabled':''}>${H.b[i]===1?'Katıldı':'Katılıyorum'}</button><button class="btn sm lt ${net.code?'grow':''}" data-a="join0" data-i="${i}" ${H.b[i]===0?'disabled':''}>${H.b[i]===0?'Katılmıyor':'Bu maç yok'}</button></div>`).join('')}<p class="mut">En çok bilen ödül, en az bilen ceza çarkına gider. En az iki kişi gerekir.${WG?' Bu hafta herkes oynamadığı bir maça bahis yapıyor, seninki aşağıda.':''}</p>`:`<p>${H.el.includes(my)?'Cevabın alındı. ':''}Bahse katılacaklar belli oluyor.</p>`}
  if(ph==='bet'){const i=bettor();act_=i>=0?`<h3>${net.code?'Bahsini yap':nmT(i)+' bahsini yapıyor'}</h3>${MK.map(([k,l])=>`<p>${l}</p>${seg('bt-'+k,mkOpt(k,o).map(([v,t])=>[v,`${t}<br><small>%${mkPct(o,k,v)}</small>`]),ui.bet[k]??-1)}`).join('')}<button class="btn red" data-a="lock" data-i="${i}">Bahsi kilitle</button><p class="mut">Boş bıraktıklarında çıkma ihtimali yüksek olan seçilir.</p>`:`<p>Bahisler yapılıyor.</p>`}
  const st=H.el.length?`<p class="mut">${H.el.map(i=>`${nmT(i)}: ${H.b[i]==null?'karar veriyor':H.b[i]===0?'katılmıyor':H.b[i]===1?(ph==='ask'?'katıldı':'bahis yapıyor'):'kilitledi'}`).join(' · ')}</p>`:'';
  const go=!net.code||host()||sides(f).includes(my)&&ph==='look'?`<button class="btn lt" data-a="goNow">${ph==='look'?'Hemen başlat':'Beklemeden başlat'}</button>`:'';
  const k=ui.ps,t=mt_.t[k],cond=Object.fromEntries(t.xi.filter(x=>x!=null).map(x=>[x,Math.min(100,X.s[k].cond[x]??100)]));
  return`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">${f.fin?'Final':WG?`Maç önü, ${WG.r}. hafta. ${H.as[my]!=null?'Bahis maçın':'Kadrolar'}`:'Maç önü'}</h2><div class="vs">${sides(f).map(i=>`<div><div style="width:64px;margin:auto">${shirt(T(i).k)}</div><h3>${nmT(i)}</h3></div>`).join(`<b class="cd" id="cd">${DUR[ph]}</b>`)}</div>
  <div class="odds">${[['Ev sahibi',KIT[T(f.h).k][0]],['Beraberlik','#8a8258'],['Deplasman',KIT[T(f.a).k][0]]].map(([l,c],q)=>`<div style="flex:${Math.max(30,o.w[q])}"><i style="background:${c}"></i><b>%${o.w[q]}</b><span>${f.fin&&q!==1?nmT(sides(f)[q/2]):l}</span></div>`).join('')}</div></div></header>
  <main class="wrap"><section class="pan">${act_}${st}${ph==='look'?'<p>Kadrolar açıklandı, maç birazdan başlıyor.</p>':''}${go}</section>${(WG?WG.ms:[mt_]).map(m=>say(0,m)+say(1,m)).join('')}${WG?`<section class="pan"><h3>Haftanın maçları</h3>${WG.ms.map(m=>{const q=S.fx[m.i];return`<div class="fx"><span>${nmT(q.h)} ${dot(q.h)}</span><b style="font-size:16px;white-space:nowrap">${m.odds.w.join('-')}</b><span>${dot(q.a)}${nmT(q.a)}</span></div>`}).join('')}<p class="mut">Ortadaki sayılar ev sahibi, beraberlik, deplasman ihtimali.</p></section>`:''}<div class="two"><section class="pan">${seg('ps',[0,1].map(q=>[q,nmT(sides(f)[q])]),k)}<h3>${C[t.coach].n}, ${t.form}</h3><div inert>${pitch({...t,k:T(sides(f)[k]).k},{cond,ov:X.s[k].ov})}</div><p><b>Yedekler:</b> ${t.bench.map(x=>P[x].s).join(', ')}</p></section>${refCard(f)}</div></main>`}
// İki takım da hazır: kadroları dondur, ödül ve cezaları işle, ihtimalleri hesapla
function setupA(mt){
  const f=S.fx[mt.i],sd=sides(f);mt.sq??={};mt.rw??={};mt.cpu=sd.map(i=>+!!T(i).cpu);
  mt.t=sd.map((i,k)=>{if(!mt.sq[k]){const t=fixT(T(i));fixXI(S,t,!!t.cpu);mt.sq[k]=snapT(S,t)}return mt.sq[k]});delete mt.sq;
  mt.rw=[0,1].map(k=>{const u=mt.rw[k],v=T(sd[k]).inv||[],j=u?v.indexOf(u.k):-1;if(j<0)return null;v.splice(j,1);return u});
  mt.pn=sd.map(i=>T(i).pen?.shift()||null);mt.cut={};for(const k of cutLeft(mt))if(mt.cpu[1-k])mt.cut[k]=topOut(mt.t[k])??-1}
function setupM(mt,N){
  const f=S.fx[mt.i];for(const k in mt.cut)if(!applyCut(S,mt.t[k],mt.cut[k]))mt.cut[k]=-1;
  mt.x=makeCtx(S,f,mt.t,mt.rw,mt.pn);
  mt.odds=makeOdds(mt.t,f.h,f.a,!!f.ko,{...mt.x,home:!f.fin},mt.cpu,N)}
function setupPre(){setupA(mt);if(cutLeft(mt).length){mt.el=[];mt.b={};mt.ph='cut'}else setupPre2()}
function setupPre2(){setupM(mt);const sd=sides(S.fx[mt.i]);
  mt.el=S.T.map((_,i)=>i).filter(i=>!T(i).cpu&&!sd.includes(i));mt.b={};mt.ph=mt.el.length?'ask':'look'}
// Haftanın bütün maçları hazır: herkese oynamadığı bir maç bahis maçı olur
function setupWeek(){WG.ms.forEach(setupA);if(WG.ms.some(m=>cutLeft(m).length)){WG.as={};WG.el=[];WG.b={};WG.ph='cut'}else setupWeek2()}
function setupWeek2(){for(const m of WG.ms)setupM(m,40);WG.as={};WG.el=[];WG.b={};S.T.forEach((t,i)=>{if(t.cpu)return;const c=WG.ms.map((_,j)=>j).filter(j=>!sides(S.fx[WG.ms[j].i]).includes(i));const hm=c.filter(j=>humans(S.fx[WG.ms[j].i]).length),l=hm.length?hm:c;if(l.length){WG.as[i]=l[(i+WG.r)%l.length];WG.el.push(i)}});WG.ph='ask'}

const goMatch=()=>{const H=BH();for(const i of H.el)if(H.b[i]===1)H.b[i]=favPick(oddsOf(i));H.ph='go';if(WG)WG.go=1;for(const m of WG?WG.ms:[mt])m.seed=Math.random()*2**31|0};
function preStep(){const H=BH();if(H.ph==='cut')return cutStep();if(H.ph==='ask'&&H.el.every(i=>H.b[i]!=null))joined().length?H.ph='bet':goMatch();else if(H.ph==='bet'&&!H.el.some(i=>H.b[i]===1))goMatch()}
// Ortak yazım: odada mut, tek telefonda doğrudan
const both=fn=>{if(net.code)return mut(fn);if(fn()!==false){S.om=mt;if(mt?.seed!=null&&S.v==='pre')return begin();save();draw()}};
const inPre=(i,ph)=>preOn()&&bid()===i&&(!ph||BH().ph===ph);
function preTick(){
  weekTick();if(vw()!=='pre'||!preOn()){ui.pt=null;return}
  const key=phKey(),now=Date.now(),mi=bid(),ph=BH().ph,my=me();if(ui.pt?.key!==key){if(ui.pt?.key?.split('bet')[0]!==key.split('bet')[0]||!net.code)ui.bet=ph==='bet'?{}:ui.bet;ui.pt={key,t:now,own:0,f:0}}
  const u=ui.pt,left=DUR[ph]-(now-u.t)/1000,e=$('#cd');if(e)e.textContent=Math.max(0,Math.ceil(left));if(left>0)return;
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
function weekRem(){if(!net.code||S.v!=='hub'||S.win||WG)return null;const n=S.res.length,f=S.fx[n];if(!f||f.fin||!f.r||(mt&&mt.i===n&&(mt.ph||Object.keys(mt.ready).length)))return null;const L=[];for(let i=n;i<S.fx.length&&S.fx[i].r===f.r&&!S.fx[i].fin;i++)L.push(i);return L.filter(i=>humans(S.fx[i]).length).length>1?{r:f.r,L}:null}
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
  const b=settleWeek(S,g,Ms);if(b)S.res[g.ms[g.ms.length-1].i].bet=b;autoBots()}
function vWeek(){const g=WG,h=host(),my=myPrep();
  const row=(m,j)=>{const f=S.fx[m.i],w=[0,1].filter(k=>!T(sides(f)[k]).cpu&&!m.ready[k]),hu=humans(f).length;let st='',bt='';
    if(!g.go)st=!hu?'Bilgisayar maçı':w.length?'Bekleniyor: '+w.map(k=>nmT(sides(f)[k])).join(', '):'Hazır';else if(m.fin||!hu){const q=simFull(m,true);st=`Bitti ${q.T[0].g}-${q.T[1].g}${q.pen?` (pen. ${q.pen.join('-')})`:''}`}else{st='Oynanıyor';bt=`<button class="btn sm" data-a="watch" data-i="${m.i}">${m===mt?'Maça dön':'İzle'}</button>`}
    return`<div class="wr"><div><b>${dot(f.h)}${nmT(f.h)} - ${dot(f.a)}${nmT(f.a)}</b><span>${st}</span></div>${bt}</div>`};
  return`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">${g.r}. hafta, maçlar aynı anda</h2><div style="padding:6px 0">${g.ms.map(row).join('')}</div>${!g.go&&my?'<button class="btn red" style="width:100%" data-a="prep">Maça hazırlan</button>':g.go?'<p>Son maç bitince puan durumu ve bahis çarkı gelir.</p>':'<p>Herkes hazır olunca maç önü açılır.</p>'}${h?`<button class="btn lt" style="width:100%;margin-top:10px" data-a="${g.go?'endWeek':'force'}">${g.go?'Bitmeyen maçları sonuçlandır':'Beklemeden başlat'}</button>`:''}</div></header>`}
/* ---------- Bahis sonucu ve çark ---------- */
const WC=['#d91e18','#ffd21c','#1f5fd0','#fffdf3','#23894a','#ff8a00','#7a35b8','#35c4d8'];
function wheel(items,at,delay,res){const n=items.length,a=360/n,to=360*6-(at+.5)*a,pt=(q,R)=>[50+Math.sin(q*Math.PI/180)*R,50-Math.cos(q*Math.PI/180)*R].map(v=>v.toFixed(2));
  return`<div class="wh"><svg viewBox="-3 -8 106 111" role="img" aria-label="Çark: ${esc(res.replace(/&#\d+;/g,''))}"><g class="spin" style="--to:${to}deg;animation-delay:${delay}s">${items.map((t,i)=>{const [x,y]=pt(i*a,49),[u,v]=pt((i+1)*a,49);return`<path d="M50 50L${x} ${y}A49 49 0 ${a>180?1:0} 1 ${u} ${v}z" fill="${WC[i%WC.length]}" stroke="#15130a" stroke-width="1"/><text transform="rotate(${(i+.5)*a} 50 50) translate(50 5) rotate(90)" x="0" y="1.8" font-size="${Math.min(5.6,66/t.replace(/&#\d+;/g,'x').length).toFixed(1)}" font-weight="700" fill="${['#ffd21c','#fffdf3','#35c4d8','#ff8a00'].includes(WC[i%WC.length])?'#111':'#fff'}">${t}</text>`}).join('')}</g><circle cx="50" cy="50" r="6" fill="#15130a"/><path d="M44-7h12L50 7z" fill="#15130a" stroke="#fff"/></svg><b class="late" style="animation-delay:${delay+4}s">${res}</b></div>`}
const rankBox=()=>{const L=betRank(S);return L.length?`<section class="pan"><h3>Bahis krallığı</h3><table><tr><th>Menajer</th><th>Kupon</th><th>Doğru</th></tr>${L.map((x,q)=>`<tr><td>${q===0&&L[1]?.n!==x.n?'👑 ':''}${dot(x.i)}${nmT(x.i)}</td><td>${x.k}</td><td><b>${x.n}</b></td></tr>`).join('')}</table></section>`:''};
const betKing=()=>{const L=betRank(S);if(!L.length||!L[0].n)return'';const w=L.filter(x=>x.n===L[0].n&&x.k===L[0].k);return`Bahis kralı: ${w.map(x=>T(x.i).n).join(' ve ')}, ${L[0].n} doğru`};
function vWheel(){
  const x=S.res[ui.wh],b=x.bet,ids=Object.keys(b.sc).sort((a,c)=>b.sc[c]-b.sc[a]);let h='',d0=.4;
  if(b.w!=null){
    if(b.tw.length>1||b.tl.length>1){h+=`<section class="pan"><h3>Eşitlik var, isimler için çark dönüyor</h3><div class="whs">${b.tw.length>1?wheel(b.tw.map(nmT),b.tw.indexOf(b.w),d0,'Kazanan: '+nmT(b.w)):''}${b.tl.length>1?wheel(b.tl.map(nmT),b.tl.indexOf(b.l),d0,'Kaybeden: '+nmT(b.l)):''}</div></section>`;d0+=4.6}
    h+=`<section class="pan"><h3>${d0>1?'Ödül ve ceza çarkı':`Kazanan ${nmT(b.w)}, kaybeden ${nmT(b.l)}`}</h3><div class="whs">${wheel(Object.values(RW).map(v=>v[0]),Object.keys(RW).indexOf(b.rw),d0,`${nmT(b.w)}: ${RW[b.rw][0]}`)}${wheel(Object.values(PN).map(v=>v[0]),Object.keys(PN).indexOf(b.pn),d0,`${nmT(b.l)}: ${PN[b.pn][0]}`)}</div><p class="late mut" style="animation-delay:${d0+4.3}s"><b>Ödül.</b> ${RW[b.rw][1]} ${nmT(b.w)} bunu istediği maçta kullanır.<br><b>Ceza.</b> ${PN[b.pn][1]} ${nmT(b.l)} sıradaki maçına bununla çıkar.</p></section>`}
  else h=`<section class="pan"><p>${ids.length<2?'Tek kişi katıldığı için kazanan ve kaybeden yok.':'Herkes aynı sayıda bildi, kazanan ve kaybeden yok.'}</p></section>`;
  return`<main class="wrap"><h2>Bahis sonucu</h2>${h}${b.wk?ids.map(i=>{const q=b.it[i],y=S.fx[q.f],z=S.res[q.f];return`<section class="pan"><div class="row sp"><h3>${nmT(i)}: ${b.sc[i]} doğru</h3><span class="mut">${nmT(y.h)} ${z.g[0]}-${z.g[1]} ${nmT(y.a)}</span></div><p>${MK.map(([k,l])=>{const ok=b.pk[i][k]===q.tr[k];return`<span class="tg ${ok?'g':''}" style="margin-bottom:5px">${ok?'✓':'✗'} ${l.replace(/ (olur|çıkar|gider) m[iı]\?| mu\?/,'')}: ${mkOpt(k,q).find(v=>v[0]===b.pk[i][k])?.[1]}</span>`}).join('')}</p></section>`}).join(''):`<section class="pan" style="overflow-x:auto"><table><tr><th>${nmT(x.h)} ${x.g[0]}-${x.g[1]} ${nmT(x.a)}</th><th>Sonuç</th>${ids.map(i=>`<th>${nmT(i)}</th>`).join('')}</tr>${MK.map(([k,l])=>{const nmO=v=>mkOpt(k,b).find(q=>q[0]===v)?.[1];return`<tr><td>${l}</td><td>${nmO(b.tr[k])}</td>${ids.map(i=>`<td style="${b.pk[i][k]===b.tr[k]?'font-weight:700;color:var(--ok)':'color:var(--mut)'}">${nmO(b.pk[i][k])}</td>`).join('')}</tr>`}).join('')}<tr><td><b>Doğru</b></td><td></td>${ids.map(i=>`<td><b>${b.sc[i]}</b></td>`).join('')}</tr></table></section>`}${rankBox()}<button class="btn red" data-a="whOk">Devam et</button></main>`}
/* ---------- Transfer dönemi ---------- */
const optP=(ids,sel)=>['K','D','O','F'].map(g=>{const a=ids.filter(x=>P[x].g===g).sort((x,y)=>P[y].o-P[x].o);return a.length?`<optgroup label="${{K:'Kaleci',D:'Defans',O:'Orta saha',F:'Forvet'}[g]}">${a.map(x=>`<option value="${x}" ${x===sel?'selected':''}>${pst(S,x).inj?'✚ ':''}${P[x].o} ${P[x].n} (${P[x].pos.map(q=>POSN[q]).join(' ')})${okP(S,x)?'':', '+whyP(S,x)}</option>`).join('')}</optgroup>`:''}).join('');
const selP=(k,l,ids)=>`<label for="w${k}">${l}</label><select id="w${k}" data-a="wsel" data-k="${k}"><option value="">Seç</option>${optP(ids,ui.w[k])}</select>`;
const winWho=()=>{const w=S.win;return w.st===0?S.T.findIndex((t,i)=>!t.cpu&&!w.done[i]):w.of?w.of.to:w.ord[w.at]};
function vWin(){
  const w=S.win;let who=winWho();if(net.code&&w.st===0&&me()>=0&&!w.done[me()])who=me();const my=!net.code||who===me(),t=T(who);let h='';
  if(w.st===0)h=my?`<h3>${net.code?'Serbest oyuncularla değişim':nmT(who)+': serbest değişim'}</h3><p>Bir oyuncu bırakıp havuzdan bir oyuncu alabilirsin.</p>${selP('g','Bırakacağın oyuncu',squad(t))}${selP('w','Alacağın oyuncu',freeP(S).map(p=>p.id))}<div class="row"><button class="btn red grow" data-a="wFree" data-i="${who}">Değiştir</button><button class="btn lt grow" data-a="wPass" data-i="${who}">Değişiklik yok</button></div>`:`<h3>Serbest oyuncularla değişim</h3><p>Bekleniyor: ${S.T.map((x,i)=>x.cpu||w.done[i]?'':nmT(i)).filter(Boolean).join(', ')}</p>`;
  else if(w.of){const o=w.of,give=who===o.a?o.g:o.w,get=who===o.a?o.w:o.g,ot=who===o.a?o.b:o.a;const card=x=>`<div class="li"><div><div class="ov"><span>${P[x].o}</span><i style="background:${flag(P[x].nat)}"></i></div><div><b>${plus(x)}${P[x].n}</b><div class="mut">${P[x].pos.map(q=>POSN[q]).join(' ')} · ${DURN[dur(P[x])]} · Enerji %${fresh_(S,x)}${okP(S,x)?'':' · '+whyP(S,x)}</div></div><span></span></div></div>`;
    h=`<h3>${nmT(ot)}, ${my&&net.code?'sana':nmT(who)+' takımına'} teklif yaptı</h3><p>${my?'Gelecek oyuncu':'Verdiği'}</p>${card(get)}<p>${my?'Gidecek oyuncu':'İstediği'}</p>${card(give)}${my?(ui.w.c?`${selP('g','Vereceğin oyuncu',squad(t))}${selP('w','İsteyeceğin oyuncu',squad(T(ot)))}<div class="row"><button class="btn red grow" data-a="wCnt">Karşı teklifi yolla</button><button class="btn lt grow" data-a="wC">Vazgeç</button></div>`:`<div class="row"><button class="btn red grow" data-a="wYes">Kabul et</button><button class="btn lt grow" data-a="wNo">Reddet</button></div><button class="btn lt" data-a="wC">Karşı teklif yap</button>`):`<p class="mut">${nmT(who)} karar veriyor.</p>`}`}
  else{const os=S.T.map((_,i)=>i).filter(i=>i!==who);if(!os.includes(ui.w.b))ui.w.b=os[0];
    h=my?`<h3>${net.code?'Takas sırası sende':'Takas sırası: '+nmT(who)}</h3><p>Hangi takımla?</p>${seg('wb',os.map(i=>[i,nmT(i)]),ui.w.b)}${selP('g','Vereceğin oyuncu',squad(t))}${selP('w','İstediğin oyuncu',squad(T(ui.w.b)))}<div class="row"><button class="btn red grow" data-a="wOff">Teklif et</button><button class="btn lt grow" data-a="wPass" data-i="${who}">Takas istemiyorum</button></div>`:`<h3>Takas sırası: ${nmT(who)}</h3><p>Teklif hazırlıyor ya da pas geçecek.</p>`}
  const lg=w.log.map(q=>q.length===3?`${nmT(q[0])}: ${P[q[1]].s} gitti, ${P[q[2]].s} geldi.`:q[4]?`${nmT(q[0])} ve ${nmT(q[3])}: ${P[q[1]].s} karşılığı ${P[q[2]].s} teklifi reddedildi.`:`Takas tamam: ${P[q[1]].s} ${nmT(q[3])} takımına, ${P[q[2]].s} ${nmT(q[0])} takımına.`);
  return`<header class="hero" style="background:var(--k);color:#fff"><div><h2 style="color:var(--sun)">Transfer dönemi</h2><p>${w.r}. hafta bitti. ${w.st?'Kimse takas istemeyene kadar sürer.':'Önce serbest oyuncular, sonra menajerler arası takas.'}</p></div></header><main class="wrap"><div class="two"><section class="pan">${h}${host()&&!my&&!t.cpu?`<button class="btn lt" data-a="wSkip" data-i="${who}">${nmT(who)} yoksa onu atla</button>`:''}</section><section class="pan"><h3>Olanlar</h3>${lg.map(x=>`<p>${x}</p>`).join('')||'<p class="mut">Henüz hareket yok.</p>'}${net.code?'<button class="btn lt" data-a="leave">Odadan çık</button>':''}</section></div></main>`}
const wdo=fn=>{const r0=S.win?.r;ui.w={b:ui.w.b};both(()=>{if(!S.win||S.win.r!==r0)return false;if(fn()===false)return false;stepWin(S);if(!S.win)autoBots()})};
/* ---------- Maç ekranı ---------- */
let M=null,vis=null,raf=0,rv=null;
/* Gol tekrarı: her gol o anki kadrolarla yakın kameradan yeniden oynatılır */
const golList=()=>M?M.log.filter(o=>o.k==='goal'&&o.rp):[];
function playRep(n){const L=golList(),o=L[n];if(!o){rv=null;ui.rn=null;ctl();$('#say').textContent='Maç bitti.';$('#say').className='say';return}
  ui.rn=n;const q=o.rp,R={...M,pw:null,T:M.T.map((s,k)=>({...s,xi:q.L[k].xi,form:q.L[k].form,roles:null}))};rv=makeView({M:()=>R,kit:i=>KIT[side(i).k],gk:i=>SHC[i?9:8],show(){},gate:()=>false,minute:()=>[],pen:()=>null});rv.replay(q);
  const e=$('#say');e.className='say goal';e.textContent=`${o.m}' ${P[q.sh].n}${q.as!=null?', asist '+P[q.as].s:''}${q.kind==='pen'?' (penaltı)':''}`;ctl()}
const side=i=>S.T[M.T[i].i];
function statBox(){const [a,b]=M.T,tot=a.pos+b.pos||1,p=Math.round(a.pos/tot*100);
  return`<div class="st">${[['Topla oynama',p,100-p,'%'],['Şut',a.sh,b.sh],['İsabetli şut',a.on,b.on],['Gol beklentisi',a.xg.toFixed(1),b.xg.toFixed(1)],['Korner',a.cor,b.cor],['Faul',a.foul,b.foul]].map(([l,x,y,u=''])=>{const s=+x + +y||1;return`<b>${u}${x}</b><span>${l}</span><b>${u}${y}</b><div class="bb"><i style="width:${(+x/s*100)||50}%;background:${KIT[side(0).k][0]}"></i><i style="width:${(+y/s*100)||50}%;background:${KIT[side(1).k][0]}"></i></div>`}).join('')}</div>`}
const rateBox=()=>{const mm=motm(M);return`<p><b>Maçın adamı: ${P[mm.id].n}</b> (${Math.min(10,mm.v).toFixed(1)})</p><div class="two" style="grid-template-columns:repeat(2,minmax(0,1fr))">${M.T.map((s,i)=>`<table><tr><th>${dot(s.i)}${nmT(s.i)}</th><th>Puan</th></tr>${[...s.xi.filter(x=>x!=null),...s.off].map(id=>`<tr><td>${plus(id)}${P[id].s}</td><td><b>${clamp(s.r[id]??6.4,3,10).toFixed(1)}</b></td></tr>`).join('')}</table>`).join('')}</div>`};
// Maç sırasında emoji tepkisi: kaydedilmez, anlık bağlantıdan yayılır
const EMO=[['👏','Alkış'],['😂','Gülme'],['😱','Şok'],['🔥','Ateş'],['😡','Kızgın'],['😭','Ağlama'],['🤌','Efsane']];let emoT=0;
function emoFly(e,w){const c=$('#cv')?.parentElement;if(!c||!EMO[e]||c.querySelectorAll('.fly').length>18)return;const x=document.createElement('div');x.className='fly';x.style.left=8+Math.random()*70+'%';const b=document.createElement('span'),n=document.createElement('small');b.textContent=EMO[e][0];n.textContent=S.T[w]?.n||'İzleyici';x.append(b,n);c.append(x);setTimeout(()=>x.remove(),2600)}
function vMatch(){
  const f=S.fx[net.code?ui.mi:S.res.length];
  return`<main class="wrap"><div class="score"><div><div style="width:42px;margin:auto">${shirt(side(0).k)}</div><div class="n">${esc(side(0).n)}</div>${f.fin?'':'<div style="font-size:13px">Ev sahibi</div>'}</div><div><div class="big" id="sc"></div><div id="mn" style="font-weight:700"></div></div><div><div style="width:42px;margin:auto">${shirt(side(1).k)}</div><div class="n">${esc(side(1).n)}</div>${f.fin?'':'<div style="font-size:13px">Deplasman</div>'}</div></div>
  <div class="two"><div style="display:grid;gap:12px"><div style="position:relative"><canvas id="cv" role="img" aria-label="Maçın iki boyutlu canlı görünümü"></canvas><div id="lov" hidden></div><div id="pick" hidden></div><button class="cam" data-a="cam">${ui.full?"Yakın çekim":"Tüm saha"}</button></div>${net.code?`<div class="emo">${EMO.map(([e,l],i)=>`<button data-a="emo" data-i="${i}" aria-label="${l}">${e}</button>`).join('')}</div>`:''}<div class="say" id="say" aria-live="polite"></div><div id="ctl"></div><div id="lt"></div></div>
  <div style="display:grid;gap:12px" id="rt"></div></div></main>`;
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
function others(){
  if(!WG||!net.code||!M)return[];const pr=live()?net.ch.peers().map(p=>p.presence).filter(q=>q&&q.c===net.code&&Number.isFinite(q.n)):[];
  return WG.ms.filter(m=>m.i!==ui.mi&&m.seed!=null).map(m=>{const f=S.fx[m.i],n=m.fin?1e9:humans(f).length?Math.max(0,...pr.filter(q=>q.mi===m.i&&q.s===m.seed).map(q=>q.n)):vis?.end?1e9:M.n||0;
    const key=JSON.stringify([m.seed,m.stops,m.cmd,m.pk]);let c=sims[m.i];const sv=mt;mt=m;
    try{if(!c||c.key!==key){const top=c?.seed===m.seed?c.top:0;c=sims[m.i]={key,seed:m.seed,top,M:mkM(f)}}c.top=Math.max(c.top,n);if(!c.top)return null;const x=c.M;
      while(!x.done){if(x.pw){const q=pkQ(x),z=pkNeed(x,q);if((z.z||z.k)&&!m.fin)break;resolvePen(x,q.z,q.k);continue}if(atGate(x)){if(!m.fin&&![0,1].every(s=>T(x.T[s].i).cpu||mt.cmd[x.n]?.[s]))break;applyGate(x);continue}if(x.n>=c.top)break;step(x)}
      return{i:m.i,h:f.h,a:f.a,g:x.T.map(s=>s.g),m:x.done?'Bitti':Math.min(x.m,LIM[x.p])+"'"}}finally{mt=sv}}).filter(Boolean)}
function liveRows(){const mi=net.code?ui.mi:S.res.length,f=S.fx[mi];if(!f||f.fin||!M||!vis)return null;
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
setInterval(()=>{if(!document.hidden)liveTb()},1500);
function ctl(){
  if(!$('#ctl'))return;const end=vis.end;if(end){const n=golList().length;$('#ctl').innerHTML=rv?`<div class="row"><button class="btn grow" data-a="repN">${ui.rn+1<n?`Sonraki gol (${ui.rn+1}/${n})`:'Tekrarı bitir'}</button><button class="btn lt grow" data-a="repX">Kapat</button></div>`:`<div class="row">${n?`<button class="btn grow" data-a="rep">Golleri izle (${n})</button>`:''}<button class="btn red grow" data-a="finish">Devam et</button></div>`;return}
  if(net.code&&!end){const k=mySide(),g=ui.gate,seated=k>=0;let h='';
    if(g!=null){const w=[0,1].filter(s=>!side(s).cpu&&!mt.cmd[g]?.[s]);
      h=`<div class="pan" style="text-align:center"><h3>${M.g===g?(M.p===2?'Devre arası':'Uzatma öncesi'):'Taktik molası'}</h3><b class="cd gcd" style="font-size:44px">${gLeft()}</b>${w.includes(k)?`<p>Değişikliklerini yap ve kaydet. Süre bitince ekranda ne seçiliyse o geçerli olur.</p><button class="btn red" data-a="go">Kaydet</button>`:`<p>${seated?'Kaydettin. ':''}${w.length?`Bekleniyor: ${w.map(s=>esc(side(s).n)).join(', ')}`:'Maç devam ediyor.'}</p>`}</div>`}
    else{const left=seated?3-(mt.used[k]||0):0,pend=mt.stops.some(n=>!M.gp.includes(n));
      h=`<div style="display:grid;gap:10px">${seated||host()?seg('nspd',[[1,'1x'],[2,'2x'],[5,'5x'],[10,'10x']],mt.spd):''}${seated?`<button class="btn red" data-a="stop" ${left&&!pend?'':'disabled'}>${pend?'Top dışarı çıkınca mola başlayacak':`Taktik molası iste (${left} hak)`}</button>`:`<p class="mut">Bu maçı izliyorsun.</p>${WG?'<button class="btn lt" data-a="unwatch">İzlemeyi bırak</button>':''}`}</div>`}
    $('#ctl').innerHTML=h;return}
  $('#ctl').innerHTML=end?`<button class="btn red" style="width:100%" data-a="finish">Devam et</button>`:`<div style="display:grid;gap:10px">${seg('spd',[[1,'1x'],[2,'2x'],[5,'5x'],[10,'10x']],ui.spd)}<div class="row"><button class="btn grow" data-a="pause">${ui.run?'Durdur':'Devam'}</button>${M.T.some(t=>!t.cpu)?`<button class="btn red grow" data-a="tac" ${ui.tacQ?'disabled':''}>${ui.tac?`Kaydet <span class="gcd">${gLeft()}</span>`:ui.tacQ?'Top çıkınca açılacak':'Taktik'}</button>`:''}<button class="btn lt grow" data-a="skip">Sona git</button></div></div>`;
}
const betBox=()=>{const g=WG&&mt?WG:null,b=g?g.b:mt?.b,o=mt?.odds,ids=o?Object.keys(b||{}).filter(i=>b[i]&&typeof b[i]==='object'&&(!g||g.ms[g.as[i]]===mt)):[];return ids.length?`<details class="pan"><summary>Bahisler (${ids.length} kişi)</summary>${ids.map(i=>`<p><b>${nmT(i)}:</b> ${MK.map(([k])=>k==='p'?(b[i].p?'Penaltı olur':'Penaltı yok'):k==='r'?(b[i].r?'Kırmızı çıkar':'Kırmızı yok'):k==='v'?(b[i].v?'VAR var':'VAR yok'):mkOpt(k,o).find(q=>q[0]===b[i][k])[1]+(k==='g'?' gol':k==='c'?' kart':'')).join(', ')}</p>`).join('')}</details>`:''};
const gBar=a=>`<div class="gbar"><span>Kalan süre <b class="cd gcd">${gLeft()}</b></span><button class="btn red sm" data-a="${a}">Kaydet</button></div>`;
function rt(){
  const e=$('#rt');if(!e)return;
  if(net.code&&ui.gate!=null&&E&&mySide()>=0&&!mt.cmd[ui.gate]?.[mySide()]){e.innerHTML=`<section class="pan">${gBar('go')}${tactics({...E,k:side(mySide()).k},true,M.T[1-mySide()].xi)}</section>`;return}
  if(ui.tac){const s=Es[ui.side];e.innerHTML=`<section class="pan">${gBar('tac')}${M.T.every(t=>!t.cpu)?seg('side',[0,1].map(i=>[i,esc(side(i).n)]),ui.side):''}${tactics({...s,k:side(ui.side).k},true,M.T[1-ui.side].xi)}</section>`;return}
  e.innerHTML=`${vis.end?`<section class="pan">${rateBox()}</section>`:''}<section class="pan"><h3>İstatistik</h3><div id="sx">${statBox()}</div></section>${betBox()}<section class="pan"><h3>Anlatım</h3><div class="log" id="lg">${vis.shown.slice().reverse().map(logRow).join('')}</div></section>`;
}
const kls=o=>o.k==='goal'||(o.k==='pk'&&o.ok)?'goal':['var','varno','pen','red','inj','out5'].includes(o.k)?'var':'';
const logRow=o=>`<div class="${kls(o)}"><b>${o.m}'</b><span>${o.s>=0?dot(M.T[o.s].i):''}${o.t}</span></div>`;
function sb(){if($('#sc')){$('#sc').textContent=vis.sc.join(' - ');$('#mn').textContent=(vis.end?'Maç bitti':vis.m+"'")+(vis.pens?`, pen. ${vis.pens.join('-')}`:'')}}
function show(o){vis.shown.push(o);vis.sc=o.sc;if(o.pens)vis.pens=o.pens;vis.m=o.m;const e=$('#say');if(e){e.textContent=o.t;e.className='say '+kls(o)}
  if(o.k==='goal'){liveTb();lovShow()}
  const l=$('#lg');if(l)l.insertAdjacentHTML('afterbegin',logRow(o));const x=$('#sx');if(x)x.innerHTML=statBox();sb();
  if(o.k==='end'){vis.end=true;ui.tacQ=0;const v=$('#lov');if(v)v.hidden=true;liveTb();ctl();rt();if(net.code)result()}}
// Mola anı geldi: top taca çıkar, sonra taktik ekranı açılır
function ballOut(){vis.outN=M.n;vis.throwOut();const e=$('#say');if(e){e.className='say';e.textContent='Top taca çıktı, taktik molası başlıyor.'}}
function startVis(){
  vis=makeView({M:()=>M,kit:i=>KIT[side(i).k],gk:i=>SHC[i?9:8],show,
    gate(){
      if(!net.code){if(!ui.tacQ)return false;vis.gateReset();if(vis.outN!==M.n){ballOut();return true}ui.tacQ=0;act.tac();return true}
      if(!atGate(M))return false;
      if(!resolved(M.n)){vis.gateReset();if(M.g!==M.n&&vis.outN!==M.n&&ui.gate!==M.n){ballOut();return true}if(ui.gate!==M.n)openGate(M.n);return true}
      const a=M.log.length;applyGate(M);ui.gate=null;E=null;ctl();rt();liveTb();for(const o of M.log.slice(a))vis.q.push({say:o,d:900});if(vis.outN===M.n)vis.throwIn();return false},
    pen:penTurn,
    minute(){const ev=step(M);save();if(net.code)myPace();vis.m=M.m>LIM[M.p]?LIM[M.p]+'+'+(M.m-LIM[M.p]):M.m;sb();return ev}});
  Object.assign(vis,{shown:[...M.log],sc:M.T.map(s=>s.g),pens:M.pen,m:M.m,end:M.done,full:ui.full});vis.start();
  sb();ctl();rt();liveTb();if(vis.end)$('#say').textContent='Maç bitti.';
  cancelAnimationFrame(raf);let last=performance.now();
  const loop=n=>{if(vw()!=='match'||!$('#cv')||!M)return;const sp=net.code?(mt?.spd||1)*pace():ui.spd,dt=Math.min(net.code?200:60,n-last);last=n;if(rv){rv.adv(dt);if(rv.over)playRep(ui.rn+1);else rv.paint($('#cv'),dt);raf=requestAnimationFrame(loop);return}if(net.code?!vis.end:ui.run&&!ui.tac&&!vis.end)vis.adv(dt*sp);if(vis)vis.paint($('#cv'),dt*Math.sqrt(sp));raf=requestAnimationFrame(loop)};raf=requestAnimationFrame(loop);
}
/* ---------- Penaltı: köşe seçimi ---------- */
const pkNeed=(m,q)=>{const s=m.pw.s;return{z:!mt.cpu[s]&&q.z==null,k:!mt.cpu[1-s]&&q.k==null,q}};
const pkQ=m=>mt.pk?.[m.n]||{};
function pickUI(role,left,who){const e=$('#pick');if(!e)return;const key=role+who;if(e.dataset.k!==key||e.hidden){e.dataset.k=key;e.hidden=false;
    e.innerHTML=role?`<div class="pt"><b>${who}: ${role==='z'?'hangi köşeye vuracaksın?':'hangi köşeye atlayacaksın?'}</b><span id="pl"></span></div>${['Sol','Orta','Sağ'].map((t,i)=>`<button data-a="pz" data-v="${role}" data-i="${i}">${t}</button>`).join('')}`:`<div class="pt"><b>${who}</b><span id="pl"></span></div>`;if(role)navigator.vibrate?.(60)}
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
const atGate=m=>m.n>0&&!m.done&&!m.gp.includes(m.n)&&(m.g===m.n||mt.stops.includes(m.n));
const resolved=n=>[0,1].every(s=>side(s).cpu||mt.cmd[n]?.[s]);
function applyGate(m){
  const n=m.n;m.gp.push(n);
  [0,1].forEach(s=>{const c=mt.cmd[n]?.[s];if(c&&!c.skip)applyCmd(m,s,c)});
}
const mkM=f=>{const t=mt.t||[fixT(T(f.h)),fixT(T(f.a))],m=newMatch(t[0],f.h,t[1],f.a,!!f.ko,mt.seed,!f.fin,mt.x);m.T.forEach((s,k)=>s.cpu=mt.cpu[k]);return m};
function buildTo(n){
  const f=S.fx[ui.mi];M=mkM(f);
  while(!M.done){if(M.pw){const q=pkQ(M),z=pkNeed(M,q);if(z.z||z.k)break;resolvePen(M,q.z,q.k);continue}if(atGate(M)){if(!resolved(M.n))break;applyGate(M);continue}if(M.n>=n)break;step(M)}
  ui.gate=null;E=null;
}
const lastGate=()=>Math.max(0,...Object.keys(mt.cmd).map(Number).filter(resolved));
function openGate(n){const gk=ui.mi+':'+n;if(ui.gt?.k!==gk)ui.gt={k:gk,t:Date.now(),s:GATE,f:0,o:0};const lv=$('#lov');if(lv)lv.hidden=true;ui.gate=n;ui.tt='k';ui.sel=null;const k=mySide();E=k>=0&&!mt.cmd[n]?.[k]?mkE(k):null;ctl();rt();liveTb();if(E){navigator.vibrate?.(80);$('#ctl').scrollIntoView({block:'nearest'})}}
function enter(){ui.lq=ui.og=null;ui.mi=mt.i;ui.prep=false;M={T:sides(S.fx[mt.i]).map(i=>({i}))};buildTo(lastGate());E=null;ui.sel=null}
// Maç sonucunu kaydet: kart, sakatlık, yorgunluk, bahis, transfer dönemi
function record(f,m,quiet,hold){
  const x={h:f.h,a:f.a,fin:!!f.fin,g:m.T.map(s=>s.g),pen:m.pen,goals:m.goals,mm:motm(m).id},own_=(!quiet||hold)&&mt?.i===S.res.length;
  const ln=own_?(mt.rw||[]).filter(u=>u?.k==='loan').map(u=>u.id):[];if(quiet)x.auto=1;
  if(own_&&mt.odds&&!hold){const b=settleBets(S,m,mt.b||{},mt.odds);if(b)x.bet=b}
  const bad=afterMatch(S,f,m,ln);if(bad.length)x.bad=bad;S.res.push(x);maybeFinal();openWindow(S);if(!quiet&&!hold)autoBots()}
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
function draw(){
  usePool(S.cat);if(!net.code)mt=S.om||null;
  const f=document.activeElement?.id;
  if(net.code){if(ui.wh==null&&ui.mi==null&&mt?.seed!=null&&S.fx[mt.i]&&(WG?!mt.fin:mt.i===S.res.length))enter();if(ui.prep&&(S.v!=='hub'||!myPrep()))ui.prep=false}
  if(!net.code&&S.v==='hub'&&autoBots())save();
  const V=vw(),wk=V==='wheel'?net.code+'/'+ui.wh:'';if(wk&&wk===whK)return;whK=wk;
  const l0=$('.list')?.scrollTop||0;
  app.innerHTML={setup:vSetup,lobby:vLobby,draft:vDraft,hub:vHub,prep:vPrep,match:vMatch,pre:vPre,wheel:vWheel,win:vWin}[V]();if(V==='pre')preTick();if(V==='draft')lotShow();if(l0&&$('.list'))$('.list').scrollTop=l0;if(ui.q)filt();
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
const RK='efsane-karma-oda',NK='efsane-karma-ad',tab=Math.random().toString(36).slice(2),wait=t=>new Promise(r=>setTimeout(r,t)),WEB=!!window.EK_WEB;
const body=()=>({...D,ver:Math.max(VER,D.ver||0),S:{...S,hist:[],live:null},mt:WG?null:mt,wk:WG});
// Ortak değişiklik: kısa kilit al, son hali oku, uygula, yaz
function mut(fn){
  const code=net.code;net.n++;document.body.classList.add('busy');
  return net.chain=net.chain.then(async()=>{if(!code||net.code!==code)return;
    const ref=net.db.doc('rooms/'+code);let got=false;
    if(ref.mutate){const before=[S,mt,D,WG];let gone=false;
      try{await ref.mutate(cur=>{gone=!cur;if(gone||net.code!==code)return null;D=clone(cur);S=D.S;usePool(S.cat);bind();if(fn()===false)return null;weekUp();D={...body(),rev:(D.rev||0)+1,t:Date.now()};const n=clone(D);if(ui.mi!=null&&mt?.i!==ui.mi)mt=before[1];return n})}catch(e){[S,mt,D,WG]=before;throw e}
      if(net.code!==code)return;if(gone)return exit('Oda kapatılmış.');ingest(D,true);return}
    for(let i=0;i<14&&!got;i++){const r=await ref.acquire({holder:net.uid+tab,ttlMs:6000});got=r.acquired;if(!got)await wait(350+Math.random()*350)}
    if(!got)throw{code:'busy'};
    const s=await ref.get();if(!s.exists){exit('Oda kapatılmış.');return}
    if(net.code!==code)return;const before=[S,mt,D,WG];
    const raw=clone(s.data());D=clone(raw);S=D.S;usePool(S.cat);bind();let ok;
    try{ok=fn();if(ok!==false)weekUp()}catch(e){[S,mt,D,WG]=before;throw e}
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
function hear(m){const x=m?.data;if(x&&x.e!=null){if(!m.sameTab&&x.c===net.code&&x.mi===ui.mi&&ui.mi!=null&&Number.isInteger(x.e))emoFly(x.e,x.w);return}if(m.sameTab||!x||x.c!==net.code||!(x.r>net.rev))return;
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
  if(!net.code||(!force&&(d.rev||0)<=net.rev))return;net.rev=d.rev||0;const old=mt,oldG=net.raw?.wk,n0=net.rl;net.raw=clone(d);D=clone(d);S=D.S;if((d.ver||0)>VER&&!ui.old){ui.old=1;ask('Oyun güncellendi','Odadakiler yeni sürümü kullanıyor. Aynı maçı görmek için sayfayı yenile.','Yenile',()=>location.reload())}usePool(S.cat);bind();net.rl=S.res.length;
  if(oldG&&!WG&&ui.mi!=null&&M&&!vis?.end&&S.res.length>ui.mi&&!simFull(old,false)){ui.wh=betAt(ui.mi);ui.mi=null;M=vis=null;bind();toast('Oda kurucusu maçı sonuçlandırdı');draw();return}
  if(ui.mi==null&&n0!=null&&oldG&&!WG&&S.res.length>n0)ui.wh=betAt(n0);
  if(ui.mi!=null&&M){
    if(!mt||mt.i!==ui.mi||S.res.length>ui.mi){if(!vis?.end&&(S.res.length<ui.mi||(!mt&&S.res.length<=ui.mi))){ui.mi=null;M=null;draw()}else if(mt?.i!==ui.mi)mt=old;return}
    const miss=mt.stops.filter(n=>n<M.n&&!M.gp.includes(n)),lg=lastGate();
    if(ui.gate==null&&M.pw)return;
    if(miss.length){buildTo(Math.min(...miss));toast('Taktik molası istendi, oyun o ana döndü');draw();return}
    if(lg>M.n+10){buildTo(lg);draw();return}
    if(ui.gate!=null&&!resolved(ui.gate)&&E){if(mt.cmd[ui.gate]?.[mySide()]){E=null;rt()}ctl();return}
    ctl();if(ui.gate!=null)rt();return}
  const now=S.v==='draft'&&mine(turnOf(S.turn).i);if(now&&!wasMine){toast('Sıra sende!');ui.look=ui.slot=null}wasMine=now;
  draw();
}
function exit(msg){WG=rv=null;net.rl=null;leaveCh();net.un?.();net.un=null;net.code=null;net.rev=-1;mt=E=M=vis=D=null;Object.assign(ui,{mi:null,prep:false,gate:null,look:null,slot:null,mode:'on',tab:'fx',wh:null,use:null,w:{}});modal();put(RK,null);S=fresh();if(msg)toast(msg);listRooms();draw();scrollTo(0,0)}
function open(code){
  net.unL?.();net.unL=null;net.un?.();net.code=code;net.rev=-1;put(RK,code);let first=true;joinCh(code);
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
  net.st=net.db&&net.uid?'ok':'no';use('room').then(x=>{net.room=x;if(net.code)joinCh(net.code)}).catch(()=>{});if(net.st==='ok'){const q=WEB&&new URLSearchParams(location.search).get('oda'),inv=/^[a-z0-9]{4,8}$/.test(q||'')?q:null,c=inv||get(RK);if(inv)history.replaceState(null,'',location.pathname);if(c&&(inv||S.v==='setup')){if(inv){S=fresh();ui.mode='on'}return open(c)}listRooms()}fin();
}
const nickOk=()=>{const n=ui.nick.trim();if(!n){toast('Önce adını yaz');$('#nick')?.focus()}return n};
const seat=n=>{const u=S.mg.map(m=>m.k);S.mg.push({n,k:KIT.findIndex((_,i)=>!u.includes(i)),cpu:0,u:net.uid});fixLegs()};
const mkT=()=>{S.T=S.mg.map((m,i)=>({n:m.n.trim()||'Menajer '+(i+1),k:m.k,cpu:m.cpu,u:m.u??null,coach:null,form:'4-3-3',xi:Array(11).fill(null),bench:[],ment:0,press:0}));S.turn=0;S.hist=[];S.fx=[];S.res=[];S.pl={};S.ord=shuf(S.T.map((_,i)=>i));S.lk=Math.random()*1e9|0;S.v='draft'};
const pickN=id=>{const k=S.turn;mut(()=>{const {r,i}=turnOf(S.turn);if(S.v!=='draft'||S.turn!==k||T(i).u!==net.uid)return false;if(r===0?S.T.some(t=>t.coach===id):taken().has(id)){toast('Az önce kapıldı, başka seç');return false}doPick(id);advance();ui.slot=ui.open=ui.look=null;ui.q=''})};
const setCat=v=>{if(CATS[v])S.cat=v};
const lobby=fn=>mut(()=>S.v!=='lobby'?false:fn());
const chkReady=()=>{if(WG){if(!WG.ph&&WG.ms.every(m=>sides(S.fx[m.i]).every((i,k)=>T(i).cpu||m.ready[k])))setupWeek();return}const f=S.fx[S.res.length];if(!mt.ph&&sides(f).every((i,k)=>T(i).cpu||mt.ready[k]))setupPre()};
// Ödül seçimi tamam mı
const useOk=e=>{const u=ui.use;if(!u)return null;if(u.k==='loan'&&u.id==null){toast('Ödünç alınacak oyuncuyu seç');return false}if(u.k==='boost'&&!e.xi.includes(u.id)){toast('Güçlenecek oyuncu ilk 11\'de olmalı');return false}return{...u}};
// Hazırlıktaki kadroyu takıma ve maça işle, ödünç oyuncuyu takım kaydından ayır
function commit(i,k,e,u){const t=T(i);(mt.sq??={})[k]=snapT(S,e);if(u)(mt.rw??={})[k]=u;const q=clone(e);if(u?.k==='loan'){const j=q.xi.indexOf(u.id);if(j>=0)q.xi[j]=null;q.bench=q.bench.filter(x=>x!==u.id);fixXI(S,q,false)}for(const z of['form','xi','bench','ment','press','tk','roles','sp','mark'])t[z]=q[z]}
const mtNew=()=>{if(WG)return;if(!mt||mt.i!==S.res.length)mt={i:S.res.length,ready:{},stops:[],cmd:{},used:[0,0],spd:1}};
const NET={
  kit:i=>lobby(()=>{const m=S.mg[i],u=S.mg.map(x=>x.k);if(!m)return false;do m.k=(m.k+1)%KIT.length;while(u.includes(m.k))}),
  del:i=>{const n=S.mg[i].n;lobby(()=>{if(S.mg[i]?.n!==n)return false;S.mg.splice(i,1);fixLegs()})},
  add:()=>lobby(()=>{if(S.mg.length>7)return false;const u=S.mg.map(m=>m.k);S.mg.push({n:'Bilgisayar '+(S.mg.filter(m=>m.cpu).length+1),k:KIT.findIndex((_,i)=>!u.includes(i)),cpu:1,u:null});fixLegs()}),
  legs:(_,v)=>lobby(()=>{S.legs=+v}),fin:(_,v)=>lobby(()=>{S.fin=+v}),sim:(_,v)=>lobby(()=>{S.sim=+v}),cat:(_,v)=>lobby(()=>setCat(v)),
  coach:pickN,pick:pickN,
  auto:()=>{const k=S.turn;mut(()=>{if(S.turn!==k||S.v!=='draft')return false;autoTurn();advance()})},
  again:()=>ask('Yeni turnuva başlasın mı?','Tüm sonuçlar, puan durumu, yorgunluk, ödül ve cezalar silinir. Kadrolar aynı kalır.','Evet, sıfırla',()=>mut(()=>{makeFixtures();mt=WG=null;autoBots()})),
  prep:()=>{const p=myPrep();if(!p)return draw();E=fixT(clone(T(p.i)));fixXI(S,E,false);ui.use=null;ui.prep=true;ui.sel=null;draw();scrollTo(0,0)},
  hub:()=>{ui.prep=false;E=null;draw()}
};
// Üstte açılan pencere ve onay
let mdFn=null;const md=$('#md'),modal=h=>{md.hidden=!h;md.innerHTML=h?`<div class="pan" role="dialog" aria-modal="true">${h}</div>`:'';if(h)md.querySelector('button')?.focus({preventScroll:true})};
const ask=(t,p,y,fn)=>{mdFn=fn;modal(`<h3>${t}</h3><p>${p}</p><button class="btn lt" data-a="mx">Vazgeç</button><button class="btn red" data-a="my">${y}</button>`)};
const lotShow=()=>{if(!S.ord||ui.lot===S.lk||S.turn>=S.T.length*2)return;if(md.dataset.l!==''+S.lk||md.hidden){md.dataset.l=S.lk;modal(`<h2>Kura çekildi</h2><p>Kadro seçim sırası:</p><ol class="lot">${S.ord.map((i,k)=>`<li style="animation-delay:${.5+k*.55}s">${dot(i)}<b>${nmT(i)}</b></li>`).join('')}</ol><p class="mut">Her turda sıra tersine döner.</p><button class="btn red" data-a="lotOk">Seçime geç</button>`)}};
const dropLoan=(e,id)=>{if(!e)return;const j=e.xi.indexOf(id);if(j>=0)e.xi[j]=null;e.bench=e.bench.filter(x=>x!==id);fixXI(S,e,false)};
// Tek telefonda maç önünden maça geç
function begin(){const f=S.fx[S.res.length];M=S.live=mkM(f);S.v='match';S.om=mt;Object.assign(ui,{run:true,tac:false,tacQ:0,gt:null,lq:null,side:humans(f)[0]||0,sel:null,pk:null});save();draw();scrollTo(0,0)}
const act={
  signM:i=>{const f=freeP(S).map(p=>p.id);modal(`<h3>Serbest oyuncu al</h3><p class="mut">Sakatlanan oyuncunun yerine kadrona eklenir.</p><select id="sgP">${optP(f)}</select><div class="row"><button class="btn red grow" data-a="signOk" data-i="${i}">Kadroya al</button><button class="btn lt grow" data-a="mx">Vazgeç</button></div>`)},
  signOk:i=>{const id=+$('#sgP').value;modal();const e=net.code?E:ui.pe?.[ui.side];both(()=>{const t=T(i);if(!t?.tok||!freeP(S).some(p=>p.id===id)){toast('Bu oyuncu artık boşta değil');return false}t.tok--;t.bench.push(id);if(e&&!squad(e).includes(id))e.bench.push(id)})},
  use:(_,v)=>{const e=cur(),o=ui.use;if(o?.k==='loan'&&o.id!=null)dropLoan(e,o.id);ui.use=o?.k===v?null:{k:v,...(v==='boost'?{id:topP(e)}:{})};redo()},
  join1:i=>{const m=bid();ui.bet={};both(()=>{if(!inPre(m,'ask'))return false;BH().b[i]=1;if(net.code||BH().el.every(j=>BH().b[j]!=null))preStep()})},
  join0:i=>{const m=bid();both(()=>{if(!inPre(m,'ask'))return false;BH().b[i]=0;if(net.code||BH().el.every(j=>BH().b[j]!=null))preStep()})},
  lock:i=>{const m=bid(),q=cleanPick(ui.bet,oddsOf(i));if(!net.code)ui.bet={};both(()=>{if(!inPre(m,'bet')||BH().b[i]!==1)return false;BH().b[i]=q;preStep()})},
  goNow:()=>{const m=bid(),go=()=>both(()=>{if(!inPre(m)||BH().ph==='cut')return false;goMatch()});BH().ph==='look'?go():ask('Beklemeden başlasın mı?','Bahsini kilitlemeyenler için ihtimali yüksek olanlar seçilir, cevap vermeyenler bahse katılmaz.','Evet, başlat',go)},
  cutP:(i,v)=>{const m=bid(),[q,k]=v.split('-').map(Number);both(()=>{if(!inPre(m,'cut'))return false;const r=preMs().find(x=>x.i===q);if(!r||!cutLeft(r).includes(k)||!mine(sides(S.fx[q])[1-k])||r.t[k].xi.indexOf(i)<1||P[i].g==='K')return false;r.cut[k]=i;cutStep()})},
  ps:(_,v)=>{ui.ps=+v;draw()},whOk:()=>{ui.wh=null;draw();scrollTo(0,0)},seeWh:i=>{ui.wh=i;draw();scrollTo(0,0)},
  pz:(i,v)=>{if(!M?.pw)return;ui.pk&&(ui.pk.sent=1);const e=$('#pick');if(net.code){if(e)e.hidden=true}else ui.pk=null;setPk(M.n,{[v]:i})},
  wb:(_,v)=>{ui.w={b:+v,g:ui.w.g};draw()},wC:()=>{const o=S.win?.of;ui.w=ui.w.c||!o?{}:{c:1,g:o.to===o.a?o.g:o.w,w:o.to===o.a?o.w:o.g};draw()},
  wFree:i=>{const {g,w}=ui.w;if(g==null||w==null)return toast('İki oyuncuyu da seç');const b=badSwap(T(i),g,w);if(b)return toast(b);wdo(()=>{if(S.win.st!==0||S.win.done[i])return false;if(!freeSwap(S,i,g,w)){toast('Bu oyuncu az önce alındı');return false}S.win.done[i]=1})},
  wPass:i=>wdo(()=>{const w=S.win;if(w.st===0){if(w.done[i])return false;w.done[i]=1}else{if(w.of||w.ord[w.at]!==i)return false;passWin(S)}}),
  wSkip:i=>wdo(()=>{const w=S.win;if(winWho()!==i&&w.st)return false;if(w.st===0)w.done[i]=1;else if(w.of)answer(S,false);else passWin(S)}),
  wOff:()=>{const {b,g,w}=ui.w,a=winWho();if(g==null||w==null)return toast('İki oyuncuyu da seç');const e=badSwap(T(a),g,w)||badSwap(T(b),w,g);if(e)return toast(e);wdo(()=>{if(S.win.of||winWho()!==a||!offer(S,a,b,g,w)){toast('Teklif yapılamadı');return false}})},
  wYes:()=>{const o=JSON.stringify(S.win.of);wdo(()=>JSON.stringify(S.win.of)!==o?false:answer(S,true))},
  wNo:()=>{const o=JSON.stringify(S.win.of);wdo(()=>JSON.stringify(S.win.of)!==o?false:answer(S,false))},
  wCnt:()=>{const {g,w}=ui.w,o=S.win.of,q=o.to;if(g==null||w==null)return toast('İki oyuncuyu da seç');wdo(()=>{if(S.win.of?.to!==q)return false;if(!(q===o.a?counter(S,g,w):counter(S,w,g))){toast('Bu teklif yapılamaz, takımda kaleci kalmalı');return false}})},
  mx:()=>modal(),my:()=>{const f=mdFn;modal();f?.()},lotOk:()=>{ui.lot=S.lk;modal()},
  mode:(_,v)=>{ui.mode=v;draw()},
  create:async()=>{const n=nickOk();if(!n||net.making)return;net.making=1;try{const code=Math.random().toString(36).slice(2,8);S=fresh();S.v='lobby';S.mg=[];seat(n);await net.db.doc('rooms/'+code).set({ver:VER,host:net.uid,hn:n,rev:1,t:Date.now(),S:clone(S),mt:null});S=fresh();open(code)}catch(e){S=fresh();toast(e?.code==='quota_exceeded'?'Yer kalmadı, eski odaları kapatın.':'Oda kurulamadı. Yazma yetkin olmayabilir.');draw()}net.making=0},
  join:(_,v)=>{const x=net.rooms.find(r=>r.id===v)?.d;if(!x)return;const L=x.S.T.length?x.S.T:x.S.mg,inn=L.some(m=>m.u===net.uid);if(!inn&&x.S.v==='lobby'&&x.S.mg.length<8&&net.write!==false){if(!nickOk())return;open(v);act.sit()}else open(v)},
  invite:async()=>{const url=location.origin+location.pathname+'?oda='+net.code,d={title:'Efsane karma',text:`${D.hn} seni Efsane karma odasına çağırıyor:`,url};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(url);toast('Bağlantı kopyalandı, gruba yapıştır')}}catch(e){if(e?.name!=='AbortError')ask('Davet bağlantısı',esc(url),'Tamam',()=>{})}},
  sit:()=>{const n=nickOk();if(!n)return;mut(()=>{if(S.v!=='lobby'||S.mg.length>7||S.mg.some(m=>m.u===net.uid))return false;seat(n)})},
  leave:async()=>{if(S.v==='lobby'&&!host()&&me()>=0)await lobby(()=>{S.mg=S.mg.filter(m=>m.u!==net.uid);fixLegs()});exit(S.v==='lobby'?'':'Odaya listeden geri dönebilirsin')},
  close:()=>ask('Oda kapansın mı?','Oda ve içindeki turnuva herkes için silinir.','Evet, kapat',async()=>{const c=net.code;exit();try{await net.db.doc('rooms/'+c).delete()}catch(e){toast('Oda kapatılamadı')}}),
  startN:()=>lobby(()=>{if(S.mg.length<2)return false;mkT();mt=null;advance()}),
  autoAll:()=>mut(()=>{const t=S.T.find(t=>t.u===net.uid);if(S.v!=='draft'||!t)return false;t.auto=1;advance()}),
  tocpu:i=>ask('Bilgisayar yönetsin mi?',`${nmT(i)} takımı bilgisayara geçer ve geri alınamaz.`,'Evet, devret',()=>mut(()=>{const t=T(i);if(!t||t.cpu)return false;t.cpu=1;t.u=null;if(!/ \(B\)$/.test(t.n))t.n+=' (B)';
    if(S.v==='draft')return void advance();if(S.v!=='hub')return;
    if(S.win){if(S.win.st===0)S.win.done[i]=1;stepWin(S);if(!S.win)autoBots();return}
    if(WG){if(WG.go)closeWeek();else if(!WG.ph)chkReady();else if(WG.el.includes(i)){WG.b[i]=0;preStep()}return}
    if(mt&&mt.i===S.res.length){if(mt.seed!=null)return;if(mt.ph){if(mt.ph==='ask'||mt.ph==='bet'){if(mt.el.includes(i)){mt.b[i]=0;preStep()}}return}
      if(Object.keys(mt.ready).length&&!sides(S.fx[mt.i]).every(i=>T(i).cpu))return void chkReady()}
    autoBots()})),
  ready:()=>{const e=clone(E),i=S.res.length,u=useOk(E);if(u===false)return;mut(()=>{const p=S.res.length===i&&myPrep();if(!p)return false;mtNew();if(BH().ph)return false;
    if(u?.k==='loan'&&mt.rw?.[1-p.k]?.k==='loan'&&mt.rw[1-p.k].id===u.id){toast('Bu oyuncuyu rakibin ödünç aldı, başka seç');return false}
    commit(p.i,p.k,e,u);mt.ready[p.k]=1;chkReady();ui.prep=false})},
  force:()=>{const i=S.res.length;mut(()=>{if(S.res.length!==i||S.win||weekAsk())return false;if(WG){if(WG.ph)return false;for(const m of WG.ms)m.ready={0:1,1:1};return void chkReady()}mtNew();if(mt.ph||mt.seed!=null)return false;mt.ready={0:1,1:1};chkReady()})},
  wk1:r=>setWeek(r,1),wk0:r=>setWeek(r,0),
  watch:i=>{ui.mi=i;bind();if(!mt){ui.mi=null;bind();return draw()}enter();draw();scrollTo(0,0)},
  unwatch:()=>{ui.mi=null;M=vis=rv=null;bind();draw();scrollTo(0,0)},
  endWeek:()=>ask('Bitmeyen maçlar sonuçlansın mı?','Süren maçların kalanı kimse karışmadan oynanır ve hafta kapanır.','Evet, sonuçlandır',()=>{const r=WG?.r;mut(()=>{if(!WG?.go||WG.r!==r)return false;closeWeek(true)})}),
  nspd:(_,v)=>mut(()=>{if(mt?.i!==ui.mi)return false;mt.spd=+v}),
  stop:()=>{const k=mySide(),n=M.n+2+mt.spd*2;mut(()=>{if(mt?.i!==ui.mi||S.res.length>ui.mi||(mt.used[k]||0)>=3||M.done)return false;const at=Math.max(n,M.n+2);mt.stops.push(at);mt.used[k]=(mt.used[k]||0)+1})},
  go:()=>{const g=ui.gate,k=mySide(),e=E;mut(()=>{if(mt?.i!==ui.mi)return false;(mt.cmd[g]??={})[k]=toCmd(e)})},
  goAll:()=>{const g=ui.gate;mut(()=>{if(mt?.i!==ui.mi)return false;const c=mt.cmd[g]??={};[0,1].forEach(s=>{if(!side(s).cpu&&!c[s])c[s]={skip:1}})})},
  kit:(i)=>{const u=S.mg.map(m=>m.k);let k=S.mg[i].k;do k=(k+1)%KIT.length;while(u.includes(k));S.mg[i].k=k;redo()},
  cpu:i=>{const m=S.mg[i];m.cpu=m.cpu?0:1;redo()},
  del:i=>{S.mg.splice(i,1);fixLegs();redo()},
  add:(_,v)=>{const u=S.mg.map(m=>m.k);S.mg.push({n:+v?'Bilgisayar '+(S.mg.filter(m=>m.cpu).length+1):'Menajer '+(S.mg.length+1),k:KIT.findIndex((_,i)=>!u.includes(i)),cpu:+v});fixLegs();redo()},
  legs:(_,v)=>{S.legs=+v;redo()},fin:(_,v)=>{S.fin=+v;redo()},cat:(_,v)=>{setCat(v);redo()},
  start:()=>{mkT();ui.g='K';after()},
  coach:i=>{snap();doPick(i);after()},pick:i=>{snap();doPick(i);after()},
  auto:()=>{snap();autoTurn();after()},
  fill:()=>{snap();while(S.turn<S.T.length*ROUNDS)autoTurn();after()},
  undo:()=>{Object.assign(S,JSON.parse(S.hist.pop()));ui.slot=ui.look=null;redo()},
  look:i=>{ui.look=i;redo()},open:i=>{ui.open=ui.open===i?null:i;redo()},
  grp:(_,v)=>{ui.g=v;ui.slot=null;redo()},
  slot:i=>{if(S.v==='draft'){const {r,i:tn}=turnOf(S.turn),lk=ui.look??(net.code&&me()>=0?me():tn);if(T(lk).xi[i]==null&&(r===0||lk!==tn))return;const id=T(lk).xi[i];if(id!=null)return toast(P[id].n+', genel '+P[id].o);ui.slot=ui.slot===i?null:i;ui.g=LINE[F[T(lk).form][i][0]];redo()}else if(vw()==='prep'||vw()==='match')tap(i);else{const p=P[T(ui.side%S.T.length).xi[i]];toast(`${p.n}: ${p.cl.join(', ')}`)}},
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
  spd:(_,v)=>{ui.spd=+v;ctl()},pause:()=>{ui.run=!ui.run;ctl()},
  tac:()=>{if(!ui.tac&&vis.outN!==M.n){ui.tacQ=1;ui.run=true;return ctl()}ui.tac=!ui.tac;ui.gt=ui.tac?{t:Date.now(),s:GATE*M.T.filter(t=>!t.cpu).length}:null;if(!ui.tac)vis.throwIn();ui.tt='k';ui.sel=null;if(ui.tac)Es=[mkE(0),mkE(1)];else{const a=M.log.length;[0,1].forEach(s=>{if(!M.T[s].cpu)applyCmd(M,s,toCmd(Es[s]))});Es=[];for(const o of M.log.slice(a).reverse())vis.q.unshift({say:o,d:900});save()}if(ui.tac&&M.T[ui.side].cpu&&!M.T[1-ui.side].cpu)ui.side=1-ui.side;rt();ctl();liveTb();if(ui.tac)$('#rt').scrollIntoView({block:'nearest'})},
  skip:()=>{ui.tacQ=0;if(ui.tac)act.tac();$('#pick').hidden=true;runOut(M);vis.q=[];vis.cur=null;vis.shown=M.log.slice(0,-1);ui.tac=false;show(M.log[M.log.length-1]);save();scrollTo(0,0)},
  emo:i=>{const n=Date.now();if(n-emoT<500)return;emoT=n;if(!live())return toast('Anlık bağlantı yok, tepki gönderilemedi');emoFly(i,me());net.ch.emit('s',{c:net.code,e:i,mi:ui.mi,w:me()}).catch(()=>{})},
  finish,rep:()=>playRep(0),repN:()=>playRep(ui.rn+1),repX:()=>playRep(99),
  copy:()=>{navigator.clipboard?.writeText(resultText()).then(()=>toast('Kopyalandı, gruba yapıştır'),()=>toast('Kopyalanamadı'))},
  again:()=>ask('Yeni turnuva başlasın mı?','Tüm sonuçlar, puan durumu, yorgunluk, ödül ve cezalar silinir. Kadrolar aynı kalır.','Evet, sıfırla',()=>{makeFixtures();mt=S.om=null;ui.tab='fx';redo();scrollTo(0,0)}),
  new:()=>ask('Yeni oyun kurulsun mu?','Bu turnuva ve kadrolar silinir.','Evet, yeni oyun',()=>{const m=S.mg;S=fresh();S.mg=m;mt=null;fixLegs();redo();scrollTo(0,0)})
};
const fixLegs=()=>{if(S.mg.length===2){}else if(S.legs>2)S.legs=2};
const onClick=e=>{const b=e.target.closest('button[data-a]');if(!b||b.disabled)return;const a=b.dataset.a;if(a.startsWith('ins-'))return act.ins(a.slice(4),b.dataset.v);if(a.startsWith('bt-')){ui.bet[a.slice(3)]=+b.dataset.v;return draw()}((net.code&&NET[a])||act[a])?.(+b.dataset.i,b.dataset.v)};
app.addEventListener('click',onClick);md.addEventListener('click',onClick);
const filt=()=>{const q=ui.q.toLocaleLowerCase('tr').trim();document.querySelectorAll('#ol .li').forEach(x=>x.hidden=!!q&&!x.dataset.s.includes(q))};
app.addEventListener('input',e=>{if(e.target.id==='ara'){ui.q=e.target.value;filt();return}if(e.target.dataset.nick){ui.nick=e.target.value;put(NK,ui.nick);return}const n=e.target.dataset.n;if(n!=null){S.mg[n].n=e.target.value;save()}});
app.addEventListener('change',e=>{const a=e.target.dataset.a,v=e.target.value;
  if(a==='form'){const i=+e.target.dataset.i,go=()=>{const t=T(i),x=t.xi.filter(x=>x!=null);if(S.v!=='draft'||!canUse(x,v))return false;t.form=v;t.xi=arrange(x,v,t.coach);ui.slot=null};if(net.code)mut(go);else{go();redo()}}
  if(a==='form2'){const t=cur();if(!t)return;t.xi=arrange(t.xi.filter(x=>x!=null),v,t.coach);t.form=v;t.roles=autoRoles(t);ui.sel=null;redo()}
  if(a==='role'){const t=cur();(t.roles??=autoRoles(t))[+e.target.dataset.i]=+v;redo()}
  if(a==='sp'){const t=cur();(t.sp??={})[e.target.dataset.k]=v===''?null:+v;redo()}
  if(a==='wsel'){ui.w[e.target.dataset.k]=v===''?null:+v}
  if(a==='useP'){const t=cur(),o=ui.use;if(!o)return;if(o.k==='loan'){if(o.id!=null)dropLoan(t,o.id);if(v!=='')t.bench.unshift(+v)}o.id=v===''?null:+v;redo()}
  if(a==='mark'){cur().mark=v===''?null:+v;redo()}});
const boot=d=>{let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(KEY))}catch(e){}
  if(o?.v){S=o;mt=S.om||null;if(S.v==='match'){if(S.live?.inj&&mt?.cpu)M=S.live;else{S.v='hub';S.live=null}}if(S.v==='prep'||(S.v==='pre'&&!mt?.ph))S.v='hub'}ui.nick=get(NK)||'';if(S.v!=='setup')ui.mode='off';draw();connect()};
window.claude?.hot?.snapshot(()=>net.code?{}:{S});
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data);
}
