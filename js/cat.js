/* Kimi — kucing putih berbercak abu-abu: maskot interaktif + asisten belajar (bisa diseret) */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const $=(s,r)=>(r||document).querySelector(s);
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const REDUCE=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
let LS={};try{LS=JSON.parse(localStorage.getItem('rkq3cat')||'{}')}catch(e){}
const saveLS=()=>{try{localStorage.setItem('rkq3cat',JSON.stringify(LS))}catch(e){}};

/* ---------- gaya ---------- */
const css=`
#kimi{position:fixed;z-index:9000;width:118px;height:132px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab;filter:drop-shadow(0 8px 10px rgba(90,100,140,.28));transition:filter .2s}
#kimi.drag{cursor:grabbing;filter:drop-shadow(0 18px 16px rgba(90,100,140,.35))}
#kimi svg{width:100%;height:100%;overflow:visible;display:block;transform-origin:50% 90%}
#kimi .tail{transform-box:fill-box;transform-origin:10% 90%;animation:kt 3.2s ease-in-out infinite}
@keyframes kt{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(12deg)}}
#kimi .whisk{transform-box:fill-box;animation:kw 4s ease-in-out infinite}
#kimi .wl{transform-origin:100% 50%}#kimi .wr{transform-origin:0% 50%}
@keyframes kw{0%,100%{transform:rotate(0)}50%{transform:rotate(2.5deg)}}
#kimi .ear{transform-box:fill-box;transform-origin:50% 100%;transition:transform .25s}
#kimi .breath{animation:kb 3.6s ease-in-out infinite;transform-origin:50% 100%}
@keyframes kb{0%,100%{transform:scale(1,1)}50%{transform:scale(1.012,1.022)}}
#kimi.hop svg{animation:khop .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes khop{0%{transform:translateY(0) scale(1,1)}30%{transform:translateY(-22px) scale(.94,1.08)}60%{transform:translateY(0) scale(1.08,.92)}100%{transform:translateY(0) scale(1,1)}}
#kimi.shake svg{animation:ksh .45s}
@keyframes ksh{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-4deg)}80%{transform:rotate(3deg)}}
#kimi .zzz{opacity:0;font:800 15px 'Baloo 2','Nunito',sans-serif;fill:#8793aa;transition:opacity .4s}
#kimi.sleep .zzz{opacity:1;animation:kz 2.4s ease-in-out infinite}
@keyframes kz{0%,100%{transform:translate(0,0)}50%{transform:translate(4px,-6px)}}
#kimi .think{opacity:0;transition:opacity .3s}
#kimi.thinking .think{opacity:1}
#kimi .think circle{animation:kd 1.2s infinite}#kimi .think circle:nth-child(2){animation-delay:.2s}#kimi .think circle:nth-child(3){animation-delay:.4s}
@keyframes kd{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}
#kimi .tag{position:absolute;left:50%;bottom:100%;transform:translateX(-50%);white-space:nowrap}
#kbub{position:absolute;bottom:calc(100% - 6px);right:6px;max-width:210px;background:#fff;border:3px solid #ffd6e8;border-radius:18px 18px 4px 18px;padding:8px 12px;font:800 .84rem/1.35 'Nunito',sans-serif;color:#3b3f58;box-shadow:0 6px 0 rgba(159,176,200,.28),0 10px 24px rgba(120,130,170,.15);opacity:0;transform:translateY(8px) scale(.92);pointer-events:none;transition:.25s;white-space:normal;width:max-content}
#kbub.show{opacity:1;transform:none}
#kpanel{position:fixed;z-index:8999;width:min(372px,94vw);height:min(520px,72vh);background:#fff;border:3px solid #ffd6e8;border-radius:24px;box-shadow:0 8px 0 rgba(159,176,200,.3),0 18px 40px rgba(90,100,140,.28);display:none;flex-direction:column;overflow:hidden;font-family:'Nunito',sans-serif;color:#3b3f58}
#kpanel.open{display:flex;animation:kpop .22s ease-out}
@keyframes kpop{from{opacity:0;transform:scale(.92) translateY(10px)}to{opacity:1;transform:none}}
#kpanel header{display:flex;align-items:center;gap:8px;padding:10px 12px;background:linear-gradient(90deg,#fff0f7,#f4f6fa);border-bottom:3px solid #ffd6e8}
#kpanel header b{font:800 1rem 'Baloo 2','Nunito',sans-serif;color:#e0558f;flex:1}
#kpanel header small{display:block;font-weight:700;color:#6b7090;font-size:.7rem}
#kpanel .ib{border:2px solid #dfe6f0;background:#fff;border-radius:12px;width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:#6b7090;padding:0}
#kpanel .ib.on{background:#ffd6e8;border-color:#ff9ec7;color:#e0558f}
#kmsgs{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:9px;background:#fbfcff;scroll-behavior:smooth}
.km{max-width:88%;padding:8px 12px;border-radius:16px;font-size:.88rem;line-height:1.5;word-wrap:break-word;overflow-wrap:anywhere}
.km.bot{align-self:flex-start;background:#fff;border:2px solid #dfe6f0;border-bottom-left-radius:4px}
.km.me{align-self:flex-end;background:#ffd6e8;border:2px solid #ff9ec7;border-bottom-right-radius:4px;font-weight:700}
.km p{margin:0 0 6px}.km p:last-child{margin:0}.km ul{margin:2px 0 6px;padding-left:18px}
.km pre{margin:6px 0;background:#f4f6fa;border-radius:10px;padding:8px;font:600 .78rem/1.35 ui-monospace,Menlo,monospace;overflow:auto;white-space:pre}
.km.wait{color:#6b7090;font-style:italic}
#kchips{display:flex;gap:6px;flex-wrap:wrap;padding:8px 12px 0;background:#fff}
#kchips button{border:2px solid #dfe6f0;background:#fff;border-radius:999px;padding:4px 10px;font:800 .74rem 'Nunito',sans-serif;color:#6b7090;cursor:pointer}
#kchips button:hover{background:#fff0f7;border-color:#ff9ec7;color:#e0558f}
#kform{display:flex;gap:8px;padding:10px 12px 12px;background:#fff}
#kin{flex:1;border:3px solid #dfe6f0;border-radius:14px;padding:8px 12px;font:600 .9rem 'Nunito',sans-serif;outline:0;color:#3b3f58;min-width:0}
#kin:focus{border-color:#ff9ec7}
#ksend{border:0;background:#ff9ec7;color:#fff;border-radius:14px;padding:0 14px;font:900 .9rem 'Nunito',sans-serif;box-shadow:0 4px 0 #e0558f;cursor:pointer}
#ksend:disabled{opacity:.55}
@media(max-width:600px){#kpanel{left:3vw!important;right:3vw!important;width:auto;bottom:8px!important;top:auto!important;height:min(70vh,520px)}}
@media(prefers-reduced-motion:reduce){#kimi *,#kimi svg{animation:none!important}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* ---------- SVG kucing (catart.js) ---------- */
const catSVG=()=>window.CATART.raw();
/* ---------- elemen ---------- */
const root=document.createElement('div');root.id='kimi';root.setAttribute('role','button');root.setAttribute('tabindex','0');root.setAttribute('aria-label','Kimi, kucing asisten belajar. Klik untuk bertanya, seret untuk memindahkan.');
root.innerHTML=catSVG()+'<div id="kbub" class="tag"></div>';
const panel=document.createElement('div');panel.id='kpanel';panel.setAttribute('role','dialog');panel.setAttribute('aria-label','Chat dengan Kimi');
const IC=n=>(window.ICON?window.ICON(n,18):'');
panel.innerHTML=`<header><div style="width:34px;height:34px">${window.LOGO?window.LOGO(34):''}</div><b>Kimi<small>Asisten belajar Kimia Dasar 1</small></b><button class="ib" id="ksnd" title="Suara meong" aria-label="Suara meong">${IC('speaker')}</button><button class="ib" id="kread" title="Bacakan jawaban" aria-label="Bacakan jawaban">${IC('play')}</button><button class="ib" id="kclr" title="Hapus percakapan" aria-label="Hapus percakapan">${IC('shuffle')}</button><button class="ib" id="kx" title="Tutup" aria-label="Tutup">${IC('cross')}</button></header><div id="kmsgs" aria-live="polite"></div><div id="kchips"></div><form id="kform"><input id="kin" type="text" placeholder="Tanya apa saja soal kimia…" autocomplete="off" maxlength="600"><button id="ksend" type="submit">Kirim</button></form>`;
document.body.appendChild(root);document.body.appendChild(panel);
const svg=$('svg',root),bub=$('#kbub',root);
const q=s=>$(s,svg);

/* ---------- ekspresi ---------- */
const MOUTHS=CATART.MOUTHS;
const PRE=CATART.PRE;
const cur=Object.assign({lidL:null},PRE.neutral),tgt=Object.assign({lidL:null},PRE.neutral);
let mood='neutral',look={x:0,y:0},blink=0,talking=false,mouthNow='smile',tmr=0;
function setMood(m,hold){
  if(!PRE[m])m='neutral';mood=m;const p=PRE[m];Object.keys(tgt).forEach(k=>{tgt[k]=p[k]!==undefined?p[k]:(k==='lidL'?null:tgt[k])});
  root.classList.toggle('sleep',m==='sleep');root.classList.toggle('thinking',m==='think');
  if(hold)clearTimeout(tmr),tmr=setTimeout(()=>{if(!busy)setMood('neutral')},hold);
}
function applyEye(id,lid,cx){
  const r=svg.querySelector('#e'+id);if(!r)return;
  const clamped=clamp(lid,0,1);
  const lr=r.querySelector('.lidr'),ll=r.querySelector('.lidl');
  const h=clamped*46;lr.setAttribute('height',Math.max(0,h));lr.setAttribute('y',70);
  const yb=70+h;ll.setAttribute('d',`M${cx-22} ${yb}Q${cx} ${yb+(clamped>0.05?2.5*clamped:0)} ${cx+22} ${yb}`);ll.style.opacity=clamped>0.04?1:0;
  const pup=r.querySelector('.pup'),iris=r.querySelector('.iris');
  const px=cx+clamp(look.x+cur.lx,-7,7),py=99+clamp(look.y+cur.ly,-6,6);
  pup.setAttribute('cx',px);pup.setAttribute('cy',py);pup.setAttribute('rx',cur.pup);
  iris.setAttribute('cx',cx+(px-cx)*.8);iris.setAttribute('cy',99+(py-99)*.8);
  r.querySelector('.hl1').setAttribute('cx',px-5);r.querySelector('.hl1').setAttribute('cy',py-5);
  r.querySelector('.hl2').setAttribute('cx',px+5);r.querySelector('.hl2').setAttribute('cy',py+5);
  const closed=clamped>.9?1:0;r.style.opacity=closed?0:1-Math.min(1,cur.arch+cur.heart);svg.querySelector('#cl'+id).style.opacity=closed&&cur.arch<.5&&cur.heart<.5?1:0;
  svg.querySelector('#ar'+id).style.opacity=cur.arch;
  const ht=svg.querySelector('#ht'+id);ht.style.opacity=cur.heart;ht.style.transform=`scale(${1+(cur.heart?Math.sin(Date.now()/160)*.08:0)})`;
}
function render(){
  const lL=cur.lidL!=null?cur.lidL:cur.lid;
  const b=blink>0?Math.max(cur.lid,blink):cur.lid;
  applyEye('L',(cur.lidL!=null?Math.max(lL,blink):b),72);applyEye('R',b,128);
  svg.querySelector('#blL').setAttribute('opacity',cur.blush);svg.querySelector('#blR').setAttribute('opacity',cur.blush);
  svg.querySelector('#earL').style.transform=`rotate(${cur.earL}deg)`;svg.querySelector('#earR').style.transform=`rotate(${cur.earR}deg)`;
  const hg=svg.querySelector('#headg');hg.style.transform=`rotate(${cur.tilt+look.x*.35}deg) translate(${look.x*.5}px,${look.y*.3}px)`;
}
let lastT=0;
function loop(t){
  const dt=Math.min(.05,(t-lastT)/1000||.016);lastT=t;const k=1-Math.pow(.0005,dt);
  Object.keys(PRE.neutral).forEach(key=>{if(typeof tgt[key]==='number')cur[key]=lerp(cur[key],tgt[key],k)});
  cur.lidL=tgt.lidL==null?null:(cur.lidL==null?cur.lid:lerp(cur.lidL,tgt.lidL,k));
  if(tgt.lidL==null&&cur.lidL!=null&&Math.abs(cur.lidL-cur.lid)<.02)cur.lidL=null;
  // mulut
  let mk=PRE[mood].mouth,open=PRE[mood].open;
  if(talking){const ph=Math.sin(t/95);open=ph>.1?clamp(ph,0,1)*.9:0;mk=open>.2?'smile':'smile'}
  if(mk!==mouthNow){mouthNow=mk;svg.querySelector('#mouth').setAttribute('d',MOUTHS[mk]||MOUTHS.smile)}
  cur.open=lerp(cur.open||0,open,.4);svg.querySelector('#mopen').setAttribute('opacity',cur.open);svg.querySelector('#mopen').style.transform=`translateY(${(1-cur.open)*-3}px)`;
  svg.querySelector('#mouth').style.opacity=cur.open>.6?0:1;
  look.x=lerp(look.x,lookT.x,.18);look.y=lerp(look.y,lookT.y,.18);
  render();requestAnimationFrame(loop);
}
let lookT={x:0,y:0};
if(!REDUCE)requestAnimationFrame(loop);else{render()}

/* kedip & perilaku idle */
function doBlink(){if(mood==='sleep'||mood==='happy'||mood==='cheer'||mood==='love')return;let s=performance.now();const dur=150;(function f(){const p=(performance.now()-s)/dur;if(p>=1){blink=0;return}blink=Math.sin(p*Math.PI);requestAnimationFrame(f)})()}
(function blinkLoop(){setTimeout(()=>{doBlink();if(Math.random()<.25)setTimeout(doBlink,220);blinkLoop()},2400+Math.random()*3600)})();
function twitch(){const e=Math.random()<.5?'#earL':'#earR';const el=svg.querySelector(e);const base=e==='#earL'?cur.earL:cur.earR;el.style.transition='transform .08s';el.style.transform=`rotate(${base+(e==='#earL'?-14:14)}deg)`;setTimeout(()=>{el.style.transition=''},200)}
setInterval(()=>{if(mood==='neutral'&&!dragging)twitch()},7000);
let lastAct=Date.now();
function act(){lastAct=Date.now();if(mood==='sleep'||mood==='sleepy'){setMood('surprised',700);setTimeout(()=>{if(!busy)setMood('neutral')},800)}}
setInterval(()=>{const idle=Date.now()-lastAct;if(busy||panel.classList.contains('open')||dragging)return;if(idle>70000&&mood!=='sleep')setMood('sleep');else if(idle>35000&&mood==='neutral')setMood('sleepy')},3000);

/* ---------- suara (dari sfx.js) ---------- */
const SF=()=>window.SFX;
function meow(strength){const x=SF();if(!x)return;x.meow(strength>=1?'meow':(Math.random()<.5?'mew':'chirp'))}
function purr(on){const x=SF();if(x)x.purr(on)}
/* ---------- gelembung ucapan ---------- */
let bubT=0;
function say(text,ms){try{SF()&&SF().meow(Math.random()<.5?'mew':'mrrp')}catch(e){}bub.textContent=text;bub.classList.add('show');clearTimeout(bubT);bubT=setTimeout(()=>bub.classList.remove('show'),ms||4200)}
function hideBub(){bub.classList.remove('show')}

/* ---------- posisi & seret ---------- */
let W=118,H=132,SC=clamp(+LS.sc||1,.45,2.6);
function applySize(keepCenter){const cx=pos?pos.x+W/2:0,cy=pos?pos.y+H/2:0;W=118*SC;H=132*SC;root.style.width=W+'px';root.style.height=H+'px';if(pos&&keepCenter)setPos(cx-W/2,cy-H/2,false)}
function setScale(v,persist){const old=SC;SC=clamp(v,.45,2.6);if(Math.abs(SC-old)<.001)return;applySize(true);if(persist){LS.sc=SC;saveLS()}}
let pos=LS.pos||null;
function defaultPos(){return{x:innerWidth-W-18,y:innerHeight-H-18}}
function setPos(x,y,persist){x=clamp(x,4,innerWidth-W-4);y=clamp(y,4,innerHeight-H-4);pos={x,y};root.style.left=x+'px';root.style.top=y+'px';placePanel();if(persist){LS.pos={x:x/innerWidth,y:y/innerHeight,ax:x,ay:y};saveLS()}}
if(pos&&pos.x<=1.5&&pos.y<=1.5){pos={x:pos.x*innerWidth,y:pos.y*innerHeight}}else if(pos)pos={x:pos.x,y:pos.y};else pos=defaultPos();
applySize(false);setPos(pos.x,pos.y,false);
addEventListener('resize',()=>setPos(pos.x,pos.y,false));
function placePanel(){
  const ph=panel.offsetHeight||Math.min(520,innerHeight*.72),pw=panel.offsetWidth||Math.min(372,innerWidth*.94);
  if(innerWidth<=600){panel.style.left='';panel.style.top='';return}
  let x=pos.x+W/2-pw+30;x=clamp(x,8,innerWidth-pw-8);
  let y;if(pos.y>ph+24)y=pos.y-ph-10;else if(innerHeight-(pos.y+H)>ph+24)y=pos.y+H+6;else y=clamp(pos.y+H/2-ph/2,8,innerHeight-ph-8);
  if(y<8)y=8;panel.style.left=x+'px';panel.style.top=y+'px';panel.style.right='auto';panel.style.bottom='auto';
}
const ptrs=new Map();let pinch=null,dragging=false,sx=0,sy=0,ox=0,oy=0,moved=false,downT=0,lastX=0,vx=0,holdT=0,purring=false;
root.addEventListener('pointerdown',e=>{
  if(e.button&&e.button!==0)return;ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(ptrs.size===2){const [a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,s:SC};dragging=false;moved=true;clearTimeout(holdT);if(purring){purring=false;purr(false)}root.classList.remove('drag');setMood('surprised');return}
  act();root.setPointerCapture(e.pointerId);dragging=true;moved=false;sx=e.clientX;sy=e.clientY;ox=pos.x;oy=pos.y;downT=Date.now();lastX=e.clientX;
  holdT=setTimeout(()=>{if(!moved){purring=true;setMood('love');purr(true);say('Prrrr… enak dielus',3000)}},650);
});
root.addEventListener('pointermove',e=>{
  if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&ptrs.size>=2){const [a,b]=[...ptrs.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);setScale(pinch.s*d/pinch.d,false);return}
  if(!dragging){lookT.x=clamp((e.clientX-(pos.x+W/2))/18,-7,7);lookT.y=clamp((e.clientY-(pos.y+H*.45))/18,-6,6);return}
  const dx=e.clientX-sx,dy=e.clientY-sy;
  if(!moved&&Math.hypot(dx,dy)>6){moved=true;clearTimeout(holdT);if(purring){purring=false;purr(false)}root.classList.add('drag');setMood('surprised');hideBub();meow(0)}
  if(moved){setPos(ox+dx,oy+dy,false);vx=lerp(vx,e.clientX-lastX,.4);lastX=e.clientX;svg.style.transform=`rotate(${clamp(vx*1.4,-16,16)}deg)`;}
});
function endDrag(e){
  ptrs.delete(e.pointerId);
  if(pinch){if(ptrs.size<2){pinch=null;LS.sc=SC;saveLS();setMood('happy',1200);say(SC>1.3?'Wah, aku jadi besar!':SC<.8?'Aku jadi mungil, nyaa!':'Ukuran pas!',2200)}dragging=false;return}
  if(!dragging)return;dragging=false;clearTimeout(holdT);root.classList.remove('drag');svg.style.transform='';vx=0;
  if(purring){purring=false;purr(false);setMood('happy',1400);return}
  if(moved){setPos(pos.x,pos.y,true);setMood('happy',1500);root.classList.remove('hop');void root.offsetWidth;root.classList.add('hop');say(pick(['Wiii, pindah tempat!','Di sini enak juga.','Aku ikut ke mana pun kamu belajar.']),2600)}
  else{toggle()}
}
root.addEventListener('pointerup',endDrag);root.addEventListener('pointercancel',endDrag);
root.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}});
document.addEventListener('pointermove',e=>{if(dragging)return;const cx=pos.x+W/2,cy=pos.y+H*.45;lookT.x=clamp((e.clientX-cx)/40,-7,7);lookT.y=clamp((e.clientY-cy)/40,-6,6);},{passive:true});
['pointerdown','keydown','scroll'].forEach(ev=>addEventListener(ev,()=>{lastAct=Date.now();if(mood==='sleep'||mood==='sleepy')act()},{passive:true,capture:true}));
const pick=a=>a[Math.floor(Math.random()*a.length)];
root.addEventListener('pointerenter',()=>{if(mood==='neutral')setMood('happy',900)});
root.addEventListener('wheel',e=>{e.preventDefault();setScale(SC*Math.exp(-e.deltaY*.0015),true);clearTimeout(window._ksz);window._ksz=setTimeout(()=>{setMood('happy',900);say(SC>1.3?'Wah, aku jadi besar!':SC<.8?'Aku jadi mungil, nyaa!':'Ukuran pas!',1800)},500)},{passive:false});
root.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='='){setScale(SC*1.15,true)}else if(e.key==='-'||e.key==='_'){setScale(SC/1.15,true)}else if(e.key==='0'){setScale(1,true)}});
root.addEventListener('dblclick',e=>{e.preventDefault();root.classList.remove('hop');void root.offsetWidth;root.classList.add('hop');setMood('cheer',1500);meow(1)});
// logo di header memicu kucing
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#brand');if(b){root.classList.remove('hop');void root.offsetWidth;root.classList.add('hop');setMood('wink',1400);meow(0);say('Hai, aku Kimi. Ketuk aku untuk bertanya!',3200)}});

/* ---------- panel & chat ---------- */
let busy=false,hist=[];
const msgs=$('#kmsgs'),inp=$('#kin'),send=$('#ksend');
function toggle(open){
  const o=open===undefined?!panel.classList.contains('open'):open;
  panel.classList.toggle('open',o);placePanel();hideBub();
  if(o){meow(1);setMood('happy',1200);if(!msgs.children.length)greet();setChips();setTimeout(()=>inp.focus({preventScroll:true}),60)}else{setMood('neutral');try{window._kt&&window._kt.stop()}catch(e){}}
}
$('#kx').onclick=()=>toggle(false);
function greet(){
  const ctx=ctxInfo();
  add('bot',`Hai Rasyiiq! Aku Kimi. ${ctx.hint} Tanya apa saja soal Kimia Dasar 1, atau pilih salah satu tombol di bawah ya.`);
}
function setChips(){
  const c=ctxInfo();const box=$('#kchips');box.innerHTML='';
  c.chips.forEach(t=>{const b=document.createElement('button');b.type='button';b.textContent=t[0];b.onclick=()=>ask(t[1]);box.appendChild(b)});
}
addEventListener('hashchange',()=>{setChips();proactive()});
function inline(el,s){
  const parts=s.split(/(\*\*[^*]+\*\*)/g);parts.forEach(p=>{if(/^\*\*[^*]+\*\*$/.test(p)){const b=document.createElement('b');b.textContent=p.slice(2,-2);el.appendChild(b)}else if(p){const c=p.split(/(`[^`]+`)/g);c.forEach(x=>{if(/^`[^`]+`$/.test(x)){const k=document.createElement('code');k.textContent=x.slice(1,-1);el.appendChild(k)}else if(x)el.appendChild(document.createTextNode(x))})}});
}
function renderMD(el,text){
  el.textContent='';const lines=String(text).replace(/\r/g,'').split('\n');let ul=null,code=null,pre=null,p=null;
  lines.forEach(L=>{
    if(L.trim().startsWith('```')){if(code===null){code=[];ul=null;p=null}else{pre=document.createElement('pre');pre.textContent=code.join('\n');el.appendChild(pre);code=null}return}
    if(code!==null){code.push(L);return}
    const m=L.match(/^\s*[-*•]\s+(.*)$/)||L.match(/^\s*\d+[.)]\s+(.*)$/);
    if(m){if(!ul){ul=document.createElement('ul');el.appendChild(ul)}const li=document.createElement('li');inline(li,m[1]);ul.appendChild(li);p=null;return}
    ul=null;if(!L.trim()){p=null;return}
    const h=L.match(/^#{1,4}\s+(.*)$/);
    if(h){const b=document.createElement('p');const s=document.createElement('b');s.textContent=h[1];b.appendChild(s);el.appendChild(b);p=null;return}
    p=document.createElement('p');inline(p,L);el.appendChild(p);
  });
  if(code!==null&&code.length){pre=document.createElement('pre');pre.textContent=code.join('\n');el.appendChild(pre)}
}
function add(who,text){const d=document.createElement('div');d.className='km '+who;if(who==='me')d.textContent=text;else renderMD(d,text);msgs.appendChild(d);msgs.scrollTop=msgs.scrollHeight;return d}
$('#kclr').onclick=()=>{hist=[];msgs.innerHTML='';greet();setMood('neutral')};
const sOn=()=>$('#ksnd').classList.toggle('on',!(SF()&&SF().muted()));sOn();$('#ksnd').onclick=()=>{const x=SF();if(!x)return;x.setMute(!x.muted());sOn();if(!x.muted())x.meow('meow')};
$('#kread').classList.toggle('on',!!LS.read);$('#kread').onclick=()=>{LS.read=!LS.read;saveLS();$('#kread').classList.toggle('on',!!LS.read);if(!LS.read)try{window._kt&&window._kt.stop()}catch(e){}};
$('#kform').addEventListener('submit',e=>{e.preventDefault();const v=inp.value.trim();if(!v||busy)return;inp.value='';ask(v)});
function strip(h){return String(h).replace(/<[^>]+>/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&amp;/g,'&').replace(/\s+/g,' ').trim()}

