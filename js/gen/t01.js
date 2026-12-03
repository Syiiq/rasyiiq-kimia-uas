/* Topik 1 — Atom, molekul, tata nama, persamaan reaksi */
(function(){
'use strict';
const G=window.GEN,H=G.H,B=G.B,{ri,pick,pickN,shuffle,U,fn,fs,build,numOpts,intOpts,mk,MINUS}=H;
const EL=[['H',1],['C',6],['N',7],['O',8],['F',9],['Na',11],['Mg',12],['Al',13],['P',15],['S',16],['Cl',17],['K',19],['Ca',20],['Fe',26],['Cu',29],['Zn',30],['Br',35],['Ag',47],['I',53]];
const sgn=q=>q>0?(q>1?q:'')+'+':(q<-1?-q:'')+'-';
/* 1. proton/neutron/elektron */
G.reg(1,'sub',['e','m'],lv=>{
  const [s,Z]=pick(EL),n=s==='H'?ri(0,2):Z+ri(0,Math.ceil(Z/3)+2),A=Z+n;
  if(lv==='e'){
    const t=ri(0,2);
    if(t===0){const ob=intOpts(n,null,[Z,A,A+Z,Z+1,n+1],0,200);return mk(`Atom ${s} memiliki nomor atom ${Z} dan nomor massa ${A}. Jumlah neutronnya adalah …`,ob,`Neutron = nomor massa − nomor atom = ${A} − ${Z} = ${n}.`)}
    const q=pick([1,2,-1,-2]);if(Z+(-q)<0)throw new Error('r');
    const e=Z-q,qs=U('^'+sgn(q));
    const ob=intOpts(e,null,[Z+q,Z,A-e,Z+Math.abs(q)*2,Z-2*q],0,200);
    return mk(`Ion ${s}${qs} (nomor atom ${Z}) mengandung … elektron.`,ob,`Elektron = nomor atom − muatan = ${Z} − (${q>0?'+':MINUS}${Math.abs(q)}) = ${e}.`);
  }
  const q=pick([1,2,3,-1,-2,-3]),e=Z-q;if(e<1)throw new Error('r');
  const ob=intOpts(A,null,[e+n,Z+n+q,A+q,A-q,e+q+n,e-q+n+2*Math.abs(q)*0+1],1,300);
  return mk(`Ion X${U('^'+sgn(q))} memiliki ${e} elektron dan ${n} neutron. Nomor massa atom X adalah …`,ob,
    `Proton = elektron ${q>0?'+':'−'} |muatan| = ${e} ${q>0?'+':'−'} ${Math.abs(q)} = ${Z}. Nomor massa = proton + neutron = ${Z} + ${n} = ${A}.`);
});
/* 2. massa atom rata-rata */
const ISO={Cl:[[34.969,75.77],[36.966,24.23]],Br:[[78.918,50.69],[80.916,49.31]],Cu:[[62.930,69.15],[64.928,30.85]],B:[[10.013,19.9],[11.009,80.1]],Li:[[6.015,7.59],[7.016,92.41]],Ag:[[106.905,51.84],[108.905,48.16]],Ga:[[68.926,60.11],[70.925,39.89]]};
G.reg(1,'avg',['m','h'],lv=>{
  const e=pick(Object.keys(ISO)),[[m1,a1],[m2,a2]]=ISO[e];
  if(lv==='m'){
    const av=(m1*a1+m2*a2)/100;
    const ob=numOpts(av,v=>fn(v,2)+' sma',[(m1+m2)/2,(m1*a2+m2*a1)/100,m1*a1/100,m2,m1]);
    return mk(`Unsur ${e} memiliki dua isotop: ${fn(m1,3)} sma (${fn(a1,2)}%) dan ${fn(m2,3)} sma (${fn(a2,2)}%). Massa atom rata-rata ${e} adalah …`,ob,
      `Rata-rata berbobot: (${fn(m1,3)}×${fn(a1,2)} + ${fn(m2,3)}×${fn(a2,2)})/100 = ${fn(av,2)} sma.`);
  }
  const av=Math.round((m1*a1+m2*a2))/100,av2=Math.round(av*100)/100;
  const x1=(m2-av2)/(m2-m1)*100;
  const ob=numOpts(x1,v=>fn(v,1)+'%',[100-x1,(av2-m1)/(m2-m1)*100,50,x1*2,(m2-av2)/m2*100]);
  return mk(`Massa atom rata-rata ${e} adalah ${fn(av2,2)} sma. ${e} hanya punya dua isotop dengan massa ${fn(m1,3)} sma dan ${fn(m2,3)} sma. Kelimpahan isotop yang lebih ringan (${fn(m1,3)} sma) adalah …`,ob,
    `Misal x = fraksi isotop ringan: x·${fn(m1,3)} + (1−x)·${fn(m2,3)} = ${fn(av2,2)} → x = (${fn(m2,3)} − ${fn(av2,2)})/(${fn(m2,3)} − ${fn(m1,3)}) = ${fn(x1/100,4)} → ${fn(x1,1)}%.`);
});
/* 3. tata nama senyawa ion */
const CAT=[['natrium','Na',1],['kalium','K',1],['perak','Ag',1],['amonium','NH4',1],['magnesium','Mg',2],['kalsium','Ca',2],['seng','Zn',2],['barium','Ba',2],['aluminium','Al',3],['besi(II)','Fe',2],['besi(III)','Fe',3],['tembaga(I)','Cu',1],['tembaga(II)','Cu',2],['timbal(II)','Pb',2]];
const AN=[['klorida','Cl',1],['bromida','Br',1],['iodida','I',1],['oksida','O',2],['sulfida','S',2],['hidroksida','OH',1],['nitrat','NO3',1],['nitrit','NO2',1],['sulfat','SO4',2],['sulfit','SO3',2],['karbonat','CO3',2],['fosfat','PO4',3],['klorat','ClO3',1],['permanganat','MnO4',1],['kromat','CrO4',2]];
const poly=f=>(f.match(/[A-Z]/g)||[]).length>1;
const part=(f,n)=>n===1?f:(poly(f)?'('+f+')'+n:f+n);
const form=(c,a,mode)=>{const g=B.gcd(c[2],a[2]),nc=a[2]/g,na=c[2]/g;
  if(mode==='noparen')return c[1]+(nc>1?nc:'')+a[1]+(na>1?na:'');
  if(mode==='noreduce')return part(c[1],a[2])+part(a[1],c[2]);
  return part(c[1],nc)+part(a[1],na)};
G.reg(1,'name',['e','m'],lv=>{
  const c=pick(CAT),a=pick(AN);
  if(c[1]==='NH4'&&['oksida','sulfida'].indexOf(a[0])>=0&&false)throw new Error('r');
  const f=form(c,a),nm=c[0]+' '+a[0];
  if(lv==='e'){
    const w=[];
    CAT.filter(x=>x[1]===c[1]&&x[0]!==c[0]).forEach(x=>w.push(x[0]+' '+a[0]));
    const sim={nitrat:'nitrit',nitrit:'nitrat',sulfat:'sulfit',sulfit:'sulfat',klorat:'klorida',klorida:'klorat',oksida:'hidroksida',hidroksida:'oksida',sulfida:'sulfat',karbonat:'karbida',fosfat:'fosfit'};
    if(sim[a[0]])w.push(c[0]+' '+sim[a[0]]);
    for(let k=0;k<10;k++)w.push(pick(CAT)[0]+' '+a[0],c[0]+' '+pick(AN)[0]);
    const ob=build(nm,w.filter(x=>x!==nm));
    return mk(`Senyawa ${U(f)} diberi nama …`,ob,`Kation ${c[0]} (muatan +${c[2]}) + anion ${a[0]} (muatan −${a[2]}) → ${nm}. Muatan dalam rumus: kation ${c[2]}+ dan anion ${a[2]}− saling menetralkan menghasilkan ${U(f)}.`);
  }
  const w=[];for(let k=0;k<12;k++)w.push(form(pick(CAT),a),form(c,pick(AN)),form(pick(CAT),pick(AN)));
  w.push(form(c,a,'noparen'),form(c,a,'noreduce'),part(c[1],a[2])+part(a[1],c[2]),form(a,c));
  const g=B.gcd(c[2],a[2]);
  w.push(c[1]+(a[2]>1?a[2]:'')+a[1]+(c[2]>1?c[2]:''));
  CAT.filter(x=>x[1]===c[1]&&x[2]!==c[2]).forEach(x=>w.push(form(x,a)));
  const ob=build(U(f),w.filter(x=>x!==f).map(U));
  return mk(`Rumus kimia senyawa ${nm} adalah …`,ob,`${c[0]}: ${c[1]}${U('^'+sgn(c[2]))}; ${a[0]}: ${U(a[1]+'^'+sgn(-a[2]))}. Agar netral (kalikan silang lalu sederhanakan, polianion diberi tanda kurung bila lebih dari satu): ${U(f)}.`);
});
/* 4. penyetaraan reaksi pembakaran */
G.reg(1,'bal',['m','h'],lv=>{
  const x=ri(2,8),t=ri(0,3);
  const y=t===0?2*x+2:t===1?2*x:t===2?2*x+2:2*x+2,z=t>=2?(t===3?2:1):0;
  const f='C'+(x>1?x:'')+'H'+y+(z?'O'+(z>1?z:''):'');
  const a=x+y/4-z/2;let k=1;while(((a*k)%1!==0||(y/2*k)%1!==0)&&k<8)k++;
  const co=[k,a*k,x*k,y/2*k],g=co.reduce(B.gcd);const c=co.map(v=>v/g);
  const eq=U(f)+' + O₂ → CO₂ + H₂O';const nz=v=>fn(v,2).replace(/(,\d*?)0+$/,'$1').replace(/,$/,'');
  if(lv==='m'){
    const sum=c[0]+c[1]+c[2]+c[3];
    const ob=intOpts(sum,null,[sum-c[0],Math.round(1+a+x+y/2),sum+1,sum-1,c[1]+c[2]+c[3],sum+2],2,100);
    return mk(`Reaksi pembakaran sempurna ${U(f)} disetarakan dengan koefisien bilangan bulat terkecil: ${eq}. Jumlah seluruh koefisien reaksi adalah …`,ob,
      `${U(f)} + ${nz(a)} O₂ → ${x} CO₂ + ${y/2} H₂O (O₂ = x + y/4 − z/2 = ${nz(a)}). Dikali ${k*1/g===1?'1':fn(k/g,0)} → koefisien ${c.join(', ')} → jumlah ${sum}.`);
  }
  const ob=intOpts(c[1],null,[c[1]*2,Math.round(a),c[1]+1,c[1]-1,c[2]+c[3],Math.ceil(a)],1,100);
  return mk(`Pada penyetaraan reaksi pembakaran sempurna ${U(f)} (${eq}) dengan koefisien bilangan bulat terkecil, koefisien O₂ adalah …`,ob,
    `Atom O di kanan: 2·${x} + ${y/2}${z?' − '+z+' (O dalam senyawa)':''} → O₂ = ${nz(a)} per ${U(f)}. Agar bulat, dikali ${fn(k,0)} → koefisien O₂ = ${c[1]} (setelah disederhanakan).`);
});
/* 5. HOTS: identifikasi unsur dari ion */
const MG=[['N',7,3],['O',8,2],['F',9,1],['P',15,3],['S',16,2],['Cl',17,1],['Br',35,1],['I',53,1]];
G.reg(1,'isoid',['x'],()=>{
  const [s,Z,q]=pick(MG),A={N:14,O:16,F:19,P:31,S:32,Cl:35,Br:79,I:127}[s],n=A-Z,e=Z+q,hid=pick(['Ca','Mg','Al','K']);
  const hq={Ca:2,Mg:2,Al:3,K:1}[hid],g=B.gcd(hq,q);
  const f=(cat,an)=>part(cat,q/B.gcd(hq,q))+part(an,hq/B.gcd(hq,q));
  const ct=part(hid,q/g)+part(s,hq/g);
  const w=[part(hid,hq/g)+part(s,q/g),hid+s,part(hid,q)+part(s,hq)];
  MG.filter(m=>m[0]!==s).forEach(m=>{const g2=B.gcd(hq,m[2]);w.push(part(hid,m[2]/g2)+part(m[0],hq/g2))});
  const ob=build(U(ct),w.filter(x=>x!==ct&&x!=='NaN').map(U));
  return mk(`Ion X${U('^'+q+'-')} memiliki ${e} elektron dan ${n} neutron. Rumus senyawa yang terbentuk antara X dan ${hid} adalah …`,ob,
    `Proton = elektron − muatan anion = ${e} − ${q} = ${Z} → X = ${s} (nomor massa ${A}). ${s}${U('^'+(q>1?q:'')+'-')} bermuatan −${q}, ${hid}${U('^'+(hq>1?hq:'')+'+')} bermuatan +${hq} → ${U(ct)}.`);
});
/* 6. HOTS: spektrum massa molekul diatomik */
G.reg(1,'massspec',['x'],()=>{
  const [s,m1,m2,p1]=pick([['Cl',35,37,0.7577],['Br',79,81,0.5069]]);
  const p2=1-p1,a=p1*p1,b=2*p1*p2,c=p2*p2;
  const peaks=[[2*m1,a],[m1+m2,b],[2*m2,c]],top=peaks.slice().sort((x,y)=>y[1]-x[1])[0];
  const lab=v=>'m/z = '+v;
  const ob=build(lab(top[0]),[lab(2*m1),lab(m1+m2),lab(2*m2),lab(m1),lab(m2)].filter(x=>x!==lab(top[0])));
  return mk(`Klorin/bromin alami hanya terdiri dari dua isotop. ${s} memiliki isotop ${s}-${m1} (${fn(p1*100,2)}%) dan ${s}-${m2} (${fn(p2*100,2)}%). Pada spektrum massa molekul ${U(s+'2')}, ion molekul yang PALING melimpah (puncak tertinggi) muncul pada …`,ob,
    `Molekul ${U(s+'2')} bisa berupa ${m1}+${m1} (${2*m1}), ${m1}+${m2} (${m1+m2}) atau ${m2}+${m2} (${2*m2}) dengan peluang ${fn(a*100,1)}%, ${fn(b*100,1)}% dan ${fn(c*100,1)}% (p², 2pq, q²). Puncak tertinggi: m/z = ${top[0]}.`);
});
})();
