/* Seni karakter kucing (dari foto) — dipakai Kimi, hero, logo, kuis, video */
(function(){
'use strict';
const NS='http://www.w3.org/2000/svg';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
/* ---------- SVG kucing ---------- */
function rnd(seed){let s=seed;return()=>{s=(s*16807)%2147483647;return(s-1)/2147483646}}
function furStrokes(){
  const r=rnd(7),out=[];
  for(let i=0;i<170;i++){
    const a=r()*Math.PI*2,d=22+r()*42,x=100+Math.cos(a)*d*1.12,y=102+Math.sin(a)*d*.95;
    const l=5+r()*8,ex=x+Math.cos(a)*l*1.1,ey=y+Math.sin(a)*l;
    const cx=(x+ex)/2+Math.cos(a+1.57)*1.5,cy=(y+ey)/2+Math.sin(a+1.57)*1.5;
    out.push(`<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}"/>`);
  }
  return out.join('');
}
function eye(id,cx){
  const P=`M${cx-17} 99C${cx-17} 88 ${cx-8} 83 ${cx} 83C${cx+8} 83 ${cx+17} 88 ${cx+17} 99C${cx+17} 110 ${cx+8} 115 ${cx} 115C${cx-8} 115 ${cx-17} 110 ${cx-17} 99Z`;
  return `<g id="e${id}">
  <clipPath id="ec${id}"><path d="${P}"/></clipPath>
  <g clip-path="url(#ec${id})">
    <rect x="${cx-20}" y="80" width="40" height="38" fill="#e9e6d6"/>
    <ellipse class="iris" cx="${cx}" cy="99" rx="15.5" ry="15.5" fill="url(#iris)"/>
    <ellipse class="pup" cx="${cx}" cy="99" rx="10" ry="13.5" fill="#15141a"/>
    <circle class="hl1" cx="${cx-5}" cy="94" r="4.8" fill="#fff" opacity=".95"/>
    <circle class="hl2" cx="${cx+5}" cy="104" r="2.3" fill="#fff" opacity=".85"/>
    <g class="lid"><rect x="${cx-22}" y="70" width="44" height="46" fill="#8b8892" class="lidr"/><path class="lidl" d="M${cx-22} 99Q${cx} 99 ${cx+22} 99" stroke="#3c3942" stroke-width="2" fill="none" stroke-linecap="round"/></g>
  </g>
  <path d="${P}" fill="none" stroke="#2d2a33" stroke-width="2.2" opacity=".9"/>
  </g>
  <path id="cl${id}" d="M${cx-14} 98Q${cx} 108 ${cx+14} 98" stroke="#2d2a33" stroke-width="3.4" fill="none" stroke-linecap="round" opacity="0"/>
  <path class="arch" id="ar${id}" d="M${cx-14} 101Q${cx} 84 ${cx+14} 101" stroke="#2d2a33" stroke-width="4" fill="none" stroke-linecap="round" opacity="0"/>
  <path class="heart" id="ht${id}" d="M${cx} 108C${cx-16} 98 ${cx-14} 86 ${cx-6} 86C${cx-2} 86 ${cx} 89 ${cx} 91C${cx} 89 ${cx+2} 86 ${cx+6} 86C${cx+14} 86 ${cx+16} 98 ${cx} 108Z" fill="#ff6fa5" stroke="#e0558f" stroke-width="1.5" opacity="0" style="transform-box:fill-box;transform-origin:50% 60%"/>`;
}
function catSVG(){
  const head='M22 106C18 66 56 42 100 42C144 42 182 66 178 106C176 128 188 140 176 150C166 164 136 168 100 168C64 168 34 164 24 150C12 140 24 128 22 106Z';
  return `<svg viewBox="0 0 200 224" xmlns="${NS}" aria-label="Kimi si kucing">
<defs>
<radialGradient id="fh" cx="50%" cy="35%" r="70%"><stop offset="0" stop-color="#a09ea8"/><stop offset=".65" stop-color="#85828d"/><stop offset="1" stop-color="#6a6772"/></radialGradient>
<radialGradient id="wh" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#ffffff"/><stop offset=".7" stop-color="#f4f2f2"/><stop offset="1" stop-color="#dcd9de"/></radialGradient>
<radialGradient id="fb" cx="50%" cy="30%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d9d6dc"/></radialGradient>
<radialGradient id="iris" cx="50%" cy="38%" r="70%"><stop offset="0" stop-color="#d8c868"/><stop offset=".55" stop-color="#a38f38"/><stop offset="1" stop-color="#5a4f22"/></radialGradient>
<linearGradient id="earin" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f3d6d6"/><stop offset="1" stop-color="#fff0f0"/></linearGradient>
<linearGradient id="tailg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#9a97a1"/><stop offset=".6" stop-color="#7f7c87"/><stop offset="1" stop-color="#f1eff1"/></linearGradient>
<filter id="soft"><feGaussianBlur stdDeviation="2.4"/></filter>
<filter id="fuzz" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="3.6"/></filter>
<clipPath id="headc"><path d="${head}"/></clipPath>
</defs>
<ellipse cx="100" cy="216" rx="64" ry="7" fill="#6e6a80" opacity=".24"/>
<g class="tail"><g transform="translate(100 216) scale(.86) translate(-100 -216)"><path d="M146 205C192 208 200 168 186 138C181 127 172 126 168 133" fill="none" stroke="#6a6772" stroke-width="24" stroke-linecap="round"/><path d="M146 205C192 208 200 168 186 138C181 127 172 126 168 133" fill="none" stroke="url(#tailg)" stroke-width="21" stroke-linecap="round" filter="url(#fuzz)"/></g></g>
<g class="breath"><g transform="translate(100 216) scale(.84) translate(-100 -216)">
<path d="M40 160C24 192 34 214 100 216C166 214 176 192 160 160C142 172 58 172 40 160Z" fill="#8a8792" stroke="#6a6772" stroke-width="1.2" filter="url(#fuzz)"/>
<path d="M66 166C78 172 122 172 134 166C142 188 136 212 100 214C64 212 58 188 66 166Z" fill="url(#fb)" filter="url(#fuzz)"/>
<ellipse cx="76" cy="210" rx="20" ry="9" fill="#fbfafa" stroke="#cfccd2" stroke-width="1.2"/><ellipse cx="124" cy="210" rx="20" ry="9" fill="#fbfafa" stroke="#cfccd2" stroke-width="1.2"/>
<path d="M68 210V204M76 211V204M84 210V204M116 210V204M124 211V204M132 210V204" stroke="#cfccd2" stroke-width="1.2" stroke-linecap="round"/></g>
<path d="M64 165Q100 184 136 165" fill="none" stroke="#ff8fb8" stroke-width="7" stroke-linecap="round"/><path d="M66 164Q100 181 134 164" fill="none" stroke="#ffc2da" stroke-width="2" stroke-linecap="round" opacity=".8"/><circle cx="100" cy="179" r="7" fill="#ffd45a" stroke="#d9a21c" stroke-width="1.6"/><path d="M93 179H107" stroke="#d9a21c" stroke-width="1.4"/><circle cx="100" cy="182" r="1.6" fill="#a8741a"/><ellipse cx="97.5" cy="176" rx="2.2" ry="1.3" fill="#fff" opacity=".8"/>
</g>
<g class="headg" id="headg" style="transform-origin:100px 150px">
 <g class="ear" id="earL"><path d="M34 84C24 48 32 18 46 4C72 14 92 32 100 46Z" fill="#85828d" stroke="#5e5b66" stroke-width="1.4" filter="url(#fuzz)"/><path d="M44 74C38 48 44 26 52 16C66 24 78 36 84 48Z" fill="url(#earin)"/><path d="M46 20L50 4M52 24L60 8M40 34L38 18" stroke="#c9c6ce" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></g>
 <g class="ear" id="earR"><path d="M166 84C176 48 168 18 154 4C128 14 108 32 100 46Z" fill="#85828d" stroke="#5e5b66" stroke-width="1.4" filter="url(#fuzz)"/><path d="M156 74C162 48 156 26 148 16C134 24 122 36 116 48Z" fill="url(#earin)"/><path d="M154 20L150 4M148 24L140 8M160 34L162 18" stroke="#c9c6ce" stroke-width="1.4" stroke-linecap="round" opacity=".8"/></g>
 <path d="${head}" fill="url(#fh)" stroke="#5e5b66" stroke-width="1.4" filter="url(#fuzz)"/>
 <path d="M100 45C95 30 108 24 114 33C117 38 112 41 109 38" stroke="#4d4a56" stroke-width="2.6" fill="none" stroke-linecap="round"/>
 <g clip-path="url(#headc)">
  <path d="M88 40C96 36 104 36 112 40C114 62 108 82 112 96C124 104 140 112 142 130C142 152 120 166 100 166C80 166 58 152 58 130C60 112 76 104 88 96C92 82 86 62 88 40Z" fill="url(#wh)" filter="url(#fuzz)"/>
  <ellipse cx="72" cy="126" rx="15" ry="11" fill="#5d5a66" opacity=".75" filter="url(#soft)"/><ellipse cx="128" cy="126" rx="15" ry="11" fill="#5d5a66" opacity=".75" filter="url(#soft)"/>
  <path d="M40 124C54 118 66 126 70 140" stroke="#4d4a56" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/><path d="M160 124C146 118 134 126 130 140" stroke="#4d4a56" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
  <g fill="none" stroke="#d2d0d8" stroke-width=".9" stroke-linecap="round" opacity=".45">${furStrokes()}</g>
  <ellipse cx="100" cy="156" rx="30" ry="12" fill="#fff" opacity=".9" filter="url(#soft)"/>
  <ellipse cx="60" cy="128" rx="14" ry="8" fill="#ff9ec7" opacity="0" id="blL" filter="url(#soft)"/><ellipse cx="140" cy="128" rx="14" ry="8" fill="#ff9ec7" opacity="0" id="blR" filter="url(#soft)"/>
 </g>
 <path d="M24 134L10 140L24 146ZM176 134L190 140L176 146ZM26 148L14 158L30 156ZM174 148L186 158L170 156Z" fill="#85828d" stroke="#5e5b66" stroke-width="1" stroke-linejoin="round"/>
 <g transform="translate(69 105) scale(1.24) translate(-72 -99)">${eye('L',72)}</g><g transform="translate(131 105) scale(1.24) translate(-128 -99)">${eye('R',128)}</g>
 <g transform="translate(100 123) scale(.8) translate(-100 -120)"><path d="M90 114C90 109 110 109 110 114C110 121 100 127 100 127C100 127 90 121 90 114Z" fill="#8b5a62" stroke="#5e373e" stroke-width="1"/><ellipse cx="96" cy="113" rx="3.2" ry="1.4" fill="#e7b9bf" opacity=".75"/></g>
 <g transform="translate(100 130) scale(.9) translate(-100 -128)"><path id="mouth" d="M100 126V131M100 131C95 137 88 136 85 131M100 131C105 137 112 136 115 131" stroke="#4a3b42" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
 <g id="mopen" opacity="0"><path d="M92 131C92 144 108 144 108 131Z" fill="#6e2f40"/><path d="M96 139C98 135 102 135 104 139C102 143 98 143 96 139Z" fill="#ff8fb0"/></g></g>
 <g class="whisk wl" stroke="#f4f2f4" stroke-width="1.5" fill="none" stroke-linecap="round" style="filter:drop-shadow(0 0 .6px #5e5b66)"><path d="M62 124C44 118 28 114 10 116"/><path d="M62 128C44 128 26 130 8 136"/><path d="M64 132C48 138 34 146 20 154"/></g>
 <g class="whisk wr" stroke="#f4f2f4" stroke-width="1.5" fill="none" stroke-linecap="round" style="filter:drop-shadow(0 0 .6px #5e5b66)"><path d="M138 124C156 118 172 114 190 116"/><path d="M138 128C156 128 174 130 192 136"/><path d="M136 132C152 138 166 146 180 154"/></g>
 <g class="think"><circle cx="168" cy="30" r="3" fill="#9ea9bd"/><circle cx="178" cy="20" r="4.5" fill="#9ea9bd"/><circle cx="190" cy="6" r="7" fill="#9ea9bd"/></g>
</g>
<text class="zzz" x="150" y="30">z</text><text class="zzz" x="162" y="16" style="font-size:20px">Z</text>
</svg>`;
}

const MOUTHS={smile:'M100 126V131M100 131C95 137 88 136 85 131M100 131C105 137 112 136 115 131',flat:'M100 126V132M100 132C95 133 90 133 87 132M100 132C105 133 110 133 113 132',sad:'M100 126V131M100 131C95 127 88 128 85 134M100 131C105 127 112 128 115 134',o:'M100 126V130M100 130C97 131 97 135 100 136C103 135 103 131 100 130',grin:'M100 126V130M100 130C92 140 84 136 82 129M100 130C108 140 116 136 118 129'};
const PRE={
 neutral:{lid:0,pup:10,lx:0,ly:0,mouth:'smile',open:0,arch:0,heart:0,blush:.5,earL:0,earR:0,tilt:0},
 happy:{lid:0,pup:10.5,lx:0,ly:0,mouth:'grin',open:0,arch:1,heart:0,blush:.75,earL:-4,earR:4,tilt:-2},
 cheer:{lid:0,pup:11,lx:0,ly:0,mouth:'grin',open:1,arch:1,heart:0,blush:.9,earL:-8,earR:8,tilt:0},
 love:{lid:0,pup:10,lx:0,ly:0,mouth:'smile',open:0,arch:0,heart:1,blush:1,earL:-6,earR:6,tilt:3},
 think:{lid:.12,pup:9,lx:5,ly:-6,mouth:'flat',open:0,arch:0,heart:0,blush:.1,earL:-8,earR:6,tilt:5},
 surprised:{lid:0,pup:12.5,lx:0,ly:0,mouth:'o',open:0,arch:0,heart:0,blush:0,earL:-12,earR:12,tilt:0},
 sleepy:{lid:.62,pup:8,lx:0,ly:3,mouth:'flat',open:0,arch:0,heart:0,blush:.2,earL:10,earR:-10,tilt:6},
 sleep:{lid:1,pup:7,lx:0,ly:3,mouth:'flat',open:0,arch:0,heart:0,blush:.25,earL:14,earR:-14,tilt:8},
 sad:{lid:.28,pup:11.5,lx:0,ly:4,mouth:'sad',open:0,arch:0,heart:0,blush:0,earL:16,earR:-16,tilt:-4},
 wink:{lid:0,lidL:1,pup:10,lx:0,ly:0,mouth:'grin',open:0,arch:0,heart:0,blush:.6,earL:0,earR:5,tilt:-4},
 talk:{lid:0,pup:10.5,lx:0,ly:0,mouth:'smile',open:0,arch:0,heart:0,blush:.3,earL:0,earR:0,tilt:0}
};

function uniq(svg,pfx){return svg.replace(/id="([^"]+)"/g,'id="'+pfx+'$1"').replace(/url\(#([^)]+)\)/g,'url(#'+pfx+'$1)')}
function pose(svg,mood,pfx){
  const p=PRE[mood]||PRE.neutral,g=id=>svg.querySelector('#'+pfx+id);
  [['L',72],['R',128]].forEach(([id,cx])=>{
    const r=g('e'+id);if(!r)return;const lid=(id==='L'&&p.lidL!=null)?p.lidL:p.lid,h=Math.min(1,lid)*46;
    const lr=r.querySelector('.lidr'),ll=r.querySelector('.lidl');lr.setAttribute('height',h);ll.setAttribute('d','M'+(cx-22)+' '+(70+h)+'Q'+cx+' '+(70+h+(lid>.05?2.5*lid:0))+' '+(cx+22)+' '+(70+h));ll.style.opacity=lid>.04?1:0;
    const px=cx+p.lx,py=99+p.ly,pup=r.querySelector('.pup'),iris=r.querySelector('.iris');
    pup.setAttribute('cx',px);pup.setAttribute('cy',py);pup.setAttribute('rx',p.pup);iris.setAttribute('cx',cx+p.lx*.8);iris.setAttribute('cy',99+p.ly*.8);
    r.querySelector('.hl1').setAttribute('cx',px-5);r.querySelector('.hl1').setAttribute('cy',py-5);r.querySelector('.hl2').setAttribute('cx',px+5);r.querySelector('.hl2').setAttribute('cy',py+5);
    const closed=lid>.9;r.style.opacity=closed?0:1-Math.min(1,p.arch+p.heart);
    g('cl'+id).style.opacity=closed&&p.arch<.5&&p.heart<.5?1:0;g('ar'+id).style.opacity=p.arch;g('ht'+id).style.opacity=p.heart;
  });
  g('mouth').setAttribute('d',MOUTHS[p.mouth]||MOUTHS.smile);g('mopen').setAttribute('opacity',p.open);g('mouth').style.opacity=p.open>.6?0:1;
  g('blL').setAttribute('opacity',p.blush);g('blR').setAttribute('opacity',p.blush);
  g('earL').style.transform='rotate('+p.earL+'deg)';g('earR').style.transform='rotate('+p.earR+'deg)';g('headg').style.transform='rotate('+p.tilt+'deg)';
}
let N=0;
const MAP={wow:'surprised',happy:'happy',sad:'sad',neutral:'neutral'};
function stat(mood,cls,size){
  const pfx='s'+(++N)+'_';mood=MAP[mood]||mood||'happy';
  let h=uniq(catSVG(),pfx).replace('<svg ','<svg data-cat="'+mood+'" data-pfx="'+pfx+'" class="'+(cls||'')+'" ').replace(/aria-label="[^"]*"/,'aria-hidden="true"');
  if(size)h=h.replace('<svg ','<svg width="'+size+'" height="'+(size*224/200)+'" ');
  return h;
}
function hydrate(root){
  (root.matches&&root.matches('svg[data-cat]')?[root]:[]).concat([].slice.call(root.querySelectorAll?root.querySelectorAll('svg[data-cat]'):[])).forEach(s=>{if(s.__posed)return;s.__posed=1;try{pose(s,s.getAttribute('data-cat'),s.getAttribute('data-pfx'))}catch(e){}});
}
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)hydrate(n)}))).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',()=>hydrate(document));
const sty=document.createElement('style');sty.textContent='svg[data-cat] .zzz,svg[data-cat] .think{display:none}svg[data-cat] .ear{transform-box:fill-box;transform-origin:50% 100%}svg[data-cat] .tail{transform-box:fill-box;transform-origin:10% 90%;animation:ktA 3.2s ease-in-out infinite}@keyframes ktA{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(12deg)}}';document.head.appendChild(sty);
window.CATART={raw:catSVG,stat,pose,hydrate,PRE,MOUTHS};
})();