/* ---------- konteks halaman ---------- */
let lastUq=null;
document.addEventListener('click',e=>{const u=e.target.closest&&e.target.closest('.uq');if(u)lastUq=u},true);
document.addEventListener('focusin',e=>{const u=e.target.closest&&e.target.closest('.uq');if(u)lastUq=u},true);
function route(){return(location.hash||'#home').slice(1)||'home'}
function ctxInfo(){
  const h=route(),T=window.TOPICS||[];
  if(h.startsWith('bab-')){const t=T.find(x=>x.no===+h.slice(4));if(t)return{hint:`Kamu sedang di topik ${t.no}: ${t.title}.`,chips:[['Jelaskan topik ini','Jelaskan inti topik ini secara runtut dan mudah dipahami, lengkap dengan contoh singkat.'],['Soal latihan','Beri aku satu soal latihan UAS tentang topik ini (jangan beri jawabannya dulu), lalu tunggu jawabanku.'],['Rumus penting','Rangkum rumus dan konsep yang paling sering keluar di UAS untuk topik ini.'],['Kesalahan umum','Apa kesalahan yang paling sering dilakukan mahasiswa pada topik ini?'],['Semangati aku','Aku capek belajar. Semangati aku sebentar.']],text:topicText(t)}}
  if(h.startsWith('arsip-')){const e=(window.UAS||[]).find(x=>x.id===h.slice(6));return{hint:`Kamu sedang mengerjakan arsip ${e?e.t:'UAS'}.`,chips:[['Petunjuk soal ini','Beri petunjuk bertahap untuk bagian soal yang sedang kukerjakan, tanpa langsung memberi jawaban akhir.'],['Bahas lengkap','Bahas bagian soal ini lengkap: Diketahui, Ditanya, Dijawab, dan ilustrasi sederhana bila perlu.'],['Cek jawabanku','Periksa jawabanku untuk bagian ini dan beri tahu di mana kekeliruannya.'],['Konsep apa ini?','Konsep apa yang diuji soal ini dan bagian mana di materi yang harus kubaca?'],['Semangati aku','Aku capek belajar. Semangati aku sebentar.']],text:examText(e)}}
  if(h==='arsip')return{hint:'Kamu di Arsip Soal UAS 2010–2025.',chips:[['Mulai dari mana?','Aku mau latihan arsip UAS. Tahun dan topik mana yang sebaiknya kukerjakan dulu untuk UAS topik 7–12?'],['Strategi UAS','Beri strategi mengerjakan UAS Kimia Dasar 1 yang efektif.'],['Semangati aku','Aku capek belajar. Semangati aku sebentar.']],text:'Halaman daftar arsip soal UAS 2010–2025 (14 paket).'};
  return{hint:'Mau belajar topik apa hari ini?',chips:[['Rencana belajar','Buat rencana belajar singkat untuk UAS (topik 7–12) yang realistis dalam beberapa hari.'],['Topik tersulit?','Topik mana di UAS (7–12) yang biasanya paling sulit, dan bagaimana cara belajarnya?'],['Tips UAS','Beri tips menghadapi UAS Kimia Dasar 1 ITB.'],['Semangati aku','Aku capek belajar. Semangati aku sebentar.']],text:'Beranda situs belajar. Topik 1–12: '+T.map(t=>t.no+' '+t.title).join('; ')}
}
function topicText(t){
  let s=`Topik ${t.no}: ${t.title}. Tujuan: ${(t.goals||[]).join('; ')}. `;
  s+=(t.sections||[]).map(x=>x.h+': '+strip(x.html)).join(' | ');
  return s.slice(0,9000);
}
function examText(e){
  if(!e)return'';
  let soal=null,part=null;
  if(lastUq&&document.contains(lastUq)){const sn=lastUq.dataset.s,k=lastUq.dataset.k;(e.soal||[]).forEach(s=>{if(String(s.n)===sn){soal=s;(s.parts||[]).forEach(p=>{if(p.k===k)part=p})}})}
  if(!soal){const d=document.querySelector('details.usoal[open]');if(d){const n=(d.querySelector('summary b')||{}).textContent||'';const m=n.match(/\d+(\.\d+)?/);if(m)soal=(e.soal||[]).find(s=>String(s.n)===m[0])}}
  if(!soal)soal=(e.soal||[])[0];
  let s=`Paket: ${e.t}. Soal ${soal.n} (${soal.pts} poin): ${soal.ttl}. ${strip(soal.intro||'')} `;
  s+=(soal.parts||[]).map(p=>`[${p.k}] ${strip(p.q)} (kunci: ${strip(p.a)}; pembahasan: ${strip(p.s)})`).join(' ');
  if(part){const val=lastUq?((lastUq.querySelector('.ain')||{}).value||((lastUq.querySelector('input:checked')||{}).nextSibling||{}).textContent||''):'';s+=` || Pengguna sedang mengerjakan bagian (${part.k}). Isi jawaban yang diketik: "${String(val).slice(0,200)}".`}
  return s.slice(0,9000);
}

