/* SFX: efek suara manis untuk seluruh situs + meong kucing (WebAudio, tanpa file audio) */
(function(){
'use strict';
let AC=null,master=null,state={};
try{state=JSON.parse(localStorage.getItem('rkq3sfx')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('rkq3sfx',JSON.stringify(state))}catch(e){}};
const rnd=(a,b)=>a+Math.random()*(b-a);
function ctx(){
  if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();master=AC.createGain();master.gain.value=.9;const comp=AC.createDynamicsCompressor();master.connect(comp);comp.connect(AC.destination)}catch(e){return null}}
  if(AC.state==='suspended')AC.resume().catch(()=>{});return AC;
}
const muted=()=>!!state.mute;
function tone(f,dur,o){
  if(muted())return;const a=ctx();if(!a)return;o=o||{};const t=a.currentTime+(o.at||0);
  const osc=a.createOscillator(),g=a.createGain();osc.type=o.type||'sine';
  osc.frequency.setValueAtTime(f,t);if(o.to)osc.frequency.exponentialRampToValueAtTime(o.to,t+dur);
  const v=(o.vol||.15);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+(o.atk||.008));g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  let n=osc;if(o.lp){const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=o.lp;osc.connect(lp);n=lp}
  n.connect(g);g.connect(master);osc.start(t);osc.stop(t+dur+.03);
}
function noise(dur,o){
  if(muted())return;const a=ctx();if(!a)return;o=o||{};const t=a.currentTime+(o.at||0);
  const len=Math.max(1,Math.floor(a.sampleRate*dur)),b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource();s.buffer=b;const f=a.createBiquadFilter();f.type=o.ft||'bandpass';f.frequency.setValueAtTime(o.f||2000,t);if(o.f2)f.frequency.exponentialRampToValueAtTime(o.f2,t+dur);f.Q.value=o.q||1.2;
  const g=a.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(o.vol||.08,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
  s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+dur+.02);
}
/* ----- efek UI ----- */
const FX={
  click(){tone(620,.07,{type:'triangle',vol:.12,to:880});tone(1240,.05,{type:'sine',vol:.05,at:.012})},
  tick(){tone(1500,.025,{type:'sine',vol:.035})},
  key(){tone(rnd(1800,2300),.018,{type:'triangle',vol:.03})},
  nav(){noise(.22,{f:600,f2:3400,vol:.07,q:.8});tone(520,.14,{type:'sine',vol:.07,to:780,at:.02})},
  tab(){tone(740,.06,{type:'triangle',vol:.1});tone(988,.08,{type:'triangle',vol:.09,at:.05})},
  open(){tone(480,.12,{type:'sine',vol:.1,to:760});tone(960,.1,{type:'sine',vol:.05,at:.05})},
  close(){tone(760,.12,{type:'sine',vol:.1,to:430})},
  flip(){noise(.12,{f:1500,f2:5200,vol:.06,q:.9});tone(900,.05,{type:'triangle',vol:.05,at:.03})},
  pop(){tone(300,.1,{type:'sine',vol:.16,to:900})},
  correct(){[523.25,659.25,783.99,1046.5].forEach((f,i)=>{tone(f,.28,{type:'triangle',vol:.11,at:i*.075});tone(f*2,.2,{type:'sine',vol:.035,at:i*.075})})},
  wrong(){tone(330,.2,{type:'triangle',vol:.12,to:210,lp:1200});tone(247,.26,{type:'triangle',vol:.1,to:165,lp:1000,at:.12})},
  success(){[523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>{tone(f,.4,{type:'triangle',vol:.1,at:i*.09});tone(f*1.5,.3,{type:'sine',vol:.03,at:i*.09})})},
  toggle(){tone(660,.05,{type:'square',vol:.04,lp:2500});tone(990,.06,{type:'square',vol:.035,lp:2500,at:.05})}
};
/* ----- meong kucing: sintesis formant (sumber pita-lebar + F1/F2/F3 yang bergerak) ----- */
const MEOWS={
  meow:{dur:.62,f0:[430,720,380],form:[[700,1900,3000],[1000,2400,3300],[620,1300,2800]],vol:.3,vib:6},
  mew:{dur:.34,f0:[640,860,560],form:[[780,2300,3300],[1050,2700,3500],[760,2100,3300]],vol:.24,vib:8},
  mrrp:{dur:.26,f0:[300,380,420],form:[[560,1400,2800],[700,1700,3000],[760,1800,3000]],vol:.26,vib:0,trill:26},
  chirp:{dur:.2,f0:[560,980,820],form:[[900,2400,3400],[1100,2700,3600],[900,2500,3400]],vol:.2,vib:0},
  purr1:{dur:.38,f0:[250,300,230],form:[[600,1500,2700],[760,1700,2900],[560,1300,2600]],vol:.22,vib:10}
};
function synthMeow(kind,opt){
  if(muted())return;const a=ctx();if(!a)return;const M=MEOWS[kind||'meow'];opt=opt||{};
  const pitch=opt.pitch||rnd(.92,1.12),dur=M.dur*(opt.len||1)*rnd(.9,1.1),t=a.currentTime+(opt.at||0);
  const src=a.createOscillator();src.type='sawtooth';
  const f=M.f0.map(x=>x*pitch);
  src.frequency.setValueAtTime(f[0],t);src.frequency.linearRampToValueAtTime(f[1],t+dur*.38);src.frequency.exponentialRampToValueAtTime(Math.max(80,f[2]),t+dur);
  // vibrato / trill
  const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=M.trill||M.vib||6;lg.gain.value=M.trill?f[1]*.18:f[1]*.018;lfo.connect(lg);lg.connect(src.frequency);
  // napas
  const nb=a.createBuffer(1,Math.floor(a.sampleRate*(dur+.1)),a.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const ns=a.createBufferSource();ns.buffer=nb;const ng=a.createGain();ng.gain.value=.16;
  const mix=a.createGain();src.connect(mix);ns.connect(ng);ng.connect(mix);
  // tiga formant paralel
  const out=a.createGain();out.gain.setValueAtTime(0,t);out.gain.linearRampToValueAtTime(M.vol,t+.05);out.gain.setValueAtTime(M.vol*.9,t+dur*.55);out.gain.exponentialRampToValueAtTime(.001,t+dur);
  if(M.trill){const am=a.createGain();am.gain.value=.5;const al=a.createOscillator();al.frequency.value=M.trill;const ag=a.createGain();ag.gain.value=.5;al.connect(ag);ag.connect(am.gain);mix.connect(am);am.connect(out);al.start(t);al.stop(t+dur+.05)}
  [0,1,2].forEach(i=>{
    const bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=[7,9,10][i];
    bp.frequency.setValueAtTime(M.form[0][i],t);bp.frequency.linearRampToValueAtTime(M.form[1][i],t+dur*.4);bp.frequency.linearRampToValueAtTime(M.form[2][i],t+dur);
    const g=a.createGain();g.gain.value=[1,.7,.35][i];(M.trill?mix:mix).connect(bp);bp.connect(g);g.connect(out);
  });
  if(!M.trill){const direct=a.createGain();direct.gain.value=.0;mix.connect(direct)}
  out.connect(master);src.start(t);lfo.start(t);ns.start(t);src.stop(t+dur+.05);lfo.stop(t+dur+.05);ns.stop(t+dur+.1);
}
/* ----- meong asli (rekaman) ----- */
const CLIPS={k1:'audio/k1.mp3',k2:'audio/k2.mp3',k3:'audio/k3.mp3',k4:'audio/k4.mp3',k5:'audio/k5.mp3',k6:'audio/k6.mp3',k7:'audio/k7.mp3',c1:'audio/c1.mp3',c2:'audio/c2.mp3',c3:'audio/c3.mp3'};
const RAW={},BUF={};
Object.keys(CLIPS).forEach(k=>{fetch(CLIPS[k]).then(r=>r.ok?r.arrayBuffer():null).then(ab=>{if(ab)RAW[k]=ab}).catch(()=>{})});
function decodeAll(){const a=ctx();if(!a)return;Object.keys(RAW).forEach(k=>{if(BUF[k]||!RAW[k])return;const ab=RAW[k];RAW[k]=null;a.decodeAudioData(ab.slice(0),b=>{BUF[k]=b},()=>{})})}
const POOLS={meow:['c1','c2','c3','k2','k7'],mew:['k1','k3','k4','k5','k6'],mrrp:['k1','k6','k4'],chirp:['k1','k6','c1']};
let lastClip='';
function playClip(name,o){
  if(muted())return 0;const a=ctx();if(!a)return 0;const b=BUF[name];if(!b)return 0;o=o||{};
  const s=a.createBufferSource();s.buffer=b;const rate=o.rate||1;s.playbackRate.value=rate;
  const g=a.createGain();g.gain.value=o.vol||.9;s.connect(g);g.connect(master);s.start(a.currentTime+(o.at||0));lastClip=name;
  return b.duration/rate;
}
function meow(kind,opt){
  if(muted())return 0;decodeAll();opt=opt||{};kind=kind||'meow';
  const pool=(POOLS[kind]||POOLS.meow).filter(x=>BUF[x]&&x!==lastClip);
  if(!pool.length){synthMeow(kind,opt);return .5}
  const name=pool[Math.floor(Math.random()*pool.length)];
  const rate=(kind==='mrrp'?rnd(1.15,1.35):kind==='chirp'?rnd(1.3,1.5):kind==='mew'?rnd(.95,1.15):rnd(.95,1.08))*(opt.pitch?opt.pitch:1);
  return playClip(name,{rate,vol:kind==='meow'?.95:.85});
}
/* rangkaian "meow meow" saat Kimi bicara */
let talkT=0,talkOn=false;
const SEQ=['mew','mew','meow','mew','mrrp','mew','chirp','meow'];
function talkStart(){
  if(talkOn)return;talkOn=true;let i=Math.floor(Math.random()*SEQ.length);
  (function step(){
    if(!talkOn)return;const d=meow(SEQ[i++%SEQ.length],{pitch:rnd(.96,1.08)})||.5;
    talkT=setTimeout(step,Math.min(1400,d*850)+rnd(60,260));
  })();
}
function talkStop(){talkOn=false;clearTimeout(talkT)}
function purr(on){
  if(!on){if(purr._n){const p=purr._n;purr._n=null;try{p.g.gain.cancelScheduledValues(AC.currentTime);p.g.gain.linearRampToValueAtTime(0,AC.currentTime+.25);setTimeout(()=>{try{p.s.stop();p.l.stop()}catch(e){}},400)}catch(e){}}return}
  if(muted()||purr._n)return;const a=ctx();if(!a)return;
  const len=a.sampleRate*2,b=a.createBuffer(1,len,a.sampleRate),d=b.getChannelData(0);let last=0;for(let i=0;i<len;i++){last=.97*last+.03*(Math.random()*2-1);d[i]=last*8}
  const s=a.createBufferSource();s.buffer=b;s.loop=true;const lp=a.createBiquadFilter();lp.type='lowpass';lp.frequency.value=220;
  const am=a.createGain();am.gain.value=.5;const l=a.createOscillator();l.frequency.value=25;const lg=a.createGain();lg.gain.value=.45;l.connect(lg);lg.connect(am.gain);
  const g=a.createGain();g.gain.value=0;s.connect(lp);lp.connect(am);am.connect(g);g.connect(master);s.start();l.start();g.gain.linearRampToValueAtTime(.55,a.currentTime+.4);purr._n={s,l,g};
}
/* ----- pasang ke seluruh situs ----- */
document.addEventListener('pointerdown',()=>{ctx();decodeAll();setTimeout(decodeAll,400);setTimeout(decodeAll,1500)},{once:true,capture:true});
let lastHover=0;
const SEL='a,button,summary,.opt,.chip,label,[role=button],[role=tab],.tile,.card';
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest(SEL);if(!t)return;
  if(t.closest('#kimi')||t.closest('#kpanel')||t.id==='sfxbtn')return;
  if(t.matches('summary'))return; // ditangani toggle
  if(t.closest('.nav,nav,.tabs,.tab,[role=tablist]')||/\btab\b/.test(t.className||''))return FX.tab();
  if(t.matches('a[href^="#"]'))return; // nav() oleh hashchange
  if(/flip|kartu|fc/i.test(t.className||''))return FX.flip();
  FX.click();
},true);
document.addEventListener('toggle',e=>{if(e.target&&e.target.tagName==='DETAILS')e.target.open?FX.open():FX.close()},true);
document.addEventListener('pointerover',e=>{
  if(e.pointerType==='touch')return;const t=e.target.closest&&e.target.closest('a,button,.opt,.chip,.tile');if(!t||t.contains(e.relatedTarget))return;
  if(t.closest('#kimi'))return;const n=performance.now();if(n-lastHover<70)return;lastHover=n;FX.tick();
},true);
document.addEventListener('keydown',e=>{if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName)&&e.key.length===1)FX.key()},true);
addEventListener('hashchange',()=>FX.nav());
const seenFb=new WeakSet();
function watchApp(){
  const app=document.getElementById('app');if(!app)return;
  new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){
    if(n.nodeType!==1)continue;
    const ok=n.classList.contains('fbok')?n:n.querySelector&&n.querySelector('.fbok');
    const no=n.classList.contains('fbno')?n:n.querySelector&&n.querySelector('.fbno');
    if(ok&&!seenFb.has(ok)){seenFb.add(ok);FX.correct();return}
    if(no&&!seenFb.has(no)){seenFb.add(no);FX.wrong();return}
  }}).observe(app,{childList:true,subtree:true});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watchApp);else watchApp();
