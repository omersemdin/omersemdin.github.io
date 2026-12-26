/* Maç görüntüsü: 22 oyuncu gerçek saha ölçülerinde (105x68 m) kendi kararlarıyla hareket eder.
   Skoru ve olayları engine.js belirler; burası yalnızca onları sahada canlandırır. */
const FL=105,FW=68,rnd=(a,b)=>a+Math.random()*(b-a),hyp=Math.hypot,lerp=(a,b,t)=>a+(b-a)*t;
const TS=1.6,MINUTE=750; // sahadaki zaman hızı ve bir maç dakikasının süresi (ms)
function makeView(H){
  const sim={pos:[0,0],ag:{},gone:[],b:{x:FL/2,y:FW/2,z:0},fl:null,side:0,hold:null,want:null,free:true,mode:'kick',kick:0,flip:0,pin:{},dwell:.6,t:0,boost:1,cam:{x:FL/2,y:FW/2,w:60},last:null};
  const vis={dbg:0,q:[],cur:null,shown:[],sc:[0,0],pens:null,m:0,end:false,sim,mt:0,flash:0,fouls:null,full:false,dark:0,slow:1,pw:-1};
  const M=()=>H.M(),dir=i=>i^sim.flip;
  const U=(i,x)=>dir(i)?FL-x:x,Vv=(i,y)=>dir(i)?FW-y:y;
  const xy=(i,u,v)=>dir(i)?[FL-u,FW-v]:[u,v];
  const slot=(i,k)=>F[M().T[i].form][k];
  const A=(i,k)=>sim.ag[M().T[i].xi[k]];
  const each=fn=>{for(let i=0;i<2;i++)M().T[i].xi.forEach((id,k)=>{if(id!=null&&sim.ag[id])fn(sim.ag[id],i,k)})};
  const bu=i=>U(i,sim.b.x),bv=i=>Vv(i,sim.b.y),dist=(a,b)=>hyp(a.x-b.x,a.y-b.y);
  const pinK=(i,k,u,v,fast=1)=>{if(k>=0){const p=xy(i,u,v);sim.pin[i*20+k]=[p[0],p[1],fast]}};
  const nearest=(i,p,no=-1,gk=false)=>{let b=-1,bd=1e9;M().T[i].xi.forEach((id,k)=>{if(id==null||k===no||(!gk&&k===0))return;const a=sim.ag[id];if(!a)return;const d=hyp(a.x-p.x,a.y-p.y);if(d<bd){bd=d;b=k}});return b};
  // Kadrodaki değişiklikleri sahaya yansıt: giren kenardan girer, çıkan kenara yürür
  function sync(){
    const on=new Set();
    M().T.forEach((s,i)=>s.xi.forEach((id,k)=>{if(id==null)return;on.add(id);let a=sim.ag[id];
      if(!a){const [x,y]=vis.ready?[FL/2+rnd(-4,4),-2.5]:spot(i,k);a=sim.ag[id]={id,x,y,vx:0,vy:0,f:dir(i)?Math.PI:0,ph:rnd(0,6),w:rnd(0,99),run:null,rt:rnd(.5,4),slow:0,dive:0,i,k,gk:k===0,vm:P[id].g==='K'?6.6:clamp(6.5+(P[id].at[0]+ADJ-70)*.075,6.1,9.4)}}
      a.i=i;a.k=k;a.gk=k===0}));
    for(const id in sim.ag)if(!on.has(+id)){const a=sim.ag[id];delete sim.ag[id];if(vis.ready)sim.gone.push(a)}
    vis.ready=true;
  }
  // Santra dizilişi: herkes kendi yarı sahasında
  function spot(i,k){const [pos,x,y]=slot(i,k);let u=pos==='GK'?4:clamp(8+y*.5,10,47),v=x/100*FW;
    if(i===sim.kick&&pos==='ST'&&k===M().T[i].xi.findIndex((d,q)=>d!=null&&slot(i,q)[0]==='ST')){u=51.6;v=34.6}
    else if(i!==sim.kick&&hyp(u-52,v-34)<10)u=41;return xy(i,u,v)}
  /* ---- Takım yerleşimi ---- */
  function shape(i){
    const s=M().T[i],has=sim.side===i,b=bu(i),ln=tk(s,'line'),me=men(s),lo0=has?clamp(b-31,15,50)+ln*4+me*2:Math.min(clamp(b-22,8,45)+ln*5+me*1.5,Math.max(b-2.5,6));
    const hi=has?clamp(b+25,46,95):lo0+clamp(20+b*.17,22,36);
    // ofsayt çizgisi: rakibin sondan ikinci oyuncusu
    const us=[];M().T[1-i].xi.forEach((id,k)=>{const a=sim.ag[id];if(a)us.push(U(i,a.x))});us.sort((x,y)=>y-x);
    return{s,has,b,v:bv(i),lo:lo0,hi,off:Math.max(us[1]??80,b,52.5)-.7,w:tk(s,'width'),marked:new Set()};
  }
  function goal(a,i,k,G,o){
    const g=G[i],[pos,sx,sy]=slot(i,k),r=roleOf(g.s,k),t=sim.t;
    if(pos==='GK')return g.has?[clamp(g.b*.24,5,r===1?26:18),34+(g.v-34)*.15]:[clamp(2.4+(g.b-22)*.15,1.8,r===1?20:13),34+clamp((g.v-34)*(g.b<25?.24:.12),-5,5)];
    const f=(sy-20)/66,wide=Math.abs(sx-50)/50,sideBall=(sx-50)*(g.v-34)>0;
    let u=g.lo+f*(g.hi-g.lo),v=34+(sx-50)/50*34*(g.has?1+g.w*.07:.67+g.w*.05);
    v+=(g.v-v)*(g.has?.1+(1-wide)*.12:.33);
    if(g.has){
      if(pos==='LB'||pos==='RB'){if(g.b>38)u+=(sideBall?13:3)+(r===1?7:r===3?-9:0);if(r===2&&g.b>30)v=lerp(v,34,.5)}
      if(pos==='LW'||pos==='RW'||pos==='LM'||pos==='RM'){if(r===1&&g.b>58)v=lerp(v,34,.42);if(r===3)v=lerp(v,34,.35);if(!sideBall&&g.b>66)v=lerp(v,34,.45)}
      if(pos==='ST'){if(r===2)u-=9;if(g.b<45&&k%2)u-=6}
      if(pos==='CM'&&r===2&&g.b>55)u+=7;
      if(pos==='CB'&&r===1)u+=2;
    }
    u+=Math.sin(t*.55+a.w)*2.4;v+=Math.cos(t*.43+a.w*1.7)*2.6;
    if(a.run){u+=a.run[1];v+=a.run[2]}
    if(!g.has&&f<.72){ // adam kontrolü: bölgesine giren rakibin kale tarafında dur
      let bk=null,bd=pos==='CB'?11:9;M().T[1-i].xi.forEach((id,q)=>{const e=sim.ag[id];if(!e||q===0||g.marked.has(q))return;const eu=U(i,e.x),ev=Vv(i,e.y),d=hyp(eu-u,ev-v);if(d<bd){bd=d;bk=[q,eu,ev]}});
      if(bk){g.marked.add(bk[0]);const q=g.b<40?.75:.5;u=lerp(u,bk[1]-1.9,q);v=lerp(v,bk[2]+(34-bk[2])*.07,q)}
    }
    if(g.has&&f>.3)u=Math.min(u,g.off);
    return[clamp(u,3,101),clamp(v,2,66)];
  }
  /* ---- Bir adım ---- */
  function tick(dt){
    sync();sim.t+=dt;if(sim.mode==='play'&&!sim.b.out&&!sim.cine)sim.pos[sim.side]+=dt;
    if(sim.mode==='play'&&(sim.rt=(sim.rt||0)-dt)<=0){sim.rt=.09;const p=[];each((a,i)=>p.push([a.x,a.y,i]));(sim.rec??=[]).push([sim.b.x,sim.b.y,p,sim.side]);if(sim.rec.length>42)sim.rec.shift()}
    if(sim.hold!=null){const id=M().T[sim.side].xi[sim.hold];if(sim.hid!=null&&sim.hs===sim.side&&sim.hk===sim.hold&&id!==sim.hid){const k=M().T[sim.side].xi.indexOf(sim.hid);sim.hold=k>=0?k:null}
      sim.hk=sim.hold;sim.hs=sim.side;sim.hid=sim.hold==null?null:M().T[sim.side].xi[sim.hold]}else sim.hid=null;const b=sim.b,G=[shape(0),shape(1)];
    if(sim.fl){const f=sim.fl;f.t+=dt;const p=Math.min(1,f.t/f.T),e=f.shot?p:1-Math.pow(1-p,1.35);
      if(f.to&&M().T[f.to[0]].xi[f.to[1]]!==f.tid)f.to=null;
      b.x=lerp(f.x0,f.x1,e);b.y=lerp(f.y0,f.y1,e);b.z=f.z0*(1-p)+4*f.h*p*(1-p)+f.up*p;
      if(f.head&&p>.7&&!f.j){f.j=1;const r=f.to?A(...f.to):null;if(r)r.jump=.6;const q=nearest(1-f.to[0],{x:f.x1,y:f.y1});if(q>0&&dist(A(1-f.to[0],q),{x:f.x1,y:f.y1})<3.5)A(1-f.to[0],q).jump=.55}
      const rc=f.to?A(...f.to):null,early=rc&&!f.shot&&p>.5&&p<1&&b.z<.9&&dist(rc,b)<1.15;
      if(p>=1||early){sim.fl=null;if(!f.up)b.z=0;if(f.park)b.set=1;if(rc){const was=sim.side;sim.side=f.to[0];if(early||dist(rc,b)<1.9){const z=b.z;grab(f.to[1],rnd(.25,.85));if(f.head)b.z=z;if(f.cut&&was!==sim.side)tag(rc,'Araya girdi')}else sim.hold=null}
        // kimse yetişmediyse top bir süre daha yuvarlanır
        if(sim.hold==null&&!f.shot&&!f.park&&!b.out){const l=hyp(f.x1-f.x0,f.y1-f.y0)||1,q=Math.min(6,l/f.T*.3);b.vx=(f.x1-f.x0)/l*q;b.vy=(f.y1-f.y0)/l*q}}}
    else if(sim.hold==null&&!b.set&&!b.out&&(b.vx||b.vy)){b.x=clamp(b.x+b.vx*dt,.6,104.4);b.y=clamp(b.y+b.vy*dt,.6,67.4);const v=hyp(b.vx,b.vy),q=Math.max(0,v-3.6*dt)/(v||1);b.vx*=q;b.vy*=q}
    // baskı sırası
    const pr=[[],[]],ds=1-sim.side;M().T[ds].xi.forEach((id,k)=>{const a=sim.ag[id];if(a&&k)pr[ds].push([dist(a,sim.fl?{x:sim.fl.x1,y:sim.fl.y1}:b),k])});pr[ds].sort((x,y)=>x[0]-y[0]);const tb=sim.fl&&!sim.fl.shot?{x:sim.fl.x1,y:sim.fl.y1}:b;
    let chase=-1,rival=-1;if(!sim.fl&&sim.hold==null&&sim.mode==='play'&&!b.out&&!b.set){chase=nearest(sim.side,b,-1,bu(sim.side)<14);if(sim.free)rival=nearest(1-sim.side,b,-1,bu(1-sim.side)<14)}
    const near2=[];if(sim.hold!=null&&!sim.fl){const h=A(sim.side,sim.hold);if(h)near2.push(...M().T[sim.side].xi.map((id,k)=>[id!=null&&k&&k!==sim.hold&&sim.ag[id]?dist(sim.ag[id],h):99,k]).sort((x,y)=>x[0]-y[0]).slice(0,3).map(x=>x[1]))}
    each((a,i,k)=>{
      let t,fast=0;const key=i*20+k,g=G[i];
      if(sim.fl&&sim.fl.to&&!sim.fl.shot&&sim.fl.to[0]===i&&sim.fl.to[1]===k){t=[sim.fl.x1,sim.fl.y1];fast=1.05}
      else if(sim.pin[key]){t=[sim.pin[key][0],sim.pin[key][1]];fast=sim.pin[key][2]}
      else if(sim.mode==='kick'){t=spot(i,k);fast=.8}
      else if(sim.mode==='stand'){t=[a.x+Math.sin(sim.t+a.w)*.8,a.y+Math.cos(sim.t*.8+a.w)*.8]}
      else{
        a.rt-=dt;if(a.rt<=0){if(a.run){a.run=null;a.rt=rnd(1,4)}
          else if(g.has&&k&&k!==sim.hold){const f=(slot(i,k)[2]-20)/66,q=Math.random();a.run=f>.45?(q<.55?[0,rnd(9,17),rnd(-7,7)]:q<.8?[0,rnd(-13,-6),rnd(-4,4)]:[0,2,rnd(-14,14)]):[0,rnd(-3,8),rnd(-6,6)];a.rt=rnd(.8,1.9)}else a.rt=rnd(.6,2)}
        const isR=sim.fl&&sim.fl.to&&sim.fl.to[0]===i&&sim.fl.to[1]===k;
        if(isR){t=[sim.fl.x1,sim.fl.y1];fast=1}
        else if(chase>=0&&k===(i===sim.side?chase:rival)){const a_=hyp(b.x-a.x,b.y-a.y)/a.vm;t=[b.x+(b.vx||0)*Math.min(.6,a_),b.y+(b.vy||0)*Math.min(.6,a_)];fast=1.05}
        else if(sim.fl?.near&&sim.fl.near[0]===i&&sim.fl.near[1]===k){const f=sim.fl,l=hyp(f.x1-f.x0,f.y1-f.y0)||1;t=[f.x1+(f.x1-f.x0)/l*2.2,f.y1+(f.y1-f.y0)/l*2.2];fast=1}
        else if(i===sim.side&&sim.hold===k){t=drib(a,i,k,g);fast=k===0?.3:.72}
        else{const q=goal(a,i,k,G);t=xy(i,q[0],q[1]);if(a.run&&a.run[1]>6)fast=.95;
          if(i===ds&&k){const n=pr[ds].findIndex(x=>x[1]===k),hard=g.s.press>0||tk(g.s,'trans')>0,b0=bu(i),soft=g.s.press<0&&b0>62;
            if(k===sim.chg){t=[b.x,b.y];fast=1.15}
            else if(n===0){const gx=xy(i,0,34),d=hyp(gx[0]-tb.x,gx[1]-tb.y)||1,off=soft?7:sim.hold===0?9:sim.fl?3:1.9;t=[tb.x+(gx[0]-tb.x)/d*off,tb.y+(gx[1]-tb.y)/d*off];fast=soft?.5:.95}
            else if(n===1&&pr[ds][1][0]<22){const gx=xy(i,0,34),d=hyp(gx[0]-tb.x,gx[1]-tb.y)||1,off=hard?3:6;t=[lerp(t[0],tb.x+(gx[0]-tb.x)/d*off,.7),lerp(t[1],tb.y+(gx[1]-tb.y)/d*off,.7)];fast=hard?.9:.6}}
          else if(i===sim.side&&k&&sim.hold!=null&&sim.hold!==k){const h=A(i,sim.hold);if(h){const d=dist(a,h);if(d<7){t=[t[0]+(a.x-h.x)/(d||1)*6,t[1]+(a.y-h.y)/(d||1)*6]}else if(d>15&&d<27&&near2.includes(k)){t=[lerp(t[0],h.x+(a.x-h.x)/d*13,.45),lerp(t[1],h.y+(a.y-h.y)/d*13,.45)];fast=.7}}}}
      }
      a.tx=t[0];a.ty=t[1];a.fast=fast});
    // Karşı karşıya pozisyonda golcünün yanındaki savunmacı geçilir ve geride kalır
    if(sim.brk!=null&&sim.hold!=null&&sim.side!==sim.brk){const h=A(sim.side,sim.hold);if(h)each((a,i,k)=>{if(i===sim.brk&&k&&a.slow<=0&&dist(a,h)<3.2){a.slow=1.6;if(dist(a,h)<1.8)a.fall=.7}})}
    // hareket
    const all=[];each(a=>all.push(a));
    for(const a of all){
      let dx=a.tx-a.x,dy=a.ty-a.y;const d=hyp(dx,dy)||.001;let vmx=a.vm*(a.slow>0?.25:1)*sim.boost;a.slow-=dt;
      let sp=Math.min(d*2.4,vmx*(a.fast||(d>11?.88:d>5?.62:.36)));
      dx=dx/d*sp;dy=dy/d*sp;
      if(!sim.pin[a.i*20+a.k])for(const o of all)if(o!==a){const q=dist(a,o),m=o.i===a.i?4.4:1.7;if(q<m&&q>.01){const z=(m-q)*(o.i===a.i?1.1:2.2);dx+=(a.x-o.x)/q*z;dy+=(a.y-o.y)/q*z}}
      const dl=hyp(dx,dy),dm=a.vm*1.12*sim.boost*(sim.brk===a.i&&!a.gk?.8:1);if(dl>dm){dx*=dm/dl;dy*=dm/dl}const ax=dx-a.vx,ay=dy-a.vy,al=hyp(ax,ay)||.001,lim=(a.fast?13:8.5)*sim.boost*dt;const q=Math.min(1,lim/al);a.vx+=ax*q;a.vy+=ay*q;
      a.x=clamp(a.x+a.vx*dt,-3,108);a.y=clamp(a.y+a.vy*dt,-3,71);a.dive=Math.max(0,a.dive-dt);a.jump=Math.max(0,(a.jump||0)-dt);a.fall=Math.max(0,(a.fall||0)-dt);if(a.fall>0){a.vx*=.86;a.vy*=.86}
      const v=hyp(a.vx,a.vy),want=v>1.4?Math.atan2(a.vy,a.vx):Math.atan2(b.y-a.y,b.x-a.x);let df=((want-a.f+Math.PI*3)%(Math.PI*2))-Math.PI;a.f+=df*Math.min(1,dt*(v>1.4?8:4));a.ph+=v*dt*2.1;a.v=v}
    sim.gone=sim.gone.filter(a=>{if(a.to){const d=hyp(a.to.x-a.x,a.to.y-a.y)||1,q=d>1.2?Math.min(8.4,d*2.4):0;a.vx=(a.to.x-a.x)/d*q;a.vy=(a.to.y-a.y)/d*q;a.x+=a.vx*dt;a.y+=a.vy*dt;a.v=q;a.ph+=q*dt*2.1;if(q)a.f=Math.atan2(a.vy,a.vx);return true}if(a.stay>0){a.stay-=dt;a.v=0;return true}const d=hyp(FL/2-a.x,-4-a.y);if(d<1.5)return false;a.vx=(FL/2-a.x)/d*4.5;a.vy=(-4-a.y)/d*4.5;a.x+=a.vx*dt;a.y+=a.vy*dt;a.f=Math.atan2(a.vy,a.vx);a.v=4.5;a.ph+=4.5*dt*2.1;return true});
    if(!sim.fl&&sim.hold!=null){const h=A(sim.side,sim.hold);if(!h)sim.hold=null;else{sim.last=[sim.side,sim.hold];if(sim.mode!=='kick'&&!b.set&&b.z<1){const o=h.gk&&sim.hand?.35:.85+Math.abs(Math.sin(h.ph))*.35;const ox=h.x+Math.cos(h.f)*o-b.x,oy=h.y+Math.sin(h.f)*o-b.y,od_=hyp(ox,oy)||.001,mv=Math.min(od_*Math.min(1,dt*16),dt*13);b.x+=ox/od_*mv;b.y+=oy/od_*mv}}}
    else if(chase>=0){const c=A(sim.side,chase),r=rival>=0?A(1-sim.side,rival):null,dc=c?dist(c,b):9,dr=r?dist(r,b):9;if(dr<1.3&&dr<dc){sim.side=1-sim.side;grab(rival,rnd(.3,.7));tag(r,'Topu aldı')}else if(dc<1.3)grab(chase,rnd(.2,.7))}
    if(sim.free&&sim.mode==='play'&&!sim.fl&&sim.hold!=null){sim.dwell-=dt;const h=A(sim.side,sim.hold),op=nearest(1-sim.side,b),od=op>=0?dist(A(1-sim.side,op),b):9;
      if(sim.want!=null&&sim.want!==sim.side){if(sim.dwell<.35||od<2.4)lose(sim.want)}
      else if(sim.dwell<=0||(od<1.9&&sim.dwell<.45&&h&&!h.gk)){sim.chg=null;pass()}else sim.chg=null}
  }
  // Top süren oyuncu: boş alana, kaleye doğru
  function drib(a,i,k,g){
    if(k===0)return[a.x,a.y];let best=null;const u=U(i,a.x),v=Vv(i,a.y);
    for(let n=-3;n<=3;n++){const an=n*.42,tu=u+Math.cos(an)*7,tv=v+Math.sin(an)*7;if(tv<2.5||tv>65.5)continue;const [x,y]=xy(i,tu,tv);let fr=12;M().T[1-i].xi.forEach((id,q)=>{const e=sim.ag[id];if(e&&q)fr=Math.min(fr,hyp(e.x-x,e.y-y))});
      let sc=fr*1.1+(tu>88?-6:Math.cos(an)*4)+(tu>70?-(Math.abs(tv-34)-14)*.05:0);if(!best||sc>best[0])best=[sc,x,y]}
    return best?[best[1],best[2]]:[a.x,a.y]}
  function kickTo(x1,y1,o={}){const b=sim.b;b.z=o.z0||0;const d=hyp(x1-b.x,y1-b.y);b.set=0;b.vx=b.vy=0;sim.hand=0;sim.ts=sim.t;sim.fl={cut:o.cut,near:o.near,head:o.head,z0:o.z0||0,x0:b.x,y0:b.y,x1,y1,t:0,T:Math.max(.16,d/(o.sp||(d>26?23:19))),h:o.h??(d>30?4.5:d>22?1.6:0),to:o.to||null,shot:o.shot,lock:o.lock,park:o.park,up:o.up||0,tid:o.to?M().T[o.to[0]].xi[o.to[1]]:null};sim.hold=null}
  // Pas, alıcının koştuğu yere atılır ve düz gider
  function passTo(i,k,o={}){const r=A(i,k);if(!r)return;const b=sim.b;let x=o.x??r.x,y=o.y??r.y;if(o.x==null){const v=hyp(r.vx,r.vy),m=Math.min(1,7/(v||1))*.85;for(let n=0;n<3;n++){const T=hyp(x-b.x,y-b.y)/(o.sp||19);x=clamp(r.x+r.vx*T*m,1.5,103.5);y=clamp(r.y+r.vy*T*m,1.5,66.5)}}
    else for(let n=0;n<3;n++){const D=hyp(x-b.x,y-b.y),T=D/(o.sp||(D>26?23:19)),L=hyp(x-r.x,y-r.y),q=Math.max(0,r.vm*T*.8-.6);if(L>q){x=r.x+(x-r.x)/L*q;y=r.y+(y-r.y)/L*q}}
    kickTo(clamp(x,1,104),clamp(y,1,67),{...o,to:[i,k]})}
  const grab=(k,dw)=>{sim.b.z=0;sim.hold=k;sim.dwell=dw;sim.ts=sim.t;sim.b.vx=sim.b.vy=0;sim.chg=null},tag=(a,t)=>{if(a){vis.tag={a,t,n:1100};const n=P[a.id].s;talk(t==='Araya girdi'?`${n} araya girdi.`:t==='Taça çıktı'?'Top taca çıktı.':t==='Faul'?'':`Topu ${n} ${t==='Topu aldı'?'aldı':'kaptı'}.`,a.i)}},talk=(t,i,now)=>{if(t&&!vis.rep)H.live?.(t,i,now)};
  function pass(){
    const i=sim.side,k=sim.hold,h=A(i,k),s=M().T[i],u=U(i,h.x),dirc=tk(s,'pass'),c=[];
    s.xi.forEach((id,q)=>{const a=sim.ag[id];if(!a||q===k||(q===0&&(u>38||Math.random()<.5)))return;const d=dist(a,h);if(d<5||d>46)return;const du=U(i,a.x)-u;
      let open=9,lane=6;M().T[1-i].xi.forEach((e,n)=>{const z=sim.ag[e];if(!z||!n)return;open=Math.min(open,dist(z,a));const t=clamp(((z.x-h.x)*(a.x-h.x)+(z.y-h.y)*(a.y-h.y))/(d*d),.1,.95);lane=Math.min(lane,hyp(h.x+(a.x-h.x)*t-z.x,h.y+(a.y-h.y)*t-z.y))});
      let hi=lane<1.6&&d>19,w=Math.exp(-Math.abs(d-(dirc>0?24:dirc<0?11:16))/(dirc>0?15:10))*(.25+open*.16)*(hi?.3:lane<1.3?.03:.12+lane*.2)*(open<1.8?.35:1)*Math.exp(clamp(du,-20,22)*(u>76?-.02:.032+dirc*.01));if(U(i,a.x)>90)w*=.35;if(du<-14)w*=.12;c.push([w,q,d,hi])});
    if(!c.length){sim.dwell=.4;return}
    const q=pickW(c,x=>x[0]*x[0]),r_=A(i,q[1]),n1=P[h.id].s,n2=P[r_.id].s,dd=U(i,r_.x)-u;talk(q[2]>27?`${n1} uzun oynadı, hedefte ${n2} var.`:u+dd>68&&dd>5?`${n1} ileri oynadı, ${n2} topla buluşuyor.`:dd<-9?`${n1} geriye döndü, ${n2} oyunu kuruyor.`:Math.abs(r_.y-h.y)>18?`${n1} oyunun yönünü değiştirdi.`:'',i);passTo(i,q[1],{h:q[3]?Math.max(2.8,q[2]*.13):q[2]>30?4:q[2]>22&&Math.random()<.4?2:0});
  }
  /* Top kaybı: top her zaman görünen bir sebeple el değiştirir. Ya rakip ayağından alır,
     ya bir arkadaşa atılan pasın önüne geçer, ya da top taca çıkar. j: topu kazanacak takım */
  function lose(j){
    const i=1-j,b=sim.b;if(sim.side!==i||sim.fl||sim.hold==null)return;const h=A(i,sim.hold),op=nearest(j,b);if(!h||op<0)return;
    const od=dist(A(j,op),b),el=sim.t-(sim.ts??0);
    if(od<1.7||(el>3.4&&od<3))return take(j,op);
    if(od<4.8){sim.chg=op;if(h.slow<=0)h.slow=.25;return}
    if(el<.25)return;
    if(sim.free&&!h.gk&&Math.min(b.y,FW-b.y)<9&&Math.random()<.3)return throwLost(j);
    if(steal(i,j,h))return;
    sim.chg=op;if(h.slow<=0&&!h.gk)h.slow=.25;if(h.gk&&el>1){const q=nearest(i,{x:xy(i,45,34)[0],y:34},0);if(q>0)passTo(i,q,{h:5,sp:23})}
  }
  // Pas arası: gerçek bir arkadaşa atılan pasın yoluna yetişebilen rakip topu keser
  function steal(i,j,h){
    const b=sim.b,hu=U(i,h.x),sp=17;let best=null;
    M().T[i].xi.forEach((id,q)=>{const a=sim.ag[id];if(!a||!q||q===sim.hold)return;const d=dist(a,b);if(d<9||d>36)return;const ux=(a.x-b.x)/d,uy=(a.y-b.y)/d,du=U(i,a.x)-hu;
      M().T[j].xi.forEach((e_,n)=>{const e=sim.ag[e_];if(!e||!n)return;const m=clamp((e.x-b.x)*ux+(e.y-b.y)*uy+1,d*.4,d-1.2);if(m<5)return;const x=b.x+ux*m,y=b.y+uy*m,L=hyp(e.x-x,e.y-y),T=m/sp;
        if(L>e.vm*T*.6+.6||x<2||x>103||y<2||y>66)return;const w=(1+clamp(du,-8,14)*.04)*Math.exp(-Math.abs(d-17)/13)*(.4+m/d)*(L>1?1:.55);if(!best||w>best[0])best=[w,q,n,x,y]})});
    if(!best)return false;kickTo(best[3],best[4],{sp,h:0,to:[j,best[2]],cut:1,near:[i,best[1]]});return true}
  // Taç: top çizgiden çıkar, rakip kullanır
  function throwLost(j){const b=sim.b,i=1-j,y=b.y<34?-.6:FW+.6,x=clamp(b.x+rnd(1,6)*(dir(i)?-1:1),4,101);tag(A(i,sim.hold),'Taça çıktı');kickTo(x,y,{sp:14,h:.4});sim.free=false;
    vis.q.unshift({till:()=>!sim.fl,max:900},{on:()=>{sim.side=j;sim.b.out=1;const k=nearest(j,sim.b);sim.thr=k;sim.pin[j*20+k]=[x,y,1]},till:()=>{const a=A(j,sim.thr);return!a||hyp(a.x-x,a.y-y)<1},max:2200},{on:()=>{sim.b.out=0;sim.pin={};grab(sim.thr,.35);sim.free=true},max:60})}
  // İkili mücadele: topa ulaşan savunmacı kapar, kaptıran bir an sendeler
  function take(j,op){const h=A(1-j,sim.hold);if(h)h.slow=.8;sim.side=j;grab(op,rnd(.5,1));tag(A(j,op),'Topu kaptı')}
  /* ---- Sahneler ---- */
  const idx=(i,id)=>id==null?-1:M().T[i].xi.indexOf(id);
  const Q=(...a)=>vis.q.push(...a);
  const ball=(i,u,v,set=1)=>{const p=xy(i,u,v);Object.assign(sim.b,{x:p[0],y:p[1],z:0,out:0,set});sim.fl=null};
  const put=(i,k,u,v,au=u,av=v)=>{const a=A(i,k);if(!a)return;const p=xy(i,u,v),q=xy(i,au,av);a.x=p[0];a.y=p[1];a.vx=a.vy=0;a.run=null;a.fall=0;a.dive=0;a.f=Math.atan2(q[1]-p[1],q[0]-p[0])||(dir(i)?Math.PI:0)};
  const cut=fn=>({fade:()=>{sim.old=sim.rec;sim.rec=[];fn()}});
  // Kesmede herkesi topa göre doğru yerine koy
  function settle(skip=[]){const G=[shape(0),shape(1)];each((a,i,k)=>{if(skip.includes(i*20+k))return;a.run=null;const pin=sim.pin[i*20+k],q=pin?[pin[0]+rnd(-1.2,1.2),pin[1]+rnd(-1.2,1.2)]:xy(i,...goal(a,i,k,G));a.x=clamp(q[0],0,FL);a.y=clamp(q[1],0,FW);a.vx=a.vy=0;a.fall=a.dive=a.cel=0;a.f=Math.atan2(sim.b.y-a.y,sim.b.x-a.x)})}
  const clear=()=>{sim.brk=null;sim.b.vx=sim.b.vy=0;sim.pin={};sim.mode='play';sim.boost=1;sim.free=false;sim.want=null;sim.chg=null;sim.hand=0;vis.slow=1};
  const cine=(i,kind)=>{sim.cine={i,kind,c:null,at:null}},top=()=>{sim.cine=null;vis.slow=1};
  const resume=(i,k)=>({on:()=>{if(k==='n'){sim.fl=null;const q=nearest(i,sim.b),a=A(i,q);if(a&&dist(a,sim.b)>2.5&&sim.jump!==undefined&&vis.dark>0)put(i,q,bu(i)-1,bv(i),105,34);return resume(i,q<0?null:q).on()}const fl=sim.fl;clear();top();sim.free=true;sim.ts=sim.t;sim.b.set=0;sim.b.out=0;if(i!=null&&!(k==null&&fl?.to&&fl.to[0]===i)){sim.side=i;sim.hold=k??null;sim.fl=null;sim.dwell=k===0?1.1:.5}},max:30});
  // i takımı topu gerçekten kapana kadar oyna
  const own=i=>{let was;return{on:()=>{was=sim.side;sim.free=false;sim.mode='play';sim.want=null;sim.ts=sim.t-.2},
    till:()=>{if(sim.side!==i&&!sim.fl){if(sim.hold==null)sim.side=i;else lose(i)}return sim.side===i&&!sim.fl&&sim.hold!=null&&(was===i||sim.t-sim.ts>.35)},max:5200}};
  const line=(i,flip)=>{sim.kick=i;clear();sim.free=false;if(flip!=null)sim.flip=flip;sim.mode='kick';sim.hold=null;sim.side=i;Object.assign(sim.b,{x:FL/2,y:FW/2,z:0,set:1,out:0});sim.fl=null;each((a,s,k)=>{const p=spot(s,k);a.x=p[0];a.y=p[1];a.vx=a.vy=0;a.fall=a.dive=a.cel=0;a.run=null;a.f=Math.atan2(FW/2-a.y,FL/2-a.x)})};
  const kickoff=(i,flip)=>[cut(()=>{top();line(i,flip)}),{max:450},{on:()=>{sim.mode='play';sim.side=i;sim.b.set=0;sim.hold=nearest(i,sim.b);sim.dwell=.25;sim.free=true;sim.want=i},max:200}];
  const goalKick=j=>[cut(()=>{top();clear();sim.side=j;ball(j,5.5,34+rnd(-6,6));sim.hold=null;settle();const b=sim.b;put(j,0,bu(j)-1.2,bv(j),40,34)}),{max:350},resume(j,0)];
  const boxMen=(i,ex)=>{ // duran topta ceza sahasını doldur
    const sp=[[97,30],[95,38],[93,33],[99,37],[91,41],[92,26]],at=[],df=[];M().T[i].xi.forEach((id,k)=>{if(id!=null&&k&&!ex.includes(k))at.push(k)});at.sort((x,y)=>P[M().T[i].xi[y]].at[5]-P[M().T[i].xi[x]].at[5]);
    at.forEach((k,n)=>{if(n<5)pinK(i,k,sp[n][0]+rnd(-1,1),sp[n][1]+rnd(-1,1));else if(n<7)pinK(i,k,82+n,n%2?26:42);else pinK(i,k,56,20+n*4)});
    M().T[1-i].xi.forEach((id,k)=>{if(id!=null&&k)df.push(k)});df.forEach((k,n)=>{const q=n<6?[FL-sp[n][0]-1.6,FW-sp[n][1]]:n<8?[5,30+(n-6)*7]:[20+n,24+(n-8)*18];pinK(1-i,k,q[0],q[1])})};
  // Yakın çekim sonucu ele vermesin: goller bazen normal çekimde, kaçan toplar bazen yakın çekimde
  const danger=o=>{if(vis.rep)return true;const h=(o.xg*9973)%1;return o.k==='goal'||o.inn||o.k==='post'||['one','fk'].includes(o.kind)||o.xg>.115?h<.6:h<.2};
  function shotScene(o){
    const i=o.s,j=1-i,g=o.k,kS=()=>{const k=idx(i,o.sh);return k<0?nearest(i,sim.b):k},kA=()=>{const k=idx(i,o.as);return k<0||k===kS()?-1:k},sd=o.lat>50?1:-1,off=(o.lat-50)/32;
    const corner=/^Korner/.test(o.t),kind=o.kind,big=danger(o)||(kind==='head'&&o.as==null&&!corner);let su,sv,au,av;
    su=kind==='fk'?rnd(78,83):kind==='out'?rnd(79,84):kind==='head'?rnd(97,99.5):kind==='one'?rnd(91,95):rnd(91,96);
    sv=34+off*(kind==='out'||kind==='fk'?11:kind==='head'?5:kind==='one'?7:11);
    au=corner?104.6:kind==='head'?rnd(92,99):kind==='one'?rnd(66,74):kind==='out'?rnd(74,82):rnd(84,93);
    av=corner?(sd>0?67.6:.4):kind==='head'?(sd>0?rnd(59,64):rnd(4,9)):34+sd*-1*rnd(9,17);
    if(kind==='one')av=34+sd*rnd(-6,12);
    // Son savunmacının hizası. Pas çıkana kadar golcü bunun önüne geçmez
    const lineU=()=>{const a=[];M().T[j].xi.forEach(id=>{const z=sim.ag[id];if(z)a.push(U(i,z.x))});a.sort((x,y)=>y-x);return Math.max(a[1]??90,bu(i),52.5)},wt=kind==='head'?6:kind==='one'?17:9;
    const ready=()=>{const a=S0();if(!a)return true;const L=lineU(),u=Math.min(su-(kind==='one'?12:2),L-.5);pinK(i,kS(),u,sv+sd*(kind==='head'?2:0),1);const k=kA(),q=k>=0?A(i,k):null;return U(i,a.x)<=L+.25&&hyp(U(i,a.x)-u,Vv(i,a.y)-sv)<(kind==='one'?9:5)&&U(i,a.x)>su-(kind==='one'?24:10)&&(!q||hyp(U(i,q.x)-au,Vv(i,q.y)-av)<(kind==='head'?8:12))};
    const S0=()=>A(i,kS()),near=(a,u,v,d)=>{const p=xy(i,u,v);return!a||hyp(a.x-p[0],a.y-p[1])<d};
    if(kind==='fk'||corner){
      Q(cut(()=>{clear();sim.side=i;sim.hold=null;corner?ball(i,au,av):ball(i,su,sv);
        if(corner)boxMen(i,[kA(),kS()]);else{boxMen(i,[kS()]);for(let n=1;n<5;n++){const u=su+9.2,v=34+(sv-34)*.45+(n-2.5)*.95;pinK(j,[2,3,6,7][n-1],FL-u,FW-v)}}
        pinK(j,0,1,34);if(corner){pinK(i,kA(),104.9,av);pinK(i,kS(),su-7,sv+sd*3)}else pinK(i,kS(),su-3.4,sv-1.4);settle();cine(i,corner?'corner':'fk');const w=corner?kA():kS();if(w>=0)talk(`${corner?'Korner':'Tehlikeli yerden serbest vuruş'}. Topun başında ${P[M().T[i].xi[w]].s} var.`,i,1)}),{max:750});
      if(corner)Q({on:()=>{sim.b.set=0;pinK(i,kS(),su,sv);const p=xy(i,su,sv);kickTo(p[0],p[1],{h:4.2,up:1.95,head:1,sp:21,lock:1,to:[i,kS()]})},till:()=>!sim.fl,max:1700});
      else Q({on:()=>pinK(i,kS(),su-.7,sv),till:()=>near(S0(),su-.7,sv,.9),max:900});
    }else{
      const wait=kind==='head'?9:kind==='one'?17:11;
      if(!vis.rep)Q(own(i));
      if(big)Q(cut(()=>{ // yakın kameraya kes: pas verecek oyuncu topla, golcü koşuya hazır
        clear();sim.side=i;const k=kA(),c=k>=0?k:kS();if(k>=0)ball(i,au-3.5,av,0);else ball(i,su-10,sv+sd*3,0);sim.hold=c;const keepK=[i*20+kS(),i*20+c];settle(keepK);
        put(i,kS(),su-wait,sv+sd*(kind==='head'?5:3),105,34);if(k>=0){put(i,k,au-4.2,av,105,34);pinK(i,k,au,av,.6);pinK(i,kS(),su-wait+2,sv+sd*3,.4);const a=S0(),L=lineU();if(a&&U(i,a.x)>L-.4)put(i,kS(),L-.8,sv+sd*3,105,34)}else pinK(i,kS(),su,sv,.85);
        if(kind==='one'){let n=0;M().T[j].xi.forEach((id,q)=>{const a=A(j,q);if(a&&q&&U(i,a.x)>su-wait+3)put(j,q,FL-(su-wait+1+(n%3)),FW-(14+n++*10))})}
        cine(i,'play');talk(`Tehlikeli atak! Top ${P[M().T[i].xi[c]].s} ayağında.`,i,1)}),{max:k0()?420:150});
      else Q({on:()=>{const k=kA(),b=bu(i);sim.free=false;if(b<su-42&&sim.hold!==k){let m=-1,bd=1e9;M().T[i].xi.forEach((id,q)=>{const a=sim.ag[id];if(!a||!q||q===kS()||q===k||q===sim.hold)return;const d=Math.abs(U(i,a.x)-(b+su)/2);if(d<bd){bd=d;m=q}});if(m>=0)passTo(i,m)}
        if(k>=0)pinK(i,k,au,av);ready()},till:()=>!sim.fl,max:1200},
        ...(o.as!=null?[{on:()=>{const k=kA();if(k>=0&&sim.hold!==k){const a=A(i,k),p=xy(i,au,av);passTo(i,k,{x:lerp(a.x,p[0],.65),y:lerp(a.y,p[1],.65)})}},till:()=>!sim.fl&&(kA()<0||sim.hold===kA()),max:2200}]:[]));
      if(o.as!=null)Q({on:()=>{ready()},till:ready,max:5200},
        {on:()=>{if(kind==='one')sim.brk=j;const p=xy(i,kind==='one'?su-5:su,sv);passTo(i,kS(),{x:p[0],y:p[1],...(kind==='head'?{up:1.95,head:1}:{}),h:kind==='head'?3.2:kind==='one'&&Math.random()<.5?2.2:.1,sp:kind==='head'?19:21})},till:()=>!sim.fl,max:2200},
        {on:()=>{if(sim.hold!==kS()){sim.hold=null;pinK(i,kS(),bu(i),bv(i),1.2)}},till:()=>dist(S0(),sim.b)<1.8,max:3200},
        ...(kind==='head'?[]:[{on:()=>{sim.side=i;if(dist(S0(),sim.b)<1.9)grab(kS(),.5);pinK(i,kS(),su,sv,.95)},till:()=>near(S0(),su,sv,2.2),max:kind==='one'?2600:2200}]));
      else Q({on:()=>{if(sim.hold!==kS()&&sim.side===i)passTo(i,kS())},till:()=>!sim.fl,max:1900},{on:()=>{sim.side=i;if(kind==='one')sim.brk=j},till:()=>{const a=S0();if(!a)return true;if(dist(a,sim.b)>1.8){sim.hold=null;pinK(i,kS(),bu(i),bv(i),1.1);return false}if(sim.hold!==kS())grab(kS(),.5);pinK(i,kS(),su,sv,.95);return near(a,su,sv,2.5)},max:5200});
    }
    // vuruş
    const gy=34+rnd(-3,3);
    Q({on:()=>{if(sim.cine)vis.slow=.55;const u0=bu(i),v0=bv(i),in_=g==='goal'||o.inn,far=kind==='fk'?2.4:kind==='head'?.8:rnd(.2,1.1);let u1,v1;
      if(in_){u1=106.8;v1=gy}else if(g==='save'){u1=103.4;v1=gy}else if(g==='post'){u1=105;v1=34+(gy>34?3.7:-3.7)}else if(g==='block'){u1=lerp(u0,105,.32);v1=lerp(v0,gy,.32)}else{u1=108.5;v1=34+(sv>34?-1:1)*rnd(5,9)}
      const p=xy(i,u1,v1);sim.pin={};kickTo(p[0],p[1],{shot:1,sp:kind==='head'?21:31,h:far,z0:kind==='head'?1.9:0});const ks=S0();if(ks)ks.hit=.35;
      const kp=A(j,0);if(kp){pinK(j,0,FL-103.6,FW-(g==='save'?gy:in_?34+(gy-34)*.35:lerp(34,gy,.7)));if(g!=='block'){kp.dive=.9;kp.dv=(p[1]-kp.y)>0?1:-1;kp.vy+=kp.dv*(g==='save'?5:3)}}
      if(g==='block'){const d=nearest(j,{x:p[0],y:p[1]});if(d>=0)pinK(j,d,FL-u1,FW-v1)}},till:()=>!sim.fl,max:1100});
    const D=g==='goal'?2500:g==='var'?1500:sim_d(big);
    Q({say:o,d:D,goal:g==='goal'?1:g==='var'?2:0,on:()=>{vis.slow=1;const b=sim.b;
      if(g==='goal'||o.inn){b.out=1;joy(i,kS())}
      else if(g==='save'){sim.side=j;sim.hold=0;sim.hand=1}
      else if(g==='post'||g==='block'){let p=xy(i,rnd(84,92),34+rnd(-16,16));const k=nearest(j,{x:p[0],y:p[1]}),z=A(j,k);if(z)p=[clamp(z.x+rnd(-1.5,1.5),2,103),clamp(z.y+rnd(-1.5,1.5),2,66)];kickTo(p[0],p[1],{sp:16,h:1,to:k>=0?[j,k]:null});sim.side=j}
      else{b.out=1;sim.side=j;sim.hold=null}}});
    if(vis.rep)return;
    if(g==='goal')Q(...kickoff(j));
    else if(g==='var')Q(...monitor(i,/ofsayt/.test(o.t)));
    else if(g==='miss')Q(...goalKick(j));
    else if(big)Q(cut(()=>{top();if(g==='save'){clear();sim.side=j;settle([j*20]);sim.hold=0;sim.hand=1}}),resume(j,g==='save'?0:undefined));
    else Q(resume(j,g==='save'?0:undefined));
    function k0(){return o.as!=null}
  }
  const sim_d=big=>big?1500:1050;
  // Gol sevinci: golcü köşeye koşar, arkadaşları peşinden
  function joy(i,k){sim.mode='stand';sim.pin={};if(sim.cine)sim.cine.at=[i,k];{const z=A(i,k);if(z)z.cel=1}const v=bv(i)>34?63:5,a=[];pinK(i,k,99,v);M().T[i].xi.forEach((id,q)=>{const z=sim.ag[id];if(z&&q&&q!==k)a.push([dist(z,sim.b),q])});a.sort((x,y)=>x[0]-y[0]).slice(0,6).forEach(([,q],n)=>{A(i,q).cel=1;pinK(i,q,99-(n%3-1)*1.9,v+(v>34?-1:1)*(1.7+n*.75),1)})}
  // Ceza sahasında faul: hücumcu topla girer, savunmacı düşürür
  function foulScene(o){const i=o.s,j=1-i,v=34+rnd(-10,10),kv=()=>Math.max(1,idx(i,o.vic)),kf=()=>{const k=idx(j,o.f);return k>0?k:nearest(j,sim.b)};
    Q(own(i),cut(()=>{clear();sim.side=i;ball(i,83,v,0);const a=kv(),f=kf();sim.hold=a;settle([i*20+a,j*20+f]);put(i,a,82,v,105,34);put(j,f,FL-91,FW-lerp(v,34,.5),0,34);pinK(i,a,96,lerp(v,34,.25),.8);cine(i,'play')}),
      {on:()=>{sim.chg=kf()},till:()=>{const a=A(i,kv()),f=A(j,kf());if(f)pinK(j,kf(),FL-bu(i),FW-bv(i),1.1);return!a||!f||(U(i,a.x)>89.5&&dist(a,f)<1.7)},max:2200},
      {on:()=>{vis.slow=.6;const a=A(i,kv()),f=A(j,kf());sim.hold=null;sim.chg=null;sim.b.set=1;sim.mode='stand';sim.pin={};if(a)a.fall=3.2;if(f)f.fall=.9},max:750},{on:()=>{vis.slow=1},max:20})}
  // Hakem figürü: u,v hücum yönünde saha konumu, look: baktığı açı
  const refMan=(u,v,look,card)=>({u,v,look,card,a:{vx:0,vy:0,v:0,ph:0,dive:0,fall:0,hit:0,k:0,id:-1,ref:1}});
  // VAR: hakem kenardaki monitöre gider
  function monitor(i,off){return[cut(()=>{const rec=(sim.old||[]).slice();sim.mode='stand';sim.pin={};sim.fl=null;sim.hold=null;cine(i,'var');sim.cine.R=refMan(60,65.05,0);sim.cine.vr=rec;sim.cine.off=off;sim.cine.T=0;vis.slow=1}),{max:2400}]}
  // Karar: hakem kameraya döner. sg: 'no' iptal, 'yes' gol
  const signal=sg=>{const c=sim.cine;if(c?.R){c.R.look=Math.PI;c.R.sig=sg}};
  const man2=(u,v,look,kit,x={})=>({u,v,look,kit,...x,a:{vx:0,vy:0,v:0,ph:0,dive:0,fall:0,hit:0,k:5,id:-1,num:x.num}});
  // Sakatlık: oyuncu yerde, sağlık görevlisi başında
  function injScene(o){const i=o.s;let g=null;Q(cut(()=>{const u=clamp(bu(i),44,86),v=clamp(bv(i),14,54),p=xy(i,u,v);clear();sim.side=i;sim.hold=null;sim.mode='stand';ball(i,u-4,v+5);settle();
      g=sim.ag[o.id];const on=!!g;g??=sim.gone.find(a=>a.id===o.id);if(!g){g={id:o.id,x:0,y:0,vx:0,vy:0,f:0,ph:0,w:0,run:null,rt:1,slow:0,dive:0,fall:0,i,k:5,gk:false,vm:7};sim.gone.push(g)}
      if(on)sim.pin[i*20+g.k]=[p[0],p[1],0];Object.assign(g,{x:p[0],y:p[1],vx:0,vy:0,v:0,dive:0,fall:9,stay:9,f:dir(i)?Math.PI:0});
      each((a,s,k)=>{const d=hyp(a.x-p[0],a.y-p[1]);const cu=U(i,a.x),cv_=Vv(i,a.y);if(a!==g&&cu>u-9&&cu<u+2&&Math.abs(cv_-v)<5){const q=xy(i,cu,clamp(v+(cv_>=v?1:-1)*rnd(6.5,9),1,67));a.x=q[0];a.y=q[1];a.vx=a.vy=0;return}if(a!==g&&d<5){a.x+=(a.x-p[0]||1)/(d||1)*(5.5-d);a.y+=(a.y-p[1]||1)/(d||1)*(5.5-d)}});
      cine(i,'inj');sim.cine.R={u,v};if(!on)sim.cine.G=g;else sim.cine.nm=o.id;const kt=['#f4f1e6','#d91e18'];sim.cine.X=[man2(u+.9,v+1.15,-2.2,kt,{num:'+'}),man2(u+1.3,v-1.3,2.4,kt,{num:'+',bag:1}),refMan(u+4.5,v+2.6,Math.PI)]}),{max:500},{say:o,d:2300,on:()=>{vis.flash=6}},{on:()=>{if(g){g.fall=.6;g.stay=.5}},max:350},cut(()=>{top();sim.pin={};sim.mode='play'}),resume())}
  // Oyuncu değişikliği: dördüncü hakem tabelayı kaldırır, çıkan ve giren kenarda karşılaşır
  function subScene(o){Q(cut(()=>{sim.mode='stand';sim.free=false;sim.pin={};cine(0,'sub');each(a=>{const u=U(0,a.x),v=Vv(0,a.y);if(u>42&&u<64&&v>54){const q=xy(0,u,v-14);a.x=q[0];a.y=q[1];a.vx=a.vy=0}});const kt=H.kit(o.s),n=id=>P[id].s;sim.cine.R={u:52,v:66.3};
      sim.cine.X=[{...refMan(53.2,66.3,Math.PI),board:1},man2(51.7,64.7,1.15,P[o.out].g==='K'?H.gk(o.s):kt,{nm:'▼ '+n(o.out),nc:'#ff8a7e',num:'',path:[[0,51.2,62.2],[700,51.7,64.9],[1150,51.7,64.9],[2300,51.5,69.6]]}),man2(52.3,68,-1.15,P[o.inn].g==='K'?H.gk(o.s):kt,{nm:'▲ '+n(o.inn),nc:'#7dff9b',num:'',path:[[0,52.3,68.4],[600,52.3,67],[1150,52.3,67],[2300,52.6,60.5]]})];sim.cine.T=0}),{say:o,d:1900})}
  // Taktik ekranından gelen değişiklikler: ilk dördü sahnede, kalanı yazıyla
  vis.subs=L=>{let n=0;for(const o of L)o.k==='sub'&&o.inn!=null&&n++<4?subScene(o):Q({say:o,d:900});if(n)Q(cut(()=>{top();sim.mode='play'}),resume())};
  // Faul: suçlu topu taşıyana koşar ve düşürür. Kırmızı görenin kaydı kadrodan çıkmış olabilir
  function foulMid(s,id){const i=1-s,C=()=>{const k=idx(s,id);return sim.ag[id]||sim.gone.find(a=>a.id===id)||(k<0?A(s,nearest(s,sim.b)):null)};sync();{const g=sim.gone.find(a=>a.id===id);if(g)g.stay=99}
    const go=()=>{const c=C();if(!c)return true;if(sim.gone.includes(c))c.to=sim.b;else sim.pin[s*20+c.k]=[sim.b.x,sim.b.y,1.12];return dist(c,sim.b)<1.7};
    Q(own(i),{on:()=>{sim.free=false;sim.chg=null;const h=A(i,sim.hold);if(h)h.slow=3;go()},till:go,max:2600},
      {on:()=>{const h=A(i,sim.hold),c=C();sim.mode='stand';sim.b.set=1;sim.pin={};if(h)h.fall=2.6;if(c){c.to=null;if(sim.gone.includes(c))c.stay=9;tag(c,'Faul')}talk('Sert müdahale! Hakem düdüğü çaldı.',s)},max:800})}
  // Kart: hakem oyuncunun karşısında kartı kaldırır
  function cardScene(o,wait){const i=1-o.s,ye=o.k==='yellow';let g=null;if(!wait)foulMid(o.s,o.id);Q(cut(()=>{const u=clamp(bu(i),46,88),v=clamp(bv(i),14,54);clear();sim.side=i;sim.hold=null;sim.mode='stand';ball(i,u-1,v+3.4);settle();
      g=sim.gone.find(a=>a.id===o.id)||sim.ag[o.id];const on=!!g&&!sim.gone.includes(g);if(!g){const p=xy(i,u,v);g={id:o.id,x:p[0],y:p[1],vx:0,vy:0,f:0,ph:0,w:0,run:null,rt:1,slow:0,dive:0,fall:0,i:o.s,k:5,gk:false,vm:7};sim.gone.push(g)}
      const p=xy(i,u,v),q=xy(i,u+3,v-.9);Object.assign(g,{x:p[0],y:p[1],vx:0,vy:0,v:0,ph:0,hit:0,fall:0,dive:0,stay:9,f:Math.atan2(q[1]-p[1],q[0]-p[0])});
      if(on)sim.pin[o.s*20+g.k]=[p[0],p[1],0];each((a,s,k)=>{const d=hyp(a.x-p[0],a.y-p[1]);const cu=U(i,a.x),cv_=Vv(i,a.y);if(a!==g&&cu>u-12&&cu<u+15&&Math.abs(cv_-v)<5.5){const q=xy(i,cu,clamp(v+(cv_>=v?1:-1)*rnd(7,10),1,67));a.x=q[0];a.y=q[1];a.vx=a.vy=0;return}if(a!==g&&d<4){a.x+=(a.x-p[0]||1)/(d||1)*(4.5-d);a.y+=(a.y-p[1]||1)/(d||1)*(4.5-d)}});
      cine(i,'card');sim.cine.R=refMan(u+3,v-.9,Math.PI,ye?'#ffd21c':'#e3170a');if(on)sim.cine.nm=o.id;else sim.cine.G=g}),{max:ye?350:650},{say:o,d:ye?1500:2300,goal:ye?0:5,on:()=>{if(g&&sim.cine?.G===g)g.stay=1.2}},cut(()=>{top();sim.pin={};sim.mode='play';const q=nearest(i,sim.b);if(q>0)put(i,q,bu(i)-1,bv(i),105,34)}),resume(i,'n'))}
  /* Penaltı: önce diziliş, köşeler seçilince vuruş */
  const ZV=[31.3,34,36.7];
  function penSetup(){const w=M().pw,i=w.s,j=1-i,k=Math.max(1,idx(i,w.sh));
    Q(cut(()=>{clear();if(w.so)sim.flip=i;sim.side=i;sim.hold=null;ball(i,94,34);sim.mode='stand';each((a,s,q)=>{if(q===0)s===j?pinK(j,0,.6,34):pinK(i,0,w.so?98:12,w.so?12:34);else if(w.so)pinK(s,q,s===i?50:FL-50,s===i?18+q*2.4:FW-(18+q*2.4)-3);else pinK(s,q,s===i?84-(q%3)*2.5:FL-84+(q%3)*2.5,8+q*5.2)});pinK(i,k,90.2,32.5);settle();put(i,k,90.2,32.5,94,34);put(j,0,.6,34,11,34);cine(i,'pen')}))}
  function penKick(o){const i=o.s,j=1-i,k=()=>Math.max(1,idx(i,o.sh)),sd=o.z===0?-1:o.z===2?1:0,gk=o.how==='goal'&&o.z===o.zk&&o.z!==1?lerp(34,ZV[o.zk],.7):ZV[o.zk];
    Q({on:()=>{pinK(i,k(),93.3,33.8,.8)},till:()=>{const a=A(i,k()),p=xy(i,93.3,33.8);return!a||hyp(a.x-p[0],a.y-p[1])<.7},max:1500},
      {on:()=>{vis.slow=.5;const v=o.how==='post'?34+(sd||1)*3.66:o.how==='miss'?34+(sd?sd*4.7:0):ZV[o.z]+rnd(-.35,.35),p=xy(i,o.how==='goal'?106.6:o.how==='save'?104.2:o.how==='post'?105:110,v);kickTo(p[0],p[1],{shot:1,sp:27,h:o.how==='miss'&&!sd?2.2:rnd(.3,.9),up:o.how==='miss'&&!sd?3.6:o.how==='goal'?rnd(.2,1.6):.8});const a=A(i,k());if(a)a.hit=.35;
        const kp=A(j,0);if(kp){pinK(j,0,.6,FW-gk);if(o.zk!==1){kp.dive=.95;kp.dv=(dir(i)?FW-gk:gk)>kp.y?1:-1;kp.vy+=kp.dv*4}}},till:()=>!sim.fl,max:1200},
      {say:o,d:o.k==='goal'?2400:1500,goal:o.k==='goal'?1:0,on:()=>{vis.slow=1;sim.b.out=1;if(o.k==='goal')joy(i,k());else if(o.how==='post'||o.how==='save'){const p=xy(i,rnd(97,100),34+rnd(-9,9));kickTo(p[0],p[1],{sp:13,h:.8})}}});
    if(vis.rep)return;
    if(o.k==='goal')Q(...kickoff(j));else if(o.k!=='pk')Q(...goalKick(j))}
  function plan(ev){
    let any=false,box=false;
    for(const o of ev){any=true;
      if(o.k==='pk'||(o.kind==='pen'&&o.how))penKick(o);
      else if(o.vic!=null){if(!box)foulScene(o);box=true;Q({say:o,d:o.k==='var'?1300:1700,goal:o.k==='var'?2:4});if(o.k==='var')Q(...monitor(o.s))}
      else if(o.k==='pkw')Q({say:o,d:500});
      else if(o.sh!=null)shotScene(o);
      else if(o.k==='goal'){ // VAR onayı: hakem golü gösterir, sonra golcünün sevinci
        const kg=()=>{const k=o.rp?idx(o.s,o.rp.sh):-1;return k>0?k:nearest(o.s,sim.b)};
        Q({say:o,d:900,goal:1,on:()=>signal('yes')},cut(()=>{top();clear();cine(o.s,'play');sim.side=o.s;ball(o.s,105.8,34.6,1);settle();sim.b.out=1;const k=kg();put(o.s,k,97,40,105,60);joy(o.s,k)}),{d:2300,goal:1,fs:o.s},...kickoff(1-o.s))}
      else if(o.k==='var'){const r=ev.find(x=>x.k==='red'&&x.s===o.s);foulMid(o.s,r?r.id:one(M().T[o.s].xi.filter((x,k)=>x!=null&&k)));Q({say:o,d:900,goal:2,on:()=>{sim.free=false;sim.mode='stand'}},...monitor(o.s))}
      else if(o.k==='varno')Q({say:o,d:1900,goal:/sarı/.test(o.t)?0:3,on:()=>{sim.free=false;sim.mode='stand';signal('no')}},...(/sarı/.test(o.t)?[resume(1-o.s,'n')]:goalKick(1-o.s)));
      else if(o.k==='yellow'&&(box||M().pw))Q({say:o,d:900});
      else if(o.k==='red')cardScene(o,ev.some(x=>x.k==='var'));
      else if(o.k==='yellow'){if((o.id*7+M().n)%5<3)cardScene(o);else{foulMid(o.s,o.id);Q({say:o,d:900,on:()=>{sim.free=false}},resume(1-o.s,'n'))}}
      else if(o.k==='inj'||o.k==='out5')injScene(o);
      else if(o.k==='sub'&&o.inn!=null){subScene(o);if(ev[ev.indexOf(o)+1]?.k!=='sub')Q(cut(()=>{top();sim.mode='play'}),resume())}
      else if(o.k==='info'){const go=M().p<=4&&!/PENALTILAR/.test(o.t),n=M().p%2?0:1;
        // Devre arası: takımlar yerleşip bekler, santra ancak mola bitince yapılır
        if(go&&M().m>1&&M().g===M().n){Q({say:o,d:1500,on:()=>{sim.free=false;sim.mode='stand'}},cut(()=>{top();line(n,n)}),{max:200});vis.ht=n;vis.mt=MINUTE}
        else{Q({say:o,d:1000,on:()=>{sim.free=false}});if(go)Q(...kickoff(M().m<2?0:n,n))}}
      else if(o.k==='end')Q({say:o,d:1000,on:()=>{sim.free=false;sim.mode='stand'}});
      else Q({say:o,d:900});
    }
    const f=M().T.map(s=>s.foul);
    if(!any&&vis.fouls)[0,1].forEach(s=>{if(f[s]>vis.fouls[s]&&Math.random()<.7)Q(own(1-s),{on:()=>{sim.mode='stand';sim.b.set=1;const h=A(1-s,sim.hold);if(h){h.slow=1.2;h.fall=.8}const q=nearest(s,sim.b);if(q>=0)A(s,q).slow=.9},max:620},resume(1-s,'n'))});
    vis.fouls=f;
  }
  vis.adv=dt=>{ // dt: ms, hız çarpanı dahil
    dt*=vis.slow;let c=vis.cur;
    if(vis.rep&&!c&&!vis.q.length){vis.over=true;return}
    if(!c&&!vis.q.length){
      if(M().pw){if(vis.pw!==M().n){vis.pw=M().n;penSetup()}else{const ev=H.pen();if(ev)plan(ev)}}
      else{vis.mt+=dt;if(vis.mt>=MINUTE){vis.mt=0;if(H.gate())return;if(vis.ht!=null){const n=vis.ht;vis.ht=null;H.live?.(M().p===2?'İkinci yarı başlıyor!':'Uzatma başlıyor!',-1,1);Q(...kickoff(n,n));vis.mt=0}else if(!vis.q.length){const ev=H.minute();{const w=M().poss,ps=sim.pos,a=M().T[w].pos,e=M().T[1-w].pos,few=ps[w]/(ps[0]+ps[1]+.01)<a/(a+e+.01);sim.want=w!==sim.side?(sim.want===w||Math.random()<(few?.62:.16)?w:null):null}plan(ev)}}}}
    if(!vis.cur&&vis.q.length){c=vis.cur=vis.q.shift();c.t=c.t0||0;vis.flash=c.goal||0;if(c.on)c.on();vis.fs=c.fs??c.say?.s;if(c.say)H.show(c.say)}
    c=vis.cur;
    if(c&&c.fade){const L=300;c.t+=dt;if(!c.done&&c.t>=L/2){c.done=1;sync();c.fade();sim.jump=1}vis.dark=c.t>=L?0:1-Math.abs(c.t/L*2-1);if(c.t>=L)vis.cur=null;if(!c.done)return;dt=Math.min(dt,40)}
    let left=dt/1000*TS;while(left>0){const s=Math.min(.035,left);tick(s);left-=s}
    if(c&&!c.fade&&vis.cur===c){c.t+=dt;if((c.till&&c.till())||c.t>=(c.d??c.max??100)){vis.cur=null;vis.flash=0}}
  };
  // Golü yakın kameradan yeniden canlandır
  vis.replay=o=>{vis.rep=o;vis.dark=1;sync();sim.mode='play';sim.side=o.s;sim.b.out=0;if(o.kind==='pen'){M().pw={s:o.s,sh:o.sh};penSetup();Q({max:600});penKick(o)}else shotScene(o);if(vis.q[0]?.fade)vis.q[0].t0=140};
  vis.gateReset=()=>{vis.mt=MINUTE};
  // Taktik molası: top taca çıkar, moladan sonra taçla başlar
  vis.throwOut=()=>{const b=sim.b;Q({on:()=>{top();sim.pin={};sim.free=false;sim.mode='play';sim.chg=null;kickTo(clamp(b.x+rnd(-6,6),4,101),b.y<34?-1.3:FW+1.3,{sp:19,h:.7})},till:()=>!sim.fl,max:2200},{on:()=>{b.out=1;sim.hold=null;sim.mode='stand'},max:450})};
  vis.throwIn=()=>{const b=sim.b;if(b.y>0&&b.y<FW)return;const j=1-(sim.side||0),x=b.x,y=b.y<34?-.6:FW+.6;
    Q({on:()=>{clear();sim.side=j;sim.hold=null;b.out=1;sim.thr=nearest(j,b);sim.pin[j*20+sim.thr]=[x,y,1]},till:()=>{const a=A(j,sim.thr);return!a||hyp(a.x-x,a.y-y)<1},max:1800},{on:()=>{b.out=0;sim.pin={};sim.hold=sim.thr;sim.dwell=.35;sim.free=true},max:60})};
  vis.start=()=>{sync();if(M().n&&!M().pw&&!M().done){sim.flip=M().p%2?0:1;line(M().poss||0,sim.flip);if(M().g===M().n&&!M().gp.includes(M().n)){vis.ht=sim.flip;vis.mt=MINUTE}else vis.q.push(...kickoff(M().poss||0,sim.flip))}else sim.mode='kick'};
  /* ---- Çizim ---- */
  let bg=null;const BS=11,PAD=11;
  function field(){
    const c=document.createElement('canvas');c.width=(FL+PAD*2)*BS;c.height=(FW+PAD*2)*BS;const g=c.getContext('2d');g.scale(BS,BS);
    g.fillStyle='#3a3620';g.fillRect(0,0,FL+PAD*2,FW+PAD*2);
    const cr=['#d91e18','#f3ead0','#ffd21c','#1f5fd0','#6b6440','#8a8258'];let h=9;const rn=()=>(h=(h*16807)%2147483647)/2147483647;
    for(let y=.6;y<FW+PAD*2;y+=1.15)for(let x=.6;x<FL+PAD*2;x+=1.05){if(x>4.6&&x<FL+PAD*2-4.6&&y>4.6&&y<FW+PAD*2-4.6)continue;g.fillStyle=cr[rn()*6|0];g.beginPath();g.arc(x+rn()*.3,y+rn()*.3,.4,0,7);g.fill()}
    g.fillStyle='#1d7a40';g.fillRect(5,5,FL+PAD*2-10,FW+PAD*2-10);
    g.fillStyle='#15130a';g.fillRect(5,5,FL+PAD*2-10,1.7);g.fillRect(5,FW+PAD*2-6.7,FL+PAD*2-10,1.7);g.font='800 1.35px "Barlow Condensed",sans-serif';g.textBaseline='middle';g.fillStyle='#ffd21c';for(let x=8;x<FL+PAD*2-14;x+=17){g.fillText('EFSANE KARMA',x,5.9);g.fillText('EFSANE KARMA',x+6,FW+PAD*2-5.8)}
    g.translate(PAD,PAD);for(let i=0;i<20;i++){g.fillStyle=i%2?'#23894a':'#2c9756';g.fillRect(i*FL/20,-2.5,FL/20+.05,FW+5)}
    g.strokeStyle='#fffffff0';g.lineWidth=.16;const R=(x,y,w,q)=>g.strokeRect(x,y,w,q),arc=(x,y,r,a,b)=>{g.beginPath();g.arc(x,y,r,a,b);g.stroke()};
    R(0,0,FL,FW);g.beginPath();g.moveTo(FL/2,0);g.lineTo(FL/2,FW);g.stroke();arc(FL/2,34,9.15,0,7);
    for(const s of [0,1]){const X=x=>s?FL-x:x;R(X(0),13.84,s?-16.5:16.5,40.32);R(X(0),24.84,s?-5.5:5.5,18.32);g.fillStyle='#fff';g.beginPath();g.arc(X(11),34,.25,0,7);g.fill();s?arc(X(11),34,9.15,Math.PI-.925,Math.PI+.925):arc(11,34,9.15,-.925,.925);arc(X(0),0,1,s?Math.PI/2:0,s?Math.PI:Math.PI/2);arc(X(0),FW,1,s?Math.PI:-Math.PI/2,s?Math.PI*1.5:0);
      g.fillStyle='#ffffff30';g.fillRect(X(0),30.34,s?2.2:-2.2,7.32);g.lineWidth=.07;g.strokeStyle='#ffffffb0';for(let q=0;q<=2.2;q+=.55){g.beginPath();g.moveTo(s?FL+q:-q,30.34);g.lineTo(s?FL+q:-q,37.66);g.stroke()}for(let q=30.34;q<=37.7;q+=.61){g.beginPath();g.moveTo(X(0),q);g.lineTo(s?FL+2.2:-2.2,q);g.stroke()}
      g.lineWidth=.28;g.strokeStyle='#fff';g.beginPath();g.moveTo(X(0),30.34);g.lineTo(X(0),37.66);g.stroke();g.lineWidth=.16;g.strokeStyle='#fffffff0'}
    g.fillStyle='#fff';g.beginPath();g.arc(FL/2,34,.3,0,7);g.fill();return c}
  function man(g,a,x,y,R,k,gk){
    const sp=Math.min(1,(a.v||0)/5),st=Math.sin(a.ph)*sp,dive=a.dive>0?1-Math.abs(a.dive/.95-.5)*1.2:a.fall>0?1:0;
    g.fillStyle='#00000038';g.beginPath();g.ellipse(x+R*.45,y+R*.5,R*1.05,R*.7,0,0,7);g.fill();
    g.save();g.translate(x,y);g.rotate(dive>.2?(a.dv>0?Math.PI/2:-Math.PI/2):a.f);if(dive>.2)g.scale(1.25,.8);
    g.lineCap='round';g.strokeStyle='#e8c39a';g.lineWidth=R*.34; // bacaklar ve kollar
    g.beginPath();g.moveTo(0,-R*.34);g.lineTo(st*R*.95+(dive>.2?-R*1.2:0),-R*.36);g.moveTo(0,R*.34);g.lineTo(-st*R*.95+(dive>.2?-R*1.2:0),R*.36);g.stroke();
    g.lineWidth=R*.28;g.beginPath();g.moveTo(0,-R*.85);g.lineTo(dive>.2?R*1.5:R*.1-st*R*.75,-R*(dive>.2?.4:1.05));g.moveTo(0,R*.85);g.lineTo(dive>.2?R*1.5:R*.1+st*R*.75,R*(dive>.2?.4:1.05));g.stroke();
    g.fillStyle=k[0];g.strokeStyle=k[1]==='#fff'?'#ffffffd0':'#111111b0';g.lineWidth=Math.max(.8,R*.12);g.beginPath();g.ellipse(0,0,R*.66,R*1.08,0,0,7);g.fill();g.stroke();
    g.fillStyle='#dcae82';g.beginPath();g.arc(R*.13,0,R*.33,0,7);g.fill();g.fillStyle='#2b1d12';g.beginPath();g.arc(R*.02,0,R*.31,0,7);g.fill();g.restore()}
  /* ---- Yakın kamera: perspektif çizim ---- */
  let crowd=null;
  function stand(){const c=document.createElement('canvas');c.width=900;c.height=150;const g=c.getContext('2d');g.fillStyle='#2b2716';g.fillRect(0,0,900,150);const cr=['#d91e18','#f3ead0','#ffd21c','#1f5fd0','#6b6440','#8a8258','#4b4630'];let h=9;const rn=()=>(h=(h*16807)%2147483647)/2147483647;for(let y=8;y<150;y+=10)for(let x=5;x<900;x+=9){const X=x+rn()*3,Y=y+rn()*3;g.fillStyle=cr[rn()*7|0];g.fillRect(X-3,Y+2,7,7);g.fillStyle='#d9b48c';g.beginPath();g.arc(X,Y,2.4,0,7);g.fill()}return c}
  function paintCine(g,w,h,dt){
    const ci=sim.cine,i=ci.i,b=sim.b,wide=ci.kind==='corner',pen=ci.kind==='pen';let bU=clamp(bu(i),40,105),bV=bv(i);
    if(ci.at){const a=A(...ci.at);if(a){bU=clamp(U(i,a.x),40,102);bV=Vv(i,a.y)}}
    if(ci.T!=null)ci.T+=dt;for(const e of ci.X||[])if(e.path){const q=e.path,t=ci.T;let n=0;while(n<q.length-2&&t>q[n+1][0])n++;const a=q[n],b=q[n+1],f=clamp((t-a[0])/(b[0]-a[0]),0,1),mv=(a[1]!==b[1]||a[2]!==b[2])&&f<1;e.u=lerp(a[1],b[1],f);e.v=lerp(a[2],b[2],f);e.a.v=mv?5:0;if(mv){e.a.ph+=dt*.0095;e.look=Math.atan2(b[2]-a[2],b[1]-a[1])}else e.look=e.v<66?1.35:-1.35}
    const Rf=ci.R,W=Rf?(ci.kind==='inj'?{u:Rf.u-6.8,v:Rf.v-1.6,h:2.9,tu:Rf.u,tv:Rf.v,th:.55,f:1.35}:ci.kind==='sub'?{u:Rf.u-7.6,v:Rf.v-.7,h:2.1,tu:Rf.u,tv:Rf.v,th:1.2,f:1.4}:ci.kind==='card'?{u:Rf.u-9.5,v:34+(Rf.v-34)*.93,h:2.5,tu:Rf.u,tv:Rf.v+.5,th:1.15,f:1.5}:{u:Rf.u-7,v:Rf.v-2.6,h:2.3,tu:Rf.u+1,tv:Rf.v+.1,th:1.15,f:1.45}):pen&&!ci.at?{u:80.5,v:34.6,h:3.1,tu:105,tv:34,th:.7,f:1.85}:ci.kind==='fk'&&!ci.at?{u:Math.min(74,bU-9),v:34+(bV-34)*1.25,h:3.6,tu:105,tv:34+(bV-34)*.12,th:.5,f:1.3}:{u:Math.min(bU-15,wide?78:80),v:34+(bV-34)*(wide?.2:.62),h:wide?8:6.2,tu:lerp(bU,104,.55),tv:lerp(bV,34,wide?.75:.45),th:.6,f:wide?1.05:1.12};
    if(ci.at&&A(...ci.at)){const z=bV>34?1:-1;Object.assign(W,{u:bU-9.5,v:bV-z*2,h:3.1,tu:bU+2,tv:bV-z*1.5,th:1.35,f:1.3})}
    const c=ci.c??={...W},e=1-Math.exp(-dt/(ci.at?170:320));for(const k in W)c[k]=lerp(c[k],W[k],e);
    let du=c.tu-c.u,dv=c.tv-c.v,dh=c.th-c.h;const n=hyp(du,dv,dh);du/=n;dv/=n;dh/=n;const hh=hyp(du,dv),ru=-dv/hh,rv=du/hh,FF=w*c.f;
    const cm=(u,v,z)=>{const a=u-c.u,e=v-c.v,q=z-c.h;return[a*ru+e*rv,-(a*du+e*dv)*dh/hh+q*hh,a*du+e*dv+q*dh]};
    const sc=p=>[w/2+p[0]*FF/p[2],h*.46-p[1]*FF/p[2],FF/p[2]],pr=(u,v,z=0)=>{const p=cm(u,v,z);return p[2]<.6?null:sc(p)};
    const poly=pts=>{const o=[],q=pts.map(p=>cm(...p));q.forEach((a,k)=>{const b=q[(k+1)%q.length];if(a[2]>=.6)o.push(sc(a));if((a[2]>=.6)!==(b[2]>=.6)){const t=(.6-a[2])/(b[2]-a[2]);o.push(sc([lerp(a[0],b[0],t),lerp(a[1],b[1],t),.6]))}});if(o.length<3)return;g.beginPath();o.forEach((p,k)=>k?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();g.fill()};
    const seg=(a,b,m=.12)=>{let p=cm(...a),q=cm(...b);if(p[2]<.6&&q[2]<.6)return;if(p[2]<.6)[p,q]=[q,p];if(q[2]<.6){const t=(.6-q[2])/(p[2]-q[2]);q=[0,1,2].map(k=>lerp(q[k],p[k],t))}const s=sc(p),t=sc(q);g.lineWidth=clamp(m*(s[2]+t[2])/2,1,h*.035);g.beginPath();g.moveTo(s[0],s[1]);g.lineTo(t[0],t[1]);g.stroke()};
    const G=(u,v)=>[u,v,0],curve=(cu,cv,r,a,b)=>{for(let k=0;k<14;k++){const x=lerp(a,b,k/14),y=lerp(a,b,(k+1)/14);seg(G(cu+Math.cos(x)*r,cv+Math.sin(x)*r),G(cu+Math.cos(y)*r,cv+Math.sin(y)*r))}};
    g.fillStyle='#17140a';g.fillRect(0,0,w,h);crowd??=stand();
    const L=pr(113,-40,9.5),R_=pr(113,108,.8);if(L&&R_)g.drawImage(crowd,L[0],L[1],R_[0]-L[0],R_[1]-L[1]);
    g.fillStyle='#1d7a40';poly([[20,-30,0],[113,-30,0],[113,98,0],[20,98,0]]);
    for(let k=0;k<13;k++){g.fillStyle=k%2?'#23894a':'#2c9756';const u=105-k*5.25;poly([[u-5.25,-3,0],[u,-3,0],[u,71,0],[u-5.25,71,0]])}
    g.fillStyle='#15130a';poly([[110,-30,0],[110,98,0],[110,98,1.05],[110,-30,1.05]]);{const s=pr(110,34,.5);if(s){g.fillStyle='#ffd21c';g.font=`800 ${s[2]*.8}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';for(const v of[4,19,34,49,64]){const q=pr(110,v,.5);if(q)g.fillText('EFSANE KARMA',q[0],q[1])}}}
    g.strokeStyle='#ffffffe0';for(const [a,e] of [[[105,0],[105,68]],[[52.5,0],[105,0]],[[52.5,68],[105,68]],[[52.5,0],[52.5,68]],[[88.5,13.84],[88.5,54.16]],[[88.5,13.84],[105,13.84]],[[88.5,54.16],[105,54.16]],[[99.5,24.84],[99.5,43.16]],[[99.5,24.84],[105,24.84]],[[99.5,43.16],[105,43.16]]])seg(G(...a),G(...e));
    curve(94,34,9.15,Math.PI-.925,Math.PI+.925);seg(G(93.88,34),G(94.12,34),.24);
    const a0=30.34,a1=37.66,H_=2.44,bk=107.1;g.strokeStyle='#ffffff66';for(let k=0;k<=12;k++){const v=lerp(a0,a1,k/12);seg([bk,v,0],[bk,v,1.9],.02);seg([bk,v,1.9],[105,v,H_],.02)}for(let k=0;k<=6;k++){const z=1.9*k/6;seg([bk,a0,z],[bk,a1,z],.02);for(const v of[a0,a1])seg([105,v,H_*k/6],[bk,v,z],.02)}
    g.strokeStyle='#fff';g.lineCap='round';seg([105,a0,0],[105,a0,H_],.14);seg([105,a1,0],[105,a1,H_],.14);seg([105,a0,H_],[105,a1,H_],.14);
    const L2=[];each((a,s,k)=>{const p=cm(U(i,a.x),Vv(i,a.y),0);if(p[2]>1.4)L2.push([p[2],a,s,k])});const bp=cm(bu(i),bv(i),0);if(bp[2]>.8)L2.push([bp[2]-.3]);if(ci.G){const a=ci.G,p=cm(U(i,a.x),Vv(i,a.y),0);if(p[2]>1)L2.push([p[2],a,a.i,-1])}for(const e of ci.X||[])L2.push([cm(e.u,e.v,0)[2],null,e]);if(Rf&&Rf.a){const p=cm(Rf.u,Rf.v,0);L2.push([p[2],null,Rf])}L2.sort((x,y)=>y[0]-x[0]);
    if(Rf&&ci.kind==='var'){ // monitör
      const mu=Rf.u+1.5,mv=Rf.v-.62,b4=(c,a,b,x,y)=>{g.fillStyle=c;poly([[mu,mv+a,x],[mu,mv+b,x],[mu,mv+b,y],[mu,mv+a,y]])};b4('#0c0b08',-.12,.12,0,1);b4('#0c0b08',-1.15,1.15,.95,2.25);b4('#2c9756',-1.03,1.03,1.05,2.15);
      // ekranda pozisyonun kendisi ağır çekimde döner
      const vr=ci.vr||[],sx=(x,y)=>pr(mu,mv-1.03+2.06*x,2.15-1.1*y),W_=46,H_2=24.5,PV=v=>(v-34)/W_+.5,PU=u=>(105.8-u)/H_2,ln=(u0,v0,u1,v1,w=1.2)=>{const a=sx(clamp(PV(v0),0,1),clamp(PU(u0),0,1)),b=sx(clamp(PV(v1),0,1),clamp(PU(u1),0,1));if(a&&b){g.lineWidth=w;g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke()}};
      g.strokeStyle='#ffffffc0';ln(105,11,105,57);ln(88.5,13.84,88.5,54.16);ln(88.5,13.84,105,13.84);ln(88.5,54.16,105,54.16);ln(99.5,24.84,99.5,43.16);ln(99.5,24.84,105,24.84);ln(99.5,43.16,105,43.16);g.strokeStyle='#fff';ln(105,30.34,105,37.66,3);
      if(vr.length){const n=Math.min(vr.length-1,Math.floor(((ci.T||0)%2600)/2600*vr.length*1.12)),f=vr[n],dot_=(x,y,c,r,st)=>{const u=U(i,x),v=Vv(i,y),a=PV(v),b=PU(u);if(a<.02||a>.98||b<-.02||b>.97)return;const q=sx(a,Math.max(.01,b));if(!q)return;g.fillStyle=c;g.strokeStyle=st;g.lineWidth=.8;g.beginPath();g.arc(q[0],q[1],q[2]*r,0,7);g.fill();g.stroke()};
        for(const [x,y,t] of f[2])dot_(x,y,H.kit(t)[0],.045,'#111');dot_(f[0],f[1],'#fff',.028,'#111');
        if(ci.off){const u=f[2].filter(p=>p[2]!==i).map(p=>U(i,p[0])).sort((a,b)=>b-a)[1];if(u>82){g.strokeStyle='#ffd21c';ln(u,11,u,57,2)}}}
      const q=pr(mu,mv,2.02);if(q){g.fillStyle='#ffd21c';g.font=`800 ${q[2]*.24}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText('VAR',pr(mu,mv-.84,1.17)[0],pr(mu,mv-.84,1.17)[1])}}
    for(const [z,a,s,k] of L2){
      if(s&&s.a){s.a.po=s.card?{[-1]:[[-.36,1.8],[-.33,2.08]]}:s.sig==='no'?{1:[[.3,1.84],[.34,2.25]]}:s.sig?{1:[[.62,1.47],[1.05,1.5]]}:s.board?{[-1]:[[-.31,1.78],[-.3,2.1]],1:[[.31,1.78],[.3,2.1]]}:null;const q=pr(s.u,s.v),c=Math.cos(s.look),n=Math.sin(s.look);fig(g,q[0],q[1],q[2],s.a,c*ru+n*rv,(c*du+n*dv)/hh,s.kit||['#1a1a1a','#111'],1);if(s.bag){const r=q[2],x=q[0]+.3*r,y=q[1]-.34*r;g.fillStyle='#d91e18';g.fillRect(x,y,.42*r,.3*r);g.fillStyle='#fff';g.fillRect(x+.17*r,y+.05*r,.08*r,.2*r);g.fillRect(x+.11*r,y+.11*r,.2*r,.08*r)}if(s.board){const r=q[2],x=q[0],y=q[1]-2.62*r;g.fillStyle='#0c0b08';g.fillRect(x-.62*r,y,1.24*r,.56*r);const tri=(X,c,d)=>{g.fillStyle=c;g.beginPath();g.moveTo(X-.17*r,y+(d?.42:.14)*r);g.lineTo(X+.17*r,y+(d?.42:.14)*r);g.lineTo(X,y+(d?.12:.44)*r);g.closePath();g.fill()};tri(x-.3*r,'#ff4a3d',0);tri(x+.3*r,'#3ddc6a',1)}if(s.nm){g.font='700 17px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=4;g.strokeStyle='#0a2b15';const x=clamp(q[0],50,w-50),y=q[1]+q[2]*.3;g.strokeText(s.nm,x,y);g.fillStyle=s.nc;g.fillText(s.nm,x,y)}if(s.card){const r=q[2];g.fillStyle=s.card;g.strokeStyle='#fff';g.lineWidth=Math.max(1,.02*r);g.beginPath();g.rect(q[0]-.43*r,q[1]-2.4*r,.2*r,.3*r);g.fill();g.stroke()}continue}
      if(!a){const q=sc(bp),t=pr(bu(i),bv(i),b.z+.14),r=Math.max(2.4,.145*q[2]);g.fillStyle='#0006';g.beginPath();g.ellipse(q[0],q[1],r*1.1,r*.4,0,0,7);g.fill();g.fillStyle='#fff';g.strokeStyle='#222';g.lineWidth=Math.max(.6,r*.12);g.beginPath();g.arc(t[0],t[1],r,0,7);g.fill();g.stroke();g.fillStyle='#222';g.beginPath();g.arc(t[0]+Math.cos((b.x+b.y)*2)*r*.4,t[1]+Math.sin((b.x+b.y)*2)*r*.4,r*.3,0,7);g.fill();continue}
      const q=sc(cm(U(i,a.x),Vv(i,a.y),0)),an=dir(i)?a.f+Math.PI:a.f,fu=Math.cos(an),fv=Math.sin(an);fig(g,q[0],q[1],q[2],a,fu*ru+fv*rv,(fu*du+fv*dv)/hh,a.gk?H.gk(s):H.kit(s),dir(i)?-1:1);
      if(k===-1||ci.nm===a.id||(sim.hold===k&&sim.side===s&&!sim.fl)||(pen&&M().pw&&(a.id===M().pw.sh||(k===0&&s!==i)))){g.font='700 15px "Barlow Condensed",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=3.5;g.lineJoin='round';g.strokeStyle='#0a2b15';const x=clamp(q[0],40,w-40),y=Math.max(h*.09,q[1]-q[2]*(a.fall>.3?.75:2.05)-8);g.strokeText(P[a.id].s,x,y);g.fillStyle='#fff';g.fillText(P[a.id].s,x,y)}}
    g.fillStyle='#0d0b04';g.fillRect(0,0,w,h*.045);g.fillRect(0,h*.955,w,h*.05)}
  // Ayakta oyuncu: sd ekranda sağa/sola bakış, aw kameradan uzağa bakış, s: piksel/metre
  function fig(g,x,y,s,a,sd,aw,k,mir){
    const sp=Math.min(1,(a.v||0)/5.5),sw=Math.sin(a.ph)*sp,cw=Math.cos(a.ph)*sp,di=a.dive>0?Math.sin(Math.min(1,(.95-a.dive)/.45)*Math.PI/2):0,fa=a.fall>0?Math.min(1,a.fall*3):0;a.hit=Math.max(0,(a.hit||0)-.016);
    g.fillStyle='#00000045';g.beginPath();g.ellipse(x,y,s*(.42+di*.5+fa*.5),s*.13,0,0,7);g.fill();
    const cel=a.cel&&(a.v||0)<2.4,ju=a.jump>0?Math.sin(Math.min(1,a.jump/.6)*Math.PI)*.55:cel?Math.abs(Math.sin(sim.t*5.2+a.w))*.3:0;g.save();g.translate(x,y-di*s*.25-ju*s);if(di)g.rotate(a.dv*mir*di*1.2);else if(fa)g.rotate((sd>=0?1:-1)*fa*1.42);
    const X=v=>v*s,Y=v=>-v*s,w=1-Math.abs(sd)*.35,ln=sd*sp*.13,skin='#dcae82';g.lineCap='round';g.lineJoin='round';
    const limb=(pts,c,lw)=>{g.strokeStyle=c;g.lineWidth=lw*s;g.beginPath();pts.forEach((p,n)=>n?g.lineTo(X(p[0]),Y(p[1])):g.moveTo(X(p[0]),Y(p[1])));g.stroke()};
    const legs=[-1,1].map(L=>{let st=sw*L*.48,lift=Math.max(0,cw*L)*.3;if(a.hit>0&&L===1){st=.55;lift=.3}const hx=L*.1*w,fx=hx+st*sd+(1-Math.abs(sd))*st*.08,fy=.07+lift*(st<0||a.hit>0?1:.6),kx=(hx+fx)/2+sd*.1*(sp+.15),ky=.5+lift*.45;return{L,hx,kx,ky,fx,fy}});
    const arm=L=>{const po=a.po?.[L];if(po){limb([[ln+L*.24*w,1.45],po[0]],k[0],.13);limb(po,skin,.09);return}const st=-sw*L*.4,ax=ln+L*.24*w,ex=ax+L*.07*w+st*sd*.5,hx=ax+L*.1*w+st*sd+sd*.12,up=di||a.cel?1.98:a.gk?1.12:1.02+Math.abs(st)*.35;const U_=di||a.cel;limb([[ax,1.45],U_?[ax+L*.05,1.7]:[ex,1.2]],k[0],.13);limb([U_?[ax+L*.05,1.7]:[ex,1.2],U_?[ax+(a.cel?L*.12:.02),up+.2]:[hx,up]],a.gk?'#f4f4f4':skin,.085)};
    arm(sd>=0?-1:1);
    for(const l of legs){limb([[l.hx,.88],[l.kx,l.ky]],skin,.15);limb([[l.kx,l.ky-.04],[l.fx,l.fy+.06]],k[0],.12);limb([[l.fx-.01,l.fy],[l.fx+(sd||.02)*.15,l.fy-.01]],'#17140a',.085)}
    g.fillStyle=k[1]==='#fff'?'#f6f3e6':'#26231a';g.beginPath();g.moveTo(X(-.19*w),Y(1));g.lineTo(X(.19*w),Y(1));for(const l of [legs[1],legs[0]]){g.lineTo(X(lerp(l.hx,l.kx,.55)+.1),Y(.68));g.lineTo(X(lerp(l.hx,l.kx,.55)-.09),Y(.68))}g.closePath();g.fill();
    g.fillStyle=k[0];g.strokeStyle='#0006';g.lineWidth=Math.max(.6,.014*s);g.beginPath();g.moveTo(X(-.18*w),Y(.94));g.lineTo(X(.18*w),Y(.94));g.lineTo(X(ln+.27*w),Y(1.46));g.quadraticCurveTo(X(ln),Y(1.6),X(ln-.27*w),Y(1.46));g.closePath();g.fill();g.stroke();
    if(aw>.35&&s>13&&!a.ref){g.fillStyle=k[1];g.font=`800 ${s*.34}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(a.num??(a.k===0?1:[2,5,4,3,6,8,10,7,9,11][a.k-1]||a.k+1),X(ln*.6),Y(1.24))}
    arm(sd>=0?1:-1);
    limb([[ln,1.5],[ln*1.2,1.6]],skin,.11);g.fillStyle=skin;g.beginPath();g.arc(X(ln*1.3),Y(1.7),.125*s,0,7);g.fill();g.fillStyle='#2b1d12';g.beginPath();if(aw>.3)g.arc(X(ln*1.3),Y(1.715),.128*s,Math.PI*.9,Math.PI*2.1);else g.arc(X(ln*1.3-sd*.03),Y(1.73),.125*s,Math.PI+(sd<0?.5:0),Math.PI*2-(sd>0?.5:0));g.fill();if(aw>.3){g.fillRect(X(ln*1.3-.115),Y(1.73),.23*s,.08*s)}
    g.restore()}
  const FLASH=[0,['#d91e18e6','#fff','GOOOL!'],['#15130ae6','#ffd21c','VAR'],['#15130ae6','#fff','İPTAL'],['#15130ae6','#ffd21c','PENALTI'],['#d91e18e6','#fff','KIRMIZI KART'],['#15130ae6','#ff8a7e','SAKATLIK']];
  const over=(g,w,h)=>{if(vis.flash){let [bk,fg,t]=FLASH[vis.flash];if([1,4,5,6].includes(vis.flash)&&vis.fs>=0)[bk,fg]=H.kit(vis.fs);g.textAlign='center';g.textBaseline='middle';g.fillStyle=bk;g.fillRect(0,0,w,h*.2);g.fillStyle=fg;g.font=`800 ${h*.17}px "Barlow Condensed",sans-serif`;g.fillText(t,w/2,h*.108)}if(vis.rep){g.font='800 17px "Barlow Condensed",sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillStyle='#d91e18';g.fillRect(w-82,h-36,74,24);g.fillStyle='#fff';g.fillText('TEKRAR',w-73,h-23)}if(vis.dark>0){g.fillStyle=`rgba(13,11,4,${Math.min(1,vis.dark*1.25)})`;g.fillRect(0,0,w,h)}};
  vis.paint=(cv,dt)=>{
    const w=cv.clientWidth,r=Math.min(2,devicePixelRatio||1);if(!w)return;const h=cv.clientHeight||w*.75;if(cv.width!==Math.round(w*r)||cv.height!==Math.round(h*r)){cv.width=Math.round(w*r);cv.height=Math.round(h*r)}
    bg??=field();const g=cv.getContext('2d'),b=sim.b,c=sim.cam;g.setTransform(r,0,0,r,0,0);if(sim.cine){paintCine(g,w,h,dt*vis.slow);over(g,w,h);sim.jump=1;if(vis.tr)vis.tr.length=0;vis.tag=null;return}
    if(sim.jump){sim.jump=0;if(vis.tr)vis.tr.length=0;c.x=b.x;c.y=b.y;dt=2000}
    const vw_=vis.full?FL+9:w<520?46:62,e=1-Math.exp(-dt/(420)),vh=()=>c.w*h/w;c.w=lerp(c.w,vw_,Math.min(1,e*1.4));
    const tx=vis.full?FL/2:clamp(b.x+(sim.side!=null?(dir(sim.side)?-4:4):0),c.w/2-7,FL+7-c.w/2),ty=vis.full?FW/2:clamp(b.y,vh()/2-6.5,FW+6.5-vh()/2);c.x=lerp(c.x,tx,e);c.y=lerp(c.y,ty,e);
    const s=w/c.w,X=x=>(x-c.x)*s+w/2,Y=y=>(y-c.y)*s+h/2;
    g.fillStyle='#3a3620';g.fillRect(0,0,w,h);g.drawImage(bg,X(-PAD),Y(-PAD),(FL+PAD*2)*s,(FW+PAD*2)*s);
    const R=Math.max(5.6,s*1.2),L=[];each((a,i,k)=>L.push([a,i,k]));sim.gone.forEach(a=>L.push([a,a.i,a.k]));L.sort((p,q)=>p[0].y-q[0].y);
    const hold=sim.hold!=null&&!sim.fl?A(sim.side,sim.hold):null,rc=sim.fl?.to?A(...sim.fl.to):null;
    if(hold||rc){const a=hold||rc,k=H.kit(a.i);g.globalAlpha=hold?1:.55;g.strokeStyle='#ffffffe0';g.lineWidth=5;g.beginPath();g.arc(X(a.x),Y(a.y),R*1.75,0,7);g.stroke();g.strokeStyle=k[0]==='#ffffff'?'#111':k[0];g.lineWidth=2.6;g.stroke();g.globalAlpha=1}
    // topun izi
    const tr=vis.tr??=[];tr.push([b.x,b.y,b.z,performance.now()]);while(tr.length&&performance.now()-tr[0][3]>420)tr.shift();if(sim.fl&&tr.length>2){g.lineCap='round';for(let n=1;n<tr.length;n++){const p=tr[n-1],q=tr[n];if(hyp(p[0]-q[0],p[1]-q[1])>6)continue;g.strokeStyle=`rgba(255,255,255,${n/tr.length*.6})`;g.lineWidth=1+n/tr.length*2.6;g.beginPath();g.moveTo(X(p[0]),Y(p[1])-p[2]*s*.55);g.lineTo(X(q[0]),Y(q[1])-q[2]*s*.55);g.stroke()}}
    for(const [a,i,k] of L)man(g,a,X(a.x),Y(a.y),R,a.gk?H.gk(i):H.kit(i));
    const bx=X(b.x),by=Y(b.y),br=Math.max(2.8,s*.36)*(1+b.z*.1);g.fillStyle='#0005';g.beginPath();g.ellipse(bx+1+b.z*s*.25,by+2+b.z*s*.2,br,br*.7,0,0,7);g.fill();
    g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=1;g.beginPath();g.arc(bx,by-b.z*s*.55,br,0,7);g.fill();g.stroke();g.fillStyle='#111';g.beginPath();g.arc(bx+Math.cos(b.x*2)*br*.4,by-b.z*s*.55+Math.sin(b.x*2)*br*.4,br*.32,0,7);g.fill();
    g.textAlign='center';g.textBaseline='middle';g.font='700 14px "Barlow Condensed",sans-serif';g.lineJoin='round';
    for(const a of [hold,rc])if(a){const n=P[a.id].s,x=clamp(X(a.x),36,w-36),y=Y(a.y)+R*2.3>h-8?Y(a.y)-R*2.2:Y(a.y)+R*2.3;g.lineWidth=3.5;g.strokeStyle='#0a2b15';g.strokeText(n,x,y);g.fillStyle='#fff';g.fillText(n,x,y)}
    if(vis.tag){const q=vis.tag;q.n-=dt;if(q.n<=0||!sim.ag[q.a.id])vis.tag=null;else{const k=H.kit(q.a.i);g.globalAlpha=Math.min(1,q.n/250);g.font='700 13px "Barlow Condensed",sans-serif';const tw=g.measureText(q.t).width+12,x=clamp(X(q.a.x),tw/2+4,w-tw/2-4),y=Math.max(14,Y(q.a.y)-R*2.6-(1100-q.n)*.006);g.fillStyle=k[0];g.strokeStyle='#111';g.lineWidth=1.2;g.beginPath();g.roundRect?g.roundRect(x-tw/2,y-9,tw,18,5):g.rect(x-tw/2,y-9,tw,18);g.fill();g.stroke();g.fillStyle=k[1];g.fillText(q.t,x,y+.5);g.globalAlpha=1}}
    if(!vis.full){const rw=Math.min(112,w*.29),rh=rw*FW/FL,rx=w-rw-8,ry=h-rh-8;g.fillStyle='#0b2413c8';g.fillRect(rx-3,ry-3,rw+6,rh+6);g.strokeStyle='#ffffff70';g.lineWidth=1;g.strokeRect(rx,ry,rw,rh);g.beginPath();g.moveTo(rx+rw/2,ry);g.lineTo(rx+rw/2,ry+rh);g.stroke();
      each((a,i)=>{const k=H.kit(i);g.fillStyle=k[0];g.strokeStyle=k[1]==='#fff'?'#fff':'#111';g.lineWidth=.7;g.beginPath();g.arc(rx+clamp(a.x,0,FL)/FL*rw,ry+clamp(a.y,0,FW)/FW*rh,2.4,0,7);g.fill();g.stroke()});g.fillStyle='#fff';g.beginPath();g.arc(rx+clamp(b.x,0,FL)/FL*rw,ry+clamp(b.y,0,FW)/FW*rh,1.9,0,7);g.fill()}
    over(g,w,h);
  };
  return vis;
}