/* ---------- pencarian lokal (cadangan jika AI tak tersedia) ---------- */
function localAnswer(qs){
  const T=window.TOPICS||[];const words=qs.toLowerCase().split(/[^a-z0-9₀-₉⁰-⁹α-ωσπ]+/).filter(w=>w.length>2);
  if(!words.length)return'Coba tulis kata kunci, misalnya "VSEPR", "hibridisasi", atau "Clausius".';
  const hits=[];
  T.forEach(t=>{(t.sections||[]).forEach(s=>{const tx=(s.h+' '+strip(s.html)).toLowerCase();const sc=words.reduce((a,w)=>a+(tx.includes(w)?1:0),0);if(sc)hits.push({sc,t,s,tx})});(t.cards||[]).forEach(c=>{const tx=(c[0]+' '+c[1]).toLowerCase();const sc=words.reduce((a,w)=>a+(tx.includes(w)?1:0),0);if(sc)hits.push({sc,t,card:c,tx})})});
  hits.sort((a,b)=>b.sc-a.sc);const top=hits.slice(0,4);
  if(!top.length)return'Aku belum menemukan itu di materi. Coba kata kunci lain ya.';
  return 'Ini yang kutemukan di materi:\n'+top.map(h=>h.card?`- **${h.card[0]}** ${h.card[1]} (Topik ${h.t.no})`:`- Topik ${h.t.no}, bagian "${h.s.h}"`).join('\n')+'\n\n(Fitur tanya-jawab AI belum aktif di tampilan ini, jadi aku mencarikan dari materi.)';
}

