/* Generator topik 8 — Dasar-dasar Ikatan Kimia */
(function(){
'use strict';
const G=window.GEN,H=G.H,{ri,pick,pickN,shuffle,U,fn,fs,build,numOpts,intOpts,orderOpts,mk,MINUS}=H;
const gcd=(a,b)=>b?gcd(b,a%b):a;

/* ---------- energi kisi ---------- */
const CAT={Li:[76,1],Na:[102,1],K:[138,1],Rb:[152,1],Cs:[167,1],Mg:[72,2],Ca:[100,2],Sr:[118,2],Ba:[135,2],Al:[54,3]};
const ANI={F:[133,1],Cl:[181,1],Br:[196,1],I:[220,1],O:[140,2],S:[184,2]};
function ionic(M,X){const c=CAT[M][1],a=ANI[X][1],g=gcd(c,a);const nM=a/g,nX=c/g;return U(M+(nM>1?nM:'')+X+(nX>1?nX:''))}
const score=(M,X)=>CAT[M][1]*ANI[X][1]/(CAT[M][0]+ANI[X][0]);
const REF=[['LiF',1037],['NaCl',787],['KBr',689],['LiCl',852],['NaF',926],['KCl',717]];
G.reg(8,'lattice',['e','m','h'],lv=>{
  const expl=a=>`Energi kisi ∝ (q⁺·q⁻)/(r⁺ + r⁻). Skor relatif: ${a.map(x=>x.f+' = '+fn(x.s*1000,2)).join('; ')} (makin besar → makin eksoterm).`;
  if(lv==='e'){
    const fam=ri(0,1);let s;
    if(fam){const X=pick(['F','Cl','Br','I']);s=pickN(['Li','Na','K','Rb','Cs'],4).map(M=>({M,X}))}
    else{const M=pick(['Li','Na','K','Rb','Cs']);s=pickN(['F','Cl','Br','I'],4).map(X=>({M,X}))}
    const L=s.map(x=>({f:ionic(x.M,x.X),s:score(x.M,x.X)})).sort((a,b)=>b.s-a.s);
    const ob=build(L[0].f,L.slice(1).map(x=>x.f));
    return mk(`Padatan ionik dengan energi kisi PALING eksoterm (paling negatif) di antara ${shuffle(L).map(x=>x.f).join(', ')} adalah …`,ob,
      `Muatan sama, jadi yang menentukan jarak antar-ion (r⁺ + r⁻): makin kecil ion → makin kuat tarikan. ${expl(L)} Jawaban: ${L[0].f}.`);
  }
  if(lv==='m'){
    for(let k=0;k<200;k++){
      const s=[];while(s.length<4){const M=pick(['Na','K','Mg','Ca','Al','Li','Ba']),X=pick(['F','Cl','Br','O','S']);if(!s.some(x=>x.M===M&&x.X===X))s.push({M,X})}
      const L=s.map(x=>({f:ionic(x.M,x.X),s:score(x.M,x.X)})).sort((a,b)=>b.s-a.s);
      if(L[0].s<L[1].s*1.15)continue;
      const ob=build(L[0].f,L.slice(1).map(x=>x.f));
      return mk(`Padatan ionik dengan energi kisi PALING eksoterm di antara ${shuffle(L).map(x=>x.f).join(', ')} adalah …`,ob,
        `Muatan ion berpengaruh lebih besar daripada ukuran: E ∝ q⁺q⁻/(r⁺ + r⁻). ${expl(L)} Jawaban: ${L[0].f}.`);
    }
    throw new Error('retry');
  }
  if(ri(0,1)){
    for(let k=0;k<300;k++){
      const s=[];while(s.length<4){const M=pick(['Na','K','Mg','Ca','Al','Li','Ba','Cs']),X=pick(['F','Cl','Br','I','O','S']);if(!s.some(x=>x.M===M&&x.X===X))s.push({M,X})}
      const L=s.map(x=>({f:ionic(x.M,x.X),s:score(x.M,x.X)})).sort((a,b)=>a.s-b.s);
      let ok=true;for(let i=0;i<3;i++)if(L[i+1].s<L[i].s*1.12)ok=false;
      if(!ok)continue;
      const ob=orderOpts(L.map(x=>x.f));
      return mk(`Urutan energi kisi dari yang PALING KURANG eksoterm ke PALING eksoterm untuk ${shuffle(L).map(x=>x.f).join(', ')} adalah …`,ob,
        `${expl(L)} Urutan naik skor = ${L.map(x=>x.f).join(' < ')}.`);
    }
    throw new Error('retry');
  }
  const [ref,E]=pick(REF);const q1=ri(1,3)+0,q2=ri(1,3);const k=q1*q2;
  if(k===1)throw new Error('retry');
  const ob=numOpts(k*E,x=>fn(-x,0)+' kJ/mol',[(q1+q2)*E,E*k*k,E/k,E*(q1*q1+q2*q2)/2,E*k*2]);
  return mk(`Energi kisi ${U(ref)} = ${MINUS}${E} kJ/mol. Jika ion-ion senyawa AB, yaitu ${H.ionLabel('A',q1)} dan ${H.ionLabel('B',-q2)}, berukuran hampir sama dengan ion-ion ${U(ref)}, energi kisi AB ≈ …`,ob,
    `E ∝ q⁺·q⁻ dan ukuran sama, jadi E(AB) = (${q1}×${q2}) × (−${E}) = ${MINUS}${k*E} kJ/mol.`);
});

/* ---------- siklus Born–Haber ---------- */
const EI1={Li:520,Na:496,K:419,Rb:403,Cs:376},EA={F:-328,Cl:-349,Br:-325,I:-295};
const LAT={LiF:-1037,LiCl:-852,LiBr:-815,LiI:-761,NaF:-926,NaCl:-787,NaBr:-752,NaI:-705,KF:-821,KCl:-717,KBr:-689,KI:-649,RbF:-785,RbCl:-695,RbBr:-668,RbI:-632,CsF:-740,CsCl:-657,CsBr:-632,CsI:-600};
const HSUB={Li:159,Na:107,K:89,Rb:81,Cs:76},BDE={F:158,Cl:242};
const kJ=x=>fs(x,0)+' kJ/mol';
G.reg(8,'born',['e','m','h'],lv=>{
  const M=pick(Object.keys(EI1));
  if(lv==='e'){
    const X=pick(Object.keys(EA)),E=EI1[M]+EA[X];
    const ob=numOpts(E,kJ,[EI1[M]-EA[X],-(EI1[M]+EA[X]),EI1[M],EA[X],EI1[M]+2*EA[X]]);
    return mk(`${M}(g) + ${X}(g) → ${M}⁺(g) + ${X}⁻(g). Diketahui EI₁ ${M} = +${EI1[M]} kJ/mol dan afinitas elektron ${X} = ${fs(EA[X])} kJ/mol. ΔE reaksi tersebut adalah …`,ob,
      `ΔE = EI₁(${M}) + EA(${X}) = (+${EI1[M]}) + (${fs(EA[X])}) = ${fs(E)} kJ/mol (positif → butuh energi).`);
  }
  if(lv==='m'){
    const X=pick(Object.keys(EA)),f=M+X,U_=LAT[f],E=EI1[M]+EA[X]+U_;
    const ob=numOpts(E,kJ,[EI1[M]+EA[X]-U_,EI1[M]+EA[X],U_,EI1[M]-EA[X]+U_,-E]);
    return mk(`Untuk ${f}: EI₁ ${M} = +${EI1[M]}, EA ${X} = ${fs(EA[X])}, dan energi kisi ${f}(s) = ${fs(U_)} (semua kJ/mol). ΔH untuk ${M}(g) + ${X}(g) → ${f}(s) adalah …`,ob,
      `ΔH = EI₁ + EA + U = (+${EI1[M]}) + (${fs(EA[X])}) + (${fs(U_)}) = ${fs(E)} kJ/mol.`);
  }
  const X=pick(['F','Cl']),f=M+X,U_=LAT[f];
  const E=HSUB[M]+BDE[X]/2+EI1[M]+EA[X]+U_;
  if(ri(0,1)){
    const ob=numOpts(E,kJ,[HSUB[M]+BDE[X]+EI1[M]+EA[X]+U_,EI1[M]+EA[X]+U_,HSUB[M]+BDE[X]/2+EI1[M]+EA[X]-U_,E-HSUB[M],-E]);
    return mk(`Hitung ΔH°f ${f}(s) dari ${M}(s) dan ${X}₂(g). Data (kJ/mol): ΔH sublimasi ${M} = +${HSUB[M]}; energi ikatan ${X}₂ = +${BDE[X]}; EI₁ ${M} = +${EI1[M]}; EA ${X} = ${fs(EA[X])}; energi kisi ${f} = ${fs(U_)}.`,ob,
      `Siklus Born–Haber: ΔH°f = ΔH_sub + ½D + EI₁ + EA + U = ${HSUB[M]} + ${BDE[X]/2} + ${EI1[M]} + (${EA[X]}) + (${U_}) = ${fs(E,0)} kJ/mol. (Perhatikan ½ untuk ${X}₂ → 1 mol atom ${X}.)`);
  }
  const Hf=Math.round(E);const Ucalc=Hf-(HSUB[M]+BDE[X]/2+EI1[M]+EA[X]);
  const ob=numOpts(Ucalc,kJ,[Hf+(HSUB[M]+BDE[X]/2+EI1[M]+EA[X]),Hf-(HSUB[M]+BDE[X]+EI1[M]+EA[X]),Hf,-Ucalc]);
  return mk(`ΔH°f ${f}(s) = ${fs(Hf)} kJ/mol. Data (kJ/mol): ΔH sublimasi ${M} = +${HSUB[M]}; energi ikatan ${X}₂ = +${BDE[X]}; EI₁ ${M} = +${EI1[M]}; EA ${X} = ${fs(EA[X])}. Energi kisi ${f}(s) adalah …`,ob,
    `U = ΔH°f − (ΔH_sub + ½D + EI₁ + EA) = ${Hf} − (${HSUB[M]} + ${BDE[X]/2} + ${EI1[M]} + (${EA[X]})) = ${fs(Ucalc)} kJ/mol.`);
});

/* ---------- muatan formal ---------- */
const FC=[
  ['H₂O','O',6,2,[1,1],'e'],['NH₄⁺','N',5,0,[1,1,1,1],'e'],['OH⁻','O',6,3,[1],'e'],['NH₃','N',5,1,[1,1,1],'e'],['H₃O⁺','O',6,1,[1,1,1],'e'],
  ['BF₄⁻','B',3,0,[1,1,1,1],'e'],['CN⁻','C',4,1,[3],'e'],['CN⁻','N',5,1,[3],'e'],['NH₂⁻','N',5,2,[1,1],'e'],['CO','C',4,1,[3],'e'],['CO','O',6,1,[3],'e'],
  ['NO₃⁻','N',5,0,[2,1,1],'m'],['NO₃⁻','O',6,3,[1],'m'],['NO₃⁻','O',6,2,[2],'m'],['SO₄²⁻','S',6,0,[1,1,1,1],'m'],['SO₄²⁻','O',6,3,[1],'m'],
  ['ClO₄⁻','Cl',7,0,[1,1,1,1],'m'],['PO₄³⁻','P',5,0,[1,1,1,1],'m'],['O₃','O',6,1,[1,2],'m'],['O₃','O',6,3,[1],'m'],['NO₂⁻','N',5,1,[1,2],'m'],
  ['CO₃²⁻','C',4,0,[2,1,1],'m'],['CO₃²⁻','O',6,3,[1],'m'],['SO₂','S',6,1,[2,2],'m'],['SO₂','S',6,1,[1,2],'m'],
  ['SO₄²⁻','S',6,0,[2,2,1,1],'h'],['ClO₄⁻','Cl',7,0,[2,2,2,1],'h'],['PO₄³⁻','P',5,0,[2,1,1,1],'h'],['XeF₄','Xe',8,2,[1,1,1,1],'h'],['ICl₄⁻','I',7,2,[1,1,1,1],'h'],
  ['SF₄','S',6,1,[1,1,1,1],'h'],['ClF₃','Cl',7,2,[1,1,1],'h'],['XeO₃','Xe',8,1,[2,2,2],'h'],['XeO₃','Xe',8,1,[1,1,1],'h'],['CH₃NO₂','N',5,0,[1,2,1],'h'],
  ['ClO₃⁻','Cl',7,1,[1,1,1],'h'],['ClO₃⁻','Cl',7,1,[2,2,1],'h'],['I₃⁻','I (pusat)',7,3,[1,1],'h'],['SOCl₂','S',6,1,[2,1,1],'h'],['SOCl₂','S',6,1,[1,1,1],'h'],
  ['BrF₅','Br',7,1,[1,1,1,1,1],'h'],['NO₂','N',5,0.5,[1,2],'h']
].filter(x=>Number.isInteger(x[3]));
function bondText(b){
  const c={1:0,2:0,3:0};b.forEach(x=>c[x]++);const t=[];
  if(c[1])t.push(c[1]+' ikatan tunggal');if(c[2])t.push(c[2]+' ikatan rangkap dua');if(c[3])t.push(c[3]+' ikatan rangkap tiga');
  return t.join(', ');
}
G.reg(8,'formal',['e','m','h'],lv=>{
  const pool=FC.filter(x=>x[5]===lv||(lv==='h'&&x[5]==='m'&&ri(0,3)===0));
  const [sp,atom,g,lp,bonds]=pick(pool);
  const B=bonds.reduce((a,b)=>a+b,0),f=g-2*lp-B;
  const ob=intOpts(f,x=>fs(x,0).replace('+0','0'),[g-lp-B,g-B,-f,g-2*lp-bonds.length,g-2*lp],-4,7);
  const a2=atom.replace(' (pusat)','');
  const txt=lp===0?'tanpa pasangan elektron bebas':`dengan ${lp} pasangan elektron bebas`;
  return mk(`Dalam struktur Lewis ${sp}, atom ${a2} ${txt} dan membentuk ${bondText(bonds)}. Muatan formal atom ${a2} adalah …`,ob,
    `Muatan formal = e⁻ valensi − e⁻ nonikatan − ½ e⁻ ikatan = ${g} − ${2*lp} − ${B} = ${fs(f,0).replace('+0','0')}. (Setiap ikatan rangkap dihitung sesuai ordenya.)`);
});

/* ---------- bilangan oksidasi ---------- */
const OXA=[['ClO^-','Cl',1],['ClO2^-','Cl',3],['ClO3^-','Cl',5],['ClO4^-','Cl',7],['BrO3^-','Br',5],['IO3^-','I',5],['IO4^-','I',7],['MnO4^-','Mn',7],['MnO4^2-','Mn',6],['CrO4^2-','Cr',6],['Cr2O7^2-','Cr',6],['SO3^2-','S',4],['SO4^2-','S',6],['NO2^-','N',3],['NO3^-','N',5],['PO4^3-','P',5],['AsO4^3-','As',5],['CO3^2-','C',4],['C2O4^2-','C',3],['SiO3^2-','Si',4],['VO3^-','V',5],['FeO4^2-','Fe',6],['H2PO4^-','P',5],['HSO4^-','S',6],['HCO3^-','C',4]];
const OXC=[['Na',1],['K',1],['Li',1],['Ca',2],['Mg',2],['Ba',2],['Al',3]];
const CPLX=[
 ['K3[Fe(CN)6]','Fe',3,'CN⁻ bermuatan −1: 3 + x + 6(−1) = 0 → x = +3'],
 ['K4[Fe(CN)6]','Fe',2,'4(+1) + x + 6(−1) = 0 → x = +2'],
 ['[Co(NH3)6]Cl3','Co',3,'NH₃ netral, 3 Cl⁻: x + 0 + 3(−1) = 0 → x = +3'],
 ['[Cu(NH3)4]SO4','Cu',2,'NH₃ netral, SO₄²⁻: x + 0 − 2 = 0 → x = +2'],
 ['Ni(CO)4','Ni',0,'CO netral → x = 0'],
 ['Na2[Zn(OH)4]','Zn',2,'2(+1) + x + 4(−1) = 0 → x = +2'],
 ['K2[PtCl6]','Pt',4,'2(+1) + x + 6(−1) = 0 → x = +4'],
 ['[Cr(H2O)6]Cl3','Cr',3,'H₂O netral, 3 Cl⁻: x − 3 = 0 → x = +3'],
 ['[Co(NH3)5Cl]Cl2','Co',3,'NH₃ netral; 3 Cl⁻ total: x − 3 = 0 → x = +3'],
 ['K[Ag(CN)2]','Ag',1,'(+1) + x + 2(−1) = 0 → x = +1'],
 ['Na3[Co(NO2)6]','Co',3,'NO₂⁻ bermuatan −1: 3(+1) + x + 6(−1) = 0 → x = +3'],
 ['K2[Ni(CN)4]','Ni',2,'2(+1) + x + 4(−1) = 0 → x = +2'],
 ['Fe(CO)5','Fe',0,'CO netral → x = 0'],
 ['K3[Fe(C2O4)3]','Fe',3,'C₂O₄²⁻ bermuatan −2: 3(+1) + x + 3(−2) = 0 → x = +3'],
 ['[PtCl2(NH3)2]','Pt',2,'NH₃ netral, 2 Cl⁻: x − 2 = 0 → x = +2'],
 ['[Cr(NH3)4Cl2]Cl','Cr',3,'NH₃ netral, 3 Cl⁻ total: x − 3 = 0 → x = +3']
];
const SPEC=[
 ['KO2','O','−½','superoksida O₂⁻: 2x + 1 = 0 (K = +1) → x = −½'],
 ['Fe3O4','Fe','+8/3','3x + 4(−2) = 0 → x = +8/3 (campuran Fe²⁺ dan Fe³⁺)'],
 ['Na2S4O6','S','+5/2','2(+1) + 4x + 6(−2) = 0 → x = +5/2'],
 ['H2O2','O','−1','2(+1) + 2x = 0 → x = −1 (peroksida)'],
 ['OF2','O','+2','F lebih elektronegatif (−1): x + 2(−1) = 0 → x = +2'],
 ['NaH','H','−1','Na = +1 → H = −1 (hidrida logam)'],
 ['CaC2','C','−1','Ca = +2: 2 + 2x = 0 → x = −1'],
 ['Na2S2O3','S','+2','2(+1) + 2x + 3(−2) = 0 → x = +2 (rata-rata)'],
 ['N2H4','N','−2','4(+1) + 2x = 0 → x = −2'],
 ['NH4NO3','N','−3 dan +5','NH₄⁺: x + 4(+1) = +1 → −3; NO₃⁻: x + 3(−2) = −1 → +5']
];
const sgn=x=>x>0?'+'+x:(x<0?MINUS+(-x):'0');
G.reg(8,'oxnum',['e','m','h'],lv=>{
  if(lv==='e'){
    const [an,el,ox]=pick(OXA);
    const ob=intOpts(ox,sgn,[ox-2,ox+2,-ox,ox-1,ox+1],-3,8);
    const charge=an.match(/\^(\d?)([+-])/);const ch=(charge[1]?+charge[1]:1)*(charge[2]==='+'?1:-1);
    return mk(`Bilangan oksidasi ${el} dalam ion ${U(an)} adalah …`,ob,
      `Jumlah bilangan oksidasi = muatan ion (${sgn(ch)}). Dengan O = −2 dan H = +1: bilangan oksidasi ${el} = ${sgn(ox)}.`);
  }
  if(lv==='m'){
    const [an,el,ox]=pick(OXA.filter(x=>!x[0].startsWith('H')));
    const [cat,cq]=pick(OXC);const am=an.match(/\^(\d?)([+-])/);const aq=(am[1]?+am[1]:1);
    const g=gcd(cq,aq),nC=aq/g,nA=cq/g;
    const base=an.replace(/\^.*$/,'');
    const poly=/\d|[A-Z][a-z]?[A-Z]/.test(base);
    const form=cat+(nC>1?nC:'')+(nA>1?(poly?'('+base+')':base)+nA:base);
    const ob=intOpts(ox,sgn,[ox-2,ox+2,-ox,ox+1,ox-1],-3,8);
    return mk(`Bilangan oksidasi ${el} dalam senyawa ${U(form)} adalah …`,ob,
      `${cat} = +${cq} dan O = −2, sehingga anion ${U(an)} bermuatan −${aq}. Bilangan oksidasi ${el} = ${sgn(ox)}.`);
  }
  if(ri(0,1)){
    const [f,el,ox,why]=pick(CPLX);
    const ob=intOpts(ox,sgn,[ox-1,ox+1,ox+2,-ox,ox-2],-1,7);
    return mk(`Bilangan oksidasi ${el} dalam ${U(f)} adalah …`,ob,`${why}.`);
  }
  const [f,el,ox,why]=pick(SPEC);
  const dist=['+1','+2','+3','−1','−2','−½','+½','+4','0','+8/3','+5/2','+6','−3','+5'];
  const ob=build(ox,dist.concat(['+2','+4']).filter(x=>x!==ox));
  return mk(`Bilangan oksidasi ${el} dalam ${U(f)} adalah …`,ob,`${why}.`);
});

/* ---------- keelektronegatifan & kepolaran ikatan ---------- */
const EN={H:2.20,Li:0.98,Be:1.57,B:2.04,C:2.55,N:3.04,O:3.44,F:3.98,Na:0.93,Mg:1.31,Al:1.61,Si:1.90,P:2.19,S:2.58,Cl:3.16,K:0.82,Ca:1.00,Br:2.96,I:2.66,As:2.18,Se:2.55,Ga:1.81,Ge:2.01,Cs:0.79,Ba:0.89};
function bonds4(){
  const els=Object.keys(EN),r=[];
  while(r.length<4){const a=pick(els),b=pick(els);if(a===b)continue;if(r.some(x=>(x[0]===a&&x[1]===b)||(x[0]===b&&x[1]===a)))continue;r.push(Math.abs(EN[a]-EN[b])>=0.05?(EN[a]<EN[b]?[a,b]:[b,a]):[a,b])}
  return r;
}
const dEN=b=>Math.abs(EN[b[0]]-EN[b[1]]);
const bl=b=>b[0]+'–'+b[1];
G.reg(8,'polar',['e','m','h'],lv=>{
  if(lv==='e'&&ri(0,2)===0){
    for(let k=0;k<100;k++){
      const a=pick(Object.keys(EN)),b=pick(Object.keys(EN));if(a===b||Math.abs(EN[a]-EN[b])<0.4)continue;
      const neg=EN[a]>EN[b]?a:b,pos=neg===a?b:a;
      const ob=build(neg,[pos,'keduanya bermuatan parsial negatif sama besar','tidak ada muatan parsial (ikatan nonpolar)']);
      return mk(`Pada ikatan ${a}–${b}, atom yang bermuatan parsial negatif (δ⁻) adalah …`,ob,
        `Keelektronegatifan (Pauling): ${a} = ${fn(EN[a],2)}, ${b} = ${fn(EN[b],2)}. Selisih ${fn(Math.abs(EN[a]-EN[b]),2)} → elektron ditarik ke ${neg}, sehingga ${neg} δ⁻ dan ${pos} δ⁺.`);
    }
  }
  for(let k=0;k<400;k++){
    const bs=bonds4(),L=bs.slice().sort((a,b)=>dEN(a)-dEN(b));
    const gap=lv==='h'?0.12:0.2;let ok=true;for(let i=0;i<3;i++)if(dEN(L[i+1])-dEN(L[i])<gap)ok=false;
    if(!ok)continue;
    const dtxt=L.map(b=>`${bl(b)}: Δ = ${fn(dEN(b),2)}`).join('; ');
    if(lv==='h'){
      const ob=orderOpts(L.map(bl));
      return mk(`Urutan kepolaran ikatan NAIK untuk ${shuffle(bs).map(bl).join(', ')} adalah …`,ob,
        `Makin besar selisih keelektronegatifan (Δ), makin polar ikatannya. ${dtxt}. Urutan naik: ${L.map(bl).join(' < ')}.`);
    }
    const most=lv==='e'||ri(0,1)===0;const ans=most?L[3]:L[0];
    const ob=build(bl(ans),L.filter(x=>x!==ans).map(bl));
    return mk(`Ikatan ${most?'PALING':'PALING TIDAK'} polar di antara ${shuffle(bs).map(bl).join(', ')} adalah …`,ob,
      `Kepolaran ikatan ∝ selisih keelektronegatifan (Pauling). ${dtxt}. Jawaban: ${bl(ans)}.`);
  }
  throw new Error('retry');
});

/* ---------- elektron valensi & aturan oktet ---------- */
const VE={H:1,Li:1,Be:2,B:3,C:4,N:5,O:6,F:7,Si:4,P:5,S:6,Cl:7,Se:6,Br:7,I:7,Xe:8,Kr:8,As:5,Ge:4,Sn:4,Al:3};
function parseSp(s){
  const [base,ch]=s.split('^');let q=0;if(ch){const m=ch.match(/^(\d*)([+-])$/);q=(m[1]?+m[1]:1)*(m[2]==='+'?1:-1)}
  let tot=0;base.replace(/([A-Z][a-z]?)(\d*)/g,(m,e,n)=>{tot+=VE[e]*(n?+n:1);return m});
  return{tot:tot-q,q};
}
const NEUT=['H2O','NH3','CO2','SO2','CH4','PCl3','CCl4','SF4','XeF4','ClF3','BF3','SF6','HCN','C2H4','H2S','OF2','N2O','SO3','PCl5','IF5','XeF2','SiH4','COCl2','SOCl2','CH2O','O3','N2H4','C2H2','CS2','CH3Cl'];
const IONS8=['SO4^2-','NO3^-','PO4^3-','ClO4^-','CO3^2-','NH4^+','SO3^2-','NO2^-','ClO3^-','CN^-','OH^-','H3O^+','BF4^-','ICl4^-','I3^-','O2^2-','NO^+','ClO^-','HSO4^-','H2PO4^-','SCN^-','BrO3^-'];
G.reg(8,'valence',['e','m'],lv=>{
  const sp=pick(lv==='e'?NEUT:IONS8),{tot,q}=parseSp(sp);
  const ob=intOpts(tot,null,[tot+(q?-q:2),tot+q,tot+2,tot-2,tot+8],2,60);
  const detail=sp.replace(/\^.*$/,'').match(/([A-Z][a-z]?)(\d*)/g).map(t=>{const m=t.match(/([A-Z][a-z]?)(\d*)/);return `${m[2]||1}×${VE[m[1]]} (${m[1]})`}).join(' + ');
  return mk(`Jumlah total elektron valensi yang harus ditampilkan dalam struktur Lewis ${U(sp)} adalah …`,ob,
    `Jumlah = ${detail}${q?` ${q<0?'+':'−'} ${Math.abs(q)} (muatan ${q>0?'+':''}${q})`:''} = ${tot}.`);
});
G.reg(8,'octet',['m','h'],lv=>{
  const t=ri(0,2);
  if(t===0){
    const odd=['NO','NO2','ClO2','O2^-','NO3','CH3'].map(x=>x),even=['NH3','H2O','CO2','SO2','CH4','N2O','SO3','CO3^2-','NO3^-','SO4^2-','O3','PCl3','HCN','CN^-','NO2^-','O2^2-'];
    const o=pick(odd);const w=pickN(even,3);
    const ob=build(U(o),w.map(U));
    return mk('Spesi berikut yang memiliki jumlah elektron valensi GANJIL (radikal bebas, tidak dapat memenuhi oktet semua atom) adalah …',ob,
      `Elektron valensi: ${U(o)} = ${parseSp(o).tot} (ganjil); ${w.map(x=>U(x)+' = '+parseSp(x).tot).join(', ')} (genap).`);
  }
  if(t===1){
    const inc=['BF3','BCl3','BeCl2','BH3','AlCl3','BBr3','BeF2'],obey=['NH3','H2O','CH4','CO2','CCl4','NF3','OF2','BF4^-','NH4^+','CF4','HCN','CH2O'];
    const a=pick(inc),w=pickN(obey,3);const ob=build(U(a),w.map(U));
    return mk('Spesi berikut yang atom pusatnya TIDAK mencapai oktet (oktet tidak lengkap) adalah …',ob,
      `${U(a)}: atom pusat hanya punya ${a.startsWith('Be')?4:6} elektron di sekitarnya (kekurangan elektron). Lainnya mematuhi oktet.`);
  }
  const exp=['SF4','XeF4','PCl5','SF6','ClF3','IF5','XeF2','ICl4^-','I3^-','BrF3','SF6','PF5'],ok=['NF3','OF2','CF4','BF4^-','NH4^+','CO3^2-','NO3^-','CH4','NCl3','H2O','CCl4'];
  const a=pick(exp),w=pickN(ok,3);const ob=build(U(a),w.map(U));
  return mk('Spesi berikut yang atom pusatnya HARUS melebihi oktet (kulit valensi diperluas) adalah …',ob,
    `${U(a)}: atom pusat berada di periode ≥ 3 dan membutuhkan >8 elektron untuk mengakomodasi semua ikatan/pasangan bebas. Atom periode 2 (C, N, O, F, B) tidak dapat melebihi oktet.`);
});
})();
