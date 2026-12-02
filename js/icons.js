/* Hand-drawn icon set (no emoji). viewBox 48x48, soft pastel fills, ink outline */
(function(){
const K='#4d5578',P='#ff9ec7',P2='#ffd6e8',G='#b9c5d8',L='#c9b8ff',M='#a8e6cf',S='#ffd27f',B='#9fd8ff',W='#fff';
const st=`stroke="${K}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const I={
/* topics */
t1:`<rect x="6" y="8" width="8" height="8" rx="2" fill="${P}" ${st}/><rect x="34" y="8" width="8" height="8" rx="2" fill="${B}" ${st}/><rect x="6" y="20" width="8" height="8" rx="2" fill="${L}" ${st}/><rect x="16" y="20" width="8" height="8" rx="2" fill="${G}" ${st}/><rect x="26" y="20" width="8" height="8" rx="2" fill="${M}" ${st}/><rect x="36" y="20" width="6" height="8" rx="2" fill="${S}" ${st}/><rect x="6" y="32" width="8" height="8" rx="2" fill="${P2}" ${st}/><rect x="16" y="32" width="8" height="8" rx="2" fill="${G}" ${st}/><rect x="26" y="32" width="8" height="8" rx="2" fill="${M}" ${st}/>`,
t2:`<path d="M12 40 L18 14 H30 L36 40Z" fill="${L}" ${st}/><path d="M16 14 L18 8 H30 L32 14" fill="${W}" ${st}/><path d="M15 30 H33" ${st}/><circle cx="24" cy="24" r="2.6" fill="${W}" ${st}/><circle cx="20" cy="35" r="2" fill="${P}" ${st}/><circle cx="28" cy="34" r="2" fill="${P}" ${st}/>`,
t3:`<path d="M12 12 H36 L33 38 Q32.5 42 28.5 42 H19.5 Q15.5 42 15 38Z" fill="${B}" ${st}/><path d="M13.4 22 H34.6" ${st}/><circle cx="21" cy="30" r="2.4" fill="${W}" ${st}/><circle cx="28" cy="34" r="2" fill="${W}" ${st}/><path d="M24 4 q3 4 0 6 q-3 -2 0 -6z" fill="${P}" ${st}/>`,
t4:`<path d="M10 18 H34 L28 11" fill="none" ${st}/><path d="M38 30 H14 L20 37" fill="none" ${st}/><circle cx="12" cy="30" r="5" fill="${P}" ${st}/><circle cx="36" cy="18" r="5" fill="${M}" ${st}/><path d="M10.5 30 h3M36 16.5v3M34.5 18h3" ${st}/>`,
t5:`<ellipse cx="24" cy="19" rx="14" ry="15" fill="${B}" ${st}/><path d="M24 34 L21 40 H27Z" fill="${P}" ${st}/><path d="M24 40 q-4 4 0 6" fill="none" ${st}/><path d="M16 12 q3 -4 8 -4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
t6:`<path d="M24 4 C26 14 38 18 38 30 C38 38 31 44 24 44 C17 44 10 38 10 30 C10 24 14 21 16 17 C17 22 20 23 21 22 C20 15 21 9 24 4Z" fill="${S}" ${st}/><path d="M24 44 C19 44 17 39 19 35 C21 31 24 30 25 26 C29 30 31 34 29 39 C28 42 26 44 24 44Z" fill="${P}" ${st}/>`,
t7:`<ellipse cx="24" cy="24" rx="20" ry="8" fill="none" ${st}/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(60 24 24)" fill="none" ${st}/><ellipse cx="24" cy="24" rx="20" ry="8" transform="rotate(120 24 24)" fill="none" ${st}/><circle cx="24" cy="24" r="5" fill="${P}" ${st}/><circle cx="43" cy="24" r="2.8" fill="${L}" ${st}/><circle cx="14.5" cy="7.5" r="2.8" fill="${M}" ${st}/>`,
t8:`<circle cx="14" cy="24" r="9" fill="${P}" ${st}/><circle cx="34" cy="24" r="9" fill="${B}" ${st}/><path d="M20 21 H28 M20 27 H28" ${st}/>`,
t9:`<path d="M24 8 L10 36 L24 30 Z" fill="${L}" ${st}/><path d="M24 8 L38 36 L24 30Z" fill="${P2}" ${st}/><path d="M10 36 L24 30 L38 36 L24 42Z" fill="${M}" ${st}/><circle cx="24" cy="8" r="4" fill="${S}" ${st}/>`,
t10:`<ellipse cx="24" cy="13" rx="8" ry="11" fill="${L}" ${st}/><ellipse cx="24" cy="35" rx="8" ry="11" fill="${M}" ${st}/><circle cx="24" cy="24" r="3" fill="${W}" ${st}/>`,
t11:`<path d="M24 5 C32 16 38 22 38 30 A14 14 0 0 1 10 30 C10 22 16 16 24 5Z" fill="${B}" ${st}/><path d="M17 31 q2 6 8 7" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/><circle cx="21" cy="25" r="3" fill="${W}" ${st}/><circle cx="29" cy="28" r="2.4" fill="${P}" ${st}/>`,
t12:`<path d="M24 5 L42 14 V34 L24 43 L6 34 V14Z" fill="${L}" ${st}/><path d="M24 5 L42 14 L24 23 L6 14Z" fill="${P2}" ${st}/><path d="M24 23 V43" ${st}/><path d="M12 12 l5 -2" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
/* nav */
home:`<path d="M6 24 L24 8 L42 24" fill="none" ${st}/><path d="M11 22 V40 H20 V29 H28 V40 H37 V22 L24 11Z" fill="${P2}" ${st}/>`,
exam:`<rect x="9" y="6" width="26" height="34" rx="4" fill="${W}" ${st}/><path d="M15 16 H29 M15 23 H29 M15 30 H23" ${st}/><path d="M30 40 L41 17 L45 19 L35 42 L28 44Z" fill="${S}" ${st}/>`,
target:`<circle cx="24" cy="24" r="18" fill="${P2}" ${st}/><circle cx="24" cy="24" r="11" fill="${W}" ${st}/><circle cx="24" cy="24" r="4.5" fill="${P}" ${st}/><path d="M24 24 L40 8 M34 8 h6 v6" fill="none" ${st}/>`,
books:`<rect x="6" y="8" width="10" height="32" rx="2.5" fill="${P}" ${st}/><rect x="18" y="12" width="10" height="28" rx="2.5" fill="${M}" ${st}/><path d="M31 14 L40 12 L45 38 L36 40Z" fill="${L}" ${st}/>`,
/* tabs */
book:`<path d="M6 10 Q15 6 24 11 Q33 6 42 10 V38 Q33 34 24 39 Q15 34 6 38Z" fill="${P2}" ${st}/><path d="M24 11 V39" ${st}/>`,
calc:`<rect x="9" y="5" width="30" height="38" rx="6" fill="${B}" ${st}/><rect x="14" y="10" width="20" height="9" rx="3" fill="${W}" ${st}/><circle cx="17" cy="27" r="2.3" fill="${W}" ${st}/><circle cx="24" cy="27" r="2.3" fill="${W}" ${st}/><circle cx="31" cy="27" r="2.3" fill="${W}" ${st}/><circle cx="17" cy="35" r="2.3" fill="${W}" ${st}/><circle cx="24" cy="35" r="2.3" fill="${W}" ${st}/><circle cx="31" cy="35" r="2.3" fill="${P}" ${st}/>`,
cards:`<rect x="5" y="14" width="26" height="28" rx="5" fill="${L}" transform="rotate(-9 18 28)" ${st}/><rect x="15" y="8" width="26" height="28" rx="5" fill="${P2}" ${st}/><path d="M23 20 q1 -5 6 -4 q4 2 0 6 l-2 2 M28 28 v.5" fill="none" ${st}/>`,
quiz:`<circle cx="24" cy="24" r="19" fill="${S}" ${st}/><path d="M17 19 q1 -8 8 -7 q8 1 5 8 q-3 3 -5 5 v2" fill="none" ${st}/><circle cx="24.5" cy="36" r="2" fill="${K}"/>`,
pencil:`<path d="M8 40 L10 30 L33 7 L41 15 L18 38Z" fill="${S}" ${st}/><path d="M28 12 L36 20" ${st}/><path d="M8 40 L10 30 L18 38Z" fill="${P2}" ${st}/>`,
play:`<rect x="4" y="9" width="40" height="30" rx="8" fill="${P}" ${st}/><path d="M20 16 L33 24 L20 32Z" fill="${W}" ${st}/>`,
slides:`<rect x="5" y="8" width="38" height="28" rx="5" fill="${B}" ${st}/><circle cx="16" cy="19" r="4" fill="${S}" ${st}/><path d="M7 33 L18 24 L26 30 L33 22 L41 31" fill="${M}" ${st}/><path d="M18 42 H30" ${st}/>`,
pdf:`<path d="M10 5 H29 L39 15 V41 Q39 43 37 43 H11 Q9 43 9 41 V7 Q9 5 10 5Z" fill="${W}" ${st}/><path d="M29 5 V15 H39" fill="${P2}" ${st}/><path d="M15 24 H33 M15 30 H33 M15 36 H26" ${st}/>`,
/* ui */
paw:`<ellipse cx="24" cy="31" rx="10" ry="8.5" fill="${P}" ${st}/><ellipse cx="10" cy="22" rx="4" ry="5.2" fill="${P}" transform="rotate(-20 10 22)" ${st}/><ellipse cx="18" cy="13" rx="4" ry="5.5" fill="${P}" ${st}/><ellipse cx="30" cy="13" rx="4" ry="5.5" fill="${P}" ${st}/><ellipse cx="38" cy="22" rx="4" ry="5.2" fill="${P}" transform="rotate(20 38 22)" ${st}/>`,
check:`<circle cx="24" cy="24" r="19" fill="${M}" ${st}/><path d="M14 25 L21 32 L34 17" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
cross:`<circle cx="24" cy="24" r="19" fill="${P2}" ${st}/><path d="M16 16 L32 32 M32 16 L16 32" fill="none" stroke="${P}" stroke-width="5" stroke-linecap="round"/>`,
star:`<path d="M24 5 L29.5 17 L42 18.5 L33 27.5 L35.5 40 L24 34 L12.5 40 L15 27.5 L6 18.5 L18.5 17Z" fill="${S}" ${st}/>`,
search:`<circle cx="21" cy="21" r="13" fill="${W}" ${st}/><path d="M16 17 q2 -4 6 -3" fill="none" stroke="${B}" stroke-width="3" stroke-linecap="round"/><path d="M31 31 L42 42" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
prev:`<circle cx="24" cy="24" r="19" fill="${G}" ${st}/><path d="M28 14 L17 24 L28 34" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
next:`<circle cx="24" cy="24" r="19" fill="${P}" ${st}/><path d="M20 14 L31 24 L20 34" fill="none" stroke="${W}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
pause:`<circle cx="24" cy="24" r="19" fill="${L}" ${st}/><rect x="15" y="14" width="6" height="20" rx="2" fill="${W}"/><rect x="27" y="14" width="6" height="20" rx="2" fill="${W}"/>`,
playc:`<circle cx="24" cy="24" r="19" fill="${P}" ${st}/><path d="M19 14 L34 24 L19 34Z" fill="${W}" stroke="${W}" stroke-width="3" stroke-linejoin="round"/>`,
zoom:`<circle cx="21" cy="21" r="13" fill="${W}" ${st}/><path d="M15 21 H27 M21 15 V27" ${st}/><path d="M31 31 L42 42" stroke="${K}" stroke-width="5" stroke-linecap="round"/>`,
speaker:`<path d="M6 18 H14 L25 9 V39 L14 30 H6Z" fill="${B}" ${st}/><path d="M31 17 q5 7 0 14 M36 12 q9 12 0 24" fill="none" ${st}/>`,
shuffle:`<path d="M6 14 H14 C24 14 24 34 34 34 H42 M6 34 H14 C18 34 20 31 22 28 M26 20 C28 17 30 14 34 14 H42" fill="none" ${st}/><path d="M38 9 L43 14 L38 19 M38 29 L43 34 L38 39" fill="none" ${st}/>`,
trophy:`<path d="M14 6 H34 V20 A10 10 0 0 1 14 20Z" fill="${S}" ${st}/><path d="M14 10 H7 Q7 22 15 24 M34 10 H41 Q41 22 33 24" fill="none" ${st}/><path d="M24 30 V37 M16 42 H32 L30 37 H18Z" fill="${P2}" ${st}/>`,
bulb:`<path d="M24 5 A13 13 0 0 1 32 29 V34 H16 V29 A13 13 0 0 1 24 5Z" fill="${S}" ${st}/><path d="M18 40 H30 M20 44 H28" ${st}/>`,
formula:`<rect x="5" y="9" width="38" height="30" rx="7" fill="${L}" ${st}/><path d="M14 18 H22 L17 30 H25 M30 20 L38 30 M38 20 L30 30" fill="none" stroke="${W}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
flask:`<path d="M19 6 H29 M21 6 V19 L9 39 Q7 43 12 43 H36 Q41 43 39 39 L27 19 V6" fill="${W}" ${st}/><path d="M13 34 H35 L39 40 Q41 43 36 43 H12 Q7 43 9 39Z" fill="${P}" ${st}/><circle cx="20" cy="29" r="2" fill="${P2}" ${st}/><circle cx="27" cy="25" r="1.6" fill="${P2}" ${st}/>`,
warn:`<path d="M24 6 L43 40 H5Z" fill="${S}" ${st}/><path d="M24 18 V29" ${st}/><circle cx="24" cy="35" r="1.8" fill="${K}"/>`,
info:`<circle cx="24" cy="24" r="19" fill="${B}" ${st}/><path d="M24 22 V34" ${st}/><circle cx="24" cy="15" r="2" fill="${K}"/>`,
clock:`<circle cx="24" cy="24" r="19" fill="${W}" ${st}/><path d="M24 12 V24 L32 29" fill="none" ${st}/>`,
list:`<rect x="7" y="7" width="34" height="34" rx="8" fill="${M}" ${st}/><path d="M15 17 H33 M15 24 H33 M15 31 H27" stroke="${W}" stroke-width="3.2" stroke-linecap="round"/>`
};
window.ICON=(n,s)=>`<svg class="ic" viewBox="0 0 48 48" width="${s||24}" height="${s||24}" aria-hidden="true">${I[n]||''}</svg>`;
window.ICONS=I;
/* Logo: kucing (dari foto) mengintip dari atas gelas kimia */
window.LOGO=(size)=>{const c=window.CATART?window.CATART.stat('happy','',0).replace('<svg ','<svg x="16" y="2" width="88" height="99" '):'';return `<svg viewBox="0 0 120 120" width="${size||64}" height="${size||64}" aria-hidden="true">
<circle cx="60" cy="60" r="56" fill="#fff0f7" stroke="#ff9ec7" stroke-width="4"/>
<circle cx="60" cy="60" r="48" fill="none" stroke="#ffd6e8" stroke-width="2" stroke-dasharray="3 6"/>
${c}
<path d="M32 76 Q32 72 36 72 H84 Q88 72 88 76 L82 106 Q81 112 74 112 H46 Q39 112 38 106Z" fill="#c9b8ff" stroke="#4d5578" stroke-width="3.4" stroke-linejoin="round"/>
<path d="M33.5 84 H86.5" stroke="#4d5578" stroke-width="3"/><path d="M36 91 Q60 99 84 91 L82 106 Q81 112 74 112 H46 Q39 112 38 106Z" fill="#a8e6cf" opacity=".85"/>
<circle cx="46" cy="100" r="3" fill="#fff" stroke="#4d5578" stroke-width="2"/><circle cx="72" cy="97" r="2.4" fill="#fff" stroke="#4d5578" stroke-width="2"/>
<path d="M60 8 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#ffd27f" stroke="#4d5578" stroke-width="1.8" stroke-linejoin="round" transform="translate(40 -2) scale(.8)"/>
</svg>`};
})();
