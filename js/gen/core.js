/* Generator soal tanpa batas — inti: RNG, format kimia, pembuat opsi, registri */
(function(){
'use strict';
const W=window;
/* ---------- RNG (bisa di-seed untuk tes) ---------- */
let S=(Math.random()*4294967296)>>>0;
function rnd(){S=(S+0x6D2B79F5)>>>0;let t=S;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}
const ri=(a,b)=>a+Math.floor(rnd()*(b-a+1));
const pick=a=>a[Math.floor(rnd()*a.length)];
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));const t=a[i];a[i]=a[j];a[j]=t}return a}
const pickN=(a,n)=>shuffle(a).slice(0,n);
const chance=p=>rnd()<p;
/* ---------- teks kimia ---------- */
const SUPD={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','−':'⁻'};
const SUBD='₀₁₂₃₄₅₆₇₈₉';
const sup=x=>String(x).split('').map(c=>SUPD[c]||c).join('');
/* U('SO4^2-') -> SO₄²⁻ ; angka setelah huruf/kurung jadi subskrip ; ^..+/- jadi superskrip */
const U=s=>String(s).replace(/\^([0-9]*[+\-−])/g,(m,x)=>sup(x)).replace(/([A-Za-z\)\]])(\d+)/g,(m,a,d)=>a+d.split('').map(c=>SUBD[+c]).join(''));
const MINUS='−';
function fn(x,dp){let t=Number(x).toFixed(dp);if(/^-0(\.0*)?$/.test(t))t=t.slice(1);return t.replace('.',',').replace('-',MINUS)}
const fs=(x,dp)=>(x>0?'+':'')+fn(x,dp||0);
function sg(x,n){if(x===0)return '0';const e=Math.floor(Math.log10(Math.abs(x)));return fn(x,Math.max(0,n-1-e))}
function sci(x,dp){if(x===0)return '0';let e=Math.floor(Math.log10(Math.abs(x)));let m=x/Math.pow(10,e);let ms=m.toFixed(dp);if(Math.abs(+ms)>=10){m/=10;e++;ms=m.toFixed(dp)}return fn(ms,dp)+'×10'+sup(e<0?'-'+(-e):String(e))}
function ionLabel(sym,q){if(!q)return sym;const a=Math.abs(q);return U(sym+'^'+(a>1?a:'')+(q>0?'+':'-'))}
/* ---------- pembuat opsi ---------- */
function build(correct,wrongs){
  const seen=new Set([correct]),w=[];
  wrongs.forEach(x=>{if(x==null)return;const t=String(x);if(!seen.has(t)){seen.add(t);w.push(t)}});
  if(w.length<3)throw new Error('opsi kurang: '+correct);
  const o=shuffle([correct].concat(pickN(w,3)));
  return{o,a:o.indexOf(correct)};
}
function numOpts(val,f,mistakes,fillers){
  const ct=f(val),out=[],seen=new Set([ct]);
  let strict=true;
  const add=v=>{if(!isFinite(v))return;const t=f(v);if(seen.has(t))return;if(val!==0&&Math.abs(v-val)<=Math.abs(val)*0.03)return;if(strict&&val!==0&&(Math.abs(v)>Math.abs(val)*30||Math.abs(v)<Math.abs(val)/30||(v!==0&&v*val<0&&false)))return;seen.add(t);out.push(t)};
  shuffle(mistakes||[]).forEach(add);
  if(out.length<3){strict=false;shuffle(mistakes||[]).forEach(add)}
  if(out.length<3)shuffle(fillers||[val*2,val/2,val*1.5,val/1.5,val*1.25,val*0.8,val*3,val/3,val*10,val/10]).forEach(v=>{if(out.length<3)add(v)});
  return build(ct,out);
}
function intOpts(val,f,mistakes,lo,hi){
  f=f||String;lo=lo==null?0:lo;hi=hi==null?99:hi;
  const ct=f(val),out=[],seen=new Set([ct]);
  const add=v=>{if(!isFinite(v)||v<lo||v>hi)return;const t=f(v);if(seen.has(t))return;seen.add(t);out.push(t)};
  shuffle(mistakes||[]).forEach(add);
  if(out.length<3)shuffle([val-2,val-1,val+1,val+2,val+3,val-3,val+4,val-4]).forEach(v=>{if(out.length<3)add(v)});
  return build(ct,out);
}
/* urutan: kembalikan 4 opsi permutasi; correctArr = urutan benar (array label) */
function orderOpts(correctArr,sepr){
  sepr=sepr||' < ';const n=correctArr.length;const ct=correctArr.join(sepr);
  const cand=[];
  cand.push(correctArr.slice().reverse());
  for(let i=0;i<n-1;i++){const c=correctArr.slice();const t=c[i];c[i]=c[i+1];c[i+1]=t;cand.push(c)}
  for(let k=0;k<6;k++)cand.push(shuffle(correctArr));
  return build(ct,cand.map(c=>c.join(sepr)));
}
const mk=(q,ob,e)=>({q,o:ob.o,a:ob.a,e});
/* ---------- registri ---------- */
const R=[];
function reg(topic,id,levels,fn_){R.push({topic,id,levels,fn:fn_})}
const LV={e:'Mudah',m:'Sedang',h:'Sulit',x:'HOTS'};
const recent=[];
function valid(q){
  if(!q||typeof q.q!=='string'||!q.q||typeof q.e!=='string'||!q.e)return false;
  if(!Array.isArray(q.o)||q.o.length!==4||new Set(q.o).size!==4)return false;
  if(!(q.a>=0&&q.a<4))return false;
  return !/\bNaN\b|undefined|Infinity|\[object/.test(JSON.stringify([q.q,q.o,q.e]));
}
function make(topics,level,_r){
  topics=topics&&topics.length?topics:[7,8,9,10,11,12];
  for(let tries=0;tries<80;tries++){
    const lv=level==='mix'||!level?pick(['e','m','h']):level;
    const tp=pick(topics);
    const c=R.filter(g=>g.topic===tp&&g.levels.indexOf(lv)>=0);
    if(!c.length)continue;
    const g=pick(c);let q;
    try{q=g.fn(lv)}catch(err){continue}
    const key=q.q+'|'+q.o.slice().sort().join('|');
    if(!valid(q)||recent.indexOf(key)>=0)continue;
    recent.push(key);if(recent.length>40)recent.shift();
    return Object.assign({tag:'Topik '+tp+' · '+LV[lv],lv,topic:tp,gid:g.id},q);
  }
  if(!_r){recent.length=0;return make(topics,level,1)}
  return null;
}
W.GEN={make,reg,LV,_R:R,seed(n){S=n>>>0},H:{rnd,ri,pick,pickN,shuffle,chance,U,sup,fn,fs,sg,sci,ionLabel,build,numOpts,intOpts,orderOpts,mk,MINUS}};
})();
