// Web sürümünün online katmanı: oyun, window.claude.use('db'|'user'|'room') ile buraya bağlanır
import {initializeApp} from 'firebase/app';
import {getAuth,initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,signInAnonymously,onAuthStateChanged,connectAuthEmulator,EmailAuthProvider,linkWithCredential,createUserWithEmailAndPassword,signInWithEmailAndPassword,updateProfile,signOut} from 'firebase/auth';
import {getFirestore,doc,collection,getDoc,getDocs,setDoc,deleteDoc,onSnapshot,query,orderBy,limit,where,runTransaction,serverTimestamp,connectFirestoreEmulator} from 'firebase/firestore';
import {getDatabase,ref,set,remove,onValue,onDisconnect,connectDatabaseEmulator} from 'firebase/database';
const EMU=window.__EMU; // yalnızca yerel denemede
const app=initializeApp(window.EK_CONFIG),auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence]}),fs=getFirestore(app),rt=getDatabase(app);
if(EMU){connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});connectFirestoreEmulator(fs,'127.0.0.1',8080);connectDatabaseEmulator(rt,'127.0.0.1',9000)}
// Oda belgesi: durum tek bir metin alanında durur, listelemeye gerekenler ayrıdır
const pack=d=>({v:JSON.stringify(d),host:d.host,hn:String(d.hn).slice(0,14),rev:d.rev,t:serverTimestamp()});
const un=s=>{if(!s.exists())return;const x=s.data();try{const d=JSON.parse(x.v);d.host=x.host;d.rev=x.rev;d.t=x.t?.toMillis?.()??Date.now();return d}catch(e){}};
const snap=s=>{const d=un(s);return{id:s.id,exists:!!d,data:()=>d,metadata:{fromCache:s.metadata?.fromCache}}};
const wrap=p=>{const r=doc(fs,p);return{
  get:async()=>snap(await getDoc(r)),
  set:d=>setDoc(r,pack(d)),
  delete:()=>deleteDoc(r),
  onSnapshot:(n,e)=>onSnapshot(r,s=>n(snap(s)),e),
  // fn son hali alır, yeni hali döndürür (değişiklik yoksa null). Aynı anda yazanlar sırayla işlenir
  // Çakışan yazma, sürüm kuralı yüzünden "permission-denied" olarak döner; SDK bunu yinelemez, biz yineleriz
  mutate:async fn=>{for(let i=0;;i++)try{return await runTransaction(fs,async t=>{const s=await t.get(r),d=un(s);const x=fn(d);if(x)t.set(r,pack(x));return x})}
    catch(e){if(i>9||!/permission-denied|aborted|failed-precondition/.test(e?.code))throw e;await new Promise(k=>setTimeout(k,60+Math.random()*(150+i*120)))}}}};
const col=c=>{let q=[];const o={orderBy:(k,d)=>(q.push(orderBy(k,d)),o),limit:n=>(q.push(limit(n)),o),
  get:async()=>({docs:(await getDocs(query(collection(fs,c),...q))).docs.map(snap).filter(x=>x.exists)}),
  onSnapshot:(n,e)=>onSnapshot(query(collection(fs,c),...q),s=>n({docs:s.docs.map(snap).filter(x=>x.exists)}),e)};return o};
// Hesap: kullanıcı adı, Firebase'in e-posta alanına çevrilir. Gerçek e-posta istenmez
const slug=n=>n.toLocaleLowerCase('tr').replace(/[çğıöşü]/g,c=>({ç:'c',ğ:'g',ı:'i',ö:'o',ş:'s',ü:'u'})[c]).replace(/[^a-z0-9]/g,''),mail=n=>slug(n)+'@oyuncu.'+window.EK_CONFIG.projectId+'.firebaseapp.com';
const acc={get name(){const u=auth.currentUser;return u&&!u.isAnonymous?u.displayName||u.email.split('@')[0]:null},slug,
  // Bu telefondaki geçmiş kaybolmasın diye misafir kimliği hesaba çevrilir
  up:async(n,p)=>{const u=auth.currentUser;if(u?.isAnonymous)await linkWithCredential(u,EmailAuthProvider.credential(mail(n),p));else await createUserWithEmailAndPassword(auth,mail(n),p);await updateProfile(auth.currentUser,{displayName:n})},
  in:(n,p)=>signInWithEmailAndPassword(auth,mail(n),p),out:()=>signOut(auth)};
// Lig arşivi: müze ve istatistikler buradan hesaplanır. Yalnızca o ligde oynayanlar okuyabilir
const arc=uid=>({put:(id,d,u,done)=>setDoc(doc(fs,'leagues/'+id),{v:JSON.stringify(d),u,done,t:serverTimestamp()}),
  mine:async()=>(await getDocs(query(collection(fs,'leagues'),where('u','array-contains',uid),limit(400)))).docs.map(s=>{try{const x=s.data();return{...JSON.parse(x.v),id:s.id,done:x.done}}catch(e){}}).filter(Boolean)});
const signIn=()=>new Promise((ok,no)=>{const u=onAuthStateChanged(auth,x=>{if(x){u();ok(x)}else signInAnonymously(auth).catch(e=>{u();no(e)})},no)});
// Anlık kanal: kim hangi dakikada ve emoji tepkileri
let on=false;
function room(uid){const tab=uid+'_'+Math.random().toString(36).slice(2,8);
  return{connected:()=>on,join:async code=>{
    const me=ref(rt,`live/${code}/p/${tab}`),em=ref(rt,`live/${code}/e/${tab}`),off=[];let peers=[],last={},st={c:code},pc=()=>{},tm=0,at=0,seen=null;
    const push=()=>{tm=0;at=Date.now();set(me,{...st,u:uid}).catch(()=>{})};
    off.push(onValue(ref(rt,'.info/connected'),s=>{on=!!s.val();if(on){onDisconnect(me).remove();onDisconnect(em).remove();push()}pc()}));
    off.push(onValue(ref(rt,`live/${code}/p`),s=>{const v=s.val()||{};peers=Object.keys(v).map(k=>({presence:v[k],sameTab:k===tab}));pc()},()=>{on=false}));
    return{peers:()=>peers,leave:async()=>{clearTimeout(tm);off.forEach(f=>f());await Promise.all([remove(me),remove(em)])},
      presence:async p=>{st=p;if(!tm)tm=setTimeout(push,Math.max(0,900-(Date.now()-at)))},
      onPeers:cb=>{pc=()=>cb(peers);return()=>{pc=()=>{}}},
      emit:async(_,m)=>{if(m.e!=null)await set(em,{...m,k:Math.random().toString(36).slice(2,9)})},
      on:(_,cb,cl)=>{const u=onValue(ref(rt,`live/${code}/e`),s=>{const v=s.val()||{},first=!seen;seen??={};for(const k in v){if(!first&&seen[k]!==v[k].k&&k!==tab)cb({data:v[k],sameTab:false});seen[k]=v[k].k}},()=>cl?.());return u}}}}}
const ready=(async()=>{const u=await signIn();return{db:{doc:wrap,collection:col},user:{id:async()=>u.uid,can:async()=>true},room:room(u.uid),acc,arc:arc(u.uid)}})();
ready.catch(e=>console.error('firebase',e));
window.claude={use:n=>ready.then(o=>o[n])};
window.EK_WEB=true;
// Üç günden eski odaları temizle
ready.then(async()=>{const q=await getDocs(query(collection(fs,'rooms'),where('t','<',new Date(Date.now()-4*864e5)),limit(5)));for(const d of q.docs)await deleteDoc(d.ref)}).catch(()=>{});
