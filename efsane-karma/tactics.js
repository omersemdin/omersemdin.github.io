// Taktik talimatları: [anahtar, başlık, seçenekler, açıklama]
const INS=[
['press','Pres',[[-1,'Düşük'],[0,'Normal'],[1,'Yüksek']],'Yüksek pres topu kazandırır, enerjiyi bitirir.'],
['line','Savunma hattı',[[-1,'Derin'],[0,'Normal'],[1,'Önde']],'Önde hat alanı daraltır ama arkaya atılan toplara açıktır.'],
['tempo','Tempo',[[-1,'Yavaş'],[0,'Normal'],[1,'Hızlı']],'Hızlı tempo pozisyon üretir, top kaybını ve yorgunluğu artırır.'],
['pass','Pas',[[-1,'Kısa'],[0,'Karışık'],[1,'Direkt']],'Kısa pas iyi pasörlerle topu tutar. Direkt oyun forvetleri kaleciyle buluşturur.'],
['width','Genişlik',[[-1,'Dar'],[0,'Normal'],[1,'Geniş']],'Geniş oyun orta ve kafa golü, dar oyun ceza sahasında paslaşma getirir.'],
['trans','Top kaybında',[[-1,'Geri çekil'],[0,'Dengeli'],[1,'Hemen bas']],'Hemen bas topu geri kazandırır, tutmazsa kontra yersin.'],
['tackle','Mücadele',[[-1,'Temkinli'],[0,'Normal'],[1,'Sert']],'Sert oyun rakibi bozar, faul ve kart getirir.'],
['focus','Hücum yönü',[[0,'Karışık'],[1,'Sol'],[2,'Orta'],[3,'Sağ']],'O bölgede rakibinden güçlüysen kazandırır, zayıfsan kaybettirir.']];
const MENTS=[[-2,'Kapan'],[-1,'Savun'],[0,'Dengeli'],[1,'Hücum'],[2,'Yüklen']];
// Hazır planlar: ment, press, line, tempo, pass, width, trans, tackle, focus
const PRE={denge:['Dengeli',0,0,0,0,0,0,0,0,0],tiki:['Tiki-taka',0,1,1,-1,-1,0,1,0,0],gegen:['Karşı pres',1,1,1,1,0,-1,1,0,0],kontra:['Kontra atak',-1,0,-1,1,1,0,-1,0,0],duvar:['Otobüsü çek',-2,-1,-1,-1,1,-1,-1,1,0],kanat:['Kanat akını',1,0,0,1,0,1,0,0,0],direkt:['Uzun top',0,0,0,1,1,1,0,1,0],samba:['Hücum şov',1,0,1,1,-1,1,0,-1,0],blok:['Orta blok',0,0,0,0,0,-1,0,0,0]};
const PK=['ment','press','line','tempo','pass','width','trans','tackle','focus'];
const preset=k=>Object.fromEntries(PK.map((x,i)=>[x,PRE[k][i+1]]));
// Roller: ad, [hücum, orta, savunma katkısı], aranan özellikler, [şut, asist] payı, açıklama
const ROLES={
GK:[['Klasik kaleci',[0,0,0],{0:1,4:1},[1,1],'Çizgisinde kalır, kurtarışa odaklanır.'],['Libero kaleci',[0,.25,0],{3:2,1:1},[1,1],'Arkaya atılan topları süpürür, ayağıyla oyun kurar.']],
CB:[['Stoper',[0,0,0],{4:2,5:1},[1,1],'Önce savunma.'],['Pasör stoper',[0,.25,-.06],{2:2,4:1},[1,1.5],'Oyunu geriden kurar.'],['Sert stoper',[0,-.05,.1],{5:2,4:1},[1.3,.6],'İkili mücadele ve hava topu.'],['Süpürücü',[0,.05,.06],{0:2,4:1},[.8,1],'Hızıyla arkayı toplar.']],
FB:[['Bek',[0,0,0],{4:1,0:1},[1,1],'İki yönü dengeler.'],['Kanat bek',[.4,.1,-.2],{0:1,3:1,2:1},[1.4,1.6],'Sürekli bindirir, arkası boşalır.'],['İçe kat eden bek',[0,.45,-.08],{2:2,3:1},[1,1.2],'Topla orta sahaya katılır.'],['Savunma beki',[-.2,-.1,.2],{4:2,5:1},[.4,.5],'Yerini terk etmez.']],
DM:[['Kesici',[0,0,.1],{4:2,5:1},[.8,.8],'Topu kazanır, basit oynar.'],['Derin oyun kurucu',[.08,.2,-.12],{2:3,3:1},[.8,1.7],'Oyunu geriden yönetir.'],['Yarım stoper',[-.1,-.2,.35],{4:1,5:1},[.4,.5],'Stoperlerin arasına girer.']],
CM:[['Box-to-box',[.05,0,.05],{5:1,0:1,1:1},[1.2,1],'İki ceza sahası arasında koşar.'],['Oyun kurucu',[.05,.2,-.12],{2:2,3:1},[.8,1.7],'Tempoyu o belirler.'],['Mezzala',[.3,.05,-.18],{3:1,1:1,2:1},[1.6,1.3],'Yarı alandan hücuma katılır.'],['Top kapan',[-.12,.05,.25],{4:2,5:1},[.6,.7],'Rakibin orta sahasını bozar.']],
AM:[['On numara',[.05,.08,0],{2:1,3:1},[1,1.6],'Son pasın ustası.'],['Gölge forvet',[.25,-.2,0],{1:2,0:1},[1.8,.8],'Ceza sahasına koşu atar.'],['Presçi on numara',[-.08,.1,.2],{5:1,0:1,4:1},[.9,1],'Rakibin çıkışını bozar.']],
WM:[['Kanat',[.05,0,0],{0:2,3:1},[.8,1.4],'Çizgiye iner, orta açar.'],['Ters kanat',[.15,0,-.08],{1:1,3:2},[1.7,.9],'İçeri kat edip şut arar.'],['Çalışkan kanat',[-.1,.05,.25],{5:1,4:1},[.7,1],'Bekine yardım eder.'],['Kanat oyun kurucu',[0,.2,-.05],{2:2,3:1},[.8,1.7],'İçeride pas bağlantısı kurar.']],
ST:[['Avcı golcü',[.05,-.05,0],{1:3,0:1},[1.5,.6],'Gol bölgesinde bekler.'],['Hedef adam',[.05,.05,0],{5:3,1:1},[1.2,1.2],'Topu saklar, havadan tehdit eder.'],['Sahte dokuz',[-.05,.4,0],{2:2,3:2},[.8,1.9],'Orta sahaya iner, alan açar.'],['Presçi forvet',[-.08,.1,.15],{5:1,0:2},[1,1],'Stoperleri rahat bırakmaz.'],['Komple forvet',[.05,.05,0],{1:1,3:1,5:1},[1.2,1.2],'Her işi yapar.']]};
const RG={GK:'GK',CB:'CB',LB:'FB',RB:'FB',DM:'DM',CM:'CM',AM:'AM',LM:'WM',RM:'WM',LW:'WM',RW:'WM',ST:'ST'};
const RB0={};
const wavg=(p,w)=>{let s=0,t=0;for(const k in w){s+=p.at[k]*w[k];t+=w[k]}return s/t};
function roleBase(){for(const g in ROLES){const ps=P.slice(0,255).filter(p=>p.pos.some(x=>RG[x]===g));RB0[g]=ROLES[g].map(r=>ps.reduce((a,p)=>a+wavg(p,r[2])-p.o,0)/ps.length)}}
const roleFit=(p,pos,i)=>{const g=RG[pos];if((p.g==='K')!==(g==='GK'))return -3;return clamp(Math.round((wavg(p,ROLES[g][i][2])-p.o-RB0[g][i])/2.5),-3,3)};
const roleOf=(t,i)=>{const r=(t.roles||[])[i]|0,n=ROLES[RG[F[t.form][i][0]]].length;return r<n&&r>=0?r:0};
const bestRole=(p,pos)=>{const a=ROLES[RG[pos]];let b=0;a.forEach((r,i)=>{if(roleFit(p,pos,i)>roleFit(p,pos,b))b=i});return b};
const autoRoles=t=>F[t.form].map(([pos],i)=>P[t.xi[i]]?bestRole(P[t.xi[i]],pos):0);
const tk=(t,k)=>clamp((t.tk?.[k]??0)|0,k==='focus'?0:-1,k==='focus'?3:1);
const men=t=>clamp((t.ment??0)|0,-2,2);
// Hocanın alıştığı planla uyum, 0-100
function planMatch(t){const c=C[t.coach];if(!c)return 0;const q=preset(c.k);let d=0;for(const k of PK){if(k==='focus')continue;const v=k==='ment'?men(t):k==='press'?clamp(t.press|0,-1,1):tk(t,k);d+=Math.min(2,Math.abs(v-q[k]))}return Math.round(100*(1-d/11))}
function setPlan(t,k){const q=preset(k);t.ment=q.ment;t.press=q.press;t.tk=Object.fromEntries(PK.slice(2).map(x=>[x,q[x]]))}
const mainEst={pk:(p)=>p.at[1],fk:p=>p.at[1]+p.at[2],ck:p=>p.at[2]};
const taker=(t,k)=>{const on=t.xi.filter(x=>x!=null&&P[x].g!=='K'),v=t.sp?.[k];return on.includes(v)?v:on.slice().sort((a,b)=>mainEst[k](P[b])-mainEst[k](P[a]))[0]};
