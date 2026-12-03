/* Alat bersama topik 1–6: tabel Ar, parser rumus, helper tampilan */
(function(){
'use strict';
const G=window.GEN,H=G.H;
const AM={H:1.008,He:4.003,Ne:20.18,Ar:39.95,Li:6.94,Be:9.01,B:10.81,C:12.01,N:14.01,O:16.00,F:19.00,Na:22.99,Mg:24.31,Al:26.98,Si:28.09,P:30.97,S:32.06,Cl:35.45,K:39.10,Ca:40.08,Cr:52.00,Mn:54.94,Fe:55.85,Ni:58.69,Cu:63.55,Zn:65.38,Br:79.90,Ag:107.87,Sn:118.71,I:126.90,Ba:137.33,Hg:200.59,Pb:207.2};
function parse(f){
  let i=0;
  function grp(){const o={};while(i<f.length){const c=f[i];
    if(c==='('){i++;const g=grp();i++;let n=num();for(const k in g)o[k]=(o[k]||0)+g[k]*n}
    else if(c===')')return o;
    else if(/[A-Z]/.test(c)){let s=c;i++;while(i<f.length&&/[a-z]/.test(f[i]))s+=f[i++];const n=num();o[s]=(o[s]||0)+n}
    else i++}
    return o}
  function num(){let s='';while(i<f.length&&/\d/.test(f[i]))s+=f[i++];return s?+s:1}
  return grp();
}
function mass(f){const p=parse(f);let m=0;for(const k in p){if(!(k in AM))throw new Error('Ar? '+k);m+=AM[k]*p[k]}return m}
const arList=els=>'Ar: '+els.map(e=>e+' = '+H.fn(AM[e],e==='H'?3:2)).join('; ');
const arOf=f=>arList(Object.keys(parse(f)));
const arOfAll=fs=>arList([...new Set(fs.flatMap(f=>Object.keys(parse(f))))]);
const gcd=(a,b)=>b?gcd(b,a%b):a;
G.B={AM,parse,mass,arList,arOf,arOfAll,gcd,NA:6.022e23};
})();
