/* Röportaj sahnesi: basın odası, kürsüde hoca, yanında oyuncular, önde gazeteciler.
   o: {kit:[renk,yazı], ok, calm, nums:[...]}   t: saniye. 0-3 soru, 3-6.4 cevap, 6.4-10 tepki */
const IVT={q:.5,a:3,r:6.4,end:10.2};
function makePress(o){
  let t=0,h0=7;const rn=()=>(h0=(h0*16807)%2147483647)/2147483647,L=(a,b,v)=>a+(b-a)*Math.max(0,Math.min(1,v)),
    J=[...Array(7)].map((_,i)=>({x:.07+i*.143+rn()*.03,c:['#3b4a63','#6a3f3f','#4a5a3c','#5b4a6e','#51483a','#35545c','#6e5a35'][i],hair:['#2b1d12','#5a3a1e','#1b1b1b','#7a5a2a','#2b1d12','#3a2415','#111'][i],cam:i%3===1,p:rn()*6})),
    PL=[.1,.2,.31,.69,.8,.9].map((x,i)=>({x,n:o.nums?.[i]??[4,8,9,10,6,7][i],p:rn()*6})),fx=[],n=o.calm?14:44;
  for(let i=0;i<n;i++){const j=i%2?PL[rn()*6|0]:J[rn()*7|0];fx.push({x:j.x+(rn()-.5)*.05,y:i%2?.42:.74,t:IVT.r+rn()*2.9,s:.8+rn()*.7,w:rn()*6})}
  // Önden görünen insan: ayak hizası (x,y), s piksel/metre, cl alkış 0-1, sh kafa sallama
  function man(g,x,y,s,c,d){const X=v=>x+v*s,Y=v=>y-v*s,sk=d.sk||'#dcae82',bob=Math.sin(t*2+d.p)*.008;g.lineCap='round';g.lineJoin='round';
    const limb=(p,col,w)=>{g.strokeStyle=col;g.lineWidth=w*s;g.beginPath();p.forEach((q,i)=>i?g.lineTo(X(q[0]),Y(q[1]+bob)):g.moveTo(X(q[0]),Y(q[1]+bob)));g.stroke()};
    if(!d.half)for(const q of[-1,1]){limb([[q*.1,.9],[q*.11,.1]],d.suit?'#1c2030':sk,.15);if(!d.suit)limb([[q*.11,.42],[q*.11,.12]],c[0],.13);limb([[q*.11,.05],[q*.14,.04]],'#111',.09)}
    if(!d.suit&&!d.half){g.fillStyle=c[1]==='#fff'?'#f6f3e6':'#26231a';g.fillRect(X(-.2),Y(1),.4*s,.34*s)}
    const cl=d.cl?Math.abs(Math.sin(t*11+d.p)):0;
    for(const q of[-1,1])limb(d.cl?[[q*.25,1.44],[q*.33,1.16],[q*(.03+cl*.12),1.28]]:d.sad?[[q*.25,1.44],[q*.36,1.2],[q*.2,1.0]]:d.talk?[[q*.25,1.44],[q*.4,1.2],[q*(.24+Math.sin(t*3+q)*.05),1.12+Math.sin(t*4+q*2)*.05]]:[[q*.25,1.44],[q*.31,1.18],[q*.29,.95]],d.suit?'#1c2030':c[0],.13);
    if(d.cl)for(const q of[-1,1]){g.fillStyle=sk;g.beginPath();g.arc(X(q*(.03+cl*.12)),Y(1.28),.055*s,0,7);g.fill()}
    g.fillStyle=d.suit?'#262b3f':c[0];g.strokeStyle='#0005';g.lineWidth=Math.max(.6,.014*s);g.beginPath();g.moveTo(X(-.2),Y(.92));g.lineTo(X(.2),Y(.92));g.lineTo(X(.29),Y(1.45+bob));g.quadraticCurveTo(X(0),Y(1.6),X(-.29),Y(1.45+bob));g.closePath();g.fill();g.stroke();
    if(d.suit){g.fillStyle='#fff';g.beginPath();g.moveTo(X(-.09),Y(1.52));g.lineTo(X(.09),Y(1.52));g.lineTo(X(0),Y(1.18));g.fill();g.fillStyle=c[0]==='#ffffff'||c[0]==='#fff'?'#111':c[0];g.beginPath();g.moveTo(X(-.03),Y(1.5));g.lineTo(X(.03),Y(1.5));g.lineTo(X(.02),Y(1.22));g.lineTo(X(-.02),Y(1.22));g.fill()}
    else{g.fillStyle=c[1];g.font=`800 ${.27*s}px "Barlow Condensed",sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillText(d.n,X(0),Y(1.22+bob))}
    const sh=d.sad?Math.sin(t*5+d.p)*.035:0,hy=(d.sad?1.66:1.7)+bob;limb([[0,1.5],[sh/2,1.6]],sk,.11);g.fillStyle=sk;g.beginPath();g.arc(X(sh),Y(hy),.13*s,0,7);g.fill();
    g.fillStyle=d.hair||'#2b1d12';g.beginPath();g.arc(X(sh),Y(hy+.03),.133*s,Math.PI*1.02,Math.PI*1.98);g.fill();
    g.fillStyle='#1a120a';for(const q of[-1,1]){g.beginPath();g.arc(X(sh*1.5+q*.045),Y(hy),.014*s,0,7);g.fill()}
    const m=d.talk?.012+Math.abs(Math.sin(t*13))*.028:.008;g.beginPath();if(d.cl){g.strokeStyle='#5a1f14';g.lineWidth=.016*s;g.arc(X(sh),Y(hy-.035),.045*s,.2,Math.PI-.2);g.stroke()}else if(d.sad){g.strokeStyle='#5a1f14';g.lineWidth=.016*s;g.arc(X(sh),Y(hy-.09),.04*s,Math.PI+.3,-.3);g.stroke()}else{g.fillStyle='#5a1f14';g.ellipse(X(sh*1.5),Y(hy-.06),.032*s,m*s,0,0,7);g.fill()}}
  return{get t(){return t},get over(){return t>=IVT.end},set t(v){t=v},adv(dt){t+=dt/1000},
    paint(cv){const r=cv.getBoundingClientRect(),q=Math.min(2,window.devicePixelRatio||1),w=r.width,h=r.height;if(!w)return;if(cv.width!==Math.round(w*q)||cv.height!==Math.round(h*q)){cv.width=Math.round(w*q);cv.height=Math.round(h*q)}
      const g=cv.getContext('2d');g.setTransform(q,0,0,q,0,0);const re=t>=IVT.r,ok=re&&o.ok,bad=re&&!o.ok,z=t>IVT.a&&t<IVT.r?L(1,1.16,(t-IVT.a)/.6):re?L(1.16,1,(t-IVT.r)/.5):1;
      g.save();g.translate(w/2,h*.45);g.scale(z,z);g.translate(-w/2,-h*.45);
      // arka pano
      g.fillStyle='#1a1d2b';g.fillRect(-w*.2,-h*.2,w*1.4,h*1.4);g.fillStyle='#f3f1e6';g.fillRect(w*.03,-h*.1,w*.94,h*.72);g.textAlign='center';g.textBaseline='middle';
      for(let y=0;y<7;y++)for(let x=0;x<4;x++){const k=(x+y)%2,X=w*(.02+x*.32+(y%2?.0:.16)),Y=h*(-.02+y*.1);g.fillStyle=k?'#d91e18':'#6d6750';g.font=`800 ${h*.04}px "Barlow Condensed",sans-serif`;if(X>w*.12&&X<w*.88)g.fillText(k?'KARMA SPOR':'EFSANE KARMA',X,Y)}
      g.fillStyle='#3a3f55';g.fillRect(-w*.2,h*.62,w*1.4,h*.6);g.fillStyle='#fff1';g.fillRect(-w*.2,h*.62,w*1.4,h*.012);
      if(re){g.fillStyle=ok?'#2fbf6330':'#d91e1830';g.fillRect(-w*.2,-h*.2,w*1.4,h*1.4)}
      const s=h*.245;for(const p of PL)man(g,w*p.x,h*.735,s,o.kit,{n:p.n,p:p.p,cl:ok,sad:bad});
      // hoca ve kürsü
      man(g,w*.5,h*.80,s*1.16,o.kit,{suit:1,half:1,p:1,talk:t>IVT.a+.1&&t<IVT.r-.4,cl:0,sad:bad,hair:'#5b5b5b'});
      g.fillStyle=o.kit[0];g.strokeStyle='#0004';g.lineWidth=1;g.beginPath();g.roundRect?.(w*.3,h*.54,w*.4,h*.2,h*.015);g.fill();g.stroke();g.fillStyle='#0003';g.fillRect(w*.3,h*.54,w*.4,h*.018);g.fillStyle=o.kit[1];g.font=`800 ${h*.062}px "Barlow Condensed",sans-serif`;g.fillText('MAÇ SONU',w*.5,h*.66);
      for(const [i,c] of[[-1.5,'#d91e18'],[-.5,'#1f5fd0'],[.5,'#ffd21c'],[1.5,'#23894a']]){const x=w*(.5+i*.03);g.strokeStyle='#111';g.lineWidth=h*.007;g.beginPath();g.moveTo(x,h*.55);g.lineTo(w*(.5+i*.017),h*.485);g.stroke();g.fillStyle=c;g.beginPath();g.arc(w*(.5+i*.017),h*.48,h*.016,0,7);g.fill()}
      g.restore();
      // gazeteciler
      for(const j of J){const x=w*j.x,b=Math.sin(t*2+j.p)*h*.004,y=h*.985+b,S=h*.115,cl=ok?Math.abs(Math.sin(t*12+j.p)):0;
        g.fillStyle=j.c;g.beginPath();g.moveTo(x-S*.72,h*1.02);g.quadraticCurveTo(x-S*.7,y-S*.62,x-S*.2,y-S*.72);g.lineTo(x+S*.2,y-S*.72);g.quadraticCurveTo(x+S*.7,y-S*.62,x+S*.72,h*1.02);g.fill();
        if(ok){g.strokeStyle='#dcae82';g.lineCap='round';g.lineWidth=S*.17;for(const q of[-1,1]){g.beginPath();g.moveTo(x+q*S*.7,y-S*.35);g.lineTo(x+q*S*(.56+cl*.2),y-S*1.2);g.stroke()}}
        else if(bad){g.strokeStyle='#dcae82';g.lineCap='round';g.lineWidth=S*.17;const k=Math.sin(t*9+j.p)*S*.15;g.beginPath();g.moveTo(x+S*.6,y-S*.4);g.lineTo(x+S*.75+k,y-S*1.35);g.stroke()}
        g.fillStyle='#dcae82';g.beginPath();g.arc(x,y-S*1.02,S*.36,0,7);g.fill();g.fillStyle=j.hair;g.beginPath();g.arc(x,y-S*1.07,S*.385,0,7);g.fill();
        if(j.cam&&!re){g.fillStyle='#111';g.fillRect(x+S*.3,y-S*1.35,S*.62,S*.42);const f=(t*1.7+j.p)%2.3;if(f<.09){const G=g.createRadialGradient(x+S*.6,y-S*1.4,0,x+S*.6,y-S*1.4,h*.3);G.addColorStop(0,'#fffffff0');G.addColorStop(1,'#fff0');g.fillStyle=G;g.fillRect(0,0,w,h)}}}
      // tepki işaretleri
      if(re)for(const f of fx){const a=(t-f.t)/1.5;if(a<0||a>1)continue;const x=w*f.x+Math.sin(a*5+f.w)*w*.012,y=h*f.y-a*h*.3,z=h*.045*f.s*Math.min(1,a*6);g.globalAlpha=1-Math.max(0,a-.6)/.4;g.lineCap='round';for(const [c,l] of[['#0009',z*.62],['',z*.4]]){g.strokeStyle=c||(o.ok?'#4dff88':'#ff4b3e');g.lineWidth=l;g.beginPath();g.moveTo(x-z*.62,y);g.lineTo(x+z*.62,y);if(o.ok){g.moveTo(x,y-z*.62);g.lineTo(x,y+z*.62)}g.stroke()}g.globalAlpha=1}
      if(t<.5){g.fillStyle=`rgba(13,11,4,${1-t*2})`;g.fillRect(0,0,w,h)}}}
}
