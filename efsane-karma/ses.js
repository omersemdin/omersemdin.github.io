/* Sesler: dosya yok, hepsi tarayıcıda üretilir. Düdük, tribün uğultusu, gol coşkusu, kaçan top. */
const SES=(()=>{
  let c=null,noise=null,crowd=null,on=true;try{on=localStorage.getItem('efsane-karma-ses')!=='0'}catch(e){}
  const wake=()=>{if(!on)return;try{c??=new(window.AudioContext||window.webkitAudioContext)();if(c.state==='suspended'&&!document.hidden)c.resume().catch(()=>{});
    if(!noise){noise=c.createBuffer(1,c.sampleRate*3,c.sampleRate);const d=noise.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=.94*b+.06*(Math.random()*2-1);d[i]=b*3.2}}}catch(e){c=null}};
  const ok=()=>on&&c&&c.state==='running'&&!document.hidden;
  // Gürültüden ses: f merkez frekans, env [süre, şiddet] adımları
  const hiss=(f,q,env,f2)=>{const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;let t=c.currentTime;if(f2)b.frequency.linearRampToValueAtTime(f2,t+env.reduce((a,x)=>a+x[0],0));g.gain.setValueAtTime(.0001,t);for(const [d,v] of env){t+=d;g.gain.linearRampToValueAtTime(Math.max(.0001,v),t)}s.connect(b);b.connect(g);g.connect(c.destination);s.start(0,Math.random()*2);s.stop(t+.05)};
  const beep=(at,len)=>{const t=c.currentTime+at,g=c.createGain(),l=c.createOscillator(),lg=c.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.setValueAtTime(.05,t+len-.04);g.gain.linearRampToValueAtTime(0,t+len);l.frequency.value=34;lg.gain.value=130;l.connect(lg);for(const f of[2380,2510]){const o=c.createOscillator();o.type='sine';o.frequency.value=f;lg.connect(o.frequency);o.connect(g);o.start(t);o.stop(t+len)}l.start(t);l.stop(t+len);g.connect(c.destination)};
  const api={get on(){return on},wake,
    toggle(){on=!on;try{localStorage.setItem('efsane-karma-ses',on?'1':'0')}catch(e){}if(on)wake();else api.crowd(false);return on},
    whistle(n=1){if(ok())for(let i=0;i<n;i++)beep(i*.42,i===n-1?.55:.26)},
    clap(n=26){if(!ok())return;for(let i=0;i<n;i++)setTimeout(()=>{if(ok())hiss(1100+Math.random()*900,1.4,[[.004,.16+Math.random()*.14],[.05,.03],[.05,0]])},i*105+Math.random()*70)},
    boo(){if(!ok())return;hiss(300,1.2,[[.25,.5],[1.5,.45],[1.2,0]],210);const t=c.currentTime;for(const f of[104,111,123,139]){const o=c.createOscillator(),g=c.createGain(),b=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(f*1.15,t);o.frequency.linearRampToValueAtTime(f*.86,t+2.6);b.type='lowpass';b.frequency.value=420;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.3);g.gain.linearRampToValueAtTime(.04,t+1.9);g.gain.linearRampToValueAtTime(.0001,t+2.8);o.connect(b);b.connect(g);g.connect(c.destination);o.start(t);o.stop(t+2.9)}},
    tick(){if(!ok())return;const t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.frequency.value=880;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.2)},
    goal(){if(!ok())return;hiss(750,.5,[[.12,.55],[1.1,.6],[1.6,.25],[1.2,0]]);hiss(1500,.8,[[.2,.16],[1.4,.14],[1.4,0]])},
    ooh(){if(ok())hiss(620,1.1,[[.18,.3],[.45,.22],[.7,0]],330)},
    crowd(v){if(!v||!ok()){if(crowd){const x=crowd;crowd=null;try{x.g.gain.linearRampToValueAtTime(.0001,c.currentTime+.4);x.s.stop(c.currentTime+.5)}catch(e){}}return}
      if(crowd)return;const s=c.createBufferSource(),b=c.createBiquadFilter(),g=c.createGain(),l=c.createOscillator(),lg=c.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.frequency.value=480;b.Q.value=.45;g.gain.value=.055;l.frequency.value=.13;lg.gain.value=.02;l.connect(lg);lg.connect(g.gain);s.connect(b);b.connect(g);g.connect(c.destination);s.start();l.start();crowd={s,g}}};
  for(const e of['pointerdown','keydown'])addEventListener(e,wake,{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)api.crowd(false);else if(c)wake()});
  return api})();