/* tombol suara global */
const st=document.createElement('style');st.textContent='#sfxbtn{position:fixed;left:14px;bottom:14px;z-index:8998;width:44px;height:44px;border-radius:50%;border:3px solid #ffd6e8;background:#fff;color:#e0558f;box-shadow:0 4px 0 rgba(159,176,200,.35);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0}#sfxbtn.off{color:#9aa3b8;border-color:#dfe6f0}#sfxbtn:active{transform:translateY(2px);box-shadow:0 2px 0 rgba(159,176,200,.35)}';document.head.appendChild(st);
const bt=document.createElement('button');bt.id='sfxbtn';bt.type='button';
const paint=()=>{bt.className=muted()?'off':'';bt.title=muted()?'Nyalakan suara':'Matikan suara';bt.setAttribute('aria-label',bt.title);
  const ic=window.ICON?window.ICON('speaker',22):'';bt.innerHTML=ic+(muted()?'<svg viewBox="0 0 24 24" width="22" height="22" style="position:absolute"><path d="M4 4L20 20" stroke="#9aa3b8" stroke-width="3" stroke-linecap="round"/></svg>':'')};
bt.onclick=()=>{state.mute=!state.mute;save();paint();if(muted()){talkStop();purr(false)}else{FX.pop()}};
function mount(){document.body.appendChild(bt);paint()}
if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
addEventListener('load',paint);
window.SFX=Object.assign({ctx:()=>ctx(),muted,tone,noise,meow,talkStart,talkStop,purr,setMute(v){state.mute=!!v;save();paint()}},FX);
})();