/* ---------- panggilan Claude ---------- */
const SYS=`Kamu adalah Kimi, kucing putih berbercak abu-abu yang menjadi asisten belajar Kimia Dasar 1 (KI1101, ITB) untuk mahasiswa bernama Rasyiiq. Persiapan UAS mencakup topik 7–12 (Struktur Atom, Ikatan Kimia, Struktur Molekul/VSEPR, Teori Ikatan: VB/hibridisasi/MO, Gaya Antarmolekul & Cairan, Padatan).
Aturan:
- Jawab dalam Bahasa Indonesia yang ramah dan jelas, sedikit lucu ala kucing tetapi tidak berlebihan (paling banyak satu kata seperti "nyaa" per jawaban, boleh tanpa).
- Gunakan Unicode untuk rumus (H₂O, x², Δ, σ, π, →); jangan pakai LaTeX.
- Untuk soal hitungan: tulis lengkap "Diketahui", "Ditanya", "Dijawab" langkah demi langkah dengan satuan, dan beri ilustrasi/diagram sederhana dalam blok kode ASCII bila membantu (mis. bentuk molekul, diagram energi, sel satuan).
- Jika pengguna sedang mencoba mengerjakan soal latihan dan belum meminta jawaban, beri petunjuk bertahap dulu; beri jawaban lengkap bila diminta atau setelah ia mencoba.
- Jika pengguna menjawab, periksa dengan teliti dan jelaskan letak kekeliruan dengan baik.
- Gunakan konteks halaman yang diberikan bila relevan, tetapi jangan mengarang fakta/angka. Bila tidak yakin, katakan jujur.
- Singkat dan padat (sekitar 250 kata) kecuali diminta rinci. Gunakan format: kalimat pendek, daftar berpoin, **tebal** seperlunya.
- Jawaban HARUS diawali tepat satu penanda suasana hati di baris pertama: [mood:happy], [mood:think], [mood:love], [mood:surprised], [mood:sad], [mood:wink], atau [mood:cheer], lalu isi jawaban.
- Jika pengguna sedih/lelah, beri semangat yang tulus dan hangat, sarankan istirahat singkat.`;
let sampleP=null;
function getSample(){if(!sampleP){sampleP=(window.claude&&window.claude.use?window.claude.use('sample'):Promise.resolve(null)).catch(()=>null)}return sampleP}
function getTTS(){return(window.claude&&window.claude.use?window.claude.use('tts'):Promise.resolve(null)).catch(()=>null)}
async function ask(text){
  if(busy)return;busy=true;send.disabled=true;
  SF()&&SF().meow('mrrp');add('me',text);const wait=add('bot','Kimi sedang berpikir…');wait.classList.add('wait');
  setMood('think');
  const c=ctxInfo();
  let answer='';
  try{
    const sample=await getSample();
    if(!sample){await new Promise(r=>setTimeout(r,500));answer='[mood:happy]\n'+localAnswer(text)}
    else{
      const h=hist.slice(-8).map(m=>(m.r==='u'?'Pengguna: ':'Kimi: ')+m.t).join('\n');
      const input=SYS+'\n\n=== KONTEKS HALAMAN YANG SEDANG DIBUKA ===\n'+c.text+'\n\n=== PERCAKAPAN SEBELUMNYA ===\n'+(h||'(belum ada)')+'\n\n=== PESAN BARU DARI PENGGUNA ===\n'+text;
      let started=false;
      const r=await sample(input,{cache:false,modelTier:'default',onText:({text:t})=>{
        answer=t;const m=t.match(/^\s*\[mood:(\w+)\]\s*/i);const body=t.replace(/^\s*\[mood:\w*\]?\s*/i,'');
        if(!started&&body.trim()){started=true;wait.classList.remove('wait');if(m)setMood(norm(m[1]));else setMood('talk');talking=true;SF()&&SF().talkStart()}
        if(started){renderMD(wait,body);msgs.scrollTop=msgs.scrollHeight}
      }});
      answer=r.text||answer;
    }
  }catch(err){
    answer='[mood:sad]\n'+(err&&err.code==='not_granted'?'Izin tanya-jawab AI belum diberikan, jadi aku cari dari materi saja.\n\n'+localAnswer(text):err&&err.code==='rate_limited'?'Aku kelelahan karena terlalu banyak pertanyaan. Tunggu sebentar lalu coba lagi ya.':'Maaf, aku gagal menjawab kali ini. Coba lagi sebentar lagi ya.\n\n'+localAnswer(text));
  }
  const mm=answer.match(/^\s*\[mood:(\w+)\]\s*/i);const body=answer.replace(/^\s*\[mood:\w*\]?\s*/i,'').trim();
  wait.classList.remove('wait');renderMD(wait,body||'…');msgs.scrollTop=msgs.scrollHeight;
  hist.push({r:'u',t:text},{r:'k',t:body.slice(0,900)});
  talking=false;SF()&&SF().talkStop();busy=false;send.disabled=false;
  const mo=mm?norm(mm[1]):'happy';setMood(mo,2600);if(mo==='happy'||mo==='cheer'||mo==='love'){root.classList.remove('hop');void root.offsetWidth;root.classList.add('hop')}
  meow(1);
  if(LS.read){const t=await getTTS();if(t){window._kt=t;try{talking=true;SF()&&SF().talkStart();await t.speak(body.replace(/[*`#]/g,'').slice(0,1800),{voice:'airy',language:'id'})}catch(e){}talking=false;SF()&&SF().talkStop()}}
}
function norm(m){m=String(m).toLowerCase();return({think:'think',thinking:'think',happy:'happy',love:'love',surprised:'surprised',sad:'sad',wink:'wink',cheer:'cheer'})[m]||'happy'}

/* ---------- reaksi terhadap aktivitas belajar ---------- */
const seen={};
function proactive(){
  const h=route();if(seen[h]||panel.classList.contains('open'))return;seen[h]=1;
  setTimeout(()=>{if(panel.classList.contains('open')||dragging)return;
    let m='';
    if(h.startsWith('bab-')){const n=+h.slice(4);m=({9:'Bentuk molekul? Ayo kita bahas VSEPR bareng!',10:'Hibridisasi dan MO bisa bikin pusing. Tanya aku ya.',7:'Struktur atom itu fondasi. Semangat!',8:'Lewis dan Born–Haber, kita bisa!',11:'Gaya antarmolekul keluar terus di UAS.',12:'Sel satuan: hitung pelan-pelan, pasti bisa.'})[n]||'Mau kubantu menjelaskan topik ini?'}
    else if(h.startsWith('arsip-'))m='Coba dulu soalnya, aku siap kasih petunjuk kalau macet.';
    else if(h==='arsip')m='Latihan arsip UAS adalah cara terbaik. Mulai yang terbaru!';
    if(m){setMood('wink',1200);say(m,4800)}
  },1600);
}
const mo=new MutationObserver(muts=>{
  for(const m of muts)for(const n of m.addedNodes){
    if(n.nodeType!==1)continue;
    if(n.classList&&(n.classList.contains('fbok')||(n.querySelector&&n.querySelector('.fbok')))){setMood('cheer',1500);root.classList.remove('hop');void root.offsetWidth;root.classList.add('hop');meow(1);say(pick(['Benar! Hebat!','Mantap, Rasyiiq!','Tepat sekali, nyaa!']),2400);return}
    if(n.classList&&(n.classList.contains('fbno')||(n.querySelector&&n.querySelector('.fbno')))){setMood('sad',1600);root.classList.remove('shake');void root.offsetWidth;root.classList.add('shake');say(pick(['Hampir! Coba lagi.','Tenang, cek pembahasannya.','Belum pas, ayo coba sekali lagi.']),2600);return}
  }
});
const appEl=document.getElementById('app');if(appEl)mo.observe(appEl,{childList:true,subtree:true});
window.addEventListener('load',()=>{proactive();setTimeout(()=>{if(!seen._hi){seen._hi=1;say('Hai! Ketuk aku untuk bertanya, atau seret aku ke mana saja.',4500)}},900)});
window.KIMI={toggle,setMood,say,meow};
})();
