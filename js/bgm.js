/* Musik latar (jazz perpustakaan) — pemutar kecil, bisa dimatikan, volume menyesuaikan saat Kimi bicara */
(function(){
'use strict';
const TRACKS=['audio/bgm1.mp3','audio/bgm2.mp3'];
let S={on:true,vol:.28};try{Object.assign(S,JSON.parse(localStorage.getItem('rkq3bgm')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('rkq3bgm',JSON.stringify(S))}catch(e){}};
const a=new Audio();a.preload='none';a.volume=S.vol;let idx=Math.floor(Math.random()*TRACKS.length),started=false,duck=1;
function vol(){a.volume=Math.max(0,Math.min(1,S.vol*duck))}
function load(){a.src=TRACKS[idx%TRACKS.length]}
a.addEventListener('ended',()=>{idx++;load();a.play().catch(()=>{})});
a.addEventListener('error',()=>{if(!started)return;idx++;if(idx<TRACKS.length*3){load();a.play().catch(()=>{})}});
function play(){if(!S.on)return;if(!a.src)load();vol();const p=a.play();if(p&&p.catch)p.catch(()=>{});started=true;paint()}
function pause(){a.pause();paint()}
const st=document.createElement('style');st.textContent='#bgmw{position:fixed;left:66px;bottom:14px;z-index:8998;display:flex;align-items:center;gap:6px;height:44px;border-radius:22px;border:3px solid #ffd6e8;background:#fff;box-shadow:0 4px 0 rgba(159,176,200,.35);padding:0 4px 0 0;overflow:hidden;max-width:44px;transition:max-width .25s}#bgmw:hover,#bgmw:focus-within{max-width:170px}#bgmb{width:38px;height:38px;border:0;background:none;color:#e0558f;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;flex:none;border-radius:50%}#bgmw.off #bgmb{color:#9aa3b8}#bgmw.on #bgmb svg{animation:bgmb 1.4s ease-in-out infinite}@keyframes bgmb{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-2px) rotate(-8deg)}}#bgmr{width:90px;accent-color:#ff7fb1;margin:0 6px 0 0;flex:none}@media(prefers-reduced-motion:reduce){#bgmw.on #bgmb svg{animation:none}}';document.head.appendChild(st);
const w=document.createElement('div');w.id='bgmw';
w.innerHTML='<button id="bgmb" type="button"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M9 3v11.3A3.5 3.5 0 1 0 11 17.5V8.2l8-1.8v6A3.5 3.5 0 1 0 21 15.7V3z"/></svg></button><input id="bgmr" type="range" min="0" max="100" aria-label="Volume musik">';
const btn=w.querySelector('#bgmb'),rg=w.querySelector('#bgmr');rg.value=Math.round(S.vol*100);
function paint(){const playing=S.on&&!a.paused;w.className=playing?'on':(S.on?'':'off');if(!S.on)w.className='off';btn.title=S.on?'Matikan musik latar':'Nyalakan musik latar';btn.setAttribute('aria-label',btn.title)}
btn.onclick=()=>{S.on=!S.on;save();if(S.on)play();else pause();paint()};
rg.oninput=()=>{S.vol=rg.value/100;save();vol();if(S.on&&a.paused)play()};
function mount(){document.body.appendChild(w);paint()}
if(document.body)mount();else document.addEventListener('DOMContentLoaded',mount);
/* mulai setelah interaksi pertama (aturan browser) */
const first=()=>{document.removeEventListener('pointerdown',first,true);document.removeEventListener('keydown',first,true);if(S.on)play()};
document.addEventListener('pointerdown',first,true);document.addEventListener('keydown',first,true);
document.addEventListener('visibilitychange',()=>{if(document.hidden)a.pause();else if(S.on&&started)play()});
/* rendahkan volume saat Kimi bicara */
function patch(){const X=window.SFX;if(!X||X.__d)return;X.__d=1;const ts=X.talkStart,te=X.talkStop;X.talkStart=function(){duck=.35;vol();return ts.apply(this,arguments)};X.talkStop=function(){duck=1;vol();return te.apply(this,arguments)}}
patch();addEventListener('load',patch);
window.BGM={play,pause,toggle:()=>btn.click()};
})();
