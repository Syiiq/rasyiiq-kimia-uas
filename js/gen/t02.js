/* Topik 2 — Mol & stoikiometri */
(function(){
'use strict';
const G=window.GEN,H=G.H,B=G.B,{ri,pick,pickN,shuffle,U,fn,fs,sci,build,numOpts,intOpts,mk,MINUS}=H;
const NA=B.NA,M=B.mass;
const CP=['H2O','CO2','NH3','CH4','NaCl','CaCO3','H2SO4','Al2(SO4)3','Ca(OH)2','(NH4)2SO4','C6H12O6','Fe2O3','HNO3','Na2CO3','K2Cr2O7','Mg(NO3)2','C2H5OH','Ca3(PO4)2','KMnO4','NaOH'];
const cnt=(f,e)=>B.parse(f)[e]||0;
/* 1. konversi mol / partikel */
G.reg(2,'mol',['e','m'],lv=>{
  const f=pick(CP),mm=M(f),g=ri(5,80)*(ri(0,1)?1:2.5);
  if(lv==='e'){
    const n=g/mm;
    const ob=numOpts(n,v=>fn(v,3)+' mol',[mm/g,g/mm/2,g/(mm*2),g/mm*2,g/(mm/2)]);
    return mk(`Banyaknya mol dalam ${fn(g,1)} g ${U(f)} adalah … (${B.arOf(f)})`,ob,`M ${U(f)} = ${fn(mm,2)} g/mol. n = massa/M = ${fn(g,1)}/${fn(mm,2)} = ${fn(n,3)} mol.`);
  }
  const els=Object.keys(B.parse(f)),e=pick(els.length>1?els.slice(1):els),k=cnt(f,e),n=g/mm,at=n*k*NA;
  const ob=numOpts(at,v=>sci(v,2),[n*NA,n*k*NA/ k *0+n*NA*k*2,g*NA/ mm/ k,n*k*6.022e22,n*k*NA*mm/ mm*3]);
  return mk(`Jumlah atom ${e} dalam ${fn(g,1)} g ${U(f)} adalah … (${B.arOf(f)}; N_A = 6,022×10²³)`,ob,
    `n ${U(f)} = ${fn(g,1)}/${fn(mm,2)} = ${fn(n,3)} mol. Tiap molekul/satuan rumus mengandung ${k} atom ${e} → atom ${e} = ${fn(n,3)} × ${k} × 6,022×10²³ = ${sci(at,2)}.`);
});
/* 2. persen massa */
G.reg(2,'pct',['m'],()=>{
  const f=pick(CP.filter(x=>Object.keys(B.parse(x)).length>1)),els=Object.keys(B.parse(f)),e=pick(els),k=cnt(f,e),mm=M(f),p=B.AM[e]*k/mm*100;
  const ob=numOpts(p,v=>fn(v,1)+'%',[B.AM[e]/mm*100,100-p,B.AM[e]*k/(mm-B.AM[e]*k)*100,(100-p)/2,p*k/(k+1)]);
  return mk(`Persentase massa unsur ${e} dalam ${U(f)} adalah … (${B.arOf(f)})`,ob,`Massa ${e} dalam 1 mol ${U(f)} = ${k} × ${fn(B.AM[e],2)} = ${fn(k*B.AM[e],2)} g; M = ${fn(mm,2)} g/mol. % = ${fn(k*B.AM[e],2)}/${fn(mm,2)} × 100% = ${fn(p,1)}%.`);
});
/* 3. rumus empiris & molekul */
const EMP=[['C','H'],['C','O'],['N','O'],['Fe','O'],['P','O'],['Al','O'],['S','O'],['C','H','O'],['C','H','N'],['Na','S','O'],['Ca','C','O'],['K','Cr','O']];
G.reg(2,'emp',['m','h'],lv=>{
  const els=pick(lv==='m'?EMP.filter(x=>x.length===2):EMP.filter(x=>x.length===3));
  let sub;for(let k=0;k<50;k++){sub=els.map(()=>ri(1,lv==='m'?5:6));if(sub.reduce(B.gcd)===1&&sub.some(v=>v>1))break}
  const f=els.map((e,i)=>e+(sub[i]>1?sub[i]:'')).join(''),mm=els.reduce((s,e,i)=>s+B.AM[e]*sub[i],0);
  const pc=els.map((e,i)=>B.AM[e]*sub[i]/mm*100).map(v=>Math.round(v*10)/10);
  const pcs=els.map((e,i)=>fn(pc[i],1)+'% '+e).join(', ');
  const fm=a=>els.map((e,i)=>e+(a[i]>1?a[i]:'')).join('');
  const mist=[];
  for(let k=0;k<20;k++)mist.push(fm(sub.map(v=>Math.max(1,v+ri(-1,1)))));
  mist.push(fm(sub.slice().reverse()),fm(els.map((e,i)=>Math.max(1,Math.round(pc[i]/B.AM[e])))));
  if(lv==='m'){
    const ob=build(U(f),mist.filter(x=>x!==f).map(U));
    return mk(`Suatu senyawa mengandung ${pcs} (massa). Rumus empirisnya adalah … (${B.arList(els)})`,ob,
      `Anggap 100 g: mol = ${els.map((e,i)=>fn(pc[i],1)+'/'+fn(B.AM[e],2)+' = '+fn(pc[i]/B.AM[e],3)).join('; ')}. Bagi dengan mol terkecil lalu bulatkan (kalikan bila perlu) → ${U(f)}.`);
  }
  const k=pick([2,3,4]),mmol=Math.round(mm*k);
  const ft=els.map((e,i)=>e+(sub[i]*k>1?sub[i]*k:'')).join('');
  const w=[f,fm(sub.map(v=>v*(k+1))),fm(sub.map(v=>v*(k-1||2))),fm(sub.map(v=>v*2*k)),fm(sub.map(v=>v+1))];
  const ob=build(U(ft),w.filter(x=>x!==ft).map(U));
  return mk(`Senyawa dengan komposisi ${pcs} memiliki massa molar ≈ ${mmol} g/mol. Rumus molekulnya adalah … (${B.arList(els)})`,ob,
    `Rumus empiris ${U(f)} (massa rumus ${fn(mm,1)}). Faktor pengali = ${mmol}/${fn(mm,1)} ≈ ${k} → rumus molekul ${U(ft)}.`);
});
/* 4. pereaksi pembatas & rendemen */
const RX=[['2H2','O2','2H2O'],['N2','3H2','2NH3'],['4Al','3O2','2Al2O3'],['Fe2O3','3CO','2Fe'],['CaCO3','2HCl','CaCl2'],['2Na','Cl2','2NaCl'],['Mg','2HCl','MgCl2'],['C3H8','5O2','3CO2'],['2Al','3Cl2','2AlCl3'],['CH4','2O2','CO2']];
const split=t=>{const m=t.match(/^(\d*)(.*)$/);return[m[1]?+m[1]:1,m[2]]};
function lim(){
  const [A,Bb,Pp]=pick(RX),[a,fa]=split(A),[b,fb]=split(Bb),[p,fp]=split(Pp);
  const ma=ri(5,60)*1.0,mb=ri(5,60)*1.0,na=ma/M(fa),nb=mb/M(fb),ex=Math.min(na/a,nb/b),limA=na/a<nb/b;
  return{a,fa,b,fb,p,fp,ma,mb,na,nb,ex,limA};
}
G.reg(2,'lim',['m','h'],lv=>{
  const L=lim();if(Math.abs(L.na/L.a-L.nb/L.b)/Math.min(L.na/L.a,L.nb/L.b)<0.1)throw new Error('r');
  const eq=`${L.a>1?L.a:''}${L.fa} + ${L.b>1?L.b:''}${L.fb} → ${L.p>1?L.p:''}${L.fp} + …`;
  const ar=B.arOfAll([L.fa,L.fb,L.fp]);
  if(lv==='m'){
    const mp=L.ex*L.p*M(L.fp);
    const o=L.limA?L.nb/L.b:L.na/L.a;
    const ob=numOpts(mp,v=>fn(v,1)+' g',[o*L.p*M(L.fp),L.ma+L.mb,(L.limA?L.nb:L.na)*L.p*M(L.fp),(L.limA?L.na:L.nb)*M(L.fp),L.ex*M(L.fp)]);
    return mk(`Perhatikan persamaan reaksi setara (koefisien spesies yang relevan): ${U(eq)}. Sebanyak ${fn(L.ma,1)} g ${U(L.fa)} direaksikan dengan ${fn(L.mb,1)} g ${U(L.fb)}. Massa ${U(L.fp)} maksimum yang terbentuk adalah … (${ar})`,ob,
      `n ${U(L.fa)} = ${fn(L.na,3)} mol → ${fn(L.na/L.a,3)} (dibagi koefisien ${L.a}); n ${U(L.fb)} = ${fn(L.nb,3)} mol → ${fn(L.nb/L.b,3)} (dibagi ${L.b}). Pereaksi pembatas: ${L.limA?U(L.fa):U(L.fb)}. Mol ${U(L.fp)} = ${fn(L.ex,3)}×${L.p} → massa = ${fn(mp,1)} g.`);
  }
  const ex=L.limA?L.mb-L.ex*L.b*M(L.fb):L.ma-L.ex*L.a*M(L.fa),exf=L.limA?L.fb:L.fa;
  const ob=numOpts(ex,v=>fn(v,1)+' g',[L.limA?L.mb:L.ma,L.limA?L.mb-L.na*M(L.fb):L.ma-L.nb*M(L.fa),Math.abs(L.ma-L.mb),L.limA?L.nb-L.ex*L.b:L.na-L.ex*L.a]);
  return mk(`Reaksi: ${U(eq)}. Sebanyak ${fn(L.ma,1)} g ${U(L.fa)} direaksikan dengan ${fn(L.mb,1)} g ${U(L.fb)}. Massa pereaksi berlebih yang tersisa setelah reaksi tuntas adalah … (${ar})`,ob,
    `Pereaksi pembatas: ${L.limA?U(L.fa):U(L.fb)} (mol/koefisien terkecil = ${fn(L.ex,3)}). ${U(exf)} yang bereaksi = ${fn(L.ex,3)} × ${L.limA?L.b:L.a} × ${fn(M(exf),2)} g; sisa = ${fn(ex,1)} g.`);
});
G.reg(2,'yield',['h'],()=>{
  const L=lim();if(Math.abs(L.na/L.a-L.nb/L.b)/Math.min(L.na/L.a,L.nb/L.b)<0.1)throw new Error('r');
  const th=L.ex*L.p*M(L.fp),eff=ri(55,92),act=Math.round(th*eff)/100,pc=act/th*100;
  const ob=numOpts(pc,v=>fn(v,0)+'%',[100-pc,act/(L.ma+L.mb)*100,act/(L.limA?L.nb:L.na)/M(L.fp)*100*0+act/((L.limA?L.nb:L.na)*L.p*M(L.fp))*100,pc*0.5+10]);
  return mk(`Sebanyak ${fn(L.ma,1)} g ${U(L.fa)} direaksikan dengan ${fn(L.mb,1)} g ${U(L.fb)} (${L.a>1?L.a:''}${U(L.fa)} + ${L.b>1?L.b:''}${U(L.fb)} → ${L.p>1?L.p:''}${U(L.fp)} + …). Setelah reaksi diperoleh ${fn(act,2)} g ${U(L.fp)}. Rendemen reaksi adalah … (${B.arOfAll([L.fa,L.fb,L.fp])})`,ob,
    `Pembatas: ${L.limA?U(L.fa):U(L.fb)}. Hasil teoritis = ${fn(L.ex,3)} × ${L.p} × ${fn(M(L.fp),2)} = ${fn(th,2)} g. Rendemen = ${fn(act,2)}/${fn(th,2)} × 100% = ${fn(pc,0)}%.`);
});
/* 5. hidrat */
const HY=[['CuSO4',159.61],['MgSO4',120.37],['Na2CO3',105.99],['CaCl2',110.98],['BaCl2',208.23],['CoCl2',129.84]];
G.reg(2,'hydrate',['h'],()=>{
  const [s,ms]=pick(HY),n=ri(1,10),mh=ms+n*18.02,m0=pick([2,2.5,3,4,5]),loss=Math.round(m0*n*18.02/mh*1000)/1000,rest=Math.round((m0-loss)*1000)/1000;
  const x=(m0-rest)/18.02/(rest/ms);
  const ob=intOpts(Math.round(x),null,[Math.round(x)+1,Math.round(x)-1,Math.round(x)*2,Math.round(x)+2],1,12);
  return mk(`Sebanyak ${fn(m0,3)} g hidrat ${U(s)}·nH₂O dipanaskan hingga semua air hilang. Massa padatan anhidrat yang tersisa ${fn(rest,3)} g. Nilai n adalah … (M ${U(s)} = ${fn(ms,2)} g/mol; M H₂O = 18,02 g/mol)`,ob,
    `Massa air = ${fn(m0,3)} − ${fn(rest,3)} = ${fn(m0-rest,3)} g → ${fn((m0-rest)/18.02,4)} mol; anhidrat ${fn(rest/ms,4)} mol. n = mol air/mol anhidrat = ${fn(x,2)} ≈ ${Math.round(x)}.`);
});
/* 6. HOTS: analisis pembakaran */
const CB=[['C2H6O',46],['C3H8O',60],['C4H8O2',88],['C6H12O6',180],['C2H4O2',60],['C6H6',78],['C3H6O',58],['C4H10',58],['C8H18',114],['C5H12O',88]];
G.reg(2,'combust',['x'],()=>{
  const [f,mm]=pick(CB),p=B.parse(f),mass=pick([0.8,1.0,1.2,1.5])*1000,sm=mass/1000*1;
  const ms=sm,n=ms/M(f),mc=Math.round(n*p.C*44.01*1000)/1000,mh=Math.round(n*(p.H||0)/2*18.02*1000)/1000;
  const nC=mc/44.01,nH=2*mh/18.02,mO=ms-nC*12.01-nH*1.008,nO=mO/16.00;
  const base=Math.min(nC,nH,nO>0.001?nO:1e9);
  const r=[nC/base,nH/base,nO>0.001?nO/base:0];let k=1;
  for(;k<=4;k++){if(r.every(v=>Math.abs(v*k-Math.round(v*k))<0.08))break}
  if(k>4)throw new Error('r');
  const emp=[Math.round(r[0]*k),Math.round(r[1]*k),Math.round(r[2]*k)],g=emp.filter(v=>v>0).reduce(B.gcd);
  const e=emp.map(v=>v/g),mf=Math.round(mm/(e[0]*12.01+e[1]*1.008+e[2]*16));
  const fmo=a=>'C'+(a[0]>1?a[0]:'')+'H'+(a[1]>1?a[1]:'')+(a[2]?'O'+(a[2]>1?a[2]:''):'');
  const ans=fmo(e.map(v=>v*mf)),wr=[fmo(e),fmo(e.map(v=>v*(mf+1))),fmo(e.map(v=>v*(mf>1?mf-1:3))),fmo([e[0]*mf,e[1]*mf/2,e[2]*mf]),fmo([e[0]*mf,e[1]*mf,Math.max(1,e[2]*mf-1)]),fmo([e[0]*mf*2,e[1]*mf*2,e[2]*mf*2])];
  const ob=build(U(ans),wr.filter(x=>x!==ans).map(U));
  return mk(`Pembakaran sempurna ${fn(ms,2)} g suatu senyawa (hanya mengandung C, H, dan mungkin O) menghasilkan ${fn(mc,3)} g CO₂ dan ${fn(mh,3)} g H₂O. Jika massa molar senyawa ≈ ${mm} g/mol, rumus molekulnya adalah … (Ar: C = 12,01; H = 1,008; O = 16,00)`,ob,
    `C = ${fn(mc,3)}×12,01/44,01 → ${fn(nC,4)} mol C; H = 2×${fn(mh,3)}/18,02 → ${fn(nH,4)} mol H; O (selisih massa) = ${fn(mO,3)} g → ${fn(Math.max(nO,0),4)} mol O. Rasio ≈ ${fmo(e)} (rumus empiris). Massa rumus ${fn(e[0]*12.01+e[1]*1.008+e[2]*16,1)} → faktor ${mf} → ${U(ans)}.`);
});
/* 7. HOTS: campuran klorida */
G.reg(2,'mixture',['x'],()=>{
  const m=pick([1.0,1.2,1.5,2.0]),fr=pick([0.3,0.4,0.5,0.6,0.7]),a=M('NaCl'),b=M('KCl'),Mp=M('AgCl'),xa=m*fr;
  const pp=Math.round((xa/a+(m-xa)/b)*Mp*1000)/1000;
  const sol=(pp/Mp-m/b)/(1/a-1/b);
  const ob=numOpts(sol,v=>fn(v,2)+' g',[m*pp/(Mp*(1/a+1/b)/2)/ (m/ b) *0+m-sol,m/2,pp/Mp*a,pp*a/Mp*0+(m-sol)*0.9,pp/(1/a)*0+m*b/(a+b)]);
  return mk(`Campuran NaCl dan KCl bermassa ${fn(m,2)} g dilarutkan dalam air, lalu seluruh ion Cl⁻ diendapkan sebagai AgCl dengan AgNO₃ berlebih. Massa endapan AgCl yang diperoleh ${fn(pp,3)} g. Massa NaCl dalam campuran awal adalah … (M: NaCl = ${fn(a,2)}; KCl = ${fn(b,2)}; AgCl = ${fn(Mp,2)} g/mol)`,ob,
    `Misal x g NaCl: x/${fn(a,2)} + (${fn(m,2)} − x)/${fn(b,2)} = ${fn(pp,3)}/${fn(Mp,2)} (mol Cl⁻ total = mol AgCl = ${fn(pp/Mp,5)}). Diselesaikan: x = ${fn(sol,2)} g.`);
});
})();
